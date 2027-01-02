import { motion } from 'framer-motion';
import { Check, ArrowUpRight, ShieldCheck } from 'lucide-react';

const plans = [
  {
    name: 'Starter',
    code: 'TIER_01',
    price: '₹899',
    description: 'Best for small local shops needing regular promotional posters.',
    features: ['Event and festival posters', '2 posters per week', '3 Revisions included'],
    popular: false,
  },
  {
    name: 'Standard',
    code: 'TIER_02',
    price: '₹2499',
    description: 'Great for businesses starting to build their online brand presence.',
    features: [
      'Social Media Management',
      '2 posters per week',
      'Event and festival posters',
      '3 Revisions included',
    ],
    popular: false,
  },
  {
    name: 'Premium',
    code: 'TIER_03',
    price: '₹5499',
    description: 'Ideal for businesses ready to scale and convert visitors effectively.',
    features: [
      'Landing page website',
      'Social Media Management',
      '3 posters per week',
      'Event & festival posters',
      '3 Revisions included',
    ],
    popular: true,
  },
  {
    name: 'Pro',
    code: 'TIER_04',
    price: '₹8499',
    description: 'For serious businesses aiming for top-level quality and search presence.',
    features: [
      'Landing page website',
      'Google My Business setup',
      'Social Media Management',
      '4 posters per week',
      'Event and festival posters',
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
            <span>[04] TRANSPARENT INVESTMENT</span>
          </div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="tracking-tight text-[#042B1A]"
          >
            <span className="font-editorial italic text-4xl sm:text-5xl font-normal block">
              Simple, Honest &amp;
            </span>
            <span className="font-display font-extrabold text-3xl sm:text-5xl block mt-1">
              Transparent Pricing
            </span>
          </motion.h2>
          <p className="text-[#4C5E53] max-w-2xl mx-auto mt-4 text-sm sm:text-base">
            Choose the package tailored to your business stage. Studio-grade craftsmanship with fast turnaround.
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
                  ? 'bg-[#042B1A] text-white border-2 border-[#526E06] shadow-[0_24px_50px_-15px_rgba(7,43,23,0.45)] lg:-translate-y-2'
                  : 'bg-white text-[#042B1A] border border-[#CDD5C4] shadow-sm hover:shadow-lg hover:border-[#526E06]/60'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-[#526E06] text-white px-4 py-0.5 rounded-full font-mono-tech text-[10px] font-bold uppercase tracking-wider shadow-sm whitespace-nowrap border border-[#9CB354]/40">
                  Most Popular
                </div>
              )}

              <div>
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-display text-xl font-bold">{plan.name}</h3>
                  <span
                    className={`font-mono-tech text-[10px] px-2 py-0.5 rounded-md ${
                      plan.popular ? 'bg-[#134A31] text-[#9CB354]' : 'bg-[#EEF1EA] text-[#4C5E53]'
                    }`}
                  >
                    {plan.code}
                  </span>
                </div>

                <div className="flex items-baseline gap-1.5 mb-3">
                  <span className="font-display text-4xl font-extrabold tracking-tight">{plan.price}</span>
                  <span className={`font-mono-tech text-[11px] ${plan.popular ? 'text-[#EBF0E1]/70' : 'text-[#738379]'}`}>
                    / package
                  </span>
                </div>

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
            <span>Direct WhatsApp collaboration · No hidden fees · Custom enterprise quotes available</span>
          </div>
        </div>
      </div>
    </section>
  );
}
