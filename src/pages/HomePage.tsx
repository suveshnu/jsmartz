import React from 'react';
import { ArrowRight, Sparkles, Star, ChevronRight, MapPin, Phone, MessageSquare, Award, Clock } from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { sampleReviews } from '../data/mockOrders';

interface HomePageProps {
  onNavigate: (page: string, params?: any) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  const { categories } = useShop();

  const handleWhatsApp = () => {
    window.open('https://wa.me/916374083753?text=Hello%20J%20SMARTZ%20Menswear,%20I%20would%20like%20to%20inquire%20about%20your%20bespoke%20collection.', '_blank');
  };

  return (
    <div className="flex flex-col min-h-screen bg-white text-stone-900">
      {/* 1. CINEMATIC EDITORIAL HERO WITH REALISTIC SKY ATMOSPHERE */}
      <section className="relative min-h-[85vh] sm:min-h-[90vh] flex items-center justify-center overflow-hidden bg-gradient-to-b from-[#F5F8FA] via-[#FAF8F5] to-white border-b border-stone-200">
        {/* Realistic Sky Atmosphere Background with Smooth Horizon Blend */}
        <div className="absolute inset-0 z-0 pointer-events-none">
          <img
            src="/sky-bg.jpg"
            alt="J SMARTZ Sky Atmosphere"
            className="w-full h-full object-cover object-top opacity-55 sm:opacity-65 transition-opacity duration-1000"
          />
          {/* Subtle Sunlight & Atmospheric Horizon Gradients for Seamless Integration */}
          <div className="absolute inset-0 bg-gradient-to-t from-white via-white/70 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-white/85 via-white/40 to-white/85" />
          <div className="absolute top-0 inset-x-0 h-40 bg-gradient-to-b from-white/30 to-transparent" />
        </div>

        {/* Hero Editorial Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28 flex flex-col items-center text-center max-w-4xl">
          {/* Brand Tagline Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/90 backdrop-blur-md border border-stone-200 shadow-sm mb-6 animate-in fade-in slide-in-from-bottom-3 duration-500">
            <Sparkles className="w-3.5 h-3.5 text-[#B89324]" />
            <span className="text-xs uppercase tracking-[0.25em] text-[#8C6D14] font-bold">
              LUXURY • CLASSIC • PREMIUM
            </span>
          </div>

          {/* Main Headline */}
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-display font-extrabold text-stone-950 tracking-tight leading-[1.08] mb-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
            DEFINE <br />
            <span className="text-gold-gradient">YOUR STYLE.</span>
          </h1>

          {/* Supporting Subtext */}
          <p className="text-base sm:text-xl text-stone-700 font-sans font-light tracking-wide max-w-2xl mb-10 leading-relaxed animate-in fade-in slide-in-from-bottom-5 duration-800">
            Artisanal Menswear & Bespoke Tailoring. Crafted for the Modern Gentleman with Royal Natural Fibers.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-4 w-full sm:w-auto animate-in fade-in slide-in-from-bottom-6 duration-900">
            <button
              onClick={() => onNavigate('categories')}
              className="px-9 py-4 bg-stone-950 hover:bg-[#B89324] text-white hover:text-stone-950 font-bold text-xs uppercase tracking-[0.2em] rounded-xl shadow-md transition-all flex items-center justify-center gap-2 group"
            >
              <span>EXPLORE COLLECTIONS</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              onClick={() => onNavigate('contact')}
              className="px-9 py-4 bg-white/95 hover:bg-stone-50 text-stone-900 hover:text-[#B89324] border border-stone-300 font-semibold text-xs uppercase tracking-[0.2em] rounded-xl shadow-sm transition-all flex items-center justify-center gap-2 backdrop-blur-sm"
            >
              <MapPin className="w-4 h-4 text-[#B89324]" />
              <span>VISIT SHOWROOM</span>
            </button>
          </div>

          {/* Bottom Hero Trust Highlights */}
          <div className="mt-14 pt-8 border-t border-stone-200/80 grid grid-cols-1 sm:grid-cols-3 gap-6 text-xs text-stone-700 w-full max-w-2xl">
            <div className="flex flex-col items-center">
              <p className="font-bold text-[#8C6D14] font-mono text-sm sm:text-base">100%</p>
              <p className="text-[11px] text-stone-500 uppercase tracking-wider font-semibold">Artisanal Master Tailoring</p>
            </div>
            <div className="flex flex-col items-center">
              <p className="font-bold text-[#8C6D14] font-mono text-sm sm:text-base">MADAGADIPET</p>
              <p className="text-[11px] text-stone-500 uppercase tracking-wider font-semibold">Flagship Showroom</p>
            </div>
            <div className="flex flex-col items-center">
              <p className="font-bold text-[#8C6D14] font-mono text-sm sm:text-base">ROYAL FABRICS</p>
              <p className="text-[11px] text-stone-500 uppercase tracking-wider font-semibold">Egyptian Giza & Super 140s</p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. CURATED MENSWEAR PILLARS & COLLECTIONS */}
      <section className="py-20 lg:py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
            <div>
              <p className="text-xs uppercase tracking-[0.25em] text-[#8C6D14] font-semibold mb-2">
                COLLECTIONS TAXONOMY
              </p>
              <h2 className="text-3xl sm:text-4xl font-serif text-stone-950 font-bold">
                Bespoke Wardrobe Pillars
              </h2>
            </div>
            <button
              onClick={() => onNavigate('categories')}
              className="mt-4 md:mt-0 text-xs uppercase tracking-widest text-[#8C6D14] hover:text-stone-950 font-bold flex items-center gap-1 group"
            >
              View All Collections <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          {/* 8 Category Tiles Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
            {categories.map((cat) => (
              <div
                key={cat.id}
                onClick={() => onNavigate('categories')}
                className="group relative rounded-2xl overflow-hidden aspect-[3/4] bg-stone-100 border border-stone-200 cursor-pointer shadow-sm hover:shadow-xl transition-all duration-500"
              >
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 via-stone-950/20 to-transparent" />
                <div className="absolute bottom-0 inset-x-0 p-4 sm:p-5 text-white">
                  <h3 className="font-serif text-base sm:text-lg font-bold group-hover:text-[#B89324] transition-colors">
                    {cat.name}
                  </h3>
                  <p className="text-[11px] text-stone-300 line-clamp-1 mt-0.5 font-light">
                    {cat.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. ARTISANAL CRAFTSMANSHIP & SHOWROOM HERITAGE */}
      <section className="py-20 bg-stone-50 border-y border-stone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Image Showcase */}
            <div className="lg:col-span-6 space-y-4">
              <div className="relative rounded-3xl overflow-hidden border border-stone-200 shadow-xl aspect-[4/3] bg-stone-100 group">
                <img
                  src="https://images.unsplash.com/photo-1594938298603-c8148c4dae35?q=80&w=1200&auto=format&fit=crop"
                  alt="J SMARTZ Master Tailoring"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute top-4 left-4 bg-stone-950/90 text-[#B89324] text-[10px] uppercase font-bold tracking-widest px-3 py-1 rounded-full border border-gold-500/30">
                  FLAGSHIP ATELIER
                </div>
              </div>
            </div>

            {/* Right Story Content */}
            <div className="lg:col-span-6 space-y-6">
              <div>
                <p className="text-xs uppercase tracking-widest text-[#8C6D14] font-semibold mb-2">
                  THE J SMARTZ STANDARD
                </p>
                <h2 className="text-3xl sm:text-4xl font-serif text-stone-950 font-bold leading-tight">
                  Handcrafted Elegance for Every Occasion
                </h2>
              </div>

              <p className="text-sm text-stone-600 leading-relaxed font-sans font-light">
                At <strong>J SMARTZ Menswear</strong>, our master craftsmen combine time-honored European tailoring traditions with rich Indian sartorial aesthetics. Every suit, shirt, and trouser is cut to enhance masculine posture with impeccable comfort.
              </p>

              <div className="grid grid-cols-2 gap-4 pt-2">
                <div className="p-4 rounded-2xl bg-white border border-stone-200 shadow-sm space-y-1">
                  <Award className="w-5 h-5 text-[#B89324] mb-1" />
                  <p className="font-bold text-stone-900 text-xs uppercase tracking-wider">Super 140s Wool</p>
                  <p className="text-[11px] text-stone-500">Fine Italian & English luxury suiting textiles.</p>
                </div>

                <div className="p-4 rounded-2xl bg-white border border-stone-200 shadow-sm space-y-1">
                  <Clock className="w-5 h-5 text-[#B89324] mb-1" />
                  <p className="font-bold text-stone-900 text-xs uppercase tracking-wider">Bespoke Fit</p>
                  <p className="text-[11px] text-stone-500">Made-to-measure styling and personal fittings.</p>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap gap-4">
                <button
                  onClick={() => onNavigate('contact')}
                  className="px-7 py-3.5 bg-stone-950 hover:bg-[#B89324] text-white hover:text-stone-950 font-bold text-xs uppercase tracking-wider rounded-xl shadow-sm transition-all"
                >
                  Visit Flagship Showroom
                </button>
                <button
                  onClick={handleWhatsApp}
                  className="px-7 py-3.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs uppercase tracking-wider rounded-xl shadow-sm transition-all flex items-center gap-2"
                >
                  <MessageSquare className="w-4 h-4" /> WhatsApp Concierge
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. VERIFIED PATRON TESTIMONIALS */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <p className="text-xs uppercase tracking-widest text-[#8C6D14] font-semibold mb-2">
              CLIENT TESTIMONIALS
            </p>
            <h2 className="text-3xl font-serif text-stone-950 font-bold">
              Voices of the J SMARTZ Gentleman
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {sampleReviews.map((rev) => (
              <div
                key={rev.id}
                className="p-8 rounded-3xl bg-stone-50 border border-stone-200 shadow-sm flex flex-col justify-between space-y-4"
              >
                <div>
                  <div className="flex items-center gap-1 text-[#B89324] mb-3">
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-[#B89324]" />
                    ))}
                  </div>
                  <p className="text-xs text-stone-600 mt-2 leading-relaxed font-light">"{rev.comment}"</p>
                </div>

                <div className="pt-4 border-t border-stone-200 flex items-center justify-between text-xs">
                  <span className="font-bold text-stone-900">{rev.userName}</span>
                  <span className="text-[10px] text-[#8C6D14] font-semibold bg-white px-2 py-0.5 rounded border border-stone-200">
                    Verified Patron
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. SHOWROOM LOCATION & VISITOR BANNER */}
      <section className="py-16 bg-stone-950 text-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <p className="text-xs uppercase tracking-widest text-gold-400 font-semibold mb-2">
              FLAGSHIP BOUTIQUE
            </p>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-white">
              Experience the J SMARTZ Showroom
            </h2>
            <p className="text-xs text-stone-400 mt-1 max-w-lg">
              Villiyanur to Villupuram Road, Madagadipet • Master Tailors available all 7 days (10:00 AM – 9:30 PM).
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <a
              href="tel:+916374083753"
              className="px-6 py-3.5 bg-white text-stone-950 hover:bg-gold-500 font-bold text-xs uppercase tracking-wider rounded-xl transition-colors flex items-center gap-2"
            >
              <Phone className="w-4 h-4 text-[#B89324]" /> Call +91 63740 83753
            </a>
            <button
              onClick={() => onNavigate('contact')}
              className="px-6 py-3.5 bg-stone-900 border border-stone-700 hover:border-gold-500 text-stone-200 hover:text-white font-bold text-xs uppercase tracking-wider rounded-xl transition-colors flex items-center gap-2"
            >
              <MapPin className="w-4 h-4 text-gold-400" /> View Map
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
