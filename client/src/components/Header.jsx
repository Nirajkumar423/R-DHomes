import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import logoUrl from '../assets/logo.jpeg';

const Header = ({ onLoginClick }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="bg-white shadow-sm sticky top-0 z-40">
      <nav className="container mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo */}
        <Link
          className="flex items-center hover:opacity-85 transition-opacity duration-300"
          to="/"
          aria-label="Flat Hunter home"
        >
          <img
            src={logoUrl}
            alt="Flat Hunter"
            className="h-14 w-auto object-contain sm:h-16 md:h-[4.5rem]"
          />
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-6">
          <Link to="/" className="text-gray-600 hover:text-red-600">Home</Link>
          <Link to="/listings" className="text-gray-600 hover:text-red-600">Listings</Link>
          <Link
            to={`https://wa.me/919774728561?text=${encodeURIComponent('Hello admin, I want to list my Flat in your website.')}`}
            className="text-gray-600 hover:text-red-600"
            target="_blank"
            rel="noopener noreferrer"
          >
            List Your Flat
          </Link>
          <Link to="/contact" className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition duration-300">
            Contact Us
          </Link>
        </div>

        {/* Hamburger Icon */}
        <button
          className="md:hidden focus:outline-none"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          <i className="fas fa-bars text-gray-700 text-2xl"></i>
        </button>
      </nav>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white shadow-inner transition-all duration-300 ease-in-out">
          <div className="flex flex-col items-center text-center py-6 space-y-4 px-6">
            <Link to="/" className="text-gray-700 hover:text-red-600 w-full" onClick={() => setIsMenuOpen(false)}>Home</Link>
            <Link to="/listings" className="text-gray-700 hover:text-red-600 w-full" onClick={() => setIsMenuOpen(false)}>Listings</Link>
            <a
              href={`https://wa.me/919863258533?text=${encodeURIComponent('Hello admin, I want to list my Flat in your website.')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-700 hover:text-red-600 w-full"
              onClick={() => setIsMenuOpen(false)}
            >
              List Your Flat
            </a>

            {/* ✅ Full-width Contact Us button */}
            <Link
              to="/contact"
              className="w-full bg-red-600 text-white py-3 rounded-lg hover:bg-red-700 transition text-center"
              onClick={() => setIsMenuOpen(false)}
            >
              Contact Us
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
