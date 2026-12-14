import { Navigate, Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout/Layout';
import { Home } from './pages/Home/Home';
import { Products } from './pages/Products/Products';
import { Solutions } from './pages/Solutions/Solutions';
import { About } from './pages/About/About';
import { Contact } from './pages/Contact/Contact';
import { MulyankanAI } from './pages/MulyankanAI/MulyankanAI';
import { Mira } from './pages/Mira/Mira';
import { Technology } from './pages/Technology/Technology';
import { Projects } from './pages/Projects/Projects';
import { LegalPage } from './pages/Legal/LegalPage';

export function AppRoutes() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/solutions" element={<Solutions />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/mulyankan-ai" element={<MulyankanAI />} />
        <Route path="/mira" element={<Mira />} />
        <Route path="/technology" element={<Technology />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/legal/privacy" element={<LegalPage slug="privacy" />} />
        <Route path="/legal/terms" element={<LegalPage slug="terms" />} />
        <Route path="/legal/cookies" element={<LegalPage slug="cookies" />} />
        <Route path="/legal/compliance" element={<LegalPage slug="compliance" />} />

        {/* Friendly fallback redirects if any legacy .html paths hit client router */}
        <Route path="/index.html" element={<Navigate to="/" replace />} />
        <Route path="/products.html" element={<Navigate to="/products" replace />} />
        <Route path="/solutions.html" element={<Navigate to="/solutions" replace />} />
        <Route path="/about.html" element={<Navigate to="/about" replace />} />
        <Route path="/contact.html" element={<Navigate to="/contact" replace />} />
        <Route path="/mulyankan-ai.html" element={<Navigate to="/mulyankan-ai" replace />} />
        <Route path="/mira.html" element={<Navigate to="/mira" replace />} />
        <Route path="/technology.html" element={<Navigate to="/technology" replace />} />
        <Route path="/projects.html" element={<Navigate to="/projects" replace />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Layout>
  );
}
