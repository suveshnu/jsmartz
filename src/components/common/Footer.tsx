import React from 'react';
import { Logo } from './Logo';
import { Phone, MapPin, Award, Scissors, Sparkles, MessageSquare, Clock } from 'lucide-react';

interface FooterProps {
  onNavigate: (page: string, params?: any) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const handleWhatsApp = () => {
    window.open('https://wa.me/916374083753?text=Hello%20J%20SMARTZ%20Menswear,%20I%20would%20like%20to%20inquire%20about%20your%20collection.', '_blank');
  };

  return (
    <footer className="bg-stone-950 border-t border-stone-800 text-stone-300 relative overflow-hidden">
      {/* Brand Trust & Artisanal Badges Strip */}
      <div className="border-b border-stone-800/80 bg-stone-900/40 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-full bg-stone-800 border border-gold-500/30 flex items-center justify-center text-[#B89324] shrink-0">
              <Scissors className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-white font-sans">
                BESPOKE TAILORING
              </p>
              <p className="text-[11px] text-stone-400">Master craftsmen & made-to-measure</p>
            </div>
          </div>

          <div className="flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-full bg-stone-800 border border-gold-500/30 flex items-center justify-center text-[#B89324] shrink-0">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-white font-sans">
                ROYAL TEXTILES
              </p>
              <p className="text-[11px] text-stone-400">Egyptian Giza & Super 140s Wool</p>
            </div>
          </div>

          <div className="flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-full bg-stone-800 border border-gold-500/30 flex items-center justify-center text-[#B89324] shrink-0">
              <MapPin className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-white font-sans">
                MADAGADIPET SHOWROOM
              </p>
              <p className="text-[11px] text-stone-400">Open All 7 Days (10 AM – 9:30 PM)</p>
            </div>
          </div>

          <div className="flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-full bg-stone-800 border border-gold-500/30 flex items-center justify-center text-[#B89324] shrink-0">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-white font-sans">
                VIP CONCIERGE
              </p>
              <p className="text-[11px] text-stone-400">Personal styling & direct assistance</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand Info (Col 5) */}
          <div className="lg:col-span-5 flex flex-col gap-5">
            <div>
              <Logo size="lg" variant="light" />
            </div>
            <p className="text-xs text-stone-400 leading-relaxed font-sans max-w-sm">
              <strong>J SMARTZ Menswear</strong> is a modern minimal luxury fashion house redefining menswear through artisanal tailoring, royal natural textiles, and timeless silhouettes.
            </p>

            <div className="space-y-2 text-xs text-stone-400">
              <p className="flex items-center gap-2 text-gold-400 font-mono font-bold">
                <span className="w-2 h-2 rounded-full bg-gold-400"></span>
                <span>FLAGSHIP: VILLIYANUR TO VILLUPURAM ROAD, MADAGADIPET</span>
              </p>
              <p className="flex items-center gap-2">
                <Clock className="w-3.5 h-3.5 text-[#B89324]" />
                <span>Monday – Sunday: 10:00 AM – 9:30 PM</span>
              </p>
            </div>
          </div>

          {/* Quick Links (Col 3) */}
          <div className="lg:col-span-3 space-y-4 text-xs">
            <h4 className="font-serif text-sm uppercase tracking-widest text-white font-bold border-b border-stone-800 pb-2">
              Collections & Showroom
            </h4>
            <ul className="space-y-2.5">
              <li>
                <button
                  onClick={() => onNavigate('home')}
                  className="hover:text-gold-400 transition-colors uppercase tracking-wider text-[11px]"
                >
                  Home Showcase
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('categories')}
                  className="hover:text-gold-400 transition-colors uppercase tracking-wider text-[11px]"
                >
                  Menswear Taxonomy
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('about')}
                  className="hover:text-gold-400 transition-colors uppercase tracking-wider text-[11px]"
                >
                  Brand Atelier Story
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('contact')}
                  className="hover:text-gold-400 transition-colors uppercase tracking-wider text-[11px]"
                >
                  Flagship Showroom & Map
                </button>
              </li>
            </ul>
          </div>

          {/* Direct Concierge Contact (Col 4) */}
          <div className="lg:col-span-4 space-y-4 text-xs">
            <h4 className="font-serif text-sm uppercase tracking-widest text-white font-bold border-b border-stone-800 pb-2">
              Showroom Concierge
            </h4>
            <p className="text-stone-400 text-xs leading-relaxed">
              Connect directly with our tailoring concierge for private showroom fittings, wedding ensembles, or wardrobe consultations.
            </p>

            <div className="space-y-2.5 pt-2">
              <a
                href="tel:+916374083753"
                className="w-full py-3 bg-stone-900 hover:bg-stone-800 text-gold-400 border border-stone-700 rounded-xl font-mono text-sm font-bold flex items-center justify-center gap-2 transition-colors"
              >
                <Phone className="w-4 h-4 text-[#B89324]" /> +91 63740 83753
              </a>

              <button
                onClick={handleWhatsApp}
                className="w-full py-3 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-colors shadow-sm"
              >
                <MessageSquare className="w-4 h-4" /> WhatsApp Concierge
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Admin Link */}
        <div className="mt-16 pt-8 border-t border-stone-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-500">
          <p>© {new Date().getFullYear()} J SMARTZ Menswear. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <button
              onClick={() => onNavigate('about')}
              className="hover:text-stone-300 transition-colors"
            >
              Heritage
            </button>
            <button
              onClick={() => onNavigate('contact')}
              className="hover:text-stone-300 transition-colors"
            >
              Directions
            </button>
            <button
              onClick={() => onNavigate('admin/login')}
              className="hover:text-gold-400 transition-colors uppercase font-bold tracking-wider"
            >
              Admin Portal
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
