import React, { useRef } from 'react';
import { Download, Award, ShieldCheck, Printer } from 'lucide-react';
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

function wrapCanvasText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number
): number {
  const words = text.split(' ');
  let line = '';
  let currentY = y;

  for (let i = 0; i < words.length; i++) {
    const testLine = line ? `${line} ${words[i]}` : words[i];
    const metrics = ctx.measureText(testLine);
    if (metrics.width > maxWidth && line) {
      ctx.fillText(line, x, currentY);
      line = words[i];
      currentY += lineHeight;
    } else {
      line = testLine;
    }
  }
  if (line) {
    ctx.fillText(line, x, currentY);
    currentY += lineHeight;
  }
  return currentY;
}

export const BadgeCard: React.FC<BadgeCardProps> = ({
  topic,
  participantName,
  isAllCompleted = false,
  singleStats,
}) => {
  const { language } = useLanguage();
  const isHi = language === 'hi';
  const badgeRef = useRef<HTMLDivElement>(null);

  const selectedTopicName = isAllCompleted
    ? isHi
      ? 'पोषण, स्वास्थ्य और पर्यावरण साक्षरता (सभी 3 मॉड्यूल)'
      : 'Food & Nutrition, Health & Human Body, and Environment & Waste'
    : topic?.title || (isHi ? 'सामुदायिक जागरूकता मॉड्यूल' : 'Community Awareness Module');

  const badgeTitle = isAllCompleted
    ? isHi
      ? 'अवेयर सामुदायिक जागरूकता फेलो'
      : 'AWARE COMMUNITY AWARENESS FELLOW'
    : topic?.badgeName || (isHi ? 'अवेयर प्रमाणित प्रतिभागी' : 'AWARE CERTIFIED PARTICIPANT');

  const appreciationCopy = isHi
    ? `AWARE (पब्लिक हेल्थ, न्यूट्रिशन एंड एनवायर्नमेंटल लिटरेसी इनिशिएटिव) "${selectedTopicName}" विषय में आपके सक्रिय योगदान, पूर्व-मूल्यांकन और पोस्ट-टेस्ट पूरा करने के लिए आपका हार्दिक धन्यवाद करता है।`
    : `AWARE extends its sincere appreciation for your thoughtful participation and completion of the "${selectedTopicName}" learning track, including the baseline pre-test, guided insights, and post-assessment.`;

  const todayDate = new Date().toLocaleDateString(isHi ? 'hi-IN' : 'en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  const certId = `AWARE-${new Date().getFullYear()}-${Math.abs(
    participantName.split('').reduce((acc, ch) => acc * 31 + ch.charCodeAt(0), 7)
  )
    .toString()
    .slice(0, 5)
    .padStart(5, '0')}`;

  // High-resolution A4 Landscape (1754x1240 @ 150 DPI) Matte Black PNG generator (Zero Emojis)
  const handleDownload = () => {
    const canvas = document.createElement('canvas');
    const W = 1754;
    const H = 1240;
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const gold = '#D4AF37';
    const goldSoft = '#F3E5AB';
    const goldMuted = 'rgba(212, 175, 55, 0.35)';

    // Matte black base
    ctx.fillStyle = '#111113';
    ctx.fillRect(0, 0, W, H);

    // Subtle matte radial vignette
    const grad = ctx.createRadialGradient(W / 2, H / 2, 140, W / 2, H / 2, 980);
    grad.addColorStop(0, 'rgba(34, 34, 40, 0.85)');
    grad.addColorStop(1, 'rgba(10, 10, 12, 0.96)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);

    // Outer & inner luxury borders
    ctx.strokeStyle = gold;
    ctx.lineWidth = 4;
    ctx.strokeRect(48, 48, W - 96, H - 96);

    ctx.strokeStyle = goldMuted;
    ctx.lineWidth = 1.5;
    ctx.strokeRect(66, 66, W - 132, H - 132);

    // Ornamental corner brackets
    const drawCorner = (cx: number, cy: number, dx: number, dy: number) => {
      ctx.strokeStyle = gold;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(cx, cy + dy * 48);
      ctx.lineTo(cx, cy);
      ctx.lineTo(cx + dx * 48, cy);
      ctx.stroke();

      ctx.fillStyle = gold;
      ctx.fillRect(cx + dx * 10 - 3, cy + dy * 10 - 3, 6, 6);
    };
    drawCorner(84, 84, 1, 1);
    drawCorner(W - 84, 84, -1, 1);
    drawCorner(84, H - 84, 1, -1);
    drawCorner(W - 84, H - 84, -1, -1);

    // Top AWARE Crest
    ctx.beginPath();
    ctx.arc(W / 2, 162, 42, 0, Math.PI * 2);
    ctx.fillStyle = '#1A1A1E';
    ctx.fill();
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = gold;
    ctx.stroke();

    ctx.fillStyle = gold;
    ctx.font = 'bold 34px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('A', W / 2, 164);

    // Brand Header
    ctx.textBaseline = 'alphabetic';
    ctx.fillStyle = goldSoft;
    ctx.font = 'bold 20px "Segoe UI", Arial, sans-serif';
    ctx.fillText('AWARE  |  COMMUNITY ENGAGEMENT PROGRAM', W / 2, 240);

    ctx.fillStyle = '#9CA3AF';
    ctx.font = '14px "Segoe UI", Arial, sans-serif';
    ctx.fillText('PUBLIC HEALTH, NUTRITION & ENVIRONMENTAL LITERACY INITIATIVE', W / 2, 268);

    // Main Certificate Title
    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 54px Georgia, serif';
    ctx.fillText(isHi ? 'प्रमाण-पत्र' : 'CERTIFICATE OF COMPLETION', W / 2, 354);

    // Gold divider lines
    ctx.strokeStyle = gold;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(W / 2 - 220, 382);
    ctx.lineTo(W / 2 + 220, 382);
    ctx.stroke();

    // Presented To
    ctx.fillStyle = '#9CA3AF';
    ctx.font = '600 17px "Segoe UI", Arial, sans-serif';
    ctx.fillText(
      isHi ? 'यह प्रमाण-पत्र सादर प्रदान किया जाता है' : 'THIS CERTIFICATE IS PROUDLY PRESENTED TO',
      W / 2,
      444
    );

    // Participant Name
    ctx.fillStyle = goldSoft;
    ctx.font = 'italic bold 64px Georgia, serif';
    ctx.fillText(participantName, W / 2, 526);

    const nameWidth = Math.min(ctx.measureText(participantName).width + 90, 760);
    ctx.strokeStyle = goldMuted;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(W / 2 - nameWidth / 2, 550);
    ctx.lineTo(W / 2 + nameWidth / 2, 550);
    ctx.stroke();

    // Appreciation & Selected Topic Paragraph
    ctx.fillStyle = '#D1D5DB';
    ctx.font = '23px "Segoe UI", Arial, sans-serif';
    const nextY = wrapCanvasText(ctx, appreciationCopy, W / 2, 608, 1220, 36);

    // Track Badge Pill
    const pillY = Math.max(nextY + 20, 704);
    const pillW = Math.min(Math.max(ctx.measureText(badgeTitle).width + 100, 480), 980);
    const pillX = W / 2 - pillW / 2;
    ctx.fillStyle = 'rgba(212, 175, 55, 0.12)';
    ctx.strokeStyle = gold;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.roundRect(pillX, pillY, pillW, 54, 27);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = gold;
    ctx.font = 'bold 20px "Segoe UI", Arial, sans-serif';
    ctx.fillText(badgeTitle.toUpperCase(), W / 2, pillY + 34);

    // Metrics Strip (if available)
    if (singleStats) {
      const boxY = pillY + 86;
      const boxW = 860;
      const boxX = W / 2 - boxW / 2;
      ctx.fillStyle = 'rgba(255, 255, 255, 0.03)';
      ctx.strokeStyle = 'rgba(212, 175, 55, 0.25)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.roundRect(boxX, boxY, boxW, 102, 14);
      ctx.fill();
      ctx.stroke();

      const cols = [
        { label: isHi ? 'पूर्व-मूल्यांकन' : 'PRE-TEST SCORE', val: `${singleStats.beforePct}%`, color: '#E5E7EB' },
        { label: isHi ? 'पोस्ट-टेस्ट स्कोर' : 'POST-TEST SCORE', val: `${singleStats.afterPct}%`, color: goldSoft },
        {
          label: isHi ? 'कुल सुधार' : 'KNOWLEDGE GROWTH',
          val: `${singleStats.improvement >= 0 ? '+' : ''}${singleStats.improvement}%`,
          color: singleStats.improvement >= 0 ? '#4ADE80' : '#FBBF24',
        },
      ];

      cols.forEach((c, idx) => {
        const cx = boxX + (boxW / 3) * idx + boxW / 6;
        ctx.fillStyle = '#9CA3AF';
        ctx.font = 'bold 13px "Segoe UI", Arial, sans-serif';
        ctx.fillText(c.label, cx, boxY + 36);

        ctx.fillStyle = c.color;
        ctx.font = 'bold 34px "Segoe UI", Arial, sans-serif';
        ctx.fillText(c.val, cx, boxY + 78);
      });
    }

    // Footer Metadata & Signature
    const footerY = H - 148;
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.12)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(140, footerY - 34);
    ctx.lineTo(W - 140, footerY - 34);
    ctx.stroke();

    // Left: Date
    ctx.textAlign = 'left';
    ctx.fillStyle = '#9CA3AF';
    ctx.font = 'bold 13px "Segoe UI", Arial, sans-serif';
    ctx.fillText(isHi ? 'जारी करने की तिथि' : 'DATE OF ISSUE', 150, footerY);
    ctx.fillStyle = '#F3F4F6';
    ctx.font = '600 20px "Segoe UI", Arial, sans-serif';
    ctx.fillText(todayDate, 150, footerY + 30);

    // Center: Verification ID
    ctx.textAlign = 'center';
    ctx.fillStyle = '#9CA3AF';
    ctx.font = 'bold 13px "Segoe UI", Arial, sans-serif';
    ctx.fillText(isHi ? 'सत्यापन आईडी' : 'VERIFICATION ID', W / 2, footerY);
    ctx.fillStyle = gold;
    ctx.font = '600 19px monospace';
    ctx.fillText(certId, W / 2, footerY + 30);

    // Right: Authority Signature
    ctx.textAlign = 'right';
    ctx.fillStyle = goldSoft;
    ctx.font = 'italic 24px Georgia, serif';
    ctx.fillText('AWARE Academic Council', W - 150, footerY + 2);
    ctx.fillStyle = '#9CA3AF';
    ctx.font = 'bold 13px "Segoe UI", Arial, sans-serif';
    ctx.fillText(isHi ? 'सामुदायिक सहभागिता कार्यक्रम' : 'COMMUNITY ENGAGEMENT PROGRAM', W - 150, footerY + 30);

    const link = document.createElement('a');
    link.download = `AWARE-Certificate-${participantName.replace(/\s+/g, '-')}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="w-full max-w-4xl mx-auto space-y-5">
      {/* A4 Landscape Matte Black Executive Certificate (Zero Emojis) */}
      <div
        ref={badgeRef}
        className="relative overflow-hidden rounded-xl sm:aspect-[297/210] p-6 sm:p-10 md:p-12 text-center bg-[#111113] text-white shadow-[0_24px_60px_rgba(0,0,0,0.55)] border-2 flex flex-col justify-between"
        style={{
          borderColor: '#D4AF37',
          backgroundImage:
            'radial-gradient(circle at 50% 42%, rgba(36, 36, 42, 0.92) 0%, rgba(15, 15, 18, 0.98) 72%, #0a0a0c 100%)',
        }}
      >
        {/* Inner Luxury Hairline Border */}
        <div
          className="pointer-events-none absolute inset-3 sm:inset-4 rounded-lg border"
          style={{ borderColor: 'rgba(212, 175, 55, 0.32)' }}
        />

        {/* Ornamental Corner Brackets */}
        <div className="pointer-events-none absolute top-5 left-5 sm:top-6 sm:left-6 w-7 h-7 border-t-2 border-l-2 border-[#D4AF37]" />
        <div className="pointer-events-none absolute top-5 right-5 sm:top-6 sm:right-6 w-7 h-7 border-t-2 border-r-2 border-[#D4AF37]" />
        <div className="pointer-events-none absolute bottom-5 left-5 sm:bottom-6 sm:left-6 w-7 h-7 border-b-2 border-l-2 border-[#D4AF37]" />
        <div className="pointer-events-none absolute bottom-5 right-5 sm:bottom-6 sm:right-6 w-7 h-7 border-b-2 border-r-2 border-[#D4AF37]" />

        {/* Top Crest & Header */}
        <div className="relative z-10 flex flex-col items-center pt-1">
          <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#1a1a1f] border-2 border-[#D4AF37] flex items-center justify-center mb-3 shadow-lg">
            <Award className="w-6 h-6 sm:w-7 sm:h-7 text-[#D4AF37]" />
          </div>

          <p className="text-[10px] sm:text-xs font-bold tracking-[0.26em] uppercase text-[#F3E5AB]">
            AWARE &bull; Community Engagement Program
          </p>
          <p className="text-[9px] sm:text-[11px] tracking-[0.18em] uppercase text-gray-400 mt-0.5">
            Public Health, Nutrition &amp; Environmental Literacy Initiative
          </p>
        </div>

        {/* Center Recipient & Appreciation Block */}
        <div className="relative z-10 my-4 sm:my-0 flex flex-col items-center">
          <h3 className="text-xl sm:text-3xl md:text-4xl font-serif font-bold tracking-[0.1em] text-white">
            {isHi ? 'प्रमाण-पत्र' : 'CERTIFICATE OF COMPLETION'}
          </h3>
          <div className="w-36 sm:w-48 h-px bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent my-3" />

          <p className="text-[10px] sm:text-xs font-semibold uppercase tracking-[0.2em] text-gray-400">
            {isHi ? 'यह प्रमाण-पत्र सादर प्रदान किया जाता है' : 'THIS CERTIFICATE IS PROUDLY PRESENTED TO'}
          </p>

          <h2 className="mt-2 pb-1.5 px-6 text-2xl sm:text-4xl md:text-[2.65rem] font-serif italic font-bold text-[#F3E5AB] border-b border-[#D4AF37]/35">
            {participantName}
          </h2>

          <p className="mt-3 sm:mt-4 text-xs sm:text-sm md:text-[15px] text-gray-300 max-w-2xl leading-relaxed">
            {appreciationCopy}
          </p>

          <div className="mt-4 inline-flex items-center px-5 py-1.5 rounded-full border border-[#D4AF37] bg-[#D4AF37]/10">
            <span className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.18em] text-[#D4AF37]">
              {badgeTitle}
            </span>
          </div>

          {singleStats && (
            <div className="mt-4 w-full max-w-xl grid grid-cols-3 gap-3 bg-white/[0.03] border border-[#D4AF37]/25 rounded-xl py-2.5 px-4">
              <div>
                <p className="text-[9px] sm:text-[10px] uppercase tracking-wider text-gray-400 font-semibold">
                  {isHi ? 'पूर्व-परीक्षण' : 'Pre-Test'}
                </p>
                <p className="text-base sm:text-xl font-bold text-gray-200 mt-0.5">{singleStats.beforePct}%</p>
              </div>
              <div className="border-x border-[#D4AF37]/20">
                <p className="text-[9px] sm:text-[10px] uppercase tracking-wider text-gray-400 font-semibold">
                  {isHi ? 'पोस्ट-टेस्ट' : 'Post-Test'}
                </p>
                <p className="text-base sm:text-xl font-bold text-[#F3E5AB] mt-0.5">{singleStats.afterPct}%</p>
              </div>
              <div>
                <p className="text-[9px] sm:text-[10px] uppercase tracking-wider text-gray-400 font-semibold">
                  {isHi ? 'ज्ञान सुधार' : 'Net Growth'}
                </p>
                <p
                  className={`text-base sm:text-xl font-bold mt-0.5 ${
                    singleStats.improvement >= 0 ? 'text-emerald-400' : 'text-amber-400'
                  }`}
                >
                  {singleStats.improvement >= 0 ? '+' : ''}
                  {singleStats.improvement}%
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Bottom Metadata & Signature Row */}
        <div className="relative z-10 pt-3 border-t border-white/10 grid grid-cols-1 sm:grid-cols-3 gap-3 items-end text-xs">
          <div className="sm:text-left">
            <p className="text-[9px] uppercase tracking-widest text-gray-500 font-semibold">
              {isHi ? 'जारी तिथि' : 'Date of Issue'}
            </p>
            <p className="text-gray-200 font-medium mt-0.5">{todayDate}</p>
          </div>

          <div className="flex flex-col items-center">
            <div className="inline-flex items-center gap-1.5 text-[#D4AF37] font-mono text-[11px]">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>{certId}</span>
            </div>
            <p className="text-[9px] uppercase tracking-widest text-gray-500 mt-0.5">
              {isHi ? 'सत्यापित डिजिटल प्रमाण-पत्र' : 'Verified Digital Credential'}
            </p>
          </div>

          <div className="sm:text-right">
            <p className="font-serif italic text-sm sm:text-base text-[#F3E5AB]">AWARE Academic Council</p>
            <p className="text-[9px] uppercase tracking-widest text-gray-500 font-semibold">
              {isHi ? 'सामुदायिक सहभागिता कार्यक्रम' : 'Community Engagement Program'}
            </p>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-wrap justify-center gap-3 print:hidden">
        <button
          onClick={handleDownload}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm bg-[#111113] text-[#F3E5AB] border border-[#D4AF37] hover:bg-[#1c1c21] shadow-md transition-all cursor-pointer"
        >
          <Download className="w-4 h-4 text-[#D4AF37]" />
          {isHi ? 'A4 प्रमाण-पत्र डाउनलोड करें (PNG)' : 'Download A4 Landscape Certificate (PNG)'}
        </button>

        <button
          onClick={handlePrint}
          className="inline-flex items-center gap-2 px-5 py-3 rounded-xl font-semibold text-sm bg-white text-gray-800 border border-gray-300 hover:bg-gray-50 shadow-sm transition-all cursor-pointer"
        >
          <Printer className="w-4 h-4 text-gray-600" />
          {isHi ? 'प्रिंट / PDF सेव करें' : 'Print / Save PDF'}
        </button>
      </div>
    </div>
  );
};
