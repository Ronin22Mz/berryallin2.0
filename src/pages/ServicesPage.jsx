import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import MainLayout from '../layouts/MainLayout';
import { UserGroupIcon, TruckIcon, ClockIcon, AcademicCapIcon } from '@heroicons/react/24/outline';

const services = [
  {
    id: 1,
    icon: UserGroupIcon,
    title: 'Asesoría Personalizada',
    shortDesc: 'Te ayudamos a elegir el suplemento adecuado según tus necesidades y objetivos de salud.',
    fullDesc: 'Nuestros expertos en nutrición te guiarán paso a paso para encontrar el producto ideal, considerando tu estilo de vida, metas y posibles restricciones. Incluye una sesión de evaluación inicial y seguimiento personalizado.',
    price: 'Gratis',
    color: 'from-blue-400 to-blue-600',
    bgLight: 'bg-blue-50',
    features: ['Evaluación inicial gratuita', 'Plan personalizado', 'Seguimiento mensual'],
  },
  {
    id: 2,
    icon: TruckIcon,
    title: 'Envío a Domicilio',
    shortDesc: 'Entregas rápidas y seguras en todo el Perú. Llegamos a donde estés.',
    fullDesc: 'Realizamos envíos a todas las regiones del Perú con empresas de confianza. Tu pedido llegará en perfectas condiciones y en el menor tiempo posible. Además, puedes rastrear tu envío en tiempo real.',
    price: 'Desde S/ 10',
    color: 'from-green-400 to-green-600',
    bgLight: 'bg-green-50',
    features: ['Cobertura nacional', 'Rastreo en línea', 'Empaque especial'],
  },
  {
    id: 3,
    icon: ClockIcon,
    title: 'Suscripción Mensual',
    shortDesc: 'Recibe tu suplemento cada mes con descuentos exclusivos y envío gratis.',
    fullDesc: 'Olvídate de preocuparte por tu dosis mensual. Activa la suscripción y recibirás automáticamente tu producto favorito cada mes, con un 15% de descuento y envío gratuito. Puedes cancelar en cualquier momento.',
    price: 'Ahorra 15%',
    color: 'from-purple-400 to-purple-600',
    bgLight: 'bg-purple-50',
    features: ['Descuento del 15%', 'Envío gratis', 'Sin permanencia'],
  },
  {
    id: 4,
    icon: AcademicCapIcon,
    title: 'Consultas Nutricionales',
    shortDesc: 'Sesiones con nutricionistas para integrar el suplemento en tu dieta diaria.',
    fullDesc: 'Sesiones virtuales o presenciales con nutricionistas certificados. Aprenderás a combinar nuestros suplementos con una alimentación balanceada para maximizar sus beneficios. Incluye planes de comidas personalizados.',
    price: 'S/ 50/sesión',
    color: 'from-orange-400 to-orange-600',
    bgLight: 'bg-orange-50',
    features: ['Nutricionistas certificados', 'Plan de comidas', 'Seguimiento semanal'],
  },
];

// Variantes de animación
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.3,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};

