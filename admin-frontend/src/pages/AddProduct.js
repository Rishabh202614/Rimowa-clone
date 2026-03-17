import React from "react";
import { useNavigate } from "react-router-dom";
import { Alert, Box, Button, Card, CardContent, FormControlLabel, Stack, Switch, TextField, Typography } from "@mui/material";
import { createProduct, uploadProductImage } from "../services/productService";

const initialState = {
  name: "",
  category: "",
  price: "",
  description: "",
  image: "",
  colors: "",
  material: "",
  size: "",
  stock: "0",
  isFeatured: false,
  isNew: false,
};

const AddProduct = () => {
  const navigate = useNavigate();
  const [form, setForm] = React.useState(initialState);
  const [error, setError] = React.useState("");
  const [isUploadingImage, setIsUploadingImage] = React.useState(false);

  const handleChange = (event) => {
    const { name, value, checked, type } = event.target;
    setForm((current) => ({ ...current, [name]: type === "checkbox" ? checked : value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      await createProduct({
        ...form,
        price: Number(form.price),
        stock: Number(form.stock),
        colors: form.colors.split(",").map((item) => item.trim()).filter(Boolean),
      });
      navigate("/products");
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Unable to create product.");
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

  return (
    <Card>
      <CardContent>
        <Stack spacing={3} component="form" onSubmit={handleSubmit}>
          <Box>
            <Typography variant="h4">Add Product</Typography>
            <Typography color="text.secondary">Create a new product for the storefront.</Typography>
          </Box>
          {error && <Alert severity="error">{error}</Alert>}
          <TextField label="Name" name="name" value={form.name} onChange={handleChange} required />
          <TextField label="Category" name="category" value={form.category} onChange={handleChange} required />
          <TextField label="Price" name="price" type="number" value={form.price} onChange={handleChange} required />
          <TextField label="Description" name="description" value={form.description} onChange={handleChange} multiline minRows={4} required />
          <TextField label="Image URL" name="image" value={form.image} onChange={handleChange} required />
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
          <TextField label="Colors (comma separated)" name="colors" value={form.colors} onChange={handleChange} />
          <TextField label="Material" name="material" value={form.material} onChange={handleChange} />
          <TextField label="Size" name="size" value={form.size} onChange={handleChange} />
          <TextField label="Stock" name="stock" type="number" value={form.stock} onChange={handleChange} />
          <Stack direction="row" spacing={2}>
            <FormControlLabel control={<Switch checked={form.isFeatured} onChange={handleChange} name="isFeatured" />} label="Featured" />
            <FormControlLabel control={<Switch checked={form.isNew} onChange={handleChange} name="isNew" />} label="New" />
          </Stack>
          <Stack direction="row" spacing={2}>
            <Button type="submit" variant="contained">Create Product</Button>
            <Button onClick={() => navigate("/products")}>Cancel</Button>
          </Stack>
        </Stack>
      </CardContent>
    </Card>
  );
};

export default AddProduct;
