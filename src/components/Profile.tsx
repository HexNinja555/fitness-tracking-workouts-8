import React, { useRef, useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { supabase } from '@/lib/supabase';
import { Avatar } from './Avatar';
import { LogOut, Save, Check, Camera, Loader2 } from 'lucide-react';

export const Profile: React.FC = () => {
  const { profile, user, updateProfile, signOut } = useAuth();
  const [name, setName] = useState(profile?.name || '');
  const [age, setAge] = useState(profile?.age?.toString() || '');
  const [weight, setWeight] = useState(profile?.weight?.toString() || '');
  const [level, setLevel] = useState(profile?.fitness_level || 'beginner');
  const [saved, setSaved] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');
  const fileRef = useRef<HTMLInputElement>(null);

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !user) return;
    setError('');
    if (!file.type.startsWith('image/')) { setError('Please select an image file.'); return; }
    if (file.size > 5 * 1024 * 1024) { setError('Image must be under 5MB.'); return; }
    setUploading(true);
    try {
      const ext = file.name.split('.').pop() || 'jpg';
      const path = `${user.id}/avatar-${Date.now()}.${ext}`;
      const { error: upErr } = await supabase.storage.from('avatars').upload(path, file, { upsert: true });
      if (upErr) throw upErr;
      const { data } = supabase.storage.from('avatars').getPublicUrl(path);
      await updateProfile({ avatar_url: data.publicUrl });
    } catch (err: any) {
      setError(err.message || 'Upload failed.');
    } finally {
      setUploading(false);
    }
  };

  const save = async () => {
    await updateProfile({
      name,
      age: age ? parseInt(age) : null,
      weight: weight ? parseFloat(weight) : null,
      fitness_level: level,
    });
    setSaved(true);
    setTimeout(() => setSaved(false), 1800);
  };

  return (
    <div className="max-w-lg mx-auto px-4 py-6">
      <div className="flex flex-col items-center">
        <div className="relative">
          <Avatar url={profile?.avatar_url} name={name} size={96} />
          <button
            onClick={() => fileRef.current?.click()}
            disabled={uploading}
            className="absolute bottom-0 right-0 w-9 h-9 rounded-full bg-rose-500 text-white flex items-center justify-center shadow-lg ring-2 ring-white hover:bg-rose-600 transition"
            aria-label="Upload photo"
          >
            {uploading ? <Loader2 size={16} className="animate-spin" /> : <Camera size={16} />}
          </button>
          <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handleFile} />
        </div>
        <button onClick={() => fileRef.current?.click()} className="mt-3 text-sm font-medium text-rose-600 hover:underline">
          {profile?.avatar_url ? 'Change photo' : 'Add a photo'}
        </button>
        {error && <p className="text-sm text-rose-600 mt-1">{error}</p>}
        <h1 className="text-2xl font-extrabold text-slate-900 mt-2">{name || 'Your Profile'}</h1>
        <p className="text-slate-400 text-sm">{user?.email}</p>
      </div>

      <div className="mt-8 space-y-4">
        <div>
          <label className="text-sm font-medium text-slate-600">Name</label>
          <input value={name} onChange={(e) => setName(e.target.value)} className="mt-1 w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:ring-2 focus:ring-rose-300" />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="text-sm font-medium text-slate-600">Age</label>
            <input type="number" value={age} onChange={(e) => setAge(e.target.value)} className="mt-1 w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:ring-2 focus:ring-rose-300" />
          </div>
          <div>
            <label className="text-sm font-medium text-slate-600">Weight (kg)</label>
            <input type="number" value={weight} onChange={(e) => setWeight(e.target.value)} className="mt-1 w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:ring-2 focus:ring-rose-300" />
          </div>
        </div>
        <div>
          <label className="text-sm font-medium text-slate-600">Fitness Level</label>
          <div className="mt-2 grid grid-cols-3 gap-2">
            {['beginner', 'intermediate', 'advanced'].map((l) => (
              <button key={l} onClick={() => setLevel(l)} className={`rounded-xl py-3 text-sm font-semibold capitalize transition ${level === l ? 'bg-rose-500 text-white' : 'bg-slate-100 text-slate-600'}`}>
                {l}
              </button>
            ))}
          </div>
        </div>

        <button onClick={save} className="w-full rounded-xl bg-gradient-to-r from-rose-500 to-teal-500 py-3 font-bold text-white flex items-center justify-center gap-2">
          {saved ? <><Check size={18} /> Saved!</> : <><Save size={18} /> Save Profile</>}
        </button>

        <button onClick={signOut} className="w-full rounded-xl border border-slate-200 py-3 font-semibold text-slate-600 flex items-center justify-center gap-2 hover:bg-slate-50">
          <LogOut size={18} /> Log Out
        </button>
      </div>
    </div>
  );
};
