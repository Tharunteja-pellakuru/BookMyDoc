import { useState } from "react";
import Cookies from "js-cookie";
import { Link, useLocation } from "react-router-dom";

const Navbar = () => {
  const token = Cookies.get("token");

  const [active, setActive] = useState("Home");
  const location = useLocation();

  const navItems = ["Home", "Appointments", "About"];

  if (!token) return null;

  return (
    <nav className="flex justify-center items-center py-4">
      <ul className="flex gap-4 sm:gap-6 md:gap-8 text-base sm:text-lg lg:text-xl">
        {navItems.map((item) => {
          const path = item === "Home" ? "/" : `/${item.toLowerCase()}`;
          const isActive =
            location.pathname === path ||
            (item === "Home" && location.pathname === "/");

          return (
            <Link key={item} to={path}>
              <li
                className={`cursor-pointer font-medium pb-1 transition-colors duration-200 ${
                  isActive
                    ? "border-b-2 border-teal-600 text-teal-600"
                    : "text-gray-700 hover:text-teal-500"
                }`}
                onClick={() => setActive(item)}
              >
                {item}
              </li>
            </Link>
          );
        })}
      </ul>
    </nav>
  );
};

export default Navbar;
