import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout';
import { HeartIcon, SparklesIcon, GlobeAltIcon, UserGroupIcon, ChartBarIcon, HandRaisedIcon } from '@heroicons/react/24/outline';

// Variantes de animación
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

const scaleIn = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.5, ease: 'backOut' } }
};

// Datos del equipo ejecutivo (puedes cambiar nombres y fotos)
const team = [
  {
    name: 'Manuel Yzaga',
    position: 'CEO & Fundador',
    image: 'https://randomuser.me/api/portraits/men/32.jpg',
  },
  {
    name: 'Dirk Winkelmann',
    position: 'Director Comercial Global',
    image: 'https://randomuser.me/api/portraits/men/44.jpg',
  },
  {
    name: 'Carlos Castro',
    position: 'Gerente Corporativo de Operaciones',
    image: 'https://randomuser.me/api/portraits/men/46.jpg',
  },
  {
    name: 'Alfonso Cachay',
    position: 'Gerente de Gestión de Talento Humano',
    image: 'https://randomuser.me/api/portraits/men/50.jpg',
  },
  {
    name: 'Silvia Merino',
    position: 'Gerente de Administración y Finanzas',
    image: 'https://randomuser.me/api/portraits/women/44.jpg',
  },
  {
    name: 'Keri Falkner',
    position: 'Directora de Contabilidad Financiera',
    image: 'https://randomuser.me/api/portraits/women/63.jpg',
  },
];

// Valores de la empresa
const values = [
  { icon: HeartIcon, title: 'Compromiso', desc: 'Nos entregamos por completo a la satisfacción de nuestros clientes y al bienestar de nuestra gente.' },
  { icon: SparklesIcon, title: 'Calidad', desc: 'Seleccionamos los mejores arándanos peruanos y los procesamos con los más altos estándares.' },
  { icon: GlobeAltIcon, title: 'Sostenibilidad', desc: 'Cuidamos el medio ambiente y apoyamos a las comunidades locales en cada paso.' },
  { icon: UserGroupIcon, title: 'Trabajo en equipo', desc: 'Creemos en el poder de la colaboración para alcanzar metas extraordinarias.' },
  { icon: ChartBarIcon, title: 'Innovación', desc: 'Buscamos constantemente nuevas formas de mejorar nuestros productos y procesos.' },
  { icon: HandRaisedIcon, title: 'Ética', desc: 'Actuamos con transparencia, honestidad y responsabilidad en todo lo que hacemos.' },
];

