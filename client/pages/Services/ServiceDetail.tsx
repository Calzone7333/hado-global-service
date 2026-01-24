import React, { ReactNode } from "react";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Link } from "react-router-dom";

interface ServiceDetailProps {
  title: string;
  tagline: string;
  content: ReactNode;
}

const ServiceDetail: React.FC<ServiceDetailProps> = ({ title, tagline, content }) => {
  return (
    <div className="min-h-screen bg-white font-sans antialiased">
      {/* ================= HERO SECTION ================= */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 bg-slate-900 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=2000"
            alt="Service Background"
            className="w-full h-full object-cover opacity-10 mix-blend-overlay"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-900/80 via-slate-900/60 to-slate-900"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >
            <div className="flex items-center gap-3 mb-6">
              <span className="px-4 py-1.5 bg-gradient-to-r from-[#3B82F6] via-[#A855F7] to-[#EC4899] text-white text-[10px] sm:text-xs font-semibold uppercase rounded-full tracking-[0.2em] shadow-lg shadow-[#A855F7]/20">
                Service Details
              </span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-heading font-semibold text-white leading-[1.1] mb-8 tracking-tight">
              {title}
            </h1>
            <p className="text-lg sm:text-xl text-slate-300 leading-relaxed font-medium opacity-90 italic">
              "{tagline}"
            </p>
          </motion.div>
        </div>
      </section>

      {/* ================= CONTENT SECTION ================= */}
      <section className="py-20 lg:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-16 lg:gap-24">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-10 text-slate-600 leading-relaxed text-lg font-medium">
              {content}

              <div className="pt-10 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {['24/7 Premium Support', 'Cutting-edge Technology', 'Global Delivery Center', 'Security & Compliance'].map((f, i) => (
                  <div key={i} className="flex items-center gap-3 p-4 rounded-2xl bg-slate-50 border border-slate-100">
                    <div className="text-[#3B82F6]"><CheckCircle2 size={20} /></div>
                    <span className="text-sm font-semibold text-slate-800">{f}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-8">
              <div className="bg-slate-900 p-10 rounded-[2.5rem] text-white relative overflow-hidden shadow-2xl">
                <div className="absolute top-0 right-0 w-32 h-32 bg-[#3B82F6]/20 rounded-full blur-3xl"></div>
                <h3 className="text-2xl font-heading font-semibold mb-6 relative z-10">Start Your Project</h3>
                <p className="text-slate-400 mb-8 relative z-10 text-sm leading-relaxed">Ready to elevate your business with our expertise? Contact us today for a detailed consultation.</p>
                <Link to="/contact" className="w-full inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-[#3B82F6] via-[#A855F7] to-[#EC4899] text-white font-semibold rounded-2xl hover:opacity-90 transition-all shadow-xl shadow-[#3B82F6]/20 relative z-10">
                  Get a Quote <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </div>

              <div className="p-10 rounded-[2.5rem] border border-slate-100 bg-white shadow-sm">
                <h3 className="text-xl font-heading font-semibold text-slate-900 mb-6">Support Info</h3>
                <ul className="space-y-4">
                  <li className="flex flex-col gap-1">
                    <span className="text-[10px] uppercase tracking-widest text-slate-400 font-bold">Email Us</span>
                    <span className="text-slate-600 font-semibold text-sm">info@hado.co.in</span>
                  </li>
                  <li className="flex flex-col gap-1">
                    <span className="text-[10px] uppercase tracking-widest text-slate-400 font-bold">Call Center</span>
                    <span className="text-slate-600 font-semibold text-sm">+1 510 945 9514</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= OTHER SERVICES CTA ================= */}
      <section className="pb-20 lg:pb-32 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto rounded-[3rem] bg-slate-50 p-12 lg:p-20 text-center border border-slate-100 shadow-sm">
          <h2 className="text-3xl sm:text-4xl font-heading font-semibold text-slate-900 mb-6 tracking-tight">Looking for something else?</h2>
          <p className="text-slate-500 mb-10 max-w-2xl mx-auto font-medium">Explore our full range of services tailored to empower your digital success across multiple domains.</p>
          <Link to="/services" className="inline-flex items-center justify-center px-10 py-4 border-2 border-[#3B82F6] text-[#3B82F6] font-semibold rounded-full hover:bg-[#3B82F6] hover:text-white transition-all">
            Explore All Services
          </Link>
        </div>
      </section>
    </div>
  );
};

export default ServiceDetail;
