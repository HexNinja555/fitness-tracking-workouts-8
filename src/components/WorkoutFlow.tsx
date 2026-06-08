import React, { useEffect, useRef, useState } from 'react';
import { generateWorkout, Exercise } from '@/lib/data';
import { useAuth } from '@/contexts/AuthContext';
import { supabase } from '@/lib/supabase';
import { Play, Pause, SkipForward, X, RefreshCw, Check, Trophy, Plus, Minus } from 'lucide-react';

type Stage = 'setup' | 'active' | 'done';

const Ring: React.FC<{ progress: number; children: React.ReactNode }> = ({ progress, children }) => {
  const r = 90;
  const c = 2 * Math.PI * r;
  return (
    <div className="relative w-56 h-56 mx-auto">
      <svg className="w-full h-full -rotate-90" viewBox="0 0 200 200">
        <circle cx="100" cy="100" r={r} fill="none" stroke="#e2e8f0" strokeWidth="12" />
        <circle
          cx="100" cy="100" r={r} fill="none" stroke="url(#g)" strokeWidth="12" strokeLinecap="round"
          strokeDasharray={c} strokeDashoffset={c * (1 - progress)} style={{ transition: 'stroke-dashoffset .9s linear' }}
        />
        <defs>
          <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FF6B6B" />
            <stop offset="100%" stopColor="#4ECDC4" />
          </linearGradient>
        </defs>
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">{children}</div>
    </div>
  );
};

