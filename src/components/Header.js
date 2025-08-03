// src/components/Header.jsx
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Navbar from "./Navbar";

const Header = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <header className="w-full bg-white shadow-md px-4 py-3">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-col md:flex-row md:justify-between md:items-center gap-4">
        {/* Brand / Logo */}
        <h1 className="text-2xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-teal-600 text-center md:text-left">
          BookMyDoc
        </h1>

        {/* Navigation Menu (Only if logged in) */}
        {user && (
          <div className="w-full md:w-auto">
            <Navbar />
          </div>
        )}

        {/* Auth Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center md:justify-end gap-2">
          {user ? (
            <button
              onClick={handleLogout}
              className="bg-teal-600 hover:bg-teal-700 text-white px-4 py-2 rounded-lg transition duration-200 w-full sm:w-auto"
            >
              Logout
            </button>
          ) : (
            <>
              <Link to="/login" className="w-full sm:w-auto">
                <button className="bg-teal-600 hover:bg-teal-700 text-white px-4 py-2 rounded-lg transition duration-200 w-full sm:w-auto">
                  Login
                </button>
              </Link>
              <Link to="/signup" className="w-full sm:w-auto">
                <button className="bg-teal-600 hover:bg-teal-700 text-white px-4 py-2 rounded-lg transition duration-200 w-full sm:w-auto">
                  Signup
                </button>
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
