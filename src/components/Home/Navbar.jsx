'use client';
import { useState } from 'react';
import Link from 'next/link';
import { Menu, X, ChevronDown } from 'lucide-react';

export default function Navbar() {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMobileProjectsOpen, setIsMobileProjectsOpen] = useState(false);

  const toggleDropdown = () => setIsDropdownOpen((s) => !s);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen((s) => !s);
    setIsDropdownOpen(false);
    setIsMobileProjectsOpen(false);
  };

  const toggleMobileProjects = () => setIsMobileProjectsOpen((s) => !s);

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
    setIsMobileProjectsOpen(false);
  };

  return (
    <header className="bg-white border-b border-gray-200 shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto py-4 px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Logo */}
        <div className="text-2xl font-semibold text-blue-600 tracking-tight">
          Instadeal
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-6">
          <Link
            href="/"
            className="text-gray-600 hover:text-blue-600 text-sm font-medium transition-colors duration-200"
          >
            Home
          </Link>

          <Link
            href="/about"
            className="text-gray-600 hover:text-blue-600 text-sm font-medium transition-colors duration-200"
          >
            About
          </Link>

          {/* Projects dropdown */}
          <div className="relative">
            <button
              onClick={toggleDropdown}
              className="flex items-center text-gray-600 hover:text-blue-600 text-sm font-medium transition-colors duration-200 focus:outline-none"
            >
              Projects
              <ChevronDown
                size={16}
                className={`ml-1 transition-transform duration-200 ${
                  isDropdownOpen ? 'rotate-180' : 'rotate-0'
                }`}
              />
            </button>

            {isDropdownOpen && (
              <div className="absolute left-0 mt-2 w-48 bg-white rounded-lg shadow-md border border-gray-200 py-2 z-20 animate-in slide-in-from-top-2 duration-200">
                <Link
                  href="/projects/type/RESIDENTIAL"
                  className="block px-4 py-2 text-gray-600 hover:bg-blue-50 hover:text-blue-600 text-sm transition-all duration-150"
                  onClick={() => setIsDropdownOpen(false)}
                >
                  Residential
                </Link>
                <Link
                  href="/projects/type/COMMERCIAL"
                  className="block px-4 py-2 text-gray-600 hover:bg-blue-50 hover:text-blue-600 text-sm transition-all duration-150"
                  onClick={() => setIsDropdownOpen(false)}
                >
                  Commercial
                </Link>
              </div>
            )}
          </div>

          <Link
            href="/projects"
            className="text-gray-600 hover:text-blue-600 text-sm font-medium transition-colors duration-200"
          >
            All Projects
          </Link>

          <Link
            href="/contact"
            className="text-gray-600 hover:text-blue-600 text-sm font-medium transition-colors duration-200"
          >
            Contact
          </Link>

          <Link
            href="/contact"
            className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-md hover:bg-blue-700 transition-colors duration-200"
          >
            Enquire Now
          </Link>
        </nav>

        {/* Mobile Menu Button */}
        <button
          onClick={toggleMobileMenu}
          className="md:hidden p-2 text-gray-600 hover:text-blue-600 transition-colors duration-200 focus:outline-none"
          aria-label="Toggle mobile menu"
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      <div
        className={`md:hidden bg-white border-t border-gray-200 transition-all duration-300 ease-in-out overflow-hidden ${
          isMobileMenuOpen ? 'max-h-[400px] opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <nav className="px-4 py-4 space-y-1">
          <Link
            href="/"
            className="block py-2 px-3 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-md text-sm font-medium transition-all duration-150"
            onClick={closeMobileMenu}
          >
            Home
          </Link>

          <Link
            href="/about"
            className="block py-2 px-3 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-md text-sm font-medium transition-all duration-150"
            onClick={closeMobileMenu}
          >
            About
          </Link>

          {/* Mobile Projects Dropdown */}
          <div className="relative">
            <button
              onClick={toggleMobileProjects}
              className="flex items-center justify-between w-full py-2 px-3 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-md text-sm font-medium transition-all duration-150 focus:outline-none"
            >
              <span>Projects</span>
              <ChevronDown
                size={16}
                className={`transition-transform duration-200 ${
                  isMobileProjectsOpen ? 'rotate-180' : 'rotate-0'
                }`}
              />
            </button>

            <div
              className={`ml-4 space-y-1 transition-all duration-200 ease-in-out overflow-hidden ${
                isMobileProjectsOpen ? 'max-h-32 opacity-100' : 'max-h-0 opacity-0'
              }`}
            >
              <Link
                href="/projects/type/RESIDENTIAL"
                className="block py-2 px-3 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-md text-sm transition-all duration-150"
                onClick={closeMobileMenu}
              >
                Residential
              </Link>
              <Link
                href="/projects/type/COMMERCIAL"
                className="block py-2 px-3 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-md text-sm transition-all duration-150"
                onClick={closeMobileMenu}
              >
                Commercial
              </Link>
            </div>
          </div>

          <Link
            href="/projects"
            className="block py-2 px-3 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-md text-sm font-medium transition-all duration-150"
            onClick={closeMobileMenu}
          >
            All Projects
          </Link>

          <Link
            href="/contact"
            className="block py-2 px-3 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-md text-sm font-medium transition-all duration-150"
            onClick={closeMobileMenu}
          >
            Contact
          </Link>

          <Link
            href="/contact"
            className="block py-2 px-3 bg-blue-600 text-white rounded-md text-sm font-medium hover:bg-blue-700 transition-all duration-150"
            onClick={closeMobileMenu}
          >
            Enquire Now
          </Link>
        </nav>
      </div>
    </header>
  );
}