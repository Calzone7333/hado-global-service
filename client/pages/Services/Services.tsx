import React from "react";
import { Link } from "react-router-dom";
import {
  Headset, Cloud, Book, Users, MapPin, Handshake, HandCoins, Search, ArrowRight
} from "lucide-react";
import { motion } from "framer-motion";

const services = [
  { id: "customer-support", title: "Customer Support Service", icon: Headset, tagline: "Your Brand's Voice. Our Expertise.", path: "/services/customer-support" },
  { id: "cloud-migration", title: "Cloud Migration", icon: Cloud, tagline: "Your Future, in the Cloud.", path: "/services/cloud-migration" },
  { id: "accounting-bookkeeping", title: "Accounting & Bookkeeping", icon: Book, tagline: "Precision Finance. Strategic Growth.", path: "/services/accounting-bookkeeping" },
  { id: "payroll", title: "Payroll Services", icon: HandCoins, tagline: "Efficient Payroll. Confident Compliance.", path: "/services/payroll" },
  { id: "geospatial", title: "Geospatial Solutions", icon: MapPin, tagline: "Location Intelligence. Strategic Insights.", path: "/services/geospatial" },
  { id: "hr", title: "HR Services", icon: Handshake, tagline: "People First. Business Thrives.", path: "/services/hr" },
  { id: "consulting", title: "Consulting", icon: Search, tagline: "Navigate Change. Drive Growth.", path: "/services/consulting" },
  { id: "recruitment", title: "Recruitment Process Outsourcing", icon: Users, tagline: "Find the Best Talent. Faster.", path: "/services/recruitment" },
];

const Services = () => {
  return (
    <div className="min-h-screen bg-white font-sans antialiased">
      {/* ================= HERO SECTION ================= */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 bg-slate-900 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=2000"
            alt="Services Hero"
            className="w-full h-full object-cover opacity-20 mix-blend-overlay"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-900/80 via-slate-900/60 to-slate-900"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl mx-auto"
          >
            <div className="flex items-center justify-center gap-3 mb-6">
              <span className="px-4 py-1.5 bg-gradient-to-r from-[#3B82F6] via-[#A855F7] to-[#EC4899] text-white text-[10px] sm:text-xs font-semibold uppercase rounded-full tracking-[0.2em] shadow-lg shadow-[#A855F7]/20">
                Our Expertise
              </span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-heading font-semibold text-white leading-[1.1] mb-8 tracking-tight">
              World-Class Solutions for <br /> <span className="text-white">Modern Enterprises.</span>
            </h1>
            <p className="text-lg sm:text-xl text-slate-300 mb-10 leading-relaxed font-medium opacity-90 max-w-2xl mx-auto">
              From high-end IT consultancy to world-class BPO services, we provide the strategic foundation your business needs to excel.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ================= SERVICES GRID ================= */}
      <section className="py-20 lg:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
            {services.map((service, idx) => {
              const Icon = service.icon;
              return (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.05 }}
                  key={service.id}
                >
                  <Link
                    to={service.path}
                    className="group bg-white rounded-[2.5rem] p-10 flex flex-col items-center text-center h-full
                               border border-slate-100 shadow-[0_15px_40px_-15px_rgba(0,0,0,0.05)]
                               hover:shadow-[0_25px_60px_-15px_rgba(0,0,0,0.1)] transition-all duration-500 hover:-translate-y-2 relative overflow-hidden"
                  >
                    <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-[#3B82F6] via-[#A855F7] to-[#EC4899] transform -translate-x-full group-hover:translate-x-0 transition-transform duration-700"></div>

                    <div className="w-16 h-16 rounded-2xl bg-slate-50 flex items-center justify-center text-[#3B82F6] mb-8 group-hover:bg-gradient-to-br group-hover:from-[#3B82F6] group-hover:to-[#EC4899] group-hover:text-white transition-all duration-500 shadow-sm">
                      <Icon size={32} />
                    </div>

                    <h2 className="text-2xl font-heading font-semibold text-slate-900 mb-4 tracking-tight group-hover:text-[#3B82F6] transition-colors">{service.title}</h2>
                    <p className="text-slate-500 font-medium text-sm leading-relaxed mb-8 flex-grow">{service.tagline}</p>

                    <div className="inline-flex items-center text-[#3B82F6] font-semibold text-xs uppercase tracking-widest group/link">
                      View Details
                      <ArrowRight size={14} className="ml-2 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= CTA SECTION ================= */}
      <section className="py-20 lg:py-32 bg-slate-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl lg:text-6xl font-heading font-semibold text-slate-900 mb-8 tracking-tight leading-[1.1]">Need a customized <br /> <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#3B82F6] via-[#A855F7] to-[#EC4899]">solution for your business?</span></h2>
          <div className="flex flex-col sm:flex-row gap-5 justify-center">
            <Link to="/contact" className="inline-flex items-center justify-center px-10 py-5 bg-gradient-to-r from-[#3B82F6] via-[#A855F7] to-[#EC4899] text-white font-semibold rounded-[2rem] hover:opacity-90 transition-all shadow-xl shadow-[#3B82F6]/20 transform hover:-translate-y-1">
              Talk to our Experts <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
