import React from "react";
import { motion } from "motion/react";
import { Clock, Users, Layers, Activity } from "lucide-react";

export default function StatsSection() {
  const stats = [
    {
      metric: "24/7/365",
      title: "Real-time Support",
      subtitle: "Uninterrupted emergency response desks operating worldwide.",
      icon: <Clock size={20} className="text-otis-red" />
    },
    {
      metric: "Predictive IoT",
      title: "Smart Monitoring",
      subtitle: "Machine learning algorithms preemptively warning on parts aging.",
      icon: <Activity size={20} className="text-otis-red" />
    },
    {
      metric: "100% Certified",
      title: "Local Engineers",
      subtitle: "State-trained specialists certified for high-end civil security standards.",
      icon: <Users size={20} className="text-otis-red" />
    },
    {
      metric: "Multi-Sector",
      title: "Integrated Systems",
      subtitle: "Pre-designed layouts optimized for medical, transport, or hotel cabins.",
      icon: <Layers size={20} className="text-otis-red" />
    }
  ];

  return (
    <section className="py-16 bg-white border-y border-neutral-150">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        
        {/* Core structural stats layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 divider-y md:divider-y-0 lg:divider-x divider-neutral-200">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: index * 0.1, ease: "easeOut" }}
              className="flex flex-col space-y-3 lg:px-4 first:pl-0 last:pr-0"
            >
              {/* Header Icon + Metric banner */}
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-neutral-50 rounded-none border border-neutral-200 shadow-none">
                  {stat.icon}
                </div>
                <div className="font-display font-medium text-xl lg:text-2xl text-corporate-navy tracking-tight">
                  {stat.metric}
                </div>
              </div>

              {/* Descriptions */}
              <div>
                <h4 className="font-display font-bold text-xs uppercase tracking-wider text-neutral-850">
                  {stat.title}
                </h4>
                <p className="text-neutral-550 text-[11px] leading-relaxed mt-1">
                  {stat.subtitle}
                </p>
              </div>

              {/* Bottom state pin */}
              <div className="pt-2 flex items-center space-x-1.5 font-mono text-[9px] text-neutral-400">
                <div className="w-1.5 h-1.5 rounded-none bg-otis-red/80" />
                <span>NEXGEN OPERATIONAL PILLAR</span>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
