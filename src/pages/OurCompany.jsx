import React from "react";
import { motion } from "motion/react";
import { Award, ShieldAlert, Cpu, HeartHandshake, Eye, Star } from "lucide-react";

export default function OurCompany() {
  const values = [
    {
      title: "Absolute Safety Enforcement",
      desc: "Our mechanisms incorporate double-redundant electrical brakes and hydraulic buffers, outperforming regional safety rules.",
      icon: <Award size={18} className="text-white" />
    },
    {
      title: "Sustainable Smart Footprint",
      desc: "VVVF-driven systems actively feed braking heat back into building electrical networks, yielding significant energy conservation.",
      icon: <Cpu size={18} className="text-white" />
    },
    {
      title: "Hand-Crafted Architecture",
      desc: "Every ceiling border, capacitive button trim, and copper bar within our custom elevators is verified by premium structural artists.",
      icon: <Star size={18} className="text-white" />
    }
  ];

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="bg-white min-h-screen pt-12"
    >
      {/* Banner */}
      <div className="bg-neutral-950 text-white py-16 px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center opacity-10" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=800')" }} />
        <div className="max-w-7xl mx-auto relative z-10 text-center lg:text-left">
          <span className="text-[10px] uppercase tracking-widest font-mono text-otis-red font-bold block mb-2">
            PIONEERING VERTICAL ARCHITECTURE
          </span>
          <h1 className="text-3xl md:text-5xl font-display font-medium uppercase tracking-tight text-white mb-3">
            OUR CORPORATION & ROOTS
          </h1>
          <p className="text-neutral-400 text-xs sm:text-sm font-sans max-w-2xl leading-relaxed">
            Founded with a clear vision: to redefine vertical passenger logistics. We design high-capacity machinery that pushes municipal boundaries.
          </p>
        </div>
      </div>

      {/* Main Blocks */}
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-16">
        
        {/* Interleaved Block: Mission & Leadership */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-20">
          
          <div className="lg:col-span-6 space-y-4">
            <span className="text-[10px] uppercase tracking-widest font-mono text-otis-red font-semibold">
              SYSTEM VISION
            </span>
            <h2 className="text-2xl md:text-3xl font-display font-medium uppercase text-corporate-navy tracking-tight leading-none">
              Pioneering Tomorrow’s High-Lanes
            </h2>
            <p className="text-neutral-505 text-neutral-500 text-xs leading-relaxed font-sans">
              For over a generation, our engineering squads have driven state development. We synthesize traction gear assemblies and luxury cabin decors inside complex towers.
            </p>
            <p className="text-neutral-505 text-neutral-500 text-xs leading-relaxed font-sans">
              Our active manufacturing pipeline is ISO 9001:2015 approved, delivering absolute mechanical guarantees across Dubai, Doha, and Abu Dhabi ports.
            </p>
          </div>

          <div className="lg:col-span-6">
            <div className="aspect-16/10 rounded-none overflow-hidden shadow-none border border-neutral-200 bg-neutral-100 relative">
              <img 
                src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&q=80&w=800" 
                alt="Corporate Office" 
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover" 
              />
            </div>
          </div>

        </div>

        {/* Corporate Core Values List */}
        <div className="bg-[#fcfcfc] p-8 rounded-none border border-neutral-200">
          <div className="max-w-xl mb-12">
            <span className="text-[10px] uppercase tracking-widest font-mono text-otis-red font-bold block mb-1">
              OPERATING BLUEPRINTS
            </span>
            <h3 className="text-xl md:text-2xl font-display font-medium text-corporate-navy uppercase tracking-tight">
              Our Core Operational Values
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((val, id) => (
              <div key={id} className="space-y-4 bg-white p-6 rounded-none shadow-none border border-neutral-200">
                <div className="p-3 bg-otis-red rounded-none w-12 h-12 flex items-center justify-center">
                  {val.icon}
                </div>
                <h4 className="font-display font-bold text-sm uppercase text-neutral-900 tracking-wider">
                  {val.title}
                </h4>
                <p className="text-neutral-500 text-xs leading-relaxed font-sans">
                  {val.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </motion.div>
  );
}
