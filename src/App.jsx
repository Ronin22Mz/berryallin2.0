import { Routes, Route } from 'react-router-dom';
import WelcomePage from './pages/WelcomePage';
import ProductsPage from './pages/ProductsPage';
import ServicesPage from './pages/ServicesPage';
import VitalInfoPage from './pages/VitalInfoPage';
import ContactPage from './pages/ContactPage';
import VanguardPage from './pages/VanguardPage'; // Si quieres incluir la página de Vanguard

function App() {
  return (
    <Routes>
      <Route path="/" element={<WelcomePage />} />
      <Route path="/products" element={<ProductsPage />} />
      <Route path="/services" element={<ServicesPage />} />
      <Route path="/vital-info" element={<VitalInfoPage />} />
      <Route path="/contact" element={<ContactPage />} />
      <Route path="/vanguard" element={<VanguardPage />} /> {/* Opcional */}
    </Routes>
  );
}

export default App;