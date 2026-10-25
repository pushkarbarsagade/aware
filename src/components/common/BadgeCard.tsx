import React, { useRef } from 'react';
import { Download, CheckCircle2, Calendar, ShieldCheck, Printer } from 'lucide-react';
import { TopicConfig } from '../../types';
import { useLanguage } from '../../context/LanguageContext';

interface BadgeCardProps {
  topic?: TopicConfig;
  participantName: string;
  isAllCompleted?: boolean;
  scoreComparison?: {
    nutrition?: { before: number; after: number; improvement: number };
    health?: { before: number; after: number; improvement: number };
    eco?: { before: number; after: number; improvement: number };
  };
  singleStats?: {
    beforePct: number;
    afterPct: number;
    improvement: number;
  };
}

export const BadgeCard: React.FC<BadgeCardProps> = ({
  topic,
  participantName,
  isAllCompleted = false,
  singleStats,
}) => {
  const { t, language } = useLanguage();
  const isHi = language === 'hi';
  const badgeRef = useRef<HTMLDivElement>(null);

  const badgeTitle = isAllCompleted
    ? (isHi ? 'अवेयर सामुदायिक जागरूकता अन्वेषक' : 'AWARE COMMUNITY AWARENESS EXPLORER')
    : topic?.badgeName || (isHi ? 'अवेयर अन्वेषक' : 'AWARE EXPLORER');

  const badgeThemeColor = isAllCompleted
    ? '#D97706' // Gold/Amber
    : topic?.theme.primary || '#059669';

  const todayDate = new Date().toLocaleDateString(isHi ? 'hi-IN' : 'en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  // Client-side Canvas generator to download high-res PNG certificate
  const handleDownload = () => {
    const canvas = document.createElement('canvas');
    canvas.width = 1200;
    canvas.height = 760;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Background gradient
    const bgGrad = ctx.createLinearGradient(0, 0, 1200, 760);
    bgGrad.addColorStop(0, '#0F172A');
    bgGrad.addColorStop(1, '#1E293B');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, 1200, 760);

    // Decorative outer gold/theme border
    ctx.strokeStyle = badgeThemeColor;
    ctx.lineWidth = 12;
    ctx.strokeRect(30, 30, 1140, 700);

    // Inner thin border
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.15)';
    ctx.lineWidth = 2;
    ctx.strokeRect(46, 46, 1108, 668);

    // Header badge tag
    ctx.fillStyle = badgeThemeColor;
    ctx.beginPath();
    ctx.arc(600, 130, 44, 0, Math.PI * 2);
    ctx.fill();

    // Star icon inside
    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 36px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(isAllCompleted ? '🏆' : topic?.emoji || '⭐', 600, 142);

    // Organization Header
    ctx.fillStyle = 'rgba(255, 255, 255, 0.7)';
    ctx.font = 'bold 15px sans-serif';
    ctx.fillText(isHi ? 'अवेयर शैक्षणिक पहल' : 'AWARE EDUCATIONAL INITIATIVE', 600, 205);

    // Platform Name
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '800 48px sans-serif';
    ctx.fillText('AWARE', 600, 260);

    ctx.fillStyle = badgeThemeColor;
    ctx.font = '600 18px sans-serif';
    ctx.fillText('Learn. Question. Understand.', 600, 290);

    // Awarded To Text
    ctx.fillStyle = 'rgba(255, 255, 255, 0.75)';
    ctx.font = '400 18px sans-serif';
    ctx.fillText(
      isHi
        ? 'यह डिजिटल जागरूकता प्रमाण-पत्र सम्मानपूर्वक प्रदान किया जाता है'
        : 'This digital awareness credential is proudly awarded to',
      600,
      345
    );

    // Participant Name
    ctx.fillStyle = '#F8FAFC';
    ctx.font = 'bold 44px sans-serif';
    ctx.fillText(participantName || (isHi ? 'सक्रिय शिक्षार्थी' : 'Active Participant'), 600, 405);

    // Subtitle description
    ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
    ctx.font = '500 20px sans-serif';
    ctx.fillText(
      isAllCompleted
        ? (isHi ? 'तीनों अवेयर ज्ञान ट्रैक को विशिष्टता के साथ सफलतापूर्वक पूरा करने के उपलक्ष्य में' : 'For successfully completing all three AWARE knowledge tracks with distinction')
        : (isHi ? `${topic?.title || 'जागरूकता'} ज्ञान यात्रा को सफलतापूर्वक पूरा करने के उपलक्ष्य में` : `For successfully completing the ${topic?.title || 'Awareness'} Knowledge Journey`),
      600,
      455
    );

    // Badge Title Pill
    ctx.fillStyle = 'rgba(255, 255, 255, 0.08)';
    ctx.roundRect?.(300, 495, 600, 60, 12);
    ctx.fill();
    ctx.strokeStyle = badgeThemeColor;
    ctx.lineWidth = 2;
    ctx.roundRect?.(300, 495, 600, 60, 12);
    ctx.stroke();

    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 22px sans-serif';
    ctx.fillText(badgeTitle, 600, 533);

    // Footer stats & date
    ctx.fillStyle = 'rgba(255, 255, 255, 0.6)';
    ctx.font = '14px sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText(isHi ? `दिनांक: ${todayDate}` : `Issued: ${todayDate}`, 90, 665);
    ctx.fillText(isHi ? 'सत्यापन आईडी: AWARE-VERIFIED' : 'Credential Verification ID: AWARE-VERIFIED', 90, 688);

    ctx.textAlign = 'right';
    if (singleStats) {
      ctx.fillText(
        isHi
          ? `ज्ञान वृद्धि: +${singleStats.improvement > 0 ? singleStats.improvement : 0} प्रतिशत अंक`
          : `Awareness Growth: +${singleStats.improvement > 0 ? singleStats.improvement : 0} percentage points`,
        1110,
        665
      );
    } else if (isAllCompleted) {
      ctx.fillText(
        isHi
          ? '3 में से 3 जागरूकता ट्रैक पूर्ण (पोषण • स्वास्थ्य • पर्यावरण)'
          : 'Completed 3 of 3 Awareness Modules (Food • Health • Environment)',
        1110,
        665
      );
    }
    ctx.fillText(isHi ? 'प्रमाणित: अवेयर अकादमिक परिषद' : 'Certified: AWARE Academic Council', 1110, 688);

    // Export & Download
    const link = document.createElement('a');
    link.download = `AWARE-${badgeTitle.replace(/\s+/g, '-')}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="w-full max-w-xl mx-auto space-y-4">
      {/* Badge Visual Card */}
      <div
        ref={badgeRef}
        className="relative overflow-hidden rounded-3xl p-7 sm:p-9 text-center border shadow-xl transition-all"
        style={{
          background: isAllCompleted
            ? 'linear-gradient(135deg, #18181B 0%, #27272A 100%)'
            : 'linear-gradient(135deg, #0F172A 0%, #1E293B 100%)',
          borderColor: badgeThemeColor,
          boxShadow: `0 20px 40px -15px ${badgeThemeColor}35`,
        }}
      >
        {/* Decorative corner glows */}
        <div
          className="absolute -top-24 -left-24 w-48 h-48 rounded-full blur-3xl opacity-30 pointer-events-none"
          style={{ backgroundColor: badgeThemeColor }}
        />
        <div
          className="absolute -bottom-24 -right-24 w-48 h-48 rounded-full blur-3xl opacity-20 pointer-events-none"
          style={{ backgroundColor: badgeThemeColor }}
        />

        {/* Certificate Badge Symbol */}
        <div className="relative inline-flex items-center justify-center mb-5">
          <div
            className="w-20 h-20 sm:w-24 sm:h-24 rounded-full flex items-center justify-center text-3xl sm:text-4xl shadow-inner border-2 animate-bounce-short"
            style={{
              backgroundColor: `${badgeThemeColor}20`,
              borderColor: badgeThemeColor,
            }}
          >
            <span>{isAllCompleted ? '🏆' : topic?.emoji || '🌟'}</span>
          </div>
          <div
            className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full flex items-center justify-center text-white text-xs font-bold shadow-md"
            style={{ backgroundColor: badgeThemeColor }}
          >
            <CheckCircle2 className="w-4 h-4" />
          </div>
        </div>

        {/* Header Metadata */}
        <div className="space-y-1 mb-4">
          <span className="text-[11px] font-bold uppercase tracking-widest text-slate-400">
            {isHi ? 'अवेयर सत्यापित प्रमाण-पत्र' : 'AWARE Verified Credential'}
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
            {badgeTitle}
          </h2>
          <p className="text-xs font-semibold" style={{ color: badgeThemeColor }}>
            Learn. Question. Understand.
          </p>
        </div>

        {/* Participant Name */}
        <div className="my-5 py-3 px-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm">
          <p className="text-xs text-slate-400">{isHi ? 'प्रतिभागी को प्रदान किया गया' : 'Awarded to Participant'}</p>
          <p className="text-xl sm:text-2xl font-bold text-white tracking-wide mt-0.5">
            {participantName || (isHi ? 'अवेयर शिक्षार्थी' : 'AWARE Participant')}
          </p>
        </div>

        <p className="text-xs sm:text-sm text-slate-300 max-w-md mx-auto leading-relaxed">
          {isHi
            ? 'अवेयर संवादात्मक शिक्षण मूल्यांकन, पुनः परीक्षण सत्यापन और सामुदायिक फीडबैक चक्र को सफलतापूर्वक पूरा किया।'
            : 'Completed the AWARE interactive learning assessment, post-test verification, and community feedback cycle.'}
        </p>

        {/* Stats Summary Pill */}
        {singleStats && (
          <div className="mt-5 inline-flex items-center gap-4 px-4 py-2 rounded-xl bg-slate-800/80 border border-slate-700/80 text-xs">
            <div>
              <span className="text-slate-400">{isHi ? 'पहले: ' : 'Before: '}</span>
              <strong className="text-slate-200">{singleStats.beforePct}%</strong>
            </div>
            <div className="text-slate-600">→</div>
            <div>
              <span className="text-slate-400">{isHi ? 'बाद में: ' : 'After: '}</span>
              <strong className="text-emerald-400">{singleStats.afterPct}%</strong>
            </div>
            <div className="text-slate-600">|</div>
            <div>
              <span className="text-slate-400">{isHi ? 'वृद्धि: ' : 'Growth: '}</span>
              <strong style={{ color: badgeThemeColor }}>+{singleStats.improvement}%</strong>
            </div>
          </div>
        )}

        {/* Footer timestamp */}
        <div className="mt-6 pt-4 border-t border-slate-800/80 flex items-center justify-between text-[11px] text-slate-400">
          <div className="flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5" />
            <span>{todayDate}</span>
          </div>
          <div className="flex items-center gap-1.5 text-emerald-400">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>{isHi ? 'सत्यापित पूर्णता' : 'Verified Completion'}</span>
          </div>
        </div>
      </div>

      {/* Action Buttons: Download and Print */}
      <div className="flex flex-col sm:flex-row gap-3">
        <button
          onClick={handleDownload}
          className="flex-1 flex items-center justify-center gap-2.5 py-3.5 px-6 rounded-2xl font-bold text-sm text-white shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-[1.01] active:scale-[0.99]"
          style={{ backgroundColor: badgeThemeColor }}
        >
          <Download className="w-4 h-4" />
          <span>{t('downloadCert')}</span>
        </button>

        <button
          onClick={handlePrint}
          className="py-3.5 px-5 rounded-2xl font-semibold text-sm bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 transition-colors flex items-center justify-center gap-2 shadow-xs"
        >
          <Printer className="w-4 h-4 text-slate-500" />
          <span>{t('print')}</span>
        </button>
      </div>
    </div>
  );
};
