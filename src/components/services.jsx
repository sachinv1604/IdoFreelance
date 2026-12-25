import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Video,
  Mic,
  Bot,
  Workflow,
  Wand2,
  Cpu,
  Layout,
  Megaphone,
  ArrowUpRight,
  CheckCircle2,
  Sparkles,
} from 'lucide-react';

function SpotlightCard({ children, className = '' }) {
  const [coords, setCoords] = useState({ x: 0, y: 0, active: false });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setCoords({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    });
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setCoords((c) => ({ ...c, active: false }))}
      className={`relative overflow-hidden ${className}`}
    >
      <div
        className="pointer-events-none absolute -inset-px transition-opacity duration-300"
        style={{
          opacity: coords.active ? 1 : 0,
          background: `radial-gradient(380px circle at ${coords.x}px ${coords.y}px, rgba(130, 184, 35, 0.16), transparent 65%)`,
        }}
      />
      <div className="relative z-10 h-full flex flex-col justify-between">{children}</div>
    </div>
  );
}

const aiServices = [
  {
    code: 'AI_01',
    icon: <Video size={20} />,
    title: 'AI Video & Reels Production',
    desc: 'Studio-grade generative brand commercials, product promos, AI spokesperson videos, and viral short-form reels.',
    badge: '4K · GEN VIDEO',
    widget: 'video',
  },
  {
    code: 'AI_02',
    icon: <Mic size={20} />,
    title: 'AI Voice Agents & Calling',
    desc: '24/7 human-like AI voice receptionists for inbound support, appointment booking, and automated outbound follow-ups.',
    badge: 'LOW LATENCY VOICE',
    widget: 'voice',
  },
  {
    code: 'AI_03',
    icon: <Bot size={20} />,
    title: 'WhatsApp & Web AI Chatbots',
    desc: 'Smart conversational agents trained on your catalog & FAQs to qualify leads and close inquiries automatically.',
    badge: '24/7 AUTO-REPLY',
    widget: 'chat',
  },
  {
    code: 'AI_04',
    icon: <Workflow size={20} />,
    title: 'AI Workflow Automation',
    desc: 'Connect CRM, WhatsApp, Google Sheets, and email so leads, invoices, and reminders run on autopilot.',
    badge: 'ZERO BUSYWORK',
    widget: 'flow',
  },
  {
    code: 'AI_05',
    icon: <Wand2 size={20} />,
    title: 'AI Product Visuals & Ads',
    desc: 'Photorealistic AI product shoots, ad variations, and social media creative packs produced in hours instead of weeks.',
    badge: 'BRAND CONSISTENT',
    widget: 'visual',
  },
  {
    code: 'AI_06',
    icon: <Cpu size={20} />,
    title: 'Custom AI Web Integrations',
    desc: 'Embed LLM search, smart quote calculators, and custom AI assistants directly into your business website.',
    badge: 'CUSTOM API',
    widget: 'api',
  },
];

