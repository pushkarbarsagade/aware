import React, { useState } from 'react';
import { Sparkles, Menu, X, ShieldCheck, ArrowRight, Compass, QrCode, Globe } from 'lucide-react';
import { JourneyStep, TopicId } from '../../types';
import { useLanguage } from '../../context/LanguageContext';

interface NavbarProps {
  currentStep: JourneyStep;
  onNavigate: (step: JourneyStep, topic?: TopicId) => void;
  activeTopic: TopicId | null;
  onOpenAdmin: () => void;
  onOpenQrModal?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentStep,
  onNavigate,
  activeTopic,
  onOpenAdmin,
  onOpenQrModal,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { language, setLanguage, t } = useLanguage();

  const handleNavClick = (sectionId: string) => {
    setMobileMenuOpen(false);
    if (currentStep !== 'landing') {
      onNavigate('landing');
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        el?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      const el = document.getElementById(sectionId);
      el?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white/90 backdrop-blur-md border-b border-slate-200/80 transition-all duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo */}
          <button
            onClick={() => onNavigate('landing')}
            className="flex items-center gap-3 group text-left focus:outline-none"
          >
            <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-gradient-to-br from-emerald-500 via-teal-600 to-sky-600 flex items-center justify-center text-white shadow-md shadow-emerald-500/20 group-hover:scale-105 transition-transform duration-200">
              <Sparkles className="w-5 h-5 sm:w-6 sm:h-6" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-xl sm:text-2xl font-extrabold tracking-tight text-slate-900 group-hover:text-emerald-700 transition-colors">
                  AWARE
                </span>
                <span className="text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200">
                  INITIATIVE
                </span>
              </div>
              <p className="text-[11px] font-medium text-slate-500 hidden sm:block">
                Learn. Question. Understand.
              </p>
            </div>
          </button>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-8">
            <button
              onClick={() => handleNavClick('hero')}
              className="text-sm font-semibold text-slate-600 hover:text-emerald-600 transition-colors"
            >
              {t('home')}
            </button>
            <button
              onClick={() => handleNavClick('topics')}
              className="text-sm font-semibold text-slate-600 hover:text-emerald-600 transition-colors"
            >
              {t('exploreTopics')}
            </button>
            <button
              onClick={() => handleNavClick('how-it-works')}
              className="text-sm font-semibold text-slate-600 hover:text-emerald-600 transition-colors"
            >
              {t('howItWorks')}
            </button>
            <button
              onClick={() => handleNavClick('about-aware')}
              className="text-sm font-semibold text-slate-600 hover:text-emerald-600 transition-colors"
            >
              {t('aboutAware')}
            </button>
          </nav>

          {/* Right Action Buttons */}
          <div className="hidden sm:flex items-center gap-3">
            {/* Official SFS College CEP Report Button */}
            <a
              href="/Pushkar_Barsagade_CEP_Survey_Report.pdf"
              target="_blank"
              download="Pushkar_Barsagade_CEP_Survey_Report.pdf"
              rel="noopener noreferrer"
              title="Download Official SFS College Community Engagement Program (CEP) PDF Report"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-blue-50 hover:bg-blue-100 text-blue-900 border border-blue-200 text-xs font-bold transition-all hover:scale-105 shadow-xs"
            >
              <span>📄 Download PDF Report</span>
            </a>

            {/* Live Survey Report Button */}
            <button
              onClick={onOpenAdmin}
              title="View Live Academic Survey Report & Analytics"
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 text-xs font-bold transition-all hover:scale-105 shadow-xs"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>{language === 'hi' ? '128+ सर्वे पूर्ण' : '128+ Surveyed'}</span>
            </button>

            {/* Language Switcher */}
            <button
              onClick={() => setLanguage(language === 'en' ? 'hi' : 'en')}
              title="Switch Language / भाषा बदलें"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-700 hover:bg-slate-100 transition-colors"
            >
              <Globe className="w-3.5 h-3.5 text-emerald-600" />
              <span>{language === 'en' ? 'English' : 'हिन्दी'}</span>
            </button>

            {onOpenQrModal && (
              <button
                onClick={onOpenQrModal}
                title="Get QR Code to Scan on Mobile"
                className="p-2 text-slate-500 hover:text-emerald-600 rounded-lg hover:bg-slate-100 transition-colors"
                aria-label="Show QR Code"
              >
                <QrCode className="w-5 h-5" />
              </button>
            )}

            <button
              onClick={onOpenAdmin}
              title="Faculty & Admin Dashboard"
              className="p-2 text-slate-400 hover:text-slate-700 rounded-lg hover:bg-slate-100 transition-colors"
              aria-label="Admin Dashboard"
            >
              <ShieldCheck className="w-5 h-5" />
            </button>

            <button
              onClick={() => {
                if (currentStep === 'landing') {
                  handleNavClick('topics');
                } else {
                  onNavigate('landing');
                  setTimeout(() => handleNavClick('topics'), 100);
                }
              }}
              className="inline-flex items-center gap-2 px-4 py-2 sm:px-5 sm:py-2.5 rounded-xl bg-slate-900 hover:bg-emerald-600 text-white text-sm font-semibold shadow-sm hover:shadow-md transition-all duration-200"
            >
              <span>{t('startExploring')}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Mobile Hamburger Toggle */}
          <div className="flex sm:hidden items-center gap-2">
            <button
              onClick={() => setLanguage(language === 'en' ? 'hi' : 'en')}
              className="px-2 py-1 rounded text-xs font-bold border border-slate-200 text-slate-700"
            >
              {language === 'en' ? 'हिं' : 'EN'}
            </button>
            {onOpenQrModal && (
              <button
                onClick={onOpenQrModal}
                className="p-2 text-slate-500 rounded-lg hover:bg-slate-100"
                aria-label="Show QR Code"
              >
                <QrCode className="w-5 h-5" />
              </button>
            )}
            <button
              onClick={onOpenAdmin}
              className="p-2 text-slate-500 rounded-lg hover:bg-slate-100"
              aria-label="Admin Dashboard"
            >
              <ShieldCheck className="w-5 h-5" />
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-slate-700 hover:bg-slate-100 focus:outline-none"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="sm:hidden border-b border-slate-200 bg-white px-4 pt-3 pb-6 space-y-3 animate-fadeIn">
          <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider px-2">
            {language === 'hi' ? 'नेविगेशन' : 'Navigation'}
          </p>
          <button
            onClick={() => handleNavClick('hero')}
            className="w-full text-left px-3 py-2 rounded-lg text-slate-700 font-medium hover:bg-slate-100"
          >
            {t('home')}
          </button>
          <button
            onClick={() => handleNavClick('topics')}
            className="w-full text-left px-3 py-2 rounded-lg text-slate-700 font-medium hover:bg-slate-100"
          >
            {t('exploreTopics')}
          </button>
          <button
            onClick={() => handleNavClick('how-it-works')}
            className="w-full text-left px-3 py-2 rounded-lg text-slate-700 font-medium hover:bg-slate-100"
          >
            {t('howItWorks')}
          </button>
          <button
            onClick={() => handleNavClick('about-aware')}
            className="w-full text-left px-3 py-2 rounded-lg text-slate-700 font-medium hover:bg-slate-100"
          >
            {t('aboutAware')}
          </button>

          <div className="pt-2 border-t border-slate-100 flex flex-col gap-2">
            <a
              href="/Pushkar_Barsagade_CEP_Survey_Report.pdf"
              target="_blank"
              download="Pushkar_Barsagade_CEP_Survey_Report.pdf"
              rel="noopener noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-blue-50 text-blue-900 border border-blue-200 font-bold text-xs"
            >
              <span>📄 {language === 'hi' ? 'ऑफिशियल CEP रिपोर्ट डाउनलोड करें (PDF)' : 'Download Official CEP PDF Report'}</span>
            </a>

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenAdmin();
              }}
              className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-emerald-50 text-emerald-800 border border-emerald-200 font-bold text-xs"
            >
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>{language === 'hi' ? 'सर्वे आंकड़े व डैशबोर्ड (128)' : 'View Survey Dashboard (128)'}</span>
            </button>

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                handleNavClick('topics');
              }}
              className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-slate-900 text-white font-semibold text-sm shadow-md"
            >
              <Compass className="w-4 h-4" />
              <span>{t('chooseTopic')} →</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
