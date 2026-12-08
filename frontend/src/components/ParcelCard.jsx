
function ParcelCard({
  trackingId,
  destinationCity,
  weightKg,
  serviceType,
  status,
  charge,
  onCancel
}) {
  const statusColors = {
    booked: "blue",
    "in-transit": "orange",
    "out-for-delivery": "purple",
    delivered: "green",
    cancelled: "red"
  };

  return (
    <div className="parcel-card">
      <h3>Tracking ID: {trackingId}</h3>

      <p>Destination: {destinationCity}</p>
      <p>Weight: {weightKg} kg</p>
      <p>Service: {serviceType}</p>
      <p>Charge: ₹{charge}</p>

      {serviceType === "express" && (
        <span className="express-tag">EXPRESS</span>
      )}

      <p>
        Status:{" "}
        <span style={{ color: statusColors[status] || "black" }}>
          {status}
        </span>
      </p>

      {status === "booked" && (
        <button onClick={() => onCancel(trackingId)}>
          Cancel Parcel
        </button>
      )}
    </div>
  );
}

export default ParcelCard;
