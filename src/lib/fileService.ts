import { supabase, STORAGE_BUCKET, SUPABASE_URL, SUPABASE_ANON_KEY } from '@/lib/supabase';
import { FileItem, Folder, categorizeFile } from '@/types';

function uploadToStorage(
  path: string,
  file: File,
  accessToken: string,
  onProgress?: (percent: number) => void
): Promise<void> {
  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open('POST', `${SUPABASE_URL}/storage/v1/object/${STORAGE_BUCKET}/${path}`);
    xhr.setRequestHeader('Authorization', `Bearer ${accessToken}`);
    xhr.setRequestHeader('apikey', SUPABASE_ANON_KEY);
    xhr.setRequestHeader('x-upsert', 'false');

    xhr.upload.onprogress = (e) => {
      if (e.lengthComputable && onProgress) {
        onProgress(Math.round((e.loaded / e.total) * 100));
      }
    };

    xhr.onload = () => {
      if (xhr.status >= 200 && xhr.status < 300) resolve();
      else reject(new Error(`Upload failed (${xhr.status})`));
    };

    xhr.onerror = () => reject(new Error('Network error during upload'));
    xhr.send(file);
  });
}

export async function uploadFile(
  userId: string,
  file: File,
  folderId: string | null,
  onProgress?: (percent: number) => void
): Promise<FileItem> {
  const category = categorizeFile(file.name, file.type);
  const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, '_');
  const path = `${userId}/${Date.now()}_${safeName}`;

  const { data: sessionData } = await supabase.auth.getSession();
  const accessToken = sessionData.session?.access_token;
  if (!accessToken) throw new Error('Not authenticated');

  await uploadToStorage(path, file, accessToken, onProgress);

  const { data: pub } = supabase.storage.from(STORAGE_BUCKET).getPublicUrl(path);
  const url = pub.publicUrl;

  const { data, error: dbError } = await supabase
    .from('files')
    .insert({
      name: file.name,
      type: category,
      size: file.size,
      storage_path: path,
      url,
      folder_id: folderId,
      user_id: userId,
    })
    .select('*')
    .single();
  if (dbError) throw new Error(dbError.message);
  return data as FileItem;
}

export async function uploadFilesParallel(
  userId: string,
  files: File[],
  folderId: string | null,
  onFileProgress: (index: number, percent: number) => void
): Promise<{ success: FileItem[]; failed: { file: File; error: string }[] }> {
  const results = await Promise.allSettled(
    files.map((file, index) => uploadFile(userId, file, folderId, (p) => onFileProgress(index, p)))
  );
  const success: FileItem[] = [];
  const failed: { file: File; error: string }[] = [];
  results.forEach((r, i) => {
    if (r.status === 'fulfilled') success.push(r.value);
    else failed.push({ file: files[i], error: r.reason instanceof Error ? r.reason.message : 'Upload failed' });
  });
  return { success, failed };
}

export async function fetchFiles(userId: string, folderId: string | null): Promise<FileItem[]> {
  let query = supabase.from('files').select('*').eq('user_id', userId);
  if (folderId) query = query.eq('folder_id', folderId);
  else query = query.is('folder_id', null);
  const { data, error } = await query.order('created_at', { ascending: false });
  if (error) throw new Error(error.message);
  return (data || []) as FileItem[];
}

export async function fetchFolders(userId: string, parentId: string | null): Promise<Folder[]> {
  let query = supabase.from('folders').select('*').eq('user_id', userId);
  if (parentId) query = query.eq('parent_id', parentId);
  else query = query.is('parent_id', null);
  const { data, error } = await query.order('created_at', { ascending: false });
  if (error) throw new Error(error.message);
  return (data || []) as Folder[];
}

export async function createFolder(userId: string, name: string, parentId: string | null): Promise<Folder> {
  const { data, error } = await supabase
    .from('folders')
    .insert({ name, user_id: userId, parent_id: parentId })
    .select('*')
    .single();
  if (error) throw new Error(error.message);
  return data as Folder;
}

export async function renameFile(fileId: string, newName: string): Promise<void> {
  const { error } = await supabase.from('files').update({ name: newName }).eq('id', fileId);
  if (error) throw new Error(error.message);
}

export async function renameFolder(folderId: string, newName: string): Promise<void> {
  const { error } = await supabase.from('folders').update({ name: newName }).eq('id', folderId);
  if (error) throw new Error(error.message);
}

export async function deleteFile(file: FileItem): Promise<void> {
  const { error: storageError } = await supabase.storage
    .from(STORAGE_BUCKET)
    .remove([file.storage_path]);
  if (storageError) console.warn('Storage remove warning:', storageError.message);
  const { error } = await supabase.from('files').delete().eq('id', file.id);
  if (error) throw new Error(error.message);
}

export async function deleteFolder(folder: Folder): Promise<void> {
  const { error } = await supabase.from('folders').delete().eq('id', folder.id);
  if (error) throw new Error(error.message);
}

export async function getDownloadUrl(file: FileItem): Promise<string> {
  if (file.url) return file.url;
  const { data } = supabase.storage.from(STORAGE_BUCKET).getPublicUrl(file.storage_path);
  return data.publicUrl;
}

export async function getTotalStorage(userId: string): Promise<number> {
  const { data, error } = await supabase
    .from('files')
    .select('size')
    .eq('user_id', userId);
  if (error) throw new Error(error.message);
  return (data || []).reduce((sum, f) => sum + Number(f.size), 0);
}

export async function getFileCounts(userId: string): Promise<Record<string, number>> {
  const { data, error } = await supabase
    .from('files')
    .select('type')
    .eq('user_id', userId);
  if (error) throw new Error(error.message);
  const counts: Record<string, number> = {};
  (data || []).forEach((f) => {
    counts[f.type] = (counts[f.type] || 0) + 1;
  });
  return counts;
}
