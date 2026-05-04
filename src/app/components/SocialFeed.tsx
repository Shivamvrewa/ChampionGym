import { Instagram, Youtube, Facebook, Heart, MessageCircle, Share2 } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

const instagramPosts = [
  {
    id: 1,
    image: 'https://images.unsplash.com/photo-1772450014674-5b2035852e39?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw1fHxneW0lMjBib2R5YnVpbGRpbmclMjB3b3Jrb3V0fGVufDF8fHx8MTc3NzkxNTA5MXww&ixlib=rb-4.1.0&q=80&w=1080',
    likes: 342,
    caption: 'Leg day motivation at Champion Gym 💪'
  },
  {
    id: 2,
    image: 'https://images.unsplash.com/photo-1641337221253-fdc7237f6b61?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw3fHxneW0lMjBib2R5YnVpbGRpbmclMjB3b3Jrb3V0fGVufDF8fHx8MTc3NzkxNTA5MXww&ixlib=rb-4.1.0&q=80&w=1080',
    likes: 287,
    caption: 'No excuses, only results!'
  },
  {
    id: 3,
    image: 'https://images.unsplash.com/photo-1766287452845-0f64018a1c16?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw5fHxneW0lMjBib2R5YnVpbGRpbmclMjB3b3Jrb3V0fGVufDF8fHx8MTc3NzkxNTA5MXww&ixlib=rb-4.1.0&q=80&w=1080',
    likes: 456,
    caption: 'Back day beast mode 🔥'
  },
  {
    id: 4,
    image: 'https://images.unsplash.com/photo-1766287451324-9f679a2266a6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw2fHxneW0lMjBib2R5YnVpbGRpbmclMjB3b3Jrb3V0fGVufDF8fHx8MTc3NzkxNTA5MXww&ixlib=rb-4.1.0&q=80&w=1080',
    likes: 398,
    caption: 'Champions train here! 💯'
  },
  {
    id: 5,
    image: 'https://images.unsplash.com/photo-1578924608828-79a71150f711?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw4fHxneW0lMjBib2R5YnVpbGRpbmclMjB3b3Jrb3V0fGVufDF8fHx8MTc3NzkxNTA5MXww&ixlib=rb-4.1.0&q=80&w=1080',
    likes: 521,
    caption: 'Chest day excellence ⚡'
  },
  {
    id: 6,
    image: 'https://images.unsplash.com/photo-1741156229623-da94e6d7977d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxneW0lMjBib2R5YnVpbGRpbmclMjB3b3Jrb3V0fGVufDF8fHx8MTc3NzkxNTA5MXww&ixlib=rb-4.1.0&q=80&w=1080',
    likes: 412,
    caption: 'State-of-the-art equipment 🏋️'
  }
];

const youtubeVideos = [
  {
    id: 1,
    thumbnail: 'https://images.unsplash.com/photo-1766287453739-c3ffc3f37d05?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxneW0lMjBib2R5YnVpbGRpbmclMjB3b3Jrb3V0fGVufDF8fHx8MTc3NzkxNTA5MXww&ixlib=rb-4.1.0&q=80&w=1080',
    title: 'Full Chest Workout Guide',
    views: '12K views'
  },
  {
    id: 2,
    thumbnail: 'https://images.unsplash.com/photo-1770493895453-4f758c40d11d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw0fHxneW0lMjBib2R5YnVpbGRpbmclMjB3b3Jrb3V0fGVufDF8fHx8MTc3NzkxNTA5MXww&ixlib=rb-4.1.0&q=80&w=1080',
    title: 'Transformation Journey',
    views: '8.5K views'
  },
  {
    id: 3,
    thumbnail: 'https://images.unsplash.com/photo-1758521959234-f76ef3ef84e9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwzfHxneW0lMjBib2R5YnVpbGRpbmclMjB3b3Jrb3V0fGVufDF8fHx8MTc3NzkxNTA5MXww&ixlib=rb-4.1.0&q=80&w=1080',
    title: 'Nutrition Tips for Beginners',
    views: '15K views'
  }
];

