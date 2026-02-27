import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import MainLayout from '../layouts/MainLayout';
import { 
  ChevronDownIcon, 
  ChevronUpIcon, 
  BeakerIcon, 
  HeartIcon, 
  AcademicCapIcon,
  SparklesIcon,
  PhoneIcon 
} from '@heroicons/react/24/outline';

// Datos de las secciones con iconos y descripción corta
const sections = [
  {
    id: 1,
    title: 'Beneficios del Arándano',
    shortDesc: 'Antioxidantes, salud cardiovascular y cerebral',
    content: 'Los arándanos son ricos en antioxidantes (antocianinas), vitamina C y fibra. Ayudan a combatir el estrés oxidativo, mejoran la salud cerebral, cardiovascular y digestiva. Estudios de la Universidad de Harvard demuestran que su consumo regular reduce el riesgo de enfermedades cardíacas en un 15%.',
    icon: HeartIcon,
    color: 'from-red-400 to-pink-500',
  },
  {
    id: 2,
    title: '¿Cómo tomar nuestro suplemento?',
    shortDesc: 'Dosis recomendada y mejores prácticas',
    content: 'Polvo: 10g (1 cucharada) en agua/jugo por la mañana. Cápsulas: 2 cápsulas con agua durante el desayuno o almuerzo. Para mejores resultados, combínalo con una dieta balanceada y ejercicio regular.',
    icon: SparklesIcon,
    color: 'from-yellow-400 to-amber-500',
  },
  {
    id: 3,
    title: 'Estudios Científicos',
    shortDesc: 'Investigaciones que respaldan sus beneficios',
    content: 'Investigaciones publicadas en el Journal of Nutrition (2023) muestran que los antioxidantes de los arándanos mejoran la memoria y la función cognitiva en adultos mayores. Además, su alto contenido de flavonoides ayuda a reducir la presión arterial.',
    icon: AcademicCapIcon,
    color: 'from-blue-400 to-indigo-500',
  },
  {
    id: 4,
    title: 'Compromiso con la Calidad',
    shortDesc: 'Cultivo sostenible y procesos certificados',
    content: 'Cultivados en los valles peruanos, nuestro proceso de liofilización conserva el 95% de los nutrientes. Contamos con certificación orgánica y prácticas de agricultura sostenible que protegen el medio ambiente.',
    icon: BeakerIcon,
    color: 'from-green-400 to-emerald-500',
  },
];

// Datos clave (stats)
const keyFacts = [
  { value: '95%', label: 'Nutrientes conservados', icon: BeakerIcon },
  { value: '15%', label: 'Menos riesgo cardíaco', icon: HeartIcon },
  { value: '10+', label: 'Estudios clínicos', icon: AcademicCapIcon },
];

// Variantes de animación
const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.3,
    },
  },
};

