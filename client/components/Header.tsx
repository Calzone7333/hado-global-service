import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, ChevronDown, ArrowRight, Activity, Globe, Shield, Cloud, Code, Briefcase, Users, Layout } from "lucide-react";
import { Button } from "@/components/ui/button";

type NavItem = {
  name: string;
  href: string;
  icon?: React.ReactNode;
};

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);
  const [isServicesDropdownOpen, setIsServicesDropdownOpen] = useState<boolean>(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setScrolled(currentScrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isMobileMenuOpen]);

  // Updated Navigation Order: Home, Services, About, Contact
  const navigation = [
    { name: "Home", href: "/" },
    { name: "Services", href: "/services" },
    { name: "About", href: "/about" },
    { name: "Contact", href: "/contact" },
  ];

  const services: NavItem[] = [
    { name: "Customer Support", href: "/services/customer-support", icon: <Users className="h-5 w-5 text-[#3B82F6]" /> },
    { name: "Cloud Migration", href: "/services/cloud-migration", icon: <Cloud className="h-5 w-5 text-[#3B82F6]" /> },
    { name: "Accounting & Bookkeeping", href: "/services/accounting-bookkeeping", icon: <Briefcase className="h-5 w-5 text-[#3B82F6]" /> },
    { name: "Payroll Services", href: "/services/payroll", icon: <Activity className="h-5 w-5 text-[#3B82F6]" /> },
    { name: "Geospatial Services", href: "/services/geospatial", icon: <Globe className="h-5 w-5 text-[#3B82F6]" /> },
    { name: "HR Solutions", href: "/services/hr", icon: <Users className="h-5 w-5 text-[#3B82F6]" /> },
    { name: "IT Consulting", href: "/services/consulting", icon: <Code className="h-5 w-5 text-[#3B82F6]" /> },
    { name: "Recruitment", href: "/services/recruitment", icon: <Briefcase className="h-5 w-5 text-[#3B82F6]" /> },
  ];

  const isActive = (href: string): boolean => location.pathname === href;

  // Determine text color based on scroll and location (Home generally has dark bg hero, others might be light)
  const isHome = location.pathname === "/";
  const textColorClass = (scrolled || !isHome) ? "text-slate-800" : "text-white";
  const hoverColorClass = (scrolled || !isHome) ? "hover:text-[#A855F7]" : "hover:text-[#A855F7]";

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-in-out ${scrolled || !isHome ? "bg-white/95 backdrop-blur-md shadow-sm" : "bg-transparent py-4"}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">

          {/* Logo & Branding */}
          {/* Logo & Branding */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 bg-gradient-to-br from-[#3B82F6]/10 to-[#EC4899]/10 rounded-full flex items-center justify-center border border-[#3B82F6]/20 group-hover:border-[#3B82F6] transition-colors duration-300">
              <img
                src="/assets/hado_global_services_logo.jpg"
                alt="Hado"
                className="w-full h-full object-cover rounded-full"
                onError={(e) => { e.currentTarget.style.display = "none"; }}
              />
              <Activity className="h-6 w-6 text-[#3B82F6] group-hover:text-[#EC4899] absolute transition-opacity duration-300 opacity-0 group-hover:opacity-100" />
            </div>
            <div className="flex flex-col">
              {/* BRAND TEXT UPDATED */}
              <span className={`text-[15px] xs:text-base sm:text-lg md:text-xl font-extrabold tracking-tight transition-colors leading-tight ${textColorClass}`}>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#3B82F6] via-[#A855F7] to-[#EC4899]">Hado Global Services</span>
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            {navigation.map((item) => (
              item.name === "Services" ? (
                <div
                  key={item.name}
                  className="relative group h-20 flex items-center"
                  onMouseEnter={() => setIsServicesDropdownOpen(true)}
                  onMouseLeave={() => setIsServicesDropdownOpen(false)}
                >
                  <button
                    className={`flex items-center text-sm font-bold uppercase tracking-wide transition-colors ${textColorClass} ${hoverColorClass} ${isServicesDropdownOpen ? "text-[#A855F7]" : ""}`}
                  >
                    {item.name}
                    <ChevronDown className={`ml-1 h-4 w-4 transition-transform duration-300 ${isServicesDropdownOpen ? "rotate-180" : ""}`} />
                  </button>

                  {/* Mega Menu Dropdown */}
                  <div
                    className={`absolute left-1/2 -translate-x-1/2 top-full w-[600px] bg-white border border-slate-100 rounded-xl shadow-2xl p-6 transform transition-all duration-300 origin-top
                               ${isServicesDropdownOpen ? "opacity-100 translate-y-0 visible" : "opacity-0 -translate-y-2 invisible"}`}
                  >
                    <div className="grid grid-cols-2 gap-4">
                      {services.map((service) => (
                        <Link
                          key={service.name}
                          to={service.href}
                          className="flex items-center p-3 rounded-lg hover:bg-[#3B82F6]/5 transition-colors group/item"
                          onClick={() => setIsServicesDropdownOpen(false)}
                        >
                          <div className="p-2 bg-white border border-slate-100 rounded-md shadow-sm mr-3 group-hover/item:border-[#3B82F6]/30 transition-colors">
                            <span className="text-[#3B82F6] group-hover/item:text-[#EC4899] transition-colors">{service.icon}</span>
                          </div>
                          <span className="text-sm font-bold text-slate-800 group-hover/item:text-[#A855F7] transition-colors">{service.name}</span>
                        </Link>
                      ))}
                    </div>
                    <div className="mt-4 pt-4 border-t border-slate-100 text-center">
                      <Link to="/services" className="text-xs font-bold text-[#A855F7] uppercase tracking-widest hover:underline flex items-center justify-center gap-1">
                        View All Services <ArrowRight className="w-3 h-3" />
                      </Link>
                    </div>
                  </div>
                </div>
              ) : (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`text-sm font-bold uppercase tracking-wide transition-colors ${isActive(item.href) ? "text-[#A855F7]" : textColorClass} ${hoverColorClass}`}
                >
                  {item.name}
                </Link>
              )
            ))}
          </nav>

          {/* CTA Button */}
          <div className="hidden lg:block">
            <Link to="/contact">
              <Button className="bg-gradient-to-r from-[#3B82F6] via-[#A855F7] to-[#EC4899] hover:opacity-90 text-white rounded-full px-6 py-2 shadow-lg shadow-[#3B82F6]/20 transition-all transform hover:-translate-y-0.5 font-bold text-sm border-0">
                Get Started
              </Button>
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className={`lg:hidden p-2 rounded-md ${textColorClass} hover:bg-black/5 transition-colors`}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 z-[60] transition-all duration-500 lg:hidden ${isMobileMenuOpen ? "visible" : "invisible"}`}
      >
        {/* Backdrop blur */}
        <div
          className={`absolute inset-0 bg-slate-900/40 backdrop-blur-sm transition-opacity duration-500 ${isMobileMenuOpen ? "opacity-100" : "opacity-0"}`}
          onClick={() => setIsMobileMenuOpen(false)}
        ></div>

        {/* Drawer content */}
        <div
          className={`absolute right-0 top-0 bottom-0 w-[85%] max-w-sm bg-white shadow-2xl transition-transform duration-500 flex flex-col ${isMobileMenuOpen ? "translate-x-0" : "translate-x-full"}`}
        >
          {/* Menu Header with Logo */}
          <div className="flex items-center justify-between p-6 border-b border-slate-50">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full overflow-hidden border border-[#3B82F6]/20">
                <img src="/assets/hado_global_services_logo.jpg" alt="Logo" className="w-full h-full object-cover" />
              </div>
              <span className="font-extrabold text-sm text-slate-900 uppercase tracking-tighter">Hado Global</span>
            </div>
            <button
              onClick={() => setIsMobileMenuOpen(false)}
              className="p-2 rounded-xl bg-slate-50 text-slate-900 border border-slate-100 shadow-sm hover:bg-slate-100 transition-all group"
            >
              <X className="w-5 h-5 group-hover:rotate-90 transition-transform duration-300" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto px-6 py-8 relative">
            {/* Subtle Background Pattern for Mobile Menu */}
            <div className="absolute inset-0 opacity-[0.02] pointer-events-none overflow-hidden">
              <div className="absolute top-[-10%] right-[-10%] w-[200px] h-[200px] bg-[#3B82F6] rounded-full blur-[80px]"></div>
              <div className="absolute bottom-[-10%] left-[-10%] w-[200px] h-[200px] bg-[#EC4899] rounded-full blur-[80px]"></div>
            </div>

            <nav className="flex flex-col space-y-8 relative z-10">
              {navigation.map((item) => (
                <div key={item.name}>
                  {item.name === "Services" ? (
                    <div className="space-y-6">
                      <div className="flex items-center gap-2">
                        <div className="h-[2px] w-8 bg-gradient-to-r from-[#3B82F6] to-[#EC4899] rounded-full"></div>
                        <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400">Our Expertise</div>
                      </div>
                      <div className="grid grid-cols-1 gap-3 pl-1">
                        {services.map((service) => (
                          <Link
                            key={service.name}
                            to={service.href}
                            className={`flex items-center gap-4 text-base font-bold transition-all p-3 rounded-2xl hover:bg-slate-50 border border-transparent hover:border-slate-100 ${isActive(service.href) ? "text-[#A855F7] bg-slate-50 border-slate-100" : "text-slate-700"}`}
                            onClick={() => setIsMobileMenuOpen(false)}
                          >
                            <div className="w-10 h-10 rounded-xl bg-white border border-slate-100 flex items-center justify-center text-[#3B82F6] shadow-sm">{service.icon}</div>
                            {service.name}
                          </Link>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <Link
                      to={item.href}
                      className={`flex items-center justify-between text-xl font-bold transition-all ${isActive(item.href) ? "text-[#A855F7]" : "text-slate-900"}`}
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      {item.name}
                      <ArrowRight className={`w-4 h-4 ${isActive(item.href) ? "text-[#A855F7]" : "text-slate-300"}`} />
                    </Link>
                  )}
                </div>
              ))}
            </nav>
          </div>

          <div className="p-6 border-t border-slate-50">
            <Link to="/contact" className="block" onClick={() => setIsMobileMenuOpen(false)} >
              <Button className="w-full bg-gradient-to-r from-[#3B82F6] via-[#A855F7] to-[#EC4899] hover:opacity-90 text-white h-14 text-lg font-bold rounded-2xl border-0 shadow-xl shadow-[#3B82F6]/20 transition-transform active:scale-[0.98]">
                Get Started Now
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
