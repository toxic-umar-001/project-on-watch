import { Suspense, lazy, useRef, useEffect, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const Canvas = lazy(() => import('@react-three/fiber').then((m) => ({ default: m.Canvas })));
const WatchModel = lazy(() => import('@/components/watch/WatchModel').then((m) => ({ default: m.WatchModel })));
const Stars = lazy(() => import('@react-three/drei').then((m) => ({ default: m.Stars })));
const Environment = lazy(() => import('@react-three/drei').then((m) => ({ default: m.Environment })));
const Float = lazy(() => import('@react-three/drei').then((m) => ({ default: m.Float })));

function CanvasLoader() {
  return (
    <div className="absolute inset-0 flex items-center justify-center">
      <div className="w-12 h-12 rounded-full border-2 border-white/10 border-t-accent animate-spin" />
    </div>
  );
}

export function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });
  const explode = useTransform(scrollYProgress, [0, 0.8], [0, 1]);
  const [explodeVal, setExplodeVal] = useState(0);

  useEffect(() => {
    const unsub = explode.on('change', (v) => setExplodeVal(v));
    return () => unsub();
  }, [explode]);

  const heroOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);
  const heroY = useTransform(scrollYProgress, [0, 0.6], [0, -100]);

  return (
    <section ref={containerRef} className="relative h-[200vh]">
      {/* Sticky 3D stage */}
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {/* Particle background */}
        <div className="absolute inset-0 z-0">
          <Suspense fallback={<CanvasLoader />}>
            <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
              <Suspense fallback={null}>
                <Stars radius={50} depth={50} count={1500} factor={4} saturation={0} fade speed={1} />
              </Suspense>
            </Canvas>
          </Suspense>
        </div>

        {/* Ambient glow */}
        <div className="absolute inset-0 z-0 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent/10 rounded-full blur-[120px] animate-glow-pulse" />
          <div className="absolute top-1/3 left-1/4 w-[300px] h-[300px] bg-sky-500/5 rounded-full blur-[100px]" />
        </div>

        {/* 3D Watch */}
        <div className="absolute inset-0 z-10">
          <Suspense fallback={<CanvasLoader />}>
            <Canvas camera={{ position: [0, 0, 5], fov: 40 }} dpr={[1, 2]} gl={{ antialias: true, alpha: true }}>
              <ambientLight intensity={0.3} />
              <spotLight position={[5, 5, 5]} angle={0.3} penumbra={1} intensity={2} castShadow />
              <spotLight position={[-5, -3, 3]} angle={0.4} penumbra={1} intensity={1} color="#e63946" />
              <pointLight position={[0, 0, 3]} intensity={0.5} />
              <Suspense fallback={null}>
                <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.5}>
                  <WatchModel explode={explodeVal} />
                </Float>
                <Environment preset="city" />
              </Suspense>
            </Canvas>
          </Suspense>
        </div>

        {/* Hero text overlay */}
        <motion.div
          style={{ opacity: heroOpacity, y: heroY }}
          className="absolute inset-0 z-20 flex flex-col items-center justify-end pb-20 pointer-events-none"
        >
          <div className="text-center px-6">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-sm font-medium tracking-[0.3em] uppercase text-accent-glow mb-4"
            >
              Premium Smart Watch
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-5xl md:text-7xl font-display font-bold gradient-text mb-4"
            >
              Smart Watch
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="text-lg text-slate-400 max-w-md mx-auto"
            >
              Engineered for precision. Designed for life.
            </motion.p>
          </div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="mt-12 flex flex-col items-center gap-2 text-slate-500"
          >
            <span className="text-xs tracking-widest uppercase">Scroll to explore</span>
            <ChevronDown className="w-5 h-5 animate-bounce" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