function ServicesPage() {
  const [selectedService, setSelectedService] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleWhatsApp = (service) => {
    const phone = '51985062161';
    const message = `Hola, quiero información sobre ${service.title}.`;
    window.open(`https://wa.me/${phone}?text=${encodeURIComponent(message)}`, '_blank');
  };

  const openServiceModal = (service) => {
    setSelectedService(service);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedService(null);
  };

  return (
    <MainLayout>
      <div className="bg-gradient-to-b from-gray-50 to-white min-h-screen py-16">
        <div className="container mx-auto px-4">
          {/* Encabezado */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h1 className="text-5xl md:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-800 to-purple-600 mb-4">
              Nuestros Servicios
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Más allá del producto, te ofrecemos una experiencia completa de bienestar.
            </p>
          </motion.div>

          {/* Grid de servicios */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {services.map((service) => (
              <motion.div
                key={service.id}
                variants={itemVariants}
                whileHover={{ y: -8, transition: { duration: 0.2 } }}
                className="bg-white rounded-2xl shadow-xl overflow-hidden group cursor-pointer"
                onClick={() => openServiceModal(service)}
              >
                {/* Borde superior decorativo con gradiente */}
                <div className={`h-2 bg-gradient-to-r ${service.color}`}></div>

                <div className="p-6">
                  {/* Icono con fondo degradado */}
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                    <service.icon className="h-8 w-8 text-white" />
                  </div>

                  <h3 className="text-2xl font-bold text-gray-800 mb-3 group-hover:text-purple-700 transition-colors">
                    {service.title}
                  </h3>

                  <p className="text-gray-600 mb-4 leading-relaxed">{service.shortDesc}</p>

                  <p className="text-xl font-bold text-purple-700 mb-6">{service.price}</p>

                  {/* Botón consultar (evita abrir el modal) */}
                  <motion.button
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={(e) => {
                      e.stopPropagation();
                      handleWhatsApp(service);
                    }}
                    className="w-full bg-gray-100 hover:bg-purple-600 text-gray-700 hover:text-white font-semibold py-3 px-4 rounded-xl transition-all duration-300 flex items-center justify-center gap-2 group/btn"
                  >
                    <span>Consultar</span>
                    <svg className="h-5 w-5 group-hover/btn:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Modal de información detallada */}
          <AnimatePresence>
            {isModalOpen && selectedService && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
                onClick={closeModal}
              >
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.8, opacity: 0 }}
                  transition={{ type: 'spring', damping: 20 }}
                  className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl"
                  onClick={(e) => e.stopPropagation()}
                >
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex items-center gap-3">
                      <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${selectedService.color} flex items-center justify-center`}>
                        <selectedService.icon className="h-6 w-6 text-white" />
                      </div>
                      <h3 className="text-2xl font-bold text-purple-700">{selectedService.title}</h3>
                    </div>
                    <button
                      onClick={closeModal}
                      className="text-gray-500 hover:text-gray-700 p-1"
                    >
                      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  </div>

                  <div className={`${selectedService.bgLight} p-4 rounded-xl mb-4`}>
                    <p className="text-gray-700 leading-relaxed">{selectedService.fullDesc}</p>
                  </div>

                  <div className="mb-6">
                    <h4 className="font-semibold text-gray-800 mb-2">Características:</h4>
                    <ul className="space-y-1">
                      {selectedService.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="text-purple-500 font-bold">•</span>
                          <span className="text-gray-600">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex items-center justify-between">
                    <p className="text-2xl font-bold text-purple-700">{selectedService.price}</p>
                    <button
                      onClick={() => {
                        handleWhatsApp(selectedService);
                        closeModal();
                      }}
                      className="bg-green-500 hover:bg-green-600 text-white font-semibold py-2 px-6 rounded-xl flex items-center gap-2 transition"
                    >
                      <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 2.04.57 4.04 1.66 5.77L2.2 21.71l4.28-1.56c1.72.94 3.68 1.44 5.68 1.44 5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2zm0 18.08c-1.71 0-3.39-.47-4.86-1.35l-.35-.2-2.57.94.94-2.5-.19-.37c-.91-1.51-1.4-3.24-1.4-5.01 0-4.78 3.89-8.67 8.67-8.67s8.67 3.89 8.67 8.67-3.89 8.67-8.67 8.67zm4.76-6.57c-.26-.13-1.54-.76-1.78-.85-.24-.09-.41-.13-.59.13-.18.26-.68.85-.83 1.02-.15.18-.3.2-.56.07-.26-.13-1.1-.41-2.1-1.3-.77-.7-1.29-1.56-1.44-1.83-.15-.26-.02-.4.11-.53.12-.12.26-.3.39-.45.13-.15.17-.26.26-.43.09-.17.04-.32-.02-.45-.06-.13-.55-1.33-.75-1.82-.2-.49-.4-.41-.55-.42h-.47c-.17 0-.45.07-.69.32-.24.26-.91.89-.91 2.17 0 1.28.94 2.52 1.07 2.69.13.17 1.82 2.78 4.41 3.9.62.26 1.1.42 1.48.54.62.19 1.19.16 1.64.1.5-.07 1.54-.63 1.76-1.24.22-.61.22-1.13.15-1.24-.07-.11-.22-.17-.46-.3z"/>
                      </svg>
                      Consultar
                    </button>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </MainLayout>
  );
}

export default ServicesPage;