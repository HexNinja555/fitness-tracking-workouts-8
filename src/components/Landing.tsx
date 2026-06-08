import React from 'react';
import { HERO_IMG } from '@/lib/data';
import { Timer, Dumbbell, TrendingUp, Zap, CheckCircle2, Activity } from 'lucide-react';

const features = [
  { icon: Timer, title: '20-Minute Circuits', desc: 'Efficient, structured workouts designed to fit any schedule.' },
  { icon: Zap, title: 'Smart Generator', desc: 'Personalized routines adapted to your exact fitness level.' },
  { icon: Activity, title: 'Live Rep Tracking', desc: 'Tap to log reps with countdown timers and audio-style cues.' },
  { icon: TrendingUp, title: 'Progress Charts', desc: 'Visualize streaks, reps and workouts over time.' },
  { icon: Dumbbell, title: 'Exercise Library', desc: '25+ moves organized by body part and difficulty.' },
  { icon: CheckCircle2, title: 'Achievements', desc: 'Earn badges as you build an unstoppable habit.' },
];

export const Landing: React.FC<{ onStart: () => void }> = ({ onStart }) => {
  return (
    <div className="min-h-screen bg-slate-50">
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-rose-500 via-rose-400 to-teal-500" />
        <div className="absolute inset-0 opacity-25">
          <img src={HERO_IMG} alt="fitness" className="w-full h-full object-cover" />
        </div>
        <div className="relative max-w-6xl mx-auto px-6 pt-20 pb-24 md:pt-28 md:pb-32">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/20 backdrop-blur px-4 py-1.5 text-sm font-medium text-white mb-6">
            <Zap size={15} /> FitCircuit
          </span>
          <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-tight max-w-3xl">
            Transform Your Fitness in <span className="text-amber-200">20 Minutes</span> a Day
          </h1>
          <p className="mt-5 text-lg md:text-xl text-white/90 max-w-xl">
            Personalized circuit workouts, real-time rep tracking, and progress charts that keep you motivated — all in one beautiful app.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <button
              onClick={onStart}
              className="rounded-xl bg-white px-8 py-4 font-bold text-rose-600 shadow-xl hover:scale-105 transition"
            >
              Start Your First Workout
            </button>
            <a
              href="#features"
              className="rounded-xl border-2 border-white/70 px-8 py-4 font-bold text-white hover:bg-white/10 transition"
            >
              See Features
            </a>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="max-w-6xl mx-auto px-6 py-20">
        <h2 className="text-3xl md:text-4xl font-extrabold text-center text-slate-900">Everything you need to stay consistent</h2>
        <p className="text-center text-slate-500 mt-3 max-w-xl mx-auto">A complete fitness system built for real life and real results.</p>
        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f) => (
            <div key={f.title} className="rounded-2xl bg-white p-7 shadow-sm border border-slate-100 hover:shadow-lg hover:-translate-y-1 transition">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-rose-500 to-teal-500 flex items-center justify-center text-white mb-4">
                <f.icon size={22} />
              </div>
              <h3 className="font-bold text-lg text-slate-900">{f.title}</h3>
              <p className="text-slate-500 mt-2 text-sm">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA band */}
      <section className="bg-gradient-to-r from-rose-500 to-teal-500 py-16">
        <div className="max-w-3xl mx-auto text-center px-6">
          <h2 className="text-3xl font-extrabold text-white">Ready to break a sweat?</h2>
          <p className="text-white/90 mt-3">Join FitCircuit free and complete your first 20-minute circuit today.</p>
          <button onClick={onStart} className="mt-7 rounded-xl bg-white px-8 py-4 font-bold text-rose-600 shadow-xl hover:scale-105 transition">
            Get Started Free
          </button>
        </div>
      </section>

      <footer className="bg-slate-900 text-slate-400 py-10">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between gap-6">
          <div>
            <p className="text-white font-extrabold text-lg">FitCircuit</p>
            <p className="text-sm mt-1">20-minute circuits. Real progress.</p>
          </div>
          <p className="text-sm">© {new Date().getFullYear()} FitCircuit. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};
