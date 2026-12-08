
const Parcel = require("../models/Parcel");
const Hub = require("../models/Hub");
const Customer = require("../models/Customer");
const parcelEvents = require("../events/parcelEvents");

// Calculate parcel charge
const calculateCharge = (weightKg, serviceType) => {
  let charge = 50 + (20 * weightKg);

  if (serviceType === "express") {
    charge = charge * 1.5;
  }

  return Math.round(charge);
};

// Generate tracking ID
const generateTrackingId = () => {
  return "SP" + Date.now() + Math.floor(Math.random() * 1000);
};

// 1. Create / Book Parcel
const createParcel = async (req, res, next) => {
  try {
    const {
      originHubId,
      destinationCity,
      weightKg,
      serviceType
    } = req.body;

    // Validate origin hub
    const hub = await Hub.findById(originHubId);

    if (!hub) {
      return res.status(404).json({
        success: false,
        message: "Origin hub not found"
      });
    }

    if (!hub.isOperational) {
      return res.status(400).json({
        success: false,
        message: "Origin hub is not operational"
      });
    }

    // Calculate charge on server
    const charge = calculateCharge(
      weightKg,
      serviceType || "standard"
    );

    // Create parcel
    const parcel = await Parcel.create({
      trackingId: generateTrackingId(),
      customerId: req.user.id,
      originHubId,
      destinationCity,
      weightKg,
      serviceType: serviceType || "standard",
      charge,
      status: "booked"
    });

    // Send notification asynchronously
    Customer.findById(req.user.id)
      .select("email")
      .then(customer => {
        if (customer) {
          parcelEvents.emit("parcel-booked", {
            trackingId: parcel.trackingId,
            destinationCity: parcel.destinationCity,
            email: customer.email
          });
        }
      })
      .catch(error => {
        console.error(
          "[NOTIFY] Customer lookup failed:",
          error.message
        );
      });

    return res.status(201).json({
      success: true,
      message: "Parcel booked successfully",
      parcel
    });

  } catch (error) {
    next(error);
  }
};

// 2. Get logged-in customer's parcels
const getMyParcels = async (req, res, next) => {
  try {
    const parcels = await Parcel.find({
      customerId: req.user.id
    })
      .sort({ createdAt: -1 })
      .populate("originHubId", "name city");

    return res.status(200).json({
      success: true,
      parcels
    });

  } catch (error) {
    next(error);
  }
};

// 3. Cancel parcel
const cancelParcel = async (req, res, next) => {
  try {
    const parcel = await Parcel.findById(req.params.id);

    if (!parcel) {
      return res.status(404).json({
        success: false,
        message: "Parcel not found"
      });
    }

    // Check parcel owner
    if (parcel.customerId.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: "You cannot cancel this parcel"
      });
    }

    // Only booked parcels can be cancelled
    if (parcel.status !== "booked") {
      return res.status(400).json({
        success: false,
        message: "Only booked parcels can be cancelled"
      });
    }

    parcel.status = "cancelled";
    await parcel.save();

    return res.status(200).json({
      success: true,
      message: "Parcel cancelled successfully",
      parcel
    });

  } catch (error) {
    next(error);
  }
};

// 4. Update parcel status by agent
const updateParcelStatus = async (req, res, next) => {
  try {
    const { status } = req.body;

    const parcel = await Parcel.findById(req.params.id);

    if (!parcel) {
      return res.status(404).json({
        success: false,
        message: "Parcel not found"
      });
    }

    // Allowed forward transitions
    const transitions = {
      "booked": "in-transit",
      "in-transit": "out-for-delivery",
      "out-for-delivery": "delivered"
    };

    if (transitions[parcel.status] !== status) {
      return res.status(400).json({
        success: false,
        message: "Invalid parcel status transition"
      });
    }

    parcel.status = status;
    await parcel.save();

    return res.status(200).json({
      success: true,
      message: "Parcel status updated successfully",
      parcel
    });

  } catch (error) {
    next(error);
  }
};

// Export all controllers
module.exports = {
  createParcel,
  getMyParcels,
  cancelParcel,
  updateParcelStatus
};
