import React, { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { ArrowUpRight, ArrowRight, ShieldCheck, Cpu, ChevronLeft, ChevronRight, Play, Pause } from "lucide-react";

const slides = [
  {
    id: 1,
    floor: "01",
    label: "Vertical Mobility",
    bgImage: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=1920",
    tagline: "NexGen Smart Platforms Ready",
    titlePart1: "The Future of",
    titlePart2: "Vertical Mobility",
    desc: "NexGen Elevators delivers premium elevator, escalator, modernization, and maintenance solutions for modern buildings across the country.",
  },
  {
    id: 2,
    floor: "02",
    label: "Passenger Lift",
    bgImage: "https://images.unsplash.com/photo-1517524206127-48bbd363f3d7?auto=format&fit=crop&q=80&w=1920",
    tagline: "Signature Engineering Precision",
    titlePart1: "High-Rise Elite",
    titlePart2: "Passenger Lifts",
    desc: "Engineered for maximum speeds, perfect thermal dissipation, and custom architectural glass capsule cabs that set new design benchmarks.",
  },
  {
    id: 3,
    floor: "03",
    label: "Smart Transit",
    bgImage: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&q=80&w=1920",
    tagline: "Continuous Operations 24/7",
    titlePart1: "Seamless Smart",
    titlePart2: "Transit Systems",
    desc: "Heavy-duty commercial escalators and moving walks certified for maximum urban passenger throughput capacity under extreme traffic stress.",
  },
  {
    id: 4,
    floor: "04",
    label: "IoT Diagnostics",
    bgImage: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&q=80&w=1920",
    tagline: "Predictive Intelligence Setup",
    titlePart1: "Signature Care &",
    titlePart2: "IoT Diagnostics",
    desc: "Our active machine-learning algorithms preemptively warn on parts wear, keeping your elevators running with 99.99% uptime.",
  }
];


export default function HeroSection({ isDoorsOpen }) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // Rotate slides automatically if doors are open and not hovered/paused
  useEffect(() => {
    if (!isDoorsOpen || isPaused) return;
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [isDoorsOpen, isPaused]);

  const handleNext = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const handlePrev = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  // Keyboard accessibility
  useEffect(() => {
    if (!isDoorsOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === "ArrowLeft") {
        handlePrev();
      } else if (e.key === "ArrowRight") {
        handleNext();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isDoorsOpen]);

  // Animates container when isDoorsOpen is true so we get a cinematic reveal
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.18,
        delayChildren: 0.3,
      },
    },
  };

  const childVariants = {
    hidden: { opacity: 0, y: 35 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.9, ease: [0.25, 1, 0.5, 1] }
    },
  };

  return (
    <section 
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative h-screen flex items-center justify-start overflow-hidden bg-neutral-950"
    >
      {/* Background Graphic Asset with subtle zoom effect */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div 
            key={currentSlide}
            initial={{ scale: 1.08, opacity: 0 }}
            animate={isDoorsOpen ? { scale: 1.03, opacity: 0.55 } : { scale: 1.08, opacity: 0.85 }}
            exit={{ opacity: 0, scale: 1.05 }}
            transition={{ duration: 1.2, ease: "easeInOut" }}
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: `url('${slides[currentSlide].bgImage}')`
            }}
          />
        </AnimatePresence>
      </div>

      {/* Dark vignette gradient overlay - corporate style styling close to Otis */}
      <div 
        className="absolute inset-0 z-10 bg-gradient-to-r from-neutral-950 via-neutral-950/80 to-transparent" 
        style={{ backgroundBlendMode: "multiply" }}
      />
      <div className="absolute inset-0 z-10 bg-gradient-to-t from-neutral-950 via-transparent to-neutral-950/50" />

      {/* Grid line architectural overlay */}
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-neutral-950 to-transparent z-10 pointer-events-none" />

      {/* Foreground Text Container (With generous padding to avoid any overlap) */}
      <div className="relative z-20 max-w-7xl mx-auto px-16 sm:px-20 md:px-28 lg:px-36 w-full pt-10 pb-20">
        {isDoorsOpen && (
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="max-w-3xl"
          >
            {/* Slide-specific dynamic text content */}
            <AnimatePresence mode="wait">
              <motion.div
                key={currentSlide}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.5, ease: [0.25, 1, 0.5, 1] }}
              >
                {/* Tagline label */}
                <div className="inline-flex items-center space-x-2 bg-otis-red/10 border border-otis-red/20 px-3.5 py-1.5 rounded-none mb-6">
                  <Cpu size={12} className="text-otis-red animate-pulse" />
                  <span className="text-[10px] uppercase tracking-widest text-otis-red font-mono font-bold">
                    {slides[currentSlide].tagline}
                  </span>
                </div>

                {/* Main Headline */}
                <h1 className="text-white text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-display font-extrabold tracking-tight uppercase leading-[0.95] mb-5">
                  {slides[currentSlide].titlePart1} <br />
                  <span className="text-otis-red font-black text-glow-red">{slides[currentSlide].titlePart2}</span>
                </h1>

                {/* Description Subheading */}
                <p className="text-neutral-300 font-sans font-light tracking-wide text-xs sm:text-sm md:text-base leading-relaxed mb-8 max-w-2xl">
                  {slides[currentSlide].desc}
                </p>
              </motion.div>
            </AnimatePresence>

            {/* CTAs */}
            <motion.div 
              variants={childVariants}
              className="flex flex-wrap gap-4 items-center"
            >
              <Link 
                to="/products-services"
                className="bg-white hover:bg-neutral-150 text-neutral-950 font-bold text-xs uppercase tracking-widest px-6 py-4 transition-all duration-250 font-display flex items-center gap-2 group/btn cursor-pointer border-0"
              >
                Explore Products
                <ArrowRight size={13} className="transform transition-transform group-hover/btn:translate-x-1" />
              </Link>

              <Link 
                to="/contact"
                className="bg-otis-red hover:bg-[#c2142f] text-white font-bold text-xs uppercase tracking-widest px-6 py-4 transition-all duration-250 font-display flex items-center gap-2 cursor-pointer border-0"
              >
                Request Quote
                <ArrowUpRight size={13} className="text-white" />
              </Link>
            </motion.div>

            {/* Extra credibility flags in hero */}
            <motion.div 
              variants={childVariants}
              className="mt-12 pt-6 border-t border-white/5 flex flex-wrap gap-y-2 items-center gap-x-6 text-[10px] text-neutral-400 uppercase font-mono tracking-widest"
            >
              <span className="flex items-center gap-1.5">
                <ShieldCheck size={14} className="text-otis-red" />
                EN-81 Global Engineering Compliant
              </span>
              <span className="text-neutral-800 hidden sm:inline">/</span>
              <span>ISO 9001:2015 Registered Authority</span>
            </motion.div>
          </motion.div>
        )}
      </div>

      {/* Screen Side Floating Navigation - Left flank */}
      {isDoorsOpen && (
        <button
          onClick={handlePrev}
          aria-label="Previous slide"
          className="absolute left-2.5 sm:left-4 lg:left-6 top-1/2 -translate-y-1/2 z-30 w-11 h-11 md:w-15 md:h-15 flex items-center justify-center bg-transparent text-white rounded-full select-none outline-none focus:outline-none cursor-pointer backdrop-blur-[1px] active:scale-95 transition-all duration-300"
        >
          <ChevronLeft className="w-6.5 h-6.5 md:w-9 md:h-9" />
        </button>
      )}

      {/* Screen Side Floating Navigation - Right flank */}
      {isDoorsOpen && (
        <button
          onClick={handleNext}
          aria-label="Next slide"
          className="absolute right-2.5 sm:right-4 lg:right-6 top-1/2 -translate-y-1/2 z-30 w-11 h-11 md:w-15 md:h-15 flex items-center justify-center bg-transparent text-white rounded-full select-none outline-none focus:outline-none cursor-pointer backdrop-blur-[1px] active:scale-95 transition-all duration-300"
        >
          <ChevronRight className="w-6.5 h-6.5 md:w-9 md:h-9" />
        </button>
      )}

      {/* Progress timeline bar indicator - Pauses cleanly when hovered */}
      {isDoorsOpen && !isPaused && (
        <div className="absolute bottom-0 left-0 h-1 bg-otis-red/20 w-full z-30 pointer-events-none">
          <motion.div
            key={currentSlide}
            initial={{ width: "0%" }}
            animate={{ width: "100%" }}
            transition={{ duration: 6, ease: "linear" }}
            className="h-full bg-otis-red shadow-[0_0_8px_#fa1535]"
          />
        </div>
      )}
    </section>
  );
}
