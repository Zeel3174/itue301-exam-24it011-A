
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function NavBar() {
  const { token, role, logout } = useAuth();

  return (
    <nav className="navbar">
      <h2>SwiftParcel</h2>

      <div>
        <Link to="/">Login</Link>{" "}

        {token && (
          <>
            <Link to="/book">Book Parcel</Link>{" "}
            <Link to="/my-parcels">My Parcels</Link>{" "}
          </>
        )}

        {token && role === "agent" && (
          <Link to="/agent">Agent Panel</Link>
        )}

        {token && (
          <button onClick={logout}>Logout</button>
        )}
      </div>
    </nav>
  );
}

export default NavBar;
