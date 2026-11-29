import React, { useRef } from 'react';
import { Download, Award, Calendar, ShieldCheck, Printer } from 'lucide-react';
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
    ? isHi
      ? 'अवेयर सामुदायिक जागरूकता प्रमाण-पत्र'
      : 'AWARE COMMUNITY AWARENESS FELLOW'
    : topic?.badgeName || (isHi ? 'अवेयर जागरूकता प्रमाण-पत्र' : 'AWARE CERTIFIED PARTICIPANT');

  const goldAccent = '#D4AF37';
  const goldSoft = '#F3E5AB';

  const todayDate = new Date().toLocaleDateString(isHi ? 'hi-IN' : 'en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  // Client-side Canvas generator to download high-res Matte Black PNG certificate (No Emojis)
  const handleDownload = () => {
    const canvas = document.createElement('canvas');
    canvas.width = 1280;
    canvas.height = 840;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Matte black background
    ctx.fillStyle = '#111113';
    ctx.fillRect(0, 0, 1280, 840);

    // Subtle matte vignette
    const grad = ctx.createRadialGradient(640, 420, 100, 640, 420, 720);
    grad.addColorStop(0, 'rgba(38, 38, 42, 0.45)');
    grad.addColorStop(1, 'rgba(10, 10, 12, 0.95)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 1280, 840);

    // Outer double gold border
    ctx.strokeStyle = goldAccent;
    ctx.lineWidth = 4;
    ctx.strokeRect(32, 32, 1216, 776);

    ctx.strokeStyle = 'rgba(212, 175, 55, 0.45)';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(46, 46, 1188, 748);

    // Corner ornamental brackets
    const cornerSize = 26;
    ctx.strokeStyle = goldSoft;
    ctx.lineWidth = 3;
    const corners = [
      [32, 32, 1, 1],
      [1248, 32, -1, 1],
      [32, 808, 1, -1],
      [1248, 808, -1, -1],
    ];
    corners.forEach(([cx, cy, dx, dy]) => {
      ctx.beginPath();
      ctx.moveTo(cx, cy + dy * cornerSize);
      ctx.lineTo(cx, cy);
      ctx.lineTo(cx + dx * cornerSize, cy);
      ctx.stroke();
    });

    // Top geometric gold seal (No emojis)
    ctx.strokeStyle = goldAccent;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(640, 128, 38, 0, Math.PI * 2);
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(640, 128, 30, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(212, 175, 55, 0.5)';
    ctx.lineWidth = 1;
    ctx.stroke();

    // Monogram inside seal
    ctx.fillStyle = goldSoft;
    ctx.font = 'bold 24px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText('A', 640, 137);

    // Header
    ctx.fillStyle = goldAccent;
    ctx.font = 'bold 14px Georgia, serif';
    ctx.fillText(
      isHi ? 'अवेयर सामुदायिक सहभागिता कार्यक्रम' : 'AWARE • COMMUNITY ENGAGEMENT PROGRAM',
      640,
      198
    );

    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 42px Georgia, serif';
    ctx.fillText(
      isHi ? 'पूर्णता प्रमाण-पत्र' : 'CERTIFICATE OF COMPLETION',
      640,
      254
    );

    // Divider hairline
    ctx.strokeStyle = 'rgba(212, 175, 55, 0.5)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(390, 276);
    ctx.lineTo(890, 276);
    ctx.stroke();

    // Presented to
    ctx.fillStyle = '#A1A1AA';
    ctx.font = 'italic 19px Georgia, serif';
    ctx.fillText(
      isHi ? 'यह प्रमाण-पत्र सम्मानपूर्वक प्रदान किया जाता है' : 'This certificate is proudly presented to',
      640,
      332
    );

    // Participant Name
    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 46px Georgia, serif';
    ctx.fillText(participantName || (isHi ? 'सक्रिय प्रतिभागी' : 'Active Participant'), 640, 396);

    // Name underline
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.2)';
    ctx.beginPath();
    ctx.moveTo(340, 416);
    ctx.lineTo(940, 416);
    ctx.stroke();

    // Completion body
    ctx.fillStyle = '#D4D4D8';
    ctx.font = '19px Georgia, serif';
    ctx.fillText(
      isAllCompleted
        ? isHi
          ? 'तीनों अवेयर जागरूकता विषयों (पोषण, स्वास्थ्य एवं पर्यावरण) को सफलतापूर्वक पूर्ण करने हेतु'
          : 'For completing all three AWARE public literacy tracks (Nutrition, Physiology & Environment)'
        : isHi
        ? `${topic?.title || 'जागरूकता'} विषय का पूर्व-परीक्षण, शिक्षण एवं पुनः परीक्षण पूर्ण करने हेतु`
        : `For completing the ${topic?.title || 'Awareness'} Pre-Test, Learning & Post-Test Cycle`,
      640,
      472
    );

    // Track Title Box
    ctx.fillStyle = '#18181B';
    ctx.strokeStyle = goldAccent;
    ctx.lineWidth = 1.5;
    ctx.fillRect(320, 512, 640, 56);
    ctx.strokeRect(320, 512, 640, 56);

    ctx.fillStyle = goldSoft;
    ctx.font = 'bold 20px Georgia, serif';
    ctx.fillText(badgeTitle.toUpperCase(), 640, 547);

    // Performance & Footer
    ctx.fillStyle = '#A1A1AA';
    ctx.font = '15px sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText(isHi ? `जारी दिनांक: ${todayDate}` : `Issued: ${todayDate}`, 96, 706);
    ctx.fillText('Verification ID: AWARE-CEP-2026', 96, 732);

    ctx.textAlign = 'right';
    if (singleStats) {
      const scoreText =
        singleStats.improvement >= 0
          ? isHi
            ? `पोस्ट-टेस्ट: ${singleStats.afterPct}% (+${singleStats.improvement}% सुधार)`
            : `Post-Test Score: ${singleStats.afterPct}% (+${singleStats.improvement}% Growth)`
          : isHi
          ? `पोस्ट-टेस्ट पूर्ण: ${singleStats.afterPct}%`
          : `Assessment Completed • Score: ${singleStats.afterPct}%`;
      ctx.fillText(scoreText, 1184, 706);
    } else if (isAllCompleted) {
      ctx.fillText(
        isHi ? 'सभी 3 जागरूकता ट्रैक पूर्ण' : '3 of 3 Awareness Tracks Completed',
        1184,
        706
      );
    }
    ctx.fillStyle = goldSoft;
    ctx.fillText('AWARE Academic & Community Initiative', 1184, 732);

    // Download
    const link = document.createElement('a');
    link.download = `AWARE-Certificate-${(participantName || 'Participant').replace(/\s+/g, '-')}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="w-full max-w-2xl mx-auto space-y-5">
      {/* Matte Black Professional Certificate Card (No Emojis) */}
      <div
        ref={badgeRef}
        className="relative overflow-hidden rounded-2xl p-6 sm:p-10 text-center bg-[#111113] text-white shadow-2xl border-2"
        style={{
          borderColor: goldAccent,
          boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.7)',
        }}
      >
        {/* Inner hairline gold border */}
        <div
          className="border p-6 sm:p-8 rounded-xl relative"
          style={{ borderColor: 'rgba(212, 175, 55, 0.4)' }}
        >
          {/* Formal Vector Seal (No Emoji) */}
          <div className="inline-flex items-center justify-center mb-5">
            <div
              className="w-16 h-16 rounded-full flex items-center justify-center border-2 bg-[#18181B]"
              style={{ borderColor: goldAccent }}
            >
              <Award className="w-8 h-8" style={{ color: goldSoft }} />
            </div>
          </div>

          {/* Formal Header */}
          <div className="space-y-1.5 mb-5">
            <span
              className="text-[11px] font-bold uppercase tracking-[0.22em] block"
              style={{ color: goldAccent }}
            >
              {isHi ? 'अवेयर • सामुदायिक सहभागिता कार्यक्रम' : 'AWARE • COMMUNITY ENGAGEMENT PROGRAM'}
            </span>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-white tracking-wide">
              {isHi ? 'पूर्णता प्रमाण-पत्र' : 'CERTIFICATE OF COMPLETION'}
            </h2>
            <div className="w-32 h-px mx-auto mt-2" style={{ backgroundColor: 'rgba(212, 175, 55, 0.5)' }} />
          </div>

          {/* Participant Name */}
          <div className="my-6 py-4 px-5 rounded-xl bg-[#18181B] border border-zinc-800">
            <p className="text-xs font-serif italic text-zinc-400">
              {isHi ? 'यह प्रमाण-पत्र सम्मानपूर्वक प्रदान किया जाता है' : 'This certificate is proudly presented to'}
            </p>
            <p className="text-2xl sm:text-3xl font-serif font-bold text-white tracking-wide mt-1">
              {participantName || (isHi ? 'अवेयर प्रतिभागी' : 'AWARE Participant')}
            </p>
          </div>

          <p className="text-xs sm:text-sm text-zinc-300 max-w-lg mx-auto leading-relaxed font-serif">
            {isHi
              ? `${topic?.title || 'जागरूकता'} विषय के संवादात्मक पूर्व-परीक्षण, वैज्ञानिक व्याख्या और पुनः परीक्षण मूल्यांकन को सफलतापूर्वक पूर्ण करने के उपलक्ष्य में।`
              : `For completing the ${topic?.title || 'Awareness'} interactive diagnostic assessment, personalized learning review, and post-test evaluation.`}
          </p>

          {/* Formal Credential Title Pill */}
          <div
            className="mt-5 inline-block px-5 py-2 rounded-lg bg-[#18181B] border text-xs font-bold tracking-widest uppercase"
            style={{ borderColor: goldAccent, color: goldSoft }}
          >
            {badgeTitle}
          </div>

          {/* Stats Summary Pill */}
          {singleStats && (
            <div className="mt-5 flex flex-wrap items-center justify-center gap-4 px-4 py-2 rounded-lg bg-zinc-900/90 border border-zinc-800 text-xs">
              <div>
                <span className="text-zinc-400">{isHi ? 'पूर्व: ' : 'Pre-Test: '}</span>
                <strong className="text-zinc-200">{singleStats.beforePct}%</strong>
              </div>
              <span className="text-zinc-600">|</span>
              <div>
                <span className="text-zinc-400">{isHi ? 'पुनः परीक्षण: ' : 'Post-Test: '}</span>
                <strong className="text-white">{singleStats.afterPct}%</strong>
              </div>
              {singleStats.improvement >= 0 && (
                <>
                  <span className="text-zinc-600">|</span>
                  <div>
                    <span className="text-zinc-400">{isHi ? 'वृद्धि: ' : 'Growth: '}</span>
                    <strong style={{ color: goldSoft }}>+{singleStats.improvement}%</strong>
                  </div>
                </>
              )}
            </div>
          )}

          {/* Footer timestamp */}
          <div className="mt-7 pt-4 border-t border-zinc-800 flex items-center justify-between text-[11px] text-zinc-400">
            <div className="flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5" style={{ color: goldAccent }} />
              <span>{todayDate}</span>
            </div>
            <div className="flex items-center gap-1.5" style={{ color: goldSoft }}>
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>{isHi ? 'सत्यापित पूर्णता' : 'Verified Credential'}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Action Buttons: Download and Print */}
      <div className="flex flex-col sm:flex-row gap-3">
        <button
          onClick={handleDownload}
          className="flex-1 flex items-center justify-center gap-2.5 py-3.5 px-6 rounded-2xl font-bold text-sm bg-zinc-900 hover:bg-black text-amber-200 border border-amber-500/40 shadow-lg transition-all duration-200 hover:scale-[1.01] active:scale-[0.99]"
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
