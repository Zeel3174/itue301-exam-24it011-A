
import { useState } from "react";
import ParcelCard from "../components/ParcelCard";

function MyParcelsPage() {
  const [filter, setFilter] = useState("all");

  const [parcels, setParcels] = useState([
    {
      trackingId: "SP101",
      destinationCity: "Surat",
      weightKg: 2,
      serviceType: "express",
      status: "booked",
      charge: 135
    },
    {
      trackingId: "SP102",
      destinationCity: "Mumbai",
      weightKg: 3,
      serviceType: "standard",
      status: "in-transit",
      charge: 110
    },
    {
      trackingId: "SP103",
      destinationCity: "Ahmedabad",
      weightKg: 1,
      serviceType: "standard",
      status: "delivered",
      charge: 70
    }
  ]);

  function cancelParcel(trackingId) {
    setParcels(
      parcels.map((parcel) =>
        parcel.trackingId === trackingId
          ? { ...parcel, status: "cancelled" }
          : parcel
      )
    );
  }

  const filteredParcels =
    filter === "all"
      ? parcels
      : parcels.filter((parcel) => parcel.status === filter);

  return (
    <div className="page-container">
      <h2>My Parcels</h2>

      <label>Filter by Status:</label>

      <select
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
      >
        <option value="all">All Parcels</option>
        <option value="booked">Booked</option>
        <option value="in-transit">In Transit</option>
        <option value="delivered">Delivered</option>
        <option value="cancelled">Cancelled</option>
      </select>

      <div className="parcel-list">
        {filteredParcels.map((parcel) => (
          <ParcelCard
            key={parcel.trackingId}
            {...parcel}
            onCancel={cancelParcel}
          />
        ))}
      </div>

      {filteredParcels.length === 0 && (
        <p>No parcels found.</p>
      )}
    </div>
  );
}

export default MyParcelsPage;
