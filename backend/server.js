const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
require("dotenv").config();

const { sequelize } = require("./config/db");
// Import models so Sequelize knows them before sync
require("./models/User");
require("./models/Store");
require("./models/Rating");

const authRoutes = require("./routes/authRoutes");
const storeRoutes = require("./routes/storeRoutes");
const ratingRoutes = require("./routes/ratingRoutes");

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Health
app.get("/api/health", (_req, res) => res.json({ ok: true }));

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/stores", storeRoutes);
app.use("/api/ratings", ratingRoutes);

// Start
(async () => {
  try {
    await sequelize.authenticate();
    console.log("✅ Database connected");

    // Auto-migrate tables. In dev you can use { alter: true }
    await sequelize.sync();
    console.log("✅ Models synced");

    // Optional: seed a few stores if none exist
    const { default: Store } = await import("./models/Store.js").catch(() => ({ default: null }));
    if (Store) {
      const count = await Store.count();
      if (count === 0) {
        await Store.bulkCreate([
          { name: "Star Cafe", address: "MG Road" },
          { name: "Daily Mart", address: "Bhopal Central" },
          { name: "Tech Hub", address: "Zone-II MP Nagar" }
        ]);
        console.log("🌱 Seeded demo stores");
      }
    }

    const PORT = Number(process.env.PORT) || 5000;
    app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
  } catch (err) {
    console.error("❌ Startup error:", err);
    process.exit(1);
  }
})();
