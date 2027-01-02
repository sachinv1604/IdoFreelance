import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, MessageCircle, Copy, Check } from 'lucide-react';

const projectPresets = ['AI Video Ad', 'AI Voice Agent', 'AI Chatbot', 'AI Automation', 'Website + AI'];

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [copiedField, setCopiedField] = useState(null);

  const handleCopy = (value, field) => {
    navigator.clipboard?.writeText(value);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 1800);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const text = `Hi Sachin, I am ${formData.name || 'a client'}. ${
      formData.subject ? `Subject: ${formData.subject}. ` : ''
    }${formData.message ? `Message: ${formData.message}` : ''}`;
    window.open(`https://wa.me/918762457716?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <section id="contact" className="py-20 md:py-28 bg-[#EEF1EA] border-t border-[#E0E5DA]">
      <div className="container mx-auto px-5 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 max-w-6xl mx-auto items-start">
          {/* Left Column: Founder Note & Contact Telemetry */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="mb-8 p-7 rounded-[28px] bg-[#042B1A] text-white border border-[#134A31] shadow-lg relative overflow-hidden">
              <div className="absolute -right-8 -top-8 w-32 h-32 rounded-full bg-[#526E06]/25 blur-2xl pointer-events-none" />
              <div className="flex items-center gap-2 mb-3">
                <span className="w-2 h-2 rounded-full bg-[#9CB354] animate-pulse" />
                <p className="font-mono-tech text-[11px] font-semibold uppercase tracking-widest text-[#9CB354]">
                  About The Founder
                </p>
              </div>
              <p className="text-[#EBF0E1]/90 leading-relaxed text-sm md:text-base font-editorial italic">
                &ldquo;Hi, I&rsquo;m Sachin N V, a final year BCA student and passionate designer and web developer.
                Under <span className="font-sans font-bold text-white not-italic">IedoFreelance</span>, I craft clean,
                high-impact digital solutions and visual branding for ambitious brands and local businesses.&rdquo;
              </p>
            </div>

            <div className="mb-8">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white border border-[#CDD5C4] font-mono-tech text-[11px] font-semibold text-[#526E06] mb-3">
                <span>[05] START A PROJECT</span>
              </div>
              <h2 className="tracking-tight text-[#042B1A] mb-3">
                <span className="font-editorial italic text-4xl sm:text-5xl font-normal block">
                  Let&apos;s Connect &amp;
                </span>
                <span className="font-display font-extrabold text-3xl sm:text-5xl block mt-1">
                  Build Something Iconic
                </span>
              </h2>
              <p className="text-[#4C5E53] text-sm sm:text-base leading-relaxed">
                Ready to elevate your brand? Reach out directly via WhatsApp, call, or email.
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between gap-4 p-4 rounded-2xl bg-white border border-[#CDD5C4] shadow-xs">
                <div className="flex items-center gap-4 min-w-0">
                  <div className="w-11 h-11 bg-[#EBF0E1] rounded-xl flex items-center justify-center text-[#042B1A] shrink-0">
                    <Mail size={19} />
                  </div>
                  <div className="min-w-0">
                    <p className="font-mono-tech text-[10px] uppercase text-[#738379]">Email Address</p>
                    <a
                      href="mailto:sachinvernekar29@gmail.com"
                      className="font-semibold text-[#042B1A] text-sm hover:text-[#526E06] truncate block"
                    >
                      sachinvernekar29@gmail.com
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy('sachinvernekar29@gmail.com', 'email')}
                  className="p-2 rounded-xl bg-[#F7F8F5] hover:bg-[#EBF0E1] text-[#4C5E53] hover:text-[#042B1A] transition-colors cursor-pointer shrink-0"
                  aria-label="Copy email"
                >
                  {copiedField === 'email' ? <Check size={15} className="text-[#526E06]" /> : <Copy size={15} />}
                </button>
              </div>

              <div className="flex items-center justify-between gap-4 p-4 rounded-2xl bg-white border border-[#CDD5C4] shadow-xs">
                <div className="flex items-center gap-4 min-w-0">
                  <div className="w-11 h-11 bg-[#EBF0E1] rounded-xl flex items-center justify-center text-[#042B1A] shrink-0">
                    <Phone size={19} />
                  </div>
                  <div className="min-w-0">
                    <p className="font-mono-tech text-[10px] uppercase text-[#738379]">WhatsApp &amp; Direct Line</p>
                    <a
                      href="https://wa.me/918762457716"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-[#042B1A] text-sm hover:text-[#526E06]"
                    >
                      +91 87624 57716
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy('+918762457716', 'phone')}
                  className="p-2 rounded-xl bg-[#F7F8F5] hover:bg-[#EBF0E1] text-[#4C5E53] hover:text-[#042B1A] transition-colors cursor-pointer shrink-0"
                  aria-label="Copy phone number"
                >
                  {copiedField === 'phone' ? <Check size={15} className="text-[#526E06]" /> : <Copy size={15} />}
                </button>
              </div>

              <div className="flex items-center gap-4 p-4 rounded-2xl bg-white border border-[#CDD5C4] shadow-xs">
                <div className="w-11 h-11 bg-[#EBF0E1] rounded-xl flex items-center justify-center text-[#042B1A] shrink-0">
                  <MapPin size={19} />
                </div>
                <div>
                  <p className="font-mono-tech text-[10px] uppercase text-[#738379]">Headquarters</p>
                  <p className="font-semibold text-[#042B1A] text-sm">
                    Mundgod, Karnataka, India
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Interactive Quick-Brief Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="p-7 sm:p-10 rounded-[28px] bg-white border border-[#CDD5C4] shadow-md"
          >
            <div className="flex items-center justify-between mb-6 pb-4 border-b border-[#EEF1EA]">
              <div>
                <h3 className="font-display text-xl font-bold text-[#042B1A]">Send a Quick Brief</h3>
                <p className="text-xs text-[#738379] mt-0.5">Direct WhatsApp handoff · Replies within hours</p>
              </div>
              <span className="w-10 h-10 rounded-full bg-[#EBF0E1] flex items-center justify-center text-[#526E06]">
                <MessageCircle size={18} />
              </span>
            </div>

            {/* Quick Select Presets */}
            <div className="mb-5">
              <p className="font-mono-tech text-[10px] uppercase tracking-wider text-[#738379] mb-2">
                Quick Select Scope
              </p>
              <div className="flex flex-wrap gap-2">
                {projectPresets.map((preset) => {
                  const selected = formData.subject === preset;
                  return (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setFormData({ ...formData, subject: preset })}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer border ${
                        selected
                          ? 'bg-[#042B1A] text-white border-[#042B1A]'
                          : 'bg-[#F7F8F5] text-[#1E3B2C] border-[#E0E5DA] hover:border-[#526E06]'
                      }`}
                    >
                      {preset}
                    </button>
                  );
                })}
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-[#1E3B2C]">Your Name</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Ramesh Prabhu"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-[#F7F8F5] border border-[#CDD5C4] rounded-2xl px-4 py-2.5 text-sm text-[#042B1A] focus:border-[#526E06] focus:bg-white outline-none transition-all placeholder:text-[#738379]"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-[#1E3B2C]">Email or Phone</label>
                  <input
                    type="text"
                    placeholder="ramesh@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-[#F7F8F5] border border-[#CDD5C4] rounded-2xl px-4 py-2.5 text-sm text-[#042B1A] focus:border-[#526E06] focus:bg-white outline-none transition-all placeholder:text-[#738379]"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-[#1E3B2C]">Project Type</label>
                <input
                  type="text"
                  placeholder="e.g. Graphic Designing / Website / GMB setup"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  className="w-full bg-[#F7F8F5] border border-[#CDD5C4] rounded-2xl px-4 py-2.5 text-sm text-[#042B1A] focus:border-[#526E06] focus:bg-white outline-none transition-all placeholder:text-[#738379]"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-[#1E3B2C]">Your Message</label>
                <textarea
                  rows="4"
                  placeholder="Briefly describe what your business needs..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full bg-[#F7F8F5] border border-[#CDD5C4] rounded-2xl px-4 py-2.5 text-sm text-[#042B1A] focus:border-[#526E06] focus:bg-white outline-none transition-all resize-none placeholder:text-[#738379]"
                ></textarea>
              </div>

              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full bg-[#042B1A] hover:bg-[#526E06] text-white font-semibold py-3.5 rounded-full shadow-md transition-all flex items-center justify-center gap-2 text-sm mt-2 cursor-pointer"
              >
                <span>Send via WhatsApp</span>
                <Send size={15} />
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
