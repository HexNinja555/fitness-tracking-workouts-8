export type Exercise = {
  id: string;
  name: string;
  bodyPart: 'Arms' | 'Legs' | 'Core' | 'Cardio' | 'Full Body';
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  phase: 1 | 2 | 3;
  description: string;
  form: string;
  reps: number;
  sets: number;
  rest: number; // seconds
  duration: number; // seconds per set
  equipment: 'None' | 'Dumbbells' | 'Mat' | 'Bands';
  image: string;
};

const IMG = [
  'https://d64gsuwffb70l.cloudfront.net/6a27081a05e8c3edce5f3a57_1780943014019_47cc5648.jpg',
  'https://d64gsuwffb70l.cloudfront.net/6a27081a05e8c3edce5f3a57_1780943016466_99fe2a5f.jpg',
  'https://d64gsuwffb70l.cloudfront.net/6a27081a05e8c3edce5f3a57_1780943025905_5ec1b61a.png',
  'https://d64gsuwffb70l.cloudfront.net/6a27081a05e8c3edce5f3a57_1780943026386_c05ae996.png',
  'https://d64gsuwffb70l.cloudfront.net/6a27081a05e8c3edce5f3a57_1780943028599_1fed6b77.png',
  'https://d64gsuwffb70l.cloudfront.net/6a27081a05e8c3edce5f3a57_1780943021956_10b228b0.jpg',
];

export const HERO_IMG =
  'https://d64gsuwffb70l.cloudfront.net/6a27081a05e8c3edce5f3a57_1780942999665_da4f8423.jpg';

let _id = 0;
const make = (
  name: string,
  bodyPart: Exercise['bodyPart'],
  difficulty: Exercise['difficulty'],
  phase: Exercise['phase'],
  description: string,
  form: string,
  reps: number,
  sets: number,
  rest: number,
  equipment: Exercise['equipment']
): Exercise => ({
  id: `ex-${++_id}`,
  name,
  bodyPart,
  difficulty,
  phase,
  description,
  form,
  reps,
  sets,
  rest,
  duration: 40,
  equipment,
  image: IMG[_id % IMG.length],
});

