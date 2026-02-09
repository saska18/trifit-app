import { createContext, useContext, useState } from "react";
import users from "../data/users"
const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  const login = (email,password) => {
    // Fejk baza korisnika
    for(const u of users){
    if (email === u.email && password===u.password ) {
      setUser({
        name: u.name,
        email: u.email
      });
      return;
    } }
     if(user===null){
      alert("Pogresan email ili lozinka")
      return;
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