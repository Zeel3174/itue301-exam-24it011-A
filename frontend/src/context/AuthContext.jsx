
import { createContext, useContext, useState } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [customer, setCustomer] = useState(null);
  const [token, setToken] = useState(null);
  const [role, setRole] = useState(null);

  function login(userData, userToken) {
    setCustomer(userData);
    setToken(userToken);
    setRole(userData.role);
  }

  function logout() {
    setCustomer(null);
    setToken(null);
    setRole(null);
  }

  return (
    <AuthContext.Provider
      value={{ customer, token, role, login, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
