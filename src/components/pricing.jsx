import { motion } from 'framer-motion';
import { Check, ArrowUpRight, ShieldCheck, Sparkles } from 'lucide-react';

const plans = [
  {
    name: 'AI Video Starter',
    code: 'TIER_01',
    price: '₹799',
    marketPrice: '₹1,499',
    description: 'Best for startups & creators launching high-converting AI video ads and product visuals.',
    features: [
      '2 AI Video / Reel Promo Ads',
      'AI-generated product & ad visuals',
      'AI script & voiceover production',
      '3 Revisions included',
    ],
    popular: false,
  },
  {
    name: 'AI Bot & Automation',
    code: 'TIER_02',
    price: '₹1,999',
    marketPrice: '₹3,999',
    description: 'Great for businesses automating customer replies and lead capture on WhatsApp.',
    features: [
      'WhatsApp or Web AI Chatbot Setup',
      'Trained on your catalog & FAQs',
      'Auto lead capture to Google Sheets',
      '2 AI Promo Reels included',
      '3 Revisions included',
    ],
    popular: false,
  },
  {
    name: 'Web + AI Launchpad',
    code: 'TIER_03',
    price: '₹3,999',
    marketPrice: '₹7,999',
    description: 'Complete modern website + 24/7 AI assistant built to convert visitors automatically.',
    features: [
      'Custom Responsive Business Website',
      'Embedded Web & WhatsApp AI Bot',
      'Automated Inquiry & Booking Flows',
      'Google Business & SEO Setup',
      '4 Revisions included',
    ],
    popular: true,
  },
  {
    name: 'AI Voice & Scale Pro',
    code: 'TIER_04',
    price: '₹6,499',
    marketPrice: '₹12,999',
    description: 'For ambitious brands ready for AI voice agents, custom web apps & full automation.',
    features: [
      'Custom Website + AI Integrations',
      '24/7 AI Voice Agent (Calls & Bookings)',
      'WhatsApp AI Bot + CRM Automation',
      '4 AI Video Commercials / Reels',
      '5 Revisions included',
    ],
    popular: false,
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-20 md:py-28 bg-[#F7F8F5] bg-tech-grid border-t border-[#E0E5DA]">
      <div className="container mx-auto px-5 sm:px-6">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white border border-[#CDD5C4] font-mono-tech text-[11px] font-semibold text-[#526E06] mb-4">
            <Sparkles size={12} />
            <span>[04] STARTUP LAUNCH PRICING</span>
          </div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="tracking-tight text-[#042B1A]"
          >
            <span className="font-editorial italic text-4xl sm:text-5xl font-normal block">
              Fresher-Friendly,
            </span>
            <span className="font-display font-extrabold text-3xl sm:text-5xl block mt-1">
              Transparent Startup Pricing
            </span>
          </motion.h2>
          <p className="text-[#4C5E53] max-w-2xl mx-auto mt-4 text-sm sm:text-base">
            Agency-quality AI videos, voice agents, chatbots, and websites at early-stage startup rates—built to help you scale without heavy agency retainers.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto items-stretch">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
              whileHover={{ y: -4 }}
              className={`relative p-7 rounded-[28px] flex flex-col justify-between transition-all duration-300 ${
                plan.popular
                  ? 'bg-[#042B1A] text-white border-2 border-[#526E06] shadow-[0_24px_50px_-15px_rgba(4,43,26,0.45)] lg:-translate-y-2'
                  : 'bg-white text-[#042B1A] border border-[#CDD5C4] shadow-sm hover:shadow-lg hover:border-[#526E06]/60'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-[#526E06] text-white px-4 py-0.5 rounded-full font-mono-tech text-[10px] font-bold uppercase tracking-wider shadow-sm whitespace-nowrap border border-[#9CB354]/40">
                  Most Popular
                </div>
              )}

              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <h3 className="font-display text-lg font-bold leading-snug">{plan.name}</h3>
                  <span
                    className={`font-mono-tech text-[10px] px-2 py-0.5 rounded-md shrink-0 ${
                      plan.popular ? 'bg-[#134A31] text-[#9CB354]' : 'bg-[#EEF1EA] text-[#4C5E53]'
                    }`}
                  >
                    {plan.code}
                  </span>
                </div>

                <div className="flex items-baseline gap-2 mb-1">
                  <span className="font-display text-4xl font-extrabold tracking-tight">{plan.price}</span>
                  <span
                    className={`font-mono-tech text-xs line-through ${
                      plan.popular ? 'text-[#EBF0E1]/45' : 'text-[#738379]'
                    }`}
                  >
                    {plan.marketPrice}
                  </span>
                </div>
                <p
                  className={`font-mono-tech text-[10px] uppercase tracking-wider mb-3 ${
                    plan.popular ? 'text-[#9CB354]' : 'text-[#526E06]'
                  }`}
                >
                  Startup Launch Rate / package
                </p>

                <p className={`text-xs leading-relaxed mb-6 min-h-[36px] ${plan.popular ? 'text-[#EBF0E1]/80' : 'text-[#4C5E53]'}`}>
                  {plan.description}
                </p>

                <ul
                  className={`space-y-3 mb-8 pt-4 border-t border-dashed ${
                    plan.popular ? 'border-[#134A31]' : 'border-[#E0E5DA]'
                  }`}
                >
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-xs">
                      <span
                        className={`w-4 h-4 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${
                          plan.popular ? 'bg-[#526E06] text-white' : 'bg-[#EBF0E1] text-[#526E06]'
                        }`}
                      >
                        <Check size={11} strokeWidth={3} />
                      </span>
                      <span className={plan.popular ? 'text-[#EBF0E1]/90' : 'text-[#1E3B2C]'}>
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <motion.a
                href={`https://wa.me/918762457716?text=${encodeURIComponent(
                  `Hi Sachin, I'm interested in the ${plan.name} package (${plan.price}). ${plan.description}`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={`w-full inline-flex items-center justify-center gap-2 py-3 rounded-full text-xs font-bold transition-all shadow-xs ${
                  plan.popular
                    ? 'bg-[#526E06] hover:bg-[#63820C] text-white'
                    : 'bg-[#042B1A] hover:bg-[#0A3B25] text-white'
                }`}
              >
                <span>Choose {plan.name}</span>
                <ArrowUpRight size={14} />
              </motion.a>
            </motion.div>
          ))}
        </div>

        {/* Bottom Guarantee Pill */}
        <div className="mt-12 flex justify-center">
          <div className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full bg-white border border-[#CDD5C4] text-xs font-medium text-[#1E3B2C] shadow-xs">
            <ShieldCheck size={16} className="text-[#526E06]" />
            <span>Startup launch rates · Direct WhatsApp support · Custom AI &amp; Web bundles available</span>
          </div>
        </div>
      </div>
    </section>
  );
}
