import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';

export const WelcomePage: React.FC = () => {
  const navigate = useNavigate();
  const { language, setLanguage, showToast } = useApp();

  const handleStart = () => {
    navigate('/auth');
  };

  return (
    <div className="bg-surface min-h-screen flex flex-col items-center justify-center font-sans text-on-surface p-container-margin relative">
      {/* Header with Auth Buttons */}
      <div className="w-full max-w-6xl mx-auto flex justify-between items-center px-4 py-4 absolute top-0 left-0 right-0">
        <div className="flex items-center gap-2 text-primary font-bold text-xl">
          <span className="material-symbols-outlined text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>
            agriculture
          </span>
          <span>AgriDetect</span>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate('/auth')}
            className="px-5 py-2 rounded-full bg-transparent border-2 border-primary text-primary font-semibold hover:bg-primary/10 transition-colors"
          >
            Sign In
          </button>
          <button
            onClick={() => navigate('/auth')}
            className="px-5 py-2 rounded-full bg-primary text-on-primary font-semibold hover:bg-primary/90 transition-colors shadow-md"
          >
            Sign Up
          </button>
        </div>
      </div>

      <div className="w-full max-w-md mx-auto flex-1 flex flex-col justify-between pt-20">
        {/* Header / Illustration Area */}
        <div className="flex-1 flex flex-col items-center justify-center text-center space-y-6">
          {/* Hero Illustration - Farmer Image */}
          <div className="w-full h-64 rounded-xl overflow-hidden shadow-lg mb-4 border-2 border-primary/20">
            <img
              src="/hero-farmer.jpg"
              alt="Indian farmer using smartphone in field with digital agriculture technology"
              className="w-full h-full object-cover"
              onError={(e) => {
                // Fallback if image doesn't load
                e.currentTarget.style.display = 'none';
                const fallback = e.currentTarget.nextElementSibling;
                if (fallback) (fallback as HTMLElement).style.display = 'flex';
              }}
            />
            <div className="w-full h-full bg-primary/5 items-center justify-center hidden">
              <div className="text-center">
                <span className="material-symbols-outlined text-primary" style={{ fontSize: '120px', fontVariationSettings: "'FILL' 1" }}>
                  agriculture
                </span>
                <p className="text-on-surface-variant mt-4">AI-Powered Crop Disease Detection</p>
              </div>
            </div>
          </div>

          {/* Typography */}
          <div className="space-y-2">
            <h1 className="font-display text-display text-primary font-bold text-5xl">AgriDetect</h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant text-xl">
              {language === 'hi' ? 'जल्दी पहचानें। अपनी फसल बचाएं।' : 'Detect Early. Protect Your Crop.'}
            </p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="w-full space-y-4 mb-8">
          {/* Primary Action */}
          <button
            onClick={handleStart}
            className="w-full flex items-center justify-center gap-3 bg-primary text-on-primary rounded-xl h-14 font-headline-md text-headline-md shadow-lg transition-transform active:scale-95 hover:bg-primary/90"
          >
            <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>photo_camera</span>
            {language === 'hi' ? 'मेरी फसल जांचें' : 'Check My Crop'}
          </button>

          {/* Secondary Action */}
          <button
            onClick={() => {
              showToast('Voice Reporting feature - Coming Soon!');
            }}
            className="w-full flex items-center justify-center gap-3 border-2 border-secondary text-secondary rounded-xl h-14 font-headline-md text-headline-md bg-transparent transition-transform active:scale-95 hover:bg-secondary-container/20"
          >
            <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>mic</span>
            {language === 'hi' ? 'आवाज़ से रिपोर्ट करें' : 'Report by Voice'}
          </button>
        </div>

        {/* Footer Links */}
        <div className="w-full flex justify-between items-center py-4 border-t border-outline-variant">
          <button
            onClick={() => setLanguage(language === 'en' ? 'hi' : 'en')}
            className="flex items-center gap-2 text-on-surface-variant font-body-md text-body-md hover:text-primary transition-colors"
          >
            <span className="material-symbols-outlined">language</span>
            {language === 'en' ? 'हिंदी में बदलें' : 'Switch to English'}
          </button>

          <button
            onClick={() => showToast('AgriDetect Helpline: Call 1800-180-1551 (Toll Free)')}
            className="flex items-center gap-2 text-on-surface-variant font-body-md text-body-md hover:text-primary transition-colors"
          >
            <span className="material-symbols-outlined">help</span>
            Need Help?
          </button>
        </div>
      </div>
    </div>
  );
};
