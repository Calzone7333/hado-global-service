import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight, BarChart3, Users, Zap, Shield, Target,
  CheckCircle2, TrendingUp, Briefcase, Globe,
  Smartphone, Code, Activity, Layout
} from "lucide-react";
import { motion } from "framer-motion";

const Home: React.FC = () => {
  const [activeService, setActiveService] = useState<number>(0);

  const heroCards = [
    {
      icon: <Target className="text-white h-6 w-6" />,
      title: "Strategic Vision",
      desc: "We help you define a clear, strategic digital roadmap to navigate market complexities."
    },
    {
      icon: <Zap className="text-white h-6 w-6" />,
      title: "Impactful Solutions",
      desc: "Our custom software solutions are engineered to deliver measurable results and drive growth."
    },
    {
      icon: <Briefcase className="text-white h-6 w-6" />,
      title: "Focused Execution",
      desc: "With an agile and dedicated team, we execute projects efficiently ensuring timely delivery."
    },
  ];

  const servicesList = [
    "BPO & Customer Support",
    "Cloud & IT Solutions",
    "Finance & Accounting",
    "Geospatial Services",
    "HR & Recruitment"
  ];

  return (
    <div className="bg-white text-slate-800 overflow-x-hidden font-sans">

      {/* ================= HERO SECTION ================= */}
      <section className="relative lg:h-[90vh] min-h-[700px] lg:min-h-[850px] flex flex-col items-start bg-slate-900 overflow-visible pb-20 lg:pb-0">

        {/* Background Wrapper - CLIPS DECORATIONS BUT NOT CARDS */}
        <div className="absolute inset-0 overflow-hidden">
          {/* Background Image with Proper Overlay */}
          <div className="absolute inset-0 z-0">
            <img
              src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=2000"
              alt="Modern Office"
              className="w-full h-full object-cover opacity-60 mix-blend-overlay"
            />
            {/* Main Overlay Gradient - Darker on mobile for legibility */}
            <div className="absolute inset-0 bg-gradient-to-b lg:bg-gradient-to-r from-gray-900/60 via-gray-900/40 lg:from-gray-900/30 lg:via-gray-900/10 to-transparent"></div>

            {/* Geometric Chevron Design */}
            <div className="absolute top-0 right-0 w-1/4 h-full overflow-hidden pointer-events-none hidden lg:block z-0">
              {/* Back Layer */}
              <div
                className="absolute top-1/2 right-0 transform -translate-y-1/2 w-64 h-[90%] bg-gradient-to-b from-[#3B82F6]/5 to-[#A855F7]/10"
                style={{ clipPath: 'polygon(100% 0, 0 50%, 100% 100%)' }}
              ></div>
              {/* Front Layer */}
              <div
                className="absolute top-1/2 right-0 transform -translate-y-1/2 w-40 h-[60%] bg-gradient-to-bl from-[#EC4899]/20 to-[#A855F7]/20 backdrop-blur-[1px]"
                style={{ clipPath: 'polygon(100% 0, 0 50%, 100% 100%)' }}
              ></div>
            </div>
          </div>
        </div>

        {/* Hero Content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full pt-40 sm:pt-48 lg:pt-44 mb-12 lg:mb-0">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl text-white"
          >
            <div className="flex items-center gap-3 mb-6">
              <span className="px-4 py-1.5 bg-gradient-to-r from-[#3B82F6] via-[#A855F7] to-[#EC4899] text-white text-[10px] sm:text-xs font-semibold uppercase rounded-full tracking-[0.2em] shadow-lg shadow-[#A855F7]/20">
                Our Vision
              </span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-heading font-semibold leading-[1.1] mb-6 tracking-tight">
              Strategic Solutions for <br className="hidden sm:block" /> Your <span className="text-white">Global Success</span>
            </h1>

            <p className="text-base sm:text-xl text-slate-300 mb-8 lg:mb-10 leading-relaxed max-w-xl font-medium opacity-90">
              Unlock new possibilities with Hado Global Services. From world-class BPO to cutting-edge IT and Financial solutions, we build the foundation for your business to thrive in a digital-first world.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 sm:gap-5">
              <Link
                to="/contact"
                className="group relative inline-flex items-center justify-center px-7 py-3.5 sm:px-9 sm:py-4 text-sm font-semibold text-white bg-gradient-to-r from-[#3B82F6] via-[#A855F7] to-[#EC4899] rounded-full hover:opacity-90 transition-all shadow-xl shadow-[#3B82F6]/30 transform hover:-translate-y-1 overflow-hidden"
              >
                <span className="relative z-10 flex items-center">
                  Start Your Project <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </span>
                <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
              </Link>
              <Link
                to="/services"
                className="inline-flex items-center justify-center px-7 py-3.5 sm:px-9 sm:py-4 text-sm font-semibold text-white border-2 border-white/30 backdrop-blur-sm rounded-full hover:bg-white/10 transition-all hover:border-white/60 text-center"
              >
                Explore Our Services
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Bottom Overlapping Cards */}
        <div className="relative mt-12 lg:mt-0 lg:absolute lg:-bottom-24 left-0 right-0 z-20 px-4 w-full">
          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {heroCards.map((card, idx) => (
              <div key={idx} className="bg-white p-7 lg:p-10 rounded-[2rem] shadow-[0_30px_60px_-15px_rgba(0,0,0,0.1)] flex flex-col sm:flex-row items-center sm:items-start gap-6 group hover:-translate-y-2 transition-all duration-500 border border-slate-50 transform-gpu">
                <div className="w-16 h-16 rounded-2xl bg-[#0F172A] flex items-center justify-center shrink-0 shadow-lg shadow-slate-900/20 group-hover:bg-gradient-to-br group-hover:from-[#3B82F6] group-hover:to-[#EC4899] transition-all duration-500">
                  <div className="scale-110 text-white transition-transform group-hover:scale-125 duration-500">
                    {card.icon}
                  </div>
                </div>
                <div className="text-center sm:text-left">
                  <h3 className="text-xl font-semibold text-[#0F172A] mb-3 tracking-tight">{card.title}</h3>
                  <p className="text-sm font-medium text-slate-500 leading-relaxed opacity-80 group-hover:opacity-100 transition-opacity">
                    {card.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- TRUSTED SUPPORT / ABOUT SECTION --- */}
      <section className="relative pt-32 pb-20 lg:pt-52 lg:pb-24 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-slate-900">
          <div className="grid lg:grid-cols-2 gap-16 items-center">

            {/* Left Image Group */}
            <div className="relative">
              <div className="relative rounded-[2rem] overflow-hidden shadow-2xl z-10">
                <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1000&auto=format&fit=crop" alt="Trusted Support" className="w-full h-auto object-cover" />
              </div>

              {/* Floating Stats Card */}
              <div className="absolute top-10 -right-10 bg-white p-6 rounded-2xl shadow-2xl border border-gray-100 flex flex-col gap-2 animate-bounce-slow max-w-[200px] z-20 hidden lg:flex">
                <div className="text-xs text-slate-500 font-bold uppercase tracking-wider">Client Growth</div>
                <div className="text-2xl font-bold text-slate-800">250%</div>
                <div className="h-12 w-full flex items-end gap-1 mt-1">
                  {[30, 45, 25, 60, 40, 70, 50].map((h, i) => (
                    <div key={i} className="flex-1 bg-[#3B82F6]/10 rounded-t-sm" style={{ height: `${h}%` }}>
                      <div className="bg-gradient-to-t from-[#3B82F6] to-[#EC4899] w-full h-full opacity-40"></div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Content */}
            <div className="relative z-20">
              <div className="flex items-center gap-3 mb-4">
                <div className="h-[2px] w-6 bg-[#3B82F6]"></div>
                <span className="text-[#3B82F6] font-semibold uppercase tracking-wider text-sm">Our Trusted Support</span>
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-semibold text-slate-900 mb-6 lg:mb-8 leading-tight tracking-tight">
                Your Strategic Partner for Operational Excellence
              </h2>

              {/* Tabs */}
              <div className="flex flex-wrap gap-2.5 sm:gap-4 mb-6 sm:mb-8">
                {['Our Mission', 'Our Vision', 'Our History'].map((tab, i) => (
                  <button key={i} className={`px-5 py-2 sm:px-8 sm:py-3 rounded-full text-[10px] sm:text-sm font-semibold border transition-all ${i === 0 ? 'bg-gradient-to-r from-[#3B82F6] via-[#A855F7] to-[#EC4899] text-white border-transparent shadow-md' : 'bg-transparent text-slate-500 border-slate-200 hover:border-[#3B82F6] hover:text-[#3B82F6]'}`}>
                    {tab.toUpperCase()}
                  </button>
                ))}
              </div>

              <p className="text-sm sm:text-lg text-slate-500 mb-8 leading-relaxed font-medium">
                Hado Global Services provides specialized expertise across Finance, Legal, Healthcare, and IT sectors. We go beyond traditional outsourcing by offering strategic value, process optimization, and data-driven insights.
              </p>

              {/* Checklist */}
              <div className="grid grid-cols-2 gap-4 mb-10">
                {['Global Delivery Model', 'Domain Expertise', 'Data Security Compliance', 'Scalable Solutions'].map((item, i) => (
                  <div key={i} className="flex items-center gap-2 text-slate-700 font-semibold text-sm">
                    <CheckCircle2 size={16} className="text-[#3B82F6]" />
                    {item}
                  </div>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 sm:gap-8">
                <Link to="/about" className="inline-flex items-center justify-center px-6 py-3.5 sm:px-8 sm:py-4 bg-gradient-to-r from-[#3B82F6] via-[#A855F7] to-[#EC4899] text-white text-sm sm:text-base font-semibold rounded-full hover:opacity-90 transition-all shadow-lg hover:-translate-y-1">
                  Discover More <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full border border-slate-200 flex items-center justify-center text-[#3B82F6]">
                    <Smartphone size={20} />
                  </div>
                  <div>
                    <div className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider">Need Help?</div>
                    <div className="text-sm font-semibold text-slate-900">+1 510 945 9514</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- BEST INNOVATIVE SOLUTION (TABS) SECTION --- */}
      <section className="py-20 lg:py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="text-center mb-16">
            <div className="flex items-center justify-center gap-2 mb-4">
              <div className="h-[2px] w-8 bg-[#3B82F6]"></div>
              <span className="text-[#3B82F6] font-semibold uppercase tracking-wider text-xs">Our Best Services</span>
              <div className="h-[2px] w-8 bg-[#3B82F6]"></div>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-5xl font-heading font-semibold text-slate-900 leading-tight tracking-tight">
              Comprehensive Services for <br className="hidden sm:block" /> Your Business
            </h2>
          </div>

          <div className="bg-white rounded-[2rem] shadow-2xl overflow-hidden flex flex-col lg:flex-row min-h-[500px]">
            {/* Sidebar Menu */}
            <div className="lg:w-1/4 bg-slate-900 p-6 lg:p-10 flex flex-row lg:flex-col overflow-x-auto lg:overflow-x-visible items-center lg:items-stretch lg:justify-center gap-2 no-scrollbar scroll-smooth">
              {servicesList.map((item, i) => (
                <button
                  key={i}
                  onClick={() => setActiveService(i)}
                  className={`whitespace-nowrap lg:whitespace-normal text-left px-6 py-3 lg:py-4 rounded-full font-semibold text-xs lg:text-sm transition-all flex items-center justify-between group flex-shrink-0 lg:flex-shrink-1
                    ${activeService === i ? 'bg-gradient-to-r from-[#3B82F6] via-[#A855F7] to-[#EC4899] text-white shadow-lg shadow-[#3B82F6]/30' : 'text-slate-400 hover:text-white hover:bg-white/10'}`}
                >
                  {item}
                  <div className={`hidden lg:flex w-6 h-6 rounded-full bg-white text-[#3B82F6] items-center justify-center scale-90 transition-opacity ${activeService === i ? 'opacity-100' : 'opacity-0'}`}>
                    <ArrowRight size={14} className="-rotate-45" />
                  </div>
                </button>
              ))}
            </div>

            {/* Content Area */}
            <div className="lg:w-2/5 p-8 lg:p-12 flex flex-col justify-center bg-white relative">
              <div className="absolute top-0 right-0 p-10 opacity-5 pointer-events-none">
                <Activity size={100} />
              </div>

              <div className="relative z-10">
                <h3 className="text-xl sm:text-2xl font-semibold text-slate-800 mb-4 sm:mb-6">
                  {activeService === 0 ? "Elevate your customer experience with 24/7 global support." :
                    activeService === 1 ? "Modernize your infrastructure with secure cloud solutions." :
                      activeService === 2 ? "Streamline your financial operations with precision." :
                        activeService === 3 ? "Unlock insights with advanced location intelligence." :
                          "Build and manage high-performing global teams."}
                </h3>
                <p className="text-sm sm:text-base text-slate-500 mb-6 sm:mb-8 leading-relaxed font-medium">
                  {activeService === 0 ? "We provide multilingual customer support, technical assistance, and back-office operations to ensure your customers are always satisfied." :
                    activeService === 1 ? "From migration to management, our experts execute seamless cloud strategies that enhance scalability and reduce operational costs." :
                      activeService === 2 ? "Our expert accountants handle bookkeeping, payroll, and tax compliance, allowing you to focus on strategic business growth." :
                        activeService === 3 ? "We offer comprehensive GIS mapping, remote sensing, and spatial data analysis to drive informed decision-making." :
                          "Our recruitment and HR solutions help you find the right talent and manage the employee lifecycle efficiently."}
                </p>
                <div className="space-y-4 mb-10">
                  <div className="flex items-center gap-3">
                    <div className="bg-[#3B82F6]/10 rounded-full p-1"><CheckCircle2 size={14} className="text-[#3B82F6]" /></div>
                    <span className="text-sm font-semibold text-slate-700">Expert Consultancy</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="bg-[#3B82F6]/10 rounded-full p-1"><CheckCircle2 size={14} className="text-[#3B82F6]" /></div>
                    <span className="text-sm font-semibold text-slate-700">Scalable Solutions</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="bg-[#3B82F6]/10 rounded-full p-1"><CheckCircle2 size={14} className="text-[#3B82F6]" /></div>
                    <span className="text-sm font-semibold text-slate-700">Dedicated Support</span>
                  </div>
                </div>
                <Link to="/services" className="inline-flex items-center text-[#3B82F6] font-semibold uppercase text-xs tracking-widest hover:underline">
                  Learn More <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </div>
            </div>

            {/* Image Area */}
            <div className="lg:w-[35%] relative min-h-[300px] lg:min-h-0">
              <img
                src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2670&auto=format&fit=crop"
                alt="Service Detail"
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-l from-white/90 to-transparent lg:hidden"></div>
            </div>
          </div>
        </div>
      </section>

      {/* --- WHY CHOOSE OUR SERVICE SECTION (NEW) --- */}
      <section className="py-20 lg:py-24 bg-white text-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">

            <div className="relative">
              <div className="relative z-10 rounded-[2rem] overflow-hidden border-8 border-slate-50 shadow-2xl">
                <img src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=2000&auto=format&fit=crop" alt="Team" className="w-full h-full object-cover" />
              </div>
              <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-[#3B82F6] rounded-full blur-[80px] opacity-20"></div>
              <div className="absolute -top-10 -right-10 w-40 h-40 bg-[#EC4899] rounded-full blur-[80px] opacity-10"></div>
            </div>

            <div>
              <span className="text-[#3B82F6] font-semibold uppercase tracking-[0.2em] text-[10px] sm:text-sm mb-2 block">Why Choose Our Service</span>
              <h2 className="text-2xl sm:text-3xl lg:text-5xl font-heading font-semibold mb-6 sm:mb-8 leading-tight text-slate-900 tracking-tight">Proven Process for Innovation & Efficiency</h2>
              <p className="text-sm sm:text-lg text-slate-500 mb-8 sm:mb-10 leading-relaxed font-medium">
                Our proven process is designed to deliver innovation, efficiency, and a tangible return on your investment.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Feature 1 */}
                <div className="flex gap-4">
                  <div className="shrink-0 w-12 h-12 rounded-lg bg-[#3B82F6]/10 flex items-center justify-center text-[#3B82F6]">
                    <Target size={24} />
                  </div>
                  <div>
                    <h4 className="text-base sm:text-lg font-semibold mb-1.5 text-slate-900">Strategic Vision</h4>
                    <p className="text-[11px] sm:text-sm text-slate-600 leading-relaxed">We help you define a clear, strategic digital roadmap to navigate market complexities.</p>
                  </div>
                </div>
                {/* Feature 2 */}
                <div className="flex gap-4">
                  <div className="shrink-0 w-12 h-12 rounded-lg bg-[#3B82F6]/10 flex items-center justify-center text-[#3B82F6]">
                    <Zap size={24} />
                  </div>
                  <div>
                    <h4 className="text-base sm:text-lg font-extrabold mb-1.5 text-slate-900">Impactful Solutions</h4>
                    <p className="text-[11px] sm:text-sm text-slate-600 leading-relaxed">Our custom software solutions are engineered to deliver measurable results.</p>
                  </div>
                </div>
                {/* Feature 3 */}
                <div className="flex gap-4">
                  <div className="shrink-0 w-12 h-12 rounded-lg bg-[#3B82F6]/10 flex items-center justify-center text-[#3B82F6]">
                    <Briefcase size={24} />
                  </div>
                  <div>
                    <h4 className="text-base sm:text-lg font-extrabold mb-1.5 text-slate-900">Focused Execution</h4>
                    <p className="text-[11px] sm:text-sm text-slate-600 leading-relaxed">With an agile and dedicated team, we execute projects efficiently ensuring timely delivery.</p>
                  </div>
                </div>
                {/* Feature 4 */}
                <div className="flex gap-4">
                  <div className="shrink-0 w-12 h-12 rounded-lg bg-[#3B82F6]/10 flex items-center justify-center text-[#3B82F6]">
                    <TrendingUp size={24} />
                  </div>
                  <div>
                    <h4 className="text-base sm:text-lg font-extrabold mb-1.5 text-slate-900">Sustainable Growth</h4>
                    <p className="text-[11px] sm:text-sm text-slate-600 leading-relaxed">We build solutions that are scalable for your future growth and evolving business needs.</p>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* --- OUR IMPACT (STATS) SECTION --- */}
      <section className="py-20 bg-white text-slate-900 relative overflow-hidden">
        {/* Decor */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#3B82F6]/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#EC4899]/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-12 sm:mb-16 max-w-2xl mx-auto">
            <span className="text-[#3B82F6] font-semibold uppercase tracking-[0.2em] text-[10px] sm:text-sm mb-2 block">Our Impact</span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-heading font-semibold mb-6 tracking-tight leading-tight text-slate-900">A snapshot of our journey, achievements, and the milestones we’ve reached together.</h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
            <div className="text-center p-6 border border-slate-100 rounded-2xl bg-white shadow-sm hover:border-[#3B82F6]/50 transition-colors">
              <div className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-slate-900 mb-2">{new Date().getFullYear() - 2018}+</div>
              <div className="text-[#3B82F6] font-semibold text-[10px] sm:text-sm uppercase tracking-widest mb-2">Years Exp.</div>
              <p className="text-slate-400 text-xs">In the digital landscape</p>
            </div>
            <div className="text-center p-6 border border-slate-100 rounded-2xl bg-white shadow-sm hover:border-[#3B82F6]/50 transition-colors">
              <div className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 mb-2">100%</div>
              <div className="text-[#3B82F6] font-extrabold text-[10px] sm:text-sm uppercase tracking-widest mb-2">Satisfaction</div>
              <p className="text-slate-400 text-xs">Based on client feedback</p>
            </div>
            <div className="text-center p-6 border border-slate-100 rounded-2xl bg-white shadow-sm hover:border-[#3B82F6]/50 transition-colors">
              <div className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 mb-2">150+</div>
              <div className="text-[#3B82F6] font-extrabold text-[10px] sm:text-sm uppercase tracking-widest mb-2">Projects</div>
              <p className="text-slate-400 text-xs">Delivered globally</p>
            </div>
            <div className="text-center p-6 border border-slate-100 rounded-2xl bg-white shadow-sm hover:border-[#3B82F6]/50 transition-colors">
              <div className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 mb-2">4.9/5</div>
              <div className="text-[#3B82F6] font-extrabold text-[10px] sm:text-sm uppercase tracking-widest mb-2">Avg Rating</div>
              <p className="text-slate-400 text-xs">From our Clients</p>
            </div>
          </div>
        </div>
      </section>

      {/* --- CTA SECTION --- */}
      <section className="py-20 lg:py-24 bg-white relative">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl lg:text-6xl font-heading font-semibold text-slate-900 mb-6 tracking-tight leading-[1.1]">Let's build something <span className="text-slate-900">great, together.</span></h2>
          <p className="text-base sm:text-xl text-slate-500 mb-10 max-w-2xl mx-auto font-medium">
            Ready to take the next step? Contact us to schedule a free consultation and see how we can accelerate your digital journey.
          </p>
          <Link to="/contact" className="inline-flex items-center justify-center px-8 py-4 sm:px-10 sm:py-5 text-sm sm:text-base font-semibold text-white bg-gradient-to-r from-[#3B82F6] via-[#A855F7] to-[#EC4899] rounded-full hover:opacity-90 transition-all shadow-xl shadow-[#3B82F6]/30 transform hover:-translate-y-1">
            Contact Us <ArrowRight className="ml-2 h-4 w-4 sm:h-5 sm:w-5" />
          </Link>
        </div>
      </section>

    </div>
  );
};

export default Home;
