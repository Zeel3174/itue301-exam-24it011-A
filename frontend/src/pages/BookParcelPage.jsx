
import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { apiRequest } from "../services/api";

function BookParcelPage() {
  const { token } = useAuth();

  const [originHubId, setOriginHubId] = useState("");
  const [destinationCity, setDestinationCity] = useState("");
  const [weightKg, setWeightKg] = useState("");
  const [serviceType, setServiceType] = useState("standard");

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [trackingId, setTrackingId] = useState("");

  const weight = Number(weightKg) || 0;

  const estimatedCharge = Math.round(
    (50 + 20 * weight) *
    (serviceType === "express" ? 1.5 : 1)
  );

  async function handleSubmit(e) {
    e.preventDefault();

    try {
      setLoading(true);
      setMessage("");
      setTrackingId("");

      const result = await apiRequest("/api/v1/parcels", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
          originHubId,
          destinationCity,
          weightKg: Number(weightKg),
          serviceType
        })
      });

      const parcel = result.parcel || result.data || result;

      setTrackingId(parcel.trackingId || "");
      setMessage("Parcel booked successfully!");

      setOriginHubId("");
      setDestinationCity("");
      setWeightKg("");
      setServiceType("standard");

    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="form-container">
      <h2>Book Your Parcel</h2>

      <form onSubmit={handleSubmit}>
        <label>Origin Hub ID</label>
        <input
          value={originHubId}
          onChange={(e) => setOriginHubId(e.target.value)}
          placeholder="Enter valid hub ID"
          required
        />

        <label>Destination City</label>
        <input
          value={destinationCity}
          onChange={(e) => setDestinationCity(e.target.value)}
          placeholder="Enter destination city"
          required
        />

        <label>Weight (kg)</label>
        <input
          type="number"
          min="0.1"
          max="30"
          step="0.1"
          value={weightKg}
          onChange={(e) => setWeightKg(e.target.value)}
          required
        />

        <label>Service Type</label>
        <select
          value={serviceType}
          onChange={(e) => setServiceType(e.target.value)}
        >
          <option value="standard">Standard</option>
          <option value="express">Express</option>
        </select>

        <h3>Estimated Charge: ₹{estimatedCharge}</h3>

        <button type="submit" disabled={loading}>
          {loading ? "Booking..." : "Book Parcel"}
        </button>
      </form>

      {message && <p>{message}</p>}

      {trackingId && (
        <h3>Your Tracking ID: {trackingId}</h3>
      )}
    </div>
  );
}

export default BookParcelPage;
