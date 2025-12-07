import React from 'react';
import { useLocation, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import MinimalHeader from './components/MinimalHeader';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import ProductDetailPage from './pages/catalog/ProductDetailPage';
import LoginPage from './pages/user/LoginPage';
import RegisterPage from './pages/user/RegisterPage';
import CartPage from './pages/shopping/CartPage';
import ProfilePage from './pages/user/ProfilePage';
import CheckoutFlowPage from './pages/shopping/CheckoutFlowPage';
import ProductListPage from './pages/catalog/ProductListPage';
import OrderConfirmationPage from './pages/shopping/OrderConfirmationPage';
import CampaignPage from './pages/marketing/CampaignPage';
import WishlistPage from './pages/shopping/WishlistPage';
import AboutPage from './pages/info/AboutPage';
import ContactPage from './pages/info/ContactPage';
import FaqPage from './pages/info/FaqPage';
import LegalPage from './pages/info/LegalPage';

const AppLayout: React.FC = () => {
    const location = useLocation();
    const staticPagePaths = ['/about', '/contact', '/faq', '/legal'];
    const isStaticPage = staticPagePaths.some(path => location.pathname.startsWith(path));
    
    return (
        <div className="flex flex-col min-h-screen">
          {isStaticPage ? <MinimalHeader /> : <Header />}
          <main className="flex-grow container mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div key={location.pathname} className="page-fade-in">
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/products/:id" element={<ProductDetailPage />} />
                <Route path="/category/:categoryName" element={<ProductListPage />} />
                <Route path="/campaign/:slug" element={<CampaignPage />} />
                <Route path="/login" element={<LoginPage />} />
                <Route path="/register" element={<RegisterPage />} />
                <Route path="/cart" element={<CartPage />} />
                <Route path="/profile" element={<ProfilePage />} />
                <Route path="/wishlist" element={<WishlistPage />} />
                <Route path="/checkout" element={<CheckoutFlowPage />} />
                <Route path="/order-confirmation" element={<OrderConfirmationPage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="/faq" element={<FaqPage />} />
                <Route path="/legal/:topic" element={<LegalPage />} />
              </Routes>
            </div>
          </main>
          <Footer />
        </div>
    );
};

export default AppLayout;