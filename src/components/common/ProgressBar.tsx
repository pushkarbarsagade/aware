import React from 'react';
import { Check } from 'lucide-react';
import { JourneyStep, TopicConfig } from '../../types';
import { useLanguage } from '../../context/LanguageContext';

interface ProgressBarProps {
  currentStep: JourneyStep;
  topic: TopicConfig;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({ currentStep, topic }) => {
  const { t } = useLanguage();

  const getStepIndex = (step: JourneyStep): number => {
    switch (step) {
      case 'profile': return 0;
      case 'pretest': return 1;
      case 'preresult': return 2;
      case 'learn': return 3;
      case 'activity': return 4;
      case 'posttest': return 5;
      case 'finalresult':
      case 'feedback':
      case 'thankyou':
      case 'allcompleted': return 6;
      default: return 0;
    }
  };

  const currentIndex = getStepIndex(currentStep);
  const totalStages = 7;
  const progressPct = Math.round(((currentIndex + 1) / totalStages) * 100);

  // Simplified steps for the main visible progress bar
  const mainSteps = [
    { id: 0, label: t('stepProfile'), activeWhen: ['profile'] },
    { id: 1, label: t('stepPreTest'), activeWhen: ['pretest', 'preresult'] },
    { id: 2, label: t('stepLearn'), activeWhen: ['learn', 'activity'] },
    { id: 3, label: t('stepRetest'), activeWhen: ['posttest'] },
    { id: 4, label: t('stepResults'), activeWhen: ['finalresult', 'feedback', 'thankyou', 'allcompleted'] },
  ];

  const currentMainIndex = mainSteps.findIndex((s) => s.activeWhen.includes(currentStep));

  return (
    <div className="w-full bg-white/95 backdrop-blur-md border-b border-slate-200 sticky top-16 sm:top-20 z-30 py-2.5 px-4 sm:px-8 shadow-xs">
      <div className="max-w-4xl mx-auto">
        {/* Desktop Step Flow */}
        <div className="hidden sm:flex items-center justify-between">
          {mainSteps.map((step, idx) => {
            const isCompleted = currentMainIndex > idx;
            const isCurrent = currentMainIndex === idx;

            return (
              <React.Fragment key={step.id}>
                <div className="flex items-center gap-2.5">
                  <div
                    className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-all duration-300 ${
                      isCompleted
                        ? 'bg-emerald-600 text-white'
                        : isCurrent
                        ? 'ring-4 ring-slate-100 text-white'
                        : 'bg-slate-100 text-slate-400 border border-slate-200'
                    }`}
                    style={{
                      backgroundColor: isCurrent ? topic.theme.primary : isCompleted ? '#059669' : undefined,
                    }}
                  >
                    {isCompleted ? <Check className="w-3.5 h-3.5 stroke-[3]" /> : idx + 1}
                  </div>
                  <span
                    className={`text-xs font-semibold tracking-wide transition-colors ${
                      isCurrent
                        ? 'text-slate-900 font-bold'
                        : isCompleted
                        ? 'text-emerald-700'
                        : 'text-slate-400'
                    }`}
                  >
                    {step.label}
                  </span>
                </div>

                {idx < mainSteps.length - 1 && (
                  <div
                    className={`h-[2px] flex-1 mx-3 rounded-full transition-colors duration-300 ${
                      idx < currentMainIndex ? 'bg-emerald-500' : 'bg-slate-200'
                    }`}
                  />
                )}
              </React.Fragment>
            );
          })}
        </div>

        {/* Mobile Compact Progress Bar */}
        <div className="sm:hidden flex flex-col gap-1.5">
          <div className="flex items-center justify-between text-xs">
            <span className="font-semibold text-slate-700 flex items-center gap-1.5">
              <span>{topic.emoji}</span>
              <span>{topic.shortTitle}</span>
              <span className="text-slate-400 font-normal">•</span>
              <span className="text-slate-900 font-bold">
                {mainSteps[currentMainIndex]?.label || 'Awareness Journey'}
              </span>
            </span>
            <span className="font-bold text-slate-600">
              {progressPct}%
            </span>
          </div>
          <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-400 ease-out"
              style={{
                width: `${progressPct}%`,
                backgroundColor: topic.theme.primary,
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};