export const WorkoutFlow: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  const { user, profile } = useAuth();
  const [stage, setStage] = useState<Stage>('setup');
  const [level, setLevel] = useState<Exercise['difficulty']>((profile?.fitness_level as any) || 'beginner');
  const [list, setList] = useState<Exercise[]>([]);
  const [idx, setIdx] = useState(0);
  const [resting, setResting] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const [running, setRunning] = useState(true);
  const [reps, setReps] = useState<Record<string, number>>({});
  const [saving, setSaving] = useState(false);
  const timer = useRef<any>(null);

  const start = () => {
    const w = generateWorkout(level);
    setList(w);
    setReps(Object.fromEntries(w.map((e) => [e.id, e.reps])));
    setIdx(0);
    setResting(false);
    setSeconds(w[0]?.duration || 40);
    setRunning(true);
    setStage('active');
  };

  const cur = list[idx];

  useEffect(() => {
    if (stage !== 'active' || !running) return;
    timer.current = setInterval(() => setSeconds((s) => Math.max(0, s - 1)), 1000);
    return () => clearInterval(timer.current);
  }, [stage, running]);

  useEffect(() => {
    if (stage !== 'active' || seconds > 0) return;
    // time elapsed -> advance
    advance();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [seconds]);

  const advance = () => {
    if (!resting) {
      // go to rest
      if (cur && cur.rest > 0 && idx < list.length - 1) {
        setResting(true);
        setSeconds(cur.rest);
      } else {
        next();
      }
    } else {
      next();
    }
  };

  const next = () => {
    if (idx >= list.length - 1) {
      finish();
      return;
    }
    const n = idx + 1;
    setIdx(n);
    setResting(false);
    setSeconds(list[n].duration);
  };

  const finish = async () => {
    clearInterval(timer.current);
    setSaving(true);
    const totalReps = Object.values(reps).reduce((a, b) => a + b, 0) * 1;
    const totalSets = list.reduce((a, e) => a + e.sets, 0);
    const calories = Math.round(list.length * 28 + totalReps * 0.4);
    if (user) {
      await supabase.from('workout_history').insert({
        user_id: user.id,
        title: `${level[0].toUpperCase() + level.slice(1)} Circuit`,
        level,
        duration_min: 20,
        total_reps: totalReps,
        total_sets: totalSets,
        calories,
        exercises: list.map((e) => ({ name: e.name, reps: reps[e.id] })),
      });
    }
    setSaving(false);
    setStage('done');
  };

  const adjustRep = (d: number) => {
    if (!cur) return;
    setReps((p) => ({ ...p, [cur.id]: Math.max(0, (p[cur.id] || 0) + d) }));
  };

  // ===== SETUP =====
  if (stage === 'setup') {
    return (
      <div className="max-w-2xl mx-auto px-4 py-8">
        <h1 className="text-2xl md:text-3xl font-extrabold text-slate-900">Generate Your Workout</h1>
        <p className="text-slate-500 mt-1">A fresh 20-minute circuit tailored to your level.</p>
        <div className="mt-6 space-y-3">
          {(['beginner', 'intermediate', 'advanced'] as const).map((l) => (
            <button
              key={l}
              onClick={() => setLevel(l)}
              className={`w-full text-left rounded-2xl border-2 p-5 transition ${level === l ? 'border-rose-500 bg-rose-50' : 'border-slate-200 bg-white hover:border-slate-300'}`}
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-bold capitalize text-slate-900">{l}</p>
                  <p className="text-sm text-slate-500">
                    {l === 'beginner' ? 'Foundational moves, lower intensity' : l === 'intermediate' ? 'More volume and tempo' : 'High intensity, advanced moves'}
                  </p>
                </div>
                {level === l && <Check className="text-rose-500" />}
              </div>
            </button>
          ))}
        </div>
        <button onClick={start} className="mt-6 w-full rounded-xl bg-gradient-to-r from-rose-500 to-teal-500 py-4 font-bold text-white shadow-lg hover:opacity-95 flex items-center justify-center gap-2">
          <Play size={20} /> Generate & Start
        </button>
      </div>
    );
  }

  // ===== DONE =====
  if (stage === 'done') {
    const totalReps = Object.values(reps).reduce((a, b) => a + b, 0);
    return (
      <div className="max-w-md mx-auto px-4 py-12 text-center">
        <div className="w-24 h-24 mx-auto rounded-full bg-gradient-to-br from-rose-500 to-teal-500 flex items-center justify-center text-white animate-[pop_.4s_ease]">
          <Trophy size={44} />
        </div>
        <h1 className="text-3xl font-extrabold text-slate-900 mt-6">Workout Complete!</h1>
        <p className="text-slate-500 mt-2">Nice work — you crushed it. Progress logged.</p>
        <div className="mt-6 grid grid-cols-3 gap-3">
          {[['Exercises', list.length], ['Reps', totalReps], ['Minutes', 20]].map(([l, v]) => (
            <div key={l} className="rounded-2xl bg-white border border-slate-100 shadow-sm py-5">
              <p className="text-2xl font-extrabold text-rose-500">{v}</p>
              <p className="text-xs text-slate-400">{l}</p>
            </div>
          ))}
        </div>
        <div className="mt-7 flex gap-3">
          <button onClick={() => setStage('setup')} className="flex-1 rounded-xl border border-slate-200 py-3 font-semibold text-slate-700 flex items-center justify-center gap-2">
            <RefreshCw size={18} /> Again
          </button>
          <button onClick={onComplete} className="flex-1 rounded-xl bg-slate-900 py-3 font-semibold text-white">
            View Dashboard
          </button>
        </div>
      </div>
    );
  }

  // ===== ACTIVE =====
  const total = resting ? cur.rest : cur.duration;
  const progress = total > 0 ? (total - seconds) / total : 0;
  return (
    <div className="max-w-xl mx-auto px-4 py-6">
      <div className="flex items-center justify-between mb-4">
        <span className="text-sm font-medium text-slate-500">Exercise {idx + 1} of {list.length}</span>
        <button onClick={() => { clearInterval(timer.current); setStage('setup'); }} className="text-slate-400 hover:text-slate-700">
          <X />
        </button>
      </div>
      <div className="h-2 rounded-full bg-slate-200 overflow-hidden mb-6">
        <div className="h-full bg-gradient-to-r from-rose-500 to-teal-500 transition-all" style={{ width: `${((idx) / list.length) * 100}%` }} />
      </div>

      <div className="rounded-3xl bg-white border border-slate-100 shadow-sm p-6 text-center">
        <span className={`inline-block rounded-full px-3 py-1 text-xs font-bold mb-4 ${resting ? 'bg-teal-100 text-teal-700' : 'bg-rose-100 text-rose-600'}`}>
          {resting ? 'REST' : cur.bodyPart.toUpperCase()}
        </span>
        <h2 className="text-2xl font-extrabold text-slate-900">{resting ? 'Take a breather' : cur.name}</h2>

        <div className="my-6">
          <Ring progress={progress}>
            <span className="text-5xl font-extrabold tabular-nums text-slate-900">{seconds}</span>
            <span className="text-xs text-slate-400 tracking-widest mt-1">SECONDS</span>
          </Ring>
        </div>

        {!resting ? (
          <>
            <img src={cur.image} alt={cur.name} className="w-full h-40 object-cover rounded-2xl" />
            <p className="text-sm text-slate-500 mt-3">{cur.form}</p>
            <div className="mt-5 flex items-center justify-center gap-4">
              <span className="text-sm text-slate-400">Reps done</span>
              <button onClick={() => adjustRep(-1)} className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center"><Minus size={18} /></button>
              <span className="text-3xl font-extrabold w-14 text-slate-900">{reps[cur.id]}</span>
              <button onClick={() => adjustRep(1)} className="w-10 h-10 rounded-full bg-rose-500 text-white flex items-center justify-center"><Plus size={18} /></button>
            </div>
          </>
        ) : (
          <p className="text-slate-500">Next up: <span className="font-bold text-slate-800">{list[idx + 1]?.name}</span></p>
        )}

        <div className="mt-6 flex gap-3">
          <button onClick={() => setRunning((r) => !r)} className="flex-1 rounded-xl border border-slate-200 py-3 font-semibold text-slate-700 flex items-center justify-center gap-2">
            {running ? <><Pause size={18} /> Pause</> : <><Play size={18} /> Resume</>}
          </button>
          <button onClick={advance} disabled={saving} className="flex-1 rounded-xl bg-gradient-to-r from-rose-500 to-teal-500 py-3 font-semibold text-white flex items-center justify-center gap-2">
            {idx === list.length - 1 && resting === false && cur.rest === 0 ? <>Finish <Check size={18} /></> : <>Next <SkipForward size={18} /></>}
          </button>
        </div>
      </div>
    </div>
  );
};
