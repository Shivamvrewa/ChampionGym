import { Dumbbell, TrendingUp, Heart, Zap, Target, Activity } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

const workoutPrograms = [
  {
    id: 1,
    title: 'Chest Workout',
    icon: Dumbbell,
    color: 'red',
    image: 'https://images.unsplash.com/photo-1578924608828-79a71150f711?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw4fHxneW0lMjBib2R5YnVpbGRpbmclMjB3b3Jrb3V0fGVufDF8fHx8MTc3NzkxNTA5MXww&ixlib=rb-4.1.0&q=80&w=1080',
    exercises: [
      {
        name: 'Barbell Bench Press',
        sets: '4 sets × 8-12 reps',
        description: 'The king of chest exercises. Lie flat, grip slightly wider than shoulders, lower to mid-chest.',
        tips: 'Keep feet planted, arch lower back slightly, control the descent'
      },
      {
        name: 'Incline Dumbbell Press',
        sets: '3 sets × 10-12 reps',
        description: 'Set bench to 30-45°, press dumbbells up while maintaining control.',
        tips: 'Focus on upper chest contraction, avoid bouncing'
      },
      {
        name: 'Cable Flyes',
        sets: '3 sets × 12-15 reps',
        description: 'Stand centered between cables, bring handles together in arc motion.',
        tips: 'Slight bend in elbows, squeeze at peak contraction'
      }
    ]
  },
  {
    id: 2,
    title: 'Back Workout',
    icon: TrendingUp,
    color: 'red',
    image: 'https://images.unsplash.com/photo-1766287452845-0f64018a1c16?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw5fHxneW0lMjBib2R5YnVpbGRpbmclMjB3b3Jrb3V0fGVufDF8fHx8MTc3NzkxNTA5MXww&ixlib=rb-4.1.0&q=80&w=1080',
    exercises: [
      {
        name: 'Deadlift',
        sets: '4 sets × 6-8 reps',
        description: 'Hip-hinge movement. Keep bar close to body, drive through heels.',
        tips: 'Neutral spine, chest up, engage lats before pulling'
      },
      {
        name: 'Lat Pulldown',
        sets: '4 sets × 10-12 reps',
        description: 'Pull bar to upper chest, lean back slightly, control the movement.',
        tips: 'Focus on pulling with elbows, squeeze shoulder blades'
      },
      {
        name: 'Barbell Rows',
        sets: '3 sets × 8-10 reps',
        description: 'Hinge at hips, pull bar to lower chest with controlled motion.',
        tips: 'Keep core tight, avoid using momentum'
      }
    ]
  },
  {
    id: 3,
    title: 'Shoulder Workout',
    icon: Target,
    color: 'red',
    image: 'https://images.unsplash.com/photo-1772450014674-5b2035852e39?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw1fHxneW0lMjBib2R5YnVpbGRpbmclMjB3b3Jrb3V0fGVufDF8fHx8MTc3NzkxNTA5MXww&ixlib=rb-4.1.0&q=80&w=1080',
    exercises: [
      {
        name: 'Military Press',
        sets: '4 sets × 8-10 reps',
        description: 'Press bar overhead from shoulder level, lock out at top.',
        tips: 'Brace core, avoid excessive back arch'
      },
      {
        name: 'Lateral Raises',
        sets: '3 sets × 12-15 reps',
        description: 'Raise dumbbells to sides until parallel with ground.',
        tips: 'Slight bend in elbows, control the descent'
      },
      {
        name: 'Face Pulls',
        sets: '3 sets × 15-20 reps',
        description: 'Pull rope to face level, external rotation at end.',
        tips: 'Great for rear delts and shoulder health'
      }
    ]
  },
  {
    id: 4,
    title: 'Arms (Biceps & Triceps)',
    icon: Zap,
    color: 'red',
    image: 'https://images.unsplash.com/photo-1641337221253-fdc7237f6b61?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw3fHxneW0lMjBib2R5YnVpbGRpbmclMjB3b3Jrb3V0fGVufDF8fHx8MTc3NzkxNTA5MXww&ixlib=rb-4.1.0&q=80&w=1080',
    exercises: [
      {
        name: 'Barbell Curls',
        sets: '3 sets × 10-12 reps',
        description: 'Curl bar with supinated grip, full range of motion.',
        tips: 'Keep elbows stationary, avoid swinging'
      },
      {
        name: 'Tricep Dips',
        sets: '3 sets × 10-15 reps',
        description: 'Lower body by bending elbows, push back up.',
        tips: 'Lean forward slightly for more chest, upright for triceps'
      },
      {
        name: 'Hammer Curls',
        sets: '3 sets × 12-15 reps',
        description: 'Neutral grip curls targeting brachialis.',
        tips: 'Great for arm thickness and forearm development'
      }
    ]
  },
  {
    id: 5,
    title: 'Leg Day',
    icon: Activity,
    color: 'red',
    image: 'https://images.unsplash.com/photo-1766287451324-9f679a2266a6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw2fHxneW0lMjBib2R5YnVpbGRpbmclMjB3b3Jrb3V0fGVufDF8fHx8MTc3NzkxNTA5MXww&ixlib=rb-4.1.0&q=80&w=1080',
    exercises: [
      {
        name: 'Barbell Squats',
        sets: '4 sets × 8-12 reps',
        description: 'The king of leg exercises. Squat depth to parallel or below.',
        tips: 'Knees track over toes, chest up, drive through heels'
      },
      {
        name: 'Romanian Deadlifts',
        sets: '3 sets × 10-12 reps',
        description: 'Hip-hinge movement targeting hamstrings and glutes.',
        tips: 'Keep slight knee bend, feel stretch in hamstrings'
      },
      {
        name: 'Leg Press',
        sets: '3 sets × 12-15 reps',
        description: 'Press platform away, control the descent.',
        tips: 'Full range of motion without rounding lower back'
      }
    ]
  },
  {
    id: 6,
    title: 'Cardio & Fat Loss',
    icon: Heart,
    color: 'red',
    image: 'https://images.unsplash.com/photo-1758521959234-f76ef3ef84e9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwzfHxneW0lMjBib2R5YnVpbGRpbmclMjB3b3Jrb3V0fGVufDF8fHx8MTc3NzkxNTA5MXww&ixlib=rb-4.1.0&q=80&w=1080',
    exercises: [
      {
        name: 'HIIT Training',
        sets: '20-30 minutes',
        description: 'High-intensity intervals followed by rest periods.',
        tips: 'Burns maximum calories in minimum time'
      },
      {
        name: 'Treadmill Sprints',
        sets: '10 rounds',
        description: '30 seconds sprint, 60 seconds walk recovery.',
        tips: 'Great for fat loss and conditioning'
      },
      {
        name: 'Rowing Machine',
        sets: '15-20 minutes',
        description: 'Full-body cardio with low impact.',
        tips: 'Maintain proper form, drive with legs'
      }
    ]
  }
];

