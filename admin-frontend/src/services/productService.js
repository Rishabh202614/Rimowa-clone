import api from "./api";

export const getProducts = async () => {
  const { data } = await api.get("/api/admin/products");
  return Array.isArray(data) ? data : data.data || [];
};

export const getProductById = async (id) => {
  const { data } = await api.get(`/api/admin/products/${id}`);
  return data;
};

export const createProduct = async (payload) => {
  const { data } = await api.post("/api/admin/products", payload);
  return data.product;
};

const fileToDataUrl = (file) => new Promise((resolve, reject) => {
  const reader = new FileReader();
  reader.onload = () => resolve(reader.result);
  reader.onerror = () => reject(new Error("Failed to read image file."));
  reader.readAsDataURL(file);
});

export const uploadProductImage = async (file) => {
  const imageData = await fileToDataUrl(file);
  const { data } = await api.post("/api/admin/upload/image", {
    imageData,
    imageName: file.name,
  });

  return data.url;
};

export const updateProduct = async (id, payload) => {
  const { data } = await api.put(`/api/admin/products/${id}`, payload);
  return data.product;
};

export const deleteProduct = async (id) => {
  await api.delete(`/api/admin/products/${id}`);
};
