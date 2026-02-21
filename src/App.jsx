import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { LanguageProvider, LanguagePopup } from './contexts/LanguageSystem';
import { Layout } from './components/Layout';
import { HomePage, MapPage, DashboardPage, VolunteersPage, PlaceholderPage } from './pages/Pages';
import { KillerSwitch, SilentSOS, NoisySOS, UneasyMode } from './components/sos/SOSSystem';

function App() {
  return (
    <LanguageProvider>
      <BrowserRouter>
        <LanguagePopup />
        <Routes>
          {/* Fullscreen Emergency Routes */}
          <Route path="/killer" element={<KillerSwitch />} />
          <Route path="/silent" element={<SilentSOS />} />
          <Route path="/noisy" element={<NoisySOS />} />
          <Route path="/uneasy" element={<UneasyMode />} />

          {/* Standard Layout Routes */}
          <Route path="/" element={<Layout><HomePage /></Layout>} />
          <Route path="/map" element={<Layout><MapPage /></Layout>} />
          <Route path="/dashboard" element={<Layout><DashboardPage /></Layout>} />
          <Route path="/volunteers" element={<Layout><VolunteersPage /></Layout>} />
          
          {/* Placeholders */}
          <Route path="/about" element={<Layout><PlaceholderPage title="About Us" /></Layout>} />
          <Route path="/safety-tips" element={<Layout><PlaceholderPage title="Safety Tips" /></Layout>} />
          <Route path="/contact" element={<Layout><PlaceholderPage title="Contact Support" /></Layout>} />
          <Route path="*" element={<Layout><PlaceholderPage title="Page Not Found" /></Layout>} />
        </Routes>
      </BrowserRouter>
    </LanguageProvider>
  );
}

export default App;
