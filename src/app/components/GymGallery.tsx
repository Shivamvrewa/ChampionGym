import { Camera } from 'lucide-react';

const mediaItems = [
  { type: 'image', src: '/gym/WhatsApp Image 2026-05-15 at 8.47.26 PM (1).jpeg' },
  { type: 'image', src: '/gym/WhatsApp Image 2026-05-15 at 8.47.26 PM.jpeg' },
  { type: 'image', src: '/gym/WhatsApp Image 2026-05-15 at 8.47.27 PM.jpeg' },
  { type: 'image', src: '/gym/sailendrabhiya.jpeg' },
];

export function GymGallery() {
  return (
    <section id="gallery" className="py-20 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="flex justify-center mb-4">
            <Camera className="w-12 h-12 text-[var(--gym-red)]" />
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4 uppercase tracking-tight">
            Our <span className="text-[var(--gym-red)]">Gallery</span>
          </h2>
          <p className="text-[var(--gym-light-gray)] max-w-2xl mx-auto">
            Take a look inside Champion Gym 2.0. Our state-of-the-art facility and dedicated members in action.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="col-span-1 md:col-span-2 lg:col-span-2 row-span-2 relative group overflow-hidden rounded-xl border border-white/10">
            <video 
              src="/gym/WhatsApp Video 2026-05-15 at 8.47.26 PM.mp4" 
              className="w-full h-full object-cover aspect-video"
              controls
              muted
              autoPlay
              loop
            />
          </div>
          {mediaItems.map((item, index) => (
            <div key={index} className="relative group overflow-hidden rounded-xl border border-white/10">
              <img
                src={item.src}
                alt={`Gallery image ${index + 1}`}
                className="w-full h-auto object-contain transform transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <div className="w-12 h-12 rounded-full bg-[var(--gym-red)] flex items-center justify-center translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  <Camera className="w-6 h-6 text-white" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
