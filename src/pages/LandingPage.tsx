import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  Cloud,
  Shield,
  Zap,
  Folder,
  FileText,
  Image as ImageIcon,
  Video,
  Users,
  Lock,
  Upload,
  Share2,
  Check,
  ChevronDown,
  ArrowRight,
  Star,
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { useTheme } from '@/context/ThemeContext';
import { useState } from 'react';

const features = [
  { icon: Upload, title: 'Drag & Drop Upload', desc: 'Upload files instantly with a simple drag and drop interface.' },
  { icon: Shield, title: 'Bank-grade Security', desc: 'Your files are encrypted and only accessible by you.' },
  { icon: Zap, title: 'Lightning Fast', desc: 'Optimized delivery network for instant file access.' },
  { icon: Folder, title: 'Smart Folders', desc: 'Organize your files into nested folders with ease.' },
  { icon: Share2, title: 'Easy Sharing', desc: 'Share files and folders with anyone, anywhere.' },
  { icon: Users, title: 'Multi-device Sync', desc: 'Access your files across all your devices seamlessly.' },
];

const faqs = [
  {
    q: 'Is my data secure?',
    a: 'Absolutely. Every file is encrypted in transit and at rest. Each user can only access their own files through their authenticated session — no one else can see or touch your data.',
  },
  {
    q: 'How much storage do I get on the free plan?',
    a: 'The free plan includes 5 GB of cloud storage with no credit card required. You can store documents, images, videos, and more.',
  },
  {
    q: 'Can I access my files offline?',
    a: 'Files are synced across all your devices. While you need a connection to upload or download new files, previously accessed files remain available.',
  },
  {
    q: 'What file types are supported?',
    a: 'We support images, videos, PDFs, documents, and ZIP archives. Preview images, PDFs, and videos directly in your browser.',
  },
  {
    q: 'Can I cancel anytime?',
    a: 'Yes. The free plan is free forever with no obligation. If you upgrade to a paid plan, you can cancel at any time.',
  },
];

const floatingFiles = [
  { icon: ImageIcon, name: 'photo.jpg', color: 'from-violet-400 to-fuchsia-400', delay: 0 },
  { icon: FileText, name: 'report.pdf', color: 'from-sky-400 to-cyan-400', delay: 0.4 },
  { icon: Video, name: 'demo.mp4', color: 'from-amber-400 to-orange-400', delay: 0.8 },
  { icon: Folder, name: 'Projects', color: 'from-emerald-400 to-teal-400', delay: 1.2 },
];

