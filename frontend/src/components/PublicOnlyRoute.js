import React from "react";
import { Navigate } from "react-router-dom";
import { getToken } from "../utils/api";

const PublicOnlyRoute = ({ children }) => {
  const token = getToken();

  if (token) {
    return <Navigate to="/profile" replace />;
  }

  return children;
};

export default PublicOnlyRoute;