/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  ArrowRight, 
  Menu, 
  X, 
  ChevronLeft, 
  ChevronRight, 
  Star, 
  Sparkles, 
  Check, 
  Calendar, 
  Users, 
  Trash2, 
  Send, 
  Heart, 
  Sliders, 
  Instagram, 
  Facebook,
  ShieldCheck,
  Award,
  ChevronDown
} from 'lucide-react';
import { galleryItems, testimonials, coreValues, GalleryItem, Testimonial } from './data';

interface Inquiry {
  id: string;
  name: string;
  email: string;
  phone: string;
  eventType: string;
  eventDate: string;
  estimatedBudgetRange: string;
  guestRange: string;
  servicesSelected: string[];
  note: string;
  status: 'Received - Assigning Designer' | 'Analyzing Visual Themes' | 'Consultation Booked' | 'Custom Moodboard Ready';
  submittedAt: string;
}

export default function App() {
  // Navigation states
  const [activeSection, setActiveSection] = useState('home');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [navbarScrolled, setNavbarScrolled] = useState(false);

  // Gallery slider & filter states
  const [selectedCategory, setSelectedCategory] = useState<'All' | 'Weddings' | 'Corporate' | 'Birthdays' | 'Anniversaries'>('All');
  const [activeLightbox, setActiveLightbox] = useState<GalleryItem | null>(null);

  // Estimator State
  const [estEventType, setEstEventType] = useState<'Weddings' | 'Corporate' | 'Birthdays' | 'Anniversaries'>('Weddings');
  const [estGuests, setEstGuests] = useState<number>(150);
  const [selectedServices, setSelectedServices] = useState<string[]>([
    'Floral & Decor', 'Catering & Menu'
  ]);

  // Contact Form State
  const [clientName, setClientName] = useState('');
  const [clientEmail, setClientEmail] = useState('');
  const [clientPhone, setClientPhone] = useState('');
  const [eventDate, setEventDate] = useState('');
  const [clientNote, setClientNote] = useState('');
  const [formSuccessMessage, setFormSuccessMessage] = useState<string | null>(null);

  // Inquiries State (Stored locally in localStorage for mock-free real client capabilities)
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);

  // Testimonials Slider State
  const [testimonialIndex, setTestimonialIndex] = useState(0);

  // Track scroll position to trigger sticky background colors
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setNavbarScrolled(true);
      } else {
        setNavbarScrolled(false);
      }

      // Simple active link tracker
      const sections = ['home', 'gallery', 'estimator', 'about', 'testimonials', 'contact'];
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 120 && rect.bottom >= 120) {
            setActiveSection(section);
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Hydrate inquiries from local storage
  useEffect(() => {
    try {
      const persisted = localStorage.getItem('sunrise_inquiries');
      if (persisted) {
        setInquiries(JSON.parse(persisted));
      }
    } catch (e) {
      console.error('Failed to parse inquiries:', e);
    }
  }, []);

  // Save inquiries helper
  const saveInquiries = (updated: Inquiry[]) => {
    setInquiries(updated);
    try {
      localStorage.setItem('sunrise_inquiries', JSON.stringify(updated));
    } catch (e) {
      console.error('Failed to save inquiries:', e);
    }
  };

  // Live Pricing calculation formulas
  const calculateEstimate = () => {
    let basePrice = 120000; // default baseline
    let serviceAddon = 0;

    switch (estEventType) {
      case 'Weddings':
        basePrice = 250000;
        break;
      case 'Corporate':
        basePrice = 300000;
        break;
      case 'Birthdays':
        basePrice = 75000;
        break;
      case 'Anniversaries':
        basePrice = 120000;
        break;
    }

    // Guest surcharge calculation
    let guestSurcharge = 0;
    if (estGuests <= 50) {
      guestSurcharge = estGuests * 400;
    } else if (estGuests <= 200) {
      guestSurcharge = estGuests * 650;
    } else if (estGuests <= 500) {
      guestSurcharge = estGuests * 850;
    } else {
      guestSurcharge = estGuests * 1100;
    }

    // Service addons
    if (selectedServices.includes('Venue Assistance')) serviceAddon += 75000;
    if (selectedServices.includes('Catering & Menu')) serviceAddon += estGuests * 1100; // dynamic menu add
    if (selectedServices.includes('Floral & Decor')) serviceAddon += 110000;
    if (selectedServices.includes('Acoustics & Intelligent Lighting')) serviceAddon += 55000;
    if (selectedServices.includes('Premium Cinematography')) serviceAddon += 80000;

    const totalEstimate = basePrice + guestSurcharge + serviceAddon;
    
    // Range: +/- 12% variation for flexible tailored adjustments
    const minRange = Math.round((totalEstimate * 0.90) / 5000) * 5000;
    const maxRange = Math.round((totalEstimate * 1.10) / 5000) * 5000;

    return {
      min: minRange,
      max: maxRange,
      formattedRange: `₹${minRange.toLocaleString('en-IN')} - ₹${maxRange.toLocaleString('en-IN')}`
    };
  };

  const dynamicEstimate = calculateEstimate();

  // Handle service selection toggles
  const toggleService = (name: string) => {
    if (selectedServices.includes(name)) {
      setSelectedServices(selectedServices.filter(s => s !== name));
    } else {
      setSelectedServices([...selectedServices, name]);
    }
  };

  // Pre-fill inquiry form from Estimator
  const handlePrefillFromEstimator = () => {
    const serviceListStr = selectedServices.length > 0 
      ? `Estimated via builder with: ${selectedServices.join(', ')}.` 
      : '';
    setClientNote(`Custom Event Plan: Type - ${estEventType}, Guest count - ca. ${estGuests}. ${serviceListStr}`);
    
    // Smooth scroll down to contact layout
    const targetElement = document.getElementById('contact');
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Contact Form Submission Handler
  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!clientName || !clientEmail || !clientPhone || !eventDate) {
      alert('Please fill out all mandatory fields: Name, Email, Phone, and Event Date so our designers can reach out!');
      return;
    }

    const newInquiry: Inquiry = {
      id: 'inq_' + Date.now(),
      name: clientName,
      email: clientEmail,
      phone: clientPhone,
      eventType: estEventType,
      eventDate: eventDate,
      estimatedBudgetRange: dynamicEstimate.formattedRange,
      guestRange: `${estGuests} Guests`,
      servicesSelected: [...selectedServices],
      note: clientNote,
      status: 'Received - Assigning Designer',
      submittedAt: new Date().toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric'
      })
    };

    const latestInquiries = [newInquiry, ...inquiries];
    saveInquiries(latestInquiries);

    // Trigger Success feedback
    setFormSuccessMessage(`Thank you, ${clientName}! Our lead planner is reviewing your ${estEventType} parameters. We will contact you at ${clientPhone} within 4 business hours to book your visual walkthrough.`);
    
    // Clear Input States
    setClientName('');
    setClientEmail('');
    setClientPhone('');
    setEventDate('');
    setClientNote('');

    // Smooth scroll into success info card or inquiry dashboard
    setTimeout(() => {
      const el = document.getElementById('success-banner') || document.getElementById('inquiries-dashboard');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }, 100);
  };

  // Delete Inquiry (allows users sandbox control over local requests)
  const handleDeleteInquiry = (id: string) => {
    const updated = inquiries.filter(inq => inq.id !== id);
    saveInquiries(updated);
  };

  // Filter portfolio categories
  const filteredGallery = selectedCategory === 'All' 
    ? galleryItems 
    : galleryItems.filter(item => item.category === selectedCategory);

  // Lightbox Image Navigator
  const handleNextLightboxItem = () => {
    if (!activeLightbox) return;
    const currentIndex = galleryItems.findIndex(item => item.id === activeLightbox.id);
    const nextIndex = (currentIndex + 1) % galleryItems.length;
    setActiveLightbox(galleryItems[nextIndex]);
  };

  const handlePrevLightboxItem = () => {
    if (!activeLightbox) return;
    const currentIndex = galleryItems.findIndex(item => item.id === activeLightbox.id);
    const prevIndex = (currentIndex - 1 + galleryItems.length) % galleryItems.length;
    setActiveLightbox(galleryItems[prevIndex]);
  };

  // Testimonial Navigators
  const nextTestimonial = () => {
    setTestimonialIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setTestimonialIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <div className="min-h-screen bg-sunrise-50 text-neutral-800 antialiased overflow-x-hidden selection:bg-sunrise-300 selection:text-sunrise-900">
      
      {/* Top micro promotion bar */}
      <div className="bg-gradient-to-r from-sunrise-800 via-sunrise-700 to-sunrise-900 text-sunrise-100 py-2.5 px-4 text-center text-xs md:text-sm font-medium tracking-wide shadow-sm flex items-center justify-center gap-1.5 z-50 relative">
        <Sparkles className="w-4 h-4 text-sunrise-300 animate-pulse" />
        <span>Complementary Luxury Floral moodboard with bookings scheduled prior to the weekend.</span>
        <a href="#contact" className="underline text-sunrise-200 hover:text-white transition-colors ml-1 font-semibold">Reserve consultation &rarr;</a>
      </div>

      {/* Header & Sticky Navigation */}
      <header className={`sticky top-0 z-40 transition-all duration-300 ${
        navbarScrolled 
          ? 'bg-white/95 backdrop-blur-md shadow-md border-b border-sunrise-100 py-3' 
          : 'bg-white/70 backdrop-blur-sm py-4'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            
            {/* Logo area */}
            <a href="#home" className="flex items-center gap-2.5 group">
              <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-sunrise-400 via-sunrise-500 to-sunrise-600 flex items-center justify-center shadow-md shadow-sunrise-500/20 group-hover:scale-105 transition-transform duration-300">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-lg md:text-xl font-bold tracking-tight text-neutral-900 leading-tight">
                  Sunrise
                </span>
                <span className="text-[10px] md:text-xs font-semibold tracking-[0.25em] text-sunrise-600 uppercase leading-none">
                  Event Planner
                </span>
              </div>
            </a>

            {/* Desktop Navigation links */}
            <nav className="hidden md:flex items-center gap-8">
              {[
                { label: 'Home', target: 'home' },
                { label: 'Our Designs', target: 'gallery' },
                { label: 'Budget Estimator', target: 'estimator' },
                { label: 'About Us', target: 'about' },
                { label: 'Testimonials', target: 'testimonials' },
                { label: 'Contact & Booking', target: 'contact' }
              ].map((link) => (
                <a
                  key={link.target}
                  href={`#${link.target}`}
                  className={`text-sm font-medium tracking-wide transition-colors py-1.5 border-b-2 ${
                    activeSection === link.target
                      ? 'border-sunrise-500 text-neutral-900 font-semibold'
                      : 'border-transparent text-neutral-600 hover:text-sunrise-700 hover:border-sunrise-300'
                  }`}
                >
                  {link.label}
                </a>
              ))}
            </nav>

            {/* Desktop Quick Header CTA */}
            <div className="hidden lg:flex items-center gap-4">
              <a 
                href="tel:+911234567890" 
                className="flex items-center gap-2 text-xs font-semibold bg-sunrise-100 hover:bg-sunrise-200 text-sunrise-800 transition-all px-4 py-2 rounded-full border border-sunrise-200"
              >
                <Phone className="w-3.5 h-3.5 text-sunrise-700" />
                <span>+91 1 delivery rate / call</span>
              </a>
              <a 
                href="#contact"
                className="bg-neutral-900 hover:bg-sunrise-850 text-white hover:text-sunrise-100 text-sm font-semibold tracking-wider px-5 py-2.5 rounded-full transition-all duration-300 shadow-sm"
              >
                Book Walkthrough
              </a>
            </div>

            {/* Mobile Hamburger menu toggle button */}
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 rounded-lg text-neutral-700 hover:bg-sunrise-100 focus:outline-none transition-colors"
              aria-label="Toggle navigation menu"
              id="mobile-menu-btn"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>

          </div>
        </div>
      </header>

      {/* Mobile Drawer menu overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            {/* Dark background drop */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.4 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 bg-black z-30 md:hidden"
            />
            {/* Drawer */}
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed right-0 top-0 bottom-0 w-[80vw] max-w-[360px] bg-white z-40 p-6 shadow-2xl flex flex-col justify-between border-l border-sunrise-100 md:hidden"
            >
              <div>
                <div className="flex items-center justify-between pb-6 border-b border-sunrise-100">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-sunrise-400 to-sunrise-600 flex items-center justify-center">
                      <Sparkles className="w-4 h-4 text-white" />
                    </div>
                    <span className="font-serif font-bold text-neutral-900">Sunrise Planner</span>
                  </div>
                  <button 
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="p-1.5 rounded-full hover:bg-sunrise-100 text-neutral-500"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="flex flex-col gap-4 mt-8">
                  {[
                    { label: 'Home', target: 'home' },
                    { label: 'Our Tailored Designs', target: 'gallery' },
                    { label: 'Interactive Estimator', target: 'estimator' },
                    { label: 'About Our Team', target: 'about' },
                    { label: 'Love from Celebrants', target: 'testimonials' },
                    { label: 'Contact / Plan Now', target: 'contact' }
                  ].map((link) => (
                    <a
                      key={link.target}
                      href={`#${link.target}`}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className={`text-base font-semibold py-2.5 px-3 rounded-lg transition-colors flex items-center justify-between ${
                        activeSection === link.target
                          ? 'bg-sunrise-100 text-sunrise-900 border-l-4 border-sunrise-500'
                          : 'text-neutral-600 hover:bg-neutral-50'
                      }`}
                    >
                      <span>{link.label}</span>
                      <ArrowRight className="w-4 h-4 opacity-50" />
                    </a>
                  ))}
                </div>
              </div>

              <div className="pt-6 border-t border-sunrise-100 flex flex-col gap-3">
                <div className="text-xs text-neutral-500 text-center">
                  Available Mon-Sat: 9:00 AM - 8:00 PM
                </div>
                <a 
                  href="tel:+911234567890"
                  className="w-full flex items-center justify-center gap-2.5 bg-sunrise-500 hover:bg-sunrise-600 text-white font-bold py-3 px-4 rounded-xl shadow-lg shadow-sunrise-500/20"
                >
                  <Phone className="w-4 h-4" />
                  <span>Call +91 1234567890</span>
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section id="home" className="relative pt-10 pb-20 md:py-32 overflow-hidden bg-gradient-to-b from-sunrise-100 via-sunrise-50 to-white">
        
        {/* Soft background ambient accent sunset spheres */}
        <div className="absolute top-1/4 -left-32 w-96 h-96 bg-sunrise-200/50 rounded-full blur-3xl -z-10" />
        <div className="absolute top-1/2 -right-32 w-96 h-96 bg-sunrise-300/40 rounded-full blur-3xl -z-10 animate-pulse" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Core text content */}
            <div className="lg:col-span-7 select-none">
              <div className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm border border-sunrise-200 mb-6">
                <Sparkles className="w-4 h-4 text-sunrise-600" />
                <span className="text-xs font-bold tracking-wider uppercase text-sunrise-800">
                  Award Winning Event Strategists
                </span>
              </div>

              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-neutral-900 [text-wrap:balance] tracking-tight leading-[1.1] mb-6">
                Bespoke Moments <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-sunrise-600 via-sunrise-700 to-sunrise-950 underline decoration-sunrise-400 decoration-wavy decoration-3">
                  Crafted by Sunrise
                </span>
              </h1>

              <p className="text-base sm:text-lg text-neutral-600 max-w-xl leading-relaxed mb-8">
                We handle every detail of your weddings, corporate conferences, and monumental milestone parties. Let us curate your perfect venue, stellar gourmet dining, and magnificent layout design seamlessly.
              </p>

              {/* Conversion Actions */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 mb-10">
                <a 
                  href="tel:+911234567890" 
                  className="bg-sunrise-500 hover:bg-sunrise-600 text-white font-bold px-8 py-4 rounded-xl shadow-xl shadow-sunrise-500/30 flex items-center justify-center gap-3 hover:-translate-y-0.5 transition-all text-center"
                >
                  <Phone className="w-5 h-5 text-sunrise-100" />
                  <span className="tracking-wide">Call Now (+91 1234567890)</span>
                </a>
                <a 
                  href="#estimator" 
                  className="bg-white hover:bg-sunrise-100 text-neutral-800 font-semibold px-8 py-4 rounded-xl border border-sunrise-300 hover:border-sunrise-400 flex items-center justify-center gap-2 transition-all transition-colors text-center"
                >
                  <Sliders className="w-4 h-4 text-sunrise-600" />
                  <span>Build Event Estimate</span>
                </a>
              </div>

              {/* Brand credibility figures */}
              <div className="grid grid-cols-3 gap-6 pt-8 border-t border-sunrise-200/80">
                <div>
                  <div className="text-3xl font-bold text-neutral-950 font-serif">500+</div>
                  <div className="text-xs text-neutral-500 font-medium">Bespoke Events</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-neutral-950 font-serif">100%</div>
                  <div className="text-xs text-neutral-500 font-medium">Satisfaction Rate</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-neutral-950 font-serif">12+</div>
                  <div className="text-xs text-neutral-500 font-medium">Years of Trust</div>
                </div>
              </div>

            </div>

            {/* Right visual collage representation */}
            <div className="lg:col-span-5 relative mt-8 lg:mt-0">
              
              {/* Background elegant golden frames */}
              <div className="absolute inset-4 rounded-2xl border-2 border-dashed border-sunrise-400 rotate-2 translate-x-4 translate-y-4 -z-10" />

              {/* Stacked Primary Portrait */}
              <div className="relative overflow-hidden rounded-2xl shadow-2xl shadow-sunrise-900/10">
                <img 
                  src="https://images.unsplash.com/photo-1519225495810-7512c696505a?auto=format&fit=crop&w=700&q=80" 
                  alt="Wedding table setting luxury banquet styled" 
                  className="w-full h-[450px] object-cover hover:scale-105 transition-transform duration-700 ease-out"
                  referrerPolicy="no-referrer"
                />
                
                {/* Embedded Floating Testimonial/Tag snippet */}
                <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-sm p-4 rounded-xl shadow-lg border border-sunrise-200/50 flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-full overflow-hidden bg-sunrise-100 flex-shrink-0">
                    <img 
                      src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&h=150&q=80" 
                      alt="Reviewer" 
                    />
                  </div>
                  <div>
                    <div className="flex items-center gap-1 text-sunrise-500">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-current" />
                      ))}
                    </div>
                    <p className="text-xs text-neutral-800 font-medium leading-tight mt-1 italic">
                      "Absolutely breathtaking. Seamless coordination!"
                    </p>
                    <span className="text-[10px] text-neutral-500 block mt-0.5">- Shreya S., Bride</span>
                  </div>
                </div>
                
              </div>

              {/* Decorative side badge */}
              <div className="absolute top-12 -left-10 bg-white shadow-xl rounded-2xl p-3 border border-sunrise-200 flex flex-col items-center gap-1 animate-bounce duration-[3000ms]">
                <div className="w-10 h-10 rounded-full bg-sunrise-50 p-2 text-sunrise-600 flex items-center justify-center">
                  <Award className="w-6 h-6" />
                </div>
                <span className="text-[10px] font-bold text-neutral-800 uppercase tracking-tight">Best Planner</span>
                <span className="text-[8px] text-neutral-400 uppercase font-bold">2025 winner</span>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* Core Values / Why Choose Us Section */}
      <section className="py-16 bg-white border-y border-sunrise-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold text-sunrise-600 uppercase tracking-[0.2em]">Our Commitment</span>
            <h2 className="font-serif text-3xl font-bold text-neutral-900 mt-2">
              Bespoke Service at Every Intersection
            </h2>
            <div className="h-1 w-20 bg-sunrise-500 mx-auto mt-4" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {coreValues.map((value, idx) => {
              // Icon selector
              let ChosenIcon = Sparkles;
              if (value.iconName === 'ShieldCheck') ChosenIcon = ShieldCheck;
              if (value.iconName === 'Award') ChosenIcon = Award;

              return (
                <div 
                  key={idx}
                  className="bg-sunrise-50/50 rounded-2xl p-8 border border-sunrise-100 hover:border-sunrise-300 transition-all duration-300 hover:shadow-lg hover:shadow-sunrise-300/10"
                >
                  <div className="w-12 h-12 rounded-xl bg-sunrise-500/15 flex items-center justify-center mb-6">
                    <ChosenIcon className="w-6 h-6 text-sunrise-700" />
                  </div>
                  <h3 className="text-lg font-bold text-neutral-900 mb-3">{value.title}</h3>
                  <p className="text-sm text-neutral-600 leading-relaxed">{value.description}</p>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* Portfolio Gallery Section */}
      <section id="gallery" className="py-20 bg-sunrise-50/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
            <div>
              <span className="text-xs font-bold text-sunrise-600 uppercase tracking-[0.2em] block">Our Past Masterpieces</span>
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-neutral-900 mt-2">
                The Portfolio of Shimmering Dreams
              </h2>
              <p className="text-sm text-neutral-500 mt-2 max-w-xl">
                Explore real events planned down to the finest detail. Filter by event categories below to discover your perfect layout theme.
              </p>
            </div>

            {/* Category selection tools */}
            <div className="flex flex-wrap gap-2 mt-6 md:mt-0">
              {(['All', 'Weddings', 'Corporate', 'Birthdays', 'Anniversaries'] as const).map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-5 py-2.5 rounded-full text-xs font-semibold tracking-wide transition-all ${
                    selectedCategory === cat
                      ? 'bg-sunrise-600 text-white shadow-md shadow-sunrise-600/15'
                      : 'bg-white text-neutral-600 hover:bg-sunrise-100 border border-sunrise-100'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Grid Layout of custom photos */}
          <motion.div 
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            <AnimatePresence mode="popLayout">
              {filteredGallery.map((item) => (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  key={item.id}
                  onClick={() => setActiveLightbox(item)}
                  className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-sunrise-100 cursor-pointer flex flex-col justify-between"
                >
                  
                  {/* Image wrapper */}
                  <div className="relative overflow-hidden aspect-[4/3] bg-neutral-100">
                    <img 
                      src={item.image} 
                      alt={item.title} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                      loading="lazy"
                      referrerPolicy="no-referrer"
                    />
                    
                    {/* Floating pill for category */}
                    <span className="absolute top-3 left-3 bg-white/95 backdrop-blur-sm text-[10px] font-bold text-sunrise-700 py-1 px-3 rounded-full border border-sunrise-100 uppercase tracking-widest leading-none">
                      {item.category}
                    </span>

                    {/* Magnify hover reveal absolute background */}
                    <div className="absolute inset-0 bg-neutral-900/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <div className="w-10 h-10 rounded-full bg-white/90 shadow-md flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                        <Sparkles className="w-5 h-5 text-sunrise-600" />
                      </div>
                    </div>
                  </div>

                  {/* Caption details under image */}
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="font-bold text-neutral-900 group-hover:text-sunrise-600 transition-colors duration-200 line-clamp-1 mb-1">
                        {item.title}
                      </h3>
                      <p className="text-xs text-neutral-500 line-clamp-2 leading-relaxed mb-4">
                        {item.description}
                      </p>
                    </div>

                    <div className="flex items-center justify-between pt-3 border-t border-sunrise-50 text-[10px] font-semibold text-neutral-400">
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-sunrise-700" />
                        {item.location}
                      </span>
                      <span className="flex items-center gap-1">
                        <Users className="w-3 h-3 text-sunrise-700" />
                        {item.capacity}
                      </span>
                    </div>
                  </div>

                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

        </div>
      </section>

      {/* Lightbox Interactive Modal */}
      <AnimatePresence>
        {activeLightbox && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md">
            
            {/* Click outside to close helper */}
            <div className="absolute inset-0" onClick={() => setActiveLightbox(null)} />

            {/* Navigation Left Button */}
            <button 
              onClick={handlePrevLightboxItem}
              className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-white/20 text-white rounded-full p-3.5 z-10 hover:scale-105 transition-all focus:outline-none"
              aria-label="Previous event photograph"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            {/* Navigation Right Button */}
            <button 
              onClick={handleNextLightboxItem}
              className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-white/20 text-white rounded-full p-3.5 z-10 hover:scale-105 transition-all focus:outline-none"
              aria-label="Next event photograph"
            >
              <ChevronRight className="w-6 h-6" />
            </button>

            {/* Close Cross Button */}
            <button 
              onClick={() => setActiveLightbox(null)}
              className="absolute right-4 top-4 bg-white/15 hover:bg-white/25 text-white rounded-full p-2.5 z-20 focus:outline-none hover:rotate-90 transition-transform duration-300"
              aria-label="Close custom image slider"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Lightbox Layout Box */}
            <motion.div 
              initial={{ scale: 0.95, y: 15, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.95, y: 15, opacity: 0 }}
              transition={{ type: 'spring', damping: 25, stiffness: 220 }}
              className="relative max-w-5xl w-full bg-white rounded-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row z-10"
            >
              
              {/* Left Photo Column */}
              <div className="md:w-3/5 bg-neutral-950 flex items-center justify-center max-h-[500px] md:max-h-[600px]">
                <img 
                  src={activeLightbox.image} 
                  alt={activeLightbox.title} 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Right Descriptions content panel */}
              <div className="md:w-2/5 p-6 md:p-10 flex flex-col justify-between bg-white overflow-y-auto max-h-[400px] md:max-h-[600px]">
                <div>
                  <div className="flex items-center gap-2 mb-4">
                    <span className="bg-sunrise-100 text-sunrise-800 text-[10px] font-bold uppercase tracking-wider py-1 px-3 rounded-full">
                      {activeLightbox.category}
                    </span>
                    <span className="text-xs text-neutral-400 font-semibold flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-sunrise-500" />
                      {activeLightbox.location}
                    </span>
                  </div>

                  <h3 className="font-serif text-2xl lg:text-3xl font-bold text-neutral-950 mb-3 tracking-tight">
                    {activeLightbox.title}
                  </h3>

                  <p className="text-sm text-neutral-600 leading-relaxed mb-6">
                    {activeLightbox.description}
                  </p>

                  <div className="border-t border-sunrise-100 pt-5 mb-6">
                    <h4 className="text-xs font-bold text-neutral-800 uppercase tracking-wider mb-3">
                      Design Highlights & Features
                    </h4>
                    <ul className="flex flex-col gap-2">
                      {activeLightbox.highlights.map((highlight, index) => (
                        <li key={index} className="flex items-start gap-2.5 text-xs text-neutral-700 font-medium">
                          <Check className="w-4 h-4 text-sunrise-600 flex-shrink-0 mt-0.5" />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="border-t border-sunrise-100 pt-5 flex flex-col gap-3">
                  <div className="flex justify-between text-xs text-neutral-500">
                    <span>Authorized attendance range:</span>
                    <span className="font-semibold text-neutral-800">{activeLightbox.capacity}</span>
                  </div>
                  <button
                    onClick={() => {
                      setEstEventType(activeLightbox.category);
                      setClientNote(`Hi, I would like to plan an event modeled after the design blueprint: "${activeLightbox.title}" in ${activeLightbox.location}. Please allocate our designer!`);
                      setActiveLightbox(null);
                      // Smooth scroll down to contact section
                      setTimeout(() => {
                        document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                      }, 200);
                    }}
                    className="w-full bg-sunrise-550 hover:bg-sunrise-600 py-3.5 px-4 rounded-xl font-bold text-xs uppercase tracking-wider text-white shadow-lg shadow-sunrise-500/20 text-center transition-all bg-sunrise-600 hover:-translate-y-0.5"
                  >
                    Discuss A Similar Layout Design &rarr;
                  </button>
                </div>

              </div>

            </motion.div>

          </div>
        )}
      </AnimatePresence>

      {/* Interactive Budget Estimator Section */}
      <section id="estimator" className="py-20 bg-gradient-to-br from-white via-sunrise-50 to-sunrise-100 relative">
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-bold text-sunrise-600 uppercase tracking-[0.2em]">Live Sandbox</span>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-neutral-900 mt-2">
              Interactive Event Cost Estimator
            </h2>
            <p className="text-sm text-neutral-500 mt-3">
              Configure your upcoming celebration's variables in real-time. Transparent baseline math provides instant projections to kickstart your planning.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            
            {/* Left Column Configurator slider */}
            <div className="lg:col-span-7 bg-white/85 backdrop-blur-sm p-6 md:p-8 rounded-3xl border border-sunrise-200/65 shadow-md flex flex-col justify-between">
              <div>
                
                {/* 1. Event Type Selector */}
                <div className="mb-8">
                  <label className="block text-xs font-bold text-neutral-850 uppercase tracking-widest mb-3 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-sunrise-700" />
                    <span>Step 1: Choose Event Discipline</span>
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {(['Weddings', 'Corporate', 'Birthdays', 'Anniversaries'] as const).map((type) => (
                      <button
                        key={type}
                        type="button"
                        onClick={() => setEstEventType(type)}
                        className={`py-3 px-2 rounded-xl text-xs font-bold border transition-all flex flex-col items-center gap-1.5 ${
                          estEventType === type
                            ? 'bg-sunrise-100 hover:bg-sunrise-200 text-sunrise-900 border-sunrise-400 font-extrabold shadow-sm'
                            : 'bg-white hover:bg-sunrise-50 text-neutral-600 border-neutral-100'
                        }`}
                      >
                        <span className="text-base">
                          {type === 'Weddings' && '💍'}
                          {type === 'Corporate' && '👔'}
                          {type === 'Birthdays' && '🎈'}
                          {type === 'Anniversaries' && '🕯️'}
                        </span>
                        <span>{type}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* 2. Client Guest Count Range Slider */}
                <div className="mb-8">
                  <div className="flex items-center justify-between mb-3">
                    <label className="block text-xs font-bold text-neutral-850 uppercase tracking-widest flex items-center gap-1.5">
                      <Users className="w-3.5 h-3.5 text-sunrise-700" />
                      <span>Step 2: Approximate Guest Count</span>
                    </label>
                    <span className="bg-sunrise-200 text-sunrise-800 text-xs font-extrabold px-3 py-1 rounded-full border border-sunrise-300">
                      {estGuests} Guests
                    </span>
                  </div>
                  
                  {/* Styled slider */}
                  <div className="bg-sunrise-50 p-4 rounded-xl border border-sunrise-100">
                    <input 
                      type="range"
                      min="20"
                      max="1000"
                      step="10"
                      value={estGuests}
                      onChange={(e) => setEstGuests(Number(e.target.value))}
                      className="w-full accent-sunrise-600 bg-sunrise-200 h-2 rounded-lg cursor-pointer"
                    />
                    <div className="flex justify-between text-[10px] font-bold text-neutral-450 mt-2 px-1">
                      <span>20 Guests (Bespoke)</span>
                      <span>250 (Mid-Size)</span>
                      <span>500 (Grand)</span>
                      <span>1,000+ (Extravagant)</span>
                    </div>
                  </div>
                </div>

                {/* 3. Selective addons details */}
                <div className="mb-4">
                  <label className="block text-xs font-bold text-neutral-850 uppercase tracking-widest mb-3 flex items-center gap-1.5">
                    <Check className="w-3.5 h-3.5 text-sunrise-700" />
                    <span>Step 3: Tick Desired Premium Services</span>
                  </label>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    {[
                      { name: 'Venue Assistance', details: 'Full site sourcing, negotiation, & custom floorplans', priceNote: '+₹75,000' },
                      { name: 'Catering & Menu', details: 'Michelin-level gourmet buffet & customized live bars', priceNote: '₹1,100/guest' },
                      { name: 'Floral & Decor', details: 'Handcrafted floral mandaps, arches, and draperies', priceNote: '+₹1,10,000' },
                      { name: 'Acoustics & Intelligent Lighting', details: 'Fairy canopies, stage lasers, laser tag triggers', priceNote: '+₹55,000' },
                      { name: 'Premium Cinematography', details: 'Live drone streams, multi-cam reels & family films', priceNote: '+₹80,000' }
                    ].map((srv) => {
                      const isChecked = selectedServices.includes(srv.name);
                      return (
                        <div 
                          key={srv.name}
                          onClick={() => toggleService(srv.name)}
                          className={`p-4 rounded-xl border cursor-pointer select-none transition-all flex items-start gap-3 ${
                            isChecked 
                              ? 'bg-sunrise-100/50 border-sunrise-450 text-neutral-900 shadow-sm' 
                              : 'bg-white border-neutral-100 text-neutral-600 hover:border-sunrise-200'
                          }`}
                        >
                          <div className={`w-5 h-5 rounded flex items-center justify-center mt-0.5 border ${
                            isChecked ? 'bg-sunrise-600 border-sunrise-600 text-white' : 'border-neutral-300 bg-white'
                          }`}>
                            {isChecked && <Check className="w-3.5 h-3.5 stroke-[4px]" />}
                          </div>
                          <div className="flex-1">
                            <div className="flex justify-between items-center text-xs font-bold text-neutral-900">
                              <span>{srv.name}</span>
                              <span className="text-sunrise-750 text-[10px] underline decoration-sunrise-300 font-extrabold">{srv.priceNote}</span>
                            </div>
                            <p className="text-[10px] text-neutral-450 mt-1 font-medium leading-relaxed">{srv.details}</p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

              </div>

              <div className="mt-6 pt-4 border-t border-sunrise-100 flex items-center gap-2 text-xs text-neutral-450 italic">
                <Sliders className="w-4 h-4 text-sunrise-500 animate-pulse" />
                <span>Interact with sliders above. Live cost ranges adjust on the fly based on Indian event standards.</span>
              </div>

            </div>

            {/* Right Receipt summary Box */}
            <div className="lg:col-span-5 bg-neutral-900 text-sunrise-100 rounded-3xl p-6 md:p-8 flex flex-col justify-between shadow-xl border-t-4 border-sunrise-400 relative overflow-hidden">
              
              {/* Golden ambient accent */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-sunrise-400/20 rounded-full blur-2xl -z-5 animate-pulse" />

              <div>
                {/* Receipt Title */}
                <div className="flex items-center justify-between pb-6 border-b border-sunrise-800">
                  <div>
                    <span className="text-[10px] font-bold tracking-widest text-sunrise-400 uppercase">Interactive Budget Projection</span>
                    <h3 className="font-serif text-xl font-bold text-white mt-1">Sunrise Estimator Card</h3>
                  </div>
                  <Sparkles className="w-5 h-5 text-sunrise-400" />
                </div>

                {/* Selected parameter review */}
                <div className="py-6 space-y-4">
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-neutral-400">Baseline ({estEventType})</span>
                    <span className="font-bold text-white">
                      {estEventType === 'Weddings' && '₹2,50,000'}
                      {estEventType === 'Corporate' && '₹3,00,000'}
                      {estEventType === 'Birthdays' && '₹75,000'}
                      {estEventType === 'Anniversaries' && '₹1,20,000'}
                    </span>
                  </div>

                  <div className="flex justify-between items-center text-sm">
                    <span className="text-neutral-400">Guests Allocation ({estGuests} capacity)</span>
                    <span className="font-bold text-white">
                      ₹{(estGuests * (estGuests <= 200 ? 650 : estGuests <= 500 ? 850 : 1100)).toLocaleString('en-IN')}
                    </span>
                  </div>

                  <div className="flex justify-between items-start text-sm">
                    <span className="text-neutral-400">Chosen Addons ({selectedServices.length})</span>
                    <div className="text-right">
                      {selectedServices.map((srv) => (
                        <div key={srv} className="text-[10px] text-sunrise-300 font-semibold mt-0.5">
                          ✓ {srv}
                        </div>
                      ))}
                      {selectedServices.length === 0 && <span className="font-medium text-neutral-500">None selected</span>}
                    </div>
                  </div>

                  {/* Special Sunrise Discount */}
                  <div className="flex justify-between items-center text-xs bg-sunrise-900/40 p-2 rounded border border-sunrise-800">
                    <span className="text-sunrise-400 font-bold">✨ Complementary Ingress Bonus</span>
                    <span className="font-bold text-green-400">ACTIVATED</span>
                  </div>
                </div>

                {/* Main Estimated Cost Output with gorgeous typography */}
                <div className="bg-white/5 rounded-2xl p-5 border border-white/10 text-center mb-6 relative">
                  <span className="text-[10px] uppercase font-bold tracking-widest text-sunrise-400">Golden Estimated Cost Range</span>
                  <div className="text-2xl sm:text-3xl font-serif font-extrabold text-sunrise-300 tracking-tight mt-1">
                    {dynamicEstimate.formattedRange}
                  </div>
                  <p className="text-[9px] text-neutral-400 leading-normal mt-2 select-none">
                    *This estimate includes all material, coordinator allocations, logistics, and backup safety frameworks. Retain quote dynamically below.
                  </p>
                </div>
              </div>

              <div className="space-y-3.5">
                <button
                  type="button"
                  onClick={handlePrefillFromEstimator}
                  className="w-full bg-sunrise-400 hover:bg-sunrise-500 text-sunrise-950 font-bold py-3.5 px-4 rounded-xl shadow-lg shadow-sunrise-400/10 text-xs uppercase tracking-widest text-center transition-all duration-300 hover:scale-102 flex items-center justify-center gap-2"
                >
                  <span>Apply Estimate to Booking Form</span>
                  <ArrowRight className="w-4 h-4 text-sunrise-950" />
                </button>
                <div className="text-center text-[10px] text-neutral-500 font-semibold">
                  Or Dial Instantly: <a href="tel:+911234567890" className="text-sunrise-300 hover:underline">+91 12345 67890</a>
                </div>
              </div>

            </div>

          </div>

        </div>
      </section>

      {/* About Us Section */}
      <section id="about" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Image Collage side with golden accents */}
            <div className="lg:col-span-5 relative">
              <div className="absolute inset-4 rounded-3xl border border-sunrise-300 translate-x-4 translate-y-4 -z-10 rotate-1" />
              
              <div className="relative overflow-hidden rounded-3xl shadow-xl">
                <img 
                  src="https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=700&q=80" 
                  alt="Floral arch event planning outdoor" 
                  className="w-full h-[400px] object-cover hover:scale-105 transition-transform duration-700 ease-out"
                  referrerPolicy="no-referrer"
                />
                
                {/* absolute statistics tag overlay */}
                <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-sm px-4 py-2.5 rounded-xl text-center shadow-lg border border-sunrise-200">
                  <div className="text-lg font-serif font-bold text-sunrise-800 leading-none">12+ Yrs</div>
                  <span className="text-[9px] text-neutral-500 font-bold uppercase tracking-wider block mt-0.5">Continuous Trust</span>
                </div>
              </div>

              {/* Founder micro avatar strip */}
              <div className="absolute -bottom-6 left-6 right-6 bg-sunrise-100 p-3.5 rounded-2xl shadow-lg border border-sunrise-200/50 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex -space-x-2.5">
                    <img 
                      src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=80&h=80&q=80" 
                      alt="Designer" 
                      className="w-8 h-8 rounded-full border-2 border-white object-cover"
                    />
                    <img 
                      src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=80&h=80&q=80" 
                      alt="Director" 
                      className="w-8 h-8 rounded-full border-2 border-white object-cover"
                    />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-neutral-900 block leading-tight">Led By Design Experts</span>
                    <span className="text-[10px] text-neutral-500">Meticulous planning in every details</span>
                  </div>
                </div>
                <Sparkles className="w-5 h-5 text-sunrise-500" />
              </div>

            </div>

            {/* Right details narrative content */}
            <div className="lg:col-span-7 mt-8 lg:mt-0 select-none">
              
              <span className="text-xs font-bold text-sunrise-600 uppercase tracking-[0.2em]">Our Heritage</span>
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-neutral-900 mt-2 mb-6">
                Bringing the Majesty of "Sunrise" to Every Celebration
              </h2>
              <div className="h-1 w-16 bg-sunrise-500 mb-6" />

              <p className="text-sm sm:text-base text-neutral-600 leading-relaxed mb-4">
                Founded on the simple philosophy that a milestone event should be as clean, beautiful, and breathtaking as the arrival of morning’s first sunbeam, we have grown from an intimate wedding boutique into one of India’s most trustworthy event orchestrators.
              </p>
              
              <p className="text-sm text-neutral-500 leading-relaxed mb-6">
                From luxury destination mandaps in Jaipur to sleek keynote auditoriums, we plan with military scheduling precision while preserving absolute artistic integrity. Our network contains only the highest tier vendors: master chefs, precision light technicians, and internationally acclaimed cinematographers.
              </p>

              {/* Expert Planners list */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-6 border-t border-sunrise-100">
                <div className="flex items-start gap-3">
                  <div className="bg-sunrise-200/50 p-2.5 rounded-lg text-sunrise-800">
                    <Award className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-neutral-900">Ananya Sharma</h4>
                    <span className="text-[10px] text-sunrise-600 font-semibold block uppercase">Principal Wedding Stylist</span>
                    <p className="text-[10px] text-neutral-500 mt-1">Specializes in royal Rajasthani setups & floral geometry.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="bg-sunrise-200/50 p-2.5 rounded-lg text-sunrise-800">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-neutral-900">Kabir Malhotra</h4>
                    <span className="text-[10px] text-sunrise-600 font-semibold block uppercase">Executive Corporate Logistical lead</span>
                    <p className="text-[10px] text-neutral-500 mt-1">Directs venue safety models & acoustic array designs.</p>
                  </div>
                </div>
              </div>

            </div>

          </div>

        </div>
      </section>

      {/* Testimonials Carousel Section */}
      <section id="testimonials" className="py-20 bg-sunrise-100/50 border-t border-b border-sunrise-100">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold text-sunrise-600 uppercase tracking-[0.2em]">Praise & Warmth</span>
            <h2 className="font-serif text-3xl font-bold text-neutral-900 mt-2">
              Love from Our Past Celebrants
            </h2>
            <div className="h-1 w-20 bg-sunrise-500 mx-auto mt-4" />
          </div>

          {/* Carousel viewport */}
          <div className="relative bg-white rounded-3xl p-6 sm:p-12 border border-sunrise-200 shadow-xl overflow-hidden">
            
            {/* Background design quote mark */}
            <span className="absolute -top-10 -left-6 font-serif text-[180px] leading-none text-sunrise-100 select-none pointer-events-none">
              “
            </span>

            <div className="relative">
              
              {/* Star rating component */}
              <div className="flex items-center justify-center gap-1.5 text-sunrise-500 mb-6">
                {[...Array(testimonials[testimonialIndex].rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-current" />
                ))}
              </div>

              {/* Testimonial Core Content text */}
              <p className="text-base sm:text-lg lg:text-xl text-neutral-700 text-center font-serif leading-relaxed italic mb-8 px-4">
                "{testimonials[testimonialIndex].content}"
              </p>

              {/* Testimonial Writer info details */}
              <div className="flex flex-col items-center justify-center">
                <div className="w-16 h-16 rounded-full overflow-hidden mb-3 border-2 border-sunrise-400">
                  <img 
                    src={testimonials[testimonialIndex].avatar} 
                    alt={testimonials[testimonialIndex].name} 
                    className="w-full h-full object-cover"
                  />
                </div>
                <h4 className="font-bold text-neutral-950 text-sm">
                  {testimonials[testimonialIndex].name}
                </h4>
                <p className="text-[10px] uppercase tracking-widest text-[#935619] font-bold mt-0.5">
                  {testimonials[testimonialIndex].role} &bull; {testimonials[testimonialIndex].event}
                </p>
              </div>

            </div>

            {/* Slider arrows */}
            <div className="flex items-center justify-between mt-8 pt-6 border-t border-sunrise-100">
              <button 
                onClick={prevTestimonial}
                className="flex items-center gap-1.5 text-xs font-bold text-[#b8731b] hover:text-[#7a4618] transition-colors focus:outline-none"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Prev Review</span>
              </button>
              
              {/* Dots tracker indicators */}
              <div className="flex gap-2">
                {testimonials.map((_, dotIdx) => (
                  <button
                    key={dotIdx}
                    onClick={() => setTestimonialIndex(dotIdx)}
                    className={`h-2 rounded-full transition-all ${
                      dotIdx === testimonialIndex ? 'w-6 bg-sunrise-600' : 'w-2 bg-sunrise-200'
                    }`}
                  />
                ))}
              </div>

              <button 
                onClick={nextTestimonial}
                className="flex items-center gap-1.5 text-xs font-bold text-[#b8731b] hover:text-[#7a4618] transition-colors focus:outline-none"
              >
                <span>Next Review</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

          </div>

        </div>
      </section>

      {/* Inquiry Submission & Interactive Form Section */}
      <section id="contact" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
            
            {/* Left informational guidelines side */}
            <div className="lg:col-span-4 flex flex-col justify-between">
              <div>
                <span className="text-xs font-bold text-sunrise-600 uppercase tracking-[0.2em]">Contact Us</span>
                <h2 className="font-serif text-3xl md:text-4xl font-bold text-neutral-950 mt-2 mb-6 tracking-tight">
                  Design Your <br className="hidden lg:block"/>Bespoke Event
                </h2>
                <div className="h-1 w-16 bg-sunrise-500 mb-6" />

                <p className="text-sm text-neutral-500 leading-relaxed mb-8">
                  Whether you are planning a grand garden mandap of 500 guests or an intimate anniversary champagne toast, we allocate a principal coordinator to accompany your digital moodboard creation.
                </p>

                {/* Direct office indicators */}
                <div className="space-y-6">
                  <div className="flex items-start gap-3">
                    <div className="bg-sunrise-150 rounded-lg p-2 text-sunrise-800">
                      <Phone className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-neutral-900 uppercase">Consulting Line</h4>
                      <p className="text-sm text-neutral-700 leading-tight mt-0.5 font-semibold">+91 12345 67890</p>
                      <span className="text-[10px] text-neutral-400">Available 9:00 AM - 8:00 PM IST</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="bg-sunrise-150 rounded-lg p-2 text-sunrise-800">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-neutral-900 uppercase font-bold">Creative HQ Email</h4>
                      <p className="text-sm text-neutral-700 leading-tight mt-0.5">hello@sunriseeventplanner.com</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="bg-sunrise-150 rounded-lg p-2 text-sunrise-800">
                      <MapPin className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-neutral-900 uppercase font-bold">Studio Address</h4>
                      <p className="text-sm text-neutral-700 leading-normal mt-0.5">
                        Sunrise Towers, 4th Floor, VIP Galleria Layout, Bangalore, Karnataka - 560001
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Custom Guarantee note */}
              <div className="mt-8 pt-6 border-t border-sunrise-100 text-xs text-neutral-450 flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-sunrise-500 flex-shrink-0" />
                <span>NDA & Privacy Guaranteed: We protect your guest rosters & corporate credentials strictly.</span>
              </div>

            </div>

            {/* Right Booking Form area */}
            <div className="lg:col-span-8 bg-sunrise-50/50 p-6 md:p-10 rounded-3xl border border-sunrise-150 shadow-sm relative">
              
              <h3 className="font-serif text-2xl font-bold text-neutral-900 mb-6">
                Consultation Walkthrough Form
              </h3>

              {formSuccessMessage && (
                <div id="success-banner" className="bg-green-50 border-l-4 border-green-500 text-green-900 p-5 rounded-2xl mb-8 flex items-start gap-3">
                  <Sparkles className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5 animate-bounce" />
                  <div>
                    <h4 className="font-bold text-sm">Design Request Buffered!</h4>
                    <p className="text-xs mt-1 leading-relaxed">{formSuccessMessage}</p>
                    <button 
                      onClick={() => setFormSuccessMessage(null)}
                      className="text-xs text-green-700 hover:text-green-900 underline font-semibold mt-2.5 leading-none block"
                    >
                      Log another inquiry &rarr;
                    </button>
                  </div>
                </div>
              )}

              <form onSubmit={handleFormSubmit} className="space-y-6">
                
                {/* 2-Column fields for client contact */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  
                  <div>
                    <label className="block text-xs font-bold text-neutral-750 uppercase tracking-wider mb-2">
                      Full Name *
                    </label>
                    <input 
                      type="text" 
                      required
                      placeholder="e.g. Shreya Sharma"
                      value={clientName}
                      onChange={(e) => setClientName(e.target.value)}
                      className="w-full bg-white px-4 py-3 rounded-xl border border-sunrise-200 focus:border-sunrise-500 focus:ring-1 focus:ring-sunrise-500 transition-all text-xs"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-neutral-750 uppercase tracking-wider mb-2">
                      Contact Phone *
                    </label>
                    <input 
                      type="tel" 
                      required
                      placeholder="e.g. +91 91234 56789"
                      value={clientPhone}
                      onChange={(e) => setClientPhone(e.target.value)}
                      className="w-full bg-white px-4 py-3 rounded-xl border border-sunrise-200 focus:border-sunrise-500 focus:ring-1 focus:ring-sunrise-500 transition-all text-xs"
                    />
                  </div>

                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  
                  <div>
                    <label className="block text-xs font-bold text-neutral-750 uppercase tracking-wider mb-2">
                      Email Address *
                    </label>
                    <input 
                      type="email" 
                      required
                      placeholder="e.g. shreya@gmail.com"
                      value={clientEmail}
                      onChange={(e) => setClientEmail(e.target.value)}
                      className="w-full bg-white px-4 py-3 rounded-xl border border-sunrise-200 focus:border-sunrise-500 focus:ring-1 focus:ring-sunrise-500 transition-all text-xs"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-neutral-750 uppercase tracking-wider mb-2">
                      Target Celebration Date *
                    </label>
                    <input 
                      type="date" 
                      required
                      value={eventDate}
                      onChange={(e) => setEventDate(e.target.value)}
                      className="w-full bg-white px-4 py-3 rounded-xl border border-sunrise-200 focus:border-sunrise-500 focus:ring-1 focus:ring-sunrise-500 transition-all text-xs"
                    />
                  </div>

                </div>

                {/* Event Type & Estimate Preview indicator badge (pre-filled by calculator) */}
                <div className="bg-sunrise-100/60 p-4 rounded-xl border border-sunrise-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-2.5">
                    <Sliders className="w-5 h-5 text-sunrise-700" />
                    <div>
                      <span className="text-[10px] text-neutral-500 font-bold uppercase block leading-none">Inquiry Base Config:</span>
                      <span className="text-xs text-neutral-850 font-bold">
                        {estEventType} ({estGuests} capacity, {selectedServices.length} Selected services)
                      </span>
                    </div>
                  </div>
                  <div>
                    <span className="text-[10px] text-neutral-500 font-bold uppercase block leading-none text-right">Buffering Cost Estimate:</span>
                    <span className="text-xs text-sunrise-800 font-extrabold block text-right">
                      {dynamicEstimate.formattedRange}
                    </span>
                  </div>
                </div>

                {/* Additional notes/requests text-box */}
                <div>
                  <label className="block text-xs font-bold text-neutral-750 uppercase tracking-wider mb-2">
                    Visual Decor Demands or Special Instructions (Optional)
                  </label>
                  <textarea 
                    rows={4}
                    placeholder="Describe your design inspirations, theme goals, floral types preferred..."
                    value={clientNote}
                    onChange={(e) => setClientNote(e.target.value)}
                    className="w-full bg-white p-4 rounded-xl border border-sunrise-200 focus:border-sunrise-500 focus:ring-1 focus:ring-sunrise-500 transition-all text-xs leading-relaxed"
                  />
                </div>

                {/* Submit action */}
                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full bg-neutral-900 hover:bg-neutral-950 text-white font-bold py-4 px-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center gap-2.5 cursor-pointer uppercase tracking-wider text-xs"
                  >
                    <Send className="w-4 h-4 text-sunrise-400" />
                    <span>Submit & Book Sunrise Coordinator</span>
                  </button>
                  <p className="text-center text-[10px] text-neutral-400 mt-2.5 font-medium leading-none">
                    *Our team provides visual layout diagrams & floral moodboards on your complementary booking visit.
                  </p>
                </div>

              </form>

            </div>

          </div>

          {/* Persistent client inquiry dashboard */}
          {inquiries.length > 0 && (
            <div id="inquiries-dashboard" className="mt-20 pt-10 border-t border-sunrise-100">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6">
                <div>
                  <div className="flex items-center gap-1.5 text-sunrise-700">
                    <Sparkles className="w-4 h-4" />
                    <span className="text-xs font-bold uppercase tracking-wider">Your Active Saved Requests</span>
                  </div>
                  <h3 className="font-serif text-2xl font-bold text-neutral-900 mt-1">My Bookings & Inquiries Dashboard</h3>
                </div>
                <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider">
                  Stored locally in browser state
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {inquiries.map((inq) => (
                  <div 
                    key={inq.id}
                    className="bg-sunrise-100/30 rounded-2xl p-6 border border-sunrise-200 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between pb-4 border-b border-sunrise-200/50 mb-4 text-xs">
                        <span className="font-bold text-sunrise-850 bg-sunrise-200 px-3 py-1 rounded-full uppercase text-[10px]">
                          {inq.eventType}
                        </span>
                        <span className="text-neutral-400 font-medium">{inq.submittedAt}</span>
                      </div>

                      <h4 className="font-bold text-neutral-950 text-sm mb-1">{inq.name}</h4>
                      <p className="text-xs text-neutral-600 font-medium">Guest Count: {inq.guestRange}</p>
                      
                      {inq.servicesSelected.length > 0 && (
                        <div className="flex flex-wrap gap-1.5 mt-3">
                          {inq.servicesSelected.map((s) => (
                            <span key={s} className="bg-white px-2 py-0.5 rounded text-[9px] font-semibold text-neutral-500 border border-sunrise-100">
                              ✓ {s}
                            </span>
                          ))}
                        </div>
                      )}

                      <div className="mt-4 bg-white/60 p-3 rounded-lg border border-sunrise-200/50 text-xs">
                        <div className="text-neutral-400 font-bold uppercase text-[9px]">Target Delivery Date:</div>
                        <div className="text-neutral-805 font-semibold mt-0.5">{inq.eventDate}</div>
                        
                        <div className="text-neutral-400 font-bold uppercase text-[9px] mt-2.5">Provisional Budget Projection:</div>
                        <div className="text-sunrise-800 font-bold mt-0.5">{inq.estimatedBudgetRange}</div>
                      </div>

                      {inq.note && (
                        <div className="text-xs text-neutral-500 italic mt-3 bg-white p-3 rounded-lg border border-neutral-100 line-clamp-3">
                          "{inq.note}"
                        </div>
                      )}
                    </div>

                    <div className="mt-6 pt-4 border-t border-sunrise-200/50 flex items-center justify-between text-xs">
                      <div className="flex items-center gap-1.5">
                        <span className="w-2.5 h-2.5 bg-yellow-500 rounded-full animate-ping" />
                        <span className="font-bold text-neutral-700">{inq.status}</span>
                      </div>
                      
                      <button 
                        onClick={() => handleDeleteInquiry(inq.id)}
                        className="text-red-500 hover:text-red-700 hover:bg-red-50 p-2 rounded-lg transition-colors flex items-center gap-1.5 text-xs font-bold cursor-pointer"
                        title="Delete client inquiry locally"
                      >
                        <Trash2 className="w-4 h-4" />
                        <span>Cancel</span>
                      </button>
                    </div>

                  </div>
                ))}
              </div>

            </div>
          )}

        </div>
      </section>

      {/* Footer Area */}
      <footer className="bg-neutral-900 text-sunrise-100 pt-16 pb-24 border-t-8 border-sunrise-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-white/10 select-none">
            
            {/* Logo description */}
            <div className="md:col-span-1.5 space-y-4">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-sunrise-400 flex items-center justify-center">
                  <Sparkles className="w-4.5 h-4.5 text-neutral-950" />
                </div>
                <div>
                  <span className="font-serif text-lg font-bold text-white block">Sunrise</span>
                  <span className="text-[8px] font-bold tracking-widest text-sunrise-400 uppercase block -mt-1 leading-none">
                    Event Planner
                  </span>
                </div>
              </div>
              <p className="text-xs text-neutral-400 leading-relaxed max-w-sm">
                Luxury Rajasthani mandaps, black-tie summits, black glass stages, and boutique birthday playgrounds crafted exquisitely across India.
              </p>
              
              {/* Social Channels handle widgets */}
              <div className="flex gap-4.5 pt-2">
                <a 
                  href="https://instagram.com" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="w-8 h-8 bg-white/5 hover:bg-sunrise-500 text-neutral-400 hover:text-neutral-950 rounded-full flex items-center justify-center transition-all duration-300"
                  aria-label="Sunrise Instagram Link"
                >
                  <Instagram className="w-4.5 h-4.5" />
                </a>
                <a 
                  href="https://facebook.com" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="w-8 h-8 bg-white/5 hover:bg-sunrise-500 text-neutral-400 hover:text-neutral-950 rounded-full flex items-center justify-center transition-all duration-300"
                  aria-label="Sunrise Facebook Link"
                >
                  <Facebook className="w-4.5 h-4.5" />
                </a>
              </div>
            </div>

            {/* Quick sections anchors */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-widest text-sunrise-400 mb-4">Quick Links</h4>
              <ul className="space-y-3.5 text-xs text-neutral-400 font-medium">
                <li><a href="#home" className="hover:text-white transition-colors">Home Studio</a></li>
                <li><a href="#gallery" className="hover:text-white transition-colors">Our Design Gallery</a></li>
                <li><a href="#estimator" className="hover:text-white transition-colors">Budget Estimator</a></li>
                <li><a href="#about" className="hover:text-white transition-colors">About Our Experts</a></li>
                <li><a href="#testimonials" className="hover:text-white transition-colors">Client Testimonials</a></li>
                <li><a href="#contact" className="hover:text-white transition-colors">Inquiry Bookings</a></li>
              </ul>
            </div>

            {/* Event disciplines overview */}
            <div className="hidden lg:block">
              <h4 className="text-xs font-bold uppercase tracking-widest text-sunrise-400 mb-4">Disciplines</h4>
              <ul className="space-y-3.5 text-xs text-neutral-400 font-medium">
                <li><span className="text-sunrise-400 font-semibold">💎 Royal Weddings</span></li>
                <li><span className="text-neutral-300 font-semibold">👔 Corporate Conventions</span></li>
                <li><span className="text-neutral-300 font-semibold">🎈 Birthday Blowouts</span></li>
                <li><span className="text-neutral-300 font-semibold">🕯️ Silver & Golden Jubilee</span></li>
              </ul>
            </div>

            {/* Studio opening hours */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-widest text-sunrise-400 mb-4">Operating Hours</h4>
              <ul className="space-y-3.5 text-xs text-neutral-400 font-medium">
                <li className="flex items-center gap-2">
                  <Clock className="w-3.5 h-3.5 text-sunrise-500 flex-shrink-0" />
                  <span>Monday - Saturday: 9:00 AM - 8:00 PM</span>
                </li>
                <li className="flex items-center gap-2">
                  <Clock className="w-3.5 h-3.5 text-neutral-500 flex-shrink-0" />
                  <span className="text-neutral-500">Sunday: Closed for on-site monitoring</span>
                </li>
                <li className="flex items-start gap-2 pt-2 border-t border-neutral-800">
                  <MapPin className="w-4 h-4 text-sunrise-500 flex-shrink-0 mt-0.5" />
                  <span>Serving across Bangalore, Jaipur, Delhi NCR, and Goa</span>
                </li>
              </ul>
            </div>

          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-neutral-500 text-xs text-center select-none">
            <span>&copy; {new Date().getFullYear()} Sunrise Event Planner. All rights reserved.</span>
            <span className="mt-3 sm:mt-0">Designed elegantly in India &bull; ISO 9001:2015 Safety Certified</span>
          </div>

        </div>
      </footer>

      {/* Floating Conversion Widgets (Perfect Conversion Hook) */}
      <div className="fixed bottom-4 left-4 right-4 z-40 flex justify-between items-center pointer-events-none md:bottom-6 md:left-6 md:right-6">
        
        {/* Left widget: Floating CALL NOW */}
        <div className="pointer-events-auto">
          <a 
            href="tel:+911234567890"
            className="flex items-center gap-2 bg-neutral-950 hover:bg-neutral-900 border border-[#834611] text-white font-bold py-3.5 px-5 rounded-full shadow-2xl transition-all duration-300 hover:scale-105 active:scale-95 text-xs tracking-wider"
          >
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sunrise-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-sunrise-500"></span>
            </span>
            <Phone className="w-4 h-4 text-sunrise-400" />
            <span className="hidden sm:inline">Call Coordinator</span>
            <span className="inline sm:hidden">Call Now</span>
          </a>
        </div>

        {/* Right widget: Floating WHATSAPP US */}
        <div className="pointer-events-auto">
          <a 
            href="https://wa.me/911234567890"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2.5 bg-[#25D366] hover:bg-[#20ba59] text-white font-bold py-3.5 px-5 rounded-full shadow-2xl transition-all duration-300 hover:scale-105 active:scale-95 text-xs tracking-wider"
          >
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-stone-100 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-stone-50"></span>
            </span>
            <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current">
              <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.457L0 24zm6.59-4.846c1.6.95 3.1 1.45 4.6 1.452 5.4 0 9.8-4.4 9.8-9.8.0-2.6-1-5-2.8-6.8-1.8-1.85-4.2-2.85-6.8-2.85-5.4.0-9.8 4.4-9.8 9.8.0 1.7.45 3.3 1.35 4.7l-.4 1.5.4-.4zM16.5 13.5c-.3-.15-1.5-.75-1.7-.85-.2-.1-.3-.15-.45.05s-.6.75-.75.9-.3.15-.6.0c-1.4-.7-2.3-1.25-3.2-2.8-.25-.4-.05-.55.15-.75.15-.15.3-.35.45-.5.1-.15.15-.25.25-.4.1-.15.05-.3-.0-.45s-.45-1.1-.6-1.5c-.15-.4-.3-.35-.45-.35s-.3-.05-.45-.05c-.15.0-.4.05-.6.3s-.8.8-.8 1.95c0 1.15.85 2.25.95 2.45s1.65 2.5 4 3.5c1.45.6 2.1.7 2.85.6.45-.05 1.5-.6 1.7-1.15.2-.55.2-1 .15-1.1s-.15-.2-.45-.35z"/>
            </svg>
            <span className="hidden sm:inline">WhatsApp Us</span>
            <span className="inline sm:hidden">WhatsApp</span>
          </a>
        </div>

      </div>

    </div>
  );
}
