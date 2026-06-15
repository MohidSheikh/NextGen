import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Building2, MapPin, Cpu, ShieldAlert, ArrowRight, Gauge, CheckCircle, Leaf } from "lucide-react";

// Robust expanded metadata for our major installation projects
const ENRICHED_SPECS = {
  "NexGen Tower": {
    category: "Commercial Skyscraper",
    system: "NexGen High-Rise Passenger (XG-9000)",
    height: "320 meters",
    floors: "78 floors",
    speed: "8.0 m/s",
    elevators: "24 High-Speed Units + 4 Heavy Cargo",
    machineRoom: "Compact Overhead Traction Room",
    controlTech: "Real-time Destination Dispatching AI-V4",
    greenRating: "Grade-A BREEAM Certified. Regenerative feedback drives capture and restore 35% of power back to the building microgrid.",
    safetyFeatures: [
      "Intelligent Seismographic Earthquake Trigger System",
      "Triplex Redundant Electronic Overspeed Governor",
      "Autonomous Brake Thermal State Monitoring"
    ],
    cabinFinish: "Satin-finish AISI-304 structural stainless steel, integrated smart mirror glass display, recessed LED linear lighting, and custom nero-assoluto polished granite tile flooring.",
    stats: {
      efficiency: "96%",
      responseDelay: "< 14 sec",
      reliabilityRating: "99.98%"
    }
  },
  "Metro Business Hub": {
    category: "Commercial Office Campus",
    system: "NexGen Mid-Rise Office (MG-400)",
    height: "115 meters",
    floors: "28 floors",
    speed: "3.5 m/s",
    elevators: "12 Passenger Units + 2 Heavy-Duty Service Escalators",
    machineRoom: "Machine Room-Less (MRL) Integrated Shaft",
    controlTech: "Energy-Optimal Smart Wave Traffic Dispatcher",
    greenRating: "LEED Gold Compliant. High-Efficiency Synchronous Permanent Magnet (PMM) motor reducing total heating loss by 40%.",
    safetyFeatures: [
      "High-Density 3D Optical Curtain Barrier",
      "Emergency Auxiliary Power Pack (EAP-12)",
      "Continuous Structural Guide Rail Leveling Sensor"
    ],
    cabinFinish: "Frosted premium acid-etched safety glass paneling, brushed architectural bronze railings, warm white European oak timber backplate, and indirect ambient ceiling arrays.",
    stats: {
      efficiency: "92%",
      responseDelay: "< 18 sec",
      reliabilityRating: "99.99%"
    }
  },
  "Grand Hotel Mobility System": {
    category: "Luxury Hospitality",
    system: "Panoramic Glass Luxury (PG-Scenic)",
    height: "72 meters",
    floors: "18 floors",
    speed: "1.75 m/s",
    elevators: "4 Curved Panoramic Glass Capsules + 6 Service Lifts",
    machineRoom: "Machine Room-Less (MRL) Design",
    controlTech: "Scenic Smooth-Ride Curvature Drive Profile",
    greenRating: "Continuous Auto-Sleep Standby Logic. Dynamic illumination system drops power draw to less than 120W when idle.",
    safetyFeatures: [
      "Integrated Fireman Operations Active Override Module",
      "Heavy Hydro-Mechanical Dynamic Ground Buffers",
      "Dual Guide Rail Structural Safety Claws"
    ],
    cabinFinish: "High-transparency curved structural laminated security glass, premium matte champagne-gold titanium finishes, and circular water-jet cut marble medallions.",
    stats: {
      efficiency: "88%",
      responseDelay: "< 24 sec",
      reliabilityRating: "99.95%"
    }
  },
  "Palm Jumeirah Crown Suites": {
    category: "Luxury Residential",
    system: "Villa Custom Lifts (HG-Prime)",
    height: "12 meters",
    floors: "3 floors",
    speed: "0.5 m/s",
    elevators: "1 Elite Residential Custom Cabin",
    machineRoom: "Machine Room-Less (MRL) Compact Wall Controller",
    controlTech: "Single-Phase Domotique Microprocessor Board",
    greenRating: "Household Grade low-amperage eco-drive. Leverages bio-degradable, non-toxic mechanical gear fluid formulations.",
    safetyFeatures: [
      "Automatic Rescue Device (ARD) for autonomous landing during external grid blackouts",
      "One-touch instant direct GSM helpline link",
      "Seismic light-gauge liftway level detector"
    ],
    cabinFinish: "Natural European walnut timber wall elements, hand-stitched marine grade saddle leather panels, dimmable gold-bezel halogen downlights, and custom vanity mirror.",
    stats: {
      efficiency: "90%",
      responseDelay: "< 8 sec",
      reliabilityRating: "99.99%"
    }
  }
};

