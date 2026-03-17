import React, { useEffect, useState } from "react";
import { Box, Card, CardContent, CircularProgress, Grid, Stack, Typography } from "@mui/material";
import { ResponsiveContainer, AreaChart, Area, XAxis, Tooltip } from "recharts";
import { getAnalytics } from "../services/userService";

const metricCards = [
  { label: "Total Products", key: "totalProducts" },
  { label: "Total Orders", key: "totalOrders" },
  { label: "Total Users", key: "totalUsers" },
  { label: "Total Revenue", key: "totalRevenue", currency: true },
];

const Dashboard = () => {
  const [analytics, setAnalytics] = useState(null);

  useEffect(() => {
    getAnalytics().then(setAnalytics).catch(() => setAnalytics({ summary: {}, monthlySales: [] }));
  }, []);

  if (!analytics) {
    return <CircularProgress />;
  }

  return (
    <Stack spacing={3}>
      <Box>
        <Typography variant="h4">Dashboard</Typography>
        <Typography color="text.secondary">High-level performance across products, orders, users, and revenue.</Typography>
      </Box>
      <Grid container spacing={3}>
        {metricCards.map((item) => (
          <Grid item xs={12} sm={6} lg={3} key={item.key}>
            <Card>
              <CardContent>
                <Typography color="text.secondary">{item.label}</Typography>
                <Typography variant="h4" sx={{ mt: 1 }}>
                  {item.currency
                    ? `$${Number(analytics.summary?.[item.key] || 0).toLocaleString()}`
                    : Number(analytics.summary?.[item.key] || 0).toLocaleString()}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
      <Card>
        <CardContent>
          <Typography variant="h6" sx={{ mb: 2 }}>Revenue Trend</Typography>
          <Box sx={{ height: 320 }}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={analytics.monthlySales || []}>
                <defs>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#d4a373" stopOpacity={0.7} />
                    <stop offset="95%" stopColor="#d4a373" stopOpacity={0.05} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="month" />
                <Tooltip formatter={(value) => `$${Number(value).toLocaleString()}`} />
                <Area type="monotone" dataKey="revenue" stroke="#111827" fill="url(#colorRevenue)" />
              </AreaChart>
            </ResponsiveContainer>
          </Box>
        </CardContent>
      </Card>
    </Stack>
  );
};

export default Dashboard;
