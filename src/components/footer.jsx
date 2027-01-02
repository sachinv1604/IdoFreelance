import { Github, Linkedin, ArrowUpRight } from 'lucide-react';
import logoImg from '../assets/new_logo.png';

export default function Footer({ setView }) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#021D11] text-[#F7F8F5] border-t border-[#134A31] pt-16 pb-10 relative overflow-hidden">
      <div className="container mx-auto px-5 sm:px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-14">
          {/* Brand Info */}
          <div className="col-span-1 lg:col-span-1">
            <div className="inline-flex items-center bg-white rounded-2xl px-3.5 py-2 mb-5 shadow-sm">
              <img
                src={logoImg}
                alt="IedoFreelance Digital Services Agency"
                className="h-9 w-auto object-contain"
              />
            </div>
            <p className="text-[#EBF0E1]/70 text-sm leading-relaxed mb-6">
              AI-first digital services agency building AI video ads, 24/7 AI voice agents, WhatsApp chatbots, custom websites, and brand design.
            </p>
            <div className="flex gap-3">
              <a
                href="https://github.com/sachinv1604"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Github"
                className="w-10 h-10 rounded-full bg-[#042B1A] border border-[#134A31] flex items-center justify-center text-[#EBF0E1] hover:text-[#021D11] hover:bg-[#9CB354] hover:border-[#9CB354] transition-all"
              >
                <Github size={18} />
              </a>
              <a
                href="https://www.linkedin.com/in/sachin-vernekar-2b38ab289"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Linkedin"
                className="w-10 h-10 rounded-full bg-[#042B1A] border border-[#134A31] flex items-center justify-center text-[#EBF0E1] hover:text-[#021D11] hover:bg-[#9CB354] hover:border-[#9CB354] transition-all"
              >
                <Linkedin size={18} />
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-mono-tech text-[#9CB354] font-bold mb-5 uppercase tracking-wider text-xs">
              Services
            </h4>
            <ul className="space-y-3 text-sm">
              <li>
                <a href="#services" className="text-[#EBF0E1]/70 hover:text-white transition-colors">
                  AI Video &amp; Reels
                </a>
              </li>
              <li>
                <a href="#services" className="text-[#EBF0E1]/70 hover:text-white transition-colors">
                  AI Voice Agents &amp; Chatbots
                </a>
              </li>
              <li>
                <a href="#web-development" className="text-[#EBF0E1]/70 hover:text-white transition-colors">
                  Web Development
                </a>
              </li>
              <li>
                <a href="#graphic-designing" className="text-[#EBF0E1]/70 hover:text-white transition-colors">
                  Graphic Design &amp; Branding
                </a>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-mono-tech text-[#9CB354] font-bold mb-5 uppercase tracking-wider text-xs">
              Quick Links
            </h4>
            <ul className="space-y-3 text-sm">
              <li>
                <a href="#home" className="text-[#EBF0E1]/70 hover:text-white transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#graphic-designing" className="text-[#EBF0E1]/70 hover:text-white transition-colors">
                  Portfolio Gallery
                </a>
              </li>
              <li>
                <a href="#web-development" className="text-[#EBF0E1]/70 hover:text-white transition-colors">
                  Websites
                </a>
              </li>
              <li>
                <a href="#pricing" className="text-[#EBF0E1]/70 hover:text-white transition-colors">
                  Pricing Plans
                </a>
              </li>
              <li>
                <a href="#contact" className="text-[#EBF0E1]/70 hover:text-white transition-colors">
                  Contact &amp; Inquiry
                </a>
              </li>
            </ul>
          </div>

          {/* Direct Contact */}
          <div>
            <h4 className="font-mono-tech text-[#9CB354] font-bold mb-5 uppercase tracking-wider text-xs">
              Direct Contact
            </h4>
            <p className="text-[#EBF0E1]/70 text-sm mb-4">
              Have a quick question or looking for a custom quote?
            </p>
            <a
              href="https://wa.me/918762457716"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center justify-between w-full p-3.5 rounded-2xl bg-[#042B1A] border border-[#134A31] text-xs font-semibold text-white hover:bg-[#526E06] hover:border-[#9CB354] transition-all"
            >
              <span>Chat on WhatsApp</span>
              <ArrowUpRight size={15} className="text-[#9CB354] group-hover:text-white" />
            </a>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-[#134A31] pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs">
          <p className="text-[#EBF0E1]/60">
            &copy; {currentYear} Sachin N V &middot; <span className="text-white font-semibold">IedoFreelance</span>. All rights reserved.
          </p>
          <div className="flex gap-6">
            <button
              onClick={() => setView('privacy')}
              className="text-[#EBF0E1]/70 hover:text-[#9CB354] transition-colors cursor-pointer"
            >
              Privacy Policy
            </button>
            <button
              onClick={() => setView('terms')}
              className="text-[#EBF0E1]/70 hover:text-[#9CB354] transition-colors cursor-pointer"
            >
              Terms of Service
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