export const EXERCISES: Exercise[] = [
  make('Push-ups', 'Arms', 'beginner', 1, 'Classic upper-body builder targeting chest, shoulders and triceps.', 'Keep your core tight and body in a straight line. Lower until elbows reach 90°.', 12, 3, 30, 'None'),
  make('Incline Push-ups', 'Arms', 'beginner', 1, 'Easier push-up variation using an elevated surface.', 'Place hands on a bench, keep back flat, lower chest to the edge.', 15, 3, 30, 'None'),
  make('Tricep Dips', 'Arms', 'intermediate', 2, 'Bodyweight dips that isolate the triceps.', 'Hands on a chair behind you, lower until elbows hit 90°, press up.', 12, 3, 30, 'None'),
  make('Dumbbell Curls', 'Arms', 'intermediate', 2, 'Build bicep strength with controlled curls.', 'Elbows tucked, curl weights up without swinging.', 12, 3, 45, 'Dumbbells'),
  make('Diamond Push-ups', 'Arms', 'advanced', 3, 'Advanced push-up emphasizing the triceps.', 'Form a diamond with your hands under chest, keep elbows close.', 10, 4, 45, 'None'),
  make('Pike Push-ups', 'Arms', 'advanced', 3, 'Shoulder-focused push-up in an inverted-V position.', 'Hips high, lower the crown of your head toward the floor.', 10, 3, 45, 'None'),

  make('Bodyweight Squats', 'Legs', 'beginner', 1, 'Foundational lower-body movement for quads and glutes.', 'Feet shoulder-width, sit back into hips, knees tracking toes.', 15, 3, 30, 'None'),
  make('Lunges', 'Legs', 'beginner', 1, 'Single-leg strength and balance builder.', 'Step forward, drop back knee toward floor, push through front heel.', 12, 3, 30, 'None'),
  make('Glute Bridges', 'Legs', 'beginner', 1, 'Activate and strengthen the glutes and hamstrings.', 'On your back, drive hips up, squeeze glutes at the top.', 15, 3, 30, 'Mat'),
  make('Jump Squats', 'Legs', 'intermediate', 2, 'Explosive squat variation for power.', 'Squat down then jump explosively, land soft with bent knees.', 12, 3, 40, 'None'),
  make('Bulgarian Split Squat', 'Legs', 'advanced', 3, 'Demanding single-leg squat for serious leg growth.', 'Rear foot elevated, lower straight down, keep torso upright.', 10, 4, 45, 'None'),
  make('Pistol Squat', 'Legs', 'advanced', 3, 'Single-leg squat requiring strength and balance.', 'Extend one leg forward, lower on the other leg with control.', 6, 3, 60, 'None'),

  make('Plank', 'Core', 'beginner', 1, 'Isometric core stability hold.', 'Forearms down, body straight, brace abs and glutes.', 1, 3, 30, 'Mat'),
  make('Crunches', 'Core', 'beginner', 1, 'Classic abdominal flexion exercise.', 'Lift shoulder blades off floor, exhale, avoid pulling your neck.', 20, 3, 25, 'Mat'),
  make('Bicycle Crunches', 'Core', 'intermediate', 2, 'Dynamic oblique and ab exercise.', 'Alternate elbow to opposite knee with a pedaling motion.', 20, 3, 30, 'Mat'),
  make('Russian Twists', 'Core', 'intermediate', 2, 'Rotational core strength for the obliques.', 'Lean back, lift feet, rotate torso side to side.', 24, 3, 30, 'Mat'),
  make('Hanging Leg Raises', 'Core', 'advanced', 3, 'Advanced lower-ab and hip-flexor builder.', 'Hang from a bar, raise straight legs to parallel, lower slow.', 12, 4, 45, 'None'),
  make('Hollow Hold', 'Core', 'advanced', 3, 'Gymnastics-style full-core tension hold.', 'Lower back pressed to floor, arms and legs extended off ground.', 1, 3, 40, 'Mat'),

  make('Jumping Jacks', 'Cardio', 'beginner', 1, 'Full-body cardio warm-up staple.', 'Jump feet out while raising arms overhead, keep a steady rhythm.', 30, 3, 20, 'None'),
  make('High Knees', 'Cardio', 'beginner', 1, 'Cardio drill that elevates the heart rate fast.', 'Run in place driving knees to hip height, pump arms.', 30, 3, 25, 'None'),
  make('Mountain Climbers', 'Cardio', 'intermediate', 2, 'Cardio and core combo in a plank position.', 'Drive knees toward chest quickly, keep hips low.', 30, 3, 30, 'None'),
  make('Burpees', 'Cardio', 'advanced', 3, 'Total-body conditioning powerhouse.', 'Squat, kick to plank, push-up, jump up explosively.', 12, 4, 45, 'None'),
  make('Tuck Jumps', 'Cardio', 'advanced', 3, 'Explosive plyometric jump.', 'Jump and pull knees toward chest, land softly.', 12, 3, 45, 'None'),

  make('Bear Crawl', 'Full Body', 'intermediate', 2, 'Crawling movement that hits the whole body.', 'Knees hover off floor, move opposite hand and foot together.', 20, 3, 35, 'None'),
  make('Inchworm', 'Full Body', 'beginner', 1, 'Mobility and core full-body flow.', 'Hinge forward, walk hands to plank, walk back, stand.', 10, 3, 30, 'Mat'),
  make('Thrusters', 'Full Body', 'advanced', 3, 'Squat-to-press compound builder.', 'Squat with dumbbells at shoulders, drive up and press overhead.', 12, 4, 45, 'Dumbbells'),
];

export const BODY_PARTS = ['Arms', 'Legs', 'Core', 'Cardio', 'Full Body'] as const;

export function generateWorkout(level: Exercise['difficulty']) {
  const order: Exercise['difficulty'][] =
    level === 'beginner' ? ['beginner'] : level === 'intermediate' ? ['beginner', 'intermediate'] : ['intermediate', 'advanced'];
  const pool = EXERCISES.filter((e) => order.includes(e.difficulty));
  // pick variety across body parts
  const byPart: Record<string, Exercise[]> = {};
  pool.forEach((e) => {
    byPart[e.bodyPart] = byPart[e.bodyPart] || [];
    byPart[e.bodyPart].push(e);
  });
  const parts = Object.keys(byPart);
  const picks: Exercise[] = [];
  let i = 0;
  while (picks.length < 7 && parts.length) {
    const part = parts[i % parts.length];
    const arr = byPart[part];
    if (arr && arr.length) {
      const idx = Math.floor(Math.random() * arr.length);
      picks.push(arr.splice(idx, 1)[0]);
    }
    i++;
    if (i > 40) break;
  }
  return picks;
}

export const ACHIEVEMENTS = [
  { count: 1, label: 'First Step', desc: 'Completed your first workout' },
  { count: 5, label: 'Getting Started', desc: '5 workouts done' },
  { count: 10, label: 'Committed', desc: '10 workouts done' },
  { count: 25, label: 'Athlete', desc: '25 workouts done' },
  { count: 50, label: 'Unstoppable', desc: '50 workouts done' },
];
