import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="bg-gray-900 text-white p-4 shadow-lg">
      <div className="container mx-auto flex justify-between items-center">
        <div className="text-2xl font-bold">MovieApp</div>
        <ul className="flex space-x-6 items-center">
          <li>
            <Link
              to="/"
              className="hover:text-yellow-400 transition-colors duration-300 ease-in-out transform hover:scale-105"
            >
              Home
            </Link>
          </li>
          <li>
            <Link
              to="/movies"
              className="hover:text-yellow-400 transition-colors duration-300 ease-in-out transform hover:scale-105"
            >
              Movies
            </Link>
          </li>
          <li>
            <Link
              to="/genres"
              className="hover:text-yellow-400 transition-colors duration-300 ease-in-out transform hover:scale-105"
            >
              Genres
            </Link>
          </li>
          <li>
            <Link
              to="/about"
              className="hover:text-yellow-400 transition-colors duration-300 ease-in-out transform hover:scale-105"
            >
              About
            </Link>
          </li>
          {/* Authentication Buttons */}
          <li>
            <Link
              to="/signin"
              className="px-4 py-2 bg-blue-600 rounded-md hover:bg-blue-700 transition-colors duration-300 ease-in-out transform hover:scale-105"
            >
              Sign In
            </Link>
          </li>
          <li>
            <Link
              to="/signup"
              className="px-4 py-2 bg-green-600 rounded-md hover:bg-green-700 transition-colors duration-300 ease-in-out transform hover:scale-105"
            >
              Sign Up
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;