
const express = require("express");
const router = express.Router();

const Hub = require("../models/Hub");
const cache = require("../config/cache");
const authGuard = require("../middleware/authGuard");
const authorize = require("../middleware/authorize");

// GET all hubs with caching
router.get("/", async (req, res, next) => {
  try {
    const cachedHubs = cache.get("hubs:all");

    if (cachedHubs) {
      res.set("X-Cache", "HIT");

      return res.json({
        success: true,
        hubs: cachedHubs
      });
    }

    const hubs = await Hub.find();

    cache.set("hubs:all", hubs);

    res.set("X-Cache", "MISS");

    res.json({
      success: true,
      hubs
    });

  } catch (error) {
    next(error);
  }
});

// Agent updates hub operational status
router.patch("/:id", authGuard, authorize("agent"), async (req, res, next) => {
  try {
    const hub = await Hub.findById(req.params.id);

    if (!hub) {
      return res.status(404).json({
        success: false,
        message: "Hub not found"
      });
    }

    hub.isOperational = !hub.isOperational;

    await hub.save();

    // Remove old cached hub data
    cache.del("hubs:all");

    res.json({
      success: true,
      message: "Hub status updated",
      hub
    });

  } catch (error) {
    next(error);
  }
});

module.exports = router;
