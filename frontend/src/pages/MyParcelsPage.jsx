
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import ParcelCard from "../components/ParcelCard";
import { useAuth } from "../context/AuthContext";
import { apiRequest } from "../services/api";

function MyParcelsPage() {
  const [parcels, setParcels] = useState([]);
  const [filter, setFilter] = useState("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const { token, logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    async function fetchParcels() {
      try {
        setLoading(true);
        setError("");

        const data = await apiRequest("/api/v1/parcels/my", {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });

        setParcels(data.parcels || data.data || []);
      } catch (err) {
        if (err.status === 401) {
          logout();
          navigate("/", { replace: true });
          return;
        }

        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchParcels();
  }, [token]);

  async function cancelParcel(trackingId) {
    const parcel = parcels.find(
      (p) => p.trackingId === trackingId
    );

    if (!parcel) return;

    try {
      await apiRequest(
        `/api/v1/parcels/${parcel._id}/cancel`,
        {
          method: "PATCH",
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      setParcels((oldParcels) =>
        oldParcels.map((p) =>
          p.trackingId === trackingId
            ? { ...p, status: "cancelled" }
            : p
        )
      );
    } catch (err) {
      alert(err.message);
    }
  }

  const filteredParcels =
    filter === "all"
      ? parcels
      : parcels.filter((p) => p.status === filter);

  if (loading) return <h2>Loading parcels...</h2>;

  if (error) return <p>Error: {error}</p>;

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
        <option value="out-for-delivery">Out for Delivery</option>
        <option value="delivered">Delivered</option>
        <option value="cancelled">Cancelled</option>
      </select>

      {filteredParcels.map((parcel) => (
        <ParcelCard
          key={parcel._id}
          {...parcel}
          onCancel={cancelParcel}
        />
      ))}

      {filteredParcels.length === 0 && (
        <p>No parcels found.</p>
      )}
    </div>
  );
}

export default MyParcelsPage;
