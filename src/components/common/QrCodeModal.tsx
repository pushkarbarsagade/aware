import React, { useState } from 'react';
import { X, QrCode, Copy, Check } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

interface QrCodeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const QrCodeModal: React.FC<QrCodeModalProps> = ({ isOpen, onClose }) => {
  const { language } = useLanguage();
  const isHi = language === 'hi';
  const [copied, setCopied] = useState(false);
  const currentUrl = typeof window !== 'undefined' ? `${window.location.origin}${window.location.pathname}?source=qr` : 'https://aware-awareness.app';

  if (!isOpen) return null;

  const handleCopy = () => {
    navigator.clipboard.writeText(currentUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // SVG QR Code generator for the current URL
  const qrSvgUrl = `https://api.qrserver.com/v1/create-qr-code/?size=240x240&data=${encodeURIComponent(
    currentUrl
  )}&color=0F172A&bgcolor=FFFFFF`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fadeIn">
      <div
        className="relative w-full max-w-sm bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden transform transition-all animate-scaleUp p-6 sm:p-8 text-center space-y-6"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
          aria-label="Close"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="space-y-1">
          <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 mx-auto flex items-center justify-center">
            <QrCode className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-black text-slate-900">
            {isHi ? 'मोबाइल पर स्कैन करें और खेलें' : 'Scan & Explore on Mobile'}
          </h3>
          <p className="text-xs text-slate-500">
            {isHi
              ? 'मोबाइल-अनुकूलित क्विज़ अनुभव प्राप्त करने के लिए अपने स्मार्टफ़ोन कैमरे को इस QR कोड पर इंगित करें।'
              : 'Point your smartphone camera at this QR code to access the mobile-first quiz experience.'}
          </p>
        </div>

        {/* QR Code Container */}
        <div className="p-4 bg-slate-50 rounded-2xl border-2 border-dashed border-slate-200 inline-block mx-auto shadow-inner">
          <img
            src={qrSvgUrl}
            alt="AWARE QR Code"
            className="w-48 h-48 rounded-xl object-contain"
            onError={(e) => {
              const target = e.currentTarget;
              target.style.display = 'none';
              const parent = target.parentElement;
              if (parent) {
                const fallback = document.createElement('div');
                fallback.className = 'w-48 h-48 flex flex-col items-center justify-center text-xs text-slate-400 font-mono p-2';
                fallback.innerHTML = `<span class="text-3xl mb-1">📱</span><span>${currentUrl}</span>`;
                parent.appendChild(fallback);
              }
            }}
          />
        </div>

        {/* Share Link Copy Box */}
        <div className="space-y-2">
          <button
            onClick={handleCopy}
            className="w-full py-3 px-4 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition-all flex items-center justify-center gap-2"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 text-emerald-600" />
                <span className="text-emerald-700">
                  {isHi ? 'लिंक क्लिपबोर्ड पर कॉपी हो गया!' : 'Link Copied to Clipboard!'}
                </span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4 text-slate-500" />
                <span>{isHi ? 'जागरूकता लिंक कॉपी करें' : 'Copy Awareness Link'}</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
