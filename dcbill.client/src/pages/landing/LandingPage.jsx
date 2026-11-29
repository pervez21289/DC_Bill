const APP_URL = 'https://invoice.nexbillpos.com/'

const BASE_URL = import.meta.env.VITE_APP_BASE_NAME;

const features = [
  {
    title: 'Instant invoice creation',
    text: 'Build and send professional invoices in seconds instead of minutes.',
    icon: <path d="M13 2L4 14h7l-1 8 9-12h-7z" />,
  },
  {
    title: 'Automated tax calculation',
    text: 'GST-ready invoices with taxes worked out for you, so totals are right every time.',
    icon: (
      <>
        <rect x="5" y="3" width="14" height="18" rx="2" />
        <path d="M9 8h6M9 12h2M13 12h2M9 16h2M13 16h2" />
      </>
    ),
  },
  {
    title: 'Multi-currency support',
    text: 'Bill customers in the currency they pay in, wherever they are.',
    icon: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M9 8h6M9 11h6M9 8c3 0 4 1.5 4 3s-1.5 3-4 3l4 3" />
      </>
    ),
  },
  {
    title: 'Payment reminders',
    text: 'Track what is paid and what is due, and nudge customers before invoices go late.',
    icon: <path d="M18 8a6 6 0 10-12 0c0 7-3 9-3 9h18s-3-2-3-9M13.7 21a2 2 0 01-3.4 0" />,
  },
  {
    title: 'Recurring invoices',
    text: 'Set up repeat billing once and let regular customers be invoiced automatically.',
    icon: <path d="M21 12a9 9 0 11-3-6.7M21 4v5h-5" />,
  },
  {
    title: 'Real-time financial insights',
    text: 'See how your business is doing at a glance, with PDF invoices ready to share.',
    icon: <path d="M3 3v18h18M7 15l4-4 3 3 5-6" />,
  },
]

const steps = [
  { n: '01', title: 'Add the details', text: 'Enter your customer and the items you are billing for.' },
  { n: '02', title: 'Taxes done for you', text: 'GST and totals are calculated automatically.' },
  { n: '03', title: 'Send and get paid', text: 'Share a PDF invoice and track the payment to completion.' },
]

function Icon({ children }) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#0958d9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {children}
    </svg>
  )
}

import './landing.css'

export default function LandingPage() {

    console.log("Env", BASE_URL);
  return (
    <div className="nbl">
      <header className="header">
        <div className="logo">Nex<span>Bill</span> Invoice</div>
        <nav aria-label="Main" className="nav">
          <a href="#features">Features</a>
          <a href="#how">How it works</a>
          <a href="#ecosystem">NexBillPOS</a>
                  <a className="btn btn-primary btn-sm" href={`${BASE_URL}login`}>Start invoicing</a>
        </nav>
      </header>

      <main>
        <section className="hero">
          <div className="hero-text">
            <div className="pill">GST-ready invoicing</div>
            <h1>Professional invoices, created in seconds.</h1>
            <p>Generate tax-ready invoices, track payments and get real-time financial insights, all in one place built for modern businesses.</p>
            <div className="hero-actions">
              <a className="btn btn-primary" href={APP_URL}>Create your first invoice</a>
              <a className="btn btn-outline" href="#features">See features</a>
            </div>
          </div>

          <div className="hero-visual">
            <div className="invoice-card" aria-hidden="true">
              <div className="invoice-top">
                <div>
                  <div className="invoice-title">Invoice</div>
                  <div className="invoice-no">#INV-0001</div>
                </div>
                <div className="paid">Paid</div>
              </div>
              <div className="invoice-lines">
                <div>Item one</div><div className="b">₹ 4,000</div>
                <div>Item two</div><div className="b">₹ 2,500</div>
                <div className="muted">GST</div><div className="muted">₹ 1,170</div>
              </div>
              <div className="invoice-total"><span>Total</span><span>₹ 7,670</span></div>
              <div className="invoice-btn">Download PDF</div>
            </div>
          </div>
        </section>

        <section id="features" aria-labelledby="features-h" className="section section-tint">
          <div className="container">
            <h2 id="features-h" className="center">Everything your billing needs</h2>
            <p className="lead center">From the first invoice to the final payment, NexBill Invoice keeps your billing fast and organised.</p>
            <div className="grid features">
              {features.map((f) => (
                <article className="card" key={f.title}>
                  <div className="icon-box"><Icon>{f.icon}</Icon></div>
                  <h3>{f.title}</h3>
                  <p>{f.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="how" aria-labelledby="how-h" className="section">
          <div className="container">
            <h2 id="how-h" className="center">Invoice in three steps</h2>
            <div className="grid steps">
              {steps.map((s) => (
                <div key={s.n}>
                  <div className="step-n">{s.n}</div>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="ecosystem" aria-labelledby="eco-h" className="eco-wrap">
          <div className="eco">
            <div>
              <h2 id="eco-h">Part of the NexBillPOS ecosystem</h2>
              <p>NexBill Invoice integrates seamlessly with NexBillPOS, so your point-of-sale and your invoicing work as one.</p>
            </div>
                      <a className="btn btn-white" href={`${BASE_URL}login`}>Get started</a>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div>© {new Date().getFullYear()} NexBill Systems. NexBill Invoice is part of NexBillPOS.</div>
        <a href={APP_URL}>invoice.nexbillpos.com</a>
      </footer>
    </div>
  )
}
