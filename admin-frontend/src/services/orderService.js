import api from "./api";

export const getOrders = async () => {
  const { data } = await api.get("/api/admin/orders");
  return data.orders || [];
};

export const updateOrderStatus = async (id, status) => {
  const { data } = await api.patch(`/api/admin/orders/${id}/status`, { status });
  return data.order;
};
