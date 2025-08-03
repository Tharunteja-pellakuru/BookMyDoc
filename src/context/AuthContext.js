// src/context/AuthContext.js
import { createContext, useContext, useEffect, useState } from "react";
import Cookies from "js-cookie";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const token = Cookies.get("token");
    if (token) {
      setUser(JSON.parse(token));
    }
  }, []);

  const login = (userData) => {
    Cookies.set("token", JSON.stringify(userData), { expires: 1 });
    setUser(userData); // <-- Important
  };

  const logout = () => {
    Cookies.remove("token");
    setUser(null); // <-- Important
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
