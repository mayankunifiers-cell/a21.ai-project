export interface SalesData {
  orderID: string;
  date: string;
  region: string;
  product: string;
  category: string;
  salesAmount: number;
  unitsSold: number;
  salesRep: string;
}

export interface KPIData {
  totalSales: number;
  totalUnits: number;
  bestRegion: string;
}

export interface RegionSales {
  region: string;
  sales: number;
}

export interface CategorySales {
  category: string;
  sales: number;
  percentage: number;
}

export interface MonthlySales {
  month: string;
  sales: number;
}

export interface FilterOptions {
  region: string;
  dateRange: {
    start: string;
    end: string;
  };
}