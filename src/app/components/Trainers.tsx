import { Award, Instagram, MessageCircle, Star } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

const trainers = [
  {
    id: 1,
    name: 'Arjun Singh',
    specialization: 'Bodybuilding & Muscle Gain',
    experience: '8 Years',
    image: 'https://images.unsplash.com/photo-1766287452845-0f64018a1c16?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw5fHxneW0lMjBib2R5YnVpbGRpbmclMjB3b3Jrb3V0fGVufDF8fHx8MTc3NzkxNTA5MXww&ixlib=rb-4.1.0&q=80&w=1080',
    expertise: 'Helped 200+ clients build muscle mass',
    certifications: ['ISSA Certified', 'Nutrition Specialist'],
    instagram: '@arjun_champion',
    whatsapp: '+91 84357 23037'
  },
  {
    id: 2,
    name: 'Priya Sharma',
    specialization: 'Weight Loss & Toning',
    experience: '6 Years',
    image: 'https://images.unsplash.com/photo-1669322893266-d6ed955021fd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxMHx8Z3ltJTIwYm9keWJ1aWxkaW5nJTIwd29ya291dHxlbnwxfHx8fDE3Nzc5MTUwOTF8MA&ixlib=rb-4.1.0&q=80&w=1080',
    expertise: 'Transformation specialist for women',
    certifications: ['ACE Certified', 'Yoga Instructor'],
    instagram: '@priya_fitness',
    whatsapp: '+91 84357 23037'
  },
  {
    id: 3,
    name: 'Vikram Patel',
    specialization: 'Strength & Power Training',
    experience: '10 Years',
    image: 'https://images.unsplash.com/photo-1772450014674-5b2035852e39?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw1fHxneW0lMjBib2R5YnVpbGRpbmclMjB3b3Jrb3V0fGVufDF8fHx8MTc3NzkxNTA5MXww&ixlib=rb-4.1.0&q=80&w=1080',
    expertise: 'Powerlifting coach & athlete mentor',
    certifications: ['NSCA-CPT', 'Sports Nutrition'],
    instagram: '@vikram_strong',
    whatsapp: '+91 84357 23037'
  },
  {
    id: 4,
    name: 'Rahul Kumar',
    specialization: 'Functional Fitness & HIIT',
    experience: '5 Years',
    image: 'https://images.unsplash.com/photo-1578924608828-79a71150f711?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw4fHxneW0lMjBib2R5YnVpbGRpbmclMjB3b3Jrb3V0fGVufDF8fHx8MTc3NzkxNTA5MXww&ixlib=rb-4.1.0&q=80&w=1080',
    expertise: 'High-intensity training expert',
    certifications: ['CrossFit L1', 'TRX Certified'],
    instagram: '@rahul_hiit',
    whatsapp: '+91 84357 23037'
  },
  {
    id: 5,
    name: 'Anjali Verma',
    specialization: 'Nutrition & Lifestyle Coaching',
    experience: '7 Years',
    image: 'https://images.unsplash.com/photo-1766287451324-9f679a2266a6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw2fHxneW0lMjBib2R5YnVpbGRpbmclMjB3b3Jrb3V0fGVufDF8fHx8MTc3NzkxNTA5MXww&ixlib=rb-4.1.0&q=80&w=1080',
    expertise: 'Holistic fitness & meal planning',
    certifications: ['Certified Nutritionist', 'Wellness Coach'],
    instagram: '@anjali_wellness',
    whatsapp: '+91 84357 23037'
  },
  {
    id: 6,
    name: 'Sanjay Gupta',
    specialization: 'Athletic Performance',
    experience: '9 Years',
    image: 'https://images.unsplash.com/photo-1641337221253-fdc7237f6b61?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw3fHxneW0lMjBib2R5YnVpbGRpbmclMjB3b3Jrb3V0fGVufDF8fHx8MTc3NzkxNTA5MXww&ixlib=rb-4.1.0&q=80&w=1080',
    expertise: 'Speed, agility, and sports training',
    certifications: ['CSCS', 'Athletic Trainer'],
    instagram: '@sanjay_performance',
    whatsapp: '+91 84357 23037'
  }
];

export function Trainers() {
  return (
    <section className="py-20 bg-[var(--gym-dark)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-[var(--gym-red)] uppercase tracking-wider text-sm">Expert Team</span>
          <h2 className="text-4xl md:text-5xl text-white mt-2 mb-4">
            MEET YOUR <span className="text-[var(--gym-red)]">CHAMPIONS</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            Our certified trainers are dedicated to helping you achieve your fitness goals with personalized guidance and motivation.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {trainers.map((trainer) => (
            <div
              key={trainer.id}
              className="group bg-gradient-to-b from-[var(--gym-darker)] to-black border border-white/10 rounded-lg overflow-hidden hover:border-[var(--gym-red)]/50 transition-all duration-300"
            >
              <div className="relative h-80 overflow-hidden">
                <ImageWithFallback
                  src={trainer.image}
                  alt={trainer.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent" />

                <div className="absolute top-4 right-4 flex gap-2">
                  <div className="bg-[var(--gym-red)] px-3 py-1 rounded-full text-xs text-white flex items-center gap-1">
                    <Star className="w-3 h-3 fill-white" />
                    <span>Expert</span>
                  </div>
                </div>

                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="text-2xl text-white mb-1">{trainer.name}</h3>
                  <p className="text-[var(--gym-red)] mb-2">{trainer.specialization}</p>
                  <div className="flex items-center gap-2 text-sm text-gray-300 mb-3">
                    <Award className="w-4 h-4" />
                    <span>{trainer.experience} Experience</span>
                  </div>
                </div>
              </div>

              <div className="p-6">
                <p className="text-gray-300 mb-4">{trainer.expertise}</p>

                <div className="mb-4">
                  <h4 className="text-sm text-white mb-2">Certifications:</h4>
                  <div className="flex flex-wrap gap-2">
                    {trainer.certifications.map((cert, idx) => (
                      <span
                        key={idx}
                        className="text-xs bg-white/5 border border-white/10 px-3 py-1 rounded-full text-gray-400"
                      >
                        {cert}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex gap-2">
                  <a
                    href={`https://wa.me/${trainer.whatsapp.replace(/\D/g, '')}?text=Hi! I want to train with ${trainer.name} at Champion Gym 2.0`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 bg-[var(--gym-red)] hover:bg-red-700 text-white py-2.5 rounded-lg transition-all flex items-center justify-center gap-2 text-sm"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>WhatsApp</span>
                  </a>
                  <a
                    href={`https://instagram.com/${trainer.instagram.replace('@', '')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-white/5 hover:bg-white/10 text-white p-2.5 rounded-lg border border-white/10 transition-all flex items-center justify-center"
                  >
                    <Instagram className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-transparent via-[var(--gym-red)]/20 to-transparent border-y border-[var(--gym-red)]/30 py-12">
            <h3 className="text-3xl md:text-4xl text-white mb-4">
              Ready to Start Your Transformation?
            </h3>
            <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
              Book a free consultation with our trainers and get a customized fitness plan designed just for you.
            </p>
            <button className="bg-[var(--gym-red)] hover:bg-red-700 text-white px-8 py-3 rounded-lg transition-all">
              Book Free Consultation
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
