/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { CartProvider } from './contexts/CartContext';
import Header from './components/Header';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';

// Pages
import Home from './pages/Home';
import SavingCalculator from './pages/SavingCalculator';
import ContactUs from './pages/ContactUs';
import AboutUs from './pages/AboutUs';
import ServicesPage from './pages/ServicesPage';
import ProjectsPage from './pages/ProjectsPage';
import GalleryPage from './pages/GalleryPage';
import BlogsPage from './pages/BlogsPage';
import SolarProductPage from './pages/SolarProductPage';
import CartPage from './pages/CartPage';
import ProductsPage from './pages/ProductsPage';

export default function App() {
  return (
    <CartProvider>
      <Router>
        <div className="min-h-screen flex flex-col relative">
          <Header />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<AboutUs />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/projects" element={<ProjectsPage />} />
            <Route path="/gallery" element={<GalleryPage />} />
            <Route path="/blogs" element={<BlogsPage />} />
            <Route path="/contact" element={<ContactUs />} />
            <Route path="/saving-calculator" element={<SavingCalculator />} />
            <Route path="/cart" element={<CartPage />} />          <Route path="/products" element={<ProductsPage />} />          </Routes>
          <Footer />
          <WhatsAppButton />
        </div>
      </Router>
    </CartProvider>
  );
}
