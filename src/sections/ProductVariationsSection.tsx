import { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Check } from 'lucide-react';

interface Colorway {
  name: string;
  body: string;
  face: string;
  accent: string;
  strap: string;
  price: string;
}

const colorways: Colorway[] = [
  { name: 'Silver Onyx', body: '#c8c9cc', face: '#0a0a0a', accent: '#e63946', strap: '#1a1a1a', price: '$399' },
  { name: 'Midnight Gold', body: '#d4af37', face: '#0a0a0a', accent: '#e63946', strap: '#2a1a0a', price: '$449' },
  { name: 'Graphite Pro', body: '#4a4a4a', face: '#0a0a0a', accent: '#e63946', strap: '#0a0a0a', price: '$429' },
  { name: 'Rose Titanium', body: '#b76e79', face: '#0a0a0a', accent: '#e63946', strap: '#3a1a20', price: '$459' },
  { name: 'Ocean Blue', body: '#3b82f6', face: '#0a0a0a', accent: '#e63946', strap: '#1e3a5f', price: '$419' },
  { name: 'Forest Carbon', body: '#2d4a2d', face: '#0a0a0a', accent: '#e63946', strap: '#0d1f0d', price: '$439' },
];

export function ProductVariationsSection() {
  return (
    <section className="relative py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          className="text-center mb-16"
        >
          <p className="text-sm font-medium tracking-[0.3em] uppercase text-accent-glow mb-3">Collection</p>
          <h2 className="text-4xl md:text-5xl font-display font-bold gradient-text mb-4">
            Choose your style.
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto">
            Six premium finishes. Same aerospace-grade chassis.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {colorways.map((cw, i) => (
            <TiltCard key={cw.name} colorway={cw} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function TiltCard({ colorway, index }: { colorway: Colorway; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const rotateX = useSpring(useTransform(my, [0, 1], [12, -12]), { stiffness: 200, damping: 20 });
  const rotateY = useSpring(useTransform(mx, [0, 1], [-12, 12]), { stiffness: 200, damping: 20 });

  function onMove(e: React.MouseEvent) {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    mx.set((e.clientX - rect.left) / rect.width);
    my.set((e.clientY - rect.top) / rect.height);
  }
  function onLeave() {
    mx.set(0.5);
    my.set(0.5);
    setHovered(false);
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="tilt-card"
    >
      <motion.div
        ref={ref}
        onMouseMove={onMove}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={onLeave}
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        whileHover={{ y: -8 }}
        className="glass-strong rounded-3xl p-8 relative overflow-hidden cursor-pointer"
      >
        {/* Glow */}
        <div
          className="absolute inset-0 opacity-0 transition-opacity duration-500 pointer-events-none"
          style={{
            opacity: hovered ? 0.15 : 0,
            background: `radial-gradient(circle at 50% 40%, ${colorway.accent}, transparent 60%)`,
          }}
        />
        {/* Watch illustration */}
        <div className="flex justify-center mb-6" style={{ transform: 'translateZ(40px)' }}>
          <WatchIllustration colorway={colorway} hovered={hovered} />
        </div>
        {/* Info */}
        <div className="text-center" style={{ transform: 'translateZ(20px)' }}>
          <h3 className="text-xl font-display font-semibold text-white mb-1">{colorway.name}</h3>
          <p className="text-2xl font-bold gradient-text-accent mb-3">{colorway.price}</p>
          <div className="flex items-center justify-center gap-2 text-xs text-slate-400">
            <Check className="w-3.5 h-3.5 text-emerald-400" /> In stock
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

function WatchIllustration({ colorway, hovered }: { colorway: Colorway; hovered: boolean }) {
  return (
    <div className="relative" style={{ width: 120, height: 180 }}>
      {/* Top strap */}
      <div
        className="absolute left-1/2 -translate-x-1/2 top-0 w-8 h-12 rounded-t-lg transition-all duration-500"
        style={{ background: colorway.strap, transform: hovered ? 'translateY(-6px)' : 'translateY(0)' }}
      />
      {/* Bottom strap */}
      <div
        className="absolute left-1/2 -translate-x-1/2 bottom-0 w-8 h-12 rounded-b-lg transition-all duration-500"
        style={{ background: colorway.strap, transform: hovered ? 'translateY(6px)' : 'translateY(0)' }}
      />
      {/* Watch body */}
      <motion.div
        animate={{ rotate: hovered ? 8 : 0 }}
        transition={{ type: 'spring', stiffness: 200, damping: 15 }}
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[100px] h-[100px] rounded-full flex items-center justify-center shadow-2xl"
        style={{
          background: `linear-gradient(135deg, ${colorway.body}, ${colorway.body}dd)`,
          border: '2px solid rgba(255,255,255,0.15)',
        }}
      >
        {/* Watch face */}
        <div
          className="w-[78px] h-[78px] rounded-full flex items-center justify-center"
          style={{ background: colorway.face }}
        >
          {/* Crown button */}
          <div
            className="absolute right-[-4px] top-1/2 -translate-y-1/2 w-3 h-5 rounded-full"
            style={{ background: colorway.accent, boxShadow: `0 0 8px ${colorway.accent}` }}
          />
          {/* Heart icon */}
          <div
            className="w-3 h-3 rounded-full"
            style={{ background: colorway.accent, boxShadow: `0 0 10px ${colorway.accent}` }}
          />
        </div>
      </motion.div>
    </div>
  );
}
