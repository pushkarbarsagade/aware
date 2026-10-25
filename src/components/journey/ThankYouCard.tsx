import React from 'react';
import { ArrowRight, Home, Trophy } from 'lucide-react';
import { TopicConfig, TopicId } from '../../types';
import { useLanguage } from '../../context/LanguageContext';

interface ThankYouCardProps {
  topic: TopicConfig;
  onExploreAnother: (nextTopicId?: TopicId) => void;
  onGoHome: () => void;
  completedTopicsCount: number;
  onViewAllCompleted: () => void;
}

export const ThankYouCard: React.FC<ThankYouCardProps> = ({
  topic,
  onExploreAnother,
  onGoHome,
  completedTopicsCount,
  onViewAllCompleted,
}) => {
  const { t, language } = useLanguage();
  const isHi = language === 'hi';

  const getNextTopicId = (): TopicId => {
    if (topic.id === 'food') return 'health';
    if (topic.id === 'health') return 'eco';
    return 'food';
  };

  const nextId = getNextTopicId();
  const nextName = nextId === 'food'
    ? (isHi ? 'भोजन और पोषण' : 'Food & Nutrition')
    : nextId === 'health'
    ? (isHi ? 'स्वास्थ्य और मानव शरीर' : 'Health & Body')
    : (isHi ? 'पर्यावरण और कचरा' : 'Environment & Waste');
  const nextEmoji = nextId === 'food' ? '🥗' : nextId === 'health' ? '🧬' : '🌱';

  return (
    <div className="py-12 sm:py-20 px-4 max-w-2xl mx-auto animate-fadeIn text-center space-y-8">
      {/* Thank you box */}
      <div className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200/90 shadow-xl space-y-6">
        <div className="w-20 h-20 rounded-full bg-emerald-50 text-emerald-600 mx-auto flex items-center justify-center text-4xl shadow-inner border border-emerald-200 animate-bounce-short">
          🌱
        </div>

        <div className="space-y-2">
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight leading-snug">
            {t('thankYouTitle')}
          </h1>
          <p className="text-base text-slate-600 font-medium">
            {t('thankYouSubtitle')}
          </p>
          <p className="text-sm font-bold text-emerald-600 tracking-wide uppercase">
            {t('brandMotto')}
          </p>
        </div>

        {/* Progress Toward All 3 Topics */}
        <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 max-w-md mx-auto space-y-2">
          <div className="flex justify-between text-xs font-bold text-slate-600">
            <span>{t('overallCompletion')}</span>
            <span className="text-emerald-700">
              {isHi ? `${completedTopicsCount} / 3 विषय पूर्ण` : `${completedTopicsCount} of 3 Topics`}
            </span>
          </div>
          <div className="w-full bg-slate-200 h-2.5 rounded-full overflow-hidden">
            <div
              className="h-full bg-emerald-500 rounded-full transition-all duration-500"
              style={{ width: `${(completedTopicsCount / 3) * 100}%` }}
            />
          </div>
          {completedTopicsCount >= 3 ? (
            <button
              onClick={onViewAllCompleted}
              className="mt-2 text-xs font-bold text-amber-600 hover:text-amber-700 flex items-center justify-center gap-1.5 mx-auto"
            >
              <Trophy className="w-3.5 h-3.5" />
              <span>{t('viewMasterTrophy')}</span>
            </button>
          ) : (
            <p className="text-[11px] text-slate-500">
              {isHi
                ? '🏆 मास्टर जागरूकता बैज अर्जित करने के लिए तीनों विषय पूरे करें!'
                : 'Complete all 3 tracks to earn the 🏆 Master Awareness Explorer Badge!'}
            </p>
          )}
        </div>

        {/* Primary Action Buttons */}
        <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={() => onExploreAnother(nextId)}
            className="w-full sm:w-auto py-4 px-7 rounded-2xl bg-slate-900 hover:bg-emerald-600 text-white font-bold text-sm shadow-md transition-all duration-200 flex items-center justify-center gap-2"
          >
            <span>{isHi ? `अगला विषय देखें: ${nextEmoji} ${nextName}` : `Explore Next: ${nextEmoji} ${nextName}`}</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <button
            onClick={onGoHome}
            className="w-full sm:w-auto py-4 px-6 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-sm transition-colors flex items-center justify-center gap-2"
          >
            <Home className="w-4 h-4 text-slate-500" />
            <span>{t('backHome')}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
