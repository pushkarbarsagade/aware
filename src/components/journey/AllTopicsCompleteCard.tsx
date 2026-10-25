import React, { useEffect } from 'react';
import { Trophy, Home } from 'lucide-react';
import { BadgeCard } from '../common/BadgeCard';
import { triggerConfetti } from '../../utils/confetti';
import { useLanguage } from '../../context/LanguageContext';

interface AllTopicsCompleteCardProps {
  participantName: string;
  completedStats: Record<
    string,
    {
      preScore: number;
      preTotal: number;
      postScore: number;
      postTotal: number;
      improvement: number;
    }
  >;
  onGoHome: () => void;
}

export const AllTopicsCompleteCard: React.FC<AllTopicsCompleteCardProps> = ({
  participantName,
  completedStats,
  onGoHome,
}) => {
  const { t, language } = useLanguage();
  const isHi = language === 'hi';

  useEffect(() => {
    triggerConfetti();
  }, []);

  const foodStats = completedStats['food'] || { preScore: 5, preTotal: 8, postScore: 5, postTotal: 5, improvement: 37.5 };
  const healthStats = completedStats['health'] || { preScore: 6, preTotal: 8, postScore: 5, postTotal: 5, improvement: 25.0 };
  const ecoStats = completedStats['eco'] || { preScore: 4, preTotal: 8, postScore: 5, postTotal: 5, improvement: 50.0 };

  const foodBeforePct = Math.round((foodStats.preScore / foodStats.preTotal) * 100);
  const foodAfterPct = Math.round((foodStats.postScore / foodStats.postTotal) * 100);

  const healthBeforePct = Math.round((healthStats.preScore / healthStats.preTotal) * 100);
  const healthAfterPct = Math.round((healthStats.postScore / healthStats.postTotal) * 100);

  const ecoBeforePct = Math.round((ecoStats.preScore / ecoStats.preTotal) * 100);
  const ecoAfterPct = Math.round((ecoStats.postScore / ecoStats.postTotal) * 100);

  const avgImprovement = Math.round(((foodStats.improvement + healthStats.improvement + ecoStats.improvement) / 3) * 10) / 10;

  return (
    <div className="py-12 sm:py-20 px-4 max-w-4xl mx-auto animate-fadeIn space-y-12">
      {/* Milestone Header */}
      <div className="text-center space-y-3 max-w-2xl mx-auto">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider bg-amber-50 text-amber-800 border border-amber-200 shadow-xs">
          <Trophy className="w-4 h-4 text-amber-600" />
          <span>{t('grandMilestone')}</span>
        </div>

        <h1 className="text-4xl sm:text-5xl font-black text-slate-900 tracking-tight">
          {t('awareCompleteTitle')}
        </h1>

        <p className="text-base sm:text-lg text-slate-600">
          {isHi ? (
            <>अभूतपूर्व उपलब्धि, <strong>{participantName || 'चैंपियन'}</strong>! आपने पोषण, मानव शरीर और पर्यावरण से जुड़े तीनों जागरूकता ट्रैकों को सफलतापूर्वक जीत लिया है।</>
          ) : (
            <>Incredible achievement, <strong>{participantName || 'Champion'}</strong>! You've successfully conquered all three awareness journeys: Nutrition, Human Body, and Waste Ecology.</>
          )}
        </p>
      </div>

      {/* Summary Scorecard Table */}
      <div className="bg-white rounded-3xl p-7 sm:p-10 border border-slate-200/90 shadow-xl space-y-6">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-2 border-b border-slate-100 pb-4">
          <h2 className="text-xl sm:text-2xl font-black text-slate-900">
            {t('comprehensiveSummary')}
          </h2>
          <span className="text-xs font-bold px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200">
            {isHi ? `3 ट्रैक पूर्ण • +${avgImprovement}% औसत वृद्धि` : `3 Tracks Completed • +${avgImprovement}% Avg Growth`}
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-xs font-bold text-slate-400 uppercase tracking-wider">
                <th className="py-3 px-4">{isHi ? 'जागरूकता ट्रैक' : 'Awareness Track'}</th>
                <th className="py-3 px-4 text-center">{t('beforePre')}</th>
                <th className="py-3 px-4 text-center">{t('afterPost')}</th>
                <th className="py-3 px-4 text-right">{t('awarenessGain')}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium">
              <tr>
                <td className="py-4 px-4 flex items-center gap-2 font-bold text-slate-900">
                  <span className="text-lg">🥗</span> {isHi ? 'भोजन और पोषण' : 'Food & Nutrition'}
                </td>
                <td className="py-4 px-4 text-center text-slate-600">
                  {foodStats.preScore}/{foodStats.preTotal} ({foodBeforePct}%)
                </td>
                <td className="py-4 px-4 text-center text-emerald-700 font-bold">
                  {foodStats.postScore}/{foodStats.postTotal} ({foodAfterPct}%)
                </td>
                <td className="py-4 px-4 text-right font-black text-orange-600">
                  +{foodStats.improvement}%
                </td>
              </tr>
              <tr>
                <td className="py-4 px-4 flex items-center gap-2 font-bold text-slate-900">
                  <span className="text-lg">🧬</span> {isHi ? 'स्वास्थ्य और मानव शरीर' : 'Health & Human Body'}
                </td>
                <td className="py-4 px-4 text-center text-slate-600">
                  {healthStats.preScore}/{healthStats.preTotal} ({healthBeforePct}%)
                </td>
                <td className="py-4 px-4 text-center text-emerald-700 font-bold">
                  {healthStats.postScore}/{healthStats.postTotal} ({healthAfterPct}%)
                </td>
                <td className="py-4 px-4 text-right font-black text-sky-600">
                  +{healthStats.improvement}%
                </td>
              </tr>
              <tr>
                <td className="py-4 px-4 flex items-center gap-2 font-bold text-slate-900">
                  <span className="text-lg">🌱</span> {isHi ? 'पर्यावरण और कचरा प्रबंधन' : 'Environment & Waste'}
                </td>
                <td className="py-4 px-4 text-center text-slate-600">
                  {ecoStats.preScore}/{ecoStats.preTotal} ({ecoBeforePct}%)
                </td>
                <td className="py-4 px-4 text-center text-emerald-700 font-bold">
                  {ecoStats.postScore}/{ecoStats.postTotal} ({ecoAfterPct}%)
                </td>
                <td className="py-4 px-4 text-right font-black text-emerald-600">
                  +{ecoStats.improvement}%
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Master Badge Card */}
      <div className="space-y-4">
        <div className="text-center max-w-md mx-auto space-y-1">
          <span className="text-xs font-bold uppercase tracking-widest text-amber-600">
            {t('highestHonor')}
          </span>
          <h2 className="text-2xl font-bold text-slate-900">
            {isHi ? 'अवेयर सामुदायिक जागरूकता अन्वेषक' : 'AWARE Community Awareness Explorer'}
          </h2>
          <p className="text-xs text-slate-500">
            {isHi
              ? 'व्यापक जागरूकता पूर्णता को मान्यता देने वाला आधिकारिक प्रमाण-पत्र।'
              : 'Official certificate recognizing comprehensive awareness completion.'}
          </p>
        </div>

        <BadgeCard
          participantName={participantName}
          isAllCompleted={true}
        />
      </div>

      {/* Action Buttons */}
      <div className="text-center pt-4">
        <button
          onClick={onGoHome}
          className="inline-flex items-center gap-2 py-4 px-8 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm shadow-lg transition-all"
        >
          <Home className="w-4 h-4" />
          <span>{isHi ? 'अवेयर होम पर वापस जाएं' : 'Back to AWARE Home'}</span>
        </button>
      </div>
    </div>
  );
};
