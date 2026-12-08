
import { useState } from "react";

function BookParcelPage() {
  const [originHubId, setOriginHubId] = useState("");
  const [destinationCity, setDestinationCity] = useState("");
  const [weightKg, setWeightKg] = useState("");
  const [serviceType, setServiceType] = useState("standard");

  // Calculate estimated charge during render.
  const weight = Number(weightKg) || 0;

  const estimatedCharge = Math.round(
    (50 + 20 * weight) *
    (serviceType === "express" ? 1.5 : 1)
  );

  function handleSubmit(e) {
    e.preventDefault();
    alert("Booking form submitted! Backend booking will be added in Task 2.");
  }

  return (
    <div className="form-container">
      <h2>Book Your Parcel</h2>

      <form onSubmit={handleSubmit}>
        <label>Origin Hub</label>
        <select
          value={originHubId}
          onChange={(e) => setOriginHubId(e.target.value)}
          required
        >
          <option value="">Select Hub</option>
          <option value="hub1">Ahmedabad</option>
          <option value="hub2">Surat</option>
          <option value="hub3">Vadodara</option>
        </select>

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

        <button type="submit">Book Parcel</button>
      </form>
    </div>
  );
}

export default BookParcelPage;
