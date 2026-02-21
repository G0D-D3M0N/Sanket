import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Zap, EyeOff, Volume2, AlertTriangle, X, Shield, Phone, Camera, Navigation } from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageSystem';
import { triggerPhoneFlash, playEmergencySiren, triggerVibration, startEvidenceCollection, getCurrentLocation } from '../../utils';

// --- SOS Button ---
export const SOSButton = ({ onActivate }) => {
  const { t } = useLanguage();
  return (
    <button
      onClick={onActivate}
      className="fixed bottom-6 right-6 z-[9999] w-20 h-20 md:w-28 md:h-28 rounded-full bg-red-600 text-white font-bold text-xl md:text-3xl shadow-[0_0_30px_rgba(239,68,68,0.6)] hover:scale-105 active:scale-95 transition-all animate-pulse-fast flex items-center justify-center border-4 border-red-400"
    >
      {t('sos.button')}
    </button>
  );
};

// --- SOS Panel ---
export const SOSPanel = ({ isOpen, onClose }) => {
  const navigate = useNavigate();
  const { t } = useLanguage();

  if (!isOpen) return null;

  const handleActivate = (path) => {
    onClose();
    navigate(path);
  };

  return (
    <div className="fixed inset-0 z-[10000] flex flex-col justify-end pointer-events-none">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm pointer-events-auto" onClick={onClose} />
      <div className="relative z-10 bg-white rounded-t-3xl p-6 shadow-2xl animate-slide-up pointer-events-auto max-h-[80vh] overflow-y-auto">
        <div className="w-12 h-1.5 bg-gray-300 rounded-full mx-auto mb-6" />
        
        <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">{t('sos.emergency')}</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {/* Killer Switch */}
          <button 
            onClick={() => handleActivate('/killer')}
            className="p-6 rounded-xl bg-gradient-to-br from-red-600 to-red-800 text-white shadow-lg shadow-red-200 transform hover:scale-[1.02] transition-all text-left"
          >
            <div className="bg-white/20 w-12 h-12 rounded-full flex items-center justify-center mb-4">
              <Zap className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold mb-1">{t('sos.killer')}</h3>
            <p className="text-red-100 text-sm opacity-90">All features activated: siren, flash, alerts, evidence</p>
          </button>

          {/* Silent SOS */}
          <button 
            onClick={() => handleActivate('/silent')}
            className="p-6 rounded-xl bg-gradient-to-br from-blue-900 to-blue-700 text-white shadow-lg shadow-blue-200 transform hover:scale-[1.02] transition-all text-left"
          >
            <div className="bg-white/20 w-12 h-12 rounded-full flex items-center justify-center mb-4">
              <EyeOff className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold mb-1">{t('sos.silent')}</h3>
            <p className="text-blue-100 text-sm opacity-90">Stealth mode - no sound or visual alerts, silent tracking</p>
          </button>

          {/* Noisy SOS */}
          <button 
            onClick={() => handleActivate('/noisy')}
            className="p-6 rounded-xl bg-gradient-to-br from-orange-600 to-orange-800 text-white shadow-lg shadow-orange-200 transform hover:scale-[1.02] transition-all text-left"
          >
            <div className="bg-white/20 w-12 h-12 rounded-full flex items-center justify-center mb-4">
              <Volume2 className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold mb-1">{t('sos.noisy')}</h3>
            <p className="text-orange-100 text-sm opacity-90">Attract public attention with loud siren and flash</p>
          </button>

          {/* Uneasy Mode */}
          <button 
            onClick={() => handleActivate('/uneasy')}
            className="p-6 rounded-xl bg-gradient-to-br from-yellow-500 to-yellow-700 text-white shadow-lg shadow-yellow-200 transform hover:scale-[1.02] transition-all text-left"
          >
            <div className="bg-white/20 w-12 h-12 rounded-full flex items-center justify-center mb-4">
              <AlertTriangle className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold mb-1">{t('sos.uneasy')}</h3>
            <p className="text-yellow-100 text-sm opacity-90">Precautionary monitoring - share location, check-ins</p>
          </button>
        </div>

        <button 
          onClick={onClose}
          className="w-full py-4 rounded-xl bg-gray-100 text-gray-600 font-semibold hover:bg-gray-200 transition-colors"
        >
          Cancel
        </button>
      </div>
    </div>
  );
};

