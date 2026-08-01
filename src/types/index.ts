export interface Profile {
  id: string;
  display_name: string;
  avatar_url: string | null;
  created_at: string;
}

export interface Folder {
  id: string;
  name: string;
  user_id: string;
  parent_id: string | null;
  created_at: string;
}

export interface FileItem {
  id: string;
  name: string;
  type: string;
  size: number;
  storage_path: string;
  url: string | null;
  folder_id: string | null;
  user_id: string;
  created_at: string;
}

export type FileCategory = 'image' | 'video' | 'pdf' | 'document' | 'archive' | 'other';

export function categorizeFile(name: string, type: string): FileCategory {
  const lower = name.toLowerCase();
  const mime = type.toLowerCase();
  if (mime.startsWith('image/') || /\.(png|jpe?g|gif|webp|svg|bmp)$/i.test(lower)) return 'image';
  if (mime.startsWith('video/)') || /\.(mp4|webm|mov|avi|mkv)$/i.test(lower)) return 'video';
  if (mime === 'application/pdf' || lower.endsWith('.pdf')) return 'pdf';
  if (/\.(zip|rar|7z|tar|gz)$/i.test(lower)) return 'archive';
  if (/\.(docx?|odt|rtf|txt|md|pages)$/i.test(lower) || mime.startsWith('text/') || mime.includes('word') || mime.includes('document')) return 'document';
  return 'other';
}
