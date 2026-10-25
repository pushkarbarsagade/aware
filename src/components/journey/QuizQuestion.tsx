import React, { useState } from 'react';
import { ArrowRight, Check, HelpCircle, AlertCircle } from 'lucide-react';
import { QuizQuestion as IQuizQuestion, TopicConfig } from '../../types';
import { useLanguage } from '../../context/LanguageContext';

interface QuizQuestionProps {
  questions: IQuizQuestion[];
  topic: TopicConfig;
  onComplete: (answers: Record<number, string>) => void;
  title?: string;
  isPostTest?: boolean;
}

export const QuizQuestion: React.FC<QuizQuestionProps> = ({
  questions,
  topic,
  onComplete,
  title,
  isPostTest = false,
}) => {
  const { t, language } = useLanguage();
  const isHi = language === 'hi';
  const displayTitle = title || (isPostTest ? (isHi ? 'पुनः परीक्षण सत्यापन' : 'Post-Test Verification') : (isHi ? 'प्रारंभिक पूर्व-परीक्षण' : 'Pre-Test Knowledge Check'));
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, string>>({});
  const [validationAlert, setValidationAlert] = useState(false);

  const currentQ = questions[currentIndex];
  const totalQuestions = questions.length;
  const currentSelectedOption = selectedAnswers[currentQ.id];

  const handleSelectOption = (optionId: string) => {
    setValidationAlert(false);
    setSelectedAnswers((prev) => ({
      ...prev,
      [currentQ.id]: optionId,
    }));
  };

  const handleNext = () => {
    if (!currentSelectedOption) {
      setValidationAlert(true);
      return;
    }

    if (currentIndex < totalQuestions - 1) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      // Completed all questions
      onComplete(selectedAnswers);
    }
  };

  const progressPercentage = Math.round(((currentIndex + 1) / totalQuestions) * 100);

  return (
    <div className="py-8 sm:py-14 px-4 max-w-2xl mx-auto animate-fadeIn">
      {/* Top Question Tracker Header */}
      <div className="mb-8 space-y-3">
        <div className="flex items-center justify-between text-xs sm:text-sm font-bold text-slate-500">
          <span className="uppercase tracking-wider flex items-center gap-1.5" style={{ color: topic.theme.primary }}>
            <span>{topic.emoji}</span>
            <span>{displayTitle}</span>
          </span>
          <span className="bg-slate-100 text-slate-700 px-3 py-1 rounded-full text-xs font-bold border border-slate-200">
            {t('questionTracker')} {String(currentIndex + 1).padStart(2, '0')} / {String(totalQuestions).padStart(2, '0')}
          </span>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
          <div
            className="h-full rounded-full transition-all duration-300 ease-out"
            style={{
              width: `${progressPercentage}%`,
              backgroundColor: topic.theme.primary,
            }}
          />
        </div>
      </div>

      {/* Main Question Card */}
      <div className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200/90 shadow-xl space-y-8">
        <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight leading-snug">
          {currentQ.question}
        </h2>

        {/* Options List */}
        <div className="space-y-3.5">
          {currentQ.options.map((option) => {
            const isSelected = currentSelectedOption === option.id;

            return (
              <button
                key={option.id}
                type="button"
                onClick={() => handleSelectOption(option.id)}
                className={`w-full text-left p-4 sm:p-5 rounded-2xl border-2 transition-all duration-200 flex items-center justify-between group ${
                  isSelected
                    ? 'border-transparent shadow-md transform scale-[1.01]'
                    : 'border-slate-200/80 hover:border-slate-300 bg-slate-50/50 hover:bg-white'
                }`}
                style={{
                  backgroundColor: isSelected ? topic.theme.lightTint : undefined,
                  borderColor: isSelected ? topic.theme.primary : undefined,
                }}
              >
                <div className="flex items-center gap-3.5 pr-2">
                  <div
                    className={`w-8 h-8 rounded-xl flex items-center justify-center font-bold text-xs shrink-0 transition-colors ${
                      isSelected
                        ? 'text-white'
                        : 'bg-white border border-slate-200 text-slate-500 group-hover:text-slate-900'
                    }`}
                    style={{
                      backgroundColor: isSelected ? topic.theme.primary : undefined,
                    }}
                  >
                    {option.id}
                  </div>
                  <span
                    className={`text-sm sm:text-base font-semibold leading-relaxed ${
                      isSelected ? 'text-slate-900 font-bold' : 'text-slate-700'
                    }`}
                  >
                    {option.text}
                  </span>
                </div>

                <div
                  className={`w-6 h-6 rounded-full border-2 flex items-center justify-center shrink-0 transition-all ${
                    isSelected
                      ? 'border-transparent text-white'
                      : 'border-slate-300 bg-white'
                  }`}
                  style={{
                    backgroundColor: isSelected ? topic.theme.primary : undefined,
                  }}
                >
                  {isSelected && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                </div>
              </button>
            );
          })}
        </div>

        {/* Validation Warning if Next clicked without selecting */}
        {validationAlert && (
          <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-800 text-xs sm:text-sm font-medium flex items-center gap-2 animate-shake">
            <AlertCircle className="w-4 h-4 shrink-0 text-amber-600" />
            <span>{t('chooseBeforeContinue')}</span>
          </div>
        )}

        {/* Bottom Actions */}
        <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
          <p className="text-xs text-slate-400 font-medium">
            {isPostTest
              ? t('verifyingGain')
              : t('testingBaseline')}
          </p>

          <button
            type="button"
            onClick={handleNext}
            className={`py-3.5 px-6 rounded-xl font-bold text-sm text-white shadow-md transition-all duration-200 flex items-center gap-2 ${
              currentSelectedOption
                ? 'opacity-100 hover:shadow-lg hover:-translate-y-0.5'
                : 'opacity-50 cursor-not-allowed'
            }`}
            style={{ backgroundColor: topic.theme.primary }}
          >
            <span>
              {currentIndex === totalQuestions - 1
                ? isPostTest
                  ? t('submitPostTest')
                  : t('submitPreTest')
                : t('nextQuestion')}
            </span>
            {currentIndex < totalQuestions - 1 && <ArrowRight className="w-4 h-4" />}
          </button>
        </div>
      </div>
    </div>
  );
};
