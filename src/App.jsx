import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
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
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import OrderSuccess from './pages/OrderSuccess';
import MyOrders from './pages/MyOrders';
import Compare from './pages/Compare';
import ProductFinder from './pages/ProductFinder';
import CulturalStories from './pages/CulturalStories';
import CulturalStoryDetail from './pages/CulturalStoryDetail';
import Collections from './pages/Collections';
import CollectionDetail from './pages/CollectionDetail';
import Following from './pages/Following';
import CreativeRoute from './pages/CreativeRoute';
import Account from './pages/Account';
import LocalExplorer from './pages/LocalExplorer';

import AdminLogin from './pages/admin/AdminLogin';
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminOrders from './pages/admin/AdminOrders';
import AdminInsights from './pages/admin/AdminInsights';
import AdminStories from './pages/admin/AdminStories';
import AdminCollections from './pages/admin/AdminCollections';
import AdminReviews from './pages/admin/AdminReviews';
import AdminProducts from './pages/admin/AdminProducts';
import AdminCreators from './pages/admin/AdminCreators';
import AdminCategories from './pages/admin/AdminCategories';
import AdminArticles from './pages/admin/AdminArticles';

function PublicLayout({ children }) {
  return (
    <div className="flex min-h-screen flex-col bg-[#F7F4EC] text-[#242722]">
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <HashRouter>
        <ScrollToTop />
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<PublicLayout><Home /></PublicLayout>} />
          <Route path="/explore" element={<PublicLayout><Explore /></PublicLayout>} />
          <Route path="/product/:id" element={<PublicLayout><ProductDetail /></PublicLayout>} />
          <Route path="/creators" element={<PublicLayout><Creators /></PublicLayout>} />
          <Route path="/creator/:id" element={<PublicLayout><CreatorDetail /></PublicLayout>} />
          <Route path="/map" element={<PublicLayout><MapPage /></PublicLayout>} />
          <Route path="/recommendations" element={<PublicLayout><Recommendations /></PublicLayout>} />
          <Route path="/about" element={<PublicLayout><About /></PublicLayout>} />
          <Route path="/cart" element={<PublicLayout><Cart /></PublicLayout>} />
          <Route path="/checkout" element={<PublicLayout><Checkout /></PublicLayout>} />
          <Route path="/order-success/:orderId" element={<PublicLayout><OrderSuccess /></PublicLayout>} />
          <Route path="/my-orders" element={<PublicLayout><MyOrders /></PublicLayout>} />
          <Route path="/compare" element={<PublicLayout><Compare /></PublicLayout>} />
          <Route path="/product-finder" element={<PublicLayout><ProductFinder /></PublicLayout>} />
          <Route path="/cultural-stories" element={<PublicLayout><CulturalStories /></PublicLayout>} />
          <Route path="/cultural-stories/:id" element={<PublicLayout><CulturalStoryDetail /></PublicLayout>} />
          <Route path="/collections" element={<PublicLayout><Collections /></PublicLayout>} />
          <Route path="/collections/:slug" element={<PublicLayout><CollectionDetail /></PublicLayout>} />
          <Route path="/following" element={<PublicLayout><Following /></PublicLayout>} />
          <Route path="/creative-route" element={<PublicLayout><CreativeRoute /></PublicLayout>} />
          <Route path="/account" element={<PublicLayout><Account /></PublicLayout>} />
          <Route path="/local-explorer" element={<PublicLayout><LocalExplorer /></PublicLayout>} />

          {/* Admin Routes */}
          <Route path="/admin" element={<Navigate to="/admin/dashboard" replace />} />
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
          <Route path="/admin/insights" element={<AdminInsights />} />
          <Route path="/admin/orders" element={<AdminOrders />} />
          <Route path="/admin/stories" element={<AdminStories />} />
          <Route path="/admin/collections" element={<AdminCollections />} />
          <Route path="/admin/reviews" element={<AdminReviews />} />
          <Route path="/admin/products" element={<AdminProducts />} />
          <Route path="/admin/creators" element={<AdminCreators />} />
          <Route path="/admin/categories" element={<AdminCategories />} />
          <Route path="/admin/articles" element={<AdminArticles />} />

          <Route path="*" element={<PublicLayout><Home /></PublicLayout>} />
        </Routes>
        <Toast />
      </HashRouter>
    </AppProvider>
  );
}
