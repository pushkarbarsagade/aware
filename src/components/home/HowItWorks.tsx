import React from 'react';
import { UserCheck, HelpCircle, BookOpen, RotateCcw, Award, ArrowRight } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

export const HowItWorks: React.FC = () => {
  const { t } = useLanguage();

  const steps = [
    {
      number: '01',
      title: t('step1Title'),
      desc: t('step1Desc'),
      icon: UserCheck,
      color: 'bg-amber-50 text-amber-700 border-amber-200',
    },
    {
      number: '02',
      title: t('step2Title'),
      desc: t('step2Desc'),
      icon: HelpCircle,
      color: 'bg-sky-50 text-sky-700 border-sky-200',
    },
    {
      number: '03',
      title: t('step3Title'),
      desc: t('step3Desc'),
      icon: BookOpen,
      color: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    },
    {
      number: '04',
      title: t('step4Title'),
      desc: t('step4Desc'),
      icon: RotateCcw,
      color: 'bg-violet-50 text-violet-700 border-violet-200',
    },
    {
      number: '05',
      title: t('step5Title'),
      desc: t('step5Desc'),
      icon: Award,
      color: 'bg-rose-50 text-rose-700 border-rose-200',
    },
  ];

  return (
    <section id="how-it-works" className="py-16 sm:py-24 bg-slate-50/70 border-t border-slate-200/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <span className="text-xs font-bold text-emerald-700 uppercase tracking-widest bg-emerald-100/70 px-3 py-1 rounded-full border border-emerald-200">
            {t('howItWorksTag')}
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight">
            {t('howItWorksTitle')}
          </h2>
          <p className="text-slate-600 text-base sm:text-lg">
            {t('howItWorksSubtitle')}
          </p>
        </div>

        {/* 5-Step Connected Flow */}
        <div className="relative">
          <div className="hidden lg:block absolute top-1/2 left-8 right-8 h-1 bg-slate-200 -translate-y-8 z-0" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 relative z-10">
            {steps.map((step, idx) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.number}
                  className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs hover:shadow-lg transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <span className="text-2xl font-black text-slate-300 tracking-tighter">
                        {step.number}
                      </span>
                      <div className={`w-12 h-12 rounded-2xl flex items-center justify-center border ${step.color} shadow-xs`}>
                        <Icon className="w-6 h-6" />
                      </div>
                    </div>

                    <h3 className="text-base font-bold text-slate-900 mb-2">
                      {step.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-slate-500 leading-relaxed font-normal">
                      {step.desc}
                    </p>
                  </div>

                  {idx < steps.length - 1 && (
                    <div className="mt-4 pt-3 border-t border-slate-100 flex items-center gap-1 text-[11px] font-bold text-slate-400">
                      <span>{t('nextStep')}</span>
                      <ArrowRight className="w-3 h-3" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
