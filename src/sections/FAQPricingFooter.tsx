import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Check, Instagram } from 'lucide-react';

const faqs = [
  { q: 'Is the Smart Watch compatible with both iPhone and Android?', a: 'Yes. The Smart Watch works seamlessly with iOS 15+ and Android 8+ via Bluetooth 5.3. Core features like notifications, health tracking, and GPS work identically on both platforms.' },
  { q: 'How accurate is the ECG sensor?', a: 'The ECG sensor is FDA-cleared and records a medical-grade single-lead ECG in 30 seconds. It can detect atrial fibrillation with 98% clinical sensitivity. Results can be exported as PDF for your doctor.' },
  { q: 'Can I swim with the Smart Watch?', a: 'Absolutely. The watch is rated to 10 ATM (100 meters) water resistance with a sapphire crystal face. It tracks swimming metrics including stroke type, SWOLF, and lap count in real-time.' },
  { q: 'How long does the battery last?', a: 'With typical use (notifications, hourly heart-rate, sleep tracking), the battery lasts up to 5 days. With always-on display and continuous GPS, expect 36 hours. A 30-minute rapid charge gives you 80% capacity.' },
  { q: 'What\'s included in the box?', a: 'The Smart Watch, a magnetic charging cable, one sport strap, one premium leather strap, and a quick-start guide. Additional strap colors are available separately.' },
];

const pricingPlans = [
  {
    name: 'Smart Watch',
    price: '$399',
    period: 'one-time',
    features: ['Silver Onyx finish', '1.9" AMOLED display', 'ECG + SpO2 sensors', 'Dual-band GPS', '5-day battery', 'Sport strap included'],
    cta: 'Buy now',
    featured: true,
  },
  {
    name: 'Smart Watch Pro',
    price: '$499',
    period: 'one-time',
    features: ['Choice of 6 finishes', 'Sapphire crystal upgrade', 'ECG + SpO2 + Temperature', 'Dual-band GPS + Compass', '7-day battery', 'Sport + Leather straps', '2-year warranty'],
    cta: 'Upgrade',
    featured: false,
  },
];

export function FAQSection() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="relative py-32 px-6">
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          className="text-center mb-16"
        >
          <p className="text-sm font-medium tracking-[0.3em] uppercase text-accent-glow mb-3">Support</p>
          <h2 className="text-4xl md:text-5xl font-display font-bold gradient-text mb-4">
            Frequently asked.
          </h2>
        </motion.div>

        <div className="space-y-3">
          {faqs.map((f, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="glass rounded-xl overflow-hidden"
            >
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between px-6 py-5 text-left"
              >
                <span className="text-sm font-medium text-white">{f.q}</span>
                <ChevronDown
                  className={`w-4 h-4 text-slate-400 transition-transform duration-300 ${open === i ? 'rotate-180' : ''}`}
                />
              </button>
              <AnimatePresence initial={false}>
                {open === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <p className="px-6 pb-5 text-sm text-slate-400 leading-relaxed">{f.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function PricingSection() {
  return (
    <section className="relative py-32 px-6">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          className="text-center mb-16"
        >
          <p className="text-sm font-medium tracking-[0.3em] uppercase text-accent-glow mb-3">Pricing</p>
          <h2 className="text-4xl md:text-5xl font-display font-bold gradient-text mb-4">
            Own yours today.
          </h2>
          <p className="text-slate-400">Free shipping. 30-day returns. No subscription required.</p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {pricingPlans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className={`relative rounded-3xl p-8 ${
                plan.featured ? 'glass-strong border-accent/30' : 'glass'
              }`}
            >
              {plan.featured && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-xs font-medium bg-accent text-white">
                  Most Popular
                </div>
              )}
              <h3 className="text-xl font-display font-semibold text-white mb-2">{plan.name}</h3>
              <div className="flex items-baseline gap-2 mb-6">
                <span className="text-4xl font-bold gradient-text-accent">{plan.price}</span>
                <span className="text-sm text-slate-500">{plan.period}</span>
              </div>
              <ul className="space-y-3 mb-8">
                {plan.features.map((feat) => (
                  <li key={feat} className="flex items-center gap-3 text-sm text-slate-300">
                    <Check className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                    {feat}
                  </li>
                ))}
              </ul>
              <button className={`w-full py-3 rounded-xl font-medium text-sm ${plan.featured ? 'btn-accent' : 'btn-metallic'}`}>
                {plan.cta}
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="relative border-t border-white/5 pt-16 pb-8 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
          <div className="col-span-2 md:col-span-1">
            <h3 className="text-lg font-display font-bold text-white mb-3">Smart Watch</h3>
            <p className="text-sm text-slate-500 leading-relaxed max-w-xs">
              Premium smartwatch engineered for precision and designed for life.
            </p>
          </div>
          {[
            { title: 'Product', links: ['Features', 'Specs', 'Pricing', 'Reviews'] },
            { title: 'Support', links: ['FAQ', 'Warranty', 'Shipping', 'Returns'] },
            { title: 'Company', links: ['About', 'Blog', 'Careers', 'Contact'] },
          ].map((col) => (
            <div key={col.title}>
              <h4 className="text-sm font-medium text-white mb-4">{col.title}</h4>
              <ul className="space-y-2">
                {col.links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-sm text-slate-500 hover:text-slate-300 transition-colors">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Branding */}
        <div className="border-t border-white/5 pt-8 flex flex-col items-center gap-2">
          <p className="text-sm font-medium tracking-wide brand-glow">
            Created by <span className="brand-gradient">TOXIC UMAR</span>
          </p>
          <motion.a
            href="https://instagram.com/hidd3n_phase"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.12, y: -1 }}
            whileTap={{ scale: 0.95 }}
            className="group flex items-center gap-1.5 text-xs text-slate-400 hover:text-slate-300 transition-colors"
          >
            <motion.span
              whileHover={{ rotate: [0, -8, 8, 0] }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-gradient-to-br from-fuchsia-500 via-rose-500 to-amber-400 text-white shadow-md"
            >
              <Instagram className="w-3.5 h-3.5" />
            </motion.span>
            <span className="font-medium">@hidd3n_phase</span>
          </motion.a>
        </div>

        <div className="mt-8 text-center text-xs text-slate-600">
          &copy; {new Date().getFullYear()} Smart Watch. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
