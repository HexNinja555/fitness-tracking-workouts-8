import React, { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { Landing } from './Landing';
import { AuthModal } from './AuthModal';
import { Dashboard } from './Dashboard';
import { WorkoutFlow } from './WorkoutFlow';
import { Library } from './Library';
import { Profile } from './Profile';
import { Avatar } from './Avatar';
import { LayoutDashboard, Dumbbell, BookOpen, User, Zap, Loader2 } from 'lucide-react';

type Tab = 'dashboard' | 'workout' | 'library' | 'profile';

const tabs: { id: Tab; label: string; icon: any }[] = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'workout', label: 'Workout', icon: Dumbbell },
  { id: 'library', label: 'Library', icon: BookOpen },
  { id: 'profile', label: 'Profile', icon: User },
];

const AppLayout: React.FC = () => {
  const { user, profile, loading } = useAuth();
  const [showAuth, setShowAuth] = useState(false);
  const [tab, setTab] = useState<Tab>('dashboard');

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <Loader2 className="animate-spin text-rose-500" size={36} />
      </div>
    );
  }

  if (!user) {
    return (
      <>
        <Landing onStart={() => setShowAuth(true)} />
        {showAuth && <AuthModal onClose={() => setShowAuth(false)} />}
      </>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 md:flex">
      {/* Desktop sidebar */}
      <aside className="hidden md:flex md:flex-col w-60 bg-white border-r border-slate-100 p-5 sticky top-0 h-screen">
        <div className="flex items-center gap-2 mb-8">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-rose-500 to-teal-500 flex items-center justify-center text-white"><Zap size={18} /></div>
          <span className="font-extrabold text-lg text-slate-900">FitCircuit</span>
        </div>
        <nav className="space-y-1">
          {tabs.map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`w-full flex items-center gap-3 rounded-xl px-4 py-3 font-medium transition ${tab === t.id ? 'bg-rose-50 text-rose-600' : 'text-slate-500 hover:bg-slate-50'}`}
            >
              <t.icon size={20} /> {t.label}
            </button>
          ))}
        </nav>

        <button
          onClick={() => setTab('profile')}
          className="mt-auto flex items-center gap-3 rounded-xl p-2 hover:bg-slate-50 transition text-left"
        >
          <Avatar url={profile?.avatar_url} name={profile?.name} size={40} />
          <div className="min-w-0">
            <p className="font-semibold text-slate-800 text-sm truncate">{profile?.name || 'Athlete'}</p>
            <p className="text-xs text-slate-400 capitalize">{profile?.fitness_level}</p>
          </div>
        </button>
      </aside>

      {/* Main */}
      <main className="flex-1 pb-24 md:pb-8">
        {/* Mobile header */}
        <header className="md:hidden sticky top-0 z-30 bg-white/90 backdrop-blur border-b border-slate-100 px-4 py-3 flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-rose-500 to-teal-500 flex items-center justify-center text-white"><Zap size={16} /></div>
          <span className="font-extrabold text-slate-900">FitCircuit</span>
          <button onClick={() => setTab('profile')} className="ml-auto">
            <Avatar url={profile?.avatar_url} name={profile?.name} size={34} />
          </button>
        </header>

        <div className="md:pt-4">
          {tab === 'dashboard' && <Dashboard onStart={() => setTab('workout')} />}
          {tab === 'workout' && <WorkoutFlow onComplete={() => setTab('dashboard')} />}
          {tab === 'library' && <Library />}
          {tab === 'profile' && <Profile />}
        </div>
      </main>

      {/* Mobile bottom nav */}
      <nav className="md:hidden fixed bottom-0 inset-x-0 z-30 bg-white border-t border-slate-100 flex">
        {tabs.map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={`flex-1 flex flex-col items-center gap-0.5 py-2.5 transition ${tab === t.id ? 'text-rose-600' : 'text-slate-400'}`}
          >
            <t.icon size={22} />
            <span className="text-[10px] font-medium">{t.label}</span>
          </button>
        ))}
      </nav>
    </div>
  );
};

export default AppLayout;
