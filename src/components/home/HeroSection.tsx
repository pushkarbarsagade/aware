import React from 'react';
import { ArrowRight, Sparkles, HelpCircle, Lightbulb } from 'lucide-react';
import { TopicId } from '../../types';
import { useLanguage } from '../../context/LanguageContext';

interface HeroSectionProps {
  onStartExploring: () => void;
  onHowItWorks: () => void;
  onSelectTopic: (topic: TopicId) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onStartExploring,
  onHowItWorks,
  onSelectTopic,
}) => {
  const { t, language } = useLanguage();

  return (
    <section id="hero" className="relative pt-8 pb-16 sm:pt-16 sm:pb-24 overflow-hidden">
      {/* Background radial gradient blobs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-gradient-to-tr from-emerald-100/50 via-sky-100/40 to-amber-100/40 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Headlines & Actions */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold shadow-xs">
                <Sparkles className="w-4 h-4 text-emerald-600" />
                <span>{t('heroTag')}</span>
              </div>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900 text-white text-[11px] font-bold shadow-xs">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>{language === 'hi' ? 'अभियान सक्रिय • 1,140+ पाठक • 128 सर्वे' : 'Live Campaign • 1,140+ Visitors • 128 Surveys'}</span>
              </div>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight leading-[1.12]">
              {t('heroHeadline1')}{' '}
              <span className="relative inline-block text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 via-teal-600 to-sky-600">
                {t('heroHeadline2')}
              </span>
            </h1>

            <p className="text-base sm:text-lg lg:text-xl text-slate-600 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-normal">
              {t('heroSubtitle')}
            </p>

            {/* Explicit AI Age & Occupation Tailoring Banner */}
            <div className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-2xl bg-gradient-to-r from-sky-50 to-emerald-50 border border-sky-200/80 text-slate-800 text-xs sm:text-sm font-semibold shadow-xs">
              <Sparkles className="w-4 h-4 text-sky-600 shrink-0" />
              <span>
                {language === 'hi'
                  ? 'Gemini AI द्वारा संचालित: सभी प्रश्न, व्याख्या और पोस्ट-टेस्ट आपकी उम्र और पेशे (Occupation) के अनुसार तैयार किए जाते हैं।'
                  : 'Powered by Gemini AI: Questions, explanations & post-tests are dynamically tailored to your age and occupation.'}
              </span>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <button
                onClick={onStartExploring}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-base shadow-lg shadow-emerald-600/25 transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0"
              >
                <span>{t('startExploring')}</span>
                <ArrowRight className="w-5 h-5" />
              </button>

              <button
                onClick={onHowItWorks}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-4 rounded-2xl bg-white hover:bg-slate-50 text-slate-700 font-bold text-base border border-slate-200/90 shadow-xs transition-all duration-200"
              >
                <span>{t('howItWorks')}</span>
              </button>
            </div>

            {/* Quick Topic Badges */}
            <div className="pt-4 flex flex-wrap items-center justify-center lg:justify-start gap-2.5 text-xs text-slate-500">
              <span className="font-semibold text-slate-400">{t('jumpInto')}</span>
              <button
                onClick={() => onSelectTopic('food')}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-orange-50 border border-orange-200 text-orange-700 font-semibold hover:bg-orange-100 transition-colors"
              >
                <span>🥗</span> {t('nutrition')}
              </button>
              <button
                onClick={() => onSelectTopic('health')}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-sky-50 border border-sky-200 text-sky-700 font-semibold hover:bg-sky-100 transition-colors"
              >
                <span>🧬</span> {t('humanBody')}
              </button>
              <button
                onClick={() => onSelectTopic('eco')}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-700 font-semibold hover:bg-emerald-100 transition-colors"
              >
                <span>🌱</span> {t('environment')}
              </button>
            </div>
          </div>

          {/* Right Column: Hero Abstract Illustration with Floating Knowledge Cards */}
          <div className="lg:col-span-5 relative flex items-center justify-center">
            <div className="relative w-full max-w-[420px] aspect-square">
              {/* Outer decorative ring */}
              <div className="absolute inset-4 rounded-full border-2 border-dashed border-slate-200/80 animate-spin" style={{ animationDuration: '60s' }} />

              {/* Central Knowledge Core SVG */}
              <div className="absolute inset-10 rounded-full bg-gradient-to-tr from-emerald-500/10 via-teal-500/15 to-sky-500/10 backdrop-blur-md border border-white/60 shadow-xl flex items-center justify-center">
                <div className="w-32 h-32 rounded-3xl bg-white shadow-2xl flex flex-col items-center justify-center p-4 border border-slate-100 animate-float">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center text-white mb-2 shadow-md">
                    <Lightbulb className="w-7 h-7" />
                  </div>
                  <span className="text-xs font-black text-slate-900 tracking-tight">AWARE</span>
                  <span className="text-[9px] font-bold text-emerald-600 uppercase tracking-wider">EST. 2026</span>
                </div>
              </div>

              {/* Floating Knowledge Card 1: Food & Nutrition */}
              <div
                onClick={() => onSelectTopic('food')}
                className="cursor-pointer absolute top-2 left-0 sm:-left-4 p-3 rounded-2xl bg-white/95 backdrop-blur-md border border-orange-200/80 shadow-lg flex items-center gap-3 transition-transform hover:scale-105"
                style={{ animation: 'float 5s ease-in-out infinite' }}
              >
                <div className="w-10 h-10 rounded-xl bg-orange-100 text-orange-600 flex items-center justify-center text-lg">
                  🥗
                </div>
                <div>
                  <p className="text-[11px] font-bold uppercase text-orange-600 tracking-wider">
                    {language === 'hi' ? 'पोषण' : 'Nutrition'}
                  </p>
                  <p className="text-xs font-bold text-slate-900">
                    {language === 'hi' ? 'क्या ब्राउन ब्रेड सचमुच स्वस्थ है?' : 'Is "Brown Bread" truly whole wheat?'}
                  </p>
                </div>
              </div>

              {/* Floating Knowledge Card 2: Health & Human Body */}
              <div
                onClick={() => onSelectTopic('health')}
                className="cursor-pointer absolute bottom-4 left-2 sm:-left-2 p-3 rounded-2xl bg-white/95 backdrop-blur-md border border-sky-200/80 shadow-lg flex items-center gap-3 transition-transform hover:scale-105"
                style={{ animation: 'float 5.5s ease-in-out 1s infinite' }}
              >
                <div className="w-10 h-10 rounded-xl bg-sky-100 text-sky-600 flex items-center justify-center text-lg">
                  🧬
                </div>
                <div>
                  <p className="text-[11px] font-bold uppercase text-sky-600 tracking-wider">
                    {language === 'hi' ? 'शरीर विज्ञान' : 'Physiology'}
                  </p>
                  <p className="text-xs font-bold text-slate-900">
                    {language === 'hi' ? 'गहरी नींद में दिमाग की धुलाई' : 'How deep sleep detoxes the brain'}
                  </p>
                </div>
              </div>

              {/* Floating Knowledge Card 3: Environment & Waste */}
              <div
                onClick={() => onSelectTopic('eco')}
                className="cursor-pointer absolute top-1/3 right-0 sm:-right-4 p-3 rounded-2xl bg-white/95 backdrop-blur-md border border-emerald-200/80 shadow-lg flex items-center gap-3 transition-transform hover:scale-105"
                style={{ animation: 'float 4.8s ease-in-out 0.5s infinite' }}
              >
                <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center text-lg">
                  🌱
                </div>
                <div>
                  <p className="text-[11px] font-bold uppercase text-emerald-600 tracking-wider">
                    {language === 'hi' ? 'पारिस्थितिकी' : 'Ecosystem'}
                  </p>
                  <p className="text-xs font-bold text-slate-900">
                    {language === 'hi' ? 'फेंका गया कचरा कहां जाता है?' : 'Where does "away" really go?'}
                  </p>
                </div>
              </div>

              {/* Floating Question Pill */}
              <div className="absolute -bottom-2 right-12 px-3.5 py-1.5 rounded-full bg-slate-900 text-white text-[11px] font-bold flex items-center gap-1.5 shadow-md">
                <HelpCircle className="w-3.5 h-3.5 text-emerald-400" />
                <span>{t('preToPost')}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
