import React from 'react';
import { Link } from 'react-router-dom';
import { FaFacebookF, FaInstagram, FaTwitter, FaLinkedinIn, FaTiktok } from 'react-icons/fa';

function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Columna 1: Logo y descripción */}
          <div>
            <h2 className="text-2xl font-bold text-purple-400 mb-4">BERRYALLIN</h2>
            <p className="text-gray-400 text-sm">
              Suplemento natural de arándanos peruanos, cultivados con pasión y sostenibilidad.
            </p>
          </div>

          {/* Columna 2: Enlaces rápidos */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Enlaces</h3>
            <ul className="space-y-2 text-gray-400">
              <li><Link to="/" className="hover:text-purple-400 transition">Inicio</Link></li>
              <li><Link to="/about" className="hover:text-purple-400 transition">Sobre nosotros</Link></li>
              <li><Link to="/products" className="hover:text-purple-400 transition">Productos</Link></li>
              <li><Link to="/services" className="hover:text-purple-400 transition">Servicios</Link></li>
              <li><Link to="/vital-info" className="hover:text-purple-400 transition">Info Vital</Link></li>
              <li><Link to="/contact" className="hover:text-purple-400 transition">Contacto</Link></li>
            </ul>
          </div>

          {/* Columna 3: Contacto */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contacto</h3>
            <ul className="space-y-2 text-gray-400">
              <li className="flex items-center gap-2">
                <span>📧</span>
                <a href="mailto:jhazmin12arroyo@gmail.com" className="hover:text-purple-400 transition">
                  jhazmin12arroyo@gmail.com
                </a>
              </li>
              <li className="flex items-center gap-2">
                <span>📞</span>
                <a href="tel:+51985062161" className="hover:text-purple-400 transition">
                  +51 985 062 161
                </a>
              </li>
              <li className="flex items-center gap-2">
                <span>📍</span>
                <span>Lima, Perú</span>
              </li>
            </ul>
          </div>

          {/* Columna 4: Redes sociales y newsletter */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Síguenos</h3>
            <div className="flex flex-wrap gap-3 mb-6">
              {/* Facebook */}
              <a
                href="#"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gray-800 p-3 rounded-full hover:bg-purple-600 transition text-white"
                aria-label="Facebook"
              >
                <FaFacebookF className="w-4 h-4" />
              </a>

              {/* Instagram */}
              <a
                href="#"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gray-800 p-3 rounded-full hover:bg-purple-600 transition text-white"
                aria-label="Instagram"
              >
                <FaInstagram className="w-4 h-4" />
              </a>

              {/* Twitter (X) */}
              <a
                href="#"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gray-800 p-3 rounded-full hover:bg-purple-600 transition text-white"
                aria-label="Twitter"
              >
                <FaTwitter className="w-4 h-4" />
              </a>

              {/* LinkedIn */}
              <a
                href="#"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gray-800 p-3 rounded-full hover:bg-purple-600 transition text-white"
                aria-label="LinkedIn"
              >
                <FaLinkedinIn className="w-4 h-4" />
              </a>

              {/* TikTok */}
              <a
                href="#"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gray-800 p-3 rounded-full hover:bg-purple-600 transition text-white"
                aria-label="TikTok"
              >
                <FaTiktok className="w-4 h-4" />
              </a>
            </div>

            {/* Newsletter */}
            <div className="mt-4">
              <h4 className="text-sm font-semibold mb-2">Newsletter</h4>
              <div className="flex">
                <input
                  type="email"
                  placeholder="Tu email"
                  className="px-3 py-2 bg-gray-800 text-white rounded-l-lg focus:outline-none focus:ring-2 focus:ring-purple-500 flex-grow"
                />
                <button className="bg-purple-600 px-4 py-2 rounded-r-lg hover:bg-purple-700 transition">
                  →
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400 text-sm">
          <p>© 2025 BERRYALLIN. Todos los derechos reservados. Suplemento natural de arándanos peruanos.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;