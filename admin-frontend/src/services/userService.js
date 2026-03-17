import api from "./api";

export const adminLogin = async (email, password) => {
  const { data } = await api.post("/api/login", { email, password });
  return data;
};

export const getUsers = async () => {
  const { data } = await api.get("/api/admin/users");
  return data.users || [];
};

export const updateUserStatus = async (id, isActive) => {
  const { data } = await api.patch(`/api/admin/users/${id}/status`, { isActive });
  return data.user;
};

export const getAnalytics = async () => {
  const { data } = await api.get("/api/admin/analytics");
  return data;
};
