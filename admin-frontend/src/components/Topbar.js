import React from "react";
import { Menu as MenuIcon, Logout as LogoutIcon } from "@mui/icons-material";
import { AppBar, Box, IconButton, Stack, Toolbar, Typography, Button } from "@mui/material";
import { getAdminUser } from "../services/api";

const Topbar = ({ onMenuClick, onLogout }) => {
  const adminUser = getAdminUser();

  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        bgcolor: "rgba(255,255,255,0.82)",
        backdropFilter: "blur(16px)",
        color: "#111827",
        borderBottom: "1px solid rgba(17,24,39,0.08)",
      }}
    >
      <Toolbar sx={{ justifyContent: "space-between", gap: 2 }}>
        <Stack direction="row" spacing={2} alignItems="center">
          <IconButton sx={{ display: { md: "none" } }} onClick={onMenuClick}>
            <MenuIcon />
          </IconButton>
          <Box>
            <Typography variant="overline" sx={{ color: "#9ca3af", letterSpacing: 2 }}>
              ADMIN DASHBOARD
            </Typography>
            <Typography variant="h6">Welcome back, {adminUser?.firstName || "Admin"}</Typography>
          </Box>
        </Stack>
        <Button onClick={onLogout} startIcon={<LogoutIcon />} sx={{ textTransform: "none" }}>
          Logout
        </Button>
      </Toolbar>
    </AppBar>
  );
};

export default Topbar;
