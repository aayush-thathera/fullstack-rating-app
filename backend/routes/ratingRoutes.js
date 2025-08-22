const express = require("express");
const Rating = require("../models/Rating");
const auth = require("../middleware/authMiddleware");

const router = express.Router();

// POST /api/ratings  (create or update user's rating for a store)
router.post("/", auth, async (req, res) => {
  try {
    const { storeId, rating } = req.body;
    if (!storeId || !rating) return res.status(400).json({ error: "storeId & rating required" });

    const existing = await Rating.findOne({
      where: { UserId: req.user.id, StoreId: storeId }
    });

    if (existing) {
      existing.rating = rating;
      await existing.save();
      return res.json(existing);
    }

    const created = await Rating.create({
      rating,
      UserId: req.user.id,
      StoreId: storeId
    });

    res.json(created);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

module.exports = router;
