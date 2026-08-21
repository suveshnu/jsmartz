import React, { useState, useEffect } from 'react';
import { Search, Menu, X, Sparkles, Shield, Phone, MessageSquare, MapPin } from 'lucide-react';
import { Logo } from './Logo';
import { useShop } from '../../context/ShopContext';

interface HeaderProps {
  currentPage: string;
  onNavigate: (page: string, params?: any) => void;
}

export const Header: React.FC<HeaderProps> = ({ currentPage, onNavigate }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { openSearch, categories } = useShop();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', page: 'home' },
    { name: 'Collections', page: 'categories' },
    { name: 'About', page: 'about' },
    { name: 'Showroom', page: 'contact' },
    { name: 'Contact', page: 'contact' },
  ];

  const handleWhatsApp = () => {
    window.open('https://wa.me/916374083753?text=Hello%20J%20SMARTZ%20Menswear,%20I%20would%20like%20to%20inquire%20about%20your%20collection.', '_blank');
  };

  return (
    <>
      {/* Top Luxury Showroom Announcement Bar */}
      <div className="bg-stone-950 border-b border-stone-800 text-xs py-2 px-4 text-center font-sans tracking-widest text-stone-300 relative z-40 flex items-center justify-between sm:justify-center overflow-hidden">
        <div className="hidden sm:flex items-center gap-2 text-gold-400 font-semibold">
          <Sparkles className="w-3.5 h-3.5 text-[#B89324]" />
          <span>J SMARTZ MENSWEAR</span>
          <span className="text-stone-600">•</span>
        </div>
        <div className="flex items-center justify-center gap-3 text-[11px] sm:text-xs">
          <span className="flex items-center gap-1.5 text-stone-300">
            <MapPin className="w-3.5 h-3.5 text-[#B89324]" />
            Villiyanur to Villupuram Road, Madagadipet
          </span>
          <span className="hidden md:inline text-stone-600">•</span>
          <a
            href="tel:+916374083753"
            className="hidden md:inline font-mono text-gold-400 font-bold hover:underline"
          >
            +91 63740 83753
          </a>
          <span className="hidden lg:inline text-stone-600">•</span>
          <span className="hidden lg:inline text-stone-400">Open All 7 Days (10 AM – 9:30 PM)</span>
        </div>
        <div className="hidden sm:flex items-center gap-2">
          <button
            onClick={handleWhatsApp}
            className="text-[10px] text-emerald-400 hover:text-emerald-300 transition-colors uppercase tracking-wider font-semibold flex items-center gap-1"
          >
            <MessageSquare className="w-3 h-3" /> WhatsApp Concierge
          </button>
        </div>
      </div>

      {/* Main Sticky Header in White Theme */}
      <header
        className={`sticky top-0 z-30 transition-all duration-300 ${
          isScrolled
            ? 'bg-white/95 backdrop-blur-md border-b border-stone-200 py-2.5 sm:py-3 shadow-sm'
            : 'bg-white/95 backdrop-blur-sm border-b border-stone-200 py-3.5 sm:py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4 sm:gap-8">
          {/* Mobile Menu Toggle Button */}
          <div className="flex items-center lg:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-stone-800 hover:text-[#B89324] p-2 transition-colors"
              aria-label="Open Navigation Menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Brand Logo - Large, Prominent & Centered Vertically */}
          <div
            onClick={() => onNavigate('home')}
            className="cursor-pointer shrink-0 flex items-center"
          >
            <Logo size="header" variant="dark" />
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-7 xl:gap-9">
            {navLinks.map((link) => {
              const isActive = currentPage === link.page;
              return (
                <button
                  key={link.page}
                  onClick={() => onNavigate(link.page)}
                  className={`text-xs uppercase tracking-[0.2em] font-medium transition-all duration-200 relative py-1 group ${
                    isActive
                      ? 'text-[#B89324] font-bold'
                      : 'text-stone-700 hover:text-[#B89324]'
                  }`}
                >
                  {link.name}
                  {/* Underline Indicator */}
                  <span
                    className={`absolute bottom-0 left-0 h-[2px] bg-[#B89324] transition-all duration-300 ${
                      isActive ? 'w-full' : 'w-0 group-hover:w-full'
                    }`}
                  />
                </button>
              );
            })}
          </nav>

          {/* Right Action Buttons */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Live Search Trigger */}
            <button
              onClick={openSearch}
              className="p-2 text-stone-700 hover:text-[#B89324] transition-colors rounded-full hover:bg-stone-100 relative group"
              title="Search Collections"
            >
              <Search className="w-5 h-5" />
              <span className="sr-only">Search</span>
            </button>

            {/* Direct Phone Concierge CTA */}
            <a
              href="tel:+916374083753"
              className="hidden sm:inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-stone-100 hover:bg-stone-200 text-stone-900 border border-stone-300 text-xs font-semibold uppercase tracking-wider transition-colors shadow-sm"
              title="Call Flagship Showroom"
            >
              <Phone className="w-3.5 h-3.5 text-[#B89324]" />
              <span>+91 63740 83753</span>
            </a>

            {/* Subtle Admin Login Entry */}
            <button
              onClick={() => onNavigate('admin/login')}
              className="p-2 text-stone-500 hover:text-[#B89324] transition-colors rounded-full hover:bg-stone-100 relative group"
              title="Admin Login"
              aria-label="Admin Login"
            >
              <Shield className="w-5 h-5" />
              {/* Tooltip on hover */}
              <span className="absolute -bottom-8 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-stone-900 border border-gold-500/40 text-gold-300 text-[10px] uppercase tracking-wider font-bold px-2 py-0.5 rounded shadow-lg pointer-events-none whitespace-nowrap z-50">
                Admin Login
              </span>
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {isMobileMenuOpen && (
          <div className="lg:hidden fixed inset-0 top-[90px] sm:top-[105px] bg-white/98 backdrop-blur-2xl z-50 border-t border-stone-200 px-6 py-8 overflow-y-auto animate-in slide-in-from-top duration-300 shadow-2xl">
            <div className="flex flex-col gap-6">
              <div className="pb-4 border-b border-stone-200 flex items-center justify-between">
                <Logo size="md" />
                <span className="text-[10px] font-semibold text-stone-500 uppercase tracking-widest">
                  Menu
                </span>
              </div>
              <nav className="flex flex-col gap-4">
                {navLinks.map((link) => (
                  <button
                    key={link.page}
                    onClick={() => {
                      onNavigate(link.page);
                      setIsMobileMenuOpen(false);
                    }}
                    className={`text-left text-lg font-serif tracking-wider uppercase flex items-center justify-between py-2 border-b border-stone-100 ${
                      currentPage === link.page ? 'text-[#B89324] font-bold' : 'text-stone-800'
                    }`}
                  >
                    <span>{link.name}</span>
                  </button>
                ))}
              </nav>

              {/* Quick Collections Taxonomy on Mobile */}
              <div className="pt-4">
                <p className="text-xs uppercase tracking-widest text-gold-700 font-semibold mb-3">
                  Menswear Collections
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {categories.map((cat) => (
                    <button
                      key={cat.id}
                      onClick={() => {
                        onNavigate('categories');
                        setIsMobileMenuOpen(false);
                      }}
                      className="text-left text-xs text-stone-700 hover:text-[#B89324] p-2.5 rounded bg-stone-50 border border-stone-200 truncate font-medium"
                    >
                      {cat.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* Mobile Direct Showroom Concierge Actions */}
              <div className="pt-4 border-t border-stone-200 flex flex-col gap-2.5">
                <a
                  href="tel:+916374083753"
                  className="w-full py-3 rounded-xl text-xs font-bold uppercase tracking-wider text-center bg-stone-950 text-white shadow-sm hover:bg-[#B89324] hover:text-stone-950 transition-colors flex items-center justify-center gap-2"
                >
                  <Phone className="w-4 h-4" /> Call: +91 63740 83753
                </a>
                <button
                  onClick={() => {
                    handleWhatsApp();
                    setIsMobileMenuOpen(false);
                  }}
                  className="w-full py-3 rounded-xl text-xs font-bold uppercase tracking-wider text-center bg-emerald-600 text-white shadow-sm hover:bg-emerald-500 transition-colors flex items-center justify-center gap-2"
                >
                  <MessageSquare className="w-4 h-4" /> WhatsApp Concierge
                </button>
                <button
                  onClick={() => {
                    onNavigate('admin/login');
                    setIsMobileMenuOpen(false);
                  }}
                  className="w-full py-2.5 rounded-xl text-xs font-semibold uppercase tracking-wider text-center bg-stone-100 border border-stone-200 text-stone-700 hover:text-[#B89324] flex items-center justify-center gap-1.5 mt-2"
                >
                  <Shield className="w-3.5 h-3.5 text-gold-600" />
                  <span>Admin Login</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
};
