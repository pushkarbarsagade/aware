import React, { useState, useEffect } from 'react';
import {
  ArrowRight,
  Sparkles,
  BookOpen,
  Lightbulb,
  Plus,
  CheckCircle2,
  Volume2,
  Square,
  Flame,
} from 'lucide-react';
import { LearningCard, TopicConfig } from '../../types';
import { Modal } from '../common/Modal';
import { speechService } from '../../utils/speech';
import { SugarCalculator } from '../tools/SugarCalculator';
import { useLanguage } from '../../context/LanguageContext';

interface LearnSectionProps {
  topic: TopicConfig;
  onContinue: () => void;
}

export const LearnSection: React.FC<LearnSectionProps> = ({ topic, onContinue }) => {
  const { t, language } = useLanguage();
  const [activeModalCard, setActiveModalCard] = useState<LearningCard | null>(null);
  const [speakingCardId, setSpeakingCardId] = useState<string | null>(null);
  const [showSugarTool, setShowSugarTool] = useState(false);

  const isHi = language === 'hi';

  // Stop speech when unmounting or navigating
  useEffect(() => {
    return () => {
      speechService.stop();
    };
  }, []);

  const handleToggleSpeak = (card: LearningCard) => {
    if (speakingCardId === card.id) {
      speechService.stop();
      setSpeakingCardId(null);
    } else {
      setSpeakingCardId(card.id);
      const narration = `${card.title}. ${card.subtitle}. ${card.summary}. ${card.keyPoints.join(
        '. '
      )}. ${card.didYouKnow ? `${card.didYouKnow}` : ''}`;

      speechService.speak(narration, () => {
        setSpeakingCardId(null);
      });
    }
  };

  return (
    <div className="py-10 sm:py-16 px-4 max-w-4xl mx-auto animate-fadeIn space-y-12">
      {/* Header Section */}
      <div className="text-center space-y-3 max-w-2xl mx-auto">
        <div
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider"
          style={{
            backgroundColor: topic.theme.badgeBg,
            color: topic.theme.badgeText,
          }}
        >
          <span>{topic.emoji}</span>
          <span>{t('coreKnowledge')}</span>
        </div>

        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight">
          {t('learnTitle')}
        </h1>

        <p className="text-sm sm:text-base text-slate-600">
          {t('learnSubtitle')}
        </p>

        {topic.id === 'food' && (
          <div className="pt-2">
            <button
              type="button"
              onClick={() => setShowSugarTool(!showSugarTool)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold bg-orange-100 hover:bg-orange-200 text-orange-900 border border-orange-300 transition-colors shadow-xs"
            >
              <Flame className="w-4 h-4 text-orange-600" />
              <span>{showSugarTool ? t('hideSugarCalculator') : t('showSugarCalculator')}</span>
            </button>
          </div>
        )}
      </div>

      {/* Embedded Beverage Sugar Calculator if toggled or in Food track */}
      {topic.id === 'food' && showSugarTool && (
        <div className="animate-scaleUp">
          <SugarCalculator />
        </div>
      )}

      {/* 4 Editorial Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
        {topic.learningCards.map((card) => {
          const isSpeaking = speakingCardId === card.id;

          return (
            <div
              key={card.id}
              className={`group rounded-3xl bg-white border p-7 sm:p-8 shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between ${
                isSpeaking ? 'border-emerald-500 ring-2 ring-emerald-100' : 'border-slate-200/90'
              }`}
            >
              <div>
                {/* Card Meta & Audio Listen Button */}
                <div className="flex items-center justify-between mb-4">
                  <span
                    className="px-2.5 py-1 rounded-md text-[11px] font-bold uppercase tracking-wider"
                    style={{
                      backgroundColor: topic.theme.badgeBg,
                      color: topic.theme.badgeText,
                    }}
                  >
                    {card.badge}
                  </span>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleToggleSpeak(card)}
                      title={isSpeaking ? (isHi ? 'रोकें' : 'Stop listening') : (isHi ? 'ऑडियो सुनें' : 'Listen to this card')}
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-bold transition-all ${
                        isSpeaking
                          ? 'bg-rose-50 text-rose-700 border border-rose-200 animate-pulse'
                          : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                      }`}
                    >
                      {isSpeaking ? (
                        <>
                          <Square className="w-3 h-3 fill-rose-600" />
                          <span>{t('stopAudio')}</span>
                        </>
                      ) : (
                        <>
                          <Volume2 className="w-3.5 h-3.5 text-slate-600" />
                          <span>{t('listenAudio')}</span>
                        </>
                      )}
                    </button>
                    <span className="text-2xl font-black text-slate-200 tracking-tight">
                      {card.number}
                    </span>
                  </div>
                </div>

                {/* Card Title */}
                <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-1 leading-snug">
                  {card.title}
                </h2>
                <p className="text-xs font-semibold text-slate-500 mb-4">
                  {card.subtitle}
                </p>

                {/* Summary Paragraph */}
                <p className="text-sm text-slate-600 leading-relaxed mb-5 font-normal">
                  {card.summary}
                </p>

                {/* Bullet Key Points */}
                <ul className="space-y-2.5 mb-6 text-xs text-slate-700">
                  {card.keyPoints.map((point, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span
                        className="w-1.5 h-1.5 rounded-full mt-1.5 shrink-0"
                        style={{ backgroundColor: topic.theme.primary }}
                      />
                      <span className="leading-relaxed">{point}</span>
                    </li>
                  ))}
                </ul>

                {/* Did You Know? Callout */}
                {card.didYouKnow && (
                  <div className="p-3.5 rounded-2xl bg-amber-50/70 border border-amber-200/80 mb-6 flex items-start gap-2.5 text-xs text-amber-900 leading-relaxed">
                    <Lightbulb className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                    <div>
                      <strong className="block text-amber-950 font-bold mb-0.5">
                        {isHi ? '💡 क्या आप जानते हैं?' : '💡 DID YOU KNOW?'}
                      </strong>
                      {card.didYouKnow}
                    </div>
                  </div>
                )}
              </div>

              {/* + Learn More Modal Trigger Button */}
              <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => setActiveModalCard(card)}
                  className="inline-flex items-center gap-1.5 text-xs font-bold hover:underline"
                  style={{ color: topic.theme.primary }}
                >
                  <Plus className="w-4 h-4" />
                  <span>{t('learnMore')}</span>
                </button>

                <span className="text-[11px] text-slate-400 font-medium">
                  {t('secRead')}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Deep Dive Modal */}
      {activeModalCard && (
        <Modal
          isOpen={!!activeModalCard}
          onClose={() => setActiveModalCard(null)}
          title={activeModalCard.title}
          badge={activeModalCard.badge}
          themeColor={topic.theme.primary}
        >
          <div className="space-y-4">
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100">
              <h4 className="font-bold text-slate-900 text-sm mb-1.5">
                {activeModalCard.deepDive.heading}
              </h4>
              <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                {activeModalCard.deepDive.description}
              </p>
            </div>

            {activeModalCard.deepDive.factNumber && (
              <div
                className="p-3.5 rounded-xl text-xs font-bold flex items-center gap-2"
                style={{
                  backgroundColor: topic.theme.badgeBg,
                  color: topic.theme.badgeText,
                }}
              >
                <Sparkles className="w-4 h-4 shrink-0" />
                <span>{isHi ? 'तथ्य: ' : 'Fact: '}{activeModalCard.deepDive.factNumber}</span>
              </div>
            )}

            <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-100 text-emerald-900 text-xs sm:text-sm flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <div>
                <strong>{isHi ? 'व्यावहारिक सीख: ' : 'Actionable Takeaway: '}</strong>
                <span>{activeModalCard.deepDive.takeaway}</span>
              </div>
            </div>
          </div>
        </Modal>
      )}

      {/* Bottom CTA to Interactive Activity */}
      <div className="p-8 rounded-3xl bg-slate-900 text-white flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xl">
        <div className="space-y-1 text-center sm:text-left">
          <h3 className="text-xl font-bold tracking-tight">
            {t('readyForChallenge')}
          </h3>
          <p className="text-xs sm:text-sm text-slate-300">
            {isHi ? 'आगे, विषय-आधारित संवादात्मक चुनौती का प्रयास करें!' : 'Next, take on the topic-specific interactive challenge!'}
          </p>
        </div>

        <button
          onClick={() => {
            speechService.stop();
            onContinue();
          }}
          className="w-full sm:w-auto py-3.5 px-7 rounded-2xl font-bold text-sm text-slate-900 bg-white hover:bg-slate-100 shadow-md transition-all duration-200 flex items-center justify-center gap-2 shrink-0 hover:scale-[1.02]"
        >
          <span>{t('takeChallenge')}</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
