import React, { useEffect, useState } from "react";
import {
  Alert,
  Button,
  Card,
  CardContent,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  MenuItem,
  Select,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TablePagination,
  TableRow,
  TextField,
  Typography,
} from "@mui/material";
import { getOrders, updateOrderStatus } from "../services/orderService";

const statuses = ["pending", "paid", "shipped", "delivered", "cancelled", "refunded"];

const AdminOrders = () => {
  const [orders, setOrders] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [pendingStatusChange, setPendingStatusChange] = useState(null);

  const loadOrders = async () => {
    setLoading(true);
    try {
      setOrders(await getOrders());
      setError("");
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Unable to load orders.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadOrders();
  }, []);

  const handleStatusChange = async () => {
    if (!pendingStatusChange) {
      return;
    }

    await updateOrderStatus(pendingStatusChange.id, pendingStatusChange.status);
    setPendingStatusChange(null);
    await loadOrders();
  };

  const filteredOrders = orders.filter((order) => {
    const query = search.trim().toLowerCase();
    if (!query) {
      return true;
    }

    return [order._id, order.user?.email, order.status]
      .filter(Boolean)
      .some((value) => String(value).toLowerCase().includes(query));
  });

  const paginatedOrders = filteredOrders.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage);

  return (
    <Stack spacing={3}>
      <div>
        <Typography variant="h4">Orders</Typography>
        <Typography color="text.secondary">Review all orders and update fulfillment status.</Typography>
      </div>
      {error && <Alert severity="error">{error}</Alert>}
      <Card>
        <CardContent>
          <TextField
            label="Search orders"
            value={search}
            onChange={(event) => {
              setSearch(event.target.value);
              setPage(0);
            }}
            sx={{ mb: 3, maxWidth: 360 }}
          />
          {loading ? (
            <CircularProgress />
          ) : (
            <>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>Order</TableCell>
                    <TableCell>Customer</TableCell>
                    <TableCell>Items</TableCell>
                    <TableCell>Total</TableCell>
                    <TableCell>Status</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {paginatedOrders.map((order) => (
                    <TableRow key={order._id} hover>
                      <TableCell>{order._id}</TableCell>
                      <TableCell>{order.user?.email || "Unknown"}</TableCell>
                      <TableCell>{order.items?.length || 0}</TableCell>
                      <TableCell>${Number(order.totalAmount || 0).toLocaleString()}</TableCell>
                      <TableCell>
                        <Select
                          size="small"
                          value={order.status}
                          onChange={(event) =>
                            setPendingStatusChange({ id: order._id, orderId: order._id, status: event.target.value })
                          }
                        >
                          {statuses.map((status) => (
                            <MenuItem key={status} value={status}>{status}</MenuItem>
                          ))}
                        </Select>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
              <TablePagination
                component="div"
                count={filteredOrders.length}
                page={page}
                onPageChange={(_, nextPage) => setPage(nextPage)}
                rowsPerPage={rowsPerPage}
                onRowsPerPageChange={(event) => {
                  setRowsPerPage(Number(event.target.value));
                  setPage(0);
                }}
              />
            </>
          )}
        </CardContent>
      </Card>
      <Dialog open={Boolean(pendingStatusChange)} onClose={() => setPendingStatusChange(null)}>
        <DialogTitle>Update order status</DialogTitle>
        <DialogContent>
          <DialogContentText>
            Confirm changing order {pendingStatusChange?.orderId || ""} to {pendingStatusChange?.status || ""}.
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setPendingStatusChange(null)}>Cancel</Button>
          <Button onClick={handleStatusChange}>Confirm</Button>
        </DialogActions>
      </Dialog>
    </Stack>
  );
};

export default AdminOrders;
