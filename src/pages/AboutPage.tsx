import React from 'react';
import { Sparkles, Award, ShieldCheck, HeartHandshake, Compass } from 'lucide-react';

interface AboutPageProps {
  onNavigate: (page: string, params?: any) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  return (
    <div className="min-h-screen bg-white text-stone-900 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24">
        {/* Brand Mission Hero */}
        <div className="text-center max-w-3xl mx-auto space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-stone-50 border border-stone-200 text-[#8C6D14] text-xs uppercase tracking-widest font-semibold shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-[#B89324]" />
            <span>LUXURY • CLASSIC • PREMIUM</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-display font-extrabold text-stone-950 tracking-tight leading-tight">
            CRAFTED FOR <span className="text-gold-gradient">CONFIDENCE.</span>
          </h1>

          <p className="text-base sm:text-lg text-stone-600 font-sans font-light leading-relaxed">
            J SMARTZ brings together premium quality, modern fashion, timeless classics and accessible luxury for men who dress with confidence.
          </p>
        </div>

        {/* Narrative Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 relative">
            <div className="relative aspect-[4/5] rounded-3xl overflow-hidden border border-stone-200 shadow-lg">
              <img
                src="https://images.unsplash.com/photo-1594938298603-c8148c4dae35?q=80&w=1200&auto=format&fit=crop"
                alt="Master Tailoring at J SMARTZ"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 p-6 rounded-2xl bg-white/95 border border-stone-200 backdrop-blur-md shadow-lg">
                <p className="text-xs uppercase tracking-widest text-[#8C6D14] font-bold">
                  FLAGSHIP SHOWROOM
                </p>
                <p className="font-serif text-lg text-stone-950 font-bold mt-1">
                  Villiyanur to Villupuram Road, Madagadipet
                </p>
                <p className="text-xs text-stone-600 mt-0.5 font-mono">
                  Open Daily 10:00 AM – 9:30 PM • +91 63740 83753
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-6">
            <span className="text-xs uppercase tracking-[0.25em] text-[#8C6D14] font-bold">
              THE PHILOSOPHY
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif text-stone-950 font-bold leading-tight">
              Craftsmanship Over Compromise.
            </h2>
            <p className="text-sm sm:text-base text-stone-600 font-light leading-relaxed">
              Every garment created at <strong>J SMARTZ</strong> begins with the world’s most venerable natural fibers: Super 140s wool, long-staple Egyptian Giza cotton, Japanese selvedge denim, and pure Normandy flax linen.
            </p>
            <p className="text-sm sm:text-base text-stone-600 font-light leading-relaxed">
              We engineer our suits, shirts, and trousers with generous hand-finishing, structured canvas chests, and precision cuts to guarantee an assertive posture and lasting comfort.
            </p>

            <div className="pt-4 border-t border-stone-200 grid grid-cols-2 gap-4">
              <div>
                <p className="font-mono text-2xl font-bold text-[#8C6D14]">100%</p>
                <p className="text-xs text-stone-500 uppercase tracking-wider mt-0.5">Natural Fibers</p>
              </div>
              <div>
                <p className="font-mono text-2xl font-bold text-[#8C6D14]">Zero</p>
                <p className="text-xs text-stone-500 uppercase tracking-wider mt-0.5">Synthetic Compromise</p>
              </div>
            </div>
          </div>
        </div>

        {/* 4 Core Pillars */}
        <div>
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs uppercase tracking-[0.25em] text-[#8C6D14] font-semibold">
              OUR FOUNDATIONAL VALUES
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif text-stone-950 font-bold mt-1">
              The Four Pillars of J SMARTZ
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-8 rounded-2xl bg-stone-50 border border-stone-200 flex flex-col justify-between space-y-4 shadow-sm">
              <div className="w-12 h-12 rounded-xl bg-white border border-stone-200 flex items-center justify-center text-[#B89324] shadow-sm">
                <Award className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-serif text-lg text-stone-950 font-bold">PREMIUM QUALITY</h3>
                <p className="text-xs text-stone-600 mt-2 leading-relaxed">
                  We use only certified Super 140s wool, Egyptian Giza cotton, and gold-accented trims that endure for decades.
                </p>
              </div>
            </div>

            <div className="p-8 rounded-2xl bg-stone-50 border border-stone-200 flex flex-col justify-between space-y-4 shadow-sm">
              <div className="w-12 h-12 rounded-xl bg-white border border-stone-200 flex items-center justify-center text-[#B89324] shadow-sm">
                <Compass className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-serif text-lg text-stone-950 font-bold">TRENDY COLLECTIONS</h3>
                <p className="text-xs text-stone-600 mt-2 leading-relaxed">
                  Classic European tailoring tailored for modern dynamism — from Gurkha trousers to camp-collar linen shirts.
                </p>
              </div>
            </div>

            <div className="p-8 rounded-2xl bg-stone-50 border border-stone-200 flex flex-col justify-between space-y-4 shadow-sm">
              <div className="w-12 h-12 rounded-xl bg-white border border-stone-200 flex items-center justify-center text-[#B89324] shadow-sm">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-serif text-lg text-stone-950 font-bold">AFFORDABLE LUXURY</h3>
                <p className="text-xs text-stone-600 mt-2 leading-relaxed">
                  Direct atelier access eliminates excessive retail markups, delivering true luxury at an honest value.
                </p>
              </div>
            </div>

            <div className="p-8 rounded-2xl bg-stone-50 border border-stone-200 flex flex-col justify-between space-y-4 shadow-sm">
              <div className="w-12 h-12 rounded-xl bg-white border border-stone-200 flex items-center justify-center text-[#B89324] shadow-sm">
                <HeartHandshake className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-serif text-lg text-stone-950 font-bold">EXCELLENT SERVICE</h3>
                <p className="text-xs text-stone-600 mt-2 leading-relaxed">
                  White-glove express dispatch, cedar dust packaging, and dedicated concierge consultation.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* CTA Strip */}
        <div className="p-10 rounded-3xl bg-stone-950 text-white text-center max-w-3xl mx-auto space-y-4 shadow-xl">
          <h3 className="text-2xl sm:text-3xl font-serif text-white font-bold">
            Experience J SMARTZ Sartorial Distinction
          </h3>
          <p className="text-xs sm:text-sm text-stone-300 max-w-md mx-auto">
            Browse our collections online or visit our flagship showroom at Villiyanur to Villupuram Road, Madagadipet.
          </p>
          <div className="pt-2">
            <button
              onClick={() => onNavigate('categories')}
              className="px-8 py-3.5 bg-[#B89324] hover:bg-[#8C6D14] text-white font-bold text-xs uppercase tracking-[0.2em] rounded-xl shadow-md transition-all"
            >
              Explore All Collections
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
