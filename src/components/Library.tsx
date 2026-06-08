import React, { useMemo, useState } from 'react';
import { EXERCISES, BODY_PARTS, Exercise } from '@/lib/data';
import { Search, Heart, X, Dumbbell } from 'lucide-react';

const diffColor: Record<string, string> = {
  beginner: 'bg-emerald-100 text-emerald-700',
  intermediate: 'bg-amber-100 text-amber-700',
  advanced: 'bg-rose-100 text-rose-700',
};

export const Library: React.FC = () => {
  const [q, setQ] = useState('');
  const [part, setPart] = useState<string>('All');
  const [diff, setDiff] = useState<string>('All');
  const [active, setActive] = useState<Exercise | null>(null);
  const [favs, setFavs] = useState<string[]>(() => {
    try { return JSON.parse(localStorage.getItem('fc_favs') || '[]'); } catch { return []; }
  });

  const toggleFav = (id: string) => {
    setFavs((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
      localStorage.setItem('fc_favs', JSON.stringify(next));
      return next;
    });
  };

  const filtered = useMemo(() => {
    return EXERCISES.filter((e) => {
      if (part !== 'All' && e.bodyPart !== part) return false;
      if (diff !== 'All' && e.difficulty !== diff) return false;
      if (q && !e.name.toLowerCase().includes(q.toLowerCase())) return false;
      return true;
    });
  }, [q, part, diff]);

  return (
    <div className="max-w-6xl mx-auto px-4 md:px-6 py-6">
      <h1 className="text-2xl md:text-3xl font-extrabold text-slate-900">Exercise Library</h1>
      <p className="text-slate-500 mt-1">{EXERCISES.length} moves organized by body part & difficulty.</p>

      <div className="mt-5 relative">
        <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search exercises..."
          className="w-full rounded-xl border border-slate-200 bg-white pl-10 pr-4 py-3 outline-none focus:ring-2 focus:ring-rose-300"
        />
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {['All', ...BODY_PARTS].map((p) => (
          <button
            key={p}
            onClick={() => setPart(p)}
            className={`rounded-full px-4 py-1.5 text-sm font-medium transition ${part === p ? 'bg-slate-900 text-white' : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'}`}
          >
            {p}
          </button>
        ))}
      </div>
      <div className="mt-2 flex flex-wrap gap-2">
        {['All', 'beginner', 'intermediate', 'advanced'].map((d) => (
          <button
            key={d}
            onClick={() => setDiff(d)}
            className={`rounded-full px-3 py-1 text-xs font-medium capitalize transition ${diff === d ? 'bg-rose-500 text-white' : 'bg-white text-slate-500 border border-slate-200'}`}
          >
            {d}
          </button>
        ))}
      </div>

      <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map((e) => (
          <div key={e.id} className="group rounded-2xl bg-white border border-slate-100 shadow-sm overflow-hidden hover:shadow-lg transition cursor-pointer" onClick={() => setActive(e)}>
            <div className="relative h-40 bg-slate-100 overflow-hidden">
              <img src={e.image} alt={e.name} className="w-full h-full object-cover group-hover:scale-105 transition" />
              <button
                onClick={(ev) => { ev.stopPropagation(); toggleFav(e.id); }}
                className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/90 flex items-center justify-center shadow"
              >
                <Heart size={17} className={favs.includes(e.id) ? 'fill-rose-500 text-rose-500' : 'text-slate-400'} />
              </button>
              <span className={`absolute bottom-3 left-3 rounded-full px-2.5 py-1 text-xs font-semibold capitalize ${diffColor[e.difficulty]}`}>{e.difficulty}</span>
            </div>
            <div className="p-4">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-slate-900">{e.name}</h3>
                <span className="text-xs text-slate-400">{e.bodyPart}</span>
              </div>
              <p className="text-sm text-slate-500 mt-1 line-clamp-2">{e.description}</p>
              <div className="mt-3 flex gap-3 text-xs text-slate-500 font-medium">
                <span>{e.sets} sets</span>
                <span>{e.reps} reps</span>
                <span>{e.rest}s rest</span>
              </div>
            </div>
          </div>
        ))}
        {filtered.length === 0 && (
          <div className="col-span-full text-center py-16 text-slate-400">
            <Dumbbell className="mx-auto mb-3" /> No exercises match your filters.
          </div>
        )}
      </div>

      {active && (
        <div className="fixed inset-0 z-50 flex items-end md:items-center justify-center bg-black/60 backdrop-blur-sm p-0 md:p-4" onClick={() => setActive(null)}>
          <div className="w-full max-w-lg rounded-t-3xl md:rounded-2xl bg-white overflow-hidden" onClick={(e) => e.stopPropagation()}>
            <div className="relative h-48">
              <img src={active.image} alt={active.name} className="w-full h-full object-cover" />
              <button onClick={() => setActive(null)} className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white flex items-center justify-center shadow">
                <X size={18} />
              </button>
            </div>
            <div className="p-6">
              <div className="flex items-center gap-2">
                <h2 className="text-2xl font-extrabold text-slate-900">{active.name}</h2>
                <span className={`rounded-full px-2.5 py-1 text-xs font-semibold capitalize ${diffColor[active.difficulty]}`}>{active.difficulty}</span>
              </div>
              <p className="text-slate-600 mt-2">{active.description}</p>
              <div className="mt-4 rounded-xl bg-slate-50 p-4">
                <p className="text-sm font-bold text-slate-700 mb-1">Proper form</p>
                <p className="text-sm text-slate-600">{active.form}</p>
              </div>
              <div className="mt-4 grid grid-cols-4 gap-2 text-center">
                {[['Sets', active.sets], ['Reps', active.reps], ['Rest', active.rest + 's'], ['Gear', active.equipment]].map(([l, v]) => (
                  <div key={l} className="rounded-xl bg-slate-50 py-3">
                    <p className="text-lg font-extrabold text-slate-900">{v}</p>
                    <p className="text-xs text-slate-400">{l}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
