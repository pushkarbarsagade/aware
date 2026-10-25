import React from 'react';
import { Sparkles, Shield, Heart, ArrowUp } from 'lucide-react';
import { TopicId } from '../../types';
import { useLanguage } from '../../context/LanguageContext';

interface FooterProps {
  onSelectTopic: (topic: TopicId) => void;
  onOpenAdmin: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onSelectTopic, onOpenAdmin }) => {
  const { t, language } = useLanguage();
  const isHi = language === 'hi';

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-900 text-slate-300 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand Info */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center text-white shadow-md">
                <Sparkles className="w-5 h-5" />
              </div>
              <span className="text-2xl font-black text-white tracking-tight">AWARE</span>
            </div>
            <p className="text-sm font-medium text-emerald-400">Learn. Question. Understand.</p>
            <p className="text-sm text-slate-400 max-w-md leading-relaxed">
              {t('footerDesc')}
            </p>

            <div className="pt-2">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-800/80 border border-slate-700/80 text-xs text-slate-400">
                <Shield className="w-3.5 h-3.5 text-emerald-400" />
                <span>{t('footerZeroTrackers')}</span>
              </div>
            </div>
          </div>

          {/* Awareness Journeys */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4">
              {t('awarenessTracks')}
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button
                  onClick={() => onSelectTopic('food')}
                  className="hover:text-emerald-400 transition-colors flex items-center gap-2 text-slate-400"
                >
                  <span>🥗</span> {t('trackNutrition')}
                </button>
              </li>
              <li>
                <button
                  onClick={() => onSelectTopic('health')}
                  className="hover:text-cyan-400 transition-colors flex items-center gap-2 text-slate-400"
                >
                  <span>🧬</span> {t('trackHealth')}
                </button>
              </li>
              <li>
                <button
                  onClick={() => onSelectTopic('eco')}
                  className="hover:text-emerald-400 transition-colors flex items-center gap-2 text-slate-400"
                >
                  <span>🌱</span> {t('trackEco')}
                </button>
              </li>
            </ul>
          </div>

          {/* Quick Links & Admin */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4">
              {t('programResources')}
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li>
                <a href="#how-it-works" className="hover:text-white transition-colors">
                  {isHi ? 'कार्यप्रणाली: पूर्व व पुनः परीक्षण' : 'Methodology: Pre & Post Test'}
                </a>
              </li>
              <li>
                <a href="#about-aware" className="hover:text-white transition-colors">
                  {isHi ? 'अवेयर मिशन के बारे में' : 'About AWARE Mission'}
                </a>
              </li>
              <li>
                <button
                  onClick={onOpenAdmin}
                  className="hover:text-emerald-400 transition-colors text-left flex items-center gap-1.5 text-slate-300"
                >
                  <span>{t('footerFaculty')}</span>
                  <span className="text-[10px] px-1.5 py-0.2 rounded bg-slate-800 text-slate-400 border border-slate-700">
                    {isHi ? 'सुरक्षित' : 'Protected'}
                  </span>
                </button>
              </li>
              <li>
                <button
                  onClick={scrollToTop}
                  className="inline-flex items-center gap-1.5 text-xs text-slate-500 hover:text-slate-300 transition-colors pt-2"
                >
                  <ArrowUp className="w-3.5 h-3.5" /> {t('backToTop')}
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Disclaimer Banner */}
        <div className="mt-12 pt-8 border-t border-slate-800">
          <div className="p-4 rounded-xl bg-slate-800/40 border border-slate-800 text-center sm:text-left flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs text-slate-400 leading-relaxed">
              <strong className="text-slate-300">{t('footerDisclaimerTitle')}</strong> {t('footerDisclaimerDesc')}
            </p>
            <div className="text-xs text-slate-500 shrink-0 flex items-center gap-1">
              <span>{isHi ? 'अवेयर जन-पहल के लिए प्रेमपूर्वक निर्मित' : 'Made with'}</span>
              <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />
              <span>{isHi ? '❤️' : 'for AWARE Public Initiative'}</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
