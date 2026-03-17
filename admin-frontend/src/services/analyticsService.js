import api from "./api";

// Single-call endpoint — returns summary, revenueByCategory, monthlyRevenue,
// topProducts, topCustomers and request stats in one aggregation run.
export const getFullAnalytics = async () => {
  const { data } = await api.get("/api/admin/analytics");
  return data;
};

export const getRevenueAnalytics = async () => {
  const { data } = await api.get("/api/admin/analytics/revenue");
  return data;
};

export const getMonthlyRevenueAnalytics = async () => {
  const { data } = await api.get("/api/admin/analytics/monthly-revenue");
  return data;
};

export const getTopProductsAnalytics = async () => {
  const { data } = await api.get("/api/admin/analytics/top-products");
  return data;
};

export const getTopCustomersAnalytics = async () => {
  const { data } = await api.get("/api/admin/analytics/top-customers");
  return data;
};