import React from "react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { ArrowRight, Drill, RefreshCw, KeyRound, Wrench } from "lucide-react";

export default function ProductServiceCards() {
  const cards = [
    {
      title: "Elevator Products",
      desc: "Low, mid, and high-rise passenger lifts designed with quiet gearless machinery and luxury hand-crafted cabins.",
      img: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&q=80&w=600",
      link: "/products-services",
      icon: <KeyRound size={20} className="text-otis-red" />
    },
    {
      title: "Escalators & Moving Walks",
      desc: "High-capacity public step pathways built to manage high traffic flows automatically with continuous operation safety.",
      img: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&q=80&w=600",
      link: "/products-services",
      icon: <Drill size={20} className="text-otis-red" />
    },
    {
      title: "Signature Maintenance",
      desc: "Comprehensive remote diagnostics and emergency breakdown avoidance services with 24/7 dedicated local support.",
      img: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&q=80&w=600",
      link: "/service-maintenance",
      icon: <Wrench size={20} className="text-otis-red" />
    },
    {
      title: "Modernization Solutions",
      desc: "Replace old controllers, doors, and hydraulic chains with contemporary energy-friendly mechanical innovations.",
      img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=600",
      link: "/modernization",
      icon: <RefreshCw size={20} className="text-otis-red" />
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        
        {/* Section header centered around premium corporate Otis-inspired style */}
        <div className="max-w-2xl mb-12">
          <div className="text-xs uppercase tracking-widest font-mono text-otis-red font-bold mb-2">
            PROVEN ENGINEERING
          </div>
          <h2 className="text-3xl md:text-4xl font-display font-medium text-corporate-navy tracking-tight uppercase leading-none">
            Corporate Mobility Solutions
          </h2>
          <p className="text-neutral-500 font-sans font-light tracking-wide text-xs sm:text-sm mt-3 leading-relaxed">
            Engineered from ground-level priorities to highest-level summits. NexGen elevates structural potential, ensuring steady traffic flow across all industrial platforms.
          </p>
        </div>

        {/* Dynamic Stagger Card Grids */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {cards.map((card, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.1, ease: "easeOut" }}
              className="group bg-white border border-neutral-200 rounded-none overflow-hidden flex flex-col justify-between transition-all duration-300 hover:shadow-lg hover:border-corporate-navy"
            >
              <div>
                {/* Image block */}
                <div className="relative h-48 overflow-hidden bg-neutral-900">
                  <img 
                    src={card.img} 
                    alt={card.title} 
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out" 
                  />
                  {/* Floating asset icon */}
                  <div className="absolute bottom-4 right-4 bg-white/95 backdrop-blur shadow-sm p-2.5 rounded-none z-10 border border-neutral-100">
                    {card.icon}
                  </div>
                </div>

                {/* Text blocks */}
                <div className="p-6">
                  <div className="text-[10px] text-otis-red font-bold mb-1.5 font-mono">0{index + 1}. SOLUTION DIVISION</div>
                  <h3 className="font-display font-bold text-[15px] text-corporate-navy tracking-wider uppercase mb-2 group-hover:text-otis-red transition-colors">
                    {card.title}
                  </h3>
                  <p className="text-neutral-500 font-sans text-xs leading-relaxed line-clamp-3">
                    {card.desc}
                  </p>
                </div>
              </div>

              {/* Action buttons styled elegantly */}
              <div className="px-6 pb-6 pt-2">
                <Link 
                  to={card.link}
                  className="inline-flex items-center text-[11px] font-bold tracking-widest text-[#1a1a1a] uppercase group-hover:text-otis-red transition-colors duration-150 gap-1.5"
                >
                  Learn More
                  <ArrowRight size={13} className="transform transition-transform group-hover:translate-x-1 duration-150 text-otis-red" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
