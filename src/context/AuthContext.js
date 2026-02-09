import { createContext, useContext, useState } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  const login = (email) => {
    // Fejk baza korisnika
    if (email === "saska@gmail.com") {
      setUser({
        name: "Saska",
        email: "saska@gmail.com"
      });
    } else {
      setUser({
        name: "User",
        email: email
      });
    }
  };

  const logout = () => setUser(null);

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
