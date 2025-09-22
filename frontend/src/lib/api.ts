// src/lib/api.ts
const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:5000";

function qs(params?: Record<string, string | number | undefined>) {
  if (!params) return "";
  const s = new URLSearchParams();
  Object.entries(params).forEach(([k, v]) => {
    if (v !== undefined && v !== null && v !== "") s.append(k, String(v));
  });
  const str = s.toString();
  return str ? `?${str}` : "";
}

async function apiGet<T>(
  path: string,
  params?: Record<string, any>
): Promise<T> {
  const res = await fetch(`${API_BASE}${path}${qs(params)}`, {
    headers: { "Content-Type": "application/json" },
  });
  if (!res.ok) throw new Error(`GET ${path} failed: ${res.status}`);
  return res.json();
}

// Specific endpoints
export const fetchSales = (params?: any) => apiGet("/api/sales", params);
export const fetchKPI = (params?: any) => apiGet("/api/kpi", params);
export const fetchRegionSales = (params?: any) =>
  apiGet("/api/sales/region", params);
export const fetchCategorySales = (params?: any) =>
  apiGet("/api/sales/category", params);
export const fetchMonthlySales = (params?: any) =>
  apiGet("/api/sales/monthly", params);
