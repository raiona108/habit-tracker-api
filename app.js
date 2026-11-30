const express = require("express");
const connectDatabase = require("./config/database");
const habitRoutes = require("./routes/habitRoutes");
const dailyEntryRoutes = require("./routes/dailyEntryRoutes");
const authRoutes = require("./routes/authRoutes");
const requireAuth = require("./middleware/requireAuth");
const path = require("path");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

let dbReady;
async function ensureDatabase() {
  if (!dbReady) {
    dbReady = connectDatabase().catch((error) => {
      dbReady = null;
      throw error;
    });
  }
  return dbReady;
}

app.use(async function (req, res, next) {
  if (!req.path.startsWith("/api")) return next();
  try {
    await ensureDatabase();
    next();
  } catch (error) {
    console.error("Database connection error:", error);
    res.status(500).json({ message: "Database connection failed" });
  }
});

app.use("/api/auth", authRoutes);
app.use("/api/habits", requireAuth, habitRoutes);
app.use("/api/dailyEntry", requireAuth, dailyEntryRoutes);

app.get("/api/health", function (req, res) {
  res.send("Habit Tracker API is healthy");
});

async function startApp() {
  try {
    await ensureDatabase();
    app.listen(PORT, function () {
      console.log(`App listening at http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("Could not start server:", error);
  }
}

if (require.main === module) {
  startApp();
}

module.exports = app;
