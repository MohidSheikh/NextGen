import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { RefreshCw, Zap, Paintbrush, ArrowRight, ShieldAlert, CheckCircle, Smile } from "lucide-react";

export default function Modernization() {
  const [toggleState, setToggleState] = useState("after"); // 'before' | 'after'

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="bg-white min-h-screen pt-12"
    >
      {/* Banner */}
      <div className="bg-neutral-950 text-white py-16 px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center opacity-10" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=800')" }} />
        <div className="max-w-7xl mx-auto relative z-10 text-center lg:text-left">
          <span className="text-[10px] uppercase tracking-widest font-mono text-otis-red font-bold block mb-2">
            REJUVENATE YOUR INFRASTRUCTURE
          </span>
          <h1 className="text-3xl md:text-5xl font-display font-medium uppercase tracking-tight text-white mb-3">
            ELEVATOR MODERNIZATION
          </h1>
          <p className="text-neutral-400 text-xs sm:text-sm font-sans max-w-2xl leading-relaxed">
            Outmoded traction elevators consume excessive energy, experience frequent outages, and lack passenger aesthetic appeal. Our modernization retrofits elevate performance.
          </p>
        </div>
      </div>

      {/* Main Layout containing comparison slider */}
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-16">
        
        {/* Dynamic visual slider */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-20 bg-white p-6 md:p-10 rounded-none border border-neutral-200 shadow-none">
          
          <div className="lg:col-span-5 space-y-4">
            <span className="text-[10px] uppercase tracking-widest font-mono text-otis-red font-bold">
              INTERACTIVE DEMO
            </span>
            <h2 className="text-2xl md:text-3xl font-display font-medium uppercase text-corporate-navy tracking-tight leading-tight">
              Before & After Reinvigoration
            </h2>
            <p className="text-neutral-505 text-neutral-500 text-xs leading-relaxed">
              Experience the profound technological transition from legacy setups to modern NexGen system cores. Toggle below to witness the difference.
            </p>

            {/* Toggle Switch Buttons */}
            <div className="inline-flex p-1 bg-neutral-100 border border-neutral-200 rounded-none">
              <button
                onClick={() => setToggleState("before")}
                className={`px-4 py-2 font-display text-[10px] font-bold tracking-widest uppercase rounded-none transition-all cursor-pointer ${toggleState === "before" ? "bg-otis-red text-white" : "text-neutral-600"}`}
              >
                Legacy Setup
              </button>
              <button
                onClick={() => setToggleState("after")}
                className={`px-4 py-2 font-display text-[10px] font-bold tracking-widest uppercase rounded-none transition-all cursor-pointer ${toggleState === "after" ? "bg-emerald-600 text-white" : "text-neutral-600"}`}
              >
                NexGen Modernized
              </button>
            </div>

            {/* Speclist feedback based on state */}
            <div className="pt-4 border-t border-neutral-200">
              <h4 className="text-[10px] uppercase font-mono tracking-widest font-bold text-neutral-400 mb-2">
                PROJECT METRICS
              </h4>
              <AnimatePresence mode="wait">
                {toggleState === "before" ? (
                  <motion.ul 
                    key="before"
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 10 }}
                    className="space-y-2 text-xs font-semibold uppercase text-red-700"
                  >
                    <li className="flex items-center gap-2"><ShieldAlert size={14} /> Traditional DC Relays (High Breakdown Rate)</li>
                    <li className="flex items-center gap-2"><ShieldAlert size={14} /> Heavy Oil Hydraulic Drive (Higher Power Draw)</li>
                    <li className="flex items-center gap-2"><ShieldAlert size={14} /> Dingy Cabins with Yellow Halogen Lighting</li>
                    <li className="flex items-center gap-2"><ShieldAlert size={14} /> Abrupt Leveling +/- 15mm (Tripping Hazard)</li>
                  </motion.ul>
                ) : (
                  <motion.ul 
                    key="after"
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 10 }}
                    className="space-y-2 text-xs font-semibold uppercase text-emerald-700"
                  >
                    <li className="flex items-center gap-2"><CheckCircle size={14} /> NexGen Microchips (99.98% Telemetry Output)</li>
                    <li className="flex items-center gap-2"><CheckCircle size={14} /> Gearless VVVF Drive (Save 42% Power Draw)</li>
                    <li className="flex items-center gap-2"><CheckCircle size={14} /> High-end Brushed Steel & LCD display cabins</li>
                    <li className="flex items-center gap-2"><CheckCircle size={14} /> Precision Levelling +/- 1mm (Completely Safe)</li>
                  </motion.ul>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Visual container based on toggle check */}
          <div className="lg:col-span-7">
            <div className="relative aspect-16/10 rounded-none overflow-hidden shadow-none bg-neutral-900 border border-neutral-200">
              <AnimatePresence mode="wait">
                {toggleState === "before" ? (
                  <motion.img
                    key="img-before"
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 0.9, scale: 1 }}
                    exit={{ opacity: 0, scale: 1.02 }}
                    transition={{ duration: 0.4 }}
                    src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&q=80&w=800"
                    alt="Legacy Tech"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover grayscale"
                  />
                ) : (
                  <motion.img
                    key="img-after"
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 1.02 }}
                    transition={{ duration: 0.4 }}
                    src="https://images.unsplash.com/photo-1517524206127-48bbd363f3d7?auto=format&fit=crop&q=80&w=800"
                    alt="NexGen ModernTech"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                )}
              </AnimatePresence>
              
              <div className="absolute top-4 right-4 bg-black/80 backdrop-blur border border-white/10 px-3 py-1 rounded-none text-[9px] font-mono uppercase tracking-widest text-white">
                {toggleState === "before" ? "SYSTEM CLASSIFICATION: OBSOLETE" : "SYSTEM CLASSIFICATION: PREMIUM NEXTGEN"}
              </div>
            </div>
          </div>

        </div>

        {/* Modernization Pillars Grid details */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-6">
          <div className="p-6 bg-white border border-neutral-200 rounded-none shadow-none">
            <div className="p-3 bg-otis-red/10 text-otis-red rounded-none w-12 h-12 flex items-center justify-center mb-4">
              <RefreshCw size={24} />
            </div>
            <h3 className="font-display font-bold text-sm uppercase tracking-wider text-neutral-900 mb-2 font-sans">
              Full Elevator Swap
            </h3>
            <p className="text-neutral-500 text-xs leading-relaxed font-sans">
              We cleanly exchange old rope/controller segments while keeping guides intact, rendering a complete architectural revival with minimal structural drilling.
            </p>
          </div>

          <div className="p-6 bg-white border border-neutral-200 rounded-none shadow-none">
            <div className="p-3 bg-otis-red/10 text-otis-red rounded-none w-12 h-12 flex items-center justify-center mb-4">
              <Zap size={24} />
            </div>
            <h3 className="font-display font-bold text-sm uppercase tracking-wider text-neutral-900 mb-2 font-sans">
              VVVF Drive Integrations
            </h3>
            <p className="text-neutral-500 text-xs leading-relaxed font-sans">
              Variable Voltage Variable Frequency speed technologies are integrated to buffer power load start-spikes, making the building qualify for higher environment ratings (LEED).
            </p>
          </div>

          <div className="p-6 bg-white border border-neutral-200 rounded-none shadow-none">
            <div className="p-3 bg-otis-red/10 text-otis-red rounded-none w-12 h-12 flex items-center justify-center mb-4">
              <Paintbrush size={24} />
            </div>
            <h3 className="font-display font-bold text-sm uppercase tracking-wider text-neutral-900 mb-2 font-sans">
              Aesthetic Custom Cabin Trims
            </h3>
            <p className="text-neutral-500 text-xs leading-relaxed font-sans">
              Update rusty cabins with modern marble walling, indirect glowing mirror setups, high-luminance LED controls, and smart capacitive visitor keys.
            </p>
          </div>
        </div>

      </div>
    </motion.div>
  );
}
