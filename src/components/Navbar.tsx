import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-blue-600 text-white shadow-md">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold">
          College Compass
        </h1>

        <div className="flex gap-6">
          <Link
            to="/"
            className="hover:text-gray-200"
          >
            Home
          </Link>

          <Link
            to="/compare"
            className="hover:text-gray-200"
          >
            Compare
          </Link>

          <Link
            to="/predictor"
            className="hover:text-gray-200"
          >
            Predictor
          </Link>

          <Link
            to="/dashboard"
            className="hover:text-gray-200"
          >
            Dashboard
          </Link>

          <Link
            to="/profile"
            className="hover:text-gray-200"
          >
            Profile
          </Link>

          <Link
            to="/login"
            className="hover:text-gray-200"
          >
            Login
          </Link>

          <Link
            to="/signup"
            className="hover:text-gray-200"
          >
            Signup
          </Link>
        </div>
      </div>
    </nav>
  );
}