import { motion } from 'framer-motion';
import { Activity, Briefcase, Wifi, Moon, Dumbbell, MapPin } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

const specs = [
  { label: 'Display', value: '1.9" AMOLED Retina' },
  { label: 'Resolution', value: '454 × 454 px' },
  { label: 'Processor', value: 'S3 Dual-Core 64-bit' },
  { label: 'Battery', value: '380 mAh · 5-day life' },
  { label: 'Water Resistance', value: '10 ATM · 100m' },
  { label: 'Case Material', value: '904L Stainless Steel' },
  { label: 'Crystal', value: 'Sapphire Glass' },
  { label: 'Sensors', value: 'ECG · SpO2 · HR · Accelerometer' },
  { label: 'Connectivity', value: 'Bluetooth 5.3 · Wi-Fi' },
  { label: 'GPS', value: 'Dual-frequency L1/L5' },
  { label: 'Storage', value: '64 GB' },
  { label: 'Weight', value: '52 g (without strap)' },
];

const useCases: { icon: LucideIcon; title: string; desc: string }[] = [
  { icon: Dumbbell, title: 'Fitness Tracking', desc: '200+ workout modes with real-time metrics, rep counting, and automatic exercise detection.' },
  { icon: Briefcase, title: 'Productivity', desc: 'Reply to messages, control presentations, and manage notifications right from your wrist.' },
  { icon: Wifi, title: 'Connectivity', desc: 'Seamless handoff between iPhone and Android. Make calls over Bluetooth 5.3.' },
  { icon: Moon, title: 'Sleep Analysis', desc: 'Advanced sleep staging tracks REM, deep, and core sleep with personalized insights.' },
  { icon: MapPin, title: 'Navigation', desc: 'Turn-by-turn directions with dual-frequency GPS accurate to 1 meter in urban canyons.' },
  { icon: Activity, title: 'Health Monitoring', desc: 'Continuous ECG, blood oxygen, and heart-rate alerts keep you informed 24/7.' },
];

const testimonials = [
  { name: 'Sarah Chen', role: 'Marathon Runner', text: 'The GPS accuracy is unreal. It tracked my 42K through downtown with zero drift. The battery lasted my entire training week.', rating: 5 },
  { name: 'Marcus Webb', role: 'Product Designer', text: 'I get notifications, control my slides, and never miss a meeting. It replaced three devices on my desk.', rating: 5 },
  { name: 'Dr. Aisha Patel', role: 'Cardiologist', text: 'The ECG feature is clinically useful. I recommend it to patients who need continuous rhythm monitoring.', rating: 5 },
];

export function SpecsSection() {
  return (
    <section className="relative py-32 px-6">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          className="text-center mb-16"
        >
          <p className="text-sm font-medium tracking-[0.3em] uppercase text-accent-glow mb-3">Technical</p>
          <h2 className="text-4xl md:text-5xl font-display font-bold gradient-text mb-4">
            Specifications.
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.6 }}
          className="glass rounded-2xl overflow-hidden"
        >
          <div className="grid md:grid-cols-2">
            {specs.map((s, i) => (
              <div
                key={s.label}
                className={`flex items-center justify-between px-6 py-4 border-b border-white/5 ${
                  i % 2 === 0 ? 'md:border-r' : ''
                }`}
              >
                <span className="text-sm text-slate-500">{s.label}</span>
                <span className="text-sm font-medium text-slate-200">{s.value}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export function UseCasesSection() {
  return (
    <section className="relative py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          className="text-center mb-16"
        >
          <p className="text-sm font-medium tracking-[0.3em] uppercase text-accent-glow mb-3">Lifestyle</p>
          <h2 className="text-4xl md:text-5xl font-display font-bold gradient-text mb-4">
            Built for every moment.
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto">
            From the boardroom to the trail, the Smart Watch adapts to how you live.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {useCases.map((uc, i) => {
            const Icon = uc.icon;
            return (
              <motion.div
                key={uc.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                whileHover={{ y: -6 }}
                className="glass rounded-2xl p-6 group"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-accent/20 to-transparent flex items-center justify-center mb-4 border border-accent/20">
                  <Icon className="w-6 h-6 text-accent-glow" />
                </div>
                <h3 className="text-lg font-display font-semibold text-white mb-2">{uc.title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed">{uc.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function TestimonialsSection() {
  return (
    <section className="relative py-32 px-6">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          className="text-center mb-16"
        >
          <p className="text-sm font-medium tracking-[0.3em] uppercase text-accent-glow mb-3">Reviews</p>
          <h2 className="text-4xl md:text-5xl font-display font-bold gradient-text mb-4">
            Loved by thousands.
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="glass-strong rounded-2xl p-6"
            >
              <div className="flex gap-1 mb-4">
                {Array.from({ length: t.rating }).map((_, s) => (
                  <span key={s} className="text-accent-glow text-sm">{'\u2605'}</span>
                ))}
              </div>
              <p className="text-slate-300 leading-relaxed mb-6 text-sm">"{t.text}"</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-sky-500 to-indigo-500 flex items-center justify-center text-white font-semibold text-sm">
                  {t.name.charAt(0)}
                </div>
                <div>
                  <p className="text-sm font-medium text-white">{t.name}</p>
                  <p className="text-xs text-slate-500">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
