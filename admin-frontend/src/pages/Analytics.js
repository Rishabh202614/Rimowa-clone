import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { CircularProgress } from "@mui/material";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { getFullAnalytics } from "../services/analyticsService";

const REFRESH_INTERVAL_MS = 30000;
const PIE_COLORS = ["#0f172a", "#c26d31", "#0f766e", "#7c2d12", "#334155", "#4338ca"];

const currencyFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

const compactCurrencyFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  notation: "compact",
  maximumFractionDigits: 1,
});

const formatCurrency = (value) => currencyFormatter.format(value || 0);

const formatMonthLabel = (value) => {
  if (!value) return "";

  const [year, month] = value.split("-");
  const date = new Date(Number(year), Number(month) - 1, 1);

  return date.toLocaleDateString("en-US", { month: "short", year: "2-digit" });
};

const formatCategory = (value) => {
  if (!value) return "Uncategorized";

  return value
    .split(/[-_\s]+/)
    .filter(Boolean)
    .map((part) => part[0].toUpperCase() + part.slice(1))
    .join(" ");
};

const MetricCard = ({ label, value, detail }) => (
  <div className="relative overflow-hidden rounded-[28px] border border-white/60 bg-white/80 p-6 shadow-[0_24px_60px_rgba(15,23,42,0.08)] backdrop-blur">
    <div className="absolute inset-x-6 top-0 h-px bg-gradient-to-r from-slate-200 via-amber-400 to-transparent" />
    <p className="text-xs font-semibold uppercase tracking-[0.28em] text-slate-500">{label}</p>
    <p className="mt-5 text-3xl font-extrabold text-slate-950">{value}</p>
    <p className="mt-2 text-sm text-slate-500">{detail}</p>
  </div>
);

const ChartShell = ({ title, subtitle, children }) => (
  <section className="rounded-[32px] border border-slate-200/80 bg-white/90 p-6 shadow-[0_24px_70px_rgba(15,23,42,0.08)] backdrop-blur">
    <div className="mb-6 flex items-start justify-between gap-4">
      <div>
        <h2 className="text-xl font-bold text-slate-950">{title}</h2>
        <p className="mt-1 text-sm text-slate-500">{subtitle}</p>
      </div>
    </div>
    {children}
  </section>
);

const EmptyState = ({ message }) => (
  <div className="flex h-full min-h-[260px] items-center justify-center rounded-[24px] border border-dashed border-slate-200 bg-slate-50/80 px-6 text-center text-sm text-slate-500">
    {message}
  </div>
);

const RevenueTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) {
    return null;
  }

  return (
    <div className="rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-xl">
      <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">{formatMonthLabel(label)}</p>
      {payload.map((entry) => (
        <div key={entry.dataKey} className="mt-2 flex items-center justify-between gap-8 text-sm text-slate-700">
          <span>{entry.name}</span>
          <span className="font-semibold text-slate-950">{formatCurrency(entry.value)}</span>
        </div>
      ))}
    </div>
  );
};

