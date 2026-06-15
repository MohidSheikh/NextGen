import React, { useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import Home from "./pages/Home.jsx";
import ProductsServices from "./pages/ProductsServices.jsx";
import Modernization from "./pages/Modernization.jsx";
import ServiceMaintenance from "./pages/ServiceMaintenance.jsx";
import Projects from "./pages/Projects.jsx";
import OurCompany from "./pages/OurCompany.jsx";
import Contact from "./pages/Contact.jsx";

// Scroll Restoration helper when routes update
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      {/* Scroll restoration helper */}
      <ScrollToTop />
      
      {/* Two level corporate header */}
      <Header />

      {/* Pages switcher */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products-services" element={<ProductsServices />} />
        <Route path="/modernization" element={<Modernization />} />
        <Route path="/service-maintenance" element={<ServiceMaintenance />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/our-company" element={<OurCompany />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>

      {/* Corporate slate footer */}
      <Footer />
    </BrowserRouter>
  );
}