export function WorkoutPrograms() {
  return (
    <section className="py-20 bg-[var(--gym-darker)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-[var(--gym-red)] uppercase tracking-wider text-sm">Training Programs</span>
          <h2 className="text-4xl md:text-5xl text-white mt-2 mb-4">
            TRAIN LIKE A <span className="text-[var(--gym-red)]">CHAMPION</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            Comprehensive workout programs designed by expert trainers with step-by-step guidance for maximum results.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {workoutPrograms.map((program) => {
            const IconComponent = program.icon;
            return (
              <div
                key={program.id}
                className="group bg-[var(--gym-dark)] border border-white/10 rounded-lg overflow-hidden hover:border-[var(--gym-red)]/50 transition-all duration-300"
              >
                <div className="relative h-48 overflow-hidden">
                  <ImageWithFallback
                    src={program.image}
                    alt={program.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
                  <div className="absolute top-4 left-4 bg-[var(--gym-red)] p-3 rounded-lg">
                    <IconComponent className="w-6 h-6 text-white" />
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-2xl text-white mb-4">{program.title}</h3>

                  <div className="space-y-4">
                    {program.exercises.map((exercise, idx) => (
                      <div key={idx} className="border-l-2 border-[var(--gym-red)]/30 pl-4">
                        <div className="flex items-start justify-between mb-1">
                          <h4 className="text-white">{exercise.name}</h4>
                          <span className="text-xs text-[var(--gym-red)] whitespace-nowrap ml-2">{exercise.sets}</span>
                        </div>
                        <p className="text-sm text-gray-400 mb-1">{exercise.description}</p>
                        <p className="text-xs text-[var(--gym-light-gray)] italic">💡 {exercise.tips}</p>
                      </div>
                    ))}
                  </div>

                  <button className="w-full mt-6 bg-white/5 hover:bg-[var(--gym-red)] text-white py-3 rounded-lg border border-white/10 hover:border-[var(--gym-red)] transition-all">
                    View Full Program
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-16 bg-gradient-to-r from-[var(--gym-red)]/10 to-transparent border border-[var(--gym-red)]/30 rounded-lg p-8 text-center">
          <h3 className="text-2xl md:text-3xl text-white mb-4">Need a Custom Training Plan?</h3>
          <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
            Our expert trainers will create a personalized workout program tailored to your specific goals, fitness level, and schedule.
          </p>
          <button className="bg-[var(--gym-red)] hover:bg-red-700 text-white px-8 py-3 rounded-lg transition-all">
            Get Personal Training
          </button>
        </div>
      </div>
    </section>
  );
}
