import React, { useEffect, useState } from 'react';
import { Sparkles, TrendingUp, CheckCircle2, RotateCcw, Share2, Check } from 'lucide-react';
import { TopicConfig } from '../../types';
import { BadgeCard } from '../common/BadgeCard';
import { triggerConfetti } from '../../utils/confetti';
import { shareAchievement } from '../../utils/share';
import { useLanguage } from '../../context/LanguageContext';

interface FinalResultCardProps {
  preScore: number;
  preTotal: number;
  postScore: number;
  postTotal: number;
  topic: TopicConfig;
  participantName: string;
  onContinueToFeedback: () => void;
  onRetakeTopic: () => void;
}

export const FinalResultCard: React.FC<FinalResultCardProps> = ({
  preScore,
  preTotal,
  postScore,
  postTotal,
  topic,
  participantName,
  onContinueToFeedback,
  onRetakeTopic,
}) => {
  const { t, language } = useLanguage();
  const [shared, setShared] = useState(false);
  const isHi = language === 'hi';

  useEffect(() => {
    triggerConfetti();
  }, []);

  const prePercentage = Math.round((preScore / preTotal) * 100);
  const postPercentage = Math.round((postScore / postTotal) * 100);

  // Requirement: Improvement = Post-test percentage − Pre-test percentage
  const rawImprovement = postPercentage - prePercentage;
  const improvementPct = Math.round(rawImprovement * 10) / 10;

  const handleShare = async () => {
    await shareAchievement({
      title: `AWARE — ${topic.badgeName} Certified!`,
      text: isHi
        ? `मैंने अवेयर पर ${topic.title} यात्रा पूरी की और अपने ज्ञान स्कोर को +${improvementPct}% बढ़ाया! अपनी जानकारी परखें:`
        : `I just completed the ${topic.title} journey on AWARE and raised my awareness score by +${improvementPct}%! Test what you really know:`,
    });
    setShared(true);
    setTimeout(() => setShared(false), 2500);
  };

  return (
    <div className="py-10 sm:py-16 px-4 max-w-4xl mx-auto animate-fadeIn space-y-12">
      {/* Celebration Header */}
      <div className="text-center space-y-3 max-w-2xl mx-auto">
        <div
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider shadow-xs"
          style={{
            backgroundColor: topic.theme.badgeBg,
            color: topic.theme.badgeText,
          }}
        >
          <Sparkles className="w-4 h-4" />
          <span>{t('evalComplete')}</span>
        </div>

        <h1 className="text-4xl sm:text-5xl font-black text-slate-900 tracking-tight">
          {t('youMadeIt')}
        </h1>

        <p className="text-base text-slate-600">
          {isHi ? (
            <>बधाई हो, <strong>{participantName || 'शिक्षार्थी'}</strong>! आपने <strong>{topic.title}</strong> के लिए अवेयर का संपूर्ण शैक्षणिक चक्र पूरा कर लिया है।</>
          ) : (
            <>Congratulations, <strong>{participantName || 'Learner'}</strong>! You've completed the full AWARE educational cycle for <strong>{topic.title}</strong>.</>
          )}
        </p>
      </div>

      {/* Before vs After Score Comparison Card */}
      <div className="bg-white rounded-3xl p-7 sm:p-10 border border-slate-200/90 shadow-xl space-y-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-b border-slate-100 pb-5">
          <div>
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              {isHi ? 'शैक्षणिक प्रभाव मापन' : 'Educational Impact Measurement'}
            </span>
            <h2 className="text-2xl font-black text-slate-900">
              {t('growthAnalysis')}
            </h2>
          </div>
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-bold">
            <TrendingUp className="w-4 h-4 text-emerald-600" />
            <span>
              {improvementPct >= 0
                ? (isHi ? `+${improvementPct}% सुधार` : `+${improvementPct}% Improvement`)
                : (isHi ? 'बुनियादी स्तर सत्यापित' : 'Baseline Verified')}
            </span>
          </div>
        </div>

        {/* 3 Metric Columns: Before, Growth, After */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
          {/* Before */}
          <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
              {t('beforePre')}
            </span>
            <div className="text-3xl sm:text-4xl font-black text-slate-700">
              {preScore} <span className="text-lg text-slate-400 font-semibold">/ {preTotal}</span>
            </div>
            <span className="inline-block px-2.5 py-0.5 rounded text-xs font-bold bg-slate-200/70 text-slate-700">
              {prePercentage}% {isHi ? 'बुनियादी स्तर' : 'Baseline'}
            </span>
          </div>

          {/* Growth / Improvement */}
          <div
            className="p-6 rounded-2xl border-2 space-y-2 flex flex-col justify-center"
            style={{
              backgroundColor: topic.theme.lightTint,
              borderColor: topic.theme.primary,
            }}
          >
            <span
              className="text-xs font-bold uppercase tracking-wider"
              style={{ color: topic.theme.primary }}
            >
              {t('awarenessGain')}
            </span>
            <div
              className="text-3xl sm:text-4xl font-black tracking-tight"
              style={{ color: topic.theme.primary }}
            >
              {improvementPct >= 0 ? `+${improvementPct}%` : `${improvementPct}%`}
            </div>
            <p className="text-[11px] text-slate-600 font-medium leading-tight">
              {isHi ? 'पुनः परीक्षण % घटाव पूर्व-परीक्षण %' : 'Post-test % minus Pre-test %'}
            </p>
          </div>

          {/* After */}
          <div className="p-6 rounded-2xl bg-emerald-50/70 border border-emerald-200 space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">
              {t('afterPost')}
            </span>
            <div className="text-3xl sm:text-4xl font-black text-emerald-800">
              {postScore} <span className="text-lg text-emerald-600 font-semibold">/ {postTotal}</span>
            </div>
            <span className="inline-block px-2.5 py-0.5 rounded text-xs font-bold bg-emerald-100 text-emerald-800">
              {postPercentage}% {isHi ? 'पुनः परीक्षण स्कोर' : 'Retest Score'}
            </span>
          </div>
        </div>

        {/* Visual Awareness Knowledge Meter */}
        <div className="space-y-2 pt-2">
          <div className="flex justify-between text-xs font-bold text-slate-600">
            <span>{t('awarenessMeter')}</span>
            <span className="text-emerald-700">{postPercentage}% {t('mastery')}</span>
          </div>
          <div className="w-full bg-slate-100 h-4 rounded-full overflow-hidden p-0.5 border border-slate-200">
            <div
              className="h-full rounded-full transition-all duration-1000 ease-out bg-gradient-to-r from-emerald-500 to-teal-500"
              style={{ width: `${postPercentage}%` }}
            />
          </div>
        </div>

        {/* Analytical takeaway or Low-Score Review Option */}
        {postPercentage < 60 || improvementPct < 0 ? (
          <div className="p-5 rounded-2xl bg-amber-50 border border-amber-200 text-xs sm:text-sm text-amber-900 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <strong className="block text-amber-950">
                {isHi ? 'दोबारा अभ्यास करने का विकल्प उपलब्ध है' : 'Want to go through the material again?'}
              </strong>
              <p className="leading-relaxed text-amber-800">
                {isHi
                  ? 'आपका स्कोर कम रहा, लेकिन आप नीचे से अपना प्रमाण-पत्र डाउनलोड कर सकते हैं या व्याख्या कार्ड दोबारा पढ़कर पुनः परीक्षा दे सकते हैं।'
                  : 'Your post-test score was low, but you can still download your completion certificate below or review the learning cards and retake the test.'}
              </p>
            </div>
            <button
              onClick={onRetakeTopic}
              className="shrink-0 inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs shadow-xs transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>{isHi ? 'दोबारा पढ़ें और टेस्ट दें' : 'Go Through Again'}</span>
            </button>
          </div>
        ) : (
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs text-slate-600 flex items-start gap-3">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
            <p className="leading-relaxed">
              {isHi
                ? 'आपके परिणाम लेबल पढ़ने, शारीरिक तथ्यों और नागरिक जागरूकता में वास्तविक वृद्धि दर्शाते हैं। यह डेटा गुमनाम रूप से हमारे प्रभाव रजिस्टर में दर्ज किया जाएगा।'
                : 'Your results show tangible growth in label reading, physiological facts, and civic awareness. This data will be logged anonymously into our community awareness impact register.'}
            </p>
          </div>
        )}
      </div>

      {/* Digital Awareness Badge Certificate Card */}
      <div className="space-y-4">
        <div className="text-center max-w-md mx-auto space-y-1">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
            {t('officialCredential')}
          </span>
          <h2 className="text-2xl font-bold text-slate-900">
            {t('verifiedBadge')}
          </h2>
          <p className="text-xs text-slate-500">
            {isHi ? 'अपना डिजिटल बैज डाउनलोड करें या इसे अपने पास सहेजें।' : 'Download your digital badge or save it for your portfolio.'}
          </p>
        </div>

        <BadgeCard
          topic={topic}
          participantName={participantName}
          singleStats={{
            beforePct: prePercentage,
            afterPct: postPercentage,
            improvement: improvementPct,
          }}
        />
      </div>

      {/* Bottom CTA to Feedback Page */}
      <div className="p-8 rounded-3xl bg-slate-900 text-white flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xl">
        <div className="space-y-1 text-center sm:text-left">
          <h3 className="text-xl font-bold tracking-tight">
            {isHi ? 'अंतिम चरण: त्वरित प्रतिक्रिया' : 'One Final Step: Quick Feedback'}
          </h3>
          <p className="text-xs sm:text-sm text-slate-300">
            {isHi
              ? 'हमारी शैक्षणिक टीम को यह समझने में मदद करें कि किस शिक्षण साधन ने आपकी सबसे अधिक सहायता की।'
              : 'Help our educational team understand which learning tools helped you the most.'}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
          <button
            onClick={handleShare}
            className="py-3.5 px-5 rounded-2xl font-bold text-xs bg-slate-800 hover:bg-slate-700 text-white transition-all flex items-center justify-center gap-2 border border-slate-700"
          >
            {shared ? <Check className="w-4 h-4 text-emerald-400" /> : <Share2 className="w-4 h-4 text-emerald-400" />}
            <span>{shared ? t('linkCopied') : t('shareGrowth')}</span>
          </button>

          <button
            onClick={onRetakeTopic}
            className="py-3.5 px-5 rounded-2xl font-bold text-xs text-slate-300 hover:text-white bg-slate-800 hover:bg-slate-700 transition-colors flex items-center justify-center gap-2"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>{t('retakeTopic')}</span>
          </button>

          <button
            onClick={onContinueToFeedback}
            className="py-3.5 px-8 rounded-2xl font-bold text-sm text-white shadow-md transition-all duration-200 flex items-center justify-center gap-2 hover:scale-[1.02]"
            style={{ backgroundColor: topic.theme.primary }}
          >
            <span>{t('provideFeedback')}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
