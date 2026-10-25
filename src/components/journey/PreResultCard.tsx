import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, ChevronDown, ChevronUp, Sparkles, BookOpen } from 'lucide-react';
import { QuizQuestion, TopicConfig } from '../../types';
import { useLanguage } from '../../context/LanguageContext';

interface PreResultCardProps {
  score: number;
  total: number;
  topic: TopicConfig;
  questions: QuizQuestion[];
  userAnswers: Record<number, string>;
  onContinue: () => void;
}

export const PreResultCard: React.FC<PreResultCardProps> = ({
  score,
  total,
  topic,
  questions,
  userAnswers,
  onContinue,
}) => {
  const { t, language } = useLanguage();
  const [showReview, setShowReview] = useState(false);
  const percentage = Math.round((score / total) * 100);
  const isHi = language === 'hi';

  // Circular progress calculations
  const radius = 64;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  const getEncouragementText = () => {
    if (isHi) {
      if (percentage >= 80) return "उत्कृष्ट प्रारंभिक समझ! आइए उन वैज्ञानिक बारीकियों को जानें जिन्हें आप शायद अभी तक नहीं जानते।";
      if (percentage >= 50) return "आपकी बुनियादी शुरुआत अच्छी है। लेकिन दैनिक आदतों के पीछे के विज्ञान में अभी बहुत कुछ नया जानने को है।";
      return "सीखने की एक उत्सुक शुरुआत! आगे का शिक्षण खंड इन अवधारणाओं को एक-एक करके स्पष्ट करेगा।";
    }
    if (percentage >= 80) {
      return "Excellent starting foundation! Let's explore the nuanced science and hidden myths you might not know yet.";
    } else if (percentage >= 50) {
      return "You have a good starting point. But there's more to discover in the science behind everyday habits.";
    } else {
      return "A curious starting point! The upcoming learning section will clarify these concepts step-by-step.";
    }
  };

  return (
    <div className="py-10 sm:py-16 px-4 max-w-2xl mx-auto animate-fadeIn space-y-8">
      {/* Score Summary Box */}
      <div className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200/90 shadow-xl text-center space-y-6">
        <div
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider"
          style={{
            backgroundColor: topic.theme.badgeBg,
            color: topic.theme.badgeText,
          }}
        >
          <span>{topic.emoji}</span>
          <span>{t('preTestCompleted')}</span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
          {topic.shortTitle} {t('awarenessScore')}
        </h1>

        {/* Circular Progress Gauge */}
        <div className="relative w-44 h-44 mx-auto flex items-center justify-center">
          <svg className="w-full h-full transform -rotate-90" viewBox="0 0 160 160">
            {/* Background ring */}
            <circle
              cx="80"
              cy="80"
              r={radius}
              stroke="#F1F5F9"
              strokeWidth="12"
              fill="transparent"
            />
            {/* Animated progress ring */}
            <circle
              cx="80"
              cy="80"
              r={radius}
              stroke={topic.theme.primary}
              strokeWidth="12"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              strokeLinecap="round"
              fill="transparent"
              className="transition-all duration-1000 ease-out"
            />
          </svg>

          {/* Center text inside ring */}
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-4xl sm:text-5xl font-black text-slate-900 tracking-tight">
              {score} <span className="text-xl sm:text-2xl text-slate-400 font-semibold">/ {total}</span>
            </span>
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500 mt-1">
              {percentage}% {t('baselineLabel')}
            </span>
          </div>
        </div>

        {/* Feedback Message */}
        <p className="text-slate-600 text-sm sm:text-base max-w-md mx-auto leading-relaxed font-normal">
          {getEncouragementText()}
        </p>

        {/* Action Button: Start Learning */}
        <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
          <button
            onClick={onContinue}
            className="w-full sm:w-auto py-4 px-8 rounded-2xl text-white font-bold text-base shadow-lg hover:shadow-xl transition-all duration-200 flex items-center justify-center gap-2 hover:-translate-y-0.5 active:translate-y-0"
            style={{ backgroundColor: topic.theme.primary }}
          >
            <span>{t('startLearning')}</span>
            <ArrowRight className="w-5 h-5" />
          </button>

          <button
            onClick={() => setShowReview(!showReview)}
            className="w-full sm:w-auto py-4 px-6 rounded-2xl bg-slate-50 hover:bg-slate-100 text-slate-700 font-bold text-sm border border-slate-200 transition-colors flex items-center justify-center gap-2"
          >
            <BookOpen className="w-4 h-4 text-slate-500" />
            <span>{showReview ? t('hideReview') : t('reviewQuestions')}</span>
            {showReview ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Review Accordion Section with Explanations */}
      {showReview && (
        <div className="space-y-4 animate-fadeIn">
          <h3 className="text-base font-bold text-slate-900 px-2 flex items-center gap-2">
            <span>{isHi ? 'पूर्व-परीक्षण समीक्षा और वैज्ञानिक कारण' : 'Pre-Test Question Review & Explanations'}</span>
          </h3>

          {questions.map((q, idx) => {
            const userAnswer = userAnswers[q.id];
            const isCorrect = userAnswer === q.correctAnswer;
            const chosenOptionObj = q.options.find((o) => o.id === userAnswer);
            const correctOptionObj = q.options.find((o) => o.id === q.correctAnswer);

            return (
              <div
                key={q.id}
                className="bg-white rounded-2xl p-5 sm:p-6 border border-slate-200/90 shadow-xs space-y-3"
              >
                <div className="flex items-start justify-between gap-3">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                    {isHi ? `प्रश्न ${idx + 1}` : `Question ${idx + 1}`}
                  </span>
                  <span
                    className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold ${
                      isCorrect
                        ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                        : 'bg-amber-50 text-amber-800 border border-amber-200'
                    }`}
                  >
                    {isCorrect ? (
                      <>
                        <CheckCircle2 className="w-3.5 h-3.5" /> {isHi ? 'सही' : 'Correct'}
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-3.5 h-3.5" /> {isHi ? 'बुनियादी जांच' : 'Baseline Check'}
                      </>
                    )}
                  </span>
                </div>

                <p className="text-sm font-bold text-slate-900 leading-snug">
                  {q.question}
                </p>

                <div className="text-xs space-y-1 pt-1">
                  <p className="text-slate-600">
                    <span className="font-semibold text-slate-400">{t('yourChoice')} </span>
                    <strong className={isCorrect ? 'text-emerald-700' : 'text-slate-700'}>
                      {userAnswer ? `${userAnswer}. ` : ''}{chosenOptionObj?.text || (isHi ? 'कोई उत्तर नहीं दिया' : 'No answer')}
                    </strong>
                  </p>
                  {!isCorrect && (
                    <p className="text-slate-600">
                      <span className="font-semibold text-slate-400">{t('correctFact')} </span>
                      <strong className="text-emerald-700">
                        {q.correctAnswer}. {correctOptionObj?.text}
                      </strong>
                    </p>
                  )}
                </div>

                {/* Educational Why Box */}
                <div className="mt-3 p-3.5 rounded-xl bg-slate-50 border border-slate-100 text-xs text-slate-600 leading-relaxed">
                  <strong className="text-slate-800 block mb-1">{t('whyHeader')}</strong>
                  {q.explanation}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
