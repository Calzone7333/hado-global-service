import React from "react";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock, Send, ArrowRight, MessageSquare, Globe } from "lucide-react";

const Contact: React.FC = () => {
  return (
    <div className="bg-white overflow-x-hidden font-sans">
      {/* ================= HERO SECTION ================= */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 bg-slate-900 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1423666639041-f56000c27a9a?auto=format&fit=crop&q=80&w=2000"
            alt="Contact Us"
            className="w-full h-full object-cover opacity-20 mix-blend-overlay"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-900/80 via-slate-900/60 to-slate-900"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl mx-auto"
          >
            <div className="flex items-center justify-center gap-3 mb-6">
              <span className="px-4 py-1.5 bg-gradient-to-r from-[#3B82F6] via-[#A855F7] to-[#EC4899] text-white text-[10px] sm:text-xs font-semibold uppercase rounded-full tracking-[0.2em] shadow-lg shadow-[#A855F7]/20">
                Contact Discovery
              </span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-heading font-semibold text-white leading-[1.1] mb-8 tracking-tight">
              Let's Connect and <br /> <span className="text-white">Build the Future.</span>
            </h1>
            <p className="text-lg sm:text-xl text-slate-300 mb-10 leading-relaxed font-medium opacity-90 max-w-2xl mx-auto">
              Whether you have a question, a project in mind, or just want to say hello, we're here to help you navigate your digital success.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ================= CONTACT SECTION ================= */}
      <section className="py-20 lg:py-32 bg-white relative">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-16">
            <div className="text-center">
              <h3 className="text-3xl sm:text-4xl font-heading font-semibold text-slate-900 mb-4 tracking-tight">Our Global Headquarters</h3>
              <p className="text-slate-500 font-medium text-lg">Reach out to us at our regional hubs.</p>
            </div>

            <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
              {/* India Office */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="p-8 rounded-[2.5rem] bg-white border border-slate-100 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.05)] group hover:-translate-y-2 transition-all"
              >
                <div className="flex justify-between items-start mb-8">
                  <div className="w-14 h-14 rounded-2xl bg-[#3B82F6]/10 flex items-center justify-center text-[#3B82F6] group-hover:bg-[#3B82F6] group-hover:text-white transition-all shadow-lg shadow-[#3B82F6]/5">
                    <MapPin size={28} />
                  </div>
                  <span className="text-[10px] font-semibold uppercase tracking-widest py-1.5 px-4 bg-slate-50 rounded-full text-slate-400 border border-slate-100">Main Office</span>
                </div>
                <h4 className="text-2xl font-heading font-semibold text-slate-900 mb-6">Chennai, India</h4>
                <ul className="space-y-5">
                  <li className="flex gap-4 text-slate-600 font-medium text-sm leading-relaxed">
                    <span className="text-slate-300 font-bold shrink-0">Addr:</span> 3/32, 1st Main Road, Ayyappa Nagar, Virugambakkam, Chennai-600092
                  </li>
                  <li className="flex gap-4 text-slate-600 font-medium text-sm">
                    <span className="text-slate-300 font-bold shrink-0">Call:</span> (+91) 987-654-3210
                  </li>
                  <li className="flex gap-4 text-slate-600 font-medium text-sm underline decoration-[#3B82F6]/30">
                    <span className="text-slate-300 font-bold shrink-0">Mail:</span> info@hado.co.in
                  </li>
                </ul>
              </motion.div>

              {/* US Office */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="p-8 rounded-[2.5rem] bg-white border border-slate-100 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.05)] group hover:-translate-y-2 transition-all"
              >
                <div className="flex justify-between items-start mb-8">
                  <div className="w-14 h-14 rounded-2xl bg-[#EC4899]/10 flex items-center justify-center text-[#EC4899] group-hover:bg-[#EC4899] group-hover:text-white transition-all shadow-lg shadow-[#EC4899]/5">
                    <Globe size={28} />
                  </div>
                  <span className="text-[10px] font-extrabold uppercase tracking-widest py-1.5 px-4 bg-slate-50 rounded-full text-slate-400 border border-slate-100">US Center</span>
                </div>
                <h4 className="text-2xl font-heading font-semibold text-slate-900 mb-6">California, USA</h4>
                <ul className="space-y-5">
                  <li className="flex gap-4 text-slate-600 font-medium text-sm leading-relaxed">
                    <span className="text-slate-300 font-bold shrink-0">Addr:</span> 710, Lakeway Drive, Sunnyvale, California-94087
                  </li>
                  <li className="flex gap-4 text-slate-600 font-medium text-sm">
                    <span className="text-slate-300 font-bold shrink-0">Call:</span> +1 510 945 9514
                  </li>
                  <li className="flex gap-4 text-slate-600 font-medium text-sm underline decoration-[#EC4899]/30">
                    <span className="text-slate-300 font-bold shrink-0">Mail:</span> info@hado.co.in
                  </li>
                </ul>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="bg-slate-900 p-10 rounded-[2.5rem] relative overflow-hidden group shadow-2xl"
            >
              <div className="absolute top-0 right-0 w-64 h-64 bg-[#3B82F6]/10 rounded-full blur-[80px] group-hover:bg-[#EC4899]/20 transition-all duration-1000"></div>
              <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left">
                <div>
                  <div className="flex items-center justify-center md:justify-start gap-3 mb-4">
                    <Clock className="text-[#3B82F6] h-6 w-6" />
                    <span className="text-[#3B82F6] text-xs font-semibold uppercase tracking-[.3em]">Operating Hours</span>
                  </div>
                  <p className="text-white text-2xl font-bold mb-2">Mon - Fri: 9:00 AM - 6:00 PM</p>
                  <p className="text-slate-400 font-medium max-w-sm">We are available during standard business hours across all regional headquarters.</p>
                </div>
                <a href="mailto:info@hado.co.in" className="inline-flex items-center justify-center px-8 py-4 bg-white text-slate-900 font-semibold rounded-2xl hover:bg-slate-100 transition-all shadow-xl group/btn">
                  Email Us Directly <ArrowRight className="ml-2 h-5 w-5 group-hover/btn:translate-x-1 transition-transform" />
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ================= MAP SECTION ================= */}
      <section className="pb-20 lg:pb-32 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto rounded-[3rem] overflow-hidden shadow-2xl border-4 border-slate-100 h-[400px] lg:h-[500px]">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3154.349963356347!2d-122.04082728468128!3d37.376184979832334!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x808fb5d39ffbbf2d%3A0x87b116c1be9d6971!2sSunnyvale%2C%20CA%2094087%2C%20USA!5e0!3m2!1sen!2sus!4v1699999999999!5m2!1sen!2sus"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen={true}
            loading="lazy"
            className="grayscale-[20%] hover:grayscale-0 transition-all duration-1000"
          ></iframe>
        </div>
      </section>
    </div>
  );
};

export default Contact;
