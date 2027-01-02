import { motion } from 'framer-motion';
import { Check, ArrowUpRight, ShieldCheck, Sparkles } from 'lucide-react';

const plans = [
  {
    name: 'AI Video & Ad Pack',
    code: 'AI VIDEO',
    price: '₹2,999',
    marketPrice: '₹5,500',
    description: 'Studio-grade AI commercials, product visuals, and short-form reels built to convert.',
    features: [
      '3 Custom AI Video / Reel Commercials',
      '5 AI Product Shoot Visuals',
      'AI Script, Voiceover & Captions',
      'Ready for Instagram, YouTube & Ads',
      '3 Revisions included',
    ],
    popular: false,
  },
  {
    name: 'AI Chatbot & Automation',
    code: 'BOT + FLOW',
    price: '₹4,999',
    marketPrice: '₹9,000',
    description: 'Automate customer replies, lead capture, and follow-ups on WhatsApp & Web 24/7.',
    features: [
      'WhatsApp or Web AI Chatbot Setup',
      'Trained on your Catalog & FAQs',
      'Google Sheets & Email Lead Sync',
      'Automated Inquiry Follow-up Flows',
      '3 Revisions + 14-day support',
    ],
    popular: false,
  },
  {
    name: 'Website + AI Launchpad',
    code: 'WEB + AI',
    price: '₹7,999',
    marketPrice: '₹14,000',
    description: 'A fast, custom-engineered business website paired with an embedded AI assistant.',
    features: [
      'Custom Responsive Website (React)',
      'Embedded Web & WhatsApp AI Bot',
      'WhatsApp Booking & Google SEO',
      '2 AI Promo Video Reels included',
      '4 Revisions + Live Deployment',
    ],
    popular: true,
  },
  {
    name: 'AI Voice Agent & Scale',
    code: 'VOICE + PRO',
    price: '₹11,999',
    marketPrice: '₹22,000',
    description: 'Complete AI-first setup with 24/7 AI voice calling, custom web, and full automation.',
    features: [
      '24/7 AI Voice Agent (Calls & Bookings)',
      'Custom Website + AI Integrations',
      'WhatsApp Bot + CRM Automation',
      '4 AI Video Ads + Brand Visuals',
      '5 Revisions + Priority Support',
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
              Startup-Friendly,
            </span>
            <span className="font-display font-extrabold text-3xl sm:text-5xl block mt-1">
              Honest Service Pricing
            </span>
          </motion.h2>
          <p className="text-[#4C5E53] max-w-2xl mx-auto mt-4 text-sm sm:text-base">
            Priced 40% below traditional agencies so growing businesses can deploy real AI videos, chatbots, voice agents, and custom websites without breaking the bank.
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
                  Startup Rate / project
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
