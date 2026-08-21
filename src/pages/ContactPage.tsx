import React from 'react';
import { MapPin, Phone, Clock, MessageSquare, Scissors, Sparkles, Navigation } from 'lucide-react';

export const ContactPage: React.FC = () => {
  const handleWhatsAppChat = () => {
    window.open('https://wa.me/916374083753?text=Hello%20J%20SMARTZ%20Menswear,%20I%20would%20like%20to%20inquire%20about%20visiting%20your%20showroom.', '_blank');
  };

  return (
    <div className="min-h-screen bg-white text-stone-900 py-16 lg:py-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-stone-50 border border-stone-200 text-[#8C6D14] text-xs uppercase tracking-widest font-semibold mb-4 shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-[#B89324]" />
            <span>FLAGSHIP SHOWROOM & ATELIER</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-serif text-stone-950 font-bold tracking-tight">
            Visit J SMARTZ Flagship
          </h1>
          <p className="text-xs sm:text-base text-stone-600 mt-3 font-sans font-light max-w-xl mx-auto leading-relaxed">
            Experience our artisanal menswear collections in person at our flagship showroom in Madagadipet. Master tailors and stylists available daily.
          </p>
        </div>

        {/* Main Showroom Card */}
        <div className="rounded-3xl bg-stone-50 border border-stone-200 shadow-lg overflow-hidden mb-12">
          <div className="p-8 sm:p-12 space-y-8">
            <div className="text-center max-w-2xl mx-auto pb-6 border-b border-stone-200">
              <h2 className="font-serif text-2xl sm:text-3xl text-stone-950 font-bold">
                Madagadipet Showroom
              </h2>
              <p className="text-xs uppercase tracking-widest text-[#8C6D14] font-semibold mt-1">
                Open All 7 Days
              </p>
            </div>

            {/* 3 Core Info Blocks */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
              {/* Address */}
              <div className="flex flex-col items-center text-center p-6 rounded-2xl bg-white border border-stone-200 shadow-sm space-y-3">
                <div className="w-12 h-12 rounded-2xl bg-stone-50 border border-stone-200 flex items-center justify-center text-[#B89324] shadow-sm">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <p className="font-bold text-stone-950 text-xs uppercase tracking-wider">Showroom Location</p>
                  <p className="text-xs text-stone-600 mt-1 font-medium leading-relaxed">
                    Villiyanur to Villupuram Road, Madagadipet
                  </p>
                </div>
              </div>

              {/* Hours */}
              <div className="flex flex-col items-center text-center p-6 rounded-2xl bg-white border border-stone-200 shadow-sm space-y-3">
                <div className="w-12 h-12 rounded-2xl bg-stone-50 border border-stone-200 flex items-center justify-center text-[#B89324] shadow-sm">
                  <Clock className="w-6 h-6" />
                </div>
                <div>
                  <p className="font-bold text-stone-950 text-xs uppercase tracking-wider">Showroom Timings</p>
                  <p className="text-xs text-stone-600 mt-1 font-medium leading-relaxed">
                    Monday – Sunday <br />
                    10:00 AM – 9:30 PM
                  </p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex flex-col items-center text-center p-6 rounded-2xl bg-white border border-stone-200 shadow-sm space-y-3">
                <div className="w-12 h-12 rounded-2xl bg-stone-50 border border-stone-200 flex items-center justify-center text-[#B89324] shadow-sm">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <p className="font-bold text-stone-950 text-xs uppercase tracking-wider">Direct Concierge</p>
                  <a
                    href="tel:+916374083753"
                    className="text-sm font-mono text-[#8C6D14] font-bold mt-1 block hover:underline"
                  >
                    +91 63740 83753
                  </a>
                </div>
              </div>
            </div>

            {/* Action CTAs */}
            <div className="pt-4 border-t border-stone-200 flex flex-col sm:flex-row items-center justify-center gap-4 max-w-2xl mx-auto">
              <a
                href="tel:+916374083753"
                className="w-full sm:w-auto px-8 py-4 bg-stone-950 hover:bg-[#B89324] text-white hover:text-stone-950 rounded-xl font-bold text-xs uppercase tracking-[0.2em] transition-all flex items-center justify-center gap-2 shadow-md"
              >
                <Phone className="w-4 h-4" /> Call Flagship
              </a>

              <button
                onClick={handleWhatsAppChat}
                className="w-full sm:w-auto px-8 py-4 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl font-bold text-xs uppercase tracking-[0.2em] transition-all flex items-center justify-center gap-2 shadow-md"
              >
                <MessageSquare className="w-4 h-4" /> WhatsApp Concierge
              </button>

              <a
                href="https://www.google.com/maps/search/?api=1&query=Villiyanur+to+Villupuram+Road+Madagadipet"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-8 py-4 bg-white hover:bg-stone-100 text-stone-900 border border-stone-300 rounded-xl font-semibold text-xs uppercase tracking-[0.2em] transition-all flex items-center justify-center gap-2 shadow-sm"
              >
                <Navigation className="w-4 h-4 text-[#B89324]" /> Directions
              </a>
            </div>
          </div>
        </div>

        {/* 3 Showroom Highlights */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-2xl bg-white border border-stone-200 text-center space-y-2 shadow-sm">
            <Scissors className="w-5 h-5 text-[#B89324] mx-auto" />
            <h3 className="font-serif text-sm font-bold text-stone-950">Master Tailor Consultations</h3>
            <p className="text-xs text-stone-600 font-light">
              Personal fittings and silhouette consultations for suits, tuxedos, and wedding ensembles.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white border border-stone-200 text-center space-y-2 shadow-sm">
            <Sparkles className="w-5 h-5 text-[#B89324] mx-auto" />
            <h3 className="font-serif text-sm font-bold text-stone-950">Royal Fabric Library</h3>
            <p className="text-xs text-stone-600 font-light">
              Touch and select from Super 140s wool, Egyptian Giza cotton, Italian linens, and Mulberry silks.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white border border-stone-200 text-center space-y-2 shadow-sm">
            <MapPin className="w-5 h-5 text-[#B89324] mx-auto" />
            <h3 className="font-serif text-sm font-bold text-stone-950">Convenient Parking</h3>
            <p className="text-xs text-stone-600 font-light">
              Located directly on the Villiyanur to Villupuram main road with dedicated customer parking.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
