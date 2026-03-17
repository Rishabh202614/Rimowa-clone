import React, { useState } from "react";
import { Outlet, useNavigate } from "react-router-dom";
import { Box, Drawer } from "@mui/material";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";
import { clearAdminSession } from "../services/api";

const AdminLayout = () => {
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLogout = () => {
    clearAdminSession();
    navigate("/login", { replace: true });
  };

  return (
    <Box sx={{ display: "flex", minHeight: "100vh", backgroundColor: "#f5f3ef" }}>
      <Sidebar onLogout={handleLogout} />
      <Drawer open={mobileOpen} onClose={() => setMobileOpen(false)}>
        <Sidebar onLogout={handleLogout} mobile />
      </Drawer>
      <Box sx={{ flex: 1 }}>
        <Topbar onMenuClick={() => setMobileOpen(true)} onLogout={handleLogout} />
        <Box sx={{ p: { xs: 2, md: 4 } }}>
          <Outlet />
        </Box>
      </Box>
    </Box>
  );
};

export default AdminLayout;
