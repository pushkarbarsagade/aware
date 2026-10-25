import React from 'react';
import { Layers, HelpCircle, Target } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

export const StatsSection: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section className="py-6 sm:py-8 border-y border-slate-200/70 bg-white/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {/* Stat 1 */}
          <div className="group p-6 rounded-2xl bg-white border border-slate-200/80 shadow-xs hover:shadow-md transition-all duration-300 flex items-center gap-5">
            <div className="w-14 h-14 rounded-2xl bg-orange-50 text-orange-600 flex items-center justify-center font-black text-2xl group-hover:scale-110 transition-transform">
              <Layers className="w-7 h-7" />
            </div>
            <div>
              <div className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
                03
              </div>
              <p className="text-sm font-bold text-slate-700">{t('statTopics')}</p>
              <p className="text-xs text-slate-400">{t('statTopicsSub')}</p>
            </div>
          </div>

          {/* Stat 2 */}
          <div className="group p-6 rounded-2xl bg-white border border-slate-200/80 shadow-xs hover:shadow-md transition-all duration-300 flex items-center gap-5">
            <div className="w-14 h-14 rounded-2xl bg-sky-50 text-sky-600 flex items-center justify-center font-black text-2xl group-hover:scale-110 transition-transform">
              <HelpCircle className="w-7 h-7" />
            </div>
            <div>
              <div className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
                18+
              </div>
              <p className="text-sm font-bold text-slate-700">{t('statQuestions')}</p>
              <p className="text-xs text-slate-400">{t('statQuestionsSub')}</p>
            </div>
          </div>

          {/* Stat 3 */}
          <div className="group p-6 rounded-2xl bg-white border border-slate-200/80 shadow-xs hover:shadow-md transition-all duration-300 flex items-center gap-5">
            <div className="w-14 h-14 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-black text-2xl group-hover:scale-110 transition-transform">
              <Target className="w-7 h-7" />
            </div>
            <div>
              <div className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
                01
              </div>
              <p className="text-sm font-bold text-slate-700">{t('statGoal')}</p>
              <p className="text-xs text-slate-400">{t('statGoalSub')}</p>
            </div>
          </div>
        </div>

        {/* Live Community Impact Proof Bar */}
        <div className="mt-4 p-3.5 rounded-2xl bg-slate-900 text-white flex flex-col sm:flex-row items-center justify-between gap-3 text-xs shadow-sm">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
            <span className="font-bold">
              {t('communityFeedback')}:
            </span>
            <span className="text-slate-300">
              128 Verified Participants • 5 Colleges & Cohorts • Aug 25 – Present
            </span>
          </div>
          <div className="flex items-center gap-3 text-emerald-400 font-bold">
            <span>+32.2% Measured Knowledge Growth</span>
            <span className="text-slate-600 hidden sm:inline">•</span>
            <span className="text-amber-400">★ 4.8 / 5.0 Rating</span>
          </div>
        </div>
      </div>
    </section>
  );
};