// --- Killer Switch ---
export const KillerSwitch = () => {
  const navigate = useNavigate();
  const [countdown, setCountdown] = useState(3);
  const [active, setActive] = useState(false);
  const [evidence, setEvidence] = useState({ photos: 0, audio: 0, screenshots: 0 });
  
  useEffect(() => {
    let timer;
    if (countdown > 0) {
      timer = setTimeout(() => setCountdown(c => c - 1), 1000);
    } else {
      setActive(true);
      triggerPhoneFlash();
      triggerVibration();
      playEmergencySiren();
      const collector = startEvidenceCollection();
      
      const evidenceInterval = setInterval(() => {
        setEvidence(collector.getCount());
      }, 1000);

      return () => {
        clearInterval(evidenceInterval);
        collector.stop();
      };
    }
    return () => clearTimeout(timer);
  }, [countdown]);

  if (!active) {
    return (
      <div className="fixed inset-0 z-[10000] bg-red-600 flex flex-col items-center justify-center text-white p-6">
        <h1 className="text-4xl font-bold mb-8">ACTIVATING IN</h1>
        <div className="text-[12rem] font-black leading-none mb-8">{countdown}</div>
        <button 
          onClick={() => navigate('/')}
          className="px-12 py-4 bg-white text-red-600 rounded-full font-bold text-xl shadow-xl hover:scale-105 transition-transform"
        >
          CANCEL
        </button>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-[10000] bg-red-600 animate-flash flex flex-col items-center justify-center text-white p-6 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-red-500 to-red-900 animate-pulse"></div>
      
      <div className="relative z-10 w-full max-w-md text-center">
        <div className="w-32 h-32 bg-white rounded-full mx-auto mb-6 flex items-center justify-center animate-bounce">
          <Shield className="w-16 h-16 text-red-600" />
        </div>
        
        <h1 className="text-4xl font-black mb-2">HELP IS ON THE WAY</h1>
        <p className="text-xl mb-8 opacity-90">Siren • Flash • Location • Recording</p>

        <div className="bg-black/20 rounded-xl p-6 mb-8 backdrop-blur-sm">
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <Camera className="w-8 h-8 mx-auto mb-2" />
              <div className="text-2xl font-bold">{evidence.photos}</div>
              <div className="text-xs uppercase">Photos</div>
            </div>
            <div>
              <Volume2 className="w-8 h-8 mx-auto mb-2" />
              <div className="text-2xl font-bold">{evidence.audio ? "ON" : "OFF"}</div>
              <div className="text-xs uppercase">Audio</div>
            </div>
            <div>
              <Zap className="w-8 h-8 mx-auto mb-2" />
              <div className="text-2xl font-bold">MAX</div>
              <div className="text-xs uppercase">Alert</div>
            </div>
          </div>
        </div>

        <button 
          onClick={() => {
            const pin = prompt("Enter 4-digit PIN to stop:");
            if (pin === "1234") navigate('/');
          }}
          className="w-full py-5 bg-white text-red-600 rounded-xl font-bold text-xl shadow-xl hover:bg-gray-50 transition-colors"
        >
          I'M SAFE NOW (ENTER PIN)
        </button>
      </div>
    </div>
  );
};

// --- Silent SOS ---
export const SilentSOS = () => {
  const navigate = useNavigate();
  
  useEffect(() => {
    console.log("Silent tracking activated");
    const interval = setInterval(() => {
      console.log("Silent location update sent");
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative min-h-screen bg-gray-50">
      {/* Fake Home Screen Look */}
      <div className="p-4 bg-white shadow-sm flex justify-between items-center">
        <h1 className="text-xl font-bold text-pink-600">SafeHer</h1>
        <div className="w-8 h-8 bg-gray-200 rounded-full"></div>
      </div>
      
      <div className="p-6">
        <div className="h-40 bg-pink-100 rounded-xl mb-6 flex items-center justify-center">
          <p className="text-pink-800 font-medium">Welcome back!</p>
        </div>
        <div className="space-y-4">
          {[1,2,3].map(i => (
            <div key={i} className="h-24 bg-white rounded-xl shadow-sm"></div>
          ))}
        </div>
      </div>

      {/* Hidden Indicator */}
      <div className="fixed top-2 right-2 w-1.5 h-1.5 bg-blue-500 rounded-full opacity-50"></div>

      {/* Actual Controls (Hidden/Subtle) */}
      <button 
        onClick={() => {
          const pin = prompt("Enter PIN to disable Silent Mode:");
          if (pin === "1234") navigate('/');
        }}
        className="fixed bottom-0 left-0 w-full h-12 opacity-0"
      >
        Exit
      </button>
    </div>
  );
};

// --- Noisy SOS ---
export const NoisySOS = () => {
  const navigate = useNavigate();
  const [elapsed, setElapsed] = useState(0);

  useEffect(() => {
    playEmergencySiren();
    triggerPhoneFlash();
    triggerVibration();
    const timer = setInterval(() => setElapsed(e => e + 1), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="fixed inset-0 z-[10000] bg-white flex flex-col">
      <div className="flex-1 bg-red-600 animate-flash flex items-center justify-center">
        <div className="text-center text-white px-4">
          <AlertTriangle className="w-32 h-32 mx-auto mb-6 text-yellow-300" />
          <h1 className="text-6xl font-black uppercase mb-4 tracking-tighter">HELP!</h1>
          <p className="text-2xl font-bold">EMERGENCY ALERT</p>
        </div>
      </div>
      
      <div className="h-1/3 bg-white p-8 flex flex-col items-center justify-center">
        <div className="text-4xl font-mono font-bold text-red-600 mb-6">
          00:{elapsed.toString().padStart(2, '0')}
        </div>
        <div className="flex gap-4 w-full">
          <button 
            onClick={() => navigate('/killer')}
            className="flex-1 py-4 bg-red-100 text-red-700 rounded-xl font-bold text-lg"
          >
            ESCALATE
          </button>
          <button 
            onClick={() => navigate('/')}
            className="flex-1 py-4 bg-gray-900 text-white rounded-xl font-bold text-lg"
          >
            I'M SAFE
          </button>
        </div>
      </div>
    </div>
  );
};

// --- Uneasy Mode ---
export const UneasyMode = () => {
  const navigate = useNavigate();
  const [active, setActive] = useState(false);
  
  return (
    <div className="min-h-screen bg-gray-50 p-6 flex flex-col">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-bold text-gray-800">Uneasy Mode</h1>
        <button onClick={() => navigate('/')}><X /></button>
      </div>

      <div className="bg-white rounded-2xl p-8 shadow-sm mb-6 text-center">
        <div className={`w-24 h-24 rounded-full mx-auto mb-6 flex items-center justify-center transition-colors ${active ? 'bg-yellow-100 text-yellow-600' : 'bg-gray-100 text-gray-400'}`}>
          <Navigation className="w-10 h-10" />
        </div>
        <h2 className="text-xl font-bold mb-2">{active ? "Monitoring Active" : "Monitoring Inactive"}</h2>
        <p className="text-gray-500 mb-8">We'll track your location and prompt for check-ins every 2 minutes.</p>
        
        <button
          onClick={() => setActive(!active)}
          className={`w-full py-4 rounded-xl font-bold text-lg transition-all ${
            active 
            ? 'bg-yellow-500 text-white shadow-lg shadow-yellow-200' 
            : 'bg-gray-900 text-white shadow-lg'
          }`}
        >
          {active ? "STOP MONITORING" : "START MONITORING"}
        </button>
      </div>

      {active && (
        <div className="space-y-4 animate-fade-in">
          <div className="bg-blue-50 p-4 rounded-xl flex items-center gap-4">
            <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-bold">1</div>
            <div>
              <div className="font-bold text-blue-900">Location Sharing</div>
              <div className="text-xs text-blue-700">Live with 3 contacts</div>
            </div>
          </div>
          <div className="bg-purple-50 p-4 rounded-xl flex items-center gap-4">
            <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center text-purple-600 font-bold">2</div>
            <div>
              <div className="font-bold text-purple-900">Next Check-in</div>
              <div className="text-xs text-purple-700">In 1 minute 45 seconds</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
