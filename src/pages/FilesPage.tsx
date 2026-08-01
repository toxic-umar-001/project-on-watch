import { useEffect, useRef, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Upload,
  FolderPlus,
  Grid3x3,
  List,
  Search,
  ArrowLeft,
  MoreVertical,
  Download,
  Pencil,
  Trash2,
  X,
  FileText,
  Image as ImageIcon,
  Video,
  Folder as FolderIcon,
  ChevronDown,
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useToast } from '@/context/ToastContext';
import { FileItem, Folder } from '@/types';
import {
  fetchFiles,
  fetchFolders,
  createFolder,
  renameFile,
  renameFolder,
  deleteFile,
  deleteFolder,
  uploadFilesParallel,
  getDownloadUrl,
} from '@/lib/fileService';
import { formatBytes, formatDate } from '@/lib/utils';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import { Input } from '@/components/ui/Input';
import { FileThumb } from './DashboardPage';

type SortKey = 'recent' | 'name' | 'size';
type ViewMode = 'grid' | 'list';

export function FilesPage() {
  const { user } = useAuth();
  const { toast } = useToast();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [files, setFiles] = useState<FileItem[]>([]);
  const [folders, setFolders] = useState<Folder[]>([]);
  const [currentFolder, setCurrentFolder] = useState<Folder | null>(null);
  const [folderStack, setFolderStack] = useState<Folder[]>([]);
  const [loading, setLoading] = useState(true);
  const [view, setView] = useState<ViewMode>('grid');
  const [sort, setSort] = useState<SortKey>('recent');
  const [search, setSearch] = useState('');
  const [dragging, setDragging] = useState(false);
  const [uploads, setUploads] = useState<{ name: string; progress: number }[]>([]);

  // modals
  const [newFolderOpen, setNewFolderOpen] = useState(false);
  const [newFolderName, setNewFolderName] = useState('');
  const [renameTarget, setRenameTarget] = useState<{ kind: 'file' | 'folder'; id: string; name: string } | null>(null);
  const [renameValue, setRenameValue] = useState('');
  const [menuOpen, setMenuOpen] = useState<string | null>(null);
  const [preview, setPreview] = useState<FileItem | null>(null);

  const load = useCallback(async () => {
    if (!user) return;
    setLoading(true);
    try {
      const folderId = currentFolder?.id ?? null;
      const [f, fld] = await Promise.all([
        fetchFiles(user.id, folderId),
        fetchFolders(user.id, folderId),
      ]);
      setFiles(f);
      setFolders(fld);
    } catch (e) {
      toast('Failed to load files', 'error');
    } finally {
      setLoading(false);
    }
  }, [user, currentFolder, toast]);

  useEffect(() => {
    load();
  }, [load]);

  // global search listener from topbar
  useEffect(() => {
    const handler = (e: Event) => setSearch((e as CustomEvent).detail as string);
    window.addEventListener('global-search', handler);
    return () => window.removeEventListener('global-search', handler);
  }, []);

  const handleUpload = async (fileList: FileList | File[]) => {
    if (!user) return;
    const arr = Array.from(fileList);
    if (arr.length === 0) return;
    const items = arr.map((file) => ({ name: file.name, progress: 0 }));
    setUploads(items);
    try {
      const { success, failed } = await uploadFilesParallel(
        user.id,
        arr,
        currentFolder?.id ?? null,
        (index, percent) => {
          setUploads((u) => u.map((x, i) => (i === index ? { ...x, progress: percent } : x)));
        }
      );
      setUploads([]);
      if (success.length) toast(`Uploaded ${success.length} file${success.length > 1 ? 's' : ''}`, 'success');
      failed.forEach((f) => toast(`Failed to upload ${f.file.name}`, 'error'));
    } catch (e) {
      setUploads([]);
      toast('Upload failed', 'error');
    }
    load();
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragging(false);
    if (e.dataTransfer.files.length) handleUpload(e.dataTransfer.files);
  };

  const handleCreateFolder = async () => {
    if (!user || !newFolderName.trim()) return;
    try {
      await createFolder(user.id, newFolderName.trim(), currentFolder?.id ?? null);
      toast('Folder created', 'success');
      setNewFolderName('');
      setNewFolderOpen(false);
      load();
    } catch (e) {
      toast('Failed to create folder', 'error');
    }
  };

  const handleRename = async () => {
    if (!renameTarget || !renameValue.trim()) return;
    try {
      if (renameTarget.kind === 'file') await renameFile(renameTarget.id, renameValue.trim());
      else await renameFolder(renameTarget.id, renameValue.trim());
      toast('Renamed successfully', 'success');
      setRenameTarget(null);
      load();
    } catch (e) {
      toast('Failed to rename', 'error');
    }
  };

  const handleDeleteFile = async (file: FileItem) => {
    try {
      await deleteFile(file);
      toast('File deleted', 'success');
      setMenuOpen(null);
      load();
    } catch (e) {
      toast('Failed to delete file', 'error');
    }
  };

  const handleDeleteFolder = async (folder: Folder) => {
    try {
      await deleteFolder(folder);
      toast('Folder deleted', 'success');
      setMenuOpen(null);
      load();
    } catch (e) {
      toast('Failed to delete folder', 'error');
    }
  };

  const handleDownload = async (file: FileItem) => {
    try {
      const url = await getDownloadUrl(file);
      const a = document.createElement('a');
      a.href = url;
      a.download = file.name;
      a.target = '_blank';
      document.body.appendChild(a);
      a.click();
      a.remove();
    } catch (e) {
      toast('Failed to download', 'error');
    }
  };

  const openFolder = (folder: Folder) => {
    setFolderStack((s) => [...s, ...(currentFolder ? [currentFolder] : [])]);
    setCurrentFolder(folder);
  };

  const goUp = () => {
    const stack = [...folderStack];
    const prev = stack.pop();
    setFolderStack(stack);
    setCurrentFolder(prev ?? null);
  };

  // sort + filter
  const filtered = [...files]
    .filter((f) => f.name.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => {
      if (sort === 'name') return a.name.localeCompare(b.name);
      if (sort === 'size') return b.size - a.size;
      return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
    });
  const filteredFolders = folders.filter((f) => f.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <div
      className="space-y-6"
      onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
      onDragLeave={(e) => { if (e.currentTarget === e.target) setDragging(false); }}
      onDrop={handleDrop}
    >
      <input
        ref={fileInputRef}
        type="file"
        multiple
        className="hidden"
        onChange={(e) => e.target.files && handleUpload(e.target.files)}
      />

      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3 min-w-0">
          {(currentFolder || folderStack.length > 0) && (
            <button onClick={goUp} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 flex-shrink-0">
              <ArrowLeft className="w-5 h-5" />
            </button>
          )}
          <h1 className="text-2xl font-bold text-slate-800 dark:text-white truncate">
            {currentFolder ? currentFolder.name : 'My Files'}
          </h1>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="secondary" size="sm" onClick={() => setNewFolderOpen(true)}>
            <FolderPlus className="w-4 h-4" /> New Folder
          </Button>
          <Button size="sm" onClick={() => fileInputRef.current?.click()}>
            <Upload className="w-4 h-4" /> Upload
          </Button>
        </div>
      </div>

      {/* Toolbar */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search in this folder…"
            className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 pl-10 pr-4 py-2 text-sm text-slate-700 dark:text-slate-200 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-400"
          />
        </div>
        <div className="flex items-center gap-1 rounded-xl border border-slate-200 dark:border-slate-700 p-1 bg-white dark:bg-slate-900">
          <button
            onClick={() => setView('grid')}
            className={`p-1.5 rounded-lg ${view === 'grid' ? 'bg-sky-50 dark:bg-sky-500/10 text-sky-500' : 'text-slate-400'}`}
          >
            <Grid3x3 className="w-4 h-4" />
          </button>
          <button
            onClick={() => setView('list')}
            className={`p-1.5 rounded-lg ${view === 'list' ? 'bg-sky-50 dark:bg-sky-500/10 text-sky-500' : 'text-slate-400'}`}
          >
            <List className="w-4 h-4" />
          </button>
        </div>
        <div className="relative">
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as SortKey)}
            className="appearance-none rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 pl-4 pr-9 py-2 text-sm text-slate-700 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-sky-400"
          >
            <option value="recent">Recent</option>
            <option value="name">Name</option>
            <option value="size">Size</option>
          </select>
          <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
        </div>
      </div>

      {/* Upload progress */}
      <AnimatePresence>
        {uploads.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-2"
          >
            {uploads.map((u) => (
              <div key={u.name} className="p-3 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-slate-700 dark:text-slate-200 truncate">{u.name}</span>
                  <span className="text-xs text-slate-400">{u.progress}%</span>
                </div>
                <div className="h-1.5 rounded-full bg-slate-100 dark:bg-slate-700 overflow-hidden">
                  <motion.div
                    animate={{ width: `${u.progress}%` }}
                    className="h-full rounded-full bg-gradient-to-r from-sky-500 to-indigo-500"
                  />
                </div>
              </div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Drag overlay */}
      <AnimatePresence>
        {dragging && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-sky-500/10 backdrop-blur-sm pointer-events-none"
          >
            <div className="rounded-3xl border-2 border-dashed border-sky-400 bg-white/80 dark:bg-slate-900/80 px-12 py-16 text-center">
              <Upload className="w-12 h-12 text-sky-500 mx-auto mb-3" />
              <p className="text-lg font-semibold text-slate-700 dark:text-white">Drop files to upload</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Content */}
      {loading ? (
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {Array.from({ length: 12 }).map((_, i) => (
            <div key={i} className="h-32 rounded-2xl bg-slate-100 dark:bg-slate-800 animate-pulse" />
          ))}
        </div>
      ) : filteredFolders.length === 0 && filtered.length === 0 ? (
        <div
          onClick={() => fileInputRef.current?.click()}
          className="rounded-2xl border-2 border-dashed border-slate-300 dark:border-slate-700 p-16 text-center cursor-pointer hover:border-sky-400 transition-colors"
        >
          <Upload className="w-12 h-12 text-slate-300 dark:text-slate-600 mx-auto mb-3" />
          <p className="text-slate-500 dark:text-slate-400">Drag files here or click to upload</p>
        </div>
      ) : view === 'grid' ? (
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {filteredFolders.map((f, i) => (
            <FileCard
              key={f.id}
              kind="folder"
              name={f.name}
              date={formatDate(f.created_at)}
              onOpen={() => openFolder(f)}
              onMenu={() => setMenuOpen(menuOpen === `f-${f.id}` ? null : `f-${f.id}`)}
              menuOpen={menuOpen === `f-${f.id}`}
              onRename={() => { setRenameTarget({ kind: 'folder', id: f.id, name: f.name }); setRenameValue(f.name); setMenuOpen(null); }}
              onDelete={() => handleDeleteFolder(f)}
            />
          ))}
          {filtered.map((f, i) => (
            <FileCard
              key={f.id}
              kind="file"
              file={f}
              onOpen={() => setPreview(f)}
              onMenu={() => setMenuOpen(menuOpen === `file-${f.id}` ? null : `file-${f.id}`)}
              menuOpen={menuOpen === `file-${f.id}`}
              onRename={() => { setRenameTarget({ kind: 'file', id: f.id, name: f.name }); setRenameValue(f.name); setMenuOpen(null); }}
              onDelete={() => handleDeleteFile(f)}
              onDownload={() => handleDownload(f)}
            />
          ))}
        </div>
      ) : (
        <div className="rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 dark:bg-slate-900/50 text-slate-500 dark:text-slate-400">
              <tr>
                <th className="text-left font-medium px-4 py-3">Name</th>
                <th className="text-left font-medium px-4 py-3 hidden md:table-cell">Size</th>
                <th className="text-left font-medium px-4 py-3 hidden md:table-cell">Modified</th>
                <th className="w-10"></th>
              </tr>
            </thead>
            <tbody>
              {filteredFolders.map((f) => (
                <tr key={f.id} className="border-t border-slate-100 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-900/30">
                  <td className="px-4 py-3">
                    <button onClick={() => openFolder(f)} className="flex items-center gap-3 text-slate-700 dark:text-slate-200">
                      <FolderIcon className="w-5 h-5 text-amber-400" /> {f.name}
                    </button>
                  </td>
                  <td className="px-4 py-3 text-slate-400 hidden md:table-cell">—</td>
                  <td className="px-4 py-3 text-slate-400 hidden md:table-cell">{formatDate(f.created_at)}</td>
                  <td className="px-4 py-3 relative">
                    <button onClick={() => setMenuOpen(menuOpen === `f-${f.id}` ? null : `f-${f.id}`)} className="text-slate-400 hover:text-slate-600">
                      <MoreVertical className="w-4 h-4" />
                    </button>
                    {menuOpen === `f-${f.id}` && (
                      <DropdownMenu onClose={() => setMenuOpen(null)}>
                        <MenuItem icon={Pencil} label="Rename" onClick={() => { setRenameTarget({ kind: 'folder', id: f.id, name: f.name }); setRenameValue(f.name); setMenuOpen(null); }} />
                        <MenuItem icon={Trash2} label="Delete" danger onClick={() => handleDeleteFolder(f)} />
                      </DropdownMenu>
                    )}
                  </td>
                </tr>
              ))}
              {filtered.map((f) => (
                <tr key={f.id} className="border-t border-slate-100 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-900/30">
                  <td className="px-4 py-3">
                    <button onClick={() => setPreview(f)} className="flex items-center gap-3 text-slate-700 dark:text-slate-200">
                      <ListIcon file={f} /> {f.name}
                    </button>
                  </td>
                  <td className="px-4 py-3 text-slate-400 hidden md:table-cell">{formatBytes(f.size)}</td>
                  <td className="px-4 py-3 text-slate-400 hidden md:table-cell">{formatDate(f.created_at)}</td>
                  <td className="px-4 py-3 relative">
                    <button onClick={() => setMenuOpen(menuOpen === `file-${f.id}` ? null : `file-${f.id}`)} className="text-slate-400 hover:text-slate-600">
                      <MoreVertical className="w-4 h-4" />
                    </button>
                    {menuOpen === `file-${f.id}` && (
                      <DropdownMenu onClose={() => setMenuOpen(null)}>
                        <MenuItem icon={Download} label="Download" onClick={() => handleDownload(f)} />
                        <MenuItem icon={Pencil} label="Rename" onClick={() => { setRenameTarget({ kind: 'file', id: f.id, name: f.name }); setRenameValue(f.name); setMenuOpen(null); }} />
                        <MenuItem icon={Trash2} label="Delete" danger onClick={() => handleDeleteFile(f)} />
                      </DropdownMenu>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* New folder modal */}
      <Modal open={newFolderOpen} onClose={() => setNewFolderOpen(false)} title="New Folder">
        <Input
          label="Folder name"
          placeholder="Untitled folder"
          value={newFolderName}
          onChange={(e) => setNewFolderName(e.target.value)}
          autoFocus
        />
        <div className="flex justify-end gap-2 mt-6">
          <Button variant="secondary" size="sm" onClick={() => setNewFolderOpen(false)}>Cancel</Button>
          <Button size="sm" onClick={handleCreateFolder}>Create</Button>
        </div>
      </Modal>

      {/* Rename modal */}
      <Modal open={!!renameTarget} onClose={() => setRenameTarget(null)} title="Rename">
        <Input
          label={renameTarget?.kind === 'file' ? 'File name' : 'Folder name'}
          value={renameValue}
          onChange={(e) => setRenameValue(e.target.value)}
          autoFocus
        />
        <div className="flex justify-end gap-2 mt-6">
          <Button variant="secondary" size="sm" onClick={() => setRenameTarget(null)}>Cancel</Button>
          <Button size="sm" onClick={handleRename}>Save</Button>
        </div>
      </Modal>

      {/* Preview modal */}
      <Modal open={!!preview} onClose={() => setPreview(null)} title={preview?.name || ''} maxWidth="max-w-3xl">
        {preview && <FilePreview file={preview} onDownload={() => handleDownload(preview)} />}
      </Modal>
    </div>
  );
}

function FileCard({
  kind,
  file,
  name,
  date,
  onOpen,
  onMenu,
  menuOpen,
  onRename,
  onDelete,
  onDownload,
}: {
  kind: 'file' | 'folder';
  file?: FileItem;
  name?: string;
  date?: string;
  onOpen: () => void;
  onMenu: () => void;
  menuOpen: boolean;
  onRename: () => void;
  onDelete: () => void;
  onDownload?: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -3 }}
      className="relative p-4 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm hover:shadow-md transition-shadow"
    >
      <button onClick={onOpen} className="block w-full text-left">
        {kind === 'folder' ? (
          <div className="aspect-video rounded-xl bg-gradient-to-br from-amber-400 to-orange-400 flex items-center justify-center">
            <FolderIcon className="w-10 h-10 text-white" />
          </div>
        ) : (
          file && <FileThumb file={file} />
        )}
      </button>
      <div className="mt-3 flex items-start justify-between gap-2">
        <div className="min-w-0">
          <p className="text-sm font-medium text-slate-700 dark:text-slate-200 truncate">{kind === 'file' ? file?.name : name}</p>
          <p className="text-xs text-slate-400">{kind === 'file' && file ? formatBytes(file.size) : date}</p>
        </div>
        <button onClick={onMenu} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 flex-shrink-0">
          <MoreVertical className="w-4 h-4" />
        </button>
      </div>
      {menuOpen && (
        <DropdownMenu onClose={onMenu}>
          {kind === 'file' && onDownload && <MenuItem icon={Download} label="Download" onClick={onDownload} />}
          <MenuItem icon={Pencil} label="Rename" onClick={onRename} />
          <MenuItem icon={Trash2} label="Delete" danger onClick={onDelete} />
        </DropdownMenu>
      )}
    </motion.div>
  );
}

function DropdownMenu({ children, onClose }: { children: React.ReactNode; onClose: () => void }) {
  return (
    <>
      <div className="fixed inset-0 z-40" onClick={onClose} />
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="absolute right-0 top-10 z-50 w-40 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-xl py-1"
      >
        {children}
      </motion.div>
    </>
  );
}

function MenuItem({ icon: Icon, label, onClick, danger }: { icon: typeof Download; label: string; onClick: () => void; danger?: boolean }) {
  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center gap-2 px-3 py-2 text-sm text-left transition-colors ${
        danger ? 'text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-500/10' : 'text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700'
      }`}
    >
      <Icon className="w-4 h-4" /> {label}
    </button>
  );
}

function ListIcon({ file }: { file: FileItem }) {
  if (file.type === 'image') return <ImageIcon className="w-5 h-5 text-violet-400" />;
  if (file.type === 'video') return <Video className="w-5 h-5 text-amber-400" />;
  if (file.type === 'pdf') return <FileText className="w-5 h-5 text-rose-400" />;
  return <FileText className="w-5 h-5 text-sky-400" />;
}

function FilePreview({ file, onDownload }: { file: FileItem; onDownload: () => void }) {
  return (
    <div>
      <div className="rounded-xl overflow-hidden bg-slate-100 dark:bg-slate-900 flex items-center justify-center min-h-[200px]">
        {file.type === 'image' && file.url && (
          <img src={file.url} alt={file.name} className="max-h-[60vh] w-auto object-contain" />
        )}
        {file.type === 'video' && file.url && (
          <video src={file.url} controls className="max-h-[60vh] w-full" />
        )}
        {file.type === 'pdf' && file.url && (
          <iframe src={file.url} title={file.name} className="w-full h-[60vh]" />
        )}
        {!['image', 'video', 'pdf'].includes(file.type) && (
          <div className="p-12 text-center">
            <FileText className="w-12 h-12 text-slate-300 dark:text-slate-600 mx-auto mb-3" />
            <p className="text-slate-500 dark:text-slate-400">Preview not available for this file type</p>
          </div>
        )}
      </div>
      <div className="mt-4 flex items-center justify-between">
        <div className="text-sm text-slate-500 dark:text-slate-400">
          {formatBytes(file.size)} • {formatDate(file.created_at)}
        </div>
        <Button size="sm" onClick={onDownload}>
          <Download className="w-4 h-4" /> Download
        </Button>
      </div>
    </div>
  );
}
