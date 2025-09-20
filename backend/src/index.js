const express = require("express");
const cors = require("cors");
const morgan = require("morgan");
require("dotenv").config();

const salesRouter = require("./routes/sales");

const app = express();

const allowedOrigins = [
  "http://localhost:8080",
  "http://127.0.0.1:8080",
  "http://[::1]:8080",
];

app.use(
  cors({
    origin: function (origin, cb) {
      if (!origin) return cb(null, true);
      if (allowedOrigins.includes(origin)) return cb(null, true);
      return cb(new Error("CORS: Origin not allowed"));
    },
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
    credentials: false,
  })
);

app.use(express.json());
app.use(morgan("dev"));

const PORT = process.env.PORT || 5000;

app.get("/api/health", (_req, res) => {
  res.json({
    ok: true,
    service: "sales-dashboard-backend",
    time: new Date().toISOString(),
  });
});

app.use("/api", salesRouter);

app.listen(PORT, "0.0.0.0", () => {
  console.log(`✅ API running on http://localhost:${PORT}`);
});
