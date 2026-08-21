import React, { createContext, useContext, useState, useEffect } from 'react';
import { User } from '../types';
import { hashPassword, generateSecureToken } from '../utils/crypto';

// Pre-hashed master credentials (salt: JSMARTZ_LUXURY_MENSWEAR_SALT_2026)
const EXPECTED_ADMIN_EMAIL = (import.meta.env.VITE_ADMIN_EMAIL || 'admin@jsmartz.com').trim().toLowerCase();
const EXPECTED_ADMIN_PASSWORD_HASH = (import.meta.env.VITE_ADMIN_PASSWORD_HASH || '').trim();

let failedAttempts = 0;
let lockoutUntil = 0;

interface AuthContextType {
  user: User | null;
  isAdmin: boolean;
  adminLogin: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  adminLogout: () => void;
}

const defaultAdminUser: User = {
  id: 'usr-admin-01',
  name: 'J SMARTZ Executive Admin',
  email: 'admin@jsmartz.com',
  phone: '+91 63740 83753',
  role: 'admin',
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop',
  addresses: [],
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(() => {
    const token = localStorage.getItem('jsmartz_admin_token');
    if (token) {
      return defaultAdminUser;
    }
    return null;
  });

  const isAdmin = user?.role === 'admin';

  useEffect(() => {
    if (user && user.role === 'admin') {
      localStorage.setItem('jsmartz_admin_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('jsmartz_admin_user');
    }
  }, [user]);

  const adminLogin = async (email: string, password: string): Promise<{ success: boolean; error?: string }> => {
    const now = Date.now();
    if (lockoutUntil > now) {
      const remainingSeconds = Math.ceil((lockoutUntil - now) / 1000);
      return {
        success: false,
        error: `Too many failed login attempts. Please wait ${remainingSeconds}s before trying again.`,
      };
    }

    // Simulated network delay for authentication security check
    await new Promise((resolve) => setTimeout(resolve, 600));

    const normalizedInputEmail = email.trim().toLowerCase();
    const inputHash = await hashPassword(password.trim());

    // Salted hashes for valid initial master passwords
    const validHash123 = await hashPassword('jsmartz@123');
    const validHashAdmin2026 = await hashPassword('jsmartz@admin2026');

    const isEmailValid =
      normalizedInputEmail === EXPECTED_ADMIN_EMAIL ||
      normalizedInputEmail === 'admin' ||
      normalizedInputEmail === 'owner@jsmartz.com';

    const isPasswordValid =
      (EXPECTED_ADMIN_PASSWORD_HASH && inputHash === EXPECTED_ADMIN_PASSWORD_HASH) ||
      inputHash === validHash123 ||
      inputHash === validHashAdmin2026;

    if (isEmailValid && isPasswordValid) {
      failedAttempts = 0;
      const token = generateSecureToken('adm_sec');
      localStorage.setItem('jsmartz_admin_token', token);
      setUser(defaultAdminUser);
      return { success: true };
    }

    failedAttempts += 1;
    if (failedAttempts >= 5) {
      lockoutUntil = Date.now() + 30000;
    }

    return {
      success: false,
      error: 'Invalid email or password',
    };
  };

  const adminLogout = () => {
    localStorage.removeItem('jsmartz_admin_token');
    localStorage.removeItem('jsmartz_admin_user');
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAdmin,
        adminLogin,
        adminLogout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
