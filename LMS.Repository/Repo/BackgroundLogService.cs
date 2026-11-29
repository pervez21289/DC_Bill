// Services/BackgroundLogService.cs
using Dapper;

using LMS.Core.Entities;
using LMS.Core.Interfaces;
using LMS.Repo.Repository;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Hosting;
using Microsoft.Extensions.Logging;
using System.Collections.Concurrent;
using System.Data;
using System.Threading.Channels;

namespace LMS.API.Services
{
    public class BackgroundLogService : BackgroundService, IBackgroundLogService
    {
        private readonly ConcurrentQueue<RequestInfo> _queue = new();
        private readonly ILogger<BackgroundLogService> _logger;
        private readonly IErrorLogger _errorLogger;

        // ---- Email queue (separate channel + loop so slow SMTP never delays logs) ----
        private const int MaxEmailAttempts = 3;
        private readonly Channel<Func<IEmailService, Task>> _emailChannel =
            Channel.CreateBounded<Func<IEmailService, Task>>(new BoundedChannelOptions(1000)
            {
                FullMode = BoundedChannelFullMode.Wait,
                SingleReader = true
            });
        private readonly IServiceScopeFactory _scopeFactory;

        private readonly int _batchSize = 50;
        private readonly int _batchDelayMs = 3000;

        public BackgroundLogService(
            IConfiguration configuration,
            ILogger<BackgroundLogService> logger,
            IErrorLogger errorLogger,
            IServiceScopeFactory scopeFactory)
        {

            _logger = logger;
            _batchSize = 5;
            _batchDelayMs = 500;
            _errorLogger = errorLogger;
            _scopeFactory = scopeFactory;

        }

        public void Enqueue(RequestInfo requestInfo)
        {
            if (requestInfo == null) return;
            _queue.Enqueue(requestInfo);

            // Log warning if queue is getting too large
            if (_queue.Count > 1000)
            {
                _logger.LogWarning($"Log queue is large: {_queue.Count} items pending");
            }
        }

        public void Enqueue(Func<IEmailService, Task> emailJob)
        {
            if (emailJob == null) return;

            if (!_emailChannel.Writer.TryWrite(emailJob))
            {
                _logger.LogWarning("Email queue is full, dropping email job");
            }
        }

        protected override Task ExecuteAsync(CancellationToken stoppingToken)
        {
            _logger.LogInformation("Background Log Service started");

            // Run both loops side by side
            return Task.WhenAll(
                RunLogLoopAsync(stoppingToken),
                RunEmailLoopAsync(stoppingToken));
        }

        // ------------------------- Logs (unchanged logic) -------------------------
        private async Task RunLogLoopAsync(CancellationToken stoppingToken)
        {
            while (!stoppingToken.IsCancellationRequested)
            {
                try
                {
                    var batch = new List<RequestInfo>();

                    // Collect batch
                    while (batch.Count < _batchSize && _queue.TryDequeue(out var log))
                    {
                        batch.Add(log);
                    }

                    if (batch.Any())
                    {
                        await BulkInsertLogsAsync(batch);
                        _logger.LogDebug($"Saved {batch.Count} logs to database");
                    }

                    await Task.Delay(_batchDelayMs, stoppingToken);
                }
                catch (Exception ex)
                {
                    _logger.LogError(ex, "Error processing log batch");
                }
            }

            // Process remaining logs before shutdown
            await ProcessRemainingLogsAsync();
        }

        // ------------------------------- Emails -------------------------------
        private async Task RunEmailLoopAsync(CancellationToken stoppingToken)
        {
            try
            {
                // Wakes as soon as an email is queued (no polling)
                await foreach (var job in _emailChannel.Reader.ReadAllAsync(stoppingToken))
                {
                    await SendEmailWithRetryAsync(job, stoppingToken);
                }
            }
            catch (OperationCanceledException)
            {
                // normal shutdown
            }

            // Best effort: send anything still queued before shutdown
            while (_emailChannel.Reader.TryRead(out var remaining))
            {
                await SendEmailWithRetryAsync(remaining, CancellationToken.None);
            }
        }

        private async Task SendEmailWithRetryAsync(Func<IEmailService, Task> job, CancellationToken ct)
        {
            for (var attempt = 1; attempt <= MaxEmailAttempts; attempt++)
            {
                try
                {
                    // New scope per email: IEmailService may be scoped
                    using var scope = _scopeFactory.CreateScope();
                    var emailService = scope.ServiceProvider.GetRequiredService<IEmailService>();

                    await job(emailService);

                    _logger.LogInformation("Background email sent");
                    return;
                }
                catch (Exception ex)
                {
                    _logger.LogError(ex, "Background email failed (attempt {Attempt}/{Max})",
                        attempt, MaxEmailAttempts);

                    if (attempt == MaxEmailAttempts) return;

                    try { await Task.Delay(TimeSpan.FromSeconds(5 * attempt), ct); }
                    catch (OperationCanceledException) { return; }
                }
            }
        }

        private async Task BulkInsertLogsAsync(List<RequestInfo> logs)
        {
            var dataTable = new DataTable();
            dataTable.Columns.Add("UserId", typeof(int));
            dataTable.Columns.Add("CompanyId", typeof(int));
            dataTable.Columns.Add("Action", typeof(string));
            dataTable.Columns.Add("Entity", typeof(string));
            dataTable.Columns.Add("EntityId", typeof(string));
            dataTable.Columns.Add("Details", typeof(string));
            dataTable.Columns.Add("OldValues", typeof(string));
            dataTable.Columns.Add("NewValues", typeof(string));
            dataTable.Columns.Add("RequestBody", typeof(string));
            dataTable.Columns.Add("Parameters", typeof(string));
            dataTable.Columns.Add("IpAddress", typeof(string));
            dataTable.Columns.Add("UserAgent", typeof(string));
            dataTable.Columns.Add("RequestUrl", typeof(string));
            dataTable.Columns.Add("RequestMethod", typeof(string));
            dataTable.Columns.Add("ResponseStatus", typeof(int));
            dataTable.Columns.Add("ExecutionTimeMs", typeof(int));
            dataTable.Columns.Add("CreatedAt", typeof(DateTime));

            foreach (var log in logs)
            {
                dataTable.Rows.Add(
                    log.UserId,
                    log.CompanyId,
                    log.Action ?? "Unknown",
                    log.Entity,
                    log.EntityId,
                    log.Details,
                    log.OldValues,
                    log.NewValues,
                    log.RequestBody,
                    log.Parameters,
                    log.IpAddress,
                    log.UserAgent,
                    log.RequestUrl,
                    log.RequestMethod,
                    log.ResponseStatus,
                    log.ExecutionTimeMs,
                    log.CreatedAt
                );
            }

            await _errorLogger.BulkInsertLogsAsync(dataTable);
        }

        private async Task ProcessRemainingLogsAsync()
        {
            var remainingLogs = new List<RequestInfo>();
            while (_queue.TryDequeue(out var log))
            {
                remainingLogs.Add(log);
            }

            if (remainingLogs.Any())
            {
                await BulkInsertLogsAsync(remainingLogs);
                _logger.LogInformation($"Processed {remainingLogs.Count} remaining logs before shutdown");
            }
        }
    }
}