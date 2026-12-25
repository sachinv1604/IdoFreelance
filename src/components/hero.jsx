import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Sparkles } from 'lucide-react';

const tickerItems = [
  'AI VIDEO PRODUCTION',
  'AI VOICE AGENTS',
  'WHATSAPP AI BOTS',
  'WORKFLOW AUTOMATION',
  'HIGH-CONVERTING WEBSITES',
  'BRAND IDENTITY & POSTERS',
  'CUSTOM AI INTEGRATIONS',
];

export default function Hero() {
  const canvasRef = useRef(null);

  // Interactive Neural Mesh & Signal Pulse Canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId;
    let width = (canvas.width = canvas.parentElement.offsetWidth);
    let height = (canvas.height = canvas.parentElement.offsetHeight);

    const handleResize = () => {
      if (!canvas.parentElement) return;
      width = canvas.width = canvas.parentElement.offsetWidth;
      height = canvas.height = canvas.parentElement.offsetHeight;
    };
    window.addEventListener('resize', handleResize);

    const pointer = { x: -9999, y: -9999, radius: 210 };
    const container = canvas.parentElement;

    const onMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
    };
    const onLeave = () => {
      pointer.x = -9999;
      pointer.y = -9999;
    };

    container.addEventListener('mousemove', onMove);
    container.addEventListener('mouseleave', onLeave);

    const NODE_COUNT = 46;
    const nodes = Array.from({ length: NODE_COUNT }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.45,
      vy: (Math.random() - 0.5) * 0.45,
      r: Math.random() * 1.8 + 1.4,
      pulse: Math.random() * Math.PI * 2,
    }));

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        n.x += n.vx;
        n.y += n.vy;
        n.pulse += 0.03;

        if (n.x < 0 || n.x > width) n.vx *= -1;
        if (n.y < 0 || n.y > height) n.vy *= -1;

        // Gentle magnetic pull toward cursor
        const dxP = pointer.x - n.x;
        const dyP = pointer.y - n.y;
        const distP = Math.sqrt(dxP * dxP + dyP * dyP);
        if (distP < pointer.radius && distP > 1) {
          n.x += (dxP / distP) * 0.65;
          n.y += (dyP / distP) * 0.65;
        }

        // Draw connections to nearby nodes
        for (let j = i + 1; j < nodes.length; j++) {
          const m = nodes[j];
          const dx = m.x - n.x;
          const dy = m.y - n.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 145) {
            const alpha = (1 - dist / 145) * 0.22;
            const nearPointer = distP < pointer.radius;
            ctx.strokeStyle = nearPointer
              ? `rgba(85, 125, 20, ${alpha * 2.1})`
              : `rgba(7, 43, 23, ${alpha})`;
            ctx.lineWidth = nearPointer ? 1.25 : 0.85;
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(m.x, m.y);
            ctx.stroke();
          }
        }

        // Draw node
        const active = distP < pointer.radius;
        const glow = 0.5 + 0.5 * Math.sin(n.pulse);
        ctx.fillStyle = active
          ? `rgba(130, 184, 35, ${0.65 + glow * 0.35})`
          : `rgba(7, 43, 23, ${0.22 + glow * 0.15})`;
        ctx.beginPath();
        ctx.arc(n.x, n.y, active ? n.r * 1.55 : n.r, 0, Math.PI * 2);
        ctx.fill();
      }

      animId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
      container.removeEventListener('mousemove', onMove);
      container.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  return (
    <section
      id="home"
      className="relative pt-32 sm:pt-40 pb-0 overflow-hidden bg-[#F7F8F5] border-b border-[#E0E5DA]"
    >
      {/* Interactive Neural Mesh Canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none z-0"
      />

      {/* Subtle architectural radial glow */}
      <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[760px] h-[440px] bg-radial from-[#82B823]/16 via-[#557D14]/6 to-transparent blur-3xl pointer-events-none" />

      <div className="container mx-auto px-5 sm:px-6 relative z-10 pb-20 md:pb-28">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#072B17] text-white shadow-sm mb-7"
          >
            <Sparkles size={13} className="text-[#82B823] animate-pulse" />
            <span className="font-mono-tech text-[11px] font-semibold tracking-wider uppercase">
              AI-First Digital Services Agency
            </span>
          </motion.div>

          <h1 className="tracking-tight text-[#072B17]">
            <span className="block overflow-hidden">
              <motion.span
                initial={{ y: '110%', skewY: 2 }}
                animate={{ y: 0, skewY: 0 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="block font-display text-4xl sm:text-4xl md:text-6xl font-bold leading-[1.06] tracking-tight text-[#072B17]"
              >
                Intelligent Systems,
              </motion.span>
            </span>

            <span className="block overflow-hidden mt-1.5">
              <motion.span
                initial={{ y: '110%', skewY: 2 }}
                animate={{ y: 0, skewY: 0 }}
                transition={{ duration: 0.8, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
                className="block font-display text-4xl sm:text-4xl md:text-5xl font-extrabold leading-[1.06] tracking-tight"
              >
                Built for{' '}
                <span className="text-[#557D14] relative inline-block">
                  Scale.
                  <motion.svg
                    viewBox="0 0 220 14"
                    fill="none"
                    className="absolute -bottom-1.5 left-0 w-full h-3 text-[#82B823]"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 1 }}
                    transition={{ duration: 0.9, delay: 0.55, ease: 'easeOut' }}
                  >
                    <motion.path
                      d="M3 10.5C58 3.5 142 2.5 217 8.5"
                      stroke="currentColor"
                      strokeWidth="4"
                      strokeLinecap="round"
                    />
                  </motion.svg>
                </span>
              </motion.span>
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.28 }}
            className="text-base sm:text-lg md:text-xl text-[#516358] mt-7 max-w-2xl mx-auto leading-relaxed"
          >
            From <span className="text-[#072B17] font-semibold">AI Video Ads</span> &amp;{' '}
            <span className="text-[#072B17] font-semibold">24/7 AI Voice Agents</span> to{' '}
            <span className="text-[#072B17] font-semibold">high-converting websites</span> and brand
            design — we engineer modern growth for ambitious businesses.
          </motion.p>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.38 }}
            className="flex flex-wrap items-center justify-center gap-3.5 mt-9"
          >
            <motion.a
              href="#services"
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="group px-7 py-3.5 rounded-full bg-[#072B17] hover:bg-[#0C3B21] text-white font-semibold text-sm inline-flex items-center gap-3 shadow-[0_14px_30px_-8px_rgba(7,43,23,0.45)] transition-all"
            >
              <span>Explore AI &amp; Digital Services</span>
              <span className="w-6 h-6 rounded-full bg-[#557D14] group-hover:bg-[#82B823] group-hover:text-[#072B17] flex items-center justify-center transition-colors">
                <ArrowUpRight size={14} />
              </span>
            </motion.a>

            <motion.a
              href={`https://wa.me/918762457716?text=${encodeURIComponent(
                "Hi Sachin, I'd like to talk about AI & digital services for my business."
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="px-7 py-3.5 rounded-full bg-white hover:bg-[#EDF5DE] text-[#072B17] border border-[#CDD5C4] hover:border-[#557D14] font-semibold text-sm inline-flex items-center gap-2 transition-all shadow-xs"
            >
              <span>Book a Discovery Chat</span>
            </motion.a>
          </motion.div>

          {/* Studio Telemetry Metrics */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.48 }}
            className="mt-14 pt-8 border-t border-[#E0E5DA] grid grid-cols-3 gap-4 max-w-xl mx-auto"
          >
            <div>
              <p className="font-display text-2xl sm:text-4xl font-extrabold text-[#557D14]">AI-First</p>
              <p className="font-mono-tech text-[11px] text-[#516358] uppercase tracking-wider mt-1">
                Video, Voice &amp; Bots
              </p>
            </div>
            <div>
              <p className="font-display text-2xl sm:text-4xl font-extrabold text-[#072B17]">150+</p>
              <p className="font-mono-tech text-[11px] text-[#516358] uppercase tracking-wider mt-1">
                Creative Assets
              </p>
            </div>
            <div>
              <p className="font-display text-2xl sm:text-4xl font-extrabold text-[#072B17]">7+</p>
              <p className="font-mono-tech text-[11px] text-[#516358] uppercase tracking-wider mt-1">
                Live Web Apps
              </p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Kinetic Ticker Strip */}
      <div className="bg-[#072B17] text-[#F7F8F5] py-3.5 border-y border-[#144D2D] relative z-10">
        <div className="marquee">
          <div className="marquee-track items-center gap-8">
            {[...tickerItems, ...tickerItems, ...tickerItems].map((item, idx) => (
              <div key={idx} className="flex items-center gap-8 shrink-0">
                <span className="font-mono-tech text-xs font-semibold tracking-[0.18em] text-[#EDF5DE]">
                  {item}
                </span>
                <span className="w-2 h-2 rounded-full bg-[#82B823]" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
