import React, { useState } from 'react';
import { motion } from 'framer-motion';
import MainLayout from '../layouts/MainLayout';
import { PhoneIcon, EnvelopeIcon, MapPinIcon } from '@heroicons/react/24/outline';

// Variantes de animación (coherentes con el resto del sitio)
const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.3
    }
  }
};

function ContactPage() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('¡Mensaje enviado con éxito! Pronto nos comunicaremos contigo.');
  };

  const whatsappNumber = '51985062161';
  const whatsappMessage = 'Hola, me gustaría recibir información sobre los productos de BERRYALLIN.';
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

  return (
    <MainLayout>
      <div className="bg-gradient-to-b from-gray-50 to-white min-h-screen py-16">
        <div className="container mx-auto px-4 max-w-7xl">
          {/* Encabezado con gradiente */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h1 className="text-5xl md:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-800 to-purple-600 mb-4">
              Contáctanos
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Estamos aquí para resolver tus dudas y ayudarte a elegir el mejor producto para ti.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Columna izquierda: Información y formulario */}
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              animate="visible"
              className="space-y-8"
            >
              {/* Tarjeta de información de contacto */}
              <motion.div
                variants={fadeInUp}
                className="bg-white rounded-3xl shadow-xl p-8 border border-gray-100"
              >
                <h2 className="text-3xl font-bold text-purple-800 mb-6">Información de contacto</h2>
                <div className="space-y-5">
                  <div className="flex items-center gap-4 p-4 bg-purple-50 rounded-xl">
                    <PhoneIcon className="h-6 w-6 text-purple-600" />
                    <div>
                      <p className="text-sm text-gray-500">Teléfono</p>
                      <a href="tel:+51985062161" className="text-lg font-semibold text-gray-800 hover:text-purple-600 transition">
                        +51 985 062 161
                      </a>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 p-4 bg-purple-50 rounded-xl">
                    <EnvelopeIcon className="h-6 w-6 text-purple-600" />
                    <div>
                      <p className="text-sm text-gray-500">Email</p>
                      <a href="mailto:jhazmin12arroyo@gmail.com" className="text-lg font-semibold text-gray-800 hover:text-purple-600 transition">
                        jhazmin12arroyo@gmail.com
                      </a>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 p-4 bg-purple-50 rounded-xl">
                    <MapPinIcon className="h-6 w-6 text-purple-600" />
                    <div>
                      <p className="text-sm text-gray-500">Dirección</p>
                      <p className="text-lg font-semibold text-gray-800">
                        Av. José Carlos Mariátegui 68<br />Lima 15483, Perú
                      </p>
                    </div>
                  </div>
                </div>

                {/* Botón WhatsApp destacado */}
                <div className="mt-8">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-3 bg-green-500 hover:bg-green-600 text-white font-semibold px-6 py-4 rounded-xl text-lg shadow-lg hover:shadow-xl transition-all transform hover:scale-105"
                  >
                    <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 2.04.57 4.04 1.66 5.77L2.2 21.71l4.28-1.56c1.72.94 3.68 1.44 5.68 1.44 5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2zm0 18.08c-1.71 0-3.39-.47-4.86-1.35l-.35-.2-2.57.94.94-2.5-.19-.37c-.91-1.51-1.4-3.24-1.4-5.01 0-4.78 3.89-8.67 8.67-8.67s8.67 3.89 8.67 8.67-3.89 8.67-8.67 8.67zm4.76-6.57c-.26-.13-1.54-.76-1.78-.85-.24-.09-.41-.13-.59.13-.18.26-.68.85-.83 1.02-.15.18-.3.2-.56.07-.26-.13-1.1-.41-2.1-1.3-.77-.7-1.29-1.56-1.44-1.83-.15-.26-.02-.4.11-.53.12-.12.26-.3.39-.45.13-.15.17-.26.26-.43.09-.17.04-.32-.02-.45-.06-.13-.55-1.33-.75-1.82-.2-.49-.4-.41-.55-.42h-.47c-.17 0-.45.07-.69.32-.24.26-.91.89-.91 2.17 0 1.28.94 2.52 1.07 2.69.13.17 1.82 2.78 4.41 3.9.62.26 1.1.42 1.48.54.62.19 1.19.16 1.64.1.5-.07 1.54-.63 1.76-1.24.22-.61.22-1.13.15-1.24-.07-.11-.22-.17-.46-.3z"/>
                    </svg>
                    Envíanos un WhatsApp
                  </a>
                  <p className="text-sm text-gray-500 mt-3 text-center">Te responderemos a la brevedad</p>
                </div>
              </motion.div>

              {/* Formulario de contacto */}
              <motion.div
                variants={fadeInUp}
                className="bg-white rounded-3xl shadow-xl p-8 border border-gray-100"
              >
                <h2 className="text-3xl font-bold text-purple-800 mb-6">Envíanos un mensaje</h2>
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Nombre completo</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition"
                      placeholder="Ej. Juan Pérez"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Correo electrónico</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition"
                      placeholder="ejemplo@correo.com"
                    />
                  </div>
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">Mensaje</label>
                    <textarea
                      id="message"
                      name="message"
                      rows="4"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition"
                      placeholder="Escribe tu consulta aquí..."
                    ></textarea>
                  </div>
                  <button
                    type="submit"
                    className="w-full bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white font-semibold py-4 px-4 rounded-xl text-lg shadow-lg hover:shadow-xl transition-all transform hover:scale-105"
                  >
                    Enviar mensaje
                  </button>
                </form>
              </motion.div>
            </motion.div>

            {/* Columna derecha: Mapa (con diseño mejorado) */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="h-full"
            >
              <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100 sticky top-24">
                <div className="p-6 bg-gradient-to-r from-purple-700 to-purple-900 text-white">
                  <h3 className="text-2xl font-bold flex items-center gap-2">
                    <MapPinIcon className="h-6 w-6" />
                    Nuestra ubicación
                  </h3>
                  <p className="text-purple-100 mt-1">Av. José Carlos Mariátegui 68, Lima</p>
                </div>
                <div className="h-96 w-full">
                  <iframe
                    title="Ubicación de BERRYALLIN"
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3902.053766312635!2d-76.839864!3d-12.015278!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9105e5e5e5e5e5e5%3A0x123456789abcdef!2sAv.%20Jos%C3%A9%20Carlos%20Mari%C3%A1tegui%2068%2C%20Lima%2015483!5e0!3m2!1ses!2spe!4v1700000000000"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen=""
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="w-full h-full"
                  ></iframe>
                </div>
                <div className="p-4 bg-gray-50 text-sm text-gray-600">
                  <p className="font-medium">Av. José Carlos Mariátegui 68, Lima 15483</p>
                  <p className="mt-1">Estamos a tu disposición en horario de oficina.</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}

export default ContactPage;