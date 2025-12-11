import { Router } from "express";
import { pool } from "../db.js";

const router = Router();

// Basic API health
router.get("/", (req, res) => {
  res.json({
    status: "ok",
    env: process.env.APP_ENV,
    timestamp: new Date().toISOString(),
    hello: "Is it you Christopher?"
  });
});

// Database health check
router.get("/db", async (req, res) => {
  try {
    const start = Date.now();

    // Simple lightweight query
    const [rows] = await pool.query("SELECT 1");

    const duration = Date.now() - start;

    res.json({
      status: "ok",
      db: "connected",
      response: rows,
      latency_ms: duration,
      timestamp: new Date().toISOString()
    });
  } catch (err) {
    res.status(500).json({
      status: "error",
      db: "disconnected",
      message: err.message,
      timestamp: new Date().toISOString()
    });
  }
});

export default router;
