import { useState, useEffect } from "react";
import { KPICard } from "./KPICard";
import { RegionChart } from "./RegionChart";
import { CategoryChart } from "./CategoryChart";
import { TrendChart } from "./TrendChart";
import { DataTable } from "./DataTable";
import { FilterControls } from "./FilterControls";
import {
  FilterOptions,
  SalesData,
  KPIData,
  RegionSales,
  CategorySales,
  MonthlySales,
} from "@/types/dashboard";
import {
  fetchSales,
  fetchKPI,
  fetchRegionSales,
  fetchCategorySales,
  fetchMonthlySales,
} from "@/lib/api";

export function Dashboard() {
  const [filters, setFilters] = useState<FilterOptions>({
    region: "all",
    dateRange: { start: "", end: "" },
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Data states
  const [salesData, setSalesData] = useState<SalesData[]>([]);
  const [kpiData, setKpiData] = useState<KPIData | null>(null);
  const [regionSales, setRegionSales] = useState<RegionSales[]>([]);
  const [categorySales, setCategorySales] = useState<CategorySales[]>([]);
  const [monthlySales, setMonthlySales] = useState<MonthlySales[]>([]);

  // Build query params from filters
  const buildParams = () => ({
    region: filters.region !== "all" ? filters.region : undefined,
    start: filters.dateRange.start || undefined,
    end: filters.dateRange.end || undefined,
  });

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        setError(null);

        const params = buildParams();

        const [sales, kpi, region, category, monthly] = await Promise.all([
          fetchSales(params),
          fetchKPI(params),
          fetchRegionSales(params),
          fetchCategorySales(params),
          fetchMonthlySales(params),
        ]);

        setSalesData(sales);
        setKpiData(kpi);
        setRegionSales(region);
        setCategorySales(category);
        setMonthlySales(monthly);
      } catch (err: any) {
        console.error(err);
        setError(err.message || "Failed to load data");
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [filters]);

  const handleFiltersChange = (newFilters: FilterOptions) => {
    setFilters(newFilters);
  };

  const handleReset = () => {
    setFilters({ region: "all", dateRange: { start: "", end: "" } });
  };

  if (loading) {
    return <div className="p-8 text-center">Loading dashboard…</div>;
  }

  if (error) {
    return <div className="p-8 text-center text-red-500">Error: {error}</div>;
  }

  return (
    <div className="min-h-screen bg-gradient-bg p-6">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-bold bg-gradient-primary bg-clip-text text-transparent animate-fade-up">
            Sales Analytics Dashboard
          </h1>
          <p
            className="text-lg text-muted-foreground animate-fade-up"
            style={{ animationDelay: "0.1s" }}
          >
            Real-time insights into your business performance
          </p>
        </div>

        {/* Filters */}
        <div className="animate-fade-up" style={{ animationDelay: "0.2s" }}>
          <FilterControls
            onFiltersChange={handleFiltersChange}
            onReset={handleReset}
          />
        </div>

        {/* KPI Cards */}
        {kpiData && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="animate-fade-up" style={{ animationDelay: "0.3s" }}>
              <KPICard
                title="Total Sales"
                value={kpiData.totalSales}
                type="sales"
                trend={12.5}
              />
            </div>
            <div className="animate-fade-up" style={{ animationDelay: "0.4s" }}>
              <KPICard
                title="Total Units Sold"
                value={kpiData.totalUnits}
                type="units"
                trend={8.3}
              />
            </div>
            <div className="animate-fade-up" style={{ animationDelay: "0.5s" }}>
              <KPICard
                title="Best Performing Region"
                value={kpiData.bestRegion}
                type="region"
              />
            </div>
          </div>
        )}

        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          <div className="animate-fade-up" style={{ animationDelay: "0.6s" }}>
            <RegionChart data={regionSales} />
          </div>
          <div className="animate-fade-up" style={{ animationDelay: "0.7s" }}>
            <CategoryChart data={categorySales} />
          </div>
          <div
            className="col-span-1 xl:col-span-1 animate-fade-up"
            style={{ animationDelay: "0.8s" }}
          >
            <TrendChart data={monthlySales} />
          </div>
        </div>

        {/* Data Table */}
        <div className="animate-fade-up" style={{ animationDelay: "0.9s" }}>
          <DataTable data={salesData} />
        </div>
      </div>
    </div>
  );
}
