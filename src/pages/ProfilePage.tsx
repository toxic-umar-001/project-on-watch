import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { User, Mail, Lock, Camera, Save, KeyRound } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useToast } from '@/context/ToastContext';
import { supabase, STORAGE_BUCKET } from '@/lib/supabase';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import { getInitials } from '@/lib/utils';

export function ProfilePage() {
  const { user, profile, refreshProfile, updatePassword } = useAuth();
  const { toast } = useToast();
  const fileRef = useRef<HTMLInputElement>(null);
  const [displayName, setDisplayName] = useState(profile?.display_name || '');
  const [savingProfile, setSavingProfile] = useState(false);
  const [pwOpen, setPwOpen] = useState(false);
  const [newPw, setNewPw] = useState('');
  const [confirmPw, setConfirmPw] = useState('');
  const [savingPw, setSavingPw] = useState(false);
  const [uploadingAvatar, setUploadingAvatar] = useState(false);

  const displayNameFinal = displayName || user?.email?.split('@')[0] || 'User';

  const handleSaveProfile = async () => {
    if (!user) return;
    setSavingProfile(true);
    const { error } = await supabase
      .from('profiles')
      .update({ display_name: displayName })
      .eq('id', user.id);
    setSavingProfile(false);
    if (error) {
      toast('Failed to save profile', 'error');
      return;
    }
    await refreshProfile();
    toast('Profile updated', 'success');
  };

  const handleAvatar = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!user || !e.target.files?.[0]) return;
    const file = e.target.files[0];
    setUploadingAvatar(true);
    try {
      const path = `${user.id}/avatar_${Date.now()}_${file.name.replace(/[^a-zA-Z0-9._-]/g, '_')}`;
      const { error: upErr } = await supabase.storage.from(STORAGE_BUCKET).upload(path, file);
      if (upErr) throw new Error(upErr.message);
      const { data: pub } = supabase.storage.from(STORAGE_BUCKET).getPublicUrl(path);
      const { error: dbErr } = await supabase
        .from('profiles')
        .update({ avatar_url: pub.publicUrl })
        .eq('id', user.id);
      if (dbErr) throw new Error(dbErr.message);
      await refreshProfile();
      toast('Avatar updated', 'success');
    } catch (err) {
      toast('Failed to update avatar', 'error');
    } finally {
      setUploadingAvatar(false);
    }
  };

  const handleChangePassword = async () => {
    if (newPw.length < 6) {
      toast('Password must be at least 6 characters', 'error');
      return;
    }
    if (newPw !== confirmPw) {
      toast('Passwords do not match', 'error');
      return;
    }
    setSavingPw(true);
    const { error } = await updatePassword(newPw);
    setSavingPw(false);
    if (error) {
      toast(error, 'error');
      return;
    }
    toast('Password changed', 'success');
    setPwOpen(false);
    setNewPw('');
    setConfirmPw('');
  };

  return (
    <div className="max-w-3xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-800 dark:text-white">Profile & Settings</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">Manage your account and preferences.</p>
      </div>

      {/* Profile card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="p-6 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm"
      >
        <h2 className="text-lg font-semibold text-slate-800 dark:text-white mb-6">Profile</h2>

        <div className="flex items-center gap-6 mb-8">
          <div className="relative">
            <div className="w-20 h-20 rounded-full overflow-hidden bg-gradient-to-br from-sky-500 to-indigo-500 flex items-center justify-center text-white text-2xl font-bold">
              {profile?.avatar_url ? (
                <img src={profile.avatar_url} alt="avatar" className="w-full h-full object-cover" />
              ) : (
                getInitials(displayNameFinal, user?.email)
              )}
            </div>
            <button
              onClick={() => fileRef.current?.click()}
              disabled={uploadingAvatar}
              className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 flex items-center justify-center text-slate-500 hover:text-sky-500 shadow-md disabled:opacity-50"
            >
              <Camera className="w-3.5 h-3.5" />
            </button>
            <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handleAvatar} />
          </div>
          <div>
            <p className="font-semibold text-slate-800 dark:text-white">{displayNameFinal}</p>
            <p className="text-sm text-slate-400">{user?.email}</p>
          </div>
        </div>

        <div className="space-y-4">
          <Input
            label="Display name"
            icon={<User className="w-4 h-4" />}
            value={displayName}
            onChange={(e) => setDisplayName(e.target.value)}
            placeholder="Your name"
          />
          <Input
            label="Email"
            icon={<Mail className="w-4 h-4" />}
            value={user?.email || ''}
            disabled
          />
          <div className="flex justify-end">
            <Button onClick={handleSaveProfile} disabled={savingProfile}>
              <Save className="w-4 h-4" /> {savingProfile ? 'Saving…' : 'Save changes'}
            </Button>
          </div>
        </div>
      </motion.div>

      {/* Security card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="p-6 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm"
      >
        <h2 className="text-lg font-semibold text-slate-800 dark:text-white mb-4">Security</h2>
        <div className="flex items-center justify-between py-3 border-b border-slate-100 dark:border-slate-700">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-700 flex items-center justify-center">
              <KeyRound className="w-5 h-5 text-slate-500" />
            </div>
            <div>
              <p className="text-sm font-medium text-slate-700 dark:text-slate-200">Password</p>
              <p className="text-xs text-slate-400">Change your account password</p>
            </div>
          </div>
          <Button variant="secondary" size="sm" onClick={() => setPwOpen(true)}>
            <Lock className="w-4 h-4" /> Change
          </Button>
        </div>
      </motion.div>

      {/* Change password modal */}
      <Modal open={pwOpen} onClose={() => setPwOpen(false)} title="Change Password">
        <div className="space-y-4">
          <Input
            label="New password"
            type="password"
            icon={<Lock className="w-4 h-4" />}
            value={newPw}
            onChange={(e) => setNewPw(e.target.value)}
            placeholder="At least 6 characters"
          />
          <Input
            label="Confirm password"
            type="password"
            icon={<Lock className="w-4 h-4" />}
            value={confirmPw}
            onChange={(e) => setConfirmPw(e.target.value)}
            placeholder="Re-enter password"
          />
        </div>
        <div className="flex justify-end gap-2 mt-6">
          <Button variant="secondary" size="sm" onClick={() => setPwOpen(false)}>Cancel</Button>
          <Button size="sm" onClick={handleChangePassword} disabled={savingPw}>
            {savingPw ? 'Updating…' : 'Update password'}
          </Button>
        </div>
      </Modal>
    </div>
  );
}
