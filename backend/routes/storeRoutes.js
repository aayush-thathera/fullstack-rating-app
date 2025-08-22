const express = require("express");
const Store = require("../models/Store");
const Rating = require("../models/Rating");
const auth = require("../middleware/authMiddleware");

const router = express.Router();

// GET /api/stores  (include ratings + avg)
router.get("/", async (req, res) => {
  const stores = await Store.findAll({
    include: [{ model: Rating }]
  });

  const data = stores.map((s) => {
    const ratings = (s.Ratings || []).map((r) => r.rating);
    const avg =
      ratings.length > 0
        ? Number((ratings.reduce((a, b) => a + b, 0) / ratings.length).toFixed(1))
        : null;

    return {
      ...s.toJSON(),
      avgRating: avg
    };
  });

  res.json(data);
});

// POST /api/stores  (admin only)
router.post("/", auth, async (req, res) => {
  try {
    if (req.user.role !== "admin")
      return res.status(403).json({ error: "Only admin can add stores" });

    const { name, email, address } = req.body;
    if (!name) return res.status(400).json({ error: "Store name required" });

    const store = await Store.create({ name, email, address });
    res.json(store);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

module.exports = router;