function MiniWidget({ type }) {
  if (type === 'voice') {
    return (
      <div className="flex items-center justify-between gap-2 rounded-xl bg-[#041B0E] border border-[#144D2D] px-3 py-2.5 mt-4">
        <span className="font-mono-tech text-[10px] text-[#82B823]">VOICE_STREAM</span>
        <div className="flex items-center gap-1 h-4">
          {[0.4, 0.9, 0.6, 1, 0.5, 0.85, 0.35, 0.75].map((h, i) => (
            <motion.span
              key={i}
              animate={{ scaleY: [h, 0.25, h * 0.95, 0.35, h] }}
              transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.1, ease: 'easeInOut' }}
              className="w-1 h-full bg-[#82B823] rounded-full origin-center"
            />
          ))}
        </div>
      </div>
    );
  }
  if (type === 'video') {
    return (
      <div className="rounded-xl bg-[#041B0E] border border-[#144D2D] px-3 py-2.5 mt-4">
        <div className="flex items-center justify-between font-mono-tech text-[10px] text-[#EDF5DE]/80 mb-1.5">
          <span>TIMELINE // RENDER</span>
          <span className="text-[#82B823]">60 FPS</span>
        </div>
        <div className="h-1.5 w-full bg-[#0C3B21] rounded-full overflow-hidden">
          <motion.div
            animate={{ x: ['-100%', '100%'] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'linear' }}
            className="h-full w-1/2 bg-gradient-to-r from-transparent via-[#82B823] to-transparent rounded-full"
          />
        </div>
      </div>
    );
  }
  if (type === 'chat') {
    return (
      <div className="flex items-center justify-between gap-2 rounded-xl bg-[#041B0E] border border-[#144D2D] px-3 py-2.5 mt-4">
        <span className="font-mono-tech text-[10px] text-[#EDF5DE]/80">AGENT_STATUS</span>
        <div className="flex items-center gap-1.5">
          <span className="font-mono-tech text-[10px] text-[#82B823]">REPLYING</span>
          {[0, 1, 2].map((d) => (
            <motion.span
              key={d}
              animate={{ opacity: [0.2, 1, 0.2] }}
              transition={{ duration: 1, repeat: Infinity, delay: d * 0.2 }}
              className="w-1.5 h-1.5 rounded-full bg-[#82B823]"
            />
          ))}
        </div>
      </div>
    );
  }
  return (
    <div className="flex items-center justify-between gap-2 rounded-xl bg-[#041B0E] border border-[#144D2D] px-3 py-2.5 mt-4">
      <span className="font-mono-tech text-[10px] text-[#EDF5DE]/80">PIPELINE // ACTIVE</span>
      <span className="inline-flex items-center gap-1.5 font-mono-tech text-[10px] text-[#82B823]">
        <span className="w-1.5 h-1.5 rounded-full bg-[#82B823] animate-pulse" />
        READY
      </span>
    </div>
  );
}

