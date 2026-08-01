import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  FileText,
  Image as ImageIcon,
  Video,
  HardDrive,
  FolderOpen,
  Upload,
  Plus,
  TrendingUp,
  Clock,
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { FileItem, FileCategory } from '@/types';
import { fetchFiles, getTotalStorage, getFileCounts } from '@/lib/fileService';
import { formatBytes, formatDate } from '@/lib/utils';
import { Button } from '@/components/ui/Button';

export function DashboardPage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [recentFiles, setRecentFiles] = useState<FileItem[]>([]);
  const [recentImages, setRecentImages] = useState<FileItem[]>([]);
  const [totalUsed, setTotalUsed] = useState(0);
  const [counts, setCounts] = useState<Record<string, number>>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;
    (async () => {
      try {
        const [files, used, cnt] = await Promise.all([
          fetchFiles(user.id, null),
          getTotalStorage(user.id),
          getFileCounts(user.id),
        ]);
        setRecentFiles(files.slice(0, 6));
        setRecentImages(files.filter((f) => f.type === 'image').slice(0, 8));
        setTotalUsed(used);
        setCounts(cnt);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    })();
  }, [user]);

  const limit = 5 * 1024 * 1024 * 1024;
  const percent = Math.min(100, (totalUsed / limit) * 100);
  const totalFiles = Object.values(counts).reduce((a, b) => a + b, 0);

  const stats = [
    { label: 'Total Files', value: totalFiles, icon: FileText, color: 'from-sky-500 to-cyan-500' },
    { label: 'Images', value: counts.image || 0, icon: ImageIcon, color: 'from-violet-500 to-fuchsia-500' },
    { label: 'Videos', value: counts.video || 0, icon: Video, color: 'from-amber-500 to-orange-500' },
    { label: 'Storage Used', value: formatBytes(totalUsed), icon: HardDrive, color: 'from-emerald-500 to-teal-500' },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800 dark:text-white">Dashboard</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">Welcome back to your cloud storage.</p>
        </div>
        <Button onClick={() => navigate('/files')}>
          <Upload className="w-4 h-4" /> Upload files
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            className="p-5 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm"
          >
            <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${s.color} flex items-center justify-center mb-3`}>
              <s.icon className="w-5 h-5 text-white" />
            </div>
            <p className="text-2xl font-bold text-slate-800 dark:text-white">{s.value}</p>
            <p className="text-sm text-slate-500 dark:text-slate-400">{s.label}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Storage card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="p-6 rounded-2xl bg-gradient-to-br from-sky-500 to-indigo-600 text-white shadow-xl shadow-sky-500/20"
        >
          <div className="flex items-center justify-between mb-4">
            <HardDrive className="w-6 h-6" />
            <span className="text-xs font-medium bg-white/20 px-2 py-1 rounded-full">Free Plan</span>
          </div>
          <h3 className="text-lg font-semibold mb-1">Storage</h3>
          <p className="text-3xl font-bold mb-4">{formatBytes(totalUsed)}</p>
          <div className="h-2 rounded-full bg-white/20 overflow-hidden mb-2">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${percent}%` }}
              transition={{ duration: 0.8 }}
              className="h-full rounded-full bg-white"
            />
          </div>
          <p className="text-sm text-white/80">{formatBytes(limit - totalUsed)} left of {formatBytes(limit)}</p>
        </motion.div>

        {/* Quick actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="lg:col-span-2 p-6 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm"
        >
          <h3 className="text-lg font-semibold text-slate-800 dark:text-white mb-4">Quick Actions</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {[
              { label: 'Upload', icon: Upload, action: () => navigate('/files') },
              { label: 'New Folder', icon: Plus, action: () => navigate('/files') },
              { label: 'My Files', icon: FolderOpen, action: () => navigate('/files') },
              { label: 'Images', icon: ImageIcon, action: () => navigate('/files') },
            ].map((a) => (
              <motion.button
                key={a.label}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                onClick={a.action}
                className="flex flex-col items-center gap-2 p-4 rounded-xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 hover:border-sky-300 dark:hover:border-sky-500/40 transition-colors"
              >
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-sky-500/10 to-indigo-500/10 flex items-center justify-center">
                  <a.icon className="w-5 h-5 text-sky-500" />
                </div>
                <span className="text-sm font-medium text-slate-700 dark:text-slate-200">{a.label}</span>
              </motion.button>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Recent files */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-slate-800 dark:text-white flex items-center gap-2">
            <Clock className="w-5 h-5 text-slate-400" /> Recent Files
          </h2>
          <button onClick={() => navigate('/files')} className="text-sm text-sky-500 hover:text-sky-600 font-medium">
            View all
          </button>
        </div>
        {loading ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="h-28 rounded-2xl bg-slate-100 dark:bg-slate-800 animate-pulse" />
            ))}
          </div>
        ) : recentFiles.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 p-12 text-center">
            <FileText className="w-10 h-10 text-slate-300 dark:text-slate-600 mx-auto mb-3" />
            <p className="text-slate-500 dark:text-slate-400">No files yet. Upload your first file!</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {recentFiles.map((f, i) => (
              <motion.div
                key={f.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                whileHover={{ y: -3 }}
                onClick={() => navigate('/files')}
                className="cursor-pointer p-4 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm hover:shadow-md transition-shadow"
              >
                <FileThumb file={f} />
                <p className="mt-3 text-sm font-medium text-slate-700 dark:text-slate-200 truncate">{f.name}</p>
                <p className="text-xs text-slate-400">{formatDate(f.created_at)}</p>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* Recent images */}
      {recentImages.length > 0 && (
        <div>
          <h2 className="text-lg font-semibold text-slate-800 dark:text-white flex items-center gap-2 mb-4">
            <ImageIcon className="w-5 h-5 text-slate-400" /> Recent Images
          </h2>
          <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-8 gap-3">
            {recentImages.map((img, i) => (
              <motion.div
                key={img.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.05 }}
                whileHover={{ scale: 1.03 }}
                className="aspect-square rounded-xl overflow-hidden bg-slate-100 dark:bg-slate-800 cursor-pointer"
                onClick={() => navigate('/files')}
              >
                {img.url && (
                  <img src={img.url} alt={img.name} className="w-full h-full object-cover" loading="lazy" />
                )}
              </motion.div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export function FileThumb({ file }: { file: FileItem }) {
  const cat = file.type as FileCategory;
  if (cat === 'image' && file.url) {
    return (
      <div className="aspect-video rounded-xl overflow-hidden bg-slate-100 dark:bg-slate-900">
        <img src={file.url} alt={file.name} className="w-full h-full object-cover" loading="lazy" />
      </div>
    );
  }
  const icons: Record<FileCategory, { icon: typeof FileText; color: string }> = {
    image: { icon: ImageIcon, color: 'from-violet-400 to-fuchsia-400' },
    video: { icon: Video, color: 'from-amber-400 to-orange-400' },
    pdf: { icon: FileText, color: 'from-rose-400 to-pink-400' },
    document: { icon: FileText, color: 'from-sky-400 to-cyan-400' },
    archive: { icon: FileText, color: 'from-emerald-400 to-teal-400' },
    other: { icon: FileText, color: 'from-slate-400 to-slate-500' },
  };
  const cfg = icons[cat] || icons.other;
  const Icon = cfg.icon;
  return (
    <div className={`aspect-video rounded-xl bg-gradient-to-br ${cfg.color} flex items-center justify-center`}>
      <Icon className="w-8 h-8 text-white" />
    </div>
  );
}