export function LandingPage() {
  const { theme, toggleTheme } = useTheme();
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 text-slate-800 dark:text-slate-100 overflow-x-hidden">
      {/* Nav */}
      <nav className="fixed top-0 left-0 right-0 z-40 backdrop-blur-xl bg-white/70 dark:bg-slate-950/70 border-b border-slate-200/50 dark:border-slate-800/50">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-sky-500 to-indigo-500 flex items-center justify-center shadow-lg shadow-sky-500/30">
              <Cloud className="w-5 h-5 text-white" />
            </div>
            <span className="text-lg font-bold tracking-tight">Nimbus</span>
          </Link>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600 dark:text-slate-300">
            <a href="#features" className="hover:text-sky-500 transition">Features</a>
            <a href="#security" className="hover:text-sky-500 transition">Security</a>
            <a href="#faq" className="hover:text-sky-500 transition">FAQ</a>
            <a href="#pricing" className="hover:text-sky-500 transition">Pricing</a>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={toggleTheme}
              className="w-9 h-9 rounded-lg flex items-center justify-center text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? '☀️' : '🌙'}
            </button>
            <Link to="/login">
              <Button variant="ghost" size="sm">Sign in</Button>
            </Link>
            <Link to="/signup">
              <Button size="sm">Get started</Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative pt-32 pb-24 px-6">
        <div className="absolute inset-0 overflow-hidden -z-10">
          <div className="absolute top-20 -left-20 w-96 h-96 bg-sky-300/30 dark:bg-sky-600/20 rounded-full blur-3xl animate-pulse" />
          <div className="absolute top-40 right-0 w-96 h-96 bg-indigo-300/30 dark:bg-indigo-600/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
          <div className="absolute bottom-0 left-1/3 w-96 h-96 bg-emerald-300/20 dark:bg-emerald-600/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }} />
        </div>

        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-sky-50 dark:bg-sky-500/10 border border-sky-200 dark:border-sky-500/20 text-sky-600 dark:text-sky-400 text-xs font-medium mb-6"
            >
              <Star className="w-3.5 h-3.5" />
              Trusted by 50,000+ teams worldwide
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-5xl md:text-6xl font-bold tracking-tight leading-[1.05]"
            >
              Your files,
              <br />
              <span className="bg-gradient-to-r from-sky-500 to-indigo-500 bg-clip-text text-transparent">
                beautifully organized.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="mt-6 text-lg text-slate-600 dark:text-slate-400 max-w-md leading-relaxed"
            >
              Store, share, and access your files from anywhere. Secure cloud storage
              with a premium experience designed for how you work.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="mt-8 flex flex-wrap gap-4"
            >
              <Link to="/signup">
                <Button size="lg">
                  Start for free <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
              <Link to="/login">
                <Button variant="secondary" size="lg">Sign in</Button>
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="mt-8 flex items-center gap-6 text-sm text-slate-500 dark:text-slate-400"
            >
              <span className="flex items-center gap-1.5"><Check className="w-4 h-4 text-emerald-500" /> 5 GB free</span>
              <span className="flex items-center gap-1.5"><Check className="w-4 h-4 text-emerald-500" /> No credit card</span>
              <span className="flex items-center gap-1.5"><Check className="w-4 h-4 text-emerald-500" /> Cancel anytime</span>
            </motion.div>
          </div>

          {/* Floating file cards */}
          <div className="relative h-[480px] hidden lg:block">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 }}
              className="absolute inset-0 rounded-3xl bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-900 dark:from-slate-800 dark:to-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl"
            >
              <div className="p-6">
                <div className="flex items-center gap-2 mb-6">
                  <div className="w-3 h-3 rounded-full bg-rose-400" />
                  <div className="w-3 h-3 rounded-full bg-amber-400" />
                  <div className="w-3 h-3 rounded-full bg-emerald-400" />
                </div>
                <div className="space-y-3">
                  {['My Files', 'Recent', 'Shared', 'Starred'].map((item, i) => (
                    <motion.div
                      key={item}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.5 + i * 0.1 }}
                      className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm ${
                        i === 0
                          ? 'bg-sky-50 dark:bg-sky-500/10 text-sky-600 dark:text-sky-400 font-medium'
                          : 'text-slate-500 dark:text-slate-400'
                      }`}
                    >
                      <Folder className="w-4 h-4" />
                      {item}
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>

            {floatingFiles.map((f, i) => (
              <motion.div
                key={f.name}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 + f.delay, type: 'spring' }}
                className="absolute"
                style={{
                  top: `${15 + i * 22}%`,
                  right: `${i % 2 === 0 ? '-5%' : '10%'}`,
                }}
              >
                <motion.div
                  animate={{ y: [0, -12, 0] }}
                  transition={{ duration: 4, repeat: Infinity, delay: f.delay, ease: 'easeInOut' }}
                  className="flex items-center gap-3 px-4 py-3 rounded-2xl bg-white/90 dark:bg-slate-800/90 backdrop-blur-xl border border-slate-200 dark:border-slate-700 shadow-xl min-w-[160px]"
                >
                  <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${f.color} flex items-center justify-center`}>
                    <f.icon className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-slate-700 dark:text-slate-200">{f.name}</p>
                    <p className="text-xs text-slate-400">Synced</p>
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-24 px-6 bg-slate-50 dark:bg-slate-900/50">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-2xl mx-auto mb-16"
          >
            <h2 className="text-4xl font-bold tracking-tight">Everything you need, nothing you don't</h2>
            <p className="mt-4 text-lg text-slate-600 dark:text-slate-400">
              Powerful features wrapped in a clean, intuitive interface.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                whileHover={{ y: -4 }}
                className="p-6 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm hover:shadow-xl transition-shadow"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-sky-500/10 to-indigo-500/10 flex items-center justify-center mb-4">
                  <f.icon className="w-6 h-6 text-sky-500" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{f.title}</h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Security */}
      <section id="security" className="py-24 px-6">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-xs font-medium mb-6">
              <Lock className="w-3.5 h-3.5" /> Security first
            </div>
            <h2 className="text-4xl font-bold tracking-tight mb-6">
              Your data is yours. Period.
            </h2>
            <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed mb-8">
              We built Nimbus with security at its core. Every file you upload is isolated
              to your account — no other user can access, view, or modify your data.
            </p>
            <div className="space-y-4">
              {[
                'Row-level security isolates each user\'s files',
                'Encrypted in transit and at rest',
                'No third-party tracking or ads',
                'You can delete your data anytime',
              ].map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <div className="mt-0.5 w-5 h-5 rounded-full bg-emerald-100 dark:bg-emerald-500/20 flex items-center justify-center flex-shrink-0">
                    <Check className="w-3 h-3 text-emerald-600 dark:text-emerald-400" />
                  </div>
                  <span className="text-slate-700 dark:text-slate-300">{item}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="aspect-square max-w-md mx-auto rounded-3xl bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-800 dark:to-slate-900 border border-slate-200 dark:border-slate-700 p-8 flex items-center justify-center shadow-2xl">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
                className="relative w-full h-full"
              >
                <div className="absolute inset-0 rounded-full border-2 border-dashed border-sky-300 dark:border-sky-500/30" />
                <div className="absolute inset-8 rounded-full border-2 border-dashed border-indigo-300 dark:border-indigo-500/30" />
                <div className="absolute inset-16 rounded-full border-2 border-dashed border-emerald-300 dark:border-emerald-500/30" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-sky-500 to-indigo-500 flex items-center justify-center shadow-2xl shadow-sky-500/40">
                    <Shield className="w-10 h-10 text-white" />
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-24 px-6 bg-slate-50 dark:bg-slate-900/50">
        <div className="max-w-3xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl font-bold tracking-tight text-center mb-12"
          >
            Frequently asked questions
          </motion.h2>
          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 overflow-hidden"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between px-6 py-5 text-left"
                >
                  <span className="font-semibold text-slate-800 dark:text-slate-100">{faq.q}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-slate-400 transition-transform flex-shrink-0 ${openFaq === i ? 'rotate-180' : ''}`}
                  />
                </button>
                <motion.div
                  initial={false}
                  animate={{ height: openFaq === i ? 'auto' : 0, opacity: openFaq === i ? 1 : 0 }}
                  className="overflow-hidden"
                >
                  <p className="px-6 pb-5 text-slate-600 dark:text-slate-400 leading-relaxed">{faq.a}</p>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing / Free Plan */}
      <section id="pricing" className="py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative rounded-3xl bg-gradient-to-br from-sky-500 to-indigo-600 p-1 shadow-2xl shadow-sky-500/30"
          >
            <div className="rounded-[22px] bg-white dark:bg-slate-900 p-10 md:p-14 text-center">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-sky-50 dark:bg-sky-500/10 text-sky-600 dark:text-sky-400 text-xs font-medium mb-6">
                Free Forever
              </div>
              <h2 className="text-4xl font-bold tracking-tight mb-3">Start with 5 GB free</h2>
              <p className="text-lg text-slate-600 dark:text-slate-400 max-w-md mx-auto mb-8">
                No credit card. No trial. Just sign up and start storing your files in the cloud.
              </p>
              <div className="flex flex-wrap justify-center gap-8 mb-10 text-sm text-slate-600 dark:text-slate-400">
                <span className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-500" /> 5 GB storage</span>
                <span className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-500" /> Unlimited files</span>
                <span className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-500" /> All file types</span>
              </div>
              <Link to="/signup">
                <Button size="lg" className="bg-gradient-to-r from-sky-500 to-indigo-500">
                  Create free account <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 dark:border-slate-800 py-12 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-sky-500 to-indigo-500 flex items-center justify-center">
                <Cloud className="w-4 h-4 text-white" />
              </div>
              <span className="font-bold">Nimbus</span>
            </div>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Beautiful cloud storage for the way you work.
            </p>
          </div>
          {[
            { title: 'Product', links: ['Features', 'Security', 'Pricing', 'FAQ'] },
            { title: 'Company', links: ['About', 'Blog', 'Careers', 'Contact'] },
            { title: 'Legal', links: ['Privacy', 'Terms', 'Cookies', 'Licenses'] },
          ].map((col) => (
            <div key={col.title}>
              <h4 className="font-semibold text-sm mb-4">{col.title}</h4>
              <ul className="space-y-2 text-sm text-slate-500 dark:text-slate-400">
                {col.links.map((l) => (
                  <li key={l}><a href="#" className="hover:text-sky-500 transition">{l}</a></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="max-w-7xl mx-auto mt-10 pt-8 border-t border-slate-200 dark:border-slate-800 text-sm text-slate-500 dark:text-slate-400 text-center">
          © {new Date().getFullYear()} Nimbus. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
