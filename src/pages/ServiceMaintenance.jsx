import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Wrench, Shield, CircleDollarSign, CalendarDays, ArrowRight, Zap, Check } from "lucide-react";

export default function ServiceMaintenance() {
  const [elevatorCount, setElevatorCount] = useState(2);
  const [buildingType, setBuildingType] = useState("mid"); // low | mid | high
  
  // Quick algorithm to deliver estimated quote bracket
  const calculateBracket = () => {
    let multiplier = 120; // base rate
    if (buildingType === "low") multiplier = 90;
    if (buildingType === "high") multiplier = 185;
    
    const base = elevatorCount * multiplier;
    return {
      min: Math.round(base * 0.9),
      max: Math.round(base * 1.15)
    };
  };

  const estimate = calculateBracket();

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="bg-white min-h-screen pt-12"
    >
      {/* Banner */}
      <div className="bg-neutral-950 text-white py-16 px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center opacity-10" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&q=80&w=800')" }} />
        <div className="max-w-7xl mx-auto relative z-10 text-center lg:text-left">
          <span className="text-[10px] uppercase tracking-widest font-mono text-otis-red font-bold block mb-2">
            PRESERVING LIFE AND MACHINERY
          </span>
          <h1 className="text-3xl md:text-5xl font-display font-medium uppercase tracking-tight text-white mb-3">
            SERVICE & SIGNATURE MAINTENANCE
          </h1>
          <p className="text-neutral-400 text-xs sm:text-sm font-sans max-w-2xl leading-relaxed">
            Every millimeter of high-accuracy vertical leveling requires specialized maintenance. NexGen maintains global Otis-level strict support contracts, ensuring complete security.
          </p>
        </div>
      </div>

      {/* Main Container */}
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-16">
        
        {/* Interactive Calculator Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-20">
          
          {/* Left instructions block */}
          <div className="lg:col-span-5 space-y-4">
            <span className="text-[10px] uppercase tracking-widest font-mono text-otis-red font-bold">
              CONTRACTING TOOL
            </span>
            <h2 className="text-2xl md:text-3xl font-display font-medium uppercase text-corporate-navy tracking-tight leading-tight">
              AMC Estimator & Bracket Planner
            </h2>
            <p className="text-neutral-500 text-xs leading-relaxed">
              Design your Annual Maintenance Contract (AMC). Select the physical quantities below to output preliminary corporate pricing ranges.
            </p>

            {/* Slider count */}
            <div className="space-y-2 pt-4">
              <label className="block text-[10px] uppercase font-mono tracking-widest font-bold text-neutral-400">
                Number of Lift / Escalator Components: {elevatorCount}
              </label>
              <input 
                type="range" 
                min={1} 
                max={20} 
                value={elevatorCount}
                onChange={(e) => setElevatorCount(parseInt(e.target.value))}
                className="w-full accent-otis-red h-1.5 bg-neutral-200 rounded-none cursor-pointer" 
              />
            </div>

            {/* Building Level selectors */}
            <div className="space-y-2 pt-2">
              <label className="block text-[10px] uppercase font-mono tracking-widest font-bold text-neutral-400">
                Building Heights & Traffic Ratio
              </label>
              <div className="flex gap-2">
                {["low", "mid", "high"].map((tier) => (
                  <button
                    key={tier}
                    onClick={() => setBuildingType(tier)}
                    className={`flex-1 py-2 text-[9px] font-bold uppercase tracking-widest rounded-none border cursor-pointer transition-all ${buildingType === tier ? "bg-otis-red border-otis-red text-white" : "bg-white border-neutral-350 text-neutral-600 hover:text-neutral-900"}`}
                  >
                    {tier === "low" && "Low Rise (0-15m)"}
                    {tier === "mid" && "Mid Rise (15-40m)"}
                    {tier === "high" && "High Rise (40m+)"}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right Estimation Result Output */}
          <div className="lg:col-span-7">
            <div className="bg-[#131a22] text-white p-8 rounded-none border border-neutral-800 shadow-none relative overflow-hidden">
              <div className="absolute top-0 right-0 h-32 w-32 bg-otis-red/5 rounded-none blur-2xl z-0" />
              
              <div className="relative z-10 space-y-6">
                <div className="flex items-center space-x-2 text-otis-red">
                  <CircleDollarSign size={18} />
                  <span className="text-[10px] font-mono uppercase tracking-widest font-bold">PRELIMINARY ESTIMATED BRACKET</span>
                </div>

                <div>
                  <div className="font-display font-light text-neutral-400 text-sm">Monthly AMC Contract Bracket:</div>
                  <div className="font-display font-medium text-3xl sm:text-4xl text-white mt-1 tracking-tight">
                    AED {estimate.min} - AED {estimate.max} <span className="text-xs font-mono font-medium text-neutral-500">/ MONTH</span>
                  </div>
                </div>

                <div className="border-t border-neutral-800 pt-6 grid grid-cols-2 gap-4 text-[10px] text-neutral-400 uppercase font-mono">
                  <div className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-none bg-otis-red" />
                    Includes 24/7 Hotline
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-none bg-otis-red" />
                    Quarterly Lubricant Checks
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-none bg-otis-red" />
                    Dedicated Account Manager
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-none bg-otis-red" />
                    Civil Defense Logs Updated
                  </div>
                </div>

                <p className="text-[10px] text-neutral-500 italic">
                  *This estimation represents standard contract baselines. Final legal proposals subject to on-site mechanical inspections by NexGen technical surveyors.
                </p>

                <a 
                  href="/contact" 
                  className="bg-otis-red hover:bg-[#c1142e] text-white font-bold text-xs uppercase tracking-widest py-3.5 px-6 rounded-none text-center block transition-colors border-0"
                >
                  Schedule Technical Site Survey & AMC Draft
                </a>
              </div>
            </div>
          </div>

        </div>

        {/* Traditional list grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12 bg-white">
          <div className="p-6 border border-neutral-200 rounded-none shadow-none bg-white flex items-start space-x-4">
            <div className="p-2.5 bg-otis-red/10 text-otis-red rounded-none shrink-0">
              <Zap size={18} />
            </div>
            <div>
              <h3 className="font-display font-bold text-sm uppercase tracking-wider text-neutral-900 mb-1">
                24/7 Hotline Dispatch
              </h3>
              <p className="text-neutral-500 text-xs leading-relaxed font-sans">
                Emergency callout squads dispatched synchronously across major municipalities, boasting verified 15-minute response caps for trapped passengers.
              </p>
            </div>
          </div>

          <div className="p-6 border border-neutral-200 rounded-none shadow-none bg-white flex items-start space-x-4">
            <div className="p-2.5 bg-otis-red/10 text-otis-red rounded-none shrink-0">
              <Shield size={18} />
            </div>
            <div>
              <h3 className="font-display font-bold text-sm uppercase tracking-wider text-neutral-900 mb-1">
                Civil Defense Compliance Logistics
              </h3>
              <p className="text-neutral-500 text-xs leading-relaxed font-sans">
                We archive detailed, digital maintenance records required for municipality permit renewals, completely handling external inspector visits.
              </p>
            </div>
          </div>
        </div>

      </div>
    </motion.div>
  );
}
