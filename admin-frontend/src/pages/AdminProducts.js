import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Alert,
  Box,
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
  Table,
  TableBody,
  TableCell,
  TableHead,
  TablePagination,
  TableRow,
  TextField,
  Typography,
} from "@mui/material";
import { deleteProduct, getProducts } from "../services/productService";

const AdminProducts = () => {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [productToDelete, setProductToDelete] = useState(null);

  const loadProducts = async () => {
    setLoading(true);
    try {
      setProducts(await getProducts());
      setError("");
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Unable to load products.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProducts();
  }, []);

  const handleDelete = async () => {
    if (!productToDelete) {
      return;
    }

    await deleteProduct(productToDelete.id || productToDelete._id);
    setProductToDelete(null);
    await loadProducts();
  };

  const filteredProducts = products.filter((product) => {
    const query = search.trim().toLowerCase();
    if (!query) {
      return true;
    }

    return [product.name, product.category, product.material]
      .filter(Boolean)
      .some((value) => String(value).toLowerCase().includes(query));
  });

  const paginatedProducts = filteredProducts.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage);

  return (
    <Stack spacing={3}>
      <Stack direction="row" justifyContent="space-between" alignItems="center">
        <Box>
          <Typography variant="h4">Products</Typography>
          <Typography color="text.secondary">Create, edit, and remove products from the catalog.</Typography>
        </Box>
        <Button variant="contained" onClick={() => navigate("/products/new")}>Add Product</Button>
      </Stack>
      {error && <Alert severity="error">{error}</Alert>}
      <Card>
        <CardContent>
          <TextField
            label="Search products"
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
                    <TableCell>Category</TableCell>
                    <TableCell>Price</TableCell>
                    <TableCell>Stock</TableCell>
                    <TableCell>Tags</TableCell>
                    <TableCell align="right">Actions</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {paginatedProducts.map((product) => {
                    const productId = product.id || product._id;
                    return (
                      <TableRow key={productId} hover>
                        <TableCell>{product.name}</TableCell>
                        <TableCell sx={{ textTransform: "capitalize" }}>{product.category}</TableCell>
                        <TableCell>${Number(product.price || 0).toLocaleString()}</TableCell>
                        <TableCell>{product.stock}</TableCell>
                        <TableCell>
                          <Stack direction="row" spacing={1}>
                            {product.isFeatured && <Chip label="Featured" size="small" />}
                            {product.isNew && <Chip label="New" size="small" color="secondary" />}
                          </Stack>
                        </TableCell>
                        <TableCell align="right">
                          <Stack direction="row" spacing={1} justifyContent="flex-end">
                            <Button size="small" onClick={() => navigate(`/products/${productId}/edit`)}>Edit</Button>
                            <Button size="small" color="error" onClick={() => setProductToDelete(product)}>Delete</Button>
                          </Stack>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
              <TablePagination
                component="div"
                count={filteredProducts.length}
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
      <Dialog open={Boolean(productToDelete)} onClose={() => setProductToDelete(null)}>
        <DialogTitle>Delete product</DialogTitle>
        <DialogContent>
          <DialogContentText>
            This will permanently remove {productToDelete?.name || "this product"} from the catalog.
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setProductToDelete(null)}>Cancel</Button>
          <Button color="error" onClick={handleDelete}>Delete</Button>
        </DialogActions>
      </Dialog>
    </Stack>
  );
};

export default AdminProducts;
