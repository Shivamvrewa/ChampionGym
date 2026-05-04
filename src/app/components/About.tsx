import { Target, Award, Users, MapPin } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function About() {
  return (
    <section className="py-20 bg-[var(--gym-dark)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="mb-6">
              <span className="text-[var(--gym-red)] uppercase tracking-wider text-sm">About Champion Gym 2.0</span>
              <h2 className="text-4xl md:text-5xl text-white mt-2 mb-4">
                BUILD YOUR <span className="text-[var(--gym-red)]">LEGACY</span>
              </h2>
            </div>

            <p className="text-gray-300 text-lg mb-6 leading-relaxed">
              Located in the heart of Rewa, Madhya Pradesh, Champion Gym 2.0 is your ultimate destination for transformation. We're not just a gym—we're a movement dedicated to helping you achieve your fitness goals with world-class equipment, expert trainers, and an unmatched training environment.
            </p>

            <p className="text-gray-300 text-lg mb-8 leading-relaxed">
              Whether you're a beginner starting your fitness journey, an athlete pushing your limits, or a bodybuilder sculpting your physique, we provide the tools, knowledge, and motivation to help you succeed.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
              <div className="bg-white/5 backdrop-blur-sm border border-white/10 p-6 rounded-lg">
                <div className="bg-[var(--gym-red)]/20 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                  <Target className="w-6 h-6 text-[var(--gym-red)]" />
                </div>
                <h3 className="text-xl text-white mb-2">Our Mission</h3>
                <p className="text-gray-400">Empowering individuals to achieve peak physical and mental performance through expert guidance and premium facilities.</p>
              </div>

              <div className="bg-white/5 backdrop-blur-sm border border-white/10 p-6 rounded-lg">
                <div className="bg-[var(--gym-red)]/20 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                  <Award className="w-6 h-6 text-[var(--gym-red)]" />
                </div>
                <h3 className="text-xl text-white mb-2">Quality Equipment</h3>
                <p className="text-gray-400">State-of-the-art machines and free weights from leading brands for optimal training results.</p>
              </div>
            </div>

            <div className="bg-gradient-to-r from-[var(--gym-red)]/20 to-transparent border border-[var(--gym-red)]/30 p-6 rounded-lg">
              <div className="flex items-start gap-4">
                <MapPin className="w-6 h-6 text-[var(--gym-red)] flex-shrink-0 mt-1" />
                <div>
                  <h4 className="text-white text-lg mb-2">Visit Us</h4>
                  <p className="text-gray-300">Front of Rajput Gun Service, Rewa, Madhya Pradesh, India</p>
                  <button className="mt-4 text-[var(--gym-red)] hover:text-red-400 transition-colors text-sm flex items-center gap-2">
                    View on Google Maps →
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-4">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1741156229623-da94e6d7977d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxneW0lMjBib2R5YnVpbGRpbmclMjB3b3Jrb3V0fGVufDF8fHx8MTc3NzkxNTA5MXww&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Gym Equipment"
                className="w-full h-64 object-cover rounded-lg"
              />
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1770493895453-4f758c40d11d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw0fHxneW0lMjBib2R5YnVpbGRpbmclMjB3b3Jrb3V0fGVufDF8fHx8MTc3NzkxNTA5MXww&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Dumbbells"
                className="w-full h-48 object-cover rounded-lg"
              />
            </div>
            <div className="space-y-4 pt-8">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1641337221253-fdc7237f6b61?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw3fHxneW0lMjBib2R5YnVpbGRpbmclMjB3b3Jrb3V0fGVufDF8fHx8MTc3NzkxNTA5MXww&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Training"
                className="w-full h-48 object-cover rounded-lg"
              />
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1766287453739-c3ffc3f37d05?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxneW0lMjBib2R5YnVpbGRpbmclMjB3b3Jrb3V0fGVufDF8fHx8MTc3NzkxNTA5MXww&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Workout"
                className="w-full h-64 object-cover rounded-lg"
              />
            </div>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="text-center p-6 bg-white/5 backdrop-blur-sm border border-white/10 rounded-lg">
            <Users className="w-8 h-8 text-[var(--gym-red)] mx-auto mb-3" />
            <div className="text-3xl text-white mb-1">500+</div>
            <div className="text-gray-400 text-sm uppercase tracking-wide">Members</div>
          </div>
          <div className="text-center p-6 bg-white/5 backdrop-blur-sm border border-white/10 rounded-lg">
            <Award className="w-8 h-8 text-[var(--gym-red)] mx-auto mb-3" />
            <div className="text-3xl text-white mb-1">15+</div>
            <div className="text-gray-400 text-sm uppercase tracking-wide">Trainers</div>
          </div>
          <div className="text-center p-6 bg-white/5 backdrop-blur-sm border border-white/10 rounded-lg">
            <Target className="w-8 h-8 text-[var(--gym-red)] mx-auto mb-3" />
            <div className="text-3xl text-white mb-1">1000+</div>
            <div className="text-gray-400 text-sm uppercase tracking-wide">Transformations</div>
          </div>
          <div className="text-center p-6 bg-white/5 backdrop-blur-sm border border-white/10 rounded-lg">
            <Award className="w-8 h-8 text-[var(--gym-red)] mx-auto mb-3" />
            <div className="text-3xl text-white mb-1">8</div>
            <div className="text-gray-400 text-sm uppercase tracking-wide">Years Strong</div>
          </div>
        </div>
      </div>
    </section>
  );
}
