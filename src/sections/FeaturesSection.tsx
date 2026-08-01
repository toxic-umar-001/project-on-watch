import { motion } from 'framer-motion';
import { Monitor, HeartPulse, Cpu, BatteryFull, Shield } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

interface Feature {
  icon: LucideIcon;
  title: string;
  desc: string;
  spec: string;
  side: 'left' | 'right';
}

const features: Feature[] = [
  {
    icon: Monitor,
    title: 'AMOLED Retina Display',
    desc: 'A 1.9" always-on AMOLED display with 1000 nits peak brightness and true-to-life color accuracy.',
    spec: '454 × 454 px',
    side: 'left',
  },
  {
    icon: HeartPulse,
    title: 'Bio-Sensor Array',
    desc: 'Medical-grade ECG, SpO2, and heart-rate sensors monitor your health 24/7 with clinical precision.',
    spec: 'ECG · SpO2 · HR',
    side: 'right',
  },
  {
    icon: Cpu,
    title: 'Custom Processor Chip',
    desc: 'Our S3 dual-core chip delivers 30% faster performance while sipping 50% less power than the previous generation.',
    spec: 'S3 Dual-Core',
    side: 'left',
  },
  {
    icon: BatteryFull,
    title: 'Rapid Charging Battery',
    desc: 'A 380mAh cell charges to 80% in 30 minutes and powers through 5 days of typical use on a single charge.',
    spec: '380 mAh · 5-day life',
    side: 'right',
  },
  {
    icon: Shield,
    title: 'Aerospace-Grade Case',
    desc: 'Forged from 904L stainless steel with a sapphire crystal face — tested to withstand 100m water resistance.',
    spec: '904L Steel · 10 ATM',
    side: 'left',
  },
];

export function FeaturesSection() {
  return (
    <section className="relative py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          className="text-center mb-20"
        >
          <p className="text-sm font-medium tracking-[0.3em] uppercase text-accent-glow mb-3">Engineering</p>
          <h2 className="text-4xl md:text-5xl font-display font-bold gradient-text mb-4">
            Every detail, examined.
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto">
            Each component of the Smart Watch is crafted to work in perfect harmony.
          </p>
        </motion.div>

        <div className="space-y-24">
          {features.map((f, i) => (
            <FeatureCard key={f.title} feature={f} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function FeatureCard({ feature, index }: { feature: Feature; index: number }) {
  const isLeft = feature.side === 'left';
  const Icon = feature.icon;

  return (
    <div className={`flex ${isLeft ? 'justify-start' : 'justify-end'}`}>
      <motion.div
        initial={{ opacity: 0, x: isLeft ? -80 : 80, y: 20 }}
        whileInView={{ opacity: 1, x: 0, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
        whileHover={{ y: -6, scale: 1.02 }}
        className="glass-strong rounded-2xl p-8 max-w-md w-full group cursor-default"
      >
        <div className="flex items-start gap-4">
          <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-white/10 to-white/5 flex items-center justify-center border border-white/10 group-hover:border-accent/40 transition-colors duration-300">
            <Icon className="w-7 h-7 text-accent-glow" />
          </div>
          <div className="flex-1">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-xl font-display font-semibold text-white">{feature.title}</h3>
              <span className="text-xs font-mono text-slate-500 px-2 py-1 rounded bg-white/5 border border-white/10">
                {feature.spec}
              </span>
            </div>
            <p className="text-slate-400 leading-relaxed">{feature.desc}</p>
          </div>
        </div>
        <div className="mt-6 h-px shimmer-line rounded-full" />
        <div className="mt-3 text-xs text-slate-600 font-mono">
          0{index + 1} / 0{features.length}
        </div>
      </motion.div>
    </div>
  );
}
