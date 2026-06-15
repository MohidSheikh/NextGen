import React from "react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { ArrowUpRight, MessageSquareCode } from "lucide-react";

export default function ContactCTA() {
  return (
    <section className="relative py-24 overflow-hidden bg-neutral-950 border-t border-neutral-900">
      
      {/* Background radial highlight */}
      <div className="absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-otis-red/5 via-transparent to-transparent pointer-events-none" />
      
      {/* Structural grid elements */}
      <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-otis-red/25 to-transparent" />

      <div className="relative z-10 max-w-5xl mx-auto px-4 md:px-6 text-center">
        
        {/* Compact icon badge */}
        <div className="inline-flex justify-center mb-6">
          <div className="p-3 bg-otis-red/10 border border-otis-red/20 rounded-none text-otis-red">
            <MessageSquareCode size={20} className="animate-pulse" />
          </div>
        </div>

        {/* Heading */}
        <h2 className="text-3xl md:text-5xl font-display font-medium text-white tracking-tight uppercase max-w-3xl mx-auto leading-none">
          Ready to Move Your <br />
          <span className="text-otis-red font-black">Building Forward?</span>
        </h2>

        {/* Subheading */}
        <p className="text-neutral-400 font-sans font-light tracking-wide text-xs sm:text-sm md:text-base leading-relaxed mt-4 max-w-2xl mx-auto text-neutral-450">
          Connect with NexGen Elevators for premium installation, maintenance, modernization, and project support under strict civil code approvals.
        </p>

        {/* Action Button Group */}
        <div className="mt-10 flex flex-wrap gap-4 justify-center items-center">
          <Link 
            to="/contact"
            className="bg-otis-red hover:bg-[#c2142f] text-white font-bold text-xs uppercase tracking-widest px-8 py-4 rounded-none transition-all duration-200 cursor-pointer border-0"
          >
            Request Quote
          </Link>

          <Link 
            to="/contact"
            className="bg-transparent border border-neutral-800 hover:border-neutral-500 text-neutral-300 hover:text-white font-bold text-xs uppercase tracking-widest px-8 py-4 rounded-none transition-all duration-250 cursor-pointer"
          >
            Contact Office
          </Link>
        </div>

        {/* Global standards ticker */}
        <div className="mt-16 pt-8 border-t border-neutral-900 grid grid-cols-2 sm:grid-cols-4 gap-4 text-[10px] text-neutral-500 uppercase tracking-widest font-mono">
          <div>
            <span className="text-neutral-400 block font-bold text-xs font-sans">800-NEXGEN</span>
            Direct Support Line
          </div>
          <div>
            <span className="text-neutral-400 block font-bold text-xs font-sans">48 Hour</span>
            Modernization Audit
          </div>
          <div>
            <span className="text-neutral-400 block font-bold text-xs font-sans">EN 81-20/50</span>
            Safety Standardized
          </div>
          <div>
            <span className="text-neutral-400 block font-bold text-xs font-sans">15 Min</span>
            Urgent Dispatch Cap
          </div>
        </div>

      </div>
    </section>
  );
}
