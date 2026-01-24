import { Mail, Phone, MapPin, Facebook, Twitter, Linkedin, Instagram, ArrowRight, Activity } from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => {

  const services = [
    { name: "Cloud Migration", href: "/services/cloud-migration" },
    { name: "Customer Support", href: "/services/customer-support" },
    { name: "Accounting", href: "/services/accounting-bookkeeping" },
    { name: "Payroll Services", href: "/services/payroll" },
    { name: "Recruitment", href: "/services/recruitment" },
    { name: "HR Solutions", href: "/services/hr" },
  ];

  const quickLinks = [
    { name: "Home", href: "/" },
    { name: "About Us", href: "/about" },
    { name: "Our Services", href: "/services" },
    { name: "Contact Us", href: "/contact" },
    { name: "Portfolio", href: "/portfolio" },
  ];

  return (
    <footer className="bg-slate-900 text-white pt-20 pb-10 relative overflow-hidden font-sans">
      {/* Decorative background elements - Hado Blue-Purple-Pink Theme */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#3B82F6]/10 rounded-full blur-[120px] -mr-64 -mt-64"></div>
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[#EC4899]/10 rounded-full blur-[100px] -ml-48 -mb-48"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">

          {/* Brand and Description */}
          <div className="space-y-6">
            <Link to="/" className="flex items-center group">
              <div className="w-12 h-12 bg-gradient-to-br from-[#3B82F6]/10 to-[#EC4899]/10 rounded-xl flex items-center justify-center mr-3 group-hover:rotate-12 transition-transform duration-300 border border-[#3B82F6]/20">
                {/* Replaced Icon with Activity or relevant Hado icon */}
                <img src="/assets/hado_global_services_logo.jpg" alt="Hado" className="w-full h-full object-cover rounded-xl opacity-80 group-hover:opacity-100 transition-opacity" onError={(e) => { e.currentTarget.style.display = 'none'; }} />
                <Activity className="text-[#3B82F6] h-7 w-7 absolute" style={{ opacity: 0 }} />
              </div>
              <span className="text-2xl font-bold">
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#3B82F6] via-[#A855F7] to-[#EC4899]">Hado Global Services</span>
              </span>
            </Link>
            <p className="text-gray-400 leading-relaxed max-w-xs text-sm">
              Empowering businesses through cutting-edge IT solutions, strategic consulting, and reliable outsourcing services tailored for growth.
            </p>
            <div className="flex space-x-4">
              {[Facebook, Twitter, Linkedin, Instagram].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-gradient-to-r hover:from-[#3B82F6] hover:via-[#A855F7] hover:to-[#EC4899] hover:text-white transition-all duration-300 border border-white/5 hover:border-transparent text-gray-400"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold mb-6 relative inline-block text-white">
              Quick Links
              <span className="absolute -bottom-2 left-0 w-8 h-1 bg-gradient-to-r from-[#3B82F6] via-[#A855F7] to-[#EC4899] rounded-full"></span>
            </h4>
            <ul className="space-y-4">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    className="text-gray-400 hover:text-[#A855F7] transition-colors duration-200 flex items-center group text-sm font-medium"
                  >
                    <span className="w-0 group-hover:w-4 transition-all duration-200 overflow-hidden text-[#EC4899] mr-0 group-hover:mr-2">
                      <ArrowRight size={14} />
                    </span>
                    <span>
                      {link.name}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-bold mb-6 relative inline-block text-white">
              Our Services
              <span className="absolute -bottom-2 left-0 w-8 h-1 bg-gradient-to-r from-[#3B82F6] via-[#A855F7] to-[#EC4899] rounded-full"></span>
            </h4>
            <ul className="space-y-4">
              {services.map((service) => (
                <li key={service.name}>
                  <Link
                    to={service.href}
                    className="text-gray-400 hover:text-[#A855F7] transition-colors duration-200 flex items-center group text-sm font-medium"
                  >
                    <span className="w-0 group-hover:w-4 transition-all duration-200 overflow-hidden text-[#EC4899] mr-0 group-hover:mr-2">
                      <ArrowRight size={14} />
                    </span>
                    <span>
                      {service.name}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-8">
            <div>
              <h4 className="text-lg font-bold mb-6 relative inline-block text-white">
                Contact Info
                <span className="absolute -bottom-2 left-0 w-8 h-1 bg-gradient-to-r from-[#3B82F6] via-[#A855F7] to-[#EC4899] rounded-full"></span>
              </h4>
              <div className="space-y-4">
                <a href="mailto:info@hado.co.in" className="flex items-start space-x-3 text-gray-400 group cursor-pointer hover:text-white transition-colors text-sm">
                  <Mail size={18} className="text-[#3B82F6] mt-0.5" />
                  <span>info@hado.co.in</span>
                </a>
                <div className="flex items-start space-x-3 text-gray-400 group cursor-pointer hover:text-white transition-colors text-sm">
                  <Phone size={18} className="text-[#3B82F6] mt-0.5" />
                  <span>+1 510 945 9514</span>
                </div>
                <div className="flex items-start space-x-3 text-gray-400 group cursor-pointer hover:text-white transition-colors text-sm">
                  <MapPin size={18} className="text-[#3B82F6] mt-0.5" />
                  <span>710, Lakeway Drive, Sunnyvale,<br />California-94087.</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/5 pt-10 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-500 font-medium tracking-wide">
          <p>© {new Date().getFullYear()} Hado Global Services. All rights reserved.</p>
          <div className="flex space-x-8">
            <Link to="/privacy" className="hover:text-[#EC4899] transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-[#EC4899] transition-colors">Terms of Service</Link>
            <Link to="#" className="hover:text-[#EC4899] transition-colors">Sitemap</Link>
          </div>
        </div>
      </div>

    </footer>
  );
};

export default Footer;