const Analytics = () => {
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [lastUpdated, setLastUpdated] = useState(null);
  const isMounted = useRef(true);

  // Stable loader — single network trip to /api/admin/analytics which runs all
  // aggregations server-side in one request instead of 4 parallel calls.
  const loadAnalytics = useCallback(async ({ background = false } = {}) => {
    if (!background && isMounted.current) setLoading(true);
    try {
      const data = await getFullAnalytics();
      if (!isMounted.current) return;
      setAnalytics(data);
      setError("");
      setLastUpdated(new Date());
    } catch (err) {
      if (isMounted.current) {
        setError(err.response?.data?.message || "Unable to load revenue analytics.");
      }
    } finally {
      if (isMounted.current) setLoading(false);
    }
  }, []);

  useEffect(() => {
    isMounted.current = true;
    loadAnalytics();

    const intervalId = window.setInterval(() => {
      loadAnalytics({ background: true });
    }, REFRESH_INTERVAL_MS);

    const handleVisibilityChange = () => {
      if (document.visibilityState === "visible") {
        loadAnalytics({ background: true });
      }
    };
    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      isMounted.current = false;
      window.clearInterval(intervalId);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, [loadAnalytics]);

  // Derive each data slice with useMemo so chart sections only re-render when
  // their specific slice changes, not on every state update.
  const summary = useMemo(() => analytics?.summary || {}, [analytics]);
  const monthlyRevenue = useMemo(() => analytics?.monthlyRevenue || [], [analytics]);
  const topProducts = useMemo(() => analytics?.topProducts || [], [analytics]);
  const topCustomers = useMemo(() => analytics?.topCustomers || [], [analytics]);
  const revenueByCategory = useMemo(() => analytics?.revenueByCategory || [], [analytics]);

  if (loading && !analytics) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <CircularProgress color="inherit" />
      </div>
    );
  }

  return (
    <div className="min-h-[calc(100vh-120px)] rounded-[36px] bg-[radial-gradient(circle_at_top_left,_rgba(194,109,49,0.16),_transparent_35%),radial-gradient(circle_at_top_right,_rgba(15,118,110,0.12),_transparent_30%),linear-gradient(180deg,_rgba(248,245,239,0.94)_0%,_rgba(255,255,255,0.98)_100%)] p-4 md:p-8">
      <div className="mx-auto max-w-7xl space-y-8">
        <section className="overflow-hidden rounded-[36px] border border-white/70 bg-slate-950 px-6 py-8 text-white shadow-[0_28px_80px_rgba(15,23,42,0.24)] md:px-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <p className="text-xs font-semibold uppercase tracking-[0.4em] text-amber-300">Revenue Analytics</p>
              <h1 className="mt-4 text-3xl font-extrabold tracking-tight md:text-5xl">Live revenue intelligence from completed orders.</h1>
              <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-300 md:text-base">
                Every chart on this page is computed from the MongoDB order collection and refreshes automatically as order statuses and totals change.
              </p>
            </div>
            <div className="rounded-[28px] border border-white/10 bg-white/5 px-5 py-4 text-sm text-slate-200 backdrop-blur">
              <p className="font-semibold text-white">Auto-refresh</p>
              <p className="mt-1">Every 30 seconds and when the tab becomes active again.</p>
              <p className="mt-3 text-xs uppercase tracking-[0.24em] text-slate-400">
                {lastUpdated ? `Last updated ${lastUpdated.toLocaleTimeString()}` : "Waiting for first sync"}
              </p>
            </div>
          </div>
          {error ? (
            <div className="mt-6 rounded-2xl border border-rose-400/40 bg-rose-500/10 px-4 py-3 text-sm text-rose-100">{error}</div>
          ) : null}
        </section>

        <section className="grid gap-4 md:grid-cols-3">
          <MetricCard
            label="Total Revenue"
            value={formatCurrency(summary.totalRevenue)}
            detail={`${summary.deliveredOrders || 0} delivered orders counted`}
          />
          <MetricCard
            label="Net Revenue"
            value={formatCurrency(summary.netRevenue)}
            detail={`${formatCurrency(summary.totalDiscounts)} discounts and ${formatCurrency(summary.totalRefunds)} refunds removed`}
          />
          <MetricCard
            label="Average Order Value"
            value={formatCurrency(summary.averageOrderValue)}
            detail="Based on delivered orders only"
          />
        </section>

        <section className="grid gap-6 xl:grid-cols-[1.7fr_1fr]">
          <ChartShell title="Monthly Revenue Trend" subtitle="Gross and net revenue by delivery month.">
            {monthlyRevenue.length ? (
              <div className="h-[360px]">
                <ResponsiveContainer>
                  <LineChart data={monthlyRevenue} margin={{ top: 16, right: 16, left: 0, bottom: 0 }}>
                    <CartesianGrid stroke="#e2e8f0" strokeDasharray="4 4" vertical={false} />
                    <XAxis dataKey="month" tickFormatter={formatMonthLabel} tick={{ fill: "#475569", fontSize: 12 }} axisLine={false} tickLine={false} />
                    <YAxis tickFormatter={(value) => compactCurrencyFormatter.format(value)} tick={{ fill: "#475569", fontSize: 12 }} axisLine={false} tickLine={false} width={88} />
                    <Tooltip content={<RevenueTooltip />} />
                    <Legend />
                    <Line type="monotone" dataKey="totalRevenue" name="Total Revenue" stroke="#c26d31" strokeWidth={3} dot={{ r: 3 }} activeDot={{ r: 5 }} />
                    <Line type="monotone" dataKey="netRevenue" name="Net Revenue" stroke="#0f766e" strokeWidth={3} dot={{ r: 3 }} activeDot={{ r: 5 }} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            ) : (
              <EmptyState message="Monthly revenue will appear here as delivered orders accumulate." />
            )}
          </ChartShell>

          <ChartShell title="Revenue by Category" subtitle="Delivered order revenue grouped by product category.">
            {revenueByCategory.length ? (
              <div className="h-[360px]">
                <ResponsiveContainer>
                  <PieChart>
                    <Tooltip formatter={(value) => formatCurrency(value)} />
                    <Pie data={revenueByCategory} dataKey="revenue" nameKey="category" innerRadius={72} outerRadius={116} paddingAngle={2}>
                      {revenueByCategory.map((entry, index) => (
                        <Cell key={`${entry.category}-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                      ))}
                    </Pie>
                    <Legend formatter={(value) => formatCategory(value)} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            ) : (
              <EmptyState message="Category revenue will appear here when delivered orders contain product revenue." />
            )}
          </ChartShell>
        </section>

        <section className="grid gap-6 xl:grid-cols-[1.2fr_1fr]">
          <ChartShell title="Top Products Revenue" subtitle="Revenue contribution by product from delivered orders.">
            {topProducts.length ? (
              <div className="h-[380px]">
                <ResponsiveContainer>
                  <BarChart data={topProducts} layout="vertical" margin={{ top: 8, right: 16, left: 16, bottom: 8 }}>
                    <CartesianGrid stroke="#e2e8f0" strokeDasharray="4 4" horizontal={false} />
                    <XAxis type="number" tickFormatter={(value) => compactCurrencyFormatter.format(value)} tick={{ fill: "#475569", fontSize: 12 }} axisLine={false} tickLine={false} />
                    <YAxis type="category" dataKey="name" width={140} tick={{ fill: "#334155", fontSize: 12 }} axisLine={false} tickLine={false} />
                    <Tooltip formatter={(value) => formatCurrency(value)} />
                    <Bar dataKey="revenue" name="Revenue" fill="#0f172a" radius={[0, 14, 14, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            ) : (
              <EmptyState message="Top product revenue will populate once delivered orders contain product line items." />
            )}
          </ChartShell>

          <ChartShell title="Top Customers by Revenue" subtitle="Customers ranked by delivered order spend after discounts.">
            {topCustomers.length ? (
              <div className="overflow-hidden rounded-[24px] border border-slate-200">
                <div className="grid grid-cols-[minmax(0,1.5fr)_110px_120px] gap-4 bg-slate-950 px-5 py-4 text-xs font-semibold uppercase tracking-[0.24em] text-slate-300">
                  <span>Customer</span>
                  <span>Orders</span>
                  <span>Revenue</span>
                </div>
                <div className="divide-y divide-slate-200 bg-white">
                  {topCustomers.map((customer) => (
                    <div key={customer.userId} className="grid grid-cols-[minmax(0,1.5fr)_110px_120px] gap-4 px-5 py-4 text-sm text-slate-700">
                      <div>
                        <p className="font-semibold text-slate-950">{customer.name}</p>
                        <p className="mt-1 truncate text-xs text-slate-500">{customer.email}</p>
                      </div>
                      <span className="font-medium text-slate-600">{customer.ordersCount}</span>
                      <span className="font-semibold text-slate-950">{formatCurrency(customer.totalSpent)}</span>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <EmptyState message="Top customer rankings will appear once delivered orders are available." />
            )}
          </ChartShell>
        </section>
      </div>
    </div>
  );
};

export default Analytics;