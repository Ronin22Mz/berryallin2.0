import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FaBars, FaTimes } from 'react-icons/fa';

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const toggleMenu = () => setIsOpen(!isOpen);
  const closeMenu = () => setIsOpen(false);

  // Función para verificar si un enlace está activo
  const isActive = (path) => location.pathname === path;

  return (
    <nav className="bg-white shadow-lg sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="text-2xl font-bold text-purple-700">
            BERRYALLIN
          </Link>

          {/* Menú para escritorio */}
          <div className="hidden md:flex space-x-8">
            <Link
              to="/"
              className={`transition ${
                isActive('/')
                  ? 'text-purple-700 font-semibold border-b-2 border-purple-700'
                  : 'text-gray-700 hover:text-purple-600'
              }`}
            >
              Inicio
            </Link>
            <Link
              to="/about"
              className={`transition ${
                isActive('/about')
                  ? 'text-purple-700 font-semibold border-b-2 border-purple-700'
                  : 'text-gray-700 hover:text-purple-600'
              }`}
            >
              Sobre nosotros
            </Link>
            <Link
              to="/products"
              className={`transition ${
                isActive('/products')
                  ? 'text-purple-700 font-semibold border-b-2 border-purple-700'
                  : 'text-gray-700 hover:text-purple-600'
              }`}
            >
              Productos
            </Link>
            <Link
              to="/services"
              className={`transition ${
                isActive('/services')
                  ? 'text-purple-700 font-semibold border-b-2 border-purple-700'
                  : 'text-gray-700 hover:text-purple-600'
              }`}
            >
              Servicios
            </Link>
            <Link
              to="/vital-info"
              className={`transition ${
                isActive('/vital-info')
                  ? 'text-purple-700 font-semibold border-b-2 border-purple-700'
                  : 'text-gray-700 hover:text-purple-600'
              }`}
            >
              Info Vital
            </Link>
            <Link
              to="/contact"
              className={`transition ${
                isActive('/contact')
                  ? 'text-purple-700 font-semibold border-b-2 border-purple-700'
                  : 'text-gray-700 hover:text-purple-600'
              }`}
            >
              Contacto
            </Link>
            <Link
              to="/vanguard"
              className={`transition ${
                isActive('/vanguard')
                  ? 'text-purple-700 font-semibold border-b-2 border-purple-700'
                  : 'text-gray-700 hover:text-purple-600'
              }`}
            >
              Vanguard
            </Link>
          </div>

          {/* Botón menú móvil */}
          <button
            onClick={toggleMenu}
            className="md:hidden text-gray-700 hover:text-purple-600 focus:outline-none"
            aria-label="Abrir menú"
          >
            {isOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
          </button>
        </div>

        {/* Menú móvil desplegable */}
        {isOpen && (
          <div className="md:hidden bg-white border-t border-gray-200 py-2 absolute left-0 right-0 shadow-lg">
            <div className="flex flex-col">
              <Link
                to="/"
                onClick={closeMenu}
                className={`py-3 px-4 transition ${
                  isActive('/')
                    ? 'bg-purple-100 text-purple-700 font-medium'
                    : 'text-gray-700 hover:bg-purple-50 hover:text-purple-600'
                }`}
              >
                Inicio
              </Link>
              <Link
                to="/about"
                onClick={closeMenu}
                className={`py-3 px-4 transition ${
                  isActive('/about')
                    ? 'bg-purple-100 text-purple-700 font-medium'
                    : 'text-gray-700 hover:bg-purple-50 hover:text-purple-600'
                }`}
              >
                Sobre nosotros
              </Link>
              <Link
                to="/products"
                onClick={closeMenu}
                className={`py-3 px-4 transition ${
                  isActive('/products')
                    ? 'bg-purple-100 text-purple-700 font-medium'
                    : 'text-gray-700 hover:bg-purple-50 hover:text-purple-600'
                }`}
              >
                Productos
              </Link>
              <Link
                to="/services"
                onClick={closeMenu}
                className={`py-3 px-4 transition ${
                  isActive('/services')
                    ? 'bg-purple-100 text-purple-700 font-medium'
                    : 'text-gray-700 hover:bg-purple-50 hover:text-purple-600'
                }`}
              >
                Servicios
              </Link>
              <Link
                to="/vital-info"
                onClick={closeMenu}
                className={`py-3 px-4 transition ${
                  isActive('/vital-info')
                    ? 'bg-purple-100 text-purple-700 font-medium'
                    : 'text-gray-700 hover:bg-purple-50 hover:text-purple-600'
                }`}
              >
                Info Vital
              </Link>
              <Link
                to="/contact"
                onClick={closeMenu}
                className={`py-3 px-4 transition ${
                  isActive('/contact')
                    ? 'bg-purple-100 text-purple-700 font-medium'
                    : 'text-gray-700 hover:bg-purple-50 hover:text-purple-600'
                }`}
              >
                Contacto
              </Link>
              <Link
                to="/vanguard"
                onClick={closeMenu}
                className={`py-3 px-4 transition ${
                  isActive('/vanguard')
                    ? 'bg-purple-100 text-purple-700 font-medium'
                    : 'text-gray-700 hover:bg-purple-50 hover:text-purple-600'
                }`}
              >
                Vanguard
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}

export default Navbar;