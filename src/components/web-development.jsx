import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Code, Globe, LayoutGrid, Rocket, ExternalLink } from 'lucide-react';

const websites = [
  {
    title: 'RENUKA TRADERS',
    category: 'Wholesale Garlic Trader',
    domain: 'renukatraders.com',
    status: 'LIVE',
    description:
      'A clean, professional website for wholesale garlic trading, connecting bulk agricultural buyers with trusted quality produce.',
    url: 'https://renukatraders.com/',
    tags: ['Wholesale Garlic', 'Agricultural Trading', 'B2B Business'],
    icon: <Globe size={19} />,
  },
  {
    title: 'LIC OBCEWA WEBSITE',
    category: 'Insurance Service',
    domain: 'licobcewa.in',
    status: 'LIVE',
    description:
      'A professional insurance service website providing policy information and easy customer interaction.',
    url: 'https://licobcewa.in/',
    tags: ['Professional', 'Insurance', 'Policy Info'],
    icon: <Globe size={19} />,
  },
  {
    title: 'BASU CAB SERVICE',
    category: 'Cab Service',
    domain: 'basucabservice.com',
    status: 'LIVE',
    description:
      'A local cab service website designed to improve bookings and provide clear service information.',
    url: 'https://basucabservice.com/',
    tags: ['Booking System', 'Local Service', 'Responsive'],
    icon: <Rocket size={19} />,
  },
  {
    title: 'RC TAX CONSULTANT',
    category: 'Tax Consulting',
    domain: 'weareat.online/rctaxconsultant',
    status: 'LIVE',
    description:
      'A clean and professional website for tax consulting services, focused on trust and client communication.',
    url: 'https://weareat.online/rctaxconsultant/',
    tags: ['Professional', 'Consulting', 'Trust-focused'],
    icon: <LayoutGrid size={19} />,
  },
  {
    title: 'WEB FINDER',
    category: 'Search Tool',
    domain: 'github.com/sachinv1604',
    status: 'SOURCE',
    description:
      'A simple web search tool that helps users quickly find and navigate useful websites with a clean interface.',
    url: 'https://github.com/sachinv1604/WEB_FINDER',
    tags: ['Search Tool', 'Clean UI', 'Navigation'],
    icon: <Code size={19} />,
  },
  {
    title: 'GOLDSMITH WEB',
    category: 'Premium Business',
    domain: 'github.com/sachinv1604',
    status: 'SOURCE',
    description:
      'A premium business website designed for showcasing jewelry products with elegant UI and smooth user experience.',
    url: 'https://github.com/sachinv1604/GOLDSMITH_WEB',
    tags: ['Elegant UI', 'Jewelry Showcase', 'Premium'],
    icon: <Globe size={19} />,
  },
  {
    title: 'EDUTRANS WEB',
    category: 'Student Transport',
    domain: 'github.com/sachinv1604',
    status: 'SOURCE',
    description:
      'A service-based website for student transport solutions, focusing on accessibility, clarity, and responsive design.',
    url: 'https://github.com/sachinv1604/edutrans_web',
    tags: ['Accessibility', 'Transport Solutions', 'Responsive'],
    icon: <Rocket size={19} />,
  },
];

const filters = ['ALL', 'LIVE', 'SOURCE'];

