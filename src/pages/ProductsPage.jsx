import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import MainLayout from '../layouts/MainLayout';
import { ShoppingCartIcon, InformationCircleIcon, StarIcon } from '@heroicons/react/24/outline';
import { StarIcon as StarIconSolid } from '@heroicons/react/24/solid';

// Importar imágenes locales (asegúrate de tenerlas en src/assets/)
import img1 from '../assets/img1.jpeg';
import img2 from '../assets/img2.jpeg';
import img3 from '../assets/img3.jpeg';

// Datos de productos con imágenes locales
const products = [
  {
    id: 1,
    name: 'Suplemento de Arándanos en Polvo',
    description: 'Polvo fino de arándanos deshidratados, ideal para mezclar con agua, jugos o batidos.',
    benefits: ['Alto contenido de antioxidantes', 'Mejora la energía diaria', 'Apoya la salud cardiovascular'],
    price: 25.99,
    presentation: 'Bolsa de 500g',
    image: img1,
    category: 'polvo',
    discount: 10,
    rating: 4.8,
    reviews: 124,
    whatsappMessage: 'Hola, me interesa el Suplemento de Arándanos en Polvo (500g). ¿Podrían darme más información?',
  },
  {
    id: 2,
    name: 'Cápsulas de Arándanos',
    description: 'Cápsulas de extracto concentrado de arándanos, fáciles de tomar en cualquier lugar.',
    benefits: ['Concentrado puro', 'Ideal para viajes', 'Dosis diaria exacta'],
    price: 18.99,
    presentation: 'Frasco con 60 cápsulas',
    image: img2,
    category: 'capsulas',
    rating: 4.7,
    reviews: 98,
    whatsappMessage: 'Hola, quiero saber más sobre las Cápsulas de Arándanos (60 cápsulas).',
  },
  {
    id: 3,
    name: 'Pack Ahorro: Polvo + Cápsulas',
    description: 'Combina ambos formatos y ahorra. Ideal para empezar y mantener tu consumo.',
    benefits: ['Ahorro del 15%', 'Prueba las dos presentaciones', 'Envío gratis'],
    price: 38.99,
    presentation: 'Pack combinado',
    image: img3,
    category: 'pack',
    discount: 15,
    rating: 5.0,
    reviews: 56,
    whatsappMessage: 'Me interesa el Pack Ahorro (polvo + cápsulas). ¿Cómo puedo comprarlo?',
  },
];

const categories = ['todos', 'polvo', 'capsulas', 'pack'];

// Componente para mostrar estrellas de calificación
const RatingStars = ({ rating }) => {
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 !== 0;
  return (
    <div className="flex items-center">
      {[...Array(5)].map((_, i) => {
        if (i < fullStars) {
          return <StarIconSolid key={i} className="h-4 w-4 text-yellow-400" />;
        } else if (i === fullStars && hasHalfStar) {
          return (
            <div key={i} className="relative">
              <StarIconSolid className="h-4 w-4 text-yellow-400 opacity-50" />
              <StarIconSolid className="h-4 w-4 text-yellow-400 absolute top-0 left-0 overflow-hidden" style={{ clipPath: 'inset(0 50% 0 0)' }} />
            </div>
          );
        } else {
          return <StarIcon key={i} className="h-4 w-4 text-gray-300" />;
        }
      })}
      <span className="ml-1 text-sm text-gray-600">({rating})</span>
    </div>
  );
};

