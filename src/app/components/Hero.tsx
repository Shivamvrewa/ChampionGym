import { ArrowRight, Play } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function Hero() {
  return (
    <div className="relative h-screen">
      <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent z-10" />

      <ImageWithFallback
        src="https://images.unsplash.com/photo-1772450014674-5b2035852e39?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw1fHxneW0lMjBib2R5YnVpbGRpbmclMjB3b3Jrb3V0fGVufDF8fHx8MTc3NzkxNTA5MXww&ixlib=rb-4.1.0&q=80&w=1080"
        alt="Champion Gym Training"
        className="absolute inset-0 w-full h-full object-cover"
      />

      <div className="relative z-20 h-full flex items-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="max-w-3xl">
            <div className="mb-6">
              <span className="inline-block bg-[var(--gym-red)]/20 border border-[var(--gym-red)] text-[var(--gym-red)] px-4 py-2 rounded-full text-sm uppercase tracking-wider">
                Premium Fitness Center
              </span>
            </div>

            <h1 className="text-5xl md:text-7xl lg:text-8xl mb-6 text-white tracking-tight">
              NO EXCUSES.<br />
              <span className="text-[var(--gym-red)]">ONLY RESULTS.</span>
            </h1>

            <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-2xl">
              Transform your body, elevate your mind, and build your legacy at Rewa's most elite fitness destination.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <button className="group bg-[var(--gym-red)] hover:bg-red-700 text-white px-8 py-4 rounded-lg transition-all flex items-center justify-center gap-2">
                <span className="text-lg">Join Now</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>

              <button className="group bg-white/10 backdrop-blur-sm hover:bg-white/20 text-white px-8 py-4 rounded-lg border border-white/20 transition-all flex items-center justify-center gap-2">
                <span className="text-lg">Book Free Trial</span>
              </button>

              <button className="group bg-transparent hover:bg-white/10 text-white px-8 py-4 rounded-lg border border-white/30 transition-all flex items-center justify-center gap-2">
                <Play className="w-5 h-5" />
                <span className="text-lg">Watch Tour</span>
              </button>
            </div>

            <div className="grid grid-cols-3 gap-8 max-w-2xl">
              <div className="text-center sm:text-left">
                <div className="text-4xl md:text-5xl text-[var(--gym-red)] mb-2">500+</div>
                <div className="text-sm text-gray-400 uppercase tracking-wide">Active Members</div>
              </div>
              <div className="text-center sm:text-left">
                <div className="text-4xl md:text-5xl text-[var(--gym-red)] mb-2">15+</div>
                <div className="text-sm text-gray-400 uppercase tracking-wide">Expert Trainers</div>
              </div>
              <div className="text-center sm:text-left">
                <div className="text-4xl md:text-5xl text-[var(--gym-red)] mb-2">1000+</div>
                <div className="text-sm text-gray-400 uppercase tracking-wide">Transformations</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[var(--gym-darker)] to-transparent z-10" />
    </div>
  );
}
