import {
    Box,
    Button,
    Table,
    TableBody,
    TableHead,
    TableRow,
    TableCell,
} from "@mui/material";
import { useDispatch, useSelector } from 'react-redux';
import { addItem } from './../../store/invoiceItemsSlice';
import InvoiceItemRow from "./InvoiceItemRow";

export default function InvoiceItemsTable() {
    const dispatch = useDispatch();
    const items = useSelector(state => state.invoiceItems.items);

    const addRow = () => {
        dispatch(addItem({}));
    };

    return (
        <>
            <Table size="small" sx={{ tableLayout: 'fixed', '& .MuiTableCell-root': { fontSize: '0.75rem', py: 0.5 } }}>
                <TableHead>
                    <TableRow>
                        <TableCell sx={{ fontWeight: 'bold', fontSize: '0.75rem', width: 260 }}>Item</TableCell>
                        <TableCell sx={{ fontWeight: 'bold', fontSize: '0.75rem', width: 110 }}>HSN</TableCell>
                        <TableCell sx={{ fontWeight: 'bold', fontSize: '0.75rem', width: 120 }}>Qty</TableCell>
                        <TableCell sx={{ fontWeight: 'bold', fontSize: '0.75rem', width: 120 }}>Rate</TableCell>
                        <TableCell sx={{ fontWeight: 'bold', fontSize: '0.75rem', width: 130 }}>Amount</TableCell>
                        <TableCell sx={{ fontWeight: 'bold', fontSize: '0.75rem', width: 70 }}>GST</TableCell>
                        <TableCell sx={{ width: 40 }} />
                    </TableRow>
                </TableHead>

                <TableBody>
                    {items.map((_, index) => (
                        <InvoiceItemRow
                            key={index}
                            index={index}
                        />
                    ))}
                </TableBody>
            </Table>

            <Box sx={{ mt: 2 }}>
                <Button
                    variant="contained"
                    onClick={addRow}
                    color="success"
                    size="small"
                    sx={{ fontSize: '0.7rem' }}
                >
                    Add Item
                </Button>
            </Box>
        </>
    );
}