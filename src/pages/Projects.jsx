import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { MapPin, Building, Eye, Calendar, Tag, ArrowUpRight } from "lucide-react";
import ProjectSpecsModal from "../components/ProjectSpecsModal.jsx";

export default function Projects() {
  const [filter, setFilter] = useState("all");
  const [selectedProject, setSelectedProject] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleOpenSpecs = (title) => {
    setSelectedProject(title);
    setIsModalOpen(true);
  };

  const projects = [
    {
      title: "NexGen Tower",
      location: "Dubai, UAE",
      category: "commercial",
      system: "High-Rise Passeneger (XG-9000)",
      floors: "78 floors",
      speed: "8.0 m/s",
      desc: "An ultimate mixed-use skyscraper designed with intelligent destination control panels to direct dense morning lobby traffic efficiently.",
      img: "https://images.unsplash.com/photo-1549642140-c1fc6d90f898?auto=format&fit=crop&q=80&w=700"
    },
    {
      title: "Metro Business Hub",
      location: "Abu Dhabi, UAE",
      category: "commercial",
      system: "Mid-Rise Office (MG-400)",
      floors: "28 floors",
      speed: "3.5 m/s",
      desc: "A futuristic office cluster emphasizing low-carbon operations. Designed with smart regenerative motor shafts returning energy to grid cells.",
      img: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=700"
    },
    {
      title: "Grand Hotel Mobility System",
      location: "Doha, Qatar",
      category: "hospitality",
      system: "Panoramic Glass Luxury (PG-Scenic)",
      floors: "18 floors",
      speed: "1.75 m/s",
      desc: "Twin panoramic custom-cladded cabins providing scenic views of the custom 16-story indoor gold-plated atrium, custom-made for elite guests.",
      img: "https://images.unsplash.com/photo-1563911302283-d2bc129e7570?auto=format&fit=crop&q=80&w=700"
    },
    {
      title: "Palm Jumeirah Crown Suites",
      location: "Dubai, UAE",
      category: "residential",
      system: "Villa Custom Lifts (HG-Prime)",
      floors: "3 floors",
      speed: "0.5 m/s",
      desc: "Individually cladded panoramic residential lifts with structural single-phase vacuum layouts requiring zero pit excavation.",
      img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=700"
    }
  ];

  const filteredProjects = filter === "all" ? projects : projects.filter(p => p.category === filter);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="bg-white min-h-screen pt-12"
    >
      {/* Banner */}
      <div className="bg-neutral-950 text-white py-16 px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center opacity-10" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1549642140-c1fc6d90f898?auto=format&fit=crop&q=80&w=800')" }} />
        <div className="max-w-7xl mx-auto relative z-10 text-center lg:text-left">
          <span className="text-[10px] uppercase tracking-widest font-mono text-otis-red font-bold block mb-2">
            GLOBAL LANDMARKS & INFRASTRUCTURE
          </span>
          <h1 className="text-3xl md:text-5xl font-display font-medium uppercase tracking-tight text-white mb-3">
            ARCHITECTURAL PORTFOLIO
          </h1>
          <p className="text-neutral-400 text-xs sm:text-sm font-sans max-w-2xl leading-relaxed">
            Delivering high-capacity horizontal and vertical traffic layouts inside the Middle East’s key landmarks. Explore our engineering specs below.
          </p>
        </div>
      </div>

      {/* Grid Controls */}
      <div className="border-b border-neutral-100 bg-neutral-50 sticky top-20 z-30 py-3">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 flex justify-center space-x-2 sm:space-x-4">
          {[
            { value: "all", label: "All Sectors" },
            { value: "commercial", label: "Commercial Office" },
            { value: "hospitality", label: "Hospitality & Scenic" },
            { value: "residential", label: "Luxury Residential" }
          ].map((item) => (
            <button
              key={item.value}
              onClick={() => setFilter(item.value)}
              className={`px-4 py-2 text-[10px] sm:text-xs font-bold uppercase tracking-widest rounded-none border transition-all duration-200 cursor-pointer ${filter === item.value ? "bg-otis-red border-otis-red text-white" : "bg-white border-neutral-350 text-neutral-600 hover:text-neutral-900"}`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* Grid listing */}
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.title}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.4 }}
                className="group border border-neutral-200 rounded-none overflow-hidden bg-white flex flex-col justify-between hover:shadow-xl hover:border-corporate-navy transition-all duration-300"
              >
                <div>
                  {/* Photo with hover effect */}
                  <div className="relative h-64 bg-neutral-900 overflow-hidden">
                    <img 
                      src={project.img} 
                      alt={project.title} 
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500" 
                    />
                    <div className="absolute top-4 right-4 bg-neutral-950/80 backdrop-blur border border-neutral-800 text-otis-red text-[10px] font-mono uppercase tracking-widest px-2.5 py-1 rounded-none font-bold">
                      {project.floors}
                    </div>
                  </div>

                  {/* Content markup */}
                  <div className="p-6 space-y-4">
                    <div>
                      <div className="flex items-center space-x-1.5 text-neutral-400 text-[10px] font-mono uppercase tracking-widest mb-1.5 font-bold">
                        <MapPin size={10} className="text-otis-red" />
                        <span>{project.location}</span>
                      </div>
                      <h3 className="font-display font-medium text-lg md:text-xl text-corporate-navy uppercase tracking-tight">
                        {project.title}
                      </h3>
                    </div>

                    <p className="text-neutral-500 text-xs leading-relaxed font-sans">
                      {project.desc}
                    </p>

                    {/* Specifications grid nested in card */}
                    <div className="border-t border-neutral-200 pt-4 grid grid-cols-2 gap-4 text-[10px] font-mono uppercase text-neutral-600">
                      <div>
                        <span className="text-neutral-450 text-[9px] block text-neutral-400">CABIN MACHINERY</span>
                        <strong className="text-neutral-800 text-xs font-sans">{project.system}</strong>
                      </div>
                      <div>
                        <span className="text-neutral-450 text-[9px] block text-neutral-400">MAX CABIN VELOCITY</span>
                        <strong className="text-neutral-800 text-xs font-sans">{project.speed}</strong>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Footer specs button */}
                <div className="px-6 pb-6 pt-2">
                  <button
                    onClick={() => handleOpenSpecs(project.title)}
                    className="w-full bg-neutral-950 hover:bg-[#1a1a1a] text-white font-bold text-[10px] tracking-widest uppercase py-3 rounded-none text-center block transition-colors flex items-center justify-center gap-1.5 border-0 cursor-pointer"
                  >
                    View Technical Specifications Case
                    <ArrowUpRight size={13} className="text-otis-red" />
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      <ProjectSpecsModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        projectName={selectedProject} 
      />
    </motion.div>
  );
}
