import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Alert, Box, Button, Card, CardContent, CircularProgress, FormControlLabel, Stack, Switch, TextField, Typography } from "@mui/material";
import { getProductById, updateProduct, uploadProductImage } from "../services/productService";

const EditProduct = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState(null);
  const [error, setError] = useState("");
  const [isUploadingImage, setIsUploadingImage] = useState(false);

  useEffect(() => {
    getProductById(id)
      .then((product) => {
        setForm({
          ...product,
          colors: Array.isArray(product.colors) ? product.colors.join(", ") : "",
        });
      })
      .catch((requestError) => setError(requestError.response?.data?.message || "Unable to load product."));
  }, [id]);

  const handleChange = (event) => {
    const { name, value, checked, type } = event.target;
    setForm((current) => ({ ...current, [name]: type === "checkbox" ? checked : value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      await updateProduct(id, {
        ...form,
        price: Number(form.price),
        stock: Number(form.stock),
        colors: String(form.colors || "").split(",").map((item) => item.trim()).filter(Boolean),
      });
      navigate("/products");
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Unable to update product.");
    }
  };

  const handleImageUpload = async (event) => {
    const file = event.target.files?.[0];
    if (!file) {
      return;
    }

    setError("");
    setIsUploadingImage(true);
    try {
      const imageUrl = await uploadProductImage(file);
      setForm((current) => ({ ...current, image: imageUrl }));
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Unable to upload image.");
    } finally {
      setIsUploadingImage(false);
      event.target.value = "";
    }
  };

  if (!form) {
    return <CircularProgress />;
  }

  return (
    <Card>
      <CardContent>
        <Stack spacing={3} component="form" onSubmit={handleSubmit}>
          <Box>
            <Typography variant="h4">Edit Product</Typography>
            <Typography color="text.secondary">Update product details and catalog metadata.</Typography>
          </Box>
          {error && <Alert severity="error">{error}</Alert>}
          <TextField label="Name" name="name" value={form.name || ""} onChange={handleChange} required />
          <TextField label="Category" name="category" value={form.category || ""} onChange={handleChange} required />
          <TextField label="Price" name="price" type="number" value={form.price || 0} onChange={handleChange} required />
          <TextField label="Description" name="description" value={form.description || ""} onChange={handleChange} multiline minRows={4} required />
          <TextField label="Image URL" name="image" value={form.image || ""} onChange={handleChange} required />
          <Stack direction="row" spacing={2} alignItems="center">
            <Button component="label" variant="outlined" disabled={isUploadingImage}>
              {isUploadingImage ? "Uploading..." : "Upload to Cloudinary"}
              <input hidden type="file" accept="image/*" onChange={handleImageUpload} />
            </Button>
            {form.image && (
              <Typography variant="body2" color="text.secondary">
                Image uploaded
              </Typography>
            )}
          </Stack>
          <TextField label="Colors (comma separated)" name="colors" value={form.colors || ""} onChange={handleChange} />
          <TextField label="Material" name="material" value={form.material || ""} onChange={handleChange} />
          <TextField label="Size" name="size" value={form.size || ""} onChange={handleChange} />
          <TextField label="Stock" name="stock" type="number" value={form.stock || 0} onChange={handleChange} />
          <Stack direction="row" spacing={2}>
            <FormControlLabel control={<Switch checked={Boolean(form.isFeatured)} onChange={handleChange} name="isFeatured" />} label="Featured" />
            <FormControlLabel control={<Switch checked={Boolean(form.isNew)} onChange={handleChange} name="isNew" />} label="New" />
          </Stack>
          <Stack direction="row" spacing={2}>
            <Button type="submit" variant="contained">Save Changes</Button>
            <Button onClick={() => navigate("/products")}>Cancel</Button>
          </Stack>
        </Stack>
      </CardContent>
    </Card>
  );
};

export default EditProduct;
