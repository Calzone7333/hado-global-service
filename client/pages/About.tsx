import React from "react";
import { motion } from "framer-motion";
import { Users, Target, Award, Briefcase, Calendar, Globe, CheckCircle2, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const About: React.FC = () => {
  const stats = [
    { label: "Successful Projects", value: "150+" },
    { label: "Expert Professionals", value: "200+" },
    { label: "Global Presence", value: "5+" },
    { label: "Client Satisfaction", value: "100%" },
  ];

  return (
    <div className="bg-white overflow-x-hidden font-sans">
      {/* ================= HERO SECTION ================= */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 bg-slate-900 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=2000"
            alt="Team Working"
            className="w-full h-full object-cover opacity-30 mix-blend-overlay"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-900/80 via-slate-900/60 to-slate-900"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >
            <div className="flex items-center gap-3 mb-6">
              <span className="px-4 py-1.5 bg-gradient-to-r from-[#3B82F6] via-[#A855F7] to-[#EC4899] text-white text-[10px] sm:text-xs font-semibold uppercase rounded-full tracking-[0.2em] shadow-lg shadow-[#A855F7]/20">
                About Hado Global
              </span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-heading font-semibold text-white leading-[1.1] mb-8 tracking-tight">
              Driving Innovation Through <span className="text-white">Deep Expertise.</span>
            </h1>
            <p className="text-lg sm:text-xl text-slate-300 mb-10 leading-relaxed font-medium opacity-90">
              Since 2018, Hado Global Services has been the bridge between visionary businesses and world-class technical talent, specializing in IT, Finance, and Legal sectors.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ================= STORY SECTION ================= */}
      <section className="py-20 lg:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="h-[2px] w-8 bg-[#3B82F6]"></div>
                <span className="text-[#3B82F6] font-semibold uppercase tracking-widest text-xs">Our Journey</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-heading font-semibold text-slate-900 mb-8 leading-tight tracking-tight">
                Empowering Businesses Across the Globe Since 2018
              </h2>
              <p className="text-slate-600 mb-6 text-lg leading-relaxed font-medium">
                Hado Global Services LLC was founded with a clear mission: to solve complex staffing and operational challenges for modern enterprises. We started by connecting top-tier IT professionals with roles in the US and have since expanded into a global powerhouse.
              </p>
              <p className="text-slate-500 mb-10 leading-relaxed">
                Today, we serve Fortune 500 companies and agile startups alike, offering everything from Cloud migration to high-end BPO and Financial consultancy. Our strength lies in our people and our commitment to precision.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {['Agile Methodologies', 'Domain Expertise', 'Quality First', 'Global Network'].map((feature, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="bg-[#3B82F6]/10 rounded-full p-1"><CheckCircle2 size={16} className="text-[#3B82F6]" /></div>
                    <span className="text-sm font-semibold text-slate-800">{feature}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="relative rounded-[2rem] overflow-hidden shadow-2xl z-10 border-8 border-slate-50">
                <img src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&q=80&w=1000" alt="Our Team" className="w-full h-full object-cover" />
              </div>
              <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-[#3B82F6]/10 rounded-full blur-3xl z-0"></div>
              <div className="absolute top-10 -left-10 w-48 h-48 bg-[#EC4899]/10 rounded-full blur-2xl z-0 animate-pulse"></div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ================= VALUES SECTION ================= */}
      <section className="py-20 lg:py-32 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <span className="text-[#3B82F6] font-semibold uppercase tracking-[0.2em] text-[10px] sm:text-sm mb-2 block">Our Core Principles</span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-semibold text-slate-900 tracking-tight">The Values That Define Us</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
            {[
              {
                icon: <Target className="w-8 h-8" />,
                title: "Client-Centric",
                desc: "We prioritize your business goals above all else, ensuring every solution delivers measurable impact."
              },
              {
                icon: <Award className="w-8 h-8" />,
                title: "Excellence",
                desc: "We never settle for good enough. We strive for excellence in every project we undertake."
              },
              {
                icon: <Globe className="w-8 h-8" />,
                title: "Global Vision",
                desc: "Our solutions are built for a connected world, leveraging global talent to solve local challenges."
              },
            ].map((value, idx) => (
              <motion.div
                key={idx}
                whileHover={{ y: -10 }}
                className="bg-white p-10 rounded-[2rem] shadow-[0_20px_40px_-15px_rgba(0,0,0,0.05)] border border-slate-100 group transition-all"
              >
                <div className="w-16 h-16 rounded-2xl bg-[#0F172A] flex items-center justify-center text-white mb-8 group-hover:bg-gradient-to-br group-hover:from-[#3B82F6] group-hover:to-[#EC4899] transition-all duration-500 shadow-xl shadow-slate-900/10">
                  {value.icon}
                </div>
                <h3 className="text-2xl font-semibold text-slate-900 mb-4">{value.title}</h3>
                <p className="text-slate-500 font-medium leading-relaxed">
                  {value.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= STATS SECTION ================= */}
      <section className="py-20 lg:py-32 bg-slate-900 text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#3B82F6]/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 text-center">
            {stats.map((stat, i) => (
              <div key={i}>
                <div className="text-4xl lg:text-6xl font-heading font-semibold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-[#3B82F6] via-[#A855F7] to-[#EC4899]">
                  {stat.value}
                </div>
                <div className="text-[#3B82F6] text-xs sm:text-sm font-semibold uppercase tracking-widest">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= CTA SECTION ================= */}
      <section className="py-20 lg:py-32 bg-white text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-5xl font-heading font-semibold text-slate-900 mb-8 leading-tight tracking-tight">Ready to join forces for your <br /> <span className="text-slate-900">next big project?</span></h2>
          <div className="flex flex-col sm:flex-row gap-5 justify-center">
            <Link to="/contact" className="inline-flex items-center justify-center px-10 py-4 bg-gradient-to-r from-[#3B82F6] via-[#A855F7] to-[#EC4899] text-white font-semibold rounded-full hover:opacity-90 transition-all shadow-xl shadow-[#3B82F6]/30 transform hover:-translate-y-1">
              Contact Us Now <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
            <Link to="/services" className="inline-flex items-center justify-center px-10 py-4 border-2 border-slate-200 text-slate-700 font-semibold rounded-full hover:bg-slate-50 transition-all">
              Our Services
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;