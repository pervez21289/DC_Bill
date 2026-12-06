// components/InvoiceGrid/InvoiceGridTable.jsx
import { DataGrid, gridClasses } from '@mui/x-data-grid';
import { useState } from 'react';
import { useInvoiceColumns } from './InvoiceGridColumns';
import { useSelector } from 'react-redux';
import DeleteInvoiceDialog from './DeleteInvoiceDialog';
import { invoiceService } from '../../../services/invoiceService'; // adjust path

export default function InvoiceGridTable({
    invoices,
    loading,
    paginationModel,
    setPaginationModel,
    totalCount,
    onDeleted            // optional: parent callback to refetch the list after delete
}) {
    const { data: billingData } = useSelector(state => state.billingSettings);
    const [invoiceToDelete, setInvoiceToDelete] = useState(null);
    const [deleting, setDeleting] = useState(false);
    const [deleteError, setDeleteError] = useState('');

    const columns = useInvoiceColumns(billingData, (invoice) => {
        setDeleteError('');
        setInvoiceToDelete(invoice);
    });

    const handleCloseDialog = () => {
        if (deleting) return;
        setInvoiceToDelete(null);
        setDeleteError('');
    };

    const handleConfirmDelete = async () => {
        if (!invoiceToDelete) return;
        setDeleting(true);
        setDeleteError('');
        try {
            await invoiceService.delete(invoiceToDelete.id);
            setInvoiceToDelete(null);
            onDeleted?.(invoiceToDelete.id);
        } catch (err) {
            setDeleteError(err?.message || 'Could not delete the invoice. Try again.');
        } finally {
            setDeleting(false);
        }
    };

    

    return (
        <>
            <DataGrid
                rows={invoices}
                columns={columns}
                loading={loading}
                paginationModel={paginationModel}
                onPaginationModelChange={setPaginationModel}
                pageSizeOptions={[5, 10, 25, 50, 100]}
                rowCount={totalCount}
                paginationMode="server"
                filterMode="server"
                sortingMode="server"
                checkboxSelection={false}
                disableRowSelectionOnClick
                getRowId={(row) => row.id}
                sx={{
                    [`& .${gridClasses.cell}`]: {
                        fontSize: '0.75rem',
                        borderBottom: '1px solid #f0f0f0',
                        py: 0.5,
                    },
                    [`& .${gridClasses.columnHeader}`]: {
                        fontSize: '0.75rem',
                        fontWeight: 'bold',
                        backgroundColor: '#f5f5f5',
                        borderBottom: '2px solid #e0e0e0',
                    },
                    [`& .${gridClasses.columnHeaderTitle}`]: {
                        fontWeight: 'bold',
                    },
                    '& .MuiDataGrid-row:hover': {
                        backgroundColor: '#f9f9f9',
                    },
                    border: 'none',
                }}
            />
            <DeleteInvoiceDialog
                open={Boolean(invoiceToDelete)}
                invoice={invoiceToDelete}
                loading={deleting}
                error={deleteError}
                onConfirm={handleConfirmDelete}
                onClose={handleCloseDialog}
            />
        </>
    );
}