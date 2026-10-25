import React, { useState } from 'react';
import { Star, AlertCircle } from 'lucide-react';
import { TopicConfig } from '../../types';
import { useLanguage } from '../../context/LanguageContext';

interface FeedbackFormProps {
  topic: TopicConfig;
  onSubmit: (feedbackData: {
    usefulness: number;
    mostUseful: string;
    easyToUnderstand: string;
    wouldRecommend: string;
    takeaway: string;
  }) => void;
}

export const FeedbackForm: React.FC<FeedbackFormProps> = ({ topic, onSubmit }) => {
  const { t, language } = useLanguage();
  const isHi = language === 'hi';

  const [usefulness, setUsefulness] = useState<number>(5);
  const [mostUseful, setMostUseful] = useState<string>('Myth vs Fact');
  const [easyToUnderstand, setEasyToUnderstand] = useState<string>('Yes');
  const [wouldRecommend, setWouldRecommend] = useState<string>('Yes');
  const [takeaway, setTakeaway] = useState<string>('');
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!takeaway.trim()) {
      setError(isHi ? 'कृपया आज सीखी गई कोई एक बात या आदत साझा करें!' : 'Please share one brief thing or habit you learned today!');
      return;
    }

    setError(null);
    onSubmit({
      usefulness,
      mostUseful,
      easyToUnderstand,
      wouldRecommend,
      takeaway: takeaway.trim(),
    });
  };

  const usefulParts = [
    { id: 'Articles', labelEn: 'Articles', labelHi: 'ज्ञानवर्धक लेख' },
    { id: 'Myth vs Fact', labelEn: 'Myth vs Fact', labelHi: 'मिथक बनाम सच' },
    { id: 'Quiz', labelEn: 'Quiz', labelHi: 'प्रश्नोत्तरी (क्विज़)' },
    { id: 'Interactive activity', labelEn: 'Interactive activity', labelHi: 'संवादात्मक गतिविधि' },
  ];

  const understandOpts = [
    { id: 'Yes', labelEn: 'Yes', labelHi: 'हाँ' },
    { id: 'Somewhat', labelEn: 'Somewhat', labelHi: 'कुछ हद तक' },
    { id: 'No', labelEn: 'No', labelHi: 'नहीं' },
  ];

  const recommendOpts = [
    { id: 'Yes', labelEn: 'Yes', labelHi: 'हाँ' },
    { id: 'Maybe', labelEn: 'Maybe', labelHi: 'शायद' },
    { id: 'No', labelEn: 'No', labelHi: 'नहीं' },
  ];

  return (
    <div className="py-10 sm:py-16 px-4 max-w-2xl mx-auto animate-fadeIn space-y-8">
      {/* Header */}
      <div className="text-center space-y-3">
        <div
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider"
          style={{
            backgroundColor: topic.theme.badgeBg,
            color: topic.theme.badgeText,
          }}
        >
          <span>{topic.emoji}</span>
          <span>{t('communityFeedback')}</span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
          {t('oneLastQuestion')}
        </h1>

        <p className="text-sm sm:text-base text-slate-600 max-w-md mx-auto">
          {t('feedbackSub')}
        </p>
      </div>

      {/* Form Container */}
      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-3xl p-7 sm:p-10 border border-slate-200/90 shadow-xl space-y-7"
      >
        {error && (
          <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-amber-800 text-xs sm:text-sm flex items-center gap-2 animate-shake">
            <AlertCircle className="w-4 h-4 shrink-0 text-amber-600" />
            <span>{error}</span>
          </div>
        )}

        {/* 1. Usefulness 1 - 5 */}
        <div className="space-y-3">
          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
            {t('q1Useful')}
          </label>
          <div className="grid grid-cols-5 gap-2 sm:gap-3">
            {[1, 2, 3, 4, 5].map((num) => {
              const isSelected = usefulness === num;
              return (
                <button
                  key={num}
                  type="button"
                  onClick={() => setUsefulness(num)}
                  className={`py-3.5 rounded-2xl font-bold text-sm sm:text-base transition-all flex flex-col items-center justify-center gap-1 border-2 ${
                    isSelected
                      ? 'border-transparent text-white shadow-md scale-105'
                      : 'border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700'
                  }`}
                  style={{
                    backgroundColor: isSelected ? topic.theme.primary : undefined,
                  }}
                >
                  <Star className={`w-4 h-4 ${isSelected ? 'fill-white' : 'text-slate-400'}`} />
                  <span>{num}</span>
                </button>
              );
            })}
          </div>
          <div className="flex justify-between text-[11px] text-slate-400 font-semibold px-1">
            <span>{t('notUseful')}</span>
            <span>{t('veryUseful')}</span>
          </div>
        </div>

        {/* 2. Which part did you find most useful? */}
        <div className="space-y-3">
          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
            {t('q2Part')}
          </label>
          <div className="grid grid-cols-2 gap-3">
            {usefulParts.map((part) => {
              const isSelected = mostUseful === part.id;
              return (
                <button
                  key={part.id}
                  type="button"
                  onClick={() => setMostUseful(part.id)}
                  className={`p-3.5 rounded-xl text-left border-2 text-xs sm:text-sm font-semibold transition-all ${
                    isSelected
                      ? 'border-transparent text-slate-900 shadow-sm'
                      : 'border-slate-200 bg-slate-50/70 hover:bg-white text-slate-600'
                  }`}
                  style={{
                    backgroundColor: isSelected ? topic.theme.lightTint : undefined,
                    borderColor: isSelected ? topic.theme.primary : undefined,
                  }}
                >
                  {isHi ? part.labelHi : part.labelEn}
                </button>
              );
            })}
          </div>
        </div>

        {/* 3. Easy to understand? */}
        <div className="space-y-3">
          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
            {t('q3Easy')}
          </label>
          <div className="grid grid-cols-3 gap-3">
            {understandOpts.map((opt) => {
              const isSelected = easyToUnderstand === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setEasyToUnderstand(opt.id)}
                  className={`py-3 rounded-xl border-2 text-xs sm:text-sm font-semibold text-center transition-all ${
                    isSelected
                      ? 'border-transparent text-slate-900 shadow-sm'
                      : 'border-slate-200 bg-slate-50/70 text-slate-600'
                  }`}
                  style={{
                    backgroundColor: isSelected ? topic.theme.lightTint : undefined,
                    borderColor: isSelected ? topic.theme.primary : undefined,
                  }}
                >
                  {isHi ? opt.labelHi : opt.labelEn}
                </button>
              );
            })}
          </div>
        </div>

        {/* 4. Recommend? */}
        <div className="space-y-3">
          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
            {t('q4Recommend')}
          </label>
          <div className="grid grid-cols-3 gap-3">
            {recommendOpts.map((opt) => {
              const isSelected = wouldRecommend === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setWouldRecommend(opt.id)}
                  className={`py-3 rounded-xl border-2 text-xs sm:text-sm font-semibold text-center transition-all ${
                    isSelected
                      ? 'border-transparent text-slate-900 shadow-sm'
                      : 'border-slate-200 bg-slate-50/70 text-slate-600'
                  }`}
                  style={{
                    backgroundColor: isSelected ? topic.theme.lightTint : undefined,
                    borderColor: isSelected ? topic.theme.primary : undefined,
                  }}
                >
                  {isHi ? opt.labelHi : opt.labelEn}
                </button>
              );
            })}
          </div>
        </div>

        {/* 5. What is one thing you learned today? */}
        <div className="space-y-2">
          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
            {t('q5Learned')} <span className="text-rose-500">*</span>
          </label>
          <textarea
            required
            rows={3}
            value={takeaway}
            onChange={(e) => setTakeaway(e.target.value)}
            placeholder={
              isHi
                ? 'उदा. खाद्य पैकेट पर पहले 3 तत्वों को देखना, या गीला व सूखा कचरा अलग क्यों करना चाहिए...'
                : 'e.g. Checking the first 3 ingredients on food packages, or why wet and dry waste must be segregated...'
            }
            className="w-full p-4 rounded-2xl border border-slate-200 bg-slate-50/50 text-slate-900 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
          />
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full py-4 px-6 rounded-2xl text-white font-bold text-base shadow-lg hover:shadow-xl transition-all duration-200 flex items-center justify-center gap-2 hover:-translate-y-0.5 active:translate-y-0"
          style={{ backgroundColor: topic.theme.primary }}
        >
          <span>{t('completeJourney')}</span>
        </button>
      </form>
    </div>
  );
};
