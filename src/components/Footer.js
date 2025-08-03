import { Link } from "react-router-dom";

const Footer = () => (
  <footer className="bg-gray-800 text-white py-8">
    <div className="max-w-screen-xl mx-auto px-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
      {/* Brand Info */}
      <div>
        <h2 className="text-2xl font-bold mb-3 text-teal-400">BookMyDoc</h2>
        <p className="text-sm text-gray-300">
          Your trusted partner for booking doctor appointments easily and
          quickly.
        </p>
      </div>

      {/* Quick Links */}
      <div>
        <h3 className="text-lg font-semibold mb-3 text-teal-300">
          Quick Links
        </h3>
        <ul className="space-y-2 text-sm">
          <li>
            <Link to="/doctors" className="hover:underline text-gray-300">
              Find Doctors
            </Link>
          </li>
          <li>
            <Link to="/appointments" className="hover:underline text-gray-300">
              My Appointments
            </Link>
          </li>
        </ul>
      </div>

      {/* Contact Info */}
      <div>
        <h3 className="text-lg font-semibold mb-3 text-teal-300">Contact Us</h3>
        <p className="text-sm text-gray-300">Hyderabad, India</p>
        <p className="text-sm text-gray-300">Email: support@bookmydoc.in</p>
        <p className="text-sm text-gray-300">Phone: +91 98765 43210</p>
      </div>
    </div>

    {/* Bottom Bar */}
    <div className="mt-8 text-center text-xs text-gray-500 border-t border-gray-700 pt-4">
      © {new Date().getFullYear()} BookMyDoc. All rights reserved.
    </div>
  </footer>
);

export default Footer;
