import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout';

function VanguardPage() {
  return (
    <MainLayout>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-purple-900 to-blue-900 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-7xl font-bold mb-6"
          >
            Del campo a tu mesa
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-xl md:text-2xl max-w-3xl mx-auto"
          >
            Nuestro equipo global se centra en la entrega de suplementos de arándanos de alta calidad a todos nuestros clientes.
          </motion.p>
        </div>
      </section>

      {/* Qué hacemos */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 text-center max-w-4xl">
          <h2 className="text-4xl font-bold text-purple-800 mb-6">Qué hacemos</h2>
          <p className="text-xl text-gray-700 leading-relaxed">
            Cultivamos, cosechamos, procesamos, empacamos y distribuimos suplementos de arándanos 100% naturales,
            según las necesidades de nuestros clientes globales.
          </p>
        </div>
      </section>

      {/* Tarjetas (Internacional / Direct / Perú) */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="bg-white p-8 rounded-xl shadow-lg text-center"
            >
              <div className="text-5xl mb-4">🌍</div>
              <h3 className="text-2xl font-bold text-purple-700 mb-3">Internacional</h3>
              <p className="text-gray-600 mb-4">
                Distribuimos nuestros suplementos a Europa, Asia, África y Sudamérica.
              </p>
              <Link to="/contact" className="text-purple-600 font-semibold hover:underline">
                Más información →
              </Link>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.05 }}
              className="bg-white p-8 rounded-xl shadow-lg text-center"
            >
              <div className="text-5xl mb-4">📦</div>
              <h3 className="text-2xl font-bold text-purple-700 mb-3">Direct</h3>
              <p className="text-gray-600 mb-4">
                Venta directa desde nuestra planta en Perú. Envíos asegurados a tu negocio.
              </p>
              <Link to="/contact" className="text-purple-600 font-semibold hover:underline">
                Más información →
              </Link>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.05 }}
              className="bg-white p-8 rounded-xl shadow-lg text-center"
            >
              <div className="text-5xl mb-4">🇵🇪</div>
              <h3 className="text-2xl font-bold text-purple-700 mb-3">Perú</h3>
              <p className="text-gray-600 mb-4">
                Nuestros arándanos nacen en los valles peruanos, con la mejor calidad del mundo.
              </p>
              <Link to="/contact" className="text-purple-600 font-semibold hover:underline">
                Más información →
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Sobre nosotros */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 flex flex-col md:flex-row items-center gap-12">
          <div className="md:w-1/2">
            <h2 className="text-4xl font-bold text-purple-800 mb-6">Sobre nosotros</h2>
            <p className="text-xl text-gray-700 mb-4">
              <strong>Empresa peruana con proyección global.</strong>
            </p>
            <p className="text-gray-600 leading-relaxed mb-6">
              Durante más de 10 años, nuestro principal objetivo ha sido crear experiencias de bienestar
              en las mesas de todo el mundo. En BERRYALLIN combinamos tradición agrícola peruana con
              innovación para llevar lo mejor de nuestros arándanos a cada rincón del planeta.
            </p>
            <Link to="/about" className="inline-block bg-purple-600 text-white px-6 py-3 rounded-lg hover:bg-purple-700 transition">
              Más información
            </Link>
          </div>
          <div className="md:w-1/2">
            <img
              src="https://images.unsplash.com/photo-1601494536582-af24138e6a6c?w=800"
              alt="Campos de arándanos"
              className="rounded-lg shadow-xl w-full h-auto object-cover"
            />
          </div>
        </div>
      </section>

      {/* Impacto social */}
      <section className="py-16 bg-purple-50">
        <div className="container mx-auto px-4 flex flex-col md:flex-row-reverse items-center gap-12">
          <div className="md:w-1/2">
            <h2 className="text-4xl font-bold text-purple-800 mb-6">Impacto social</h2>
            <p className="text-xl text-gray-700 mb-4">
              <strong>Comprometidos con el desarrollo sostenible.</strong>
            </p>
            <p className="text-gray-600 leading-relaxed mb-6">
              Apoyamos a más de 200 familias agricultoras en la sierra peruana, promovemos la educación
              y reforestamos áreas degradadas. Cada compra contribuye a un futuro mejor.
            </p>
            <Link to="/impact" className="inline-block bg-purple-600 text-white px-6 py-3 rounded-lg hover:bg-purple-700 transition">
              Más información
            </Link>
          </div>
          <div className="md:w-1/2">
            <img
              src="https://images.unsplash.com/photo-1531206715517-5c0ba140b2b8?w=800"
              alt="Comunidad agrícola"
              className="rounded-lg shadow-xl w-full h-auto object-cover"
            />
          </div>
        </div>
      </section>
    </MainLayout>
  );
}

export default VanguardPage;