function VitalInfoPage() {
  const [openIndex, setOpenIndex] = useState(0);

  const handleWhatsApp = () => {
    const phone = '51985062161';
    const message = 'Hola, tengo una consulta sobre la información vital de los productos.';
    window.open(`https://wa.me/${phone}?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <MainLayout>
      <div className="bg-gradient-to-b from-purple-50 via-white to-white min-h-screen py-16">
        <div className="container mx-auto px-4 max-w-6xl">
          {/* Hero pequeño */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h1 className="text-5xl md:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-800 to-purple-600 mb-4">
              Información Vital
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Todo lo que necesitas saber sobre el arándano y sus beneficios para tu salud, respaldado por la ciencia.
            </p>
          </motion.div>

          {/* Sección de acordeones mejorada */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-20"
          >
            {sections.map((section) => (
              <motion.div
                key={section.id}
                variants={fadeInUp}
                className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow border border-gray-100 overflow-hidden"
              >
                <button
                  onClick={() => setOpenIndex(openIndex === section.id ? -1 : section.id)}
                  className="w-full flex items-center justify-between p-6 text-left focus:outline-none"
                >
                  <div className="flex items-center gap-4">
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${section.color} flex items-center justify-center shadow-md`}>
                      <section.icon className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h2 className="text-xl font-bold text-gray-800">{section.title}</h2>
                      <p className="text-sm text-gray-500">{section.shortDesc}</p>
                    </div>
                  </div>
                  <motion.div
                    animate={{ rotate: openIndex === section.id ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    {openIndex === section.id ? (
                      <ChevronUpIcon className="h-5 w-5 text-purple-600" />
                    ) : (
                      <ChevronDownIcon className="h-5 w-5 text-purple-600" />
                    )}
                  </motion.div>
                </button>
                <AnimatePresence>
                  {openIndex === section.id && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-6 pt-2 text-gray-700 leading-relaxed border-t border-gray-100">
                        {section.content}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </motion.div>

          {/* Datos clave (key facts) */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-20"
          >
            <h2 className="text-3xl font-bold text-center text-gray-800 mb-10">Datos que respaldan nuestra calidad</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {keyFacts.map((fact, idx) => (
                <motion.div
                  key={idx}
                  whileHover={{ y: -5 }}
                  className="bg-white rounded-2xl shadow-lg p-8 text-center border border-gray-100"
                >
                  <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-purple-100 flex items-center justify-center">
                    <fact.icon className="h-8 w-8 text-purple-600" />
                  </div>
                  <div className="text-4xl font-bold text-purple-700 mb-2">{fact.value}</div>
                  <div className="text-gray-600">{fact.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Infografía mejorada con gráfico de barras animado */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-gradient-to-br from-purple-700 to-purple-900 rounded-3xl shadow-2xl p-8 md:p-10 mb-20 text-white"
          >
            <div className="flex flex-col md:flex-row items-center gap-8">
              <div className="md:w-1/2">
                <h3 className="text-3xl font-bold mb-4">Comparativa de Antioxidantes</h3>
                <p className="text-purple-100 mb-6">
                  Nuestro proceso de liofilización conserva hasta un <span className="font-bold text-yellow-300">95%</span> de los antioxidantes naturales del arándano, muy por encima del promedio del mercado.
                </p>
                <ul className="space-y-2 text-purple-100">
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-yellow-300 rounded-full"></span>
                    Máxima potencia antioxidante
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-yellow-300 rounded-full"></span>
                    Sin aditivos ni conservantes
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-yellow-300 rounded-full"></span>
                    Certificado orgánico
                  </li>
                </ul>
              </div>
              <div className="md:w-1/2 w-full">
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-sm font-medium mb-1">
                      <span>BERRYALLIN (liofilizado)</span>
                      <span>95%</span>
                    </div>
                    <div className="w-full bg-white/30 rounded-full h-4 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: '95%' }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.2 }}
                        className="bg-gradient-to-r from-yellow-300 to-yellow-400 h-4 rounded-full"
                      />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-sm font-medium mb-1">
                      <span>Arándano fresco promedio</span>
                      <span>80%</span>
                    </div>
                    <div className="w-full bg-white/30 rounded-full h-4 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: '80%' }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.4 }}
                        className="bg-gradient-to-r from-blue-300 to-blue-400 h-4 rounded-full"
                      />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-sm font-medium mb-1">
                      <span>Otras frutas (promedio)</span>
                      <span>60%</span>
                    </div>
                    <div className="w-full bg-white/30 rounded-full h-4 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: '60%' }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.6 }}
                        className="bg-gradient-to-r from-green-300 to-green-400 h-4 rounded-full"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Llamada a la acción final */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="bg-white rounded-3xl shadow-xl p-10 text-center border border-gray-100"
          >
            <h3 className="text-3xl font-bold text-purple-800 mb-4">¿Tienes más preguntas?</h3>
            <p className="text-gray-600 mb-8 max-w-2xl mx-auto text-lg">
              Nuestro equipo de expertos está listo para resolver todas tus dudas sobre nuestros productos y sus beneficios. Contáctanos ahora.
            </p>
            <button
              onClick={handleWhatsApp}
              className="inline-flex items-center gap-3 bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-semibold px-8 py-4 rounded-xl text-lg shadow-lg hover:shadow-xl transition-all transform hover:scale-105"
            >
              <PhoneIcon className="h-6 w-6" />
              Hablar con un asesor
            </button>
          </motion.div>
        </div>
      </div>
    </MainLayout>
  );
}

export default VitalInfoPage;