import React from "react";
import { Navigate, useLocation } from "react-router-dom";
import { getAdminUser, getToken } from "../services/api";

const AdminRoute = ({ children }) => {
  const location = useLocation();
  const token = getToken();
  const adminUser = getAdminUser();

  if (!token || !adminUser || adminUser.role !== "admin") {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  return children;
};

export default AdminRoute;
