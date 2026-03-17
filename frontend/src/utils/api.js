const API_BASE_URL = process.env.REACT_APP_API_URL || "";

export const getToken = () => localStorage.getItem("auth_token");

export const setToken = (token) => localStorage.setItem("auth_token", token);

export const removeToken = () => localStorage.removeItem("auth_token");

export const getUser = () => {
  const user = localStorage.getItem("user");
  return user ? JSON.parse(user) : null;
};

export const setUser = (user) => localStorage.setItem("user", JSON.stringify(user));

export const removeUser = () => localStorage.removeItem("user");

export const apiCall = async (endpoint, options = {}) => {
  const headers = {
    "Content-Type": "application/json",
    ...options.headers,
  };

  const token = getToken();
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers,
  });

  const data = await response.json();

  if (response.status === 401) {
    removeToken();
    removeUser();
    // Only hard-redirect to login for session errors (auth endpoints return
    // a specific message). Payment/other 401s (e.g. from Razorpay passthrough)
    // should NOT force-logout — just clear and let React guards handle it.
    const isAuthError =
      data?.message?.toLowerCase().includes("token") ||
      data?.message?.toLowerCase().includes("not authorized") ||
      data?.message?.toLowerCase().includes("no longer exists");
    if (
      isAuthError &&
      typeof window !== "undefined" &&
      !window.location.pathname.includes("/login")
    ) {
      window.location.href = "/login";
    }
  }

  if (!response.ok) {
    throw {
      status: response.status,
      message: data.message || "API error",
      data,
    };
  }

  return { status: response.status, data };
};
