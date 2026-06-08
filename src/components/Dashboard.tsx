import React, { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { useAuth } from '@/contexts/AuthContext';
import { ACHIEVEMENTS } from '@/lib/data';
import { Avatar } from './Avatar';
import { Flame, Dumbbell, TrendingUp, Zap, Play, Award, Trophy } from 'lucide-react';

type W = {
  id: string; title: string; level: string; total_reps: number; total_sets: number; calories: number; completed_at: string;
};

const Bars: React.FC<{ data: { label: string; value: number }[] }> = ({ data }) => {
  const max = Math.max(1, ...data.map((d) => d.value));
  return (
    <div className="flex items-end gap-2 h-40">
      {data.map((d, i) => (
        <div key={i} className="flex-1 flex flex-col items-center gap-1">
          <div className="w-full rounded-t-lg bg-gradient-to-t from-rose-500 to-teal-400 transition-all" style={{ height: `${(d.value / max) * 100}%`, minHeight: d.value ? 6 : 0 }} />
          <span className="text-[10px] text-slate-400">{d.label}</span>
        </div>
      ))}
    </div>
  );
};

export const Dashboard: React.FC<{ onStart: () => void }> = ({ onStart }) => {
  const { profile } = useAuth();
  const [history, setHistory] = useState<W[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase.from('workout_history').select('*').order('completed_at', { ascending: false }).limit(60)
      .then(({ data }) => { setHistory((data as W[]) || []); setLoading(false); });
  }, []);

  const totalWorkouts = history.length;
  const totalReps = history.reduce((a, w) => a + (w.total_reps || 0), 0);
  const totalCals = history.reduce((a, w) => a + (w.calories || 0), 0);

  // streak (consecutive days)
  const days = new Set(history.map((w) => new Date(w.completed_at).toDateString()));
  let streak = 0;
  for (let i = 0; i < 60; i++) {
    const d = new Date(); d.setDate(d.getDate() - i);
    if (days.has(d.toDateString())) streak++;
    else if (i === 0) continue; else break;
  }

  // last 7 days chart
  const chart = Array.from({ length: 7 }).map((_, i) => {
    const d = new Date(); d.setDate(d.getDate() - (6 - i));
    const key = d.toDateString();
    return { label: d.toLocaleDateString(undefined, { weekday: 'short' })[0], value: history.filter((w) => new Date(w.completed_at).toDateString() === key).length };
  });

  const stats = [
    { icon: Dumbbell, label: 'Workouts', value: totalWorkouts, color: 'from-rose-500 to-rose-400' },
    { icon: Flame, label: 'Day Streak', value: streak, color: 'from-orange-500 to-amber-400' },
    { icon: TrendingUp, label: 'Total Reps', value: totalReps, color: 'from-teal-500 to-emerald-400' },
    { icon: Zap, label: 'Calories', value: totalCals, color: 'from-violet-500 to-fuchsia-400' },
  ];

  return (
    <div className="max-w-5xl mx-auto px-4 md:px-6 py-6">
      <div className="rounded-3xl bg-gradient-to-r from-rose-500 to-teal-500 p-6 md:p-8 text-white relative overflow-hidden">
        <div className="flex items-center gap-4">
          <Avatar url={profile?.avatar_url} name={profile?.name} size={56} className="ring-white/60" />
          <div>
            <h1 className="text-2xl md:text-3xl font-extrabold">Hey {profile?.name || 'athlete'}!</h1>
            <p className="text-white/90 mt-0.5">{totalWorkouts ? 'Keep the momentum going!' : 'Ready for your first workout?'}</p>
          </div>
        </div>
        <button onClick={onStart} className="mt-5 inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 font-bold text-rose-600 shadow hover:scale-105 transition">
          <Play size={18} /> Start Workout
        </button>
      </div>

      <div className="mt-6 grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s) => (
          <div key={s.label} className="rounded-2xl bg-white border border-slate-100 shadow-sm p-5">
            <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${s.color} flex items-center justify-center text-white mb-3`}>
              <s.icon size={18} />
            </div>
            <p className="text-2xl font-extrabold text-slate-900">{s.value}</p>
            <p className="text-sm text-slate-400">{s.label}</p>
          </div>
        ))}
      </div>

      <div className="mt-6 grid lg:grid-cols-2 gap-6">
        <div className="rounded-2xl bg-white border border-slate-100 shadow-sm p-6">
          <h3 className="font-bold text-slate-900 mb-4">This Week</h3>
          <Bars data={chart} />
        </div>

        <div className="rounded-2xl bg-white border border-slate-100 shadow-sm p-6">
          <h3 className="font-bold text-slate-900 mb-4 flex items-center gap-2"><Award size={18} className="text-amber-500" /> Achievements</h3>
          <div className="grid grid-cols-5 gap-2">
            {ACHIEVEMENTS.map((a) => {
              const earned = totalWorkouts >= a.count;
              return (
                <div key={a.count} className={`rounded-xl p-2 text-center ${earned ? 'bg-amber-50' : 'bg-slate-50 opacity-50'}`} title={a.desc}>
                  <Trophy size={20} className={`mx-auto ${earned ? 'text-amber-500' : 'text-slate-300'}`} />
                  <p className="text-[10px] mt-1 font-semibold text-slate-600 leading-tight">{a.label}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="mt-6 rounded-2xl bg-white border border-slate-100 shadow-sm p-6">
        <h3 className="font-bold text-slate-900 mb-4">Recent Workouts</h3>
        {loading ? (
          <div className="space-y-3">{[1, 2, 3].map((i) => <div key={i} className="h-14 rounded-xl bg-slate-100 animate-pulse" />)}</div>
        ) : history.length === 0 ? (
          <div className="text-center py-10 text-slate-400">
            <Dumbbell className="mx-auto mb-2" /> No workouts yet. Start your first circuit!
          </div>
        ) : (
          <div className="space-y-3">
            {history.slice(0, 8).map((w) => (
              <div key={w.id} className="flex items-center justify-between rounded-xl bg-slate-50 px-4 py-3">
                <div>
                  <p className="font-semibold text-slate-800">{w.title}</p>
                  <p className="text-xs text-slate-400">{new Date(w.completed_at).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })} · {w.total_reps} reps · {w.calories} cal</p>
                </div>
                <span className="text-xs font-medium text-teal-600 capitalize">{w.level}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