function ProductsPage() {
  const [filter, setFilter] = useState('todos');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const filteredProducts = filter === 'todos' ? products : products.filter(p => p.category === filter);

  const handleWhatsApp = (message) => {
    const phone = '51985062161';
    const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  };

  const openBenefitsModal = (product) => {
    setSelectedProduct(product);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedProduct(null);
  };

  return (
    <MainLayout>
      <div className="bg-gradient-to-b from-purple-50 to-white min-h-screen py-12">
        <div className="container mx-auto px-4">
          {/* Encabezado con animación */}
          <motion.div
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h1 className="text-4xl md:text-5xl font-bold text-purple-800 mb-4">
              Nuestros Suplementos
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Elige la presentación que mejor se adapte a tu estilo de vida y disfruta de los beneficios de los arándanos peruanos.
            </p>
          </motion.div>

          {/* Filtros con diseño mejorado */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="flex justify-center gap-3 mb-12 flex-wrap"
          >
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-6 py-2 rounded-full font-medium capitalize transition-all duration-300 ${
                  filter === cat
                    ? 'bg-purple-600 text-white shadow-lg shadow-purple-300 scale-105'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300 hover:scale-105'
                }`}
              >
                {cat}
              </button>
            ))}
          </motion.div>

          {/* Grid de productos */}
          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatePresence>
              {filteredProducts.map(product => (
                <motion.div
                  key={product.id}
                  layout
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.4 }}
                  whileHover={{ y: -8 }}
                  className="bg-white rounded-3xl shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-300 cursor-pointer group"
                  onClick={() => openBenefitsModal(product)}
                >
                  {/* Imagen con overlay y badge */}
                  <div className="relative h-64 overflow-hidden">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                    {product.discount && (
                      <span className="absolute top-4 right-4 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-bold z-10 shadow-lg">
                        -{product.discount}%
                      </span>
                    )}
                    <div className="absolute bottom-4 left-4 text-white">
                      <p className="text-sm font-medium bg-purple-600 px-3 py-1 rounded-full inline-block shadow-md">
                        {product.category}
                      </p>
                    </div>
                  </div>

                  {/* Contenido */}
                  <div className="p-6">
                    <h2 className="text-2xl font-bold text-purple-700 mb-2 line-clamp-1">{product.name}</h2>
                    <p className="text-sm text-purple-500 mb-3">{product.presentation}</p>
                    
                    {/* Rating */}
                    <div className="mb-3">
                      <RatingStars rating={product.rating} />
                      <span className="text-xs text-gray-500 ml-2">({product.reviews} reseñas)</span>
                    </div>

                    <p className="text-gray-600 mb-4 line-clamp-2">{product.description}</p>

                    {/* Precio y botón info */}
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <span className="text-3xl font-bold text-purple-800">S/ {product.price.toFixed(2)}</span>
                        {product.discount && (
                          <span className="ml-2 text-sm text-gray-500 line-through">
                            S/ {(product.price / (1 - product.discount / 100)).toFixed(2)}
                          </span>
                        )}
                      </div>
                      <button
                        onClick={(e) => { e.stopPropagation(); openBenefitsModal(product); }}
                        className="text-purple-600 hover:text-purple-800 p-2 bg-purple-100 rounded-full hover:bg-purple-200 transition"
                        title="Ver beneficios"
                      >
                        <InformationCircleIcon className="h-6 w-6" />
                      </button>
                    </div>

                    {/* Botón WhatsApp */}
                    <button
                      onClick={(e) => { e.stopPropagation(); handleWhatsApp(product.whatsappMessage); }}
                      className="w-full bg-green-500 hover:bg-green-600 text-white font-semibold py-3 px-4 rounded-xl flex items-center justify-center gap-2 transition transform hover:scale-105 shadow-md hover:shadow-green-300"
                    >
                      <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 2.04.57 4.04 1.66 5.77L2.2 21.71l4.28-1.56c1.72.94 3.68 1.44 5.68 1.44 5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2zm0 18.08c-1.71 0-3.39-.47-4.86-1.35l-.35-.2-2.57.94.94-2.5-.19-.37c-.91-1.51-1.4-3.24-1.4-5.01 0-4.78 3.89-8.67 8.67-8.67s8.67 3.89 8.67 8.67-3.89 8.67-8.67 8.67zm4.76-6.57c-.26-.13-1.54-.76-1.78-.85-.24-.09-.41-.13-.59.13-.18.26-.68.85-.83 1.02-.15.18-.3.2-.56.07-.26-.13-1.1-.41-2.1-1.3-.77-.7-1.29-1.56-1.44-1.83-.15-.26-.02-.4.11-.53.12-.12.26-.3.39-.45.13-.15.17-.26.26-.43.09-.17.04-.32-.02-.45-.06-.13-.55-1.33-.75-1.82-.2-.49-.4-.41-.55-.42h-.47c-.17 0-.45.07-.69.32-.24.26-.91.89-.91 2.17 0 1.28.94 2.52 1.07 2.69.13.17 1.82 2.78 4.41 3.9.62.26 1.1.42 1.48.54.62.19 1.19.16 1.64.1.5-.07 1.54-.63 1.76-1.24.22-.61.22-1.13.15-1.24-.07-.11-.22-.17-.46-.3z"/>
                      </svg>
                      Consultar por WhatsApp
                    </button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {/* Modal de beneficios */}
          <AnimatePresence>
            {isModalOpen && selectedProduct && (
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
                  className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl"
                  onClick={(e) => e.stopPropagation()}
                >
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-2xl font-bold text-purple-700">Beneficios</h3>
                    <button
                      onClick={closeModal}
                      className="text-gray-500 hover:text-gray-700 p-1"
                    >
                      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  </div>
                  <p className="text-lg font-semibold text-purple-600 mb-2">{selectedProduct.name}</p>
                  <ul className="space-y-2">
                    {selectedProduct.benefits.map((benefit, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="text-purple-500 font-bold">•</span>
                        <span className="text-gray-700">{benefit}</span>
                      </li>
                    ))}
                  </ul>
                  <button
                    onClick={() => {
                      handleWhatsApp(selectedProduct.whatsappMessage);
                      closeModal();
                    }}
                    className="mt-6 w-full bg-green-500 hover:bg-green-600 text-white font-semibold py-3 px-4 rounded-xl flex items-center justify-center gap-2 transition"
                  >
                    <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 2.04.57 4.04 1.66 5.77L2.2 21.71l4.28-1.56c1.72.94 3.68 1.44 5.68 1.44 5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2zm0 18.08c-1.71 0-3.39-.47-4.86-1.35l-.35-.2-2.57.94.94-2.5-.19-.37c-.91-1.51-1.4-3.24-1.4-5.01 0-4.78 3.89-8.67 8.67-8.67s8.67 3.89 8.67 8.67-3.89 8.67-8.67 8.67zm4.76-6.57c-.26-.13-1.54-.76-1.78-.85-.24-.09-.41-.13-.59.13-.18.26-.68.85-.83 1.02-.15.18-.3.2-.56.07-.26-.13-1.1-.41-2.1-1.3-.77-.7-1.29-1.56-1.44-1.83-.15-.26-.02-.4.11-.53.12-.12.26-.3.39-.45.13-.15.17-.26.26-.43.09-.17.04-.32-.02-.45-.06-.13-.55-1.33-.75-1.82-.2-.49-.4-.41-.55-.42h-.47c-.17 0-.45.07-.69.32-.24.26-.91.89-.91 2.17 0 1.28.94 2.52 1.07 2.69.13.17 1.82 2.78 4.41 3.9.62.26 1.1.42 1.48.54.62.19 1.19.16 1.64.1.5-.07 1.54-.63 1.76-1.24.22-.61.22-1.13.15-1.24-.07-.11-.22-.17-.46-.3z"/>
                    </svg>
                    Consultar por WhatsApp
                  </button>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </MainLayout>
  );
}

export default ProductsPage;