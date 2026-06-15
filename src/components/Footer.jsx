import React from "react";
import { Link } from "react-router-dom";
import { Building2, Phone, Mail, Globe, ArrowUp } from "lucide-react";

export default function Footer() {
  const scrollUp = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-neutral-950 text-neutral-400 font-sans border-t border-neutral-900 pt-16 pb-8 text-xs relative">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        
        {/* Upper Column Grids */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-16 border-b border-neutral-900">
          
          {/* Column 1: Products */}
          <div>
            <h4 className="font-display font-bold text-white text-[13px] tracking-wider uppercase mb-5">
              Products & Services
            </h4>
            <ul className="space-y-3 font-medium uppercase text-[11px] tracking-wide">
              <li>
                <Link to="/products-services" className="hover:text-otis-red hover:underline transition-all">Low-Rise Elevators</Link>
              </li>
              <li>
                <Link to="/products-services" className="hover:text-otis-red hover:underline transition-all">Mid-Rise Elevators</Link>
              </li>
              <li>
                <Link to="/products-services" className="hover:text-otis-red hover:underline transition-all">High-Rise Elevators</Link>
              </li>
              <li>
                <Link to="/products-services" className="hover:text-otis-red hover:underline transition-all">Escalators & Passenger Walks</Link>
              </li>
              <li>
                <Link to="/products-services" className="hover:text-otis-red hover:underline transition-all">Passenger Elevators</Link>
              </li>
              <li>
                <Link to="/products-services" className="hover:text-otis-red hover:underline transition-all">Hospital Elevators</Link>
              </li>
            </ul>
          </div>

          {/* Column 2: Service & Modernization */}
          <div>
            <h4 className="font-display font-bold text-white text-[13px] tracking-wider uppercase mb-5">
              Service & Modernization
            </h4>
            <ul className="space-y-3 font-medium uppercase text-[11px] tracking-wide">
              <li>
                <Link to="/service-maintenance" className="hover:text-otis-red hover:underline transition-all">Signature Maintenance</Link>
              </li>
              <li>
                <Link to="/service-maintenance" className="hover:text-otis-red hover:underline transition-all">24/7 Dispatch Support</Link>
              </li>
              <li>
                <Link to="/service-maintenance" className="hover:text-otis-red hover:underline transition-all">Active IoT Monitoring</Link>
              </li>
              <li>
                <Link to="/service-maintenance" className="hover:text-otis-red hover:underline transition-all">AMC Corporate Contracts</Link>
              </li>
              <li>
                <Link to="/modernization" className="hover:text-otis-red hover:underline transition-all">Elevator Modernization</Link>
              </li>
              <li>
                <Link to="/modernization" className="hover:text-otis-red hover:underline transition-all">Aesthetics & Panels</Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Company */}
          <div>
            <h4 className="font-display font-bold text-white text-[13px] tracking-wider uppercase mb-5">
              Corporate Office
            </h4>
            <ul className="space-y-3 font-medium uppercase text-[11px] tracking-wide">
              <li>
                <Link to="/our-company" className="hover:text-otis-red hover:underline transition-all">About NexGen Corporation</Link>
              </li>
              <li>
                <Link to="/projects" className="hover:text-otis-red hover:underline transition-all">Engineering Portfolios</Link>
              </li>
              <li>
                <a href="#newsroom" className="hover:text-otis-red hover:underline transition-all">Careers & Employment</a>
              </li>
              <li>
                <a href="#newsroom" className="hover:text-otis-red hover:underline transition-all">Press Newsrooms</a>
              </li>
              <li>
                <a href="#standards" className="hover:text-otis-red hover:underline transition-all">Compliance Certificates</a>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact & Location */}
          <div className="space-y-4">
            <h4 className="font-display font-bold text-white text-[13px] tracking-wider uppercase mb-5">
              Contact NexGen
            </h4>
            
            <div className="flex items-start space-x-2.5 text-neutral-300">
              <Building2 size={16} className="text-otis-red shrink-0 mt-0.5" />
              <span>
                <strong>HQ Suite</strong>: NexGen Tower, Sheik Zayed Rd, Dubai, United Arab Emirates
              </span>
            </div>

            <div className="flex items-center space-x-2.5 text-neutral-300">
              <Phone size={14} className="text-otis-red" />
              <span><strong>Line</strong>: 800-NEXGEN (+971-800-639436)</span>
            </div>

            <div className="flex items-center space-x-2.5 text-neutral-300">
              <Mail size={14} className="text-otis-red" />
              <span><strong>Email</strong>: info@nexgenelevators.com</span>
            </div>

            <div className="flex items-center space-x-2.5 text-neutral-300">
              <Globe size={14} className="text-otis-red" />
              <span><strong>Branches</strong>: Dubai, Abu Dhabi, Doha</span>
            </div>
          </div>

        </div>

        {/* Bottom copyright line, logo, with back to top button */}
        <div className="pt-8 flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0 text-neutral-500 text-[11px]">
          
          {/* Logo & copyright */}
          <div className="flex items-center space-x-3">
            <div className="h-6 w-6 bg-neutral-900 rounded-sm flex items-center justify-center border border-neutral-800 shrink-0">
              <div className="flex space-x-0.5 items-end h-3.5 w-3.5">
                <div className="w-0.5 h-2 bg-white/35" />
                <div className="w-1.5 h-3.5 bg-otis-red" />
                <div className="w-0.5 h-2.5 bg-white/50" />
              </div>
            </div>
            <span>
              &copy; {new Date().getFullYear()} <strong className="text-neutral-300 font-display">NEXGEN<span className="text-otis-red font-black">ELEVATORS</span></strong>. All rights reserved. Registered under Civil Defense Authority guidelines.
            </span>
          </div>

          {/* Top of page button */}
          <button 
            onClick={scrollUp}
            className="flex items-center space-x-1.5 hover:text-white transition-colors uppercase font-mono tracking-widest text-[10px] cursor-pointer outline-none border border-neutral-900 hover:border-neutral-805 px-3 py-1.5 rounded-none bg-neutral-900/40"
          >
            <span>Back to Top</span>
            <ArrowUp size={11} className="text-otis-red" />
          </button>
        </div>

      </div>
    </footer>
  );
}