export function SocialFeed() {
  return (
    <section className="py-20 bg-[var(--gym-darker)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-[var(--gym-red)] uppercase tracking-wider text-sm">Stay Connected</span>
          <h2 className="text-4xl md:text-5xl text-white mt-2 mb-4">
            FOLLOW OUR <span className="text-[var(--gym-red)]">JOURNEY</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg mb-8">
            Join our community on social media for daily motivation, workout tips, and exclusive content.
          </p>

          <div className="flex items-center justify-center gap-4">
            <a
              href="#"
              className="group bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-6 py-3 rounded-lg transition-all flex items-center gap-2"
            >
              <Instagram className="w-5 h-5" />
              <span>@championgym2.0</span>
            </a>
            <a
              href="#"
              className="group bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-lg transition-all flex items-center gap-2"
            >
              <Youtube className="w-5 h-5" />
              <span>Champion Gym</span>
            </a>
            <a
              href="#"
              className="group bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg transition-all flex items-center gap-2"
            >
              <Facebook className="w-5 h-5" />
              <span>Champion Gym 2.0</span>
            </a>
          </div>
        </div>

        <div className="mb-16">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-2xl text-white flex items-center gap-2">
              <Instagram className="w-6 h-6 text-[var(--gym-red)]" />
              Instagram Feed
            </h3>
            <a href="#" className="text-[var(--gym-red)] hover:text-red-400 text-sm">
              View All Posts →
            </a>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {instagramPosts.map((post) => (
              <div
                key={post.id}
                className="group relative aspect-square overflow-hidden rounded-lg cursor-pointer"
              >
                <ImageWithFallback
                  src={post.image}
                  alt={post.caption}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="absolute bottom-0 left-0 right-0 p-3">
                    <div className="flex items-center gap-3 text-white text-sm mb-2">
                      <div className="flex items-center gap-1">
                        <Heart className="w-4 h-4" />
                        <span>{post.likes}</span>
                      </div>
                      <MessageCircle className="w-4 h-4" />
                      <Share2 className="w-4 h-4" />
                    </div>
                    <p className="text-xs text-gray-200 line-clamp-2">{post.caption}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-2xl text-white flex items-center gap-2">
              <Youtube className="w-6 h-6 text-[var(--gym-red)]" />
              YouTube Videos
            </h3>
            <a href="#" className="text-[var(--gym-red)] hover:text-red-400 text-sm">
              View Channel →
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {youtubeVideos.map((video) => (
              <div
                key={video.id}
                className="group bg-[var(--gym-dark)] border border-white/10 rounded-lg overflow-hidden hover:border-[var(--gym-red)]/50 transition-all cursor-pointer"
              >
                <div className="relative aspect-video overflow-hidden">
                  <ImageWithFallback
                    src={video.thumbnail}
                    alt={video.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/30 transition-colors" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="bg-[var(--gym-red)] hover:bg-red-700 rounded-full p-4 group-hover:scale-110 transition-transform">
                      <Youtube className="w-8 h-8 text-white" />
                    </div>
                  </div>
                </div>
                <div className="p-4">
                  <h4 className="text-white mb-2 group-hover:text-[var(--gym-red)] transition-colors">{video.title}</h4>
                  <p className="text-sm text-gray-400">{video.views}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 bg-gradient-to-r from-[var(--gym-red)]/10 to-transparent border border-[var(--gym-red)]/30 rounded-lg p-8 text-center">
          <h3 className="text-2xl md:text-3xl text-white mb-4">
            Join Our Online Community
          </h3>
          <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
            Get daily workout tips, nutrition advice, motivational content, and exclusive member offers on our social media channels.
          </p>
          <button className="bg-[var(--gym-red)] hover:bg-red-700 text-white px-8 py-3 rounded-lg transition-all">
            Follow Us Now
          </button>
        </div>
      </div>
    </section>
  );
}
