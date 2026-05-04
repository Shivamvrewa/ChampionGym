import { TrendingUp, Calendar, Award, Play } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

const transformations = [
  {
    id: 1,
    name: 'Rajesh Kumar',
    age: 32,
    duration: '6 Months',
    beforeImage: 'https://images.unsplash.com/photo-1758521959234-f76ef3ef84e9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwzfHxneW0lMjBib2R5YnVpbGRpbmclMjB3b3Jrb3V0fGVufDF8fHx8MTc3NzkxNTA5MXww&ixlib=rb-4.1.0&q=80&w=1080',
    afterImage: 'https://images.unsplash.com/photo-1772450014674-5b2035852e39?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw1fHxneW0lMjBib2R5YnVpbGRpbmclMjB3b3Jrb3V0fGVufDF8fHx8MTc3NzkxNTA5MXww&ixlib=rb-4.1.0&q=80&w=1080',
    weightLost: '18 kg',
    achievement: 'Weight Loss',
    testimonial: 'Champion Gym transformed my life! The trainers are incredibly supportive and the facility is world-class.'
  },
  {
    id: 2,
    name: 'Priya Mishra',
    age: 28,
    duration: '4 Months',
    beforeImage: 'https://images.unsplash.com/photo-1669322893266-d6ed955021fd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxMHx8Z3ltJTIwYm9keWJ1aWxkaW5nJTIwd29ya291dHxlbnwxfHx8fDE3Nzc5MTUwOTF8MA&ixlib=rb-4.1.0&q=80&w=1080',
    afterImage: 'https://images.unsplash.com/photo-1766287451324-9f679a2266a6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw2fHxneW0lMjBib2R5YnVpbGRpbmclMjB3b3Jrb3V0fGVufDF8fHx8MTc3NzkxNTA5MXww&ixlib=rb-4.1.0&q=80&w=1080',
    weightLost: '12 kg',
    achievement: 'Body Toning',
    testimonial: 'Best decision ever! The personalized training and nutrition plan gave me amazing results.'
  },
  {
    id: 3,
    name: 'Amit Yadav',
    age: 25,
    duration: '8 Months',
    beforeImage: 'https://images.unsplash.com/photo-1741156229623-da94e6d7977d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxneW0lMjBib2R5YnVpbGRpbmclMjB3b3Jrb3V0fGVufDF8fHx8MTc3NzkxNTA5MXww&ixlib=rb-4.1.0&q=80&w=1080',
    afterImage: 'https://images.unsplash.com/photo-1766287452845-0f64018a1c16?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw5fHxneW0lMjBib2R5YnVpbGRpbmclMjB3b3Jrb3V0fGVufDF8fHx8MTc3NzkxNTA5MXww&ixlib=rb-4.1.0&q=80&w=1080',
    weightLost: '+15 kg muscle',
    achievement: 'Muscle Gain',
    testimonial: 'From skinny to strong! The trainers helped me build muscle mass I never thought possible.'
  },
  {
    id: 4,
    name: 'Deepak Singh',
    age: 35,
    duration: '5 Months',
    beforeImage: 'https://images.unsplash.com/photo-1578924608828-79a71150f711?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw4fHxneW0lMjBib2R5YnVpbGRpbmclMjB3b3Jrb3V0fGVufDF8fHx8MTc3NzkxNTA5MXww&ixlib=rb-4.1.0&q=80&w=1080',
    afterImage: 'https://images.unsplash.com/photo-1641337221253-fdc7237f6b61?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw3fHxneW0lMjBib2R5YnVpbGRpbmclMjB3b3Jrb3V0fGVufDF8fHx8MTc3NzkxNTA5MXww&ixlib=rb-4.1.0&q=80&w=1080',
    weightLost: '22 kg',
    achievement: 'Complete Transformation',
    testimonial: 'Life-changing experience! The comprehensive approach to fitness and nutrition works wonders.'
  }
];

const testimonials = [
  {
    id: 1,
    name: 'Vikram Sharma',
    role: 'Software Engineer',
    rating: 5,
    text: 'Champion Gym has the best equipment in Rewa. The trainers are knowledgeable and the environment is super motivating!',
    image: 'https://images.unsplash.com/photo-1766287453739-c3ffc3f37d05?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxneW0lMjBib2R5YnVpbGRpbmclMjB3b3Jrb3V0fGVufDF8fHx8MTc3NzkxNTA5MXww&ixlib=rb-4.1.0&q=80&w=1080'
  },
  {
    id: 2,
    name: 'Sneha Patel',
    role: 'Teacher',
    rating: 5,
    text: 'Finally found a gym that caters to women\'s fitness needs. The trainers are respectful and highly professional.',
    image: 'https://images.unsplash.com/photo-1669322893266-d6ed955021fd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxMHx8Z3ltJTIwYm9keWJ1aWxkaW5nJTIwd29ya291dHxlbnwxfHx8fDE3Nzc5MTUwOTF8MA&ixlib=rb-4.1.0&q=80&w=1080'
  },
  {
    id: 3,
    name: 'Rahul Tiwari',
    role: 'Business Owner',
    rating: 5,
    text: 'Best investment in my health! The results speak for themselves. Highly recommend to anyone serious about fitness.',
    image: 'https://images.unsplash.com/photo-1770493895453-4f758c40d11d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw0fHxneW0lMjBib2R5YnVpbGRpbmclMjB3b3Jrb3V0fGVufDF8fHx8MTc3NzkxNTA5MXww&ixlib=rb-4.1.0&q=80&w=1080'
  }
];

