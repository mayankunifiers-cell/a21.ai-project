// src/routes/sales.js
const express = require("express");
const router = express.Router();

const { sales } = require("../data/sales");
const {
  calculateKPIData,
  calculateRegionSales,
  calculateCategorySales,
  calculateMonthlySales,
} = require("../utils/metrics");

// Helper: apply filters identical to your frontend logic
function filterData({ region = "all", start = "", end = "" }) {
  let filtered = [...sales];

  if (region && region !== "all") {
    filtered = filtered.filter((item) => item.region === region);
  }
  if (start) {
    const s = new Date(start);
    filtered = filtered.filter((item) => new Date(item.date) >= s);
  }
  if (end) {
    const e = new Date(end);
    filtered = filtered.filter((item) => new Date(item.date) <= e);
  }
  return filtered;
}

/**
 * GET /api/sales
 * Returns raw sales rows (optionally filtered)
 * Query: region=South|North|East|West|all, start=YYYY-MM-DD, end=YYYY-MM-DD
 */
router.get("/sales", (req, res) => {
  const filtered = filterData(req.query);
  res.json(filtered);
});

/**
 * GET /api/kpi
 * Returns { totalSales, totalUnits, bestRegion }
 */
router.get("/kpi", (req, res) => {
  const filtered = filterData(req.query);
  const kpi = calculateKPIData(filtered);
  res.json(kpi);
});

/**
 * GET /api/sales/region
 * Returns [{ region, sales }]
 */
router.get("/sales/region", (req, res) => {
  const filtered = filterData(req.query);
  const data = calculateRegionSales(filtered);
  res.json(data);
});

/**
 * GET /api/sales/category
 * Returns [{ category, sales, percentage }]
 */
router.get("/sales/category", (req, res) => {
  const filtered = filterData(req.query);
  const data = calculateCategorySales(filtered);
  res.json(data);
});

/**
 * GET /api/sales/monthly
 * Returns [{ month, sales }]
 */
router.get("/sales/monthly", (req, res) => {
  const filtered = filterData(req.query);
  const data = calculateMonthlySales(filtered);
  res.json(data);
});

module.exports = router;
