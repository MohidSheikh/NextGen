import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { MapPin, ArrowUpRight, Building2 } from "lucide-react";
import ProjectSpecsModal from "./ProjectSpecsModal";

export default function FeaturedProjects() {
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
      desc: "Super-tall skyscraper equipped with smart dispatch system logic and ultra-fast custom high-rise capsules.",
      img: "https://images.unsplash.com/photo-1549642140-c1fc6d90f898?auto=format&fit=crop&q=80&w=650"
    },
    {
      title: "Metro Business Hub",
      location: "Abu Dhabi, UAE",
      desc: "Transit-connected low-carbon office park layout managing high morning shifts via energy-saving escalators.",
      img: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=650"
    },
    {
      title: "Grand Hotel Mobility System",
      location: "Doha, Qatar",
      desc: "Luxury vertical architecture utilizing scenic panorama double-deck elevators with custom marble interiors.",
      img: "https://images.unsplash.com/photo-1563911302283-d2bc129e7570?auto=format&fit=crop&q=80&w=650"
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div className="max-w-2xl">
            <span className="text-xs uppercase tracking-widest font-mono text-otis-red font-bold block mb-2">
              RECOGNIZED LANDMARKS
            </span>
            <h2 className="text-3xl md:text-4xl font-display font-medium text-corporate-navy tracking-tight uppercase">
              Featured Infrastructure Projects
            </h2>
            <p className="text-neutral-500 font-sans font-light tracking-wide text-xs sm:text-sm mt-3 leading-relaxed">
              Serving landmark towers across premium cities. Our installations define standard modern urban mobility, certified under deep quality constraints.
            </p>
          </div>

          <Link 
            to="/projects"
            className="mt-4 md:mt-0 inline-flex items-center text-xs font-bold text-[#1a1a1a] uppercase hover:text-otis-red tracking-wider gap-1.5 shrink-0"
          >
            All Corporate Projects
            <ArrowUpRight size={14} className="text-neutral-400" />
          </Link>
        </div>

        {/* 3 Structured projects grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.98, y: 25 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: index * 0.1, ease: "easeOut" }}
              onClick={() => handleOpenSpecs(project.title)}
              className="group cursor-pointer relative overflow-hidden rounded-none bg-neutral-900 aspect-10/11 shadow-md"
            >
              {/* Background cover image with hover scale zoom */}
              <motion.div
                whileHover={{ scale: 1.06 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className="absolute inset-0 z-0 bg-cover bg-center"
                style={{ backgroundImage: `url(${project.img})` }}
                aria-label={project.title}
              />

              {/* Dark vignette gradient overlay for text readability */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/45 to-black/10 z-10 transition-colors duration-300 group-hover:from-neutral-950/100" />

              {/* Content overlay container */}
              <div className="absolute inset-0 z-20 p-6 flex flex-col justify-end text-white">
                
                {/* Upper Sector Tag */}
                <span className="absolute top-6 left-6 inline-flex items-center text-[9px] font-mono tracking-widest text-otis-red uppercase bg-neutral-950/90 backdrop-blur-md px-2.5 py-1 rounded-none border border-neutral-850">
                  <Building2 size={10} className="mr-1.5 text-otis-red" />
                  LANDMARK TIER
                </span>

                {/* Location Marker */}
                <div className="flex items-center space-x-1.5 text-otis-red text-[10px] font-mono uppercase tracking-widest mb-2 font-bold">
                  <MapPin size={10} />
                  <span>{project.location}</span>
                </div>

                {/* Project Title */}
                <h3 className="font-display font-medium text-lg md:text-xl uppercase tracking-wider text-white">
                  {project.title}
                </h3>

                {/* Description */}
                <p className="text-neutral-300 font-sans text-xs mt-2 leading-relaxed opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0 text-neutral-300 max-h-0 group-hover:max-h-24 overflow-hidden">
                  {project.desc}
                </p>

                {/* Simulated action button */}
                <div className="pt-4 mt-2 border-t border-white/10 flex items-center justify-between text-xs font-bold uppercase tracking-wider text-otis-red">
                  <span>View Project Specs</span>
                  <div className="h-7 w-7 bg-white/15 group-hover:bg-otis-red rounded-none flex items-center justify-center transition-all duration-200">
                    <ArrowUpRight size={13} className="text-white" />
                  </div>
                </div>

              </div>
            </motion.div>
          ))}
        </div>

      </div>

      <ProjectSpecsModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        projectName={selectedProject} 
      />
    </section>
  );
}
