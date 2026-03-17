import React from "react";
import { NavLink } from "react-router-dom";
import {
  Analytics as AnalyticsIcon,
  Dashboard as DashboardIcon,
  Inventory2 as Inventory2Icon,
  Logout as LogoutIcon,
  ReceiptLong as ReceiptLongIcon,
  People as PeopleIcon,
} from "@mui/icons-material";
import { Box, Button, Stack, Typography } from "@mui/material";

const menuItems = [
  { label: "Dashboard", path: "/dashboard", icon: <DashboardIcon fontSize="small" /> },
  { label: "Products", path: "/products", icon: <Inventory2Icon fontSize="small" /> },
  { label: "Orders", path: "/orders", icon: <ReceiptLongIcon fontSize="small" /> },
  { label: "Users", path: "/users", icon: <PeopleIcon fontSize="small" /> },
  { label: "Analytics", path: "/analytics", icon: <AnalyticsIcon fontSize="small" /> },
];

const Sidebar = ({ onLogout, mobile = false }) => (
  <Box
    sx={{
      width: 280,
      p: 3,
      background: "linear-gradient(180deg, #111827 0%, #1f2937 100%)",
      color: "#fff",
      display: mobile ? "flex" : { xs: "none", md: "flex" },
      flexDirection: "column",
      justifyContent: "space-between",
      minHeight: "100vh",
      position: mobile ? "relative" : "sticky",
      top: mobile ? "auto" : 0,
    }}
  >
    <Stack spacing={4}>
      <Box>
        <Typography variant="overline" sx={{ letterSpacing: 3, color: "#d4a373" }}>
          RIMOWA CLONE
        </Typography>
        <Typography variant="h5">Admin Console</Typography>
      </Box>
      <Stack spacing={1}>
        {menuItems.map((item) => (
          <Button
            key={item.path}
            component={NavLink}
            to={item.path}
            startIcon={item.icon}
            sx={{
              justifyContent: "flex-start",
              color: "#f9fafb",
              px: 2,
              py: 1.5,
              borderRadius: 3,
              textTransform: "none",
              fontWeight: 600,
              '&.active': {
                backgroundColor: "rgba(212, 163, 115, 0.18)",
                color: "#d4a373",
              },
            }}
          >
            {item.label}
          </Button>
        ))}
      </Stack>
    </Stack>

    <Button
      variant="outlined"
      startIcon={<LogoutIcon fontSize="small" />}
      onClick={onLogout}
      sx={{
        color: "#fff",
        borderColor: "rgba(255,255,255,0.25)",
        textTransform: "none",
        borderRadius: 3,
      }}
    >
      Logout
    </Button>
  </Box>
);

export default Sidebar;
