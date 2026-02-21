import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Shield, Home, Map as MapIcon, Users, Settings, Phone } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageSystem';
import { SOSButton, SOSPanel } from './sos/SOSSystem';

// --- Loading Spinner ---
export const LoadingSpinner = ({ size = 'md', color = 'pink' }) => {
  const sizeClass = {
    sm: 'w-5 h-5',
    md: 'w-8 h-8',
    lg: 'w-16 h-16'
  }[size];
  
  const colorClass = {
    pink: 'text-pink-600',
    blue: 'text-blue-600',
    white: 'text-white'
  }[color];

  return (
    <div className={`animate-spin ${sizeClass} ${colorClass}`}>
      <svg className="w-full h-full" viewBox="0 0 24 24" fill="none">
        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
      </svg>
    </div>
  );
};

// --- Navbar ---
export const Navbar = () => {
  const { t } = useLanguage();
  const location = useLocation();

  const isActive = (path) => location.pathname === path ? "text-pink-600 bg-pink-50" : "text-gray-600 hover:text-pink-600 hover:bg-gray-50";

  return (
    <nav className="fixed top-0 left-0 right-0 z-[100] bg-white/80 backdrop-blur-md border-b border-gray-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center gap-2">
            <div className="bg-pink-600 p-2 rounded-lg text-white">
              <Shield size={24} />
            </div>
            <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-pink-600 to-purple-600">
              SafeHer
            </span>
          </Link>

          <div className="hidden md:flex items-center space-x-4">
            <Link to="/" className={`px-4 py-2 rounded-lg font-medium transition-colors ${isActive('/')}`}>
              {t('nav.home')}
            </Link>
            <Link to="/map" className={`px-4 py-2 rounded-lg font-medium transition-colors ${isActive('/map')}`}>
              {t('nav.map')}
            </Link>
            <Link to="/dashboard" className={`px-4 py-2 rounded-lg font-medium transition-colors ${isActive('/dashboard')}`}>
              {t('nav.dashboard')}
            </Link>
            <Link to="/volunteers" className={`px-4 py-2 rounded-lg font-medium transition-colors ${isActive('/volunteers')}`}>
              {t('nav.volunteers')}
            </Link>
          </div>

          <div className="flex items-center gap-4">
            <button className="p-2 rounded-full hover:bg-gray-100">
              <Settings size={20} className="text-gray-600" />
            </button>
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-pink-400 to-purple-500 border-2 border-white shadow-sm" />
          </div>
        </div>
      </div>
    </nav>
  );
};

// --- Footer ---
export const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white pt-12 pb-6">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Shield className="text-pink-500" />
              <span className="text-xl font-bold">SafeHer</span>
            </div>
            <p className="text-gray-400 text-sm">
              Empowering women with instant safety solutions and community support.
            </p>
          </div>
          <div>
            <h4 className="font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/safety-tips">Safety Tips</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4">Emergency</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li><a href="tel:100" className="flex items-center gap-2"><Phone size={14} /> Police (100)</a></li>
              <li><a href="tel:1091" className="flex items-center gap-2"><Phone size={14} /> Women Helpline (1091)</a></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-800 pt-6 text-center text-gray-500 text-sm">
          © 2024 SafeHer. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

// --- Main Layout ---
export const Layout = ({ children }) => {
  const [sosOpen, setSosOpen] = React.useState(false);
  const location = useLocation();
  const isEmergencyMode = ['/killer', '/noisy'].includes(location.pathname);

  if (isEmergencyMode) {
    return <>{children}</>;
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col pt-16 font-sans">
      <Navbar />
      <main className="flex-grow">
        {children}
      </main>
      <Footer />
      <SOSButton onActivate={() => setSosOpen(true)} />
      <SOSPanel isOpen={sosOpen} onClose={() => setSosOpen(false)} />
    </div>
  );
};
