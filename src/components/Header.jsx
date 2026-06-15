import React, { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { Search, Menu, X, ChevronDown, Phone, ArrowRight, UserCheck, ShieldAlert, Globe, ExternalLink } from "lucide-react";

export default function Header() {
  const [activeMenu, setActiveMenu] = useState(null); // 'products' | 'modernization' | 'service' | null
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isQuoteOpen, setIsQuoteOpen] = useState(false);
  
  const navigate = useNavigate();

  // Mega menu items
  const menuItems = {
    products: [
      { name: "Low-Rise Elevators", desc: "Energy-efficient ideal solutions for residential and small commercial buildings.", path: "/products-services" },
      { name: "Mid-Rise Elevators", desc: "Adaptable high-performance elevators for office premises and residential towers.", path: "/products-services" },
      { name: "High-Rise Elevators", desc: "Ultimate high-speed vertical units built with advanced cabin stabilization.", path: "/products-services" },
      { name: "Escalators & Moving Walks", desc: "Robust and safe continuous passenger flow designs for public hubs.", path: "/products-services" },
      { name: "Passenger Elevators", desc: "Premium interior cabins centered around passenger space and smooth travel.", path: "/products-services" },
      { name: "Hospital Elevators", desc: "Spacious, silent, and reliable stretchers with precise leveling accuracy.", path: "/products-services" },
      { name: "Home Elevators", desc: "Bespoke domestic vertical luxury for private estates and luxury villas.", path: "/products-services" },
    ],
    service: [
      { name: "Signature Maintenance", desc: "Tailored continuous upkeep checking routines preventing breakdowns.", path: "/service-maintenance" },
      { name: "24/7 Emergency Support", desc: "Fast-acting professional response squads on standby day and night.", path: "/service-maintenance" },
      { name: "Smart Monitoring", desc: "IoT connectivity notifying engineers preemptively before mechanical faults.", path: "/service-maintenance" },
      { name: "AMC Contracts", desc: "Compliant comprehensive coverage built for corporate budget security.", path: "/service-maintenance" },
    ],
    modernization: [
      { name: "Elevator Modernization", desc: "Complete eco-updates for outdated mechanical components.", path: "/modernization" },
      { name: "Passenger Experience", desc: "Sleek touch panels, elegant air quality modules, and silent drives.", path: "/modernization" },
      { name: "Improved Aesthetics", desc: "High-end marble floors, brushed gold cladding, and mirror systems.", path: "/modernization" },
    ]
  };

  const handleQuoteSubmit = (e) => {
    e.preventDefault();
    setIsQuoteOpen(false);
    alert("Thank you. Your request for a quote has been received. A NexGen representative will contact you shortly.");
  };

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-40 bg-white">
        {/* TOP LEVEL BAR */}
        <div className="bg-neutral-950 text-neutral-300 text-[10px] font-sans tracking-widest py-2.5 px-6 flex justify-between items-center border-b border-neutral-900">
          <div className="flex items-center space-x-4">
            <span className="flex items-center text-white font-bold gap-1.5 font-mono">
              <Phone size={11} className="text-otis-red" />
              NEXGENLINE 800-NEXGEN
            </span>
            <span className="hidden sm:inline-block text-neutral-800">|</span>
            <span className="hidden sm:inline-block text-neutral-400 uppercase">Global Executive Presence</span>
          </div>
          
          <div className="flex items-center space-x-5 font-bold uppercase tracking-wider">
          </div>
        </div>

        {/* MAIN NAVIGATION BAR */}
        <div className="border-b border-neutral-150 relative bg-white">
          <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 h-18 md:h-20 flex items-center justify-between">
            {/* LOGO */}
            <Link to="/" className="flex items-center space-x-3 group cursor-pointer">
              <div className="w-8 h-8 md:w-9 md:h-9 bg-corporate-navy flex items-center justify-center relative rounded-sm transition-colors duration-200 group-hover:bg-neutral-900 select-none">
                {/* Premium Geometric Vertical Shaft with upward movement indicator */}
                <div className="flex space-x-0.5 items-end h-5 w-5 justify-center">
                  <div className="w-1 h-3 bg-white/40 group-hover:bg-white/60 transition-colors" />
                  <div className="w-1.5 h-5 bg-otis-red relative flex items-center justify-center">
                    <div className="w-0.5 h-1.5 bg-white rounded-full animate-bounce" />
                  </div>
                  <div className="w-1 h-4 bg-white/60 group-hover:bg-white/80 transition-colors" />
                </div>
                {/* Decorative architectural borders */}
                <span className="absolute top-1 left-1 w-1.5 h-1.5 border-t border-l border-white/30" />
                <span className="absolute bottom-1 right-1 w-1.5 h-1.5 border-b border-r border-white/30" />
              </div>
              <div className="flex flex-col">
                <div className="font-display font-medium text-xl md:text-2xl text-corporate-navy tracking-tighter leading-none uppercase">
                  NEXGEN<span className="font-black text-otis-red">ELEVATORS</span>
                </div>
                <span className="text-[8px] text-neutral-400 tracking-widest font-mono mt-0.5 uppercase font-semibold">
                  Global Vertical Solutions
                </span>
              </div>
            </Link>

            {/* DESKTOP NAV LIST */}
            <nav className="hidden lg:flex items-center space-x-1 xl:space-x-2 h-full">
              {/* Products & Services Trigger */}
              <div 
                className="relative h-full flex items-center"
                onMouseEnter={() => setActiveMenu("products")}
                onMouseLeave={() => setActiveMenu(null)}
              >
                <button className={`h-full px-3 text-[11px] xl:text-[12px] font-bold text-corporate-navy tracking-wider uppercase hover:text-otis-red transition-colors flex items-center gap-1.5 cursor-pointer ${activeMenu === "products" ? "text-otis-red" : ""}`}>
                  Products & Services
                  <ChevronDown size={14} className={`transform transition-transform ${activeMenu === "products" ? "rotate-180 text-otis-red" : "text-neutral-400"}`} />
                </button>
                <span className={`absolute bottom-0 left-3 right-3 h-0.5 bg-otis-red transform origin-left transition-transform duration-200 ${activeMenu === "products" ? "scale-x-100" : "scale-x-0"}`} />
              </div>

              {/* Modernization Trigger */}
              <div 
                className="relative h-full flex items-center"
                onMouseEnter={() => setActiveMenu("modernization")}
                onMouseLeave={() => setActiveMenu(null)}
              >
                <button className={`h-full px-3 text-[11px] xl:text-[12px] font-bold text-corporate-navy tracking-wider uppercase hover:text-otis-red transition-colors flex items-center gap-1.5 cursor-pointer ${activeMenu === "modernization" ? "text-otis-red" : ""}`}>
                  Modernization
                  <ChevronDown size={14} className={`transform transition-transform ${activeMenu === "modernization" ? "rotate-180 text-otis-red" : "text-neutral-400"}`} />
                </button>
                <span className={`absolute bottom-0 left-3 right-3 h-0.5 bg-otis-red transform origin-left transition-transform duration-200 ${activeMenu === "modernization" ? "scale-x-100" : "scale-x-0"}`} />
              </div>

              {/* Service Trigger */}
              <div 
                className="relative h-full flex items-center"
                onMouseEnter={() => setActiveMenu("service")}
                onMouseLeave={() => setActiveMenu(null)}
              >
                <button className={`h-full px-3 text-[11px] xl:text-[12px] font-bold text-corporate-navy tracking-wider uppercase hover:text-otis-red transition-colors flex items-center gap-1.5 cursor-pointer ${activeMenu === "service" ? "text-otis-red" : ""}`}>
                  Service & Maintenance
                  <ChevronDown size={14} className={`transform transition-transform ${activeMenu === "service" ? "rotate-180 text-otis-red" : "text-neutral-400"}`} />
                </button>
                <span className={`absolute bottom-0 left-3 right-3 h-0.5 bg-otis-red transform origin-left transition-transform duration-200 ${activeMenu === "service" ? "scale-x-100" : "scale-x-0"}`} />
              </div>

              {/* Projects */}
              <NavLink 
                to="/projects"
                className={({ isActive }) => `px-3 py-1.5 text-[11px] xl:text-[12px] font-bold tracking-wider uppercase hover:text-otis-red transition-colors rounded ${isActive ? "text-otis-red" : "text-corporate-navy"}`}
              >
                Projects
              </NavLink>

              {/* Our Company */}
              <NavLink 
                to="/our-company"
                className={({ isActive }) => `px-3 py-1.5 text-[11px] xl:text-[12px] font-bold tracking-wider uppercase hover:text-otis-red transition-colors rounded ${isActive ? "text-otis-red" : "text-corporate-navy"}`}
              >
                Our Company
              </NavLink>

              {/* Contact Us */}
              <NavLink 
                to="/contact"
                className={({ isActive }) => `px-3 py-1.5 text-[11px] xl:text-[12px] font-bold tracking-wider uppercase hover:text-otis-red transition-colors rounded ${isActive ? "text-otis-red" : "text-corporate-navy"}`}
              >
                Contact
              </NavLink>
            </nav>

            {/* BUTTON REQUEST CTA */}
            <div className="hidden lg:flex items-center space-x-3">
              <button 
                onClick={() => setIsQuoteOpen(true)}
                className="bg-otis-red hover:bg-[#c2142f] text-white text-xs font-bold tracking-widest uppercase px-5 py-3 transition-all duration-150 flex items-center gap-2 cursor-pointer active:scale-95 border-0"
              >
                Request Quote
                <ArrowRight size={13} />
              </button>
            </div>

            {/* MOBILE INTERACTIVE BUTTON */}
            <button 
              onClick={() => setIsMobileMenuOpen(true)}
              className="lg:hidden p-2 text-corporate-navy hover:text-otis-red transition-colors cursor-pointer"
            >
              <Menu size={24} />
            </button>
          </div>
        </div>

        {/* MEGA MENU DROP DOWNS WITH ANIMATIONS */}
        <AnimatePresence>
          {activeMenu && (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.22, ease: "easeOut" }}
              className="absolute left-0 right-0 w-full z-30 bg-white text-neutral-900 shadow-xl border-b border-neutral-200 hidden lg:block"
              onMouseEnter={() => setActiveMenu(activeMenu)}
              onMouseLeave={() => setActiveMenu(null)}
            >
              <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-12 gap-8">
                {/* Left side brand intro */}
                <div className="col-span-3 border-r border-neutral-100 pr-6 flex flex-col justify-between">
                  <div>
                    <h4 className="font-display font-medium text-xs text-otis-red uppercase tracking-widest mb-3">
                      NexGen Solutions
                    </h4>
                    <p className="text-corporate-navy text-xs uppercase font-bold leading-normal font-display">
                      {activeMenu === "products" && "Leading vertical lift networks for structural limits."}
                      {activeMenu === "service" && "Smart monitoring routines keeping your systems upright."}
                      {activeMenu === "modernization" && "Renew your buildings mechanical soul with high tech cabin design."}
                    </p>
                    <p className="text-neutral-500 text-[11px] leading-relaxed mt-2 font-sans">
                      Our products comply with strict EN-81 elevator guidelines, prioritizing structural integrity and safe, efficient passenger delivery.
                    </p>
                  </div>
                  <Link 
                    to={activeMenu === "products" ? "/products-services" : activeMenu === "service" ? "/service-maintenance" : "/modernization"}
                    onClick={() => setActiveMenu(null)}
                    className="text-corporate-navy hover:text-otis-red font-bold text-xs tracking-wider uppercase flex items-center gap-1.5 transition-all duration-150 mt-6 group/nav"
                  >
                    View All Details
                    <ArrowRight size={13} className="transform transition-transform group-hover/nav:translate-x-1 text-otis-red" />
                  </Link>
                </div>

                {/* Right side items grid */}
                <div className="col-span-9 grid grid-cols-3 gap-6">
                  {menuItems[activeMenu]?.map((item, id) => (
                    <Link
                      key={id}
                      to={item.path}
                      onClick={() => setActiveMenu(null)}
                      className="group p-3 hover:bg-neutral-50 rounded transition-all duration-150 flex flex-col justify-between border border-transparent hover:border-neutral-100"
                    >
                      <div>
                        <div className="text-sm font-bold tracking-wide text-corporate-navy group-hover:text-otis-red transition-colors mb-1 uppercase font-display">
                          {item.name}
                        </div>
                        <div className="text-[11px] text-neutral-505 leading-normal line-clamp-2">
                          {item.desc}
                        </div>
                      </div>
                      <span className="text-[10px] text-otis-red font-bold tracking-wider uppercase mt-2.5 opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1">
                        Explore component <ArrowRight size={10} />
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
              <div className="bg-neutral-50 text-center py-2 text-[10px] text-neutral-500 border-t border-neutral-100 uppercase tracking-widest font-mono">
                COMPLIANT WITH EN81 // CE MARK CERTIFICATIONS // CIVIL DEFENSE APPROVED
              </div>
            </motion.div>
          )}
        </AnimatePresence>


        {/* SEARCH OVERLAY BAR */}
        <AnimatePresence>
          {isSearchOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="absolute left-0 right-0 w-full bg-neutral-900 text-white z-20 border-b border-otis-red overflow-hidden shadow-lg"
            >
              <div className="max-w-4xl mx-auto px-4 py-5 flex items-center space-x-3">
                <Search size={18} className="text-neutral-400 shrink-0" />
                <input 
                  type="text" 
                  placeholder="Type structural elevator lines, modernisation codes or service packages..." 
                  className="w-full bg-transparent border-none text-white text-sm focus:outline-none placeholder-neutral-500"
                  autoFocus
                />
                <button 
                  onClick={() => setIsSearchOpen(false)}
                  className="text-neutral-400 hover:text-white p-1 text-xs cursor-pointer focus:outline-none font-semibold uppercase tracking-widest"
                >
                  Close
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* MOBILE NAV SLIDEOUT MENU */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <div className="fixed inset-0 z-50 overflow-hidden lg:hidden flex">
            {/* Background Backdrop blur */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />

            {/* Cabinet Slide from Right */}
            <motion.div 
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="absolute right-0 top-0 bottom-0 w-full max-w-sm bg-neutral-950 text-white flex flex-col justify-between p-6 shadow-2xl overflow-y-auto"
            >
              <div>
                <div className="flex items-center justify-between pb-6 border-b border-neutral-800">
                  <div className="flex flex-col">
                    <span className="font-display font-medium text-white text-lg tracking-tight uppercase">
                      NEXGEN<span className="text-otis-red font-black">ELEVATORS</span>
                    </span>
                    <span className="text-[8px] font-mono tracking-widest text-neutral-500">GLOBAL VERTICAL SOLUTIONS</span>
                  </div>
                  <button 
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="p-1 text-neutral-400 hover:text-white cursor-pointer"
                  >
                    <X size={24} />
                  </button>
                </div>

                {/* Navigation paths */}
                <nav className="flex flex-col space-y-4 py-8 font-display text-sm tracking-widest uppercase">
                  <Link 
                    to="/" 
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="hover:text-otis-red font-semibold py-1.5 transition-colors border-b border-neutral-900"
                  >
                    Home Base
                  </Link>
                  <Link 
                    to="/products-services" 
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="hover:text-otis-red font-semibold py-1.5 transition-colors border-b border-neutral-900"
                  >
                    Products & Services
                  </Link>
                  <Link 
                    to="/modernization" 
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="hover:text-otis-red font-semibold py-1.5 transition-colors border-b border-neutral-900"
                  >
                    Modernization Solutions
                  </Link>
                  <Link 
                    to="/service-maintenance" 
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="hover:text-otis-red font-semibold py-1.5 transition-colors border-b border-neutral-900"
                  >
                    Service & Maintenance
                  </Link>
                  <Link 
                    to="/projects" 
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="hover:text-otis-red font-semibold py-1.5 transition-colors border-b border-neutral-900"
                  >
                    Corporate Projects
                  </Link>
                  <Link 
                    to="/our-company" 
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="hover:text-otis-red font-semibold py-1.5 transition-colors border-b border-neutral-900"
                  >
                    Our Corporation
                  </Link>
                  <Link 
                    to="/contact" 
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="hover:text-otis-red font-semibold py-1.5 transition-colors border-b border-neutral-900 text-otis-red"
                  >
                    Contact Office
                  </Link>
                </nav>
              </div>

              {/* Mobile bottom footer details */}
              <div className="space-y-4 border-t border-neutral-800 pt-6">
                <div className="flex items-center space-x-2 text-otis-red font-mono text-xs">
                  <Phone size={14} />
                  <span>800-NEXGEN</span>
                </div>
                <button 
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    setIsQuoteOpen(true);
                  }}
                  className="w-full bg-otis-red hover:bg-[#c2142f] text-white font-bold text-xs uppercase tracking-wider py-3 rounded text-center transition-colors cursor-pointer border-0"
                >
                  Request Corporate Quote
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* REQUEST QUOTE DIALOG MODAL */}
      <AnimatePresence>
        {isQuoteOpen && (
          <div className="fixed inset-0 z-55 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsQuoteOpen(false)}
              className="absolute inset-0 bg-black/85 backdrop-blur-md"
            />
            
            {/* Dialog cabinet */}
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-neutral-900 text-white border border-neutral-800 rounded-sm max-w-lg w-full overflow-hidden shadow-2xl relative z-10"
            >
              <div className="bg-gradient-to-r from-neutral-950 to-neutral-900 p-6 border-b border-neutral-800 flex justify-between items-center">
                <div className="flex items-center space-x-2">
                  <span className="w-2.5 h-2.5 bg-otis-red rounded-full" />
                  <h3 className="font-display font-bold text-xs uppercase tracking-widest text-otis-red">
                    REQUEST CORPORATE PROPOSAL
                  </h3>
                </div>
                <button 
                  onClick={() => setIsQuoteOpen(false)}
                  className="text-neutral-400 hover:text-white p-1 cursor-pointer transition-colors"
                >
                  <X size={18} />
                </button>
              </div>

              <form onSubmit={handleQuoteSubmit} className="p-6 space-y-4">
                <p className="text-xs text-neutral-450 uppercase tracking-wide leading-relaxed font-bold text-neutral-400">
                  Provide your building project guidelines. NexGen engineers will run technical analyses and draft standard proposal contracts.
                </p>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] uppercase text-neutral-400 font-bold tracking-wider mb-1">Company / Developer</label>
                    <input 
                      type="text" 
                      required
                      placeholder="e.g. Emaar Properties" 
                      className="w-full bg-neutral-950 border border-neutral-800 px-3 py-2 text-xs focus:border-otis-red focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase text-neutral-400 font-bold tracking-wider mb-1">Full Representative Name</label>
                    <input 
                      type="text" 
                      required
                      className="w-full bg-neutral-950 border border-corporate-navy px-3 py-2 text-xs focus:border-otis-red focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] uppercase text-neutral-400 font-bold tracking-wider mb-1">Email Address</label>
                    <input 
                      type="email" 
                      required
                      className="w-full bg-neutral-950 border border-corporate-navy px-3 py-2 text-xs focus:border-otis-red focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase text-neutral-400 font-bold tracking-wider mb-1">Contact Number</label>
                    <input 
                      type="tel" 
                      required
                      placeholder="+971 50..." 
                      className="w-full bg-neutral-950 border border-corporate-navy px-3 py-2 text-xs focus:border-otis-red focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] uppercase text-neutral-400 font-bold tracking-wider mb-1">Primary Mobility Need</label>
                  <select className="w-full bg-neutral-950 border border-corporate-navy px-3 py-2 text-xs focus:border-otis-red focus:outline-none text-neutral-300">
                    <option>High-Rise Passenger Elevators</option>
                    <option>Low/Mid-Rise Elevators</option>
                    <option>Commercial Escalators & Walks</option>
                    <option>Complete Mechanical Modernization</option>
                    <option>Signature Service Maintenance Contract</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] uppercase text-neutral-400 font-bold tracking-wider mb-1">Project Abstract & Requirements</label>
                  <textarea 
                    rows={3}
                    placeholder="Describe building heights, estimated traffic volume, architectural sketches..." 
                    className="w-full bg-neutral-950 border border-corporate-navy px-3 py-2 text-xs focus:border-otis-red focus:outline-none text-white resize-none"
                  ></textarea>
                </div>

                <button 
                  type="submit"
                  className="w-full bg-otis-red hover:bg-[#c2142f] text-white font-bold text-xs uppercase tracking-wider py-3 rounded-none mt-4 cursor-pointer transition-colors shadow-lg border-0"
                >
                  Transmit RFP Proposal Document
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* spacer to prevent layout overlap */}
      <div className="h-[106px] md:h-[114px]" />
    </>
  );
}
