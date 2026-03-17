import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Alert, Box, Button, Card, CardContent, Stack, TextField, Typography } from "@mui/material";
import { adminLogin } from "../services/userService";
import { clearAdminSession, setAdminUser, setToken } from "../services/api";

const AdminLogin = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (event) => {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError("");

    try {
      const data = await adminLogin(form.email, form.password);
      if (data.user?.role !== "admin") {
        clearAdminSession();
        setError("This account does not have admin access.");
        return;
      }

      setToken(data.token);
      setAdminUser(data.user);
      const nextPath = location.state?.from?.pathname || "/dashboard";
      navigate(nextPath, { replace: true });
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Unable to sign in.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "grid",
        placeItems: "center",
        background: "radial-gradient(circle at top left, #f4dfcb 0%, #f5f3ef 45%, #e5e7eb 100%)",
        p: 2,
      }}
    >
      <Card sx={{ width: "100%", maxWidth: 480, boxShadow: "0 30px 80px rgba(17,24,39,0.12)" }}>
        <CardContent sx={{ p: 4 }}>
          <Stack spacing={3} component="form" onSubmit={handleSubmit}>
            <Box>
              <Typography variant="overline" sx={{ letterSpacing: 3, color: "#d4a373" }}>
                ADMIN ACCESS
              </Typography>
              <Typography variant="h4">Sign in</Typography>
            </Box>
            {error && <Alert severity="error">{error}</Alert>}
            <TextField label="Email" name="email" value={form.email} onChange={handleChange} fullWidth required />
            <TextField
              label="Password"
              name="password"
              type="password"
              value={form.password}
              onChange={handleChange}
              fullWidth
              required
            />
            <Button type="submit" variant="contained" size="large" disabled={loading}>
              {loading ? "Signing in..." : "Login"}
            </Button>
          </Stack>
        </CardContent>
      </Card>
    </Box>
  );
};

export default AdminLogin;
