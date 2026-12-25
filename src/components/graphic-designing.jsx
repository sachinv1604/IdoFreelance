import { useRef, useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Sparkles, Maximize2, X } from 'lucide-react';

// Use Vite's glob import to get all the graphic design images at once
const images = import.meta.glob('../assets/poster-*.jpeg', { eager: true, import: 'default' });
const sortedPaths = Object.keys(images).sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));
const photoUrls = sortedPaths.map((path) => images[path]);

const photos = photoUrls.map((src, i) => ({
  id: i + 1,
  src,
}));

export default function GraphicDesigning() {
  const scrollerRef = useRef(null);
  const [selectedIndex, setSelectedIndex] = useState(null);

  const scrollByCards = (direction) => {
    const el = scrollerRef.current;
    if (!el) return;
    el.scrollBy({ left: direction * 460, behavior: 'smooth' });
  };

  // Keyboard navigation inside lightbox modal
  useEffect(() => {
    if (selectedIndex === null) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedIndex(null);
      if (e.key === 'ArrowRight') setSelectedIndex((prev) => (prev + 1) % photos.length);
      if (e.key === 'ArrowLeft') setSelectedIndex((prev) => (prev - 1 + photos.length) % photos.length);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedIndex]);

  return (
    <section id="graphic-designing" className="py-20 md:py-28 bg-[#EEF1EA] border-t border-[#E0E5DA] overflow-hidden">
      <div className="container mx-auto px-5 sm:px-6 max-w-6xl">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-[#CDD5C4] font-mono-tech text-[11px] font-semibold text-[#557D14] mb-3">
              <Sparkles size={12} />
              <span>[03] VISUAL ARCHIVE · {photos.length} DESIGNS</span>
            </div>
            <h2 className="tracking-tight text-[#072B17]">
              <span className="font-editorial italic text-4xl sm:text-5xl font-normal">
                Visual Identity &amp;{' '}
              </span>
              <span className="font-display text-3xl sm:text-5xl font-extrabold">
                Poster Showcase
              </span>
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <span className="hidden sm:inline font-mono-tech text-[11px] text-[#516358] mr-2">
              Click any poster to inspect
            </span>
            <button
              type="button"
              onClick={() => scrollByCards(-1)}
              className="w-10 h-10 rounded-full flex items-center justify-center bg-white border border-[#CDD5C4] hover:bg-[#072B17] hover:text-white hover:border-[#072B17] text-[#072B17] transition-all shadow-xs cursor-pointer"
              aria-label="Scroll left"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              onClick={() => scrollByCards(1)}
              className="w-10 h-10 rounded-full flex items-center justify-center bg-white border border-[#CDD5C4] hover:bg-[#072B17] hover:text-white hover:border-[#072B17] text-[#072B17] transition-all shadow-xs cursor-pointer"
              aria-label="Scroll right"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        {/* Interactive Smooth Carousel */}
        <div
          ref={scrollerRef}
          className="trendy-scrollbar overflow-x-auto flex gap-5 sm:gap-6 pb-6 pt-2 snap-x snap-mandatory"
        >
          {photos.map((photo, idx) => (
            <motion.button
              key={photo.id}
              type="button"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: Math.min(idx * 0.03, 0.25) }}
              whileHover={{ y: -6 }}
              onClick={() => setSelectedIndex(idx)}
              className="snap-start group relative h-[320px] sm:h-[380px] aspect-square flex-none rounded-3xl overflow-hidden border border-[#CDD5C4] bg-white shadow-md hover:shadow-xl hover:border-[#557D14] transition-all duration-300 cursor-pointer text-left"
            >
              <img
                src={photo.src}
                alt={`Poster design ${photo.id}`}
                loading="lazy"
                className="w-full h-full object-cover block transition-transform duration-500 group-hover:scale-105"
              />

              {/* Top-left index tag */}
              <span className="absolute top-3 left-3 font-mono-tech text-[10px] font-semibold px-2.5 py-1 rounded-full bg-[#072B17]/85 text-white backdrop-blur-md border border-white/15">
                {String(photo.id).padStart(2, '0')} / {photos.length}
              </span>

              {/* Hover inspect overlay */}
              <div className="absolute inset-0 bg-[#041B0E]/35 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center">
                <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white text-[#072B17] text-xs font-bold shadow-lg transform translate-y-2 group-hover:translate-y-0 transition-transform">
                  <Maximize2 size={13} className="text-[#557D14]" />
                  Inspect
                </span>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Fullscreen Lightbox Modal */}
      <AnimatePresence>
        {selectedIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] bg-[#041B0E]/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
            onClick={() => setSelectedIndex(null)}
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-3xl w-full flex flex-col items-center"
            >
              <div className="w-full flex items-center justify-between text-white mb-3 px-1">
                <span className="font-mono-tech text-xs text-[#82B823]">
                  DESIGN_{String(selectedIndex + 1).padStart(2, '0')} // {photos.length}
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedIndex(null)}
                  className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors cursor-pointer"
                  aria-label="Close preview"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="relative w-full max-h-[78vh] rounded-2xl overflow-hidden border border-[#144D2D] bg-[#072B17] shadow-2xl flex items-center justify-center">
                <img
                  src={photos[selectedIndex].src}
                  alt={`Poster design ${selectedIndex + 1}`}
                  className="max-h-[78vh] w-auto object-contain"
                />
              </div>

              <div className="flex items-center gap-3 mt-4">
                <button
                  type="button"
                  onClick={() => setSelectedIndex((selectedIndex - 1 + photos.length) % photos.length)}
                  className="px-4 py-2 rounded-full bg-white/10 hover:bg-[#557D14] text-white text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <ChevronLeft size={15} /> Prev
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedIndex((selectedIndex + 1) % photos.length)}
                  className="px-4 py-2 rounded-full bg-white/10 hover:bg-[#557D14] text-white text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  Next <ChevronRight size={15} />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
