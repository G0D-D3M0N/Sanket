import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Shield, Bell, Map as MapIcon, Users, Phone, ArrowRight, Star } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageSystem';
import { SafetyMap } from '../components/map/MapSystem';
import { mockVolunteers } from '../data/mockData';

// --- Home Page ---
export const HomePage = () => {
  const { t } = useLanguage();
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-pink-50 to-purple-50 py-12 md:py-20 px-4 text-center relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden opacity-10 pointer-events-none">
           <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-pink-300 rounded-full blur-[100px]" />
           <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-purple-300 rounded-full blur-[100px]" />
        </div>
        
        <div className="max-w-4xl mx-auto relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-pink-200 text-pink-600 text-xs font-bold uppercase tracking-wider mb-6 shadow-sm">
            <span className="w-2 h-2 rounded-full bg-pink-500 animate-pulse"></span>
            #1 Safety App in India
          </div>
          
          <h1 className="text-4xl md:text-6xl font-black text-gray-900 mb-6 leading-tight">
            {t('hero.headline')}
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            {t('hero.tagline')} with our advanced community-powered protection network.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/map" className="px-8 py-4 bg-gray-900 text-white rounded-xl font-bold text-lg hover:bg-gray-800 transition-all shadow-lg hover:shadow-xl flex items-center justify-center gap-2">
              <MapIcon size={20} /> View Safety Map
            </Link>
            <Link to="/dashboard" className="px-8 py-4 bg-white text-gray-900 border-2 border-gray-200 rounded-xl font-bold text-lg hover:border-gray-300 transition-all flex items-center justify-center gap-2">
              <Users size={20} /> Join Community
            </Link>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="p-8 rounded-2xl bg-red-50 border border-red-100 hover:shadow-lg transition-shadow">
            <div className="w-14 h-14 bg-red-100 rounded-xl flex items-center justify-center text-red-600 mb-6">
              <Bell size={28} />
            </div>
            <h3 className="text-2xl font-bold mb-3 text-gray-900">SOS Panic Button</h3>
            <p className="text-gray-600">Instantly alert contacts, nearby volunteers, and police with one tap. 3-second response time.</p>
          </div>
          <div className="p-8 rounded-2xl bg-blue-50 border border-blue-100 hover:shadow-lg transition-shadow">
            <div className="w-14 h-14 bg-blue-100 rounded-xl flex items-center justify-center text-blue-600 mb-6">
              <MapIcon size={28} />
            </div>
            <h3 className="text-2xl font-bold mb-3 text-gray-900">Safe Route Maps</h3>
            <p className="text-gray-600">AI-powered heatmaps showing the safest paths based on time, lighting, and community reviews.</p>
          </div>
          <div className="p-8 rounded-2xl bg-purple-50 border border-purple-100 hover:shadow-lg transition-shadow">
            <div className="w-14 h-14 bg-purple-100 rounded-xl flex items-center justify-center text-purple-600 mb-6">
              <Users size={28} />
            </div>
            <h3 className="text-2xl font-bold mb-3 text-gray-900">Verified Volunteers</h3>
            <p className="text-gray-600">Connect with background-checked volunteers nearby who can assist you in emergencies.</p>
          </div>
        </div>
      </section>
    </div>
  );
};

// --- Map Page ---
export const MapPage = () => {
  const { t } = useLanguage();
  const [showVolunteers, setShowVolunteers] = useState(true);
  const [showRoutes, setShowRoutes] = useState(true);

  return (
    <div className="p-4 md:p-8 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">{t('nav.map')}</h1>
          <p className="text-gray-500">Real-time safety heatmap and volunteer tracking</p>
        </div>
        
        <div className="flex gap-2">
          <button 
            onClick={() => setShowVolunteers(!showVolunteers)}
            className={`px-4 py-2 rounded-lg text-sm font-bold border transition-colors ${showVolunteers ? 'bg-blue-50 border-blue-200 text-blue-700' : 'bg-white border-gray-200 text-gray-500'}`}
          >
            {showVolunteers ? 'Hide Volunteers' : 'Show Volunteers'}
          </button>
          <button 
            onClick={() => setShowRoutes(!showRoutes)}
            className={`px-4 py-2 rounded-lg text-sm font-bold border transition-colors ${showRoutes ? 'bg-green-50 border-green-200 text-green-700' : 'bg-white border-gray-200 text-gray-500'}`}
          >
            {showRoutes ? 'Hide Routes' : 'Show Routes'}
          </button>
        </div>
      </div>

      <SafetyMap showVolunteers={showVolunteers} showRoutes={showRoutes} />
      
      <div className="mt-8 bg-yellow-50 border border-yellow-100 rounded-xl p-6">
        <h3 className="font-bold text-yellow-800 text-lg mb-2">Safe Route Tips</h3>
        <ul className="list-disc list-inside text-yellow-700 space-y-1">
          <li>Green routes are verified safe by community and police patrols.</li>
          <li>Avoid Red zones after 10 PM unless accompanied.</li>
          <li>Share your live location when traveling through Yellow zones.</li>
        </ul>
      </div>
    </div>
  );
};

