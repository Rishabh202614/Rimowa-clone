import React, { useEffect, useState } from "react";
import {
  Alert,
  Button,
  Card,
  CardContent,
  Chip,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  Stack,
  Switch,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TablePagination,
  TableRow,
  TextField,
  Typography,
} from "@mui/material";
import { getUsers, updateUserStatus } from "../services/userService";

const AdminUsers = () => {
  const [users, setUsers] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [pendingUserStatus, setPendingUserStatus] = useState(null);

  const loadUsers = async () => {
    setLoading(true);
    try {
      setUsers(await getUsers());
      setError("");
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Unable to load users.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const handleToggle = async () => {
    if (!pendingUserStatus) {
      return;
    }

    await updateUserStatus(pendingUserStatus.id, pendingUserStatus.isActive);
    setPendingUserStatus(null);
    await loadUsers();
  };

  const filteredUsers = users.filter((user) => {
    const query = search.trim().toLowerCase();
    if (!query) {
      return true;
    }

    return [user.firstName, user.lastName, user.email, user.role]
      .filter(Boolean)
      .some((value) => String(value).toLowerCase().includes(query));
  });

  const paginatedUsers = filteredUsers.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage);

  return (
    <Stack spacing={3}>
      <div>
        <Typography variant="h4">Users</Typography>
        <Typography color="text.secondary">Manage registered users and deactivate access when needed.</Typography>
      </div>
      {error && <Alert severity="error">{error}</Alert>}
      <Card>
        <CardContent>
          <TextField
            label="Search users"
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
                    <TableCell>Name</TableCell>
                    <TableCell>Email</TableCell>
                    <TableCell>Role</TableCell>
                    <TableCell>Email Verified</TableCell>
                    <TableCell>Active</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {paginatedUsers.map((user) => (
                    <TableRow key={user._id} hover>
                      <TableCell>{`${user.firstName || ""} ${user.lastName || ""}`.trim() || "User"}</TableCell>
                      <TableCell>{user.email}</TableCell>
                      <TableCell>
                        <Chip label={user.role} size="small" color={user.role === "admin" ? "secondary" : "default"} />
                      </TableCell>
                      <TableCell>{user.isEmailVerified ? "Yes" : "No"}</TableCell>
                      <TableCell>
                        <Switch
                          checked={Boolean(user.isActive)}
                          onChange={(event) =>
                            setPendingUserStatus({
                              id: user._id,
                              name: `${user.firstName || ""} ${user.lastName || ""}`.trim() || user.email,
                              isActive: event.target.checked,
                            })
                          }
                        />
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
              <TablePagination
                component="div"
                count={filteredUsers.length}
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
      <Dialog open={Boolean(pendingUserStatus)} onClose={() => setPendingUserStatus(null)}>
        <DialogTitle>Update user status</DialogTitle>
        <DialogContent>
          <DialogContentText>
            {pendingUserStatus?.isActive ? "Reactivate" : "Deactivate"} {pendingUserStatus?.name || "this user"}?
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setPendingUserStatus(null)}>Cancel</Button>
          <Button onClick={handleToggle}>Confirm</Button>
        </DialogActions>
      </Dialog>
    </Stack>
  );
};

export default AdminUsers;