export function Transformation() {
  return (
    <section className="py-20 bg-[var(--gym-dark)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-[var(--gym-red)] uppercase tracking-wider text-sm">Success Stories</span>
          <h2 className="text-4xl md:text-5xl text-white mt-2 mb-4">
            REAL PEOPLE. <span className="text-[var(--gym-red)]">REAL RESULTS.</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            See how Champion Gym members transformed their lives with dedication, expert guidance, and hard work.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {transformations.map((transformation) => (
            <div
              key={transformation.id}
              className="group bg-gradient-to-b from-[var(--gym-darker)] to-black border border-white/10 rounded-lg overflow-hidden hover:border-[var(--gym-red)]/50 transition-all duration-300"
            >
              <div className="grid grid-cols-2 gap-1 relative h-80">
                <div className="relative">
                  <ImageWithFallback
                    src={transformation.beforeImage}
                    alt={`${transformation.name} before`}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-black/40" />
                  <div className="absolute top-4 left-4 bg-black/70 backdrop-blur-sm px-3 py-1 rounded-full text-xs text-white">
                    Before
                  </div>
                </div>
                <div className="relative">
                  <ImageWithFallback
                    src={transformation.afterImage}
                    alt={`${transformation.name} after`}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
                  <div className="absolute top-4 right-4 bg-[var(--gym-red)] px-3 py-1 rounded-full text-xs text-white">
                    After
                  </div>
                </div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-full p-3">
                    <TrendingUp className="w-6 h-6 text-[var(--gym-red)]" />
                  </div>
                </div>
              </div>

              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-xl text-white mb-1">{transformation.name}</h3>
                    <p className="text-sm text-gray-400">{transformation.age} years old</p>
                  </div>
                  <div className="bg-[var(--gym-red)]/20 border border-[var(--gym-red)]/30 px-3 py-1 rounded-full">
                    <span className="text-[var(--gym-red)] text-sm">{transformation.achievement}</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-[var(--gym-red)]" />
                    <span className="text-sm text-gray-300">{transformation.duration}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Award className="w-4 h-4 text-[var(--gym-red)]" />
                    <span className="text-sm text-white">{transformation.weightLost}</span>
                  </div>
                </div>

                <p className="text-gray-400 text-sm italic">"{transformation.testimonial}"</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mb-16">
          <h3 className="text-3xl text-white text-center mb-8">
            What Our <span className="text-[var(--gym-red)]">Members Say</span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((testimonial) => (
              <div
                key={testimonial.id}
                className="bg-white/5 backdrop-blur-sm border border-white/10 p-6 rounded-lg hover:border-[var(--gym-red)]/50 transition-all"
              >
                <div className="flex items-center gap-3 mb-4">
                  <ImageWithFallback
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <h4 className="text-white">{testimonial.name}</h4>
                    <p className="text-xs text-gray-400">{testimonial.role}</p>
                  </div>
                </div>

                <div className="flex gap-1 mb-3">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Award key={i} className="w-4 h-4 text-[var(--gym-red)] fill-[var(--gym-red)]" />
                  ))}
                </div>

                <p className="text-gray-300 text-sm">{testimonial.text}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-[var(--gym-red)]/10 to-transparent border border-[var(--gym-red)]/30 rounded-lg p-8 text-center">
          <h3 className="text-3xl md:text-4xl text-white mb-4">
            Ready to Write Your Success Story?
          </h3>
          <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
            Join hundreds of satisfied members who have transformed their lives at Champion Gym 2.0.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-[var(--gym-red)] hover:bg-red-700 text-white px-8 py-3 rounded-lg transition-all flex items-center justify-center gap-2">
              <span>Start Your Journey</span>
            </button>
            <button className="bg-white/5 hover:bg-white/10 text-white px-8 py-3 rounded-lg border border-white/10 transition-all flex items-center justify-center gap-2">
              <Play className="w-4 h-4" />
              <span>Watch More Stories</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
