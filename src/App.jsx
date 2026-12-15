import { HashRouter, Routes, Route } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Toast from './components/common/Toast';
import ScrollToTop from './components/common/ScrollToTop';

import Home from './pages/Home';
import Explore from './pages/Explore';
import ProductDetail from './pages/ProductDetail';
import Creators from './pages/Creators';
import CreatorDetail from './pages/CreatorDetail';
import MapPage from './pages/Map';
import Recommendations from './pages/Recommendations';
import About from './pages/About';

export default function App() {
  return (
    <AppProvider>
      <HashRouter>
        <ScrollToTop />
        <div className="flex min-h-screen flex-col bg-[#F7F4EC] text-[#242722]">
          <Navbar />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/explore" element={<Explore />} />
              <Route path="/product/:id" element={<ProductDetail />} />
              <Route path="/creators" element={<Creators />} />
              <Route path="/creator/:id" element={<CreatorDetail />} />
              <Route path="/map" element={<MapPage />} />
              <Route path="/recommendations" element={<Recommendations />} />
              <Route path="/about" element={<About />} />
              <Route path="*" element={<Home />} />
            </Routes>
          </main>
          <Footer />
          <Toast />
        </div>
      </HashRouter>
    </AppProvider>
  );
}
