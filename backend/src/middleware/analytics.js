const analyticsStore = {
  totalRequests: 0,
  routes: {},
  statusCodes: {},
  averageResponseTimeMs: 0,
};

const trackAnalytics = (req, res, next) => {
  const startedAt = Date.now();
  analyticsStore.totalRequests += 1;

  const routeKey = `${req.method} ${req.path}`;
  analyticsStore.routes[routeKey] = (analyticsStore.routes[routeKey] || 0) + 1;

  res.on("finish", () => {
    const elapsed = Date.now() - startedAt;
    const statusKey = String(res.statusCode);
    analyticsStore.statusCodes[statusKey] = (analyticsStore.statusCodes[statusKey] || 0) + 1;

    const n = analyticsStore.totalRequests;
    analyticsStore.averageResponseTimeMs =
      (analyticsStore.averageResponseTimeMs * (n - 1) + elapsed) / n;
  });

  next();
};

const getAnalyticsSnapshot = () => ({
  ...analyticsStore,
  averageResponseTimeMs: Number(analyticsStore.averageResponseTimeMs.toFixed(2)),
});

module.exports = { trackAnalytics, getAnalyticsSnapshot };
