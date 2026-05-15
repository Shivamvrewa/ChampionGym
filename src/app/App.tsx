import { useState } from 'react';
import { Menu, X, Phone, MessageCircle, Users, Award, MapPin, Clock, Mail, Instagram, Youtube, Facebook } from 'lucide-react';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { WorkoutPrograms } from './components/WorkoutPrograms';
import { Trainers } from './components/Trainers';
import { Membership } from './components/Membership';
import { Transformation } from './components/Transformation';
import { SocialFeed } from './components/SocialFeed';
import { Contact } from './components/Contact';
import { BMICalculator } from './components/BMICalculator';
import { FloatingButtons } from './components/FloatingButtons';
import { GymGallery } from './components/GymGallery';

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setMobileMenuOpen(false);
    }
  };

  return (
    <div className="min-h-screen bg-[var(--gym-darker)] text-white overflow-x-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-black/90 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <div className="flex items-center gap-3">
              <img src="/logo.jpeg" alt="Champion Gym Logo" className="w-12 h-12 rounded-lg object-cover" />
              <div>
                <h1 className="text-2xl tracking-tight text-white">CHAMPION GYM 2.0</h1>
                <p className="text-xs text-[var(--gym-light-gray)]">Rewa, Madhya Pradesh</p>
              </div>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center gap-8">
              <button onClick={() => scrollToSection('home')} className="text-white hover:text-[var(--gym-red)] transition-colors">Home</button>
              <button onClick={() => scrollToSection('about')} className="text-white hover:text-[var(--gym-red)] transition-colors">About</button>
              <button onClick={() => scrollToSection('gallery')} className="text-white hover:text-[var(--gym-red)] transition-colors">Gallery</button>
              <button onClick={() => scrollToSection('programs')} className="text-white hover:text-[var(--gym-red)] transition-colors">Programs</button>
              <button onClick={() => scrollToSection('trainers')} className="text-white hover:text-[var(--gym-red)] transition-colors">Trainers</button>
              <button onClick={() => scrollToSection('membership')} className="text-white hover:text-[var(--gym-red)] transition-colors">Membership</button>
              <button onClick={() => scrollToSection('contact')} className="text-white hover:text-[var(--gym-red)] transition-colors">Contact</button>
              <button className="bg-[var(--gym-red)] hover:bg-red-700 text-white px-6 py-2.5 rounded-lg transition-all">
                Join Now
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden text-white"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-black/95 border-t border-white/10">
            <div className="px-4 py-6 space-y-4">
              <button onClick={() => scrollToSection('home')} className="block w-full text-left text-white hover:text-[var(--gym-red)] transition-colors py-2">Home</button>
              <button onClick={() => scrollToSection('about')} className="block w-full text-left text-white hover:text-[var(--gym-red)] transition-colors py-2">About</button>
              <button onClick={() => scrollToSection('gallery')} className="block w-full text-left text-white hover:text-[var(--gym-red)] transition-colors py-2">Gallery</button>
              <button onClick={() => scrollToSection('programs')} className="block w-full text-left text-white hover:text-[var(--gym-red)] transition-colors py-2">Programs</button>
              <button onClick={() => scrollToSection('trainers')} className="block w-full text-left text-white hover:text-[var(--gym-red)] transition-colors py-2">Trainers</button>
              <button onClick={() => scrollToSection('membership')} className="block w-full text-left text-white hover:text-[var(--gym-red)] transition-colors py-2">Membership</button>
              <button onClick={() => scrollToSection('contact')} className="block w-full text-left text-white hover:text-[var(--gym-red)] transition-colors py-2">Contact</button>
              <button className="w-full bg-[var(--gym-red)] hover:bg-red-700 text-white px-6 py-3 rounded-lg transition-all">
                Join Now
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* Main Content */}
      <div className="pt-20">
        <div id="home">
          <Hero />
        </div>

        <div id="about">
          <About />
        </div>

        <div id="gallery">
          <GymGallery />
        </div>

        <div id="programs">
          <WorkoutPrograms />
        </div>

        <div id="trainers">
          <Trainers />
        </div>

        <div id="membership">
          <Membership />
        </div>

        <div id="transformations">
          <Transformation />
        </div>

        <div id="bmi">
          <BMICalculator />
        </div>

        <div id="social">
          <SocialFeed />
        </div>

        <div id="contact">
          <Contact />
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-black border-t border-white/10 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <img src="/logo.jpeg" alt="Champion Gym Logo" className="w-10 h-10 rounded-lg object-cover" />
                <h3 className="text-xl text-white">CHAMPION GYM 2.0</h3>
              </div>
              <p className="text-[var(--gym-light-gray)] text-sm mb-4">
                Build Your Legacy. Train Like a Champion.
              </p>
              <div className="flex gap-3">
                <a href="#" className="bg-white/10 hover:bg-[var(--gym-red)] p-2 rounded-lg transition-all">
                  <Facebook className="w-5 h-5" />
                </a>
                <a href="#" className="bg-white/10 hover:bg-[var(--gym-red)] p-2 rounded-lg transition-all">
                  <Instagram className="w-5 h-5" />
                </a>
                <a href="#" className="bg-white/10 hover:bg-[var(--gym-red)] p-2 rounded-lg transition-all">
                  <Youtube className="w-5 h-5" />
                </a>
              </div>
            </div>

            <div>
              <h4 className="text-white mb-4">Quick Links</h4>
              <ul className="space-y-2">
                <li><button onClick={() => scrollToSection('about')} className="text-[var(--gym-light-gray)] hover:text-[var(--gym-red)] transition-colors">About Us</button></li>
                <li><button onClick={() => scrollToSection('gallery')} className="text-[var(--gym-light-gray)] hover:text-[var(--gym-red)] transition-colors">Gallery</button></li>
                <li><button onClick={() => scrollToSection('programs')} className="text-[var(--gym-light-gray)] hover:text-[var(--gym-red)] transition-colors">Programs</button></li>
                <li><button onClick={() => scrollToSection('trainers')} className="text-[var(--gym-light-gray)] hover:text-[var(--gym-red)] transition-colors">Trainers</button></li>
                <li><button onClick={() => scrollToSection('membership')} className="text-[var(--gym-light-gray)] hover:text-[var(--gym-red)] transition-colors">Membership</button></li>
              </ul>
            </div>

            <div>
              <h4 className="text-white mb-4">Contact Info</h4>
              <ul className="space-y-3">
                <li className="flex items-start gap-2 text-[var(--gym-light-gray)]">
                  <MapPin className="w-5 h-5 text-[var(--gym-red)] flex-shrink-0 mt-0.5" />
                  <span className="text-sm">Front of Rajput Gun Service, Rewa, Madhya Pradesh, India</span>
                </li>
                <li className="flex items-center gap-2 text-[var(--gym-light-gray)]">
                  <Phone className="w-5 h-5 text-[var(--gym-red)]" />
                  <a href="tel:+918435723037" className="hover:text-white transition-colors">+91 84357 23037</a>
                </li>
                <li className="flex items-center gap-2 text-[var(--gym-light-gray)]">
                  <MessageCircle className="w-5 h-5 text-[var(--gym-red)]" />
                  <a href="https://wa.me/918435723037?text=Hi! I want to join Champion Gym 2.0" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">WhatsApp Us</a>
                </li>
                <li className="flex items-center gap-2 text-[var(--gym-light-gray)]">
                  <Mail className="w-5 h-5 text-[var(--gym-red)]" />
                  <span>info@championgym.com</span>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-white mb-4">Opening Hours</h4>
              <ul className="space-y-2 text-[var(--gym-light-gray)]">
                <li className="flex justify-between">
                  <span>Monday - Friday</span>
                  <span className="text-white">5AM - 10PM</span>
                </li>
                <li className="flex justify-between">
                  <span>Saturday</span>
                  <span className="text-white">6AM - 9PM</span>
                </li>
                <li className="flex justify-between">
                  <span>Sunday</span>
                  <span className="text-white">6AM - 8PM</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-white/10 pt-8 text-center text-[var(--gym-light-gray)] text-sm">
            <p>&copy; 2026 Champion Gym 2.0. All rights reserved. No Excuses. Only Results.</p>
          </div>
        </div>
      </footer>

      {/* Floating Action Buttons */}
      <FloatingButtons />
    </div>
  );
}