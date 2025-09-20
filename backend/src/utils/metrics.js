// src/utils/metrics.js

/** @param {Array} data */
function calculateKPIData(data) {
  const totalSales = data.reduce((sum, item) => sum + item.salesAmount, 0);
  const totalUnits = data.reduce((sum, item) => sum + item.unitsSold, 0);

  const regionSalesMap = data.reduce((acc, item) => {
    acc[item.region] = (acc[item.region] || 0) + item.salesAmount;
    return acc;
  }, {});

  const bestRegion = Object.entries(regionSalesMap).reduce(
    (best, [region, sales]) => (sales > best.sales ? { region, sales } : best),
    { region: "", sales: 0 }
  ).region;

  return { totalSales, totalUnits, bestRegion };
}

/** @param {Array} data */
function calculateRegionSales(data) {
  const regionSales = data.reduce((acc, item) => {
    acc[item.region] = (acc[item.region] || 0) + item.salesAmount;
    return acc;
  }, {});
  return Object.entries(regionSales).map(([region, sales]) => ({
    region,
    sales,
  }));
}

/** @param {Array} data */
function calculateCategorySales(data) {
  const categorySales = data.reduce((acc, item) => {
    acc[item.category] = (acc[item.category] || 0) + item.salesAmount;
    return acc;
  }, {});
  const total = Object.values(categorySales).reduce(
    (sum, sales) => sum + sales,
    0
  );
  return Object.entries(categorySales).map(([category, sales]) => ({
    category,
    sales,
    percentage: total ? (sales / total) * 100 : 0,
  }));
}

/** @param {Array} data */
function calculateMonthlySales(data) {
  const monthsShort = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];

  const monthlyMap = data.reduce((acc, item) => {
    const month = new Date(item.date).toLocaleDateString("en-US", {
      month: "short",
    });
    acc[month] = (acc[month] || 0) + item.salesAmount;
    return acc;
  }, {});

  return monthsShort.map((m) => ({ month: m, sales: monthlyMap[m] || 0 }));
}

module.exports = {
  calculateKPIData,
  calculateRegionSales,
  calculateCategorySales,
  calculateMonthlySales,
};
