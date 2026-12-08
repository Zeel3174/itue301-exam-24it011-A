
const express = require("express");
const mongoose = require("mongoose");

const Hub = require("../models/Hub");
const authGuard = require("../middleware/authGuard");
const authorize = require("../middleware/authorize");

const router = express.Router();

// Get all hubs
router.get("/", async (req, res, next) => {
  try {
    const hubs = await Hub.find();

    res.status(200).json({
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
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid hub ID"
      });
    }

    const { isOperational } = req.body;

    if (typeof isOperational !== "boolean") {
      return res.status(400).json({
        success: false,
        message: "isOperational must be true or false"
      });
    }

    const hub = await Hub.findByIdAndUpdate(
      req.params.id,
      { isOperational },
      { new: true, runValidators: true }
    );

    if (!hub) {
      return res.status(404).json({
        success: false,
        message: "Hub not found"
      });
    }

    res.status(200).json({
      success: true,
      hub
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
