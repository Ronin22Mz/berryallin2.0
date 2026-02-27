import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Link } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout';
import { SparklesIcon, HeartIcon, GlobeAltIcon, ChevronDoubleDownIcon } from '@heroicons/react/24/outline';
import { useInView } from 'react-intersection-observer';

// Variantes de animación mejoradas
const fadeInUp = {
  hidden: { opacity: 0, y: 60 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: 'easeOut' } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.3,
      delayChildren: 0.2
    }
  }
};

const scaleIn = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.6, ease: 'backOut' } }
};

// Componente para animar números (contador)
const Counter = ({ from = 0, to, duration = 2 }) => {
  const [ref, inView] = useInView({ triggerOnce: true });
  const [count, setCount] = React.useState(from);

  React.useEffect(() => {
    if (!inView) return;
    let start = from;
    const increment = (to - from) / (duration * 60); // 60fps
    const timer = setInterval(() => {
      start += increment;
      if (start >= to) {
        setCount(to);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [inView, from, to, duration]);

  return <span ref={ref}>{count}</span>;
};

function WelcomePage() {
  const { scrollYProgress } = useScroll();
  const yHero = useTransform(scrollYProgress, [0, 1], [0, -200]);
  const opacityHero = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  const benefits = [
    { icon: SparklesIcon, title: '100% Natural', desc: 'Elaborado con arándanos peruanos de alta calidad, sin aditivos artificiales.', color: 'from-green-400 to-green-600' },
    { icon: HeartIcon, title: 'Alto en Antioxidantes', desc: 'Rico en antioxidantes que ayudan a combatir el estrés oxidativo y el envejecimiento.', color: 'from-red-400 to-pink-500' },
    { icon: GlobeAltIcon, title: 'Compromiso Ético', desc: 'Agricultura sostenible y comercio justo con comunidades locales.', color: 'from-blue-400 to-indigo-500' },
  ];

  const testimonials = [
    { name: 'María G.', text: 'Desde que tomo BERRYALLIN mi energía mejoró notablemente. ¡Lo recomiendo!', rating: 5, image: 'https://randomuser.me/api/portraits/women/44.jpg' },
    { name: 'Carlos R.', text: 'Increíble producto. Me ayudó con mi concentración en el trabajo.', rating: 5, image: 'https://randomuser.me/api/portraits/men/32.jpg' },
    { name: 'Lucía M.', text: 'La calidad es excelente, se nota que es peruano. Seguiré comprando.', rating: 5, image: 'https://randomuser.me/api/portraits/women/68.jpg' },
  ];

  return (
    <MainLayout>
      {/* Hero Section con efecto parallax */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <motion.div
          style={{ y: yHero, opacity: opacityHero }}
          className="absolute inset-0 z-0"
        >
          <img
            src="https://http2.mlstatic.com/D_NQ_NP_878518-MLA84812063703_052025-O.webp"
            alt="Campos de arándanos"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-purple-900/70 via-transparent to-black/70"></div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.2 }}
          className="relative z-10 text-center text-white px-4 max-w-5xl"
        >
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="text-5xl md:text-7xl font-bold mb-6"
          >
            Bienvenidos a{' '}
            <span className="bg-gradient-to-r from-purple-300 to-purple-100 bg-clip-text text-transparent">
              BERRYALLIN
            </span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="text-xl md:text-2xl mb-10 max-w-3xl mx-auto text-gray-200"
          >
            Suplemento natural de arándanos peruanos para tu energía, concentración y salud cardiovascular.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="flex flex-col sm:flex-row justify-center gap-4"
          >
            <Link
              to="/products"
              className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-3 rounded-full font-semibold text-lg transition transform hover:scale-105 shadow-lg hover:shadow-purple-500/50"
            >
              Ver Productos
            </Link>
            <Link
              to="/contact"
              className="bg-transparent border-2 border-white text-white px-8 py-3 rounded-full font-semibold text-lg hover:bg-white hover:text-purple-900 transition transform hover:scale-105"
            >
              Contáctanos
            </Link>
          </motion.div>
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
          >
            <ChevronDoubleDownIcon className="h-8 w-8 text-white opacity-70" />
          </motion.div>
        </motion.div>
      </section>

      {/* Beneficios */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.h2
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={fadeInUp}
            className="text-4xl md:text-5xl font-bold text-center mb-16 text-purple-800"
          >
            ¿Por qué elegir BERRYALLIN?
          </motion.h2>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            className="grid grid-cols-1 md:grid-cols-3 gap-12"
          >
            {benefits.map((benefit, idx) => (
              <motion.div
                key={idx}
                variants={fadeInUp}
                whileHover={{ y: -10, scale: 1.02 }}
                className="text-center group cursor-pointer"
              >
                <div className={`bg-gradient-to-br ${benefit.color} w-28 h-28 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:shadow-2xl transition-all duration-300 rotate-3 group-hover:rotate-0`}>
                  <benefit.icon className="h-14 w-14 text-white" />
                </div>
                <h3 className="text-2xl font-semibold mb-3 text-purple-700 group-hover:text-purple-900 transition">
                  {benefit.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">{benefit.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Qué hacemos */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.h2
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="text-4xl md:text-5xl font-bold text-center mb-6 text-purple-800"
          >
            Qué hacemos
          </motion.h2>
          <motion.p
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="text-xl text-gray-700 text-center max-w-4xl mx-auto leading-relaxed mb-16"
          >
            Cultivamos, cosechamos, procesamos, empacamos y distribuimos suplementos de arándanos 100% naturales,
            según las necesidades de nuestros clientes globales.
          </motion.p>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {/* Tarjeta Internacional */}
            <motion.div
              variants={fadeInUp}
              whileHover={{ y: -10, scale: 1.02 }}
              className="bg-white p-8 rounded-2xl shadow-xl text-center group"
            >
              <div className="text-6xl mb-4">🌍</div>
              <h3 className="text-2xl font-bold text-purple-700 mb-3 group-hover:text-purple-900 transition">Internacional</h3>
              <p className="text-gray-600 mb-6">
                Distribuimos nuestros suplementos a Europa, Asia, África y Sudamérica.
              </p>
              <Link to="/contact" className="inline-flex items-center gap-2 text-purple-600 font-semibold hover:text-purple-800 transition">
                Más información <span>→</span>
              </Link>
            </motion.div>

            {/* Tarjeta Direct */}
            <motion.div
              variants={fadeInUp}
              whileHover={{ y: -10, scale: 1.02 }}
              className="bg-white p-8 rounded-2xl shadow-xl text-center group"
            >
              <div className="text-6xl mb-4">📦</div>
              <h3 className="text-2xl font-bold text-purple-700 mb-3 group-hover:text-purple-900 transition">Direct</h3>
              <p className="text-gray-600 mb-6">
                Venta directa desde nuestra planta en Perú. Envíos asegurados a tu negocio.
              </p>
              <Link to="/contact" className="inline-flex items-center gap-2 text-purple-600 font-semibold hover:text-purple-800 transition">
                Más información <span>→</span>
              </Link>
            </motion.div>

            {/* Tarjeta Perú */}
            <motion.div
              variants={fadeInUp}
              whileHover={{ y: -10, scale: 1.02 }}
              className="bg-white p-8 rounded-2xl shadow-xl text-center group"
            >
              <div className="text-6xl mb-4">🇵🇪</div>
              <h3 className="text-2xl font-bold text-purple-700 mb-3 group-hover:text-purple-900 transition">Perú</h3>
              <p className="text-gray-600 mb-6">
                Nuestros arándanos nacen en los valles peruanos, con la mejor calidad del mundo.
              </p>
              <Link to="/contact" className="inline-flex items-center gap-2 text-purple-600 font-semibold hover:text-purple-800 transition">
                Más información <span>→</span>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Estadísticas con contadores animados */}
      <section className="py-16 bg-gradient-to-r from-purple-700 to-purple-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
            <defs>
              <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
                <path d="M 10 0 L 0 0 0 10" fill="none" stroke="white" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
        </div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="text-6xl font-bold mb-2">
                <Counter from={0} to={5000} duration={3} />+
              </div>
              <div className="text-xl uppercase tracking-wider">Clientes satisfechos</div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="text-6xl font-bold mb-2">
                <Counter from={0} to={100} duration={3} />%
              </div>
              <div className="text-xl uppercase tracking-wider">Natural y orgánico</div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <div className="text-6xl font-bold mb-2">
                <Counter from={0} to={15} duration={3} />
              </div>
              <div className="text-xl uppercase tracking-wider">Países con presencia</div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Sobre nosotros */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="md:w-1/2"
            >
              <h2 className="text-4xl md:text-5xl font-bold text-purple-800 mb-6">Sobre nosotros</h2>
              <p className="text-xl font-semibold text-gray-800 mb-4">
                Empresa peruana con proyección global.
              </p>
              <p className="text-gray-600 leading-relaxed mb-6">
                Durante más de 10 años, nuestro principal objetivo ha sido crear experiencias de bienestar
                en las mesas de todo el mundo. En BERRYALLIN combinamos tradición agrícola peruana con
                innovación para llevar lo mejor de nuestros arándanos a cada rincón del planeta.
              </p>
              <Link
                to="/about"
                className="inline-block bg-purple-600 text-white px-6 py-3 rounded-lg hover:bg-purple-700 transition transform hover:scale-105"
              >
                Más información
              </Link>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="md:w-1/2"
            >
              <img
                src="https://www.farmex.com.pe/blog/wp-content/uploads/2024/05/Arandanos-6-OPT.jpg"
                alt="Campos de arándanos"
                className="rounded-2xl shadow-2xl w-full h-auto object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Impacto social */}
      <section className="py-20 bg-purple-50">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row-reverse items-center gap-12">
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="md:w-1/2"
            >
              <h2 className="text-4xl md:text-5xl font-bold text-purple-800 mb-6">Impacto social</h2>
              <p className="text-xl font-semibold text-gray-800 mb-4">
                Comprometidos con el desarrollo sostenible.
              </p>
              <p className="text-gray-600 leading-relaxed mb-6">
                Apoyamos a más de 200 familias agricultoras en la sierra peruana, promovemos la educación
                y reforestamos áreas degradadas. Cada compra contribuye a un futuro mejor.
              </p>
              <Link
                to="/impact"
                className="inline-block bg-purple-600 text-white px-6 py-3 rounded-lg hover:bg-purple-700 transition transform hover:scale-105"
              >
                Más información
              </Link>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="md:w-1/2"
            >
              <img
                src="https://images.unsplash.com/photo-1531206715517-5c0ba140b2b8?w=800"
                alt="Comunidad agrícola"
                className="rounded-2xl shadow-2xl w-full h-auto object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Testimonios con diseño de tarjetas */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.h2
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="text-4xl md:text-5xl font-bold text-center mb-16 text-purple-800"
          >
            Lo que dicen nuestros clientes
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((t, idx) => (
              <motion.div
                key={idx}
                variants={scaleIn}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{ delay: idx * 0.2 }}
                whileHover={{ scale: 1.03, y: -5 }}
                className="bg-white p-6 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300"
              >
                <div className="flex items-center gap-4 mb-4">
                  <img
                    src={t.image}
                    alt={t.name}
                    className="w-14 h-14 rounded-full object-cover border-2 border-purple-200"
                  />
                  <div>
                    <p className="font-semibold text-purple-800">{t.name}</p>
                    <div className="flex text-yellow-400">
                      {[...Array(t.rating)].map((_, i) => (
                        <svg key={i} className="h-5 w-5 fill-current" viewBox="0 0 20 20">★</svg>
                      ))}
                    </div>
                  </div>
                </div>
                <p className="text-gray-700 italic">"{t.text}"</p>
                <div className="mt-4 text-purple-300 text-right">❞</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Llamada final con efecto parallax */}
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1516594798947-e65505dbb29d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80"
            alt="Arándanos frescos"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-purple-900/80 mix-blend-multiply"></div>
        </div>
        <div className="container mx-auto text-center px-4 relative z-10">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-5xl font-bold mb-6 text-white"
          >
            ¿Listo para transformar tu bienestar?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl mb-10 text-gray-200"
          >
            Descubre el poder de los arándanos peruanos en tu día a día.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <Link
              to="/products"
              className="bg-yellow-400 text-gray-900 px-12 py-5 rounded-full font-semibold text-xl hover:bg-yellow-300 transition transform hover:scale-105 inline-block shadow-2xl hover:shadow-yellow-500/50"
            >
              Comienza ahora
            </Link>
          </motion.div>
        </div>
      </section>
    </MainLayout>
  );
}

export default WelcomePage;