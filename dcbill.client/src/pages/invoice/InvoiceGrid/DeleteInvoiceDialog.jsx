// components/InvoiceGrid/DeleteInvoiceDialog.jsx
import {
    Dialog, DialogTitle, DialogContent, DialogContentText,
    DialogActions, Button, CircularProgress, Alert,
} from '@mui/material';

export default function DeleteInvoiceDialog({ open, invoice, loading, error, onConfirm, onClose }) {
    return (
        <Dialog
            open={open}
            onClose={loading ? undefined : onClose}
            maxWidth="xs"
            fullWidth
        >
            <DialogTitle sx={{ fontSize: '1rem', fontWeight: 700 }}>
                Delete invoice?
            </DialogTitle>
            <DialogContent>
                <DialogContentText sx={{ fontSize: '0.85rem' }}>
                    Invoice <strong>{invoice?.invoiceNo}</strong>
                    {invoice?.partyName ? <> for <strong>{invoice.partyName}</strong></> : null} will be
                    permanently deleted. This can't be undone.
                </DialogContentText>
                {error && (
                    <Alert severity="error" sx={{ mt: 2, fontSize: '0.8rem' }}>
                        {error}
                    </Alert>
                )}
            </DialogContent>
            <DialogActions sx={{ px: 3, pb: 2 }}>
                <Button
                    onClick={onClose}
                    disabled={loading}
                    size="small"
                    sx={{ textTransform: 'none' }}
                >
                    Cancel
                </Button>
                <Button
                    onClick={onConfirm}
                    disabled={loading}
                    color="error"
                    variant="contained"
                    size="small"
                    startIcon={loading ? <CircularProgress size={14} color="inherit" /> : null}
                    sx={{ textTransform: 'none' }}
                >
                    {loading ? 'Deleting…' : 'Delete invoice'}
                </Button>
            </DialogActions>
        </Dialog>
    );
}
