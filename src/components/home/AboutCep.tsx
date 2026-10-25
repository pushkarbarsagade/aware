import React from 'react';
import { ShieldCheck, Sparkles, Users, BookOpen } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

export const AboutCep: React.FC = () => {
  const { t, language } = useLanguage();
  const isHi = language === 'hi';

  return (
    <section id="about-aware" className="py-16 sm:py-24 border-t border-slate-200/80 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column Text */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-4 h-4 text-emerald-600" />
              <span>{t('aboutTag')}</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight leading-tight">
              {t('aboutTitle')}
            </h2>

            <p className="text-slate-600 text-base leading-relaxed">
              {t('aboutP1')}
            </p>

            <p className="text-slate-600 text-base leading-relaxed">
              {t('aboutP2')}
            </p>

            <div className="grid grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80">
                <div className="flex items-center gap-2 text-slate-900 font-bold text-sm mb-1">
                  <Users className="w-4 h-4 text-emerald-600" />
                  <span>{t('inquiryDriven')}</span>
                </div>
                <p className="text-xs text-slate-500">{t('inquiryDesc')}</p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80">
                <div className="flex items-center gap-2 text-slate-900 font-bold text-sm mb-1">
                  <ShieldCheck className="w-4 h-4 text-sky-600" />
                  <span>{t('privacyFirst')}</span>
                </div>
                <p className="text-xs text-slate-500">{t('privacyDesc')}</p>
              </div>
            </div>
          </div>

          {/* Right Column Highlights / Methodology Box */}
          <div className="lg:col-span-6">
            <div className="rounded-3xl bg-gradient-to-br from-slate-900 to-slate-800 text-white p-8 sm:p-10 shadow-xl border border-slate-700/60 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

              <h3 className="text-xl font-bold tracking-tight mb-4 flex items-center gap-2 text-emerald-400">
                <BookOpen className="w-5 h-5" />
                <span>{t('methodologyTitle')}</span>
              </h3>

              <div className="space-y-4 text-sm text-slate-300">
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-emerald-900/80 text-emerald-400 font-bold text-xs flex items-center justify-center shrink-0 mt-0.5 border border-emerald-500/40">
                    ✓
                  </div>
                  <div>
                    <strong className="text-white block">{t('methodologyPreTitle')}</strong>
                    {t('methodologyPreDesc')}
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-emerald-900/80 text-emerald-400 font-bold text-xs flex items-center justify-center shrink-0 mt-0.5 border border-emerald-500/40">
                    ✓
                  </div>
                  <div>
                    <strong className="text-white block">{t('methodologyScaffTitle')}</strong>
                    {t('methodologyScaffDesc')}
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-emerald-900/80 text-emerald-400 font-bold text-xs flex items-center justify-center shrink-0 mt-0.5 border border-emerald-500/40">
                    ✓
                  </div>
                  <div>
                    <strong className="text-white block">{t('methodologyFormulaTitle')}</strong>
                    {t('methodologyFormulaDesc')}
                    <code className="mt-1 block text-emerald-300 bg-slate-950/60 px-2.5 py-1 rounded text-xs border border-slate-700 font-mono">
                      {isHi ? 'ज्ञान वृद्धि = पुनः परीक्षण % − पूर्व-परीक्षण %' : 'Improvement = Post-Test % − Pre-Test %'}
                    </code>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-slate-700/70 flex items-center justify-between text-xs text-slate-400">
                <span>{t('verifiedResource')}</span>
                <span className="text-emerald-400 font-semibold">{t('scientificallyValidated')}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
