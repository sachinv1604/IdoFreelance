import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { LayoutGrid, DollarSign, Star, Mail, Phone, Menu, X, ArrowUpRight, Globe } from 'lucide-react';
import logoImg from '../assets/new_logo.png';

const navLinks = [
  { name: 'Services', href: '#services', id: 'services' },
  { name: 'Websites', href: '#web-development', id: 'web-development' },
  { name: 'Designs', href: '#graphic-designing', id: 'graphic-designing' },
  { name: 'Pricing', href: '#pricing', id: 'pricing' },
  { name: 'Contact', href: '#contact', id: 'contact' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('services');
  const [istTime, setIstTime] = useState('');

  useEffect(() => {
    const updateClock = () => {
      try {
        const now = new Date();
        const formatted = now.toLocaleTimeString('en-IN', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
        });
        setIstTime(formatted);
      } catch {
        setIstTime('LIVE');
      }
    };
    updateClock();
    const timer = setInterval(updateClock, 30000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
      const scrollPos = window.scrollY + 220;
      for (let i = navLinks.length - 1; i >= 0; i--) {
        const el = document.getElementById(navLinks[i].id);
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(navLinks[i].id);
          break;
        }
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <header className="fixed top-3.5 sm:top-5 left-1/2 -translate-x-1/2 z-50 w-[94%] max-w-6xl">
        <motion.div
          initial={{ y: -24, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="relative p-[8px] sm:p-[9px] rounded-none"
        >
          {/* Moving perimeter border with true transparent gap to the header */}
          <div
            aria-hidden="true"
            className="header-border-mask pointer-events-none absolute inset-0 overflow-hidden rounded-none"
          >
            <div
              className="header-moving-border absolute left-1/2 top-1/2 w-[180%] aspect-square"
              style={{
                background:
                  'conic-gradient(from 0deg, #072B17 0deg, #557D14 45deg, #93CE2B 85deg, #072B17 130deg, #072B17 180deg, #557D14 225deg, #93CE2B 265deg, #072B17 310deg, #072B17 360deg)',
              }}
            />
          </div>

          <nav
            className={`relative z-10 rounded-none px-4 sm:px-6 py-2.5 flex justify-between items-center backdrop-blur-xl transition-all duration-300 ${
              scrolled
                ? 'bg-white shadow-[0_14px_40px_-10px_rgba(7,43,23,0.2)]'
                : 'bg-white/95 shadow-[0_8px_24px_-8px_rgba(7,43,23,0.1)]'
            }`}
          >
          {/* Brand Logo */}
          <a href="#home" className="flex items-center gap-2 group shrink-0 pl-1 py-0.5">
            <img
              src={logoImg}
              alt="IdoFreelance Digital Services Agency"
              className="h-11 sm:h-12 md:h-14 w-auto object-contain transition-transform duration-300 group-hover:scale-[1.03]"
            />
          </a>

          {/* Desktop Navigation with Spring Layout Pill */}
          <div className="hidden lg:flex items-center gap-1 bg-[#EEF1EA]/80 border border-[#E0E5DA] rounded-full p-1">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setActiveSection(link.id)}
                  className={`relative px-4 py-1.5 rounded-full text-xs font-semibold transition-colors duration-200 ${
                    isActive ? 'text-white' : 'text-[#244030] hover:text-[#072B17]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-[#072B17] shadow-sm"
                    />
                  )}
                  <span className="relative z-10">{link.name}</span>
                </a>
              );
            })}
          </div>

          {/* Right Telemetry + CTA (Desktop) */}
          <div className="hidden md:flex items-center gap-3">
            <div className="hidden xl:flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#EEF1EA] border border-[#E0E5DA] text-[11px] font-mono-tech text-[#244030]">
              <span className="w-2 h-2 rounded-full bg-[#66941A] animate-pulse" />
              <span>IN · {istTime} IST</span>
            </div>

            <motion.a
              href={`https://wa.me/918762457716?text=${encodeURIComponent(
                "Hi Sachin, I'd like to hire you for a project. Can we talk?"
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="group bg-[#072B17] hover:bg-[#0C3B21] text-white pl-4 pr-2.5 py-2 rounded-full text-xs font-semibold transition-all inline-flex items-center gap-2.5 shadow-sm"
            >
              <span>Start Project</span>
              <span className="w-6 h-6 rounded-full bg-[#557D14] group-hover:bg-[#82B823] group-hover:text-[#072B17] text-white flex items-center justify-center transition-colors">
                <ArrowUpRight size={13} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </span>
            </motion.a>
          </div>

          {/* Mobile Menu Toggle Button */}
          <div className="lg:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-[#072B17] p-2 hover:bg-[#EEF1EA] rounded-full transition-colors cursor-pointer"
              aria-label={isOpen ? 'Close menu' : 'Open menu'}
            >
              {isOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
          </nav>
        </motion.div>
      </header>

      {/* Mobile Menu Dropdown & Full Backdrop */}
      <AnimatePresence>
        {isOpen && (
          <div className="lg:hidden fixed inset-0 z-50 pointer-events-auto">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 bg-[#041B0E]/40 backdrop-blur-sm"
              onClick={() => setIsOpen(false)}
            />

            <motion.div
              initial={{ opacity: 0, y: -16, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -16, scale: 0.96 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="relative mx-auto mt-20 w-[92%] max-w-sm rounded-3xl border border-[#CDD5C4] bg-white shadow-2xl p-5 overflow-hidden z-10"
            >
              <div className="flex items-center justify-between mb-4 pb-3 border-b border-[#EEF1EA]">
                <img
                  src={logoImg}
                  alt="IdoFreelance"
                  className="h-10 w-auto object-contain"
                />
                <div className="flex items-center gap-1.5 text-[11px] font-mono-tech text-[#557D14] bg-[#EDF5DE] px-2.5 py-1 rounded-full">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#557D14] animate-pulse" />
                  <span>ONLINE</span>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-2">
                {navLinks.map((link, idx) => {
                  const icon =
                    link.name === 'Services' ? (
                      <LayoutGrid size={15} />
                    ) : link.name === 'Designs' ? (
                      <Star size={15} />
                    ) : link.name === 'Websites' ? (
                      <Globe size={15} />
                    ) : link.name === 'Pricing' ? (
                      <DollarSign size={15} />
                    ) : (
                      <Mail size={15} />
                    );

                  return (
                    <motion.a
                      key={link.name}
                      href={link.href}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.04 }}
                      onClick={() => setIsOpen(false)}
                      className="flex items-center justify-between gap-3 rounded-2xl px-3.5 py-3 bg-[#F7F8F5] hover:bg-[#EDF5DE] transition-all group"
                    >
                      <span className="flex items-center gap-3">
                        <span className="w-8 h-8 rounded-xl bg-white border border-[#E0E5DA] flex items-center justify-center text-[#072B17] group-hover:border-[#557D14] transition-colors">
                          {icon}
                        </span>
                        <span className="text-sm font-semibold text-[#072B17]">{link.name}</span>
                      </span>
                      <span className="font-mono-tech text-[11px] text-[#78887E] group-hover:text-[#557D14]">
                        0{idx + 1} →
                      </span>
                    </motion.a>
                  );
                })}

                <a
                  href={`https://wa.me/918762457716?text=${encodeURIComponent(
                    "Hi Sachin, I'd like to hire you for a project. Can we talk?"
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setIsOpen(false)}
                  className="flex items-center justify-between gap-3 rounded-2xl px-4 py-3.5 bg-[#072B17] hover:bg-[#0C3B21] text-white font-semibold transition-all shadow-md mt-2"
                >
                  <span className="flex items-center gap-3">
                    <span className="w-8 h-8 rounded-xl bg-[#557D14] flex items-center justify-center">
                      <Phone size={15} />
                    </span>
                    <span className="text-sm">Start a Project</span>
                  </span>
                  <span className="text-xs text-[#82B823] font-mono-tech">WhatsApp →</span>
                </a>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
