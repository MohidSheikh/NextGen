import React, { useState } from "react";
import { motion } from "motion/react";
import { Building2, ArrowRight, Eye, ShieldCheck, Flame, Scale, Gauge, HelpCircle } from "lucide-react";

export default function ProductsServices() {
  const [activeTab, setActiveTab] = useState("passenger");

  const categories = {
    passenger: {
      title: "Passenger & High-Rise Systems",
      sub: "Built for intensive vertical speed and cabin roominess.",
      solutions: [
        {
          name: "NexGen Ultra High-Rise",
          speed: "Up to 10.0 m/s",
          capacity: "1600 - 2000 kg",
          floors: "40 - 120 floors",
          desc: "Our high-speed flagship model with gearless systems and active roller guides for complete lateral cabin stabilization.",
          img: "https://images.unsplash.com/photo-1517524206127-48bbd363f3d7?auto=format&fit=crop&q=80&w=800"
        },
        {
          name: "NexGen Mid-Rise Commercial",
          speed: "Up to 3.0 m/s",
          capacity: "1000 - 1600 kg",
          floors: "15 - 40 floors",
          desc: "Engineered specifically for business centers and high-density apartments with swift elevator group dispatching.",
          img: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&q=80&w=800"
        },
        {
          name: "NexGen Eco Low-Rise",
          speed: "Up to 1.75 m/s",
          capacity: "630 - 1000 kg",
          floors: "2 - 15 floors",
          desc: "The perfect fit for boutique residential structures. No deep overhead machine room requested, saving significant energy.",
          img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=800"
        }
      ]
    },
    transport: {
      title: "Heavy Duty Escalators & Walks",
      sub: "Continuous passenger flows for mass transit hubs.",
      solutions: [
        {
          name: "NexGen Transit Escalator MT-30",
          speed: "0.5 - 0.65 m/s",
          capacity: "9,000 P/H (Passengers/Hour)",
          floors: "Indoor / Outdoor up to 25m rise",
          desc: "Heavy-duty structural framework with wear-resistant steps and advanced smart stop/start sensors saving power.",
          img: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&q=80&w=800"
        },
        {
          name: "NexGen Moving Walkway PL-12",
          speed: "0.5 m/s",
          capacity: "6,000 P/H",
          floors: "Flat loops or inclined angles up to 12°",
          desc: "Rubber handrails and anti-slip combed metal steps to bridge airport corridors and hypermarkets smoothly.",
          img: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&q=80&w=800"
        }
      ]
    },
    specialty: {
      title: "Utility, Hospital & Premium Home Lifts",
      sub: "Bespoke cabins tailored to strict clinical or private rules.",
      solutions: [
        {
          name: "NexGen Clinical Stretcher",
          speed: "1.0 - 2.0 m/s",
          capacity: "1600 - 2500 kg",
          floors: "Custom sizing",
          desc: "Spacious hospital sizing fitting extensive medical gear, complete with micro-leveling to align with beds.",
          img: "https://images.unsplash.com/photo-1517524206127-48bbd363f3d7?auto=format&fit=crop&q=80&w=800"
        },
        {
          name: "NexGen Villa Glass lift",
          speed: "0.4 - 0.6 m/s",
          capacity: "320 - 450 kg",
          floors: "Up to 5 floors",
          desc: "Bespoke high-end panoramic elevator utilizing single-phase power, requiring no excavation pit.",
          img: "https://images.unsplash.com/photo-1563911302283-d2bc129e7570?auto=format&fit=crop&q=80&w=800"
        }
      ]
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="bg-white min-h-screen pt-12"
    >
      {/* Banner Intro */}
      <div className="bg-neutral-950 text-white py-16 px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center opacity-10" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1517524206127-48bbd363f3d7?auto=format&fit=crop&q=80&w=800')" }} />
        <div className="max-w-7xl mx-auto relative z-10 text-center lg:text-left">
          <span className="text-[10px] uppercase tracking-widest font-mono text-otis-red font-bold block mb-2">
            NEXGEN SYSTEMS PORTFOLIO
          </span>
          <h1 className="text-3xl md:text-5xl font-display font-medium uppercase tracking-tight text-white mb-3">
            PRODUCTS & VERTICAL MOBILITY
          </h1>
          <p className="text-neutral-400 text-xs sm:text-sm font-sans max-w-2xl leading-relaxed">
            Engineering sustainable, safe, and whisper-quiet architectures. Filter our primary systems by building specification below to check details.
          </p>
        </div>
      </div>

      {/* Tabs Toggles */}
      <div className="border-b border-neutral-100 bg-neutral-50 sticky top-20 z-30 py-3">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 flex justify-center space-x-2 sm:space-x-4">
          {Object.keys(categories).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 text-[10px] sm:text-xs font-bold uppercase tracking-widest rounded-none border transition-all duration-200 cursor-pointer ${activeTab === tab ? "bg-otis-red border-otis-red text-white" : "bg-white border-neutral-350 text-neutral-600 hover:text-neutral-900"}`}
            >
              {tab === "passenger" && "Passenger Elevators"}
              {tab === "transport" && "Escalators & Walks"}
              {tab === "specialty" && "Utility & Private Home"}
            </button>
          ))}
        </div>
      </div>

      {/* Active Tab Showcase Section */}
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-16">
        <div className="max-w-xl mb-12">
          <h2 className="text-2xl font-display font-medium uppercase text-corporate-navy tracking-tight">
            {categories[activeTab].title}
          </h2>
          <p className="text-neutral-500 text-xs mt-1">
            {categories[activeTab].sub} All models comply with civil regulations.
          </p>
        </div>

        {/* List Grid */}
        <div className="space-y-16">
          {categories[activeTab].solutions.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6 }}
              className={`grid grid-cols-1 lg:grid-cols-12 gap-8 items-center border-b border-neutral-100 pb-16 last:border-none`}
            >
              {/* Product Visual */}
              <div className={`lg:col-span-6 ${index % 2 === 1 ? "lg:order-last" : ""}`}>
                <div className="relative aspect-16/10 bg-neutral-100 rounded-none overflow-hidden shadow-none border border-neutral-200">
                  <img 
                    src={item.img} 
                    alt={item.name} 
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover hover:scale-103 transition-transform duration-500" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/70 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 text-white text-[11px] font-mono uppercase tracking-widest bg-[#1a1a1a]/95 px-3 py-1 rounded-none border border-neutral-800">
                    EN-81 compliant
                  </div>
                </div>
              </div>

              {/* Specs & Description */}
              <div className="lg:col-span-6 flex flex-col justify-center">
                <h3 className="font-display font-bold text-xl text-neutral-950 uppercase tracking-tight">
                  {item.name}
                </h3>
                <p className="text-neutral-550 text-xs mt-3 leading-relaxed">
                  {item.desc}
                </p>

                {/* Technical stats container */}
                <div className="grid grid-cols-3 gap-2 mt-6 border-t border-neutral-100 pt-6">
                  <div className="bg-neutral-50 p-3 rounded-none border border-neutral-150">
                    <div className="flex items-center space-x-1 mb-1 text-otis-red">
                      <Gauge size={12} />
                      <span className="text-[9px] font-mono font-bold uppercase text-neutral-400">Velocity</span>
                    </div>
                    <span className="text-xs font-bold text-neutral-850">{item.speed}</span>
                  </div>

                  <div className="bg-neutral-50 p-3 rounded-none border border-neutral-150">
                    <div className="flex items-center space-x-1 mb-1 text-otis-red">
                      <Scale size={12} />
                      <span className="text-[9px] font-mono font-bold uppercase text-neutral-400">Loads</span>
                    </div>
                    <span className="text-xs font-bold text-neutral-850">{item.capacity}</span>
                  </div>

                  <div className="bg-neutral-50 p-3 rounded-none border border-neutral-150">
                    <div className="flex items-center space-x-1 mb-1 text-otis-red">
                      <Building2 size={12} />
                      <span className="text-[9px] font-mono font-bold uppercase text-neutral-400">Reach</span>
                    </div>
                    <span className="text-xs font-bold text-neutral-850">{item.floors}</span>
                  </div>
                </div>

                {/* Additional credibility labels */}
                <div className="mt-6 flex flex-wrap gap-4 text-[10px] text-neutral-500 uppercase font-mono">
                  <span className="flex items-center gap-1">
                    <ShieldCheck size={12} className="text-emerald-500" />
                    Double Redundant Braking
                  </span>
                  <span className="flex items-center gap-1">
                    <Flame size={12} className="text-amber-500" />
                    90M Fire Retardant Class
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