function AboutPage() {
  return (
    <MainLayout>
      <div className="bg-gradient-to-b from-gray-50 to-white min-h-screen">
        {/* Hero Section */}
        <section className="relative py-24 bg-gradient-to-r from-purple-900 to-purple-700 text-white overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
              <defs>
                <pattern id="grid-about" width="10" height="10" patternUnits="userSpaceOnUse">
                  <path d="M 10 0 L 0 0 0 10" fill="none" stroke="white" strokeWidth="0.5" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#grid-about)" />
            </svg>
          </div>
          <div className="container mx-auto px-4 text-center relative z-10">
            <motion.h1
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-5xl md:text-6xl font-bold mb-6"
            >
              Sobre <span className="text-yellow-300">BERRYALLIN</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="text-xl max-w-3xl mx-auto opacity-90"
            >
              Suplementos naturales de arándanos peruanos para tu bienestar integral.
            </motion.p>
          </div>
        </section>

        {/* Nuestro propósito */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
              className="max-w-4xl mx-auto text-center"
            >
              <span className="text-purple-600 font-semibold uppercase tracking-wider">Nuestro propósito</span>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-2 mb-6">
                Crear experiencias memorables que generan bienestar
              </h2>
              <p className="text-xl text-gray-600 leading-relaxed">
                Tanto en nuestras familias como en las del mundo. Creemos que la salud y la felicidad comienzan con una nutrición consciente.
              </p>
              <div className="mt-8 p-6 bg-purple-50 rounded-2xl inline-block">
                <p className="text-lg font-medium text-purple-800">
                  “Nuestra pasión es llevar lo mejor de los Andes peruanos a cada rincón del planeta.”
                </p>
                <p className="text-purple-600 mt-2">— Manuel Yzaga, CEO & Fundador</p>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Misión y Visión */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={scaleIn}
                className="bg-white rounded-3xl shadow-xl p-8 border border-gray-100 hover:shadow-2xl transition"
              >
                <h3 className="text-3xl font-bold text-purple-800 mb-4">Misión</h3>
                <p className="text-gray-600 text-lg leading-relaxed">
                  Brindar un suplemento alimenticio natural a los jóvenes y adultos que contribuya a mejorar la salud, el bienestar y la energía de las personas, además de promover hábitos de vida saludable.
                </p>
              </motion.div>
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={scaleIn}
                transition={{ delay: 0.2 }}
                className="bg-white rounded-3xl shadow-xl p-8 border border-gray-100 hover:shadow-2xl transition"
              >
                <h3 className="text-3xl font-bold text-purple-800 mb-4">Visión</h3>
                <p className="text-gray-600 text-lg leading-relaxed">
                  Ser una de las mejores opciones para los jóvenes y adultos brindándoles productos de calidad y que deseen obtener un estilo de vida saludable y un futuro mejor.
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Nuestros valores */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
              className="text-center mb-16"
            >
              <span className="text-purple-600 font-semibold uppercase tracking-wider">Lo que nos define</span>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-2">Nuestros valores</h2>
            </motion.div>
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto"
            >
              {values.map((value, idx) => (
                <motion.div
                  key={idx}
                  variants={fadeInUp}
                  className="bg-gray-50 rounded-2xl p-6 border border-gray-200 hover:shadow-lg transition group"
                >
                  <div className="w-14 h-14 bg-purple-100 rounded-xl flex items-center justify-center mb-4 group-hover:bg-purple-200 transition">
                    <value.icon className="h-7 w-7 text-purple-700" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-800 mb-2">{value.title}</h3>
                  <p className="text-gray-600">{value.desc}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Nuestro equipo ejecutivo */}
        <section className="py-20 bg-gray-50">
          <div className="container mx-auto px-4">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
              className="text-center mb-12"
            >
              <span className="text-purple-600 font-semibold uppercase tracking-wider">Liderazgo</span>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-2">Nuestro equipo ejecutivo</h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto mt-4">
                Plantamos, cosechamos, empacamos, exportamos y entregamos productos frescos, según las necesidades de nuestros clientes globales.
              </p>
            </motion.div>
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto"
            >
              {team.map((member, idx) => (
                <motion.div
                  key={idx}
                  variants={fadeInUp}
                  whileHover={{ y: -5 }}
                  className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100"
                >
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-64 object-cover object-center"
                  />
                  <div className="p-6 text-center">
                    <h3 className="text-xl font-bold text-gray-800">{member.name}</h3>
                    <p className="text-purple-600 mt-1">{member.position}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Nuestra historia */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <div className="flex flex-col lg:flex-row items-center gap-12 max-w-6xl mx-auto">
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeInUp}
                className="lg:w-1/2"
              >
                <span className="text-purple-600 font-semibold uppercase tracking-wider">Nuestra historia</span>
                <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-2 mb-6">
                  Más de 10 años cultivando bienestar
                </h2>
                <div className="space-y-4 text-gray-600 text-lg leading-relaxed">
                  <p>
                    Fundado en 2015, BERRYALLIN nació con el sueño de llevar los beneficios de los arándanos peruanos a todo el mundo. Lo que comenzó como un pequeño proyecto familiar se ha convertido en una empresa con presencia en más de 15 países.
                  </p>
                  <p>
                    Desde nuestros inicios, nos hemos especializado en ofrecer suplementos naturales de alta calidad, adaptados a las necesidades de cada cliente. Nuestro éxito se basa en técnicas de cultivo sostenibles, alianzas sólidas con agricultores locales y un profundo conocimiento del mercado.
                  </p>
                  <p>
                    En 2024, consolidamos nuestras operaciones bajo la marca BERRYALLIN, reafirmando nuestro compromiso con la excelencia, la innovación y el bienestar de las personas. Hoy seguimos creciendo, guiados por nuestro propósito: crear experiencias memorables que generen bienestar en nuestras familias y en las del mundo.
                  </p>
                </div>
              </motion.div>
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={scaleIn}
                className="lg:w-1/2"
              >
                <img
                  src="https://images.unsplash.com/photo-1601494536582-af24138e6a6c?w=800"
                  alt="Campos de arándanos"
                  className="rounded-3xl shadow-2xl w-full h-auto object-cover"
                />
              </motion.div>
            </div>
          </div>
        </section>

        {/* Llamada a la acción (opcional) */}
        <section className="py-20 bg-gradient-to-r from-purple-700 to-purple-900 text-white">
          <div className="container mx-auto text-center px-4">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-4xl md:text-5xl font-bold mb-6"
            >
              ¿Quieres ser parte de nuestra historia?
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-xl mb-10 max-w-2xl mx-auto opacity-90"
            >
          Únete a nuestra comunidad y descubre cómo podemos ayudarte a mejorar tu bienestar.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <Link
                to="/contact"
                className="inline-block bg-yellow-400 text-gray-900 px-10 py-4 rounded-full font-semibold text-lg hover:bg-yellow-300 transition transform hover:scale-105 shadow-2xl"
              >
                Contáctanos ahora
              </Link>
            </motion.div>
          </div>
        </section>
      </div>
    </MainLayout>
  );
}

export default AboutPage;