// --- Dashboard ---
export const DashboardPage = () => {
  return (
    <div className="p-4 md:p-8 max-w-7xl mx-auto">
      <h1 className="text-3xl font-bold mb-8">Your Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
            <Shield className="text-green-500" /> Safety Score
          </h2>
          <div className="text-5xl font-black text-gray-900 mb-2">94<span className="text-xl text-gray-400 font-medium">/100</span></div>
          <p className="text-gray-500 mb-4">Great job! You've completed your profile and added emergency contacts.</p>
          <div className="w-full bg-gray-100 h-3 rounded-full overflow-hidden">
            <div className="bg-green-500 h-full w-[94%]"></div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
            <Users className="text-blue-500" /> Emergency Contacts
          </h2>
          <div className="space-y-3 mb-6">
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-pink-100 rounded-full flex items-center justify-center text-pink-600 font-bold">M</div>
                <div>
                  <div className="font-bold">Mom</div>
                  <div className="text-xs text-gray-500">+91 98765 43210</div>
                </div>
              </div>
              <span className="text-green-600 text-xs font-bold bg-green-50 px-2 py-1 rounded">Active</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center text-purple-600 font-bold">R</div>
                <div>
                  <div className="font-bold">Rahul (Brother)</div>
                  <div className="text-xs text-gray-500">+91 98765 43211</div>
                </div>
              </div>
              <span className="text-green-600 text-xs font-bold bg-green-50 px-2 py-1 rounded">Active</span>
            </div>
          </div>
          <button className="w-full py-3 bg-gray-900 text-white rounded-xl font-bold text-sm">Add New Contact</button>
        </div>
      </div>
    </div>
  );
};

// --- Volunteers Page ---
export const VolunteersPage = () => {
  return (
    <div className="p-4 md:p-8 max-w-7xl mx-auto">
      <h1 className="text-3xl font-bold mb-2">Community Volunteers</h1>
      <p className="text-gray-500 mb-8">Nearby verified helpers ready to assist you.</p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {mockVolunteers.map(vol => (
          <div key={vol.id} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start mb-4">
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center text-2xl">
                  {vol.level === 'Platinum' ? '🛡️' : vol.level === 'Gold' ? '⭐' : '👮'}
                </div>
                <div>
                  <h3 className="font-bold text-lg">{vol.name}</h3>
                  <div className="flex items-center gap-1 text-sm text-gray-500">
                    <Star size={12} className="text-yellow-400 fill-current" />
                    <span>{vol.rating}</span>
                    <span>•</span>
                    <span>{vol.distance}</span>
                  </div>
                </div>
              </div>
              {vol.verified && (
                <span className="bg-blue-50 text-blue-600 text-[10px] font-bold px-2 py-1 rounded-full border border-blue-100">
                  VERIFIED
                </span>
              )}
            </div>
            
            <div className="flex flex-wrap gap-2 mb-6">
              {vol.services.map(s => (
                <span key={s} className="text-xs font-medium bg-gray-50 text-gray-600 px-2 py-1 rounded">
                  {s}
                </span>
              ))}
            </div>

            <button className="w-full py-2.5 bg-pink-50 text-pink-600 font-bold rounded-xl hover:bg-pink-100 transition-colors border border-pink-100">
              View Profile
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

// --- Placeholder Page ---
export const PlaceholderPage = ({ title }) => (
  <div className="min-h-[60vh] flex flex-col items-center justify-center p-8 text-center">
    <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center text-gray-300 mb-6">
      <Shield size={40} />
    </div>
    <h1 className="text-3xl font-bold text-gray-900 mb-2">{title || "Coming Soon"}</h1>
    <p className="text-gray-500 max-w-md">
      This feature is currently under development for the hackathon. Stay tuned!
    </p>
    <Link to="/" className="mt-8 px-6 py-3 bg-gray-900 text-white rounded-xl font-bold">
      Back to Home
    </Link>
  </div>
);
