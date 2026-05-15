import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';
import { useState } from 'react';

export function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    goal: 'weight-loss',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <section className="py-20 bg-[var(--gym-dark)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-[var(--gym-red)] uppercase tracking-wider text-sm">Get In Touch</span>
          <h2 className="text-4xl md:text-5xl text-white mt-2 mb-4">
            START YOUR <span className="text-[var(--gym-red)]">TRANSFORMATION</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            Have questions? Ready to join? Reach out to us and we'll help you get started on your fitness journey.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <h3 className="text-2xl text-white mb-6">Send Us a Message</h3>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-white mb-2">Full Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-[var(--gym-red)] transition-colors"
                  placeholder="Enter your name"
                  required
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="email" className="block text-white mb-2">Email</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-[var(--gym-red)] transition-colors"
                    placeholder="your@email.com"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-white mb-2">Phone</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-[var(--gym-red)] transition-colors"
                    placeholder="+91 84357 23037"
                    required
                  />
                </div>
              </div>

              <div>
                <label htmlFor="goal" className="block text-white mb-2">Fitness Goal</label>
                <select
                  id="goal"
                  name="goal"
                  value={formData.goal}
                  onChange={handleChange}
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[var(--gym-red)] transition-colors"
                >
                  <option value="weight-loss">Weight Loss</option>
                  <option value="muscle-gain">Muscle Gain</option>
                  <option value="body-toning">Body Toning</option>
                  <option value="strength-training">Strength Training</option>
                  <option value="general-fitness">General Fitness</option>
                  <option value="athletic-performance">Athletic Performance</option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className="block text-white mb-2">Message</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={5}
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-[var(--gym-red)] transition-colors resize-none"
                  placeholder="Tell us about your fitness goals..."
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-[var(--gym-red)] hover:bg-red-700 text-white px-8 py-4 rounded-lg transition-all flex items-center justify-center gap-2"
              >
                <Send className="w-5 h-5" />
                <span>Send Message</span>
              </button>
            </form>
          </div>

          <div>
            <h3 className="text-2xl text-white mb-6">Contact Information</h3>

            <div className="space-y-6 mb-8">
              <div className="flex items-start gap-4 bg-white/5 backdrop-blur-sm border border-white/10 p-6 rounded-lg">
                <div className="bg-[var(--gym-red)]/20 p-3 rounded-lg">
                  <MapPin className="w-6 h-6 text-[var(--gym-red)]" />
                </div>
                <div>
                  <h4 className="text-white mb-2">Location</h4>
                  <p className="text-gray-400">
                    Front of Rajput Gun Service<br />
                    Rewa, Madhya Pradesh, India
                  </p>
                  <button className="mt-3 text-[var(--gym-red)] hover:text-red-400 text-sm flex items-center gap-1">
                    Open in Google Maps →
                  </button>
                </div>
              </div>

              <div className="flex items-start gap-4 bg-white/5 backdrop-blur-sm border border-white/10 p-6 rounded-lg">
                <div className="bg-[var(--gym-red)]/20 p-3 rounded-lg">
                  <Phone className="w-6 h-6 text-[var(--gym-red)]" />
                </div>
                <div>
                  <h4 className="text-white mb-2">Phone</h4>
                  <a href="tel:+918435723037" className="block text-gray-400 hover:text-white mb-1">+91 84357 23037</a>
                  <div className="mt-3 flex gap-2">
                    <a href="tel:+918435723037" className="bg-[var(--gym-red)] hover:bg-red-700 text-white px-4 py-2 rounded text-sm transition-all inline-block">
                      Call Now
                    </a>
                    <a href="https://wa.me/918435723037?text=Hi! I want to join Champion Gym 2.0" target="_blank" rel="noopener noreferrer" className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded text-sm transition-all inline-block">
                      WhatsApp Us
                    </a>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4 bg-white/5 backdrop-blur-sm border border-white/10 p-6 rounded-lg">
                <div className="bg-[var(--gym-red)]/20 p-3 rounded-lg">
                  <Mail className="w-6 h-6 text-[var(--gym-red)]" />
                </div>
                <div>
                  <h4 className="text-white mb-2">Email</h4>
                  <p className="text-gray-400">info@championgym.com</p>
                  <p className="text-gray-400">support@championgym.com</p>
                </div>
              </div>

              <div className="flex items-start gap-4 bg-white/5 backdrop-blur-sm border border-white/10 p-6 rounded-lg">
                <div className="bg-[var(--gym-red)]/20 p-3 rounded-lg">
                  <Clock className="w-6 h-6 text-[var(--gym-red)]" />
                </div>
                <div className="flex-1">
                  <h4 className="text-white mb-3">Opening Hours</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-400">Monday - Friday</span>
                      <span className="text-white">5:00 AM - 10:00 PM</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Saturday</span>
                      <span className="text-white">6:00 AM - 9:00 PM</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Sunday</span>
                      <span className="text-white">6:00 AM - 8:00 PM</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-[var(--gym-red)]/10 to-transparent border border-[var(--gym-red)]/30 rounded-lg p-6">
              <h4 className="text-white mb-3">Visit Us Today!</h4>
              <p className="text-gray-300 text-sm mb-4">
                Drop by for a free gym tour and consultation. Our team is ready to help you start your fitness journey.
              </p>
              <div className="aspect-video bg-[var(--gym-dark)] rounded-lg border border-white/10 flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="w-12 h-12 text-[var(--gym-red)] mx-auto mb-2" />
                  <p className="text-gray-400 text-sm">Interactive Map</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