export default function Services() {
  return (
    <section id="services" className="py-20 md:py-28 bg-[#F7F8F5] bg-tech-grid relative">
      <div className="container mx-auto px-5 sm:px-6">
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 max-w-6xl mx-auto">
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#072B17] text-[#82B823] font-mono-tech text-[11px] font-semibold mb-4"
            >
              <Sparkles size={12} />
              <span>[01] AI-FIRST SERVICES</span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="tracking-tight text-[#072B17]"
            >
              <span className="font-editorial italic text-4xl sm:text-5xl font-normal block leading-[1.08]">
                AI Systems, Web &amp; Design,
              </span>
              <span className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold block mt-1">
                Engineered for Growth.
              </span>
            </motion.h2>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-[#516358] text-sm sm:text-base max-w-md leading-relaxed"
          >
            Our core focus is deploying practical AI—from generative video ads and voice agents to full-stack websites and visual branding.
          </motion.p>
        </div>

        {/* Primary AI Services Showcase Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 max-w-6xl mx-auto mb-10">
          {aiServices.map((item, idx) => (
            <motion.div
              key={item.code}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              whileHover={{ y: -5 }}
            >
              <SpotlightCard className="h-full rounded-[26px] p-6 bg-[#072B17] text-white border border-[#144D2D] hover:border-[#82B823]/70 shadow-[0_18px_40px_-15px_rgba(7,43,23,0.4)] transition-all duration-300 group">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-5">
                    <div className="w-11 h-11 rounded-2xl bg-[#557D14] text-white flex items-center justify-center group-hover:bg-[#82B823] group-hover:text-[#072B17] transition-colors">
                      {item.icon}
                    </div>
                    <span className="font-mono-tech text-[10px] font-semibold px-2.5 py-1 rounded-full bg-[#0C3B21] text-[#82B823] border border-[#557D14]/40">
                      {item.code} // {item.badge}
                    </span>
                  </div>

                  <h3 className="font-display text-xl font-extrabold text-white mb-2.5">
                    {item.title}
                  </h3>
                  <p className="text-[#EDF5DE]/75 text-xs sm:text-sm leading-relaxed">
                    {item.desc}
                  </p>

                  <MiniWidget type={item.widget} />
                </div>

                <div className="mt-5 pt-4 border-t border-[#144D2D] flex items-center justify-between">
                  <a
                    href={`https://wa.me/918762457716?text=${encodeURIComponent(
                      `Hi Sachin, I'm interested in ${item.title} for my business.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#82B823] hover:text-white transition-colors"
                  >
                    <span>Get Started</span>
                    <ArrowUpRight size={14} />
                  </a>
                  <span className="font-mono-tech text-[10px] text-[#EDF5DE]/50">AI SUITE</span>
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>

        {/* Complementary Pillars: Web Development & Graphic Designs */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 max-w-6xl mx-auto">
          {/* Web Development */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            whileHover={{ y: -4 }}
          >
            <SpotlightCard className="h-full rounded-[26px] p-7 bg-white border border-[#CDD5C4] shadow-sm hover:border-[#557D14]/60 transition-all duration-300 group">
              <div>
                <div className="flex items-center justify-between gap-3 mb-5">
                  <div className="w-11 h-11 rounded-2xl bg-[#072B17] text-[#82B823] flex items-center justify-center">
                    <Layout size={20} />
                  </div>
                  <span className="font-mono-tech text-[10px] font-semibold px-3 py-1 rounded-full bg-[#EDF5DE] text-[#557D14]">
                    PILLAR_07 // WEB ENGINEERING
                  </span>
                </div>

                <h3 className="font-display text-2xl font-extrabold text-[#072B17] mb-2">
                  Web Development
                </h3>
                <p className="text-[#516358] text-sm leading-relaxed mb-5">
                  Fast, mobile-first landing pages and custom web applications built with React &amp; Tailwind to convert visitors into customers.
                </p>

                <div className="space-y-2 mb-6">
                  <div className="flex items-center gap-2 text-xs font-medium text-[#244030]">
                    <CheckCircle2 size={14} className="text-[#557D14]" />
                    <span>Responsive landing pages &amp; business portals</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs font-medium text-[#244030]">
                    <CheckCircle2 size={14} className="text-[#557D14]" />
                    <span>WhatsApp booking, AI chat &amp; Google Business SEO</span>
                  </div>
                </div>
              </div>

              <a
                href="#web-development"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#072B17] hover:bg-[#0C3B21] text-white font-semibold text-xs transition-all w-fit"
              >
                <span>Inspect Live Websites</span>
                <ArrowUpRight size={14} className="text-[#82B823]" />
              </a>
            </SpotlightCard>
          </motion.div>

          {/* Graphic Designs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.08 }}
            whileHover={{ y: -4 }}
          >
            <SpotlightCard className="h-full rounded-[26px] p-7 bg-white border border-[#CDD5C4] shadow-sm hover:border-[#557D14]/60 transition-all duration-300 group">
              <div>
                <div className="flex items-center justify-between gap-3 mb-5">
                  <div className="w-11 h-11 rounded-2xl bg-[#072B17] text-[#82B823] flex items-center justify-center">
                    <Megaphone size={20} />
                  </div>
                  <span className="font-mono-tech text-[10px] font-semibold px-3 py-1 rounded-full bg-[#EDF5DE] text-[#557D14]">
                    PILLAR_08 // VISUAL BRANDING
                  </span>
                </div>

                <h3 className="font-display text-2xl font-extrabold text-[#072B17] mb-2">
                  Graphic Designs
                </h3>
                <p className="text-[#516358] text-sm leading-relaxed mb-5">
                  Scroll-stopping promotional posters, festival campaigns, and brand identities crafted for both print and social media.
                </p>

                <div className="space-y-2 mb-6">
                  <div className="flex items-center gap-2 text-xs font-medium text-[#244030]">
                    <CheckCircle2 size={14} className="text-[#557D14]" />
                    <span>Promotional, event &amp; festival posters</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs font-medium text-[#244030]">
                    <CheckCircle2 size={14} className="text-[#557D14]" />
                    <span>150+ delivered designs for local &amp; growing brands</span>
                  </div>
                </div>
              </div>

              <a
                href="#graphic-designing"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#072B17] hover:bg-[#0C3B21] text-white font-semibold text-xs transition-all w-fit"
              >
                <span>Browse Poster Showcase</span>
                <ArrowUpRight size={14} className="text-[#82B823]" />
              </a>
            </SpotlightCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