export default function WebDevelopment() {
  const [activeFilter, setActiveFilter] = useState('ALL');

  const filteredSites =
    activeFilter === 'ALL' ? websites : websites.filter((s) => s.status === activeFilter);

  return (
    <section
      id="web-development"
      className="py-20 md:py-28 bg-[#072B17] bg-tech-grid-dark text-[#F7F8F5] border-t border-[#144D2D] relative overflow-hidden"
    >
      {/* Ambient olive radial glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[720px] h-[340px] bg-radial from-[#82B823]/16 via-transparent to-transparent blur-3xl pointer-events-none" />

      <div className="container mx-auto px-5 sm:px-6 relative z-10 max-w-6xl">
        {/* Header + Interactive Filter Tabs */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#0C3B21] border border-[#144D2D] font-mono-tech text-[11px] font-semibold text-[#82B823] mb-4">
              <span>[02] BUILT FOR PERFORMANCE</span>
            </div>
            <motion.h2
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="tracking-tight"
            >
              <span className="font-editorial italic text-4xl sm:text-5xl font-normal text-[#EDF5DE] block">
                Engineered for Results &amp;
              </span>
              <span className="font-display font-extrabold text-3xl sm:text-5xl text-white block mt-1">
                Web Development Showcase
              </span>
            </motion.h2>
          </div>

          {/* Filter Pills with Spring layoutId */}
          <div className="inline-flex items-center gap-1 p-1 rounded-full bg-[#041B0E] border border-[#144D2D] self-start md:self-auto">
            {filters.map((f) => {
              const isActive = activeFilter === f;
              return (
                <button
                  key={f}
                  type="button"
                  onClick={() => setActiveFilter(f)}
                  className={`relative px-4 py-1.5 rounded-full font-mono-tech text-[11px] font-semibold transition-colors cursor-pointer ${
                    isActive ? 'text-[#072B17]' : 'text-[#EDF5DE]/70 hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="web-filter-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-[#82B823]"
                    />
                  )}
                  <span className="relative z-10">{f}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive Browser-Chrome Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredSites.map((site, index) => (
              <motion.article
                key={site.title}
                layout
                initial={{ opacity: 0, scale: 0.94, y: 18 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.35, delay: index * 0.04, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -6 }}
                className="group rounded-3xl border border-[#144D2D] hover:border-[#82B823]/70 bg-[#F7F8F5] text-[#072B17] overflow-hidden shadow-[0_20px_50px_-15px_rgba(0,0,0,0.5)] flex flex-col justify-between transition-colors duration-300"
              >
                <div>
                  {/* Browser-Chrome Top Bar */}
                  <div className="flex items-center justify-between px-4 py-2.5 bg-[#EEF1EA] border-b border-[#E0E5DA]">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#072B17]/30" />
                      <span className="w-2.5 h-2.5 rounded-full bg-[#557D14]/60" />
                      <span className="w-2.5 h-2.5 rounded-full bg-[#82B823]" />
                    </div>
                    <span className="font-mono-tech text-[10px] text-[#516358] truncate max-w-[155px]">
                      {site.domain}
                    </span>
                    <span
                      className={`font-mono-tech text-[9px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1 ${
                        site.status === 'LIVE'
                          ? 'bg-[#EDF5DE] text-[#557D14]'
                          : 'bg-[#072B17]/10 text-[#072B17]'
                      }`}
                    >
                      {site.status === 'LIVE' && (
                        <span className="w-1.5 h-1.5 rounded-full bg-[#557D14] animate-pulse" />
                      )}
                      {site.status}
                    </span>
                  </div>

                  <div className="p-6">
                    <div className="flex items-start justify-between gap-3">
                      <div className="w-10 h-10 rounded-xl bg-[#072B17] text-[#82B823] flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                        {site.icon}
                      </div>
                      <span className="font-mono-tech text-[10px] font-semibold text-[#557D14] bg-[#EDF5DE] border border-[#557D14]/20 px-2.5 py-1 rounded-full whitespace-nowrap">
                        {site.category}
                      </span>
                    </div>

                    <h3 className="font-display text-xl font-extrabold mt-4 text-[#072B17]">
                      {site.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-[#516358] mt-2 leading-relaxed line-clamp-3">
                      {site.description}
                    </p>

                    <div className="flex flex-wrap gap-1.5 mt-4">
                      {site.tags.map((tag) => (
                        <span
                          key={tag}
                          className="font-mono-tech text-[10px] font-medium text-[#244030] bg-[#EEF1EA] border border-[#E0E5DA] px-2.5 py-0.5 rounded-full"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-3 border-t border-[#E0E5DA] flex items-center justify-between">
                  <a
                    href={site.url}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="bg-[#072B17] hover:bg-[#557D14] text-white px-4 py-2 rounded-full text-xs font-semibold transition-all inline-flex items-center gap-1.5 shadow-xs"
                  >
                    <span>Visit Site</span>
                    <ExternalLink size={12} />
                  </a>
                  <span className="font-mono-tech text-[10px] text-[#78887E]">
                    0{index + 1} / 0{filteredSites.length}
                  </span>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
