
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("customer");

  const { login } = useAuth();
  const navigate = useNavigate();

  function handleLogin(e) {
    e.preventDefault();

    // Temporary login for frontend testing.
    // Real API authentication will be added in Task 2.
    const user = {
      name: email.split("@")[0],
      email: email,
      role: role
    };

    login(user, "demo-token");

    if (role === "agent") {
      navigate("/agent");
    } else {
      navigate("/book");
    }
  }

  return (
    <div className="form-container">
      <h2>SwiftParcel Login</h2>

      <form onSubmit={handleLogin}>
        <label>Email</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email"
          required
        />

        <label>Password</label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Enter password"
          required
        />

        <label>Login As</label>
        <select
          value={role}
          onChange={(e) => setRole(e.target.value)}
        >
          <option value="customer">Customer</option>
          <option value="agent">Agent</option>
        </select>

        <button type="submit">Login</button>
      </form>
    </div>
  );
}

export default LoginPage;
