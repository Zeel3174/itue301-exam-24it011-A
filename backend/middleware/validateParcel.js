
function validateParcel(req, res, next) {
  const { originHubId, destinationCity, weightKg, serviceType } = req.body;

  if (
    !originHubId ||
    !destinationCity ||
    weightKg === undefined ||
    !["standard", "express"].includes(serviceType || "standard")
  ) {
    return res.status(400).json({
      success: false,
      message: "Please provide valid parcel details"
    });
  }

  const weight = Number(weightKg);

  if (!Number.isFinite(weight) || weight < 0.1 || weight > 30) {
    return res.status(400).json({
      success: false,
      message: "Weight must be between 0.1 and 30 kg"
    });
  }

  next();
}

module.exports = validateParcel;
