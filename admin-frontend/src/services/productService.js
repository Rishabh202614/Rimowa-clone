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

export const updateProduct = async (id, payload) => {
  const { data } = await api.put(`/api/admin/products/${id}`, payload);
  return data.product;
};

export const deleteProduct = async (id) => {
  await api.delete(`/api/admin/products/${id}`);
};
