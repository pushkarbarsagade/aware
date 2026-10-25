import React from 'react';
import { ArrowRight, Sparkles, CheckCircle2 } from 'lucide-react';
import { TopicId } from '../../types';
import { useLanguage } from '../../context/LanguageContext';
import { getLocalizedTopic } from '../../data/topics';

interface TopicCardsProps {
  onSelectTopic: (topic: TopicId) => void;
  completedTopics?: Record<string, any>;
}

export const TopicCards: React.FC<TopicCardsProps> = ({
  onSelectTopic,
  completedTopics = {},
}) => {
  const { t, language } = useLanguage();
  const foodTopic = getLocalizedTopic('food', language);
  const healthTopic = getLocalizedTopic('health', language);
  const ecoTopic = getLocalizedTopic('eco', language);

  return (
    <section id="topics" className="py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-14 sm:mb-18 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
            <span>{t('chooseTrack')}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight">
            {t('chooseTitle')}
          </h2>
          <p className="text-base sm:text-lg text-slate-600 font-normal">
            {t('chooseSubtitle')}
          </p>
        </div>

        {/* 3 Large Interactive Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Card 1: Food & Nutrition */}
          <div
            onClick={() => onSelectTopic('food')}
            className="group relative cursor-pointer rounded-3xl bg-white border border-orange-200/90 p-8 shadow-sm hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 flex flex-col justify-between overflow-hidden"
          >
            <div className="absolute top-0 left-0 right-0 h-3 bg-gradient-to-r from-amber-500 via-orange-500 to-emerald-500" />
            <div className="absolute -top-20 -right-20 w-44 h-44 rounded-full bg-orange-100/60 blur-2xl group-hover:bg-orange-200/80 transition-all pointer-events-none" />

            <div>
              <div className="flex items-center justify-between mb-6">
                <span className="px-3.5 py-1 rounded-full text-xs font-bold tracking-wide uppercase bg-orange-100 text-orange-800 border border-orange-200">
                  {t('track1Badge')}
                </span>
                {completedTopics['food'] && (
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                    <CheckCircle2 className="w-3.5 h-3.5" /> {t('completed')}
                  </span>
                )}
              </div>

              <div className="w-20 h-20 rounded-2xl bg-orange-50 border border-orange-200/60 flex items-center justify-center text-4xl mb-6 shadow-xs group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300">
                🥗
              </div>

              <h3 className="text-2xl font-black text-slate-900 tracking-tight mb-3 group-hover:text-orange-600 transition-colors">
                {foodTopic.heroHeadline}
              </h3>

              <p className="text-slate-600 text-sm leading-relaxed mb-6 font-normal">
                {foodTopic.tagline}
              </p>

              <div className="flex flex-wrap gap-1.5 mb-8">
                <span className="text-[11px] font-medium px-2.5 py-1 rounded-md bg-slate-100 text-slate-600">
                  {language === 'hi' ? 'खाद्य लेबल' : 'Nutrition Labels'}
                </span>
                <span className="text-[11px] font-medium px-2.5 py-1 rounded-md bg-slate-100 text-slate-600">
                  {language === 'hi' ? 'छिपी हुई चीनी' : 'Hidden Sugars'}
                </span>
                <span className="text-[11px] font-medium px-2.5 py-1 rounded-md bg-slate-100 text-slate-600">
                  {language === 'hi' ? 'हाइड्रेशन' : 'Hydration'}
                </span>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
              <span className="text-sm font-bold text-orange-600 group-hover:text-orange-700">
                {t('exploreNutrition')}
              </span>
              <div className="w-10 h-10 rounded-xl bg-orange-500 text-white flex items-center justify-center group-hover:bg-orange-600 group-hover:translate-x-1.5 transition-all shadow-md shadow-orange-500/20">
                <ArrowRight className="w-5 h-5" />
              </div>
            </div>
          </div>

          {/* Card 2: Health & Human Body */}
          <div
            onClick={() => onSelectTopic('health')}
            className="group relative cursor-pointer rounded-3xl bg-white border border-sky-200/90 p-8 shadow-sm hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 flex flex-col justify-between overflow-hidden"
          >
            <div className="absolute top-0 left-0 right-0 h-3 bg-gradient-to-r from-cyan-500 via-sky-600 to-violet-600" />
            <div className="absolute -top-20 -right-20 w-44 h-44 rounded-full bg-sky-100/60 blur-2xl group-hover:bg-sky-200/80 transition-all pointer-events-none" />

            <div>
              <div className="flex items-center justify-between mb-6">
                <span className="px-3.5 py-1 rounded-full text-xs font-bold tracking-wide uppercase bg-sky-100 text-sky-800 border border-sky-200">
                  {t('track2Badge')}
                </span>
                {completedTopics['health'] && (
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                    <CheckCircle2 className="w-3.5 h-3.5" /> {t('completed')}
                  </span>
                )}
              </div>

              <div className="w-20 h-20 rounded-2xl bg-sky-50 border border-sky-200/60 flex items-center justify-center text-4xl mb-6 shadow-xs group-hover:scale-110 group-hover:-rotate-3 transition-transform duration-300">
                🧬
              </div>

              <h3 className="text-2xl font-black text-slate-900 tracking-tight mb-3 group-hover:text-sky-600 transition-colors">
                {healthTopic.heroHeadline}
              </h3>

              <p className="text-slate-600 text-sm leading-relaxed mb-6 font-normal">
                {healthTopic.tagline}
              </p>

              <div className="flex flex-wrap gap-1.5 mb-8">
                <span className="text-[11px] font-medium px-2.5 py-1 rounded-md bg-slate-100 text-slate-600">
                  {language === 'hi' ? 'नींद व ग्लिम्फैटिक्स' : 'Sleep & Glymphatics'}
                </span>
                <span className="text-[11px] font-medium px-2.5 py-1 rounded-md bg-slate-100 text-slate-600">
                  {language === 'hi' ? 'रोग-प्रतिरोधक तंत्र' : 'Immune Defense'}
                </span>
                <span className="text-[11px] font-medium px-2.5 py-1 rounded-md bg-slate-100 text-slate-600">
                  {language === 'hi' ? 'ऊतक मरम्मत' : 'Tissue Repair'}
                </span>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
              <span className="text-sm font-bold text-sky-600 group-hover:text-sky-700">
                {t('exploreHealth')}
              </span>
              <div className="w-10 h-10 rounded-xl bg-sky-600 text-white flex items-center justify-center group-hover:bg-sky-700 group-hover:translate-x-1.5 transition-all shadow-md shadow-sky-600/20">
                <ArrowRight className="w-5 h-5" />
              </div>
            </div>
          </div>

          {/* Card 3: Environment & Waste */}
          <div
            onClick={() => onSelectTopic('eco')}
            className="group relative cursor-pointer rounded-3xl bg-white border border-emerald-200/90 p-8 shadow-sm hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 flex flex-col justify-between overflow-hidden"
          >
            <div className="absolute top-0 left-0 right-0 h-3 bg-gradient-to-r from-emerald-500 via-teal-600 to-green-600" />
            <div className="absolute -top-20 -right-20 w-44 h-44 rounded-full bg-emerald-100/60 blur-2xl group-hover:bg-emerald-200/80 transition-all pointer-events-none" />

            <div>
              <div className="flex items-center justify-between mb-6">
                <span className="px-3.5 py-1 rounded-full text-xs font-bold tracking-wide uppercase bg-emerald-100 text-emerald-800 border border-emerald-200">
                  {t('track3Badge')}
                </span>
                {completedTopics['eco'] && (
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                    <CheckCircle2 className="w-3.5 h-3.5" /> {t('completed')}
                  </span>
                )}
              </div>

              <div className="w-20 h-20 rounded-2xl bg-emerald-50 border border-emerald-200/60 flex items-center justify-center text-4xl mb-6 shadow-xs group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300">
                🌱
              </div>

              <h3 className="text-2xl font-black text-slate-900 tracking-tight mb-3 group-hover:text-emerald-600 transition-colors">
                {ecoTopic.heroHeadline}
              </h3>

              <p className="text-slate-600 text-sm leading-relaxed mb-6 font-normal">
                {ecoTopic.tagline}
              </p>

              <div className="flex flex-wrap gap-1.5 mb-8">
                <span className="text-[11px] font-medium px-2.5 py-1 rounded-md bg-slate-100 text-slate-600">
                  {language === 'hi' ? 'कचरा पृथक्करण' : 'Waste Segregation'}
                </span>
                <span className="text-[11px] font-medium px-2.5 py-1 rounded-md bg-slate-100 text-slate-600">
                  {language === 'hi' ? 'ई-कचरा खतरे' : 'E-Waste Hazards'}
                </span>
                <span className="text-[11px] font-medium px-2.5 py-1 rounded-md bg-slate-100 text-slate-600">
                  {language === 'hi' ? 'कम्पोस्टिंग' : 'Composting'}
                </span>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
              <span className="text-sm font-bold text-emerald-600 group-hover:text-emerald-700">
                {t('exploreEco')}
              </span>
              <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center group-hover:bg-emerald-700 group-hover:translate-x-1.5 transition-all shadow-md shadow-emerald-600/20">
                <ArrowRight className="w-5 h-5" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
