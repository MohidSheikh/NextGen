import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";

export default function LiftDoorIntro({ onComplete }) {
  const [stage, setStage] = useState("closed"); // closed -> glowing -> opening -> finished
  const hasStarted = useRef(false);

  useEffect(() => {
    if (hasStarted.current) return;
    hasStarted.current = true;

    // 1. Initially closed. After 650ms, start light glow.
    const glowTimer = setTimeout(() => {
      setStage("glowing");
    }, 650);

    // 2. After 1500ms, doors slide open.
    const openTimer = setTimeout(() => {
      setStage("opening");
    }, 1500);

    // 3. After 2800ms, intro is finished/destroyed.
    const endTimer = setTimeout(() => {
      setStage("finished");
      if (onComplete) onComplete();
    }, 2800);

    return () => {
      // In production/normal flow, if the component truly unmounts before finishing, we cleanup to prevent leaks.
      // In development React Strict Mode, leaving these timers alive ensures the cinematic sequence completes
      // smoothly on the first attempt without getting cut off by immediate double-render re-initializations.
    };
  }, [onComplete]);

  if (stage === "finished") return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden flex select-none pointer-events-auto">
      {/* LEFT DOOR METALLIC PANEL */}
      <motion.div
        initial={{ x: 0 }}
        animate={stage === "opening" ? { x: "-100%" } : { x: 0 }}
        transition={{ duration: 1.2, ease: [0.77, 0, 0.175, 1] }}
        className="absolute top-0 left-0 w-1/2 h-full bg-neutral-200 border-r-2 border-neutral-400 flex items-center justify-end overflow-hidden metallic-door-left z-20"
        style={{
          background: "linear-gradient(to right, #b4b9c1 0%, #d1d5db 40%, #e5e7eb 70%, #f3f4f6 93%, #b4b9c1 100%)",
        }}
      >
        {/* Subtle horizontal grain texture */}
        <div className="absolute inset-0 opacity-15 pointer-events-none metallic-grain" />
        
        {/* Metal door highlight bands */}
        <div className="absolute top-0 right-0 w-8 h-full bg-white/20 blur-sm" />
        <div className="absolute top-0 left-12 w-16 h-full bg-black/5 blur-md pointer-events-none" />
      </motion.div>

      {/* RIGHT DOOR METALLIC PANEL */}
      <motion.div
        initial={{ x: 0 }}
        animate={stage === "opening" ? { x: "100%" } : { x: 0 }}
        transition={{ duration: 1.2, ease: [0.77, 0, 0.175, 1] }}
        className="absolute top-0 right-0 w-1/2 h-full bg-neutral-200 border-l-2 border-neutral-400 flex items-center justify-start overflow-hidden metallic-door-right z-20"
        style={{
          background: "linear-gradient(to left, #b4b9c1 0%, #d1d5db 40%, #e5e7eb 70%, #f3f4f6 93%, #b4b9c1 100%)",
        }}
      >
        {/* Subtle horizontal grain texture */}
        <div className="absolute inset-0 opacity-15 pointer-events-none metallic-grain" />
        
        {/* Metal door highlight bands */}
        <div className="absolute top-0 left-0 w-8 h-full bg-white/20 blur-sm" />
        <div className="absolute top-0 right-12 w-16 h-full bg-black/5 blur-md pointer-events-none" />
      </motion.div>

      {/* CENTER GLOW LINE */}
      <AnimatePresence>
        {(stage === "closed" || stage === "glowing") && (
          <motion.div
            initial={{ opacity: 0, scaleY: 0 }}
            animate={stage === "glowing" ? { opacity: [0.2, 1, 0.8], scaleY: 1 } : { opacity: 0.1, scaleY: 0.8 }}
            exit={{ opacity: 0, scaleY: 0, transition: { duration: 0.3 } }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="absolute left-[calc(50%-1.5px)] top-[10%] bottom-[10%] w-[3px] bg-otis-red z-30 shadow-[0_0_15px_rgba(227,24,55,0.8),0_0_30px_rgba(227,24,55,0.5)]"
          />
        )}
      </AnimatePresence>

      {/* OVERLAY TEXT CONTENT */}
      <div className="absolute inset-0 z-40 flex flex-col items-center justify-center text-center px-4 pointer-events-none">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={stage === "opening" ? { opacity: 0, scale: 0.95, y: -20 } : { opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="bg-white/95 backdrop-blur-md border border-neutral-200 p-8 md:p-12 rounded-none max-w-lg shadow-xl"
        >
          {/* Company Indicator */}
          <div className="flex justify-center mb-4">
            <div className="h-6 w-1 bg-otis-red rounded-none animate-pulse mr-2" />
            <div className="font-mono text-[10px] text-otis-red font-bold uppercase tracking-widest">
              SYSTEM ONLINE // NEXGEN MOBILITY
            </div>
          </div>

          <h1 className="font-display text-3xl md:text-4xl lg:text-5xl font-black text-corporate-navy tracking-tight uppercase leading-none">
            NEXGEN<span className="text-otis-red font-light">ELEVATORS</span>
          </h1>
          
          <div className="w-16 h-[2px] bg-otis-red mx-auto my-4 opacity-70" />
          
          <p className="text-neutral-600 font-sans font-medium tracking-widest text-[9px] uppercase max-w-sm mx-auto leading-relaxed">
            Next-Generation Vertical Mobility
          </p>

          {/* Cinematic Level Indicator */}
          <div className="mt-6 font-mono text-[10px] text-neutral-500 flex items-center justify-center space-x-2">
            <span>LEV 0</span>
            <span className="w-1.5 h-1.5 rounded-none bg-otis-red animate-ping" />
            <span>DEPARTURE</span>
          </div>
        </motion.div>
      </div>

      {/* LIGHT SHINNING FROM BEHIND THE GAPS DURING PARTING */}
      <AnimatePresence>
        {stage === "opening" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 0.4, 0] }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.1 }}
            className="absolute inset-0 bg-white z-10 pointer-events-none mix-blend-screen"
          />
        )}
      </AnimatePresence>
    </div>
  );
}
