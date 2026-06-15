import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Mail, Phone, MapPin, Building2, Send, CheckCircle } from "lucide-react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    org: "",
    email: "",
    phone: "",
    scope: "Installation Support",
    details: ""
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="bg-white min-h-screen pt-12"
    >
      {/* Banner */}
      <div className="bg-neutral-950 text-white py-16 px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center opacity-10" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&q=80&w=800')" }} />
        <div className="max-w-7xl mx-auto relative z-10 text-center lg:text-left">
          <span className="text-[10px] uppercase tracking-widest font-mono text-otis-red font-bold block mb-2">
            GLOBAL HEADQUARTERS & NETWORKS
          </span>
          <h1 className="text-3xl md:text-5xl font-display font-medium uppercase tracking-tight text-white mb-3">
            CONTACT OUR OFFICES
          </h1>
          <p className="text-neutral-400 text-xs sm:text-sm font-sans max-w-2xl leading-relaxed">
            Reach out to our vertical operations desk. Deploy specialized technicians, modernization surveys, or request custom blueprints.
          </p>
        </div>
      </div>

      {/* Main Form and Locations Section */}
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Block: Interactive Contact Form */}
          <div className="lg:col-span-7 bg-white p-6 md:p-10 rounded-none border border-neutral-200 shadow-none">
            <h2 className="text-2xl font-display font-medium text-corporate-navy uppercase tracking-tight mb-2">
              Transmitting RFP Contract Scope
            </h2>
            <p className="text-neutral-510 text-neutral-500 text-xs mb-8">
              Fill out our digital desk form below. Engineering dispatch monitors receive submissions synchronously inside our HQ logs.
            </p>

            <AnimatePresence mode="wait">
              {isSubmitted ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-8 rounded-none text-center space-y-4"
                >
                  <div className="inline-flex p-3 bg-emerald-100 rounded-none text-emerald-600 mb-2">
                    <CheckCircle size={32} />
                  </div>
                  <h3 className="font-display font-bold text-lg uppercase">Submission Transmitted</h3>
                  <p className="text-xs leading-relaxed max-w-md mx-auto text-emerald-700">
                    Thank you. Your development project specifications have been officially recorded in our central CRM queue. A corporate surveyor will reply with drafts within 24 business hours.
                  </p>
                  <button
                    onClick={() => setIsSubmitted(false)}
                    className="text-xs font-bold uppercase tracking-widest bg-emerald-600 text-white px-6 py-2.5 rounded-none hover:bg-emerald-700 cursor-pointer border-0"
                  >
                    Send Another message
                  </button>
                </motion.div>
              ) : (
                <motion.form 
                  key="form"
                  onSubmit={handleSubmit}
                  className="space-y-4 text-xs font-sans"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] uppercase text-neutral-400 font-bold tracking-wider mb-1">Company Or Client</label>
                      <input 
                        type="text" 
                        required
                        value={formData.org}
                        onChange={(e) => setFormData({...formData, org: e.target.value})}
                        placeholder="e.g. Al-Futtaim Group" 
                        className="w-full bg-white border border-neutral-250 rounded-none px-3 py-2 focus:border-otis-red focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] uppercase text-neutral-400 font-bold tracking-wider mb-1">Representative Name</label>
                      <input 
                        type="text" 
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                        className="w-full bg-white border border-neutral-250 rounded-none px-3 py-2 focus:border-otis-red focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] uppercase text-neutral-400 font-bold tracking-wider mb-1">Email Address</label>
                      <input 
                        type="email" 
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                        className="w-full bg-white border border-neutral-250 rounded-none px-3 py-2 focus:border-otis-red focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] uppercase text-neutral-400 font-bold tracking-wider mb-1">Contact Number</label>
                      <input 
                        type="tel" 
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({...formData, phone: e.target.value})}
                        placeholder="+971..." 
                        className="w-full bg-white border border-neutral-250 rounded-none px-3 py-2 focus:border-otis-red focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] uppercase text-neutral-400 font-bold tracking-wider mb-1">Scope Of Inquiry</label>
                    <select 
                      value={formData.scope}
                      onChange={(e) => setFormData({...formData, scope: e.target.value})}
                      className="w-full bg-white border border-neutral-250 rounded-none px-3 py-2 text-neutral-750 focus:border-otis-red focus:outline-none"
                    >
                      <option>New High-Rise Installation</option>
                      <option>General Mid/Low-Rise Escalator</option>
                      <option>Old Lift Modernization Survey</option>
                      <option>Signature AMC Support Packages</option>
                      <option>Technical / Spare Part Supply</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[10px] uppercase text-neutral-400 font-bold tracking-wider mb-1">Project Spec Sheets & Parameters</label>
                    <textarea 
                      rows={5}
                      required
                      value={formData.details}
                      onChange={(e) => setFormData({...formData, details: e.target.value})}
                      placeholder="Specify estimated heights, structural drawings, or request site audit schedules..." 
                      className="w-full bg-white border border-neutral-250 rounded-none px-3 py-2 resize-none focus:border-otis-red focus:outline-none"
                    ></textarea>
                  </div>

                  <button 
                    type="submit"
                    className="w-full bg-neutral-950 hover:bg-[#1a1a1a] text-white font-bold text-xs uppercase tracking-widest py-3.5 rounded-none flex items-center justify-center gap-2 transition-colors cursor-pointer border-0"
                  >
                    Submit Project Request Documentation
                    <Send size={12} />
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </div>

          {/* Right Block: Branch Offices lists */}
          <div className="lg:col-span-5 space-y-8">
            <h2 className="text-2xl font-display font-medium text-corporate-navy uppercase tracking-tight leading-none mb-6">
              Branch Offices Directories
            </h2>

            {/* Dubai offices */}
            <div className="p-5 border border-neutral-200 rounded-none bg-white shadow-none space-y-3">
              <div className="flex items-center space-x-2 text-otis-red">
                <Building2 size={16} />
                <span className="font-display font-bold text-xs uppercase tracking-wider text-neutral-900 font-sans">DUBAI HEAD HQ Office</span>
              </div>
              <div className="text-neutral-500 text-[11px] leading-relaxed space-y-1.5 font-sans">
                <p className="flex items-start gap-1.5"><MapPin size={12} className="shrink-0 mt-0.5" /> Suite 1004, NexGen Tower, Sheikh Zayed Road, Dubai, UAE</p>
                <p className="flex items-center gap-1.5"><Phone size={12} /> +971 (0)4 800-NEXGEN</p>
                <p className="flex items-center gap-1.5"><Mail size={12} /> dubai.hq@nexgenelevators.com</p>
              </div>
            </div>

            {/* Abu Dhabi offices */}
            <div className="p-5 border border border-neutral-200 rounded-none bg-white shadow-none space-y-3">
              <div className="flex items-center space-x-2 text-otis-red">
                <Building2 size={16} />
                <span className="font-display font-bold text-xs uppercase tracking-wider text-neutral-900 font-sans">ABU DHABI TECHNICAL CENTRE</span>
              </div>
              <div className="text-neutral-500 text-[11px] leading-relaxed space-y-1.5 font-sans">
                <p className="flex items-start gap-1.5"><MapPin size={12} className="shrink-0 mt-0.5" /> Trade Hub Tower, Corniche Street, Abu Dhabi, UAE</p>
                <p className="flex items-center gap-1.5"><Phone size={12} /> +971 (0)2 543-9876</p>
                <p className="flex items-center gap-1.5"><Mail size={12} /> ad.office@nexgenelevators.com</p>
              </div>
            </div>

            {/* Doha offices */}
            <div className="p-5 border border border-neutral-200 rounded-none bg-white shadow-none space-y-3">
              <div className="flex items-center space-x-2 text-otis-red">
                <Building2 size={16} />
                <span className="font-display font-bold text-xs uppercase tracking-wider text-neutral-900 font-sans">DOHA QATAR BRANCH OFFICE</span>
              </div>
              <div className="text-neutral-500 text-[11px] leading-relaxed space-y-1.5 font-sans">
                <p className="flex items-start gap-1.5"><MapPin size={12} className="shrink-0 mt-0.5" /> Al Sadd Tower block B, Doha, Qatar</p>
                <p className="flex items-center gap-1.5"><Phone size={12} /> +974 4422-NEXG</p>
                <p className="flex items-center gap-1.5"><Mail size={12} /> doha.branch@nexgenelevators.com</p>
              </div>
            </div>

          </div>

        </div>
      </div>
    </motion.div>
  );
}
