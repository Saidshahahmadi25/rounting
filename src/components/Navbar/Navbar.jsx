import { Link } from "react-router";

function Navbar() {
  return (
    <nav className="bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo */}
        <Link to="/" className="text-2xl font-bold text-blue-600">
          Tech<span className="text-gray-900">Sphere</span>
        </Link>

        {/* Navigation Link */}
        <div className="flex items-center gap-8">
          <Link
            to="/"
            className="font-medium text-gray-600 hover:text-blue-600 transition"
          >
            Home
          </Link>

          <Link
            to="/about"
            className="font-medium text-gray-600 hover:text-blue-600 transition"
          >
            About
          </Link>

          <Link
            to="/contact"
            className="font-medium text-gray-600 hover:text-blue-600 transition"
          >
            Contact
          </Link>
        </div>

        {/* Button */}
        <Link
          to="/contact"
          className="bg-blue-600 text-white px-5 py-2.5 rounded-lg hover:bg-blue-700 transition"
        >
          Get Started
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;
