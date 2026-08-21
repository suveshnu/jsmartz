import React, { useState } from 'react';
import { Shield, Lock, Mail, Eye, EyeOff, ArrowRight, AlertCircle, ArrowLeft, KeyRound } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { Logo } from '../components/common/Logo';
import { AdminSplash } from '../components/admin/AdminSplash';

interface AdminLoginPageProps {
  onNavigate: (page: string, params?: any) => void;
}

export const AdminLoginPage: React.FC<AdminLoginPageProps> = ({ onNavigate }) => {
  const { adminLogin } = useAuth();
  const { showToast } = useToast();

  const [showSplash, setShowSplash] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setIsLoading(true);

    try {
      const res = await adminLogin(email.trim(), password);
      if (res.success) {
        showToast('Admin Authentication Successful', 'Welcome to the J SMARTZ Executive Portal', 'gold');
        onNavigate('admin/dashboard');
      } else {
        setErrorMessage('Invalid email or password');
      }
    } catch (err: any) {
      setErrorMessage('Invalid email or password');
    } finally {
      setIsLoading(false);
    }
  };

  const handleFillDemoCredentials = () => {
    setEmail('admin@jsmartz.com');
    setPassword('jsmartz@123');
    setErrorMessage(null);
  };

  return (
    <>
      {showSplash && <AdminSplash onComplete={() => setShowSplash(false)} duration={1800} />}

      <div className="min-h-screen bg-midnight-950 flex flex-col justify-center items-center py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        {/* Background Subtle Ambient Glow */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[550px] h-[550px] bg-gold-500/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-10 right-10 w-72 h-72 bg-navy-800/40 rounded-full blur-3xl pointer-events-none" />

      {/* Top Bar: Back to Storefront */}
      <div className="w-full max-w-md flex justify-between items-center mb-6 z-10">
        <button
          onClick={() => onNavigate('home')}
          className="text-xs font-semibold text-ivory-400 hover:text-gold-400 flex items-center gap-1.5 transition-colors uppercase tracking-wider"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Back to Storefront
        </button>

        <span className="text-[10px] font-mono text-gold-400/80 px-2.5 py-1 rounded-full bg-gold-500/10 border border-gold-500/20 uppercase tracking-widest">
          TLS 256-Bit Encrypted
        </span>
      </div>

      {/* Login Card Container */}
      <div className="w-full max-w-md bg-navy-900/90 border border-gold-500/30 rounded-3xl p-8 sm:p-10 shadow-2xl backdrop-blur-xl relative z-10 space-y-6">
        {/* Brand Header */}
        <div className="text-center space-y-3">
          <div className="flex justify-center">
            <Logo size="lg" />
          </div>

          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-gold-500/10 border border-gold-500/30 text-gold-400 text-[11px] font-bold uppercase tracking-widest mt-2">
            <Shield className="w-3.5 h-3.5" />
            <span>ADMIN PORTAL</span>
          </div>

          <h2 className="text-xl sm:text-2xl font-serif text-ivory-50 font-bold tracking-tight">
            Secure Store Management
          </h2>
          <p className="text-xs text-ivory-400 max-w-xs mx-auto">
            Authorized administrator authentication. Manage catalog, orders, and inventory.
          </p>
        </div>

        {/* Error Alert Box */}
        {errorMessage && (
          <div className="p-3.5 rounded-xl bg-rose-950/60 border border-rose-500/40 text-rose-200 text-xs flex items-start gap-2.5 animate-in fade-in duration-200">
            <AlertCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
            <span>{errorMessage}</span>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          <div>
            <label className="block text-ivory-300 font-semibold uppercase tracking-wider mb-1.5">
              Admin Email
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-gold-400/60 absolute left-3.5 top-3" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@jsmartz.com"
                className="w-full bg-navy-950 border border-white/15 rounded-xl pl-10 pr-4 py-2.5 text-ivory-100 text-xs focus:outline-none focus:border-gold-400 transition-colors placeholder:text-ivory-600"
              />
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="block text-ivory-300 font-semibold uppercase tracking-wider">
                Password
              </label>
            </div>
            <div className="relative">
              <Lock className="w-4 h-4 text-gold-400/60 absolute left-3.5 top-3" />
              <input
                type={showPassword ? 'text' : 'password'}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                className="w-full bg-navy-950 border border-white/15 rounded-xl pl-10 pr-10 py-2.5 text-ivory-100 text-xs focus:outline-none focus:border-gold-400 transition-colors placeholder:text-ivory-600"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3.5 top-3 text-ivory-400 hover:text-gold-400 transition-colors"
                title={showPassword ? "Hide Password" : "Show Password"}
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <div className="pt-2">
            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3.5 bg-gold-gradient text-navy-950 font-extrabold text-xs uppercase tracking-[0.2em] rounded-xl shadow-gold-sm hover:opacity-95 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {isLoading ? (
                <div className="w-4 h-4 border-2 border-navy-950 border-t-transparent rounded-full animate-spin" />
              ) : (
                <>
                  <span>LOGIN TO ADMIN</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </div>
        </form>

        {/* Demo Credentials Helper Pill */}
        <div className="p-3.5 rounded-2xl bg-navy-950/80 border border-gold-500/20 space-y-2">
          <div className="flex items-center justify-between text-[11px]">
            <span className="text-gold-400 font-semibold flex items-center gap-1">
              <KeyRound className="w-3.5 h-3.5" /> Quick Demo Credentials:
            </span>
            <button
              type="button"
              onClick={handleFillDemoCredentials}
              className="text-[10px] text-gold-300 hover:underline uppercase font-bold tracking-wider"
            >
              Auto-Fill
            </button>
          </div>
          <div className="text-[11px] font-mono text-ivory-300 space-y-0.5">
            <p>Email: <span className="text-ivory-100">admin@jsmartz.com</span></p>
            <p>Password: <span className="text-ivory-100">jsmartz@123</span></p>
          </div>
        </div>

        {/* Security Footer Notice */}
        <div className="text-center pt-2 border-t border-white/5">
          <p className="text-[11px] text-ivory-500 font-sans">
            J SMARTZ Menswear • Flagship Showroom Management System
          </p>
        </div>
      </div>
    </div>
    </>
  );
};