export default function ProjectSpecsModal({ isOpen, onClose, projectName }) {
  const specData = ENRICHED_SPECS[projectName] || ENRICHED_SPECS["NexGen Tower"];
  const maxFloorsNum = parseInt(specData.floors) || 5;

  // Simulator states
  const [targetFloor, setTargetFloor] = useState(1);
  const [currentFloor, setCurrentFloor] = useState(1);
  const [isTravelling, setIsTravelling] = useState(false);

  // Reset simulator when project changes
  useEffect(() => {
    setTargetFloor(1);
    setCurrentFloor(1);
    setIsTravelling(false);
  }, [projectName]);

  // Cabin motion simulation logic
  useEffect(() => {
    if (currentFloor === targetFloor) {
      setIsTravelling(false);
      return;
    }

    setIsTravelling(true);
    const step = currentFloor < targetFloor ? 1 : -1;
    const intervalTime = Math.max(300, 1500 / maxFloorsNum); // Speed depends on floor count

    const timer = setTimeout(() => {
      setCurrentFloor((prev) => prev + step);
    }, intervalTime);

    return () => clearTimeout(timer);
  }, [currentFloor, targetFloor, maxFloorsNum]);

  // Prevent scroll propagation
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  const handleFloorSelect = (fNum) => {
    if (isTravelling) return;
    setTargetFloor(fNum);
  };

  const currentPercent = ((currentFloor - 1) / (maxFloorsNum - 1)) * 100;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-neutral-950/98 backdrop-blur-md flex items-center justify-center p-0 md:p-6 lg:p-12 font-sans">
          <motion.div
            initial={{ opacity: 0, scale: 0.98, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.98, y: 30 }}
            transition={{ type: "spring", damping: 25, stiffness: 180 }}
            className="w-full h-full md:max-w-7xl md:h-[90vh] bg-neutral-900 border border-neutral-800 text-white shadow-2xl flex flex-col overflow-hidden"
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-neutral-800 bg-neutral-900 sticky top-0 z-10 shrink-0">
              <div className="flex items-center space-x-3">
                <Building2 className="text-otis-red w-5 h-5 shrink-0" />
                <div>
                  <div className="text-[10px] font-mono tracking-widest uppercase text-otis-red font-bold">
                    Technical Specifications Dossier
                  </div>
                  <h2 className="text-xl md:text-2xl font-display font-medium uppercase tracking-tight text-white leading-none mt-1">
                    {projectName}
                  </h2>
                </div>
              </div>
              <button
                onClick={onClose}
                className="w-10 h-10 border border-neutral-800 hover:border-white text-neutral-400 hover:text-white rounded-none flex items-center justify-center transition-all duration-200 cursor-pointer focus:outline-none"
              >
                <X size={18} />
              </button>
            </div>

            {/* Modal Body */}
            <div className="flex-1 overflow-y-auto p-6 md:p-8 lg:p-10 space-y-10">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
                {/* COLUMN 1: INTERACTIVE CABIN SIMULATOR & ENGINEERING WIREFRAME */}
                <div className="lg:col-span-5 space-y-6">
                  <div>
                    <h3 className="text-xs font-mono font-bold text-otis-red uppercase tracking-widest mb-2">
                      01. Vertical Elevator Shaft Sim
                    </h3>
                    <p className="text-neutral-400 text-xs leading-relaxed font-sans mb-4">
                      Simulate a full-speed hoistway trip. Select a floor above and monitor live positioning telemetry on our virtual platform.
                    </p>
                  </div>

                  {/* Hoistway Visual Box */}
                  <div className="bg-neutral-950 rounded-none border border-neutral-800 p-5 flex space-x-6 h-[400px]">
                    {/* Visual Shaft Track */}
                    <div className="w-1/3 bg-neutral-900/60 border-l border-r border-neutral-800 relative h-full flex flex-col justify-between">
                      {/* Guide rails */}
                      <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-neutral-800 -translate-x-1/2" />
                      
                      {/* Cables */}
                      <div className="absolute left-1/3 top-0 bottom-0 w-px bg-neutral-700/50" />
                      <div className="absolute right-1/3 top-0 bottom-0 w-px bg-neutral-700/50" />

                      {/* Moving Car Cabin */}
                      <div 
                        className="absolute w-12 h-14 bg-otis-red/90 border border-otis-red/100 shadow-[0_0_18px_rgba(250,21,53,0.35)] left-1/2 -translate-x-1/2 flex flex-col items-center justify-center transition-all duration-300 ease-out z-10"
                        style={{ bottom: `${currentPercent}%` }}
                      >
                        <div className="w-full px-1 flex justify-between">
                          <span className="w-1 h-2 bg-yellow-400/90 animate-pulse" />
                          <span className="w-1 h-2 bg-yellow-400/90 animate-pulse" />
                        </div>
                        <span className="text-[10px] font-mono leading-none tracking-tight text-white font-bold mt-1">
                          {currentFloor}F
                        </span>
                        
                        {/* Dynamic Cabin state line */}
                        <span className="text-[6px] font-mono uppercase text-white/70 tracking-widest mt-1">
                          {isTravelling ? "RIDE" : "HOLD"}
                        </span>
                      </div>

                      {/* Grid line markings every 10% */}
                      {Array.from({ length: 6 }).map((_, idx) => (
                        <div key={idx} className="w-full flex justify-between items-center px-1 text-[8px] font-mono text-neutral-600 border-b border-neutral-800/20">
                          <span>{(idx * 20)}%</span>
                          <span>—</span>
                        </div>
                      ))}
                    </div>

                    {/* Simulation Console Controls */}
                    <div className="flex-1 flex flex-col justify-between h-full bg-neutral-900 border border-neutral-800/50 p-4">
                      <div className="space-y-4">
                        <div className="border-b border-neutral-850 pb-2">
                          <span className="text-[9px] font-mono text-neutral-400 uppercase tracking-widest block">TELEMETRY DECK</span>
                          <div className="text-lg font-mono font-bold tracking-tight text-white mt-1">
                            {isTravelling ? (
                              <span className="text-otis-red animate-pulse">TRAVELLING...</span>
                            ) : (
                              <span className="text-emerald-400">CABIN STATIONARY</span>
                            )}
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-3 text-[10px] font-mono">
                          <div>
                            <span className="text-neutral-500 block">CURRENT FLOOR</span>
                            <span className="text-sm font-bold text-white block mt-0.5">{currentFloor} / {maxFloorsNum}</span>
                          </div>
                          <div>
                            <span className="text-neutral-500 block">TARGET FLOOR</span>
                            <span className="text-sm font-bold text-neutral-200 block mt-0.5">{targetFloor}F</span>
                          </div>
                          <div>
                            <span className="text-neutral-500 block">MAX VELOCITY</span>
                            <span className="text-sm font-bold text-otis-red block mt-0.5">{specData.speed}</span>
                          </div>
                          <div>
                            <span className="text-neutral-500 block">SHAFT TOTAL</span>
                            <span className="text-sm font-bold text-white block mt-0.5">{specData.height}</span>
                          </div>
                        </div>
                      </div>

                      {/* Selectable Floor matrix */}
                      <div className="space-y-2">
                        <span className="text-[9px] font-mono text-neutral-400 uppercase tracking-widest block">SELECT HOIST DESTINATION</span>
                        <div className="grid grid-cols-4 gap-1.5 max-h-40 overflow-y-auto p-1 bg-neutral-950 border border-neutral-850">
                          {Array.from({ length: Math.min(maxFloorsNum, 24) }).map((_, idx) => {
                            const fNum = idx + 1;
                            const isCurrent = currentFloor === fNum;
                            const isTarget = targetFloor === fNum;
                            return (
                              <button
                                key={fNum}
                                onClick={() => handleFloorSelect(fNum)}
                                disabled={isTravelling}
                                className={`py-1.5 text-[10px] font-mono font-medium rounded-none border border-neutral-800 flex items-center justify-center transition-all ${
                                  isCurrent 
                                    ? "bg-otis-red border-otis-red text-white" 
                                    : isTarget 
                                      ? "bg-pink-950/40 border-pink-700/60 text-pink-300"
                                      : "bg-neutral-900 border-neutral-800 text-neutral-300 hover:border-neutral-500 hover:text-white"
                                } ${isTravelling ? "opacity-50 cursor-not-allowed" : "cursor-pointer"}`}
                              >
                                {fNum}
                              </button>
                            );
                          })}
                          {maxFloorsNum > 24 && (
                            <button
                              onClick={() => handleFloorSelect(maxFloorsNum)}
                              disabled={isTravelling}
                              className={`py-1.5 text-[10px] font-mono font-bold rounded-none border border-neutral-800 flex items-center justify-center transition-all ${
                                currentFloor === maxFloorsNum 
                                  ? "bg-otis-red border-otis-red text-white" 
                                  : targetFloor === maxFloorsNum 
                                    ? "bg-pink-950/40 border-pink-700/60 text-pink-300" 
                                    : "bg-neutral-900 border-neutral-800 text-otis-red hover:border-neutral-500 hover:text-white"
                              }`}
                            >
                              {maxFloorsNum}F
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* COLUMN 2: FULL DETAILED TECHNICAL DOSSIER */}
                <div className="lg:col-span-7 space-y-8">
                  <div>
                    <h3 className="text-xs font-mono font-bold text-otis-red uppercase tracking-widest mb-2">
                      02. Engineering Parameters Spec-Sheet
                    </h3>
                    <p className="text-neutral-400 text-xs leading-relaxed font-sans">
                      Certified specifications register for deep mechanical, digital, and civil structural architecture elements approved under EN-81 elevator guidelines.
                    </p>
                  </div>

                  {/* Specification Table */}
                  <div className="border border-neutral-800 divide-y divide-neutral-800 bg-neutral-950 font-mono text-[11px]">
                    <div className="grid grid-cols-1 md:grid-cols-12 p-3 gap-2">
                      <div className="md:col-span-4 text-neutral-500 uppercase font-bold tracking-wider">PROJECT CATEGORY</div>
                      <div className="md:col-span-8 text-neutral-200 font-sans font-medium">{specData.category}</div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-12 p-3 gap-2">
                      <div className="md:col-span-4 text-neutral-500 uppercase font-bold tracking-wider">LIFTWAY DRIVE MODEL</div>
                      <div className="md:col-span-8 text-otis-red font-bold font-mono">{specData.system}</div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-12 p-3 gap-2">
                      <div className="md:col-span-4 text-neutral-500 uppercase font-bold tracking-wider">NOMINAL TRAVEL SPEED</div>
                      <div className="md:col-span-8 text-neutral-200 font-bold">{specData.speed} rated</div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-12 p-3 gap-2">
                      <div className="md:col-span-4 text-neutral-500 uppercase font-bold tracking-wider">LIFT FLIGHT SPAN</div>
                      <div className="md:col-span-8 text-neutral-200">{specData.height} ({specData.floors})</div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-12 p-3 gap-2">
                      <div className="md:col-span-4 text-neutral-500 uppercase font-bold tracking-wider">QUANTITY & CAPACITY</div>
                      <div className="md:col-span-8 text-neutral-200 font-sans">{specData.elevators}</div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-12 p-3 gap-2">
                      <div className="md:col-span-4 text-neutral-500 uppercase font-bold tracking-wider">MACHINE ROOM TYPE</div>
                      <div className="md:col-span-8 text-neutral-200 font-sans font-medium">{specData.machineRoom}</div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-12 p-3 gap-2">
                      <div className="md:col-span-4 text-neutral-500 uppercase font-bold tracking-wider">TRAFFIC LOGIC CORE</div>
                      <div className="md:col-span-8 text-neutral-200">{specData.controlTech}</div>
                    </div>
                  </div>

                  {/* Eco Green efficiency and Performance Stats */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="p-4 border border-neutral-800 bg-neutral-900/50">
                      <div className="flex items-center space-x-2 text-emerald-400 mb-2">
                        <Leaf size={14} />
                        <span className="text-[10px] font-mono tracking-wider font-bold uppercase text-emerald-400">Green Feedback</span>
                      </div>
                      <div className="text-xl font-mono font-bold text-white">{specData.stats.efficiency}</div>
                      <p className="text-[10px] text-neutral-400 leading-normal font-sans mt-1">
                        High energy feedback integration.
                      </p>
                    </div>

                    <div className="p-4 border border-neutral-800 bg-neutral-900/50">
                      <div className="flex items-center space-x-2 text-otis-red mb-2">
                        <Gauge size={14} />
                        <span className="text-[10px] font-mono tracking-wider font-bold uppercase text-otis-red">Averaged Wait</span>
                      </div>
                      <div className="text-xl font-mono font-bold text-white">{specData.stats.responseDelay}</div>
                      <p className="text-[10px] text-neutral-400 leading-normal font-sans mt-1">
                        Optimized group dispatch waiting latency.
                      </p>
                    </div>

                    <div className="p-4 border border-neutral-800 bg-neutral-900/50">
                      <div className="flex items-center space-x-2 text-sky-400 mb-2">
                        <CheckCircle size={14} />
                        <span className="text-[10px] font-mono tracking-wider font-bold uppercase text-sky-400">Uptime Safety</span>
                      </div>
                      <div className="text-xl font-mono font-bold text-white">{specData.stats.reliabilityRating}</div>
                      <p className="text-[10px] text-neutral-400 leading-normal font-sans mt-1">
                        Continuous diagnostics uptime index.
                      </p>
                    </div>
                  </div>

                  {/* Active Safety Standard Checklists */}
                  <div className="p-5 border border-neutral-800 bg-neutral-950 relative">
                    <div className="absolute right-4 top-4 text-neutral-800">
                      <ShieldAlert size={48} className="opacity-20" />
                    </div>
                    <h4 className="text-[10px] font-mono font-bold text-otis-red uppercase tracking-widest mb-3">
                      III. Certified Safety Systems Active
                    </h4>
                    <ul className="space-y-2 text-xs font-sans text-neutral-300">
                      {specData.safetyFeatures.map((feat, fidx) => (
                        <li key={fidx} className="flex items-start">
                          <span className="text-otis-red font-mono mr-2.5 font-bold">✓</span>
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Architectural Cabin visual descriptions */}
                  <div>
                    <h4 className="text-[10px] font-mono font-bold text-neutral-400 uppercase tracking-widest mb-3">
                      IV. Exterior & Cabin Interior Craftsmanship
                    </h4>
                    <div className="p-4 bg-neutral-900/60 border border-neutral-800 text-xs leading-relaxed text-neutral-300 font-sans">
                      {specData.cabinFinish}
                    </div>
                  </div>

                  {/* Green BREEAM / LEED Certification note */}
                  <div className="p-4 bg-emerald-950/10 border border-emerald-900/30 text-xs text-neutral-300 rounded-none flex items-start gap-3">
                    <Leaf size={16} className="text-emerald-500 shrink-0 mt-0.5" />
                    <div className="space-y-1">
                      <span className="font-mono text-[9px] font-bold tracking-wider uppercase text-emerald-400 block">Eco Efficiency Index</span>
                      <p className="font-sans leading-relaxed text-neutral-400 text-xs">
                        {specData.greenRating}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="p-6 bg-neutral-950 border-t border-neutral-800 flex justify-between items-center shrink-0">
              <span className="text-[10px] font-mono tracking-wider text-neutral-550 text-neutral-500 uppercase">
                Approved by NexGen Elevators Corporate Surveyors
              </span>
              <button
                onClick={onClose}
                className="bg-neutral-900 border border-neutral-800 hover:border-white text-white font-bold text-xs uppercase tracking-widest px-6 py-3 transition-colors duration-250 font-display cursor-pointer"
              >
                Close Technical Dossier
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
