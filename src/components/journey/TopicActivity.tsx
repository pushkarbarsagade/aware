import React, { useState } from 'react';
import {
  ArrowRight,
  Sparkles,
  CheckCircle2,
  RotateCw,
} from 'lucide-react';
import { TopicConfig } from '../../types';
import { useLanguage } from '../../context/LanguageContext';

interface TopicActivityProps {
  topic: TopicConfig;
  onContinue: () => void;
}

export const TopicActivity: React.FC<TopicActivityProps> = ({ topic, onContinue }) => {
  const { language } = useLanguage();
  const isHi = language === 'hi';

  // Myth vs Fact state
  const [mythSelection, setMythSelection] = useState<boolean | null>(null);

  // Health Interactive Explorer state
  const [selectedBodyPart, setSelectedBodyPart] = useState<string>('brain');
  const [activeHealingStage, setActiveHealingStage] = useState<number>(0);

  // Environment Game state
  const [currentWasteIndex, setCurrentWasteIndex] = useState(0);
  const [wasteFeedback, setWasteFeedback] = useState<{
    selectedCategory: string;
    isCorrect: boolean;
    text: string;
  } | null>(null);
  const [gameCompleted, setGameCompleted] = useState(false);
  const [gameScore, setGameScore] = useState(0);

  // Waste items for Environment game
  const wasteItems = topic.wasteItems || [];
  const currentWasteItem = wasteItems[currentWasteIndex];

  const handleWasteGuess = (category: 'Organic' | 'Recyclable / Dry' | 'E-Waste' | 'Special Handling') => {
    if (!currentWasteItem || wasteFeedback) return;

    const isCorrect = currentWasteItem.category === category;
    if (isCorrect) setGameScore((prev) => prev + 1);

    const categoryName = isHi
      ? (category === 'Organic' ? 'गीला / जैविक कचरा' : category === 'Recyclable / Dry' ? 'सूखा / रीसायकल' : category === 'E-Waste' ? 'ई-कचरा' : 'विशेष निपटान')
      : category;

    setWasteFeedback({
      selectedCategory: category,
      isCorrect,
      text: isCorrect
        ? currentWasteItem.feedbackText
        : (isHi ? `यह "${categoryName}" में आता है। ${currentWasteItem.fact}` : `Belongs in ${currentWasteItem.category}. ${currentWasteItem.fact}`),
    });

    setTimeout(() => {
      setWasteFeedback(null);
      if (currentWasteIndex < wasteItems.length - 1) {
        setCurrentWasteIndex((prev) => prev + 1);
      } else {
        setGameCompleted(true);
      }
    }, 2200);
  };

  const healingStages = [
    {
      stage: '01',
      titleEn: 'Injury & Hemostasis',
      titleHi: 'चोट व रक्त का थक्का',
      timeEn: '0 – 5 Minutes',
      timeHi: '0 – 5 मिनट',
      descEn: 'Blood vessels constrict immediately. Platelets clump together and release fibrin to create a solid web clot.',
      descHi: 'रक्त वाहिकाएं तुरंत सिकुड़ती हैं। प्लेटलेट्स आपस में चिपककर फाइब्रिन का ठोस जाल बनाती हैं जो रक्तस्राव रोकता है।',
    },
    {
      stage: '02',
      titleEn: 'Inflammatory Cleanup',
      titleHi: 'सफाई व रक्षा चरण',
      timeEn: '1 – 4 Days',
      timeHi: '1 – 4 दिन',
      descEn: 'Vessels widen. White blood cells (neutrophils & macrophages) enter to swallow bacteria and clear dead tissue.',
      descHi: 'श्वेत रक्त कोशिकाएं (न्यूट्रोफिल और मैक्रोफेज) प्रवेश करके बैक्टीरिया को निगलती हैं और मृत ऊतकों को साफ करती हैं।',
    },
    {
      stage: '03',
      titleEn: 'Cellular Proliferation',
      titleHi: 'कोशिका निर्माण (ग्रैनुलेशन)',
      timeEn: '4 – 21 Days',
      timeHi: '4 – 21 दिन',
      descEn: 'Fibroblasts deposit fresh collagen cords. New capillaries sprout, forming pink granulation tissue.',
      descHi: 'फाइब्रोब्लास्ट नया कोलेजन जमा करते हैं। नई रक्त नलिकाएं अंकुरित होकर गुलाबी सुरक्षा ऊतक बनाती हैं।',
    },
    {
      stage: '04',
      titleEn: 'Collagen Remodeling',
      titleHi: 'कोलेजन सुदृढ़ीकरण',
      timeEn: '21 Days – 1 Year',
      timeHi: '21 दिन – 1 वर्ष',
      descEn: 'Disorganized collagen is cross-linked and rearranged into tensile, resilient scar tissue.',
      descHi: 'कोलेजन रेशे आपस में जुड़कर मजबूत और लचीले स्थायी निशान (स्कार टिशू) में पुनर्गठित होते हैं।',
    },
  ];

  return (
    <div className="py-10 sm:py-16 px-4 max-w-4xl mx-auto animate-fadeIn space-y-12">
      {/* Header */}
      <div className="text-center space-y-3 max-w-2xl mx-auto">
        <div
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider"
          style={{
            backgroundColor: topic.theme.badgeBg,
            color: topic.theme.badgeText,
          }}
        >
          <span>{topic.emoji}</span>
          <span>{isHi ? 'व्यावहारिक संवादात्मक अनुभव' : 'Hands-On Interactive Experience'}</span>
        </div>

        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight">
          {topic.id === 'food' && (isHi ? 'मिथक निवारक और लेबल अन्वेषक' : 'Myth Buster & Label Detective')}
          {topic.id === 'health' && (isHi ? 'संवादात्मक मानव शरीर और उपचार' : 'Interactive Human Body & Healing')}
          {topic.id === 'eco' && (isHi ? 'कचरा पृथक्करण सिम्युलेटर' : 'Waste Sorting Simulator')}
        </h1>

        <p className="text-sm sm:text-base text-slate-600">
          {topic.id === 'food' && (isHi ? 'खाद्य विपणन दावों पर अपनी समझ परखें और जानें कि लो-फैट उत्पादों में क्या छिपा होता है।' : 'Test your instincts on food marketing claims and decode what is really inside low-fat products.')}
          {topic.id === 'health' && (isHi ? 'शारीरिक अंगों पर क्लिक करें और देखें कि आपका शरीर घावों को चरण-दर-चरण कैसे ठीक करता है।' : 'Click through anatomical organ systems and track how your body repairs wounds step-by-step.')}
          {topic.id === 'eco' && (isHi ? 'डंपयार्ड संकट रोकने के लिए दैनिक घरेलू वस्तुओं को उनके सही डिब्बों में छांटें।' : 'Sort common household items into their correct ecological streams to prevent landfill crises.')}
        </p>
      </div>

      {/* TOPIC 1: FOOD & NUTRITION ACTIVITIES */}
      {topic.id === 'food' && (
        <div className="space-y-10">
          {/* Interactive Myth vs Fact Card */}
          <div className="bg-white rounded-3xl p-7 sm:p-10 border border-orange-200/90 shadow-lg text-center space-y-6">
            <span className="inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-orange-100 text-orange-800">
              {isHi ? 'मिथक बनाम सच चुनौती' : 'Myth vs Fact Challenge'}
            </span>

            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 max-w-xl mx-auto leading-snug">
              "{topic.mythFact.statement}"
            </h2>

            {mythSelection === null ? (
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-md mx-auto pt-2">
                <button
                  type="button"
                  onClick={() => setMythSelection(false)}
                  className="w-full sm:w-1/2 py-4 px-6 rounded-2xl bg-orange-500 hover:bg-orange-600 text-white font-extrabold text-lg shadow-md transition-all hover:scale-105 active:scale-95"
                >
                  {isHi ? '❌ मिथक' : '❌ MYTH'}
                </button>
                <button
                  type="button"
                  onClick={() => setMythSelection(true)}
                  className="w-full sm:w-1/2 py-4 px-6 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-lg shadow-md transition-all hover:scale-105 active:scale-95"
                >
                  {isHi ? '✅ सच' : '✅ FACT'}
                </button>
              </div>
            ) : (
              <div className="space-y-4 animate-scaleUp pt-2">
                <div
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-2xl text-base font-black ${
                    mythSelection === false
                      ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                      : 'bg-rose-100 text-rose-800 border border-rose-300'
                  }`}
                >
                  {mythSelection === false
                    ? (isHi ? '🎉 आप बिल्कुल सही हैं!' : '🎉 You are spot on!')
                    : (isHi ? '💡 आम भ्रांति!' : '💡 Common misconception!')}
                  <span>{topic.mythFact.revealHeading}</span>
                </div>

                <p className="text-sm sm:text-base text-slate-700 max-w-xl mx-auto leading-relaxed">
                  {topic.mythFact.revealExplanation}
                </p>

                <div className="p-4 rounded-2xl bg-orange-50/80 border border-orange-200 text-xs sm:text-sm text-orange-950 max-w-xl mx-auto text-left flex items-start gap-3">
                  <Sparkles className="w-5 h-5 text-orange-600 shrink-0 mt-0.5" />
                  <div>
                    <strong>{isHi ? 'स्मार्ट खरीदारी सुझाव: ' : 'Practical Smart Shopping Tip: '}</strong>
                    {topic.mythFact.practicalTip}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setMythSelection(null)}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-400 hover:text-slate-600 mt-2"
                >
                  <RotateCw className="w-3.5 h-3.5" /> {isHi ? 'दोबारा प्रयास करें' : 'Try Question Again'}
                </button>
              </div>
            )}
          </div>

          {/* Interactive Nutrition Label Inspector */}
          <div className="bg-white rounded-3xl p-7 sm:p-10 border border-slate-200/90 shadow-lg space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-4">
              <div>
                <span className="text-xs font-bold text-orange-600 uppercase tracking-wider">
                  {isHi ? 'संवादात्मक पोषण लेबल अन्वेषक' : 'Interactive Nutrition Label Inspector'}
                </span>
                <h3 className="text-xl sm:text-2xl font-bold text-slate-900">
                  {isHi
                    ? 'तुलना: "लो फैट" स्ट्रॉबेरी योगर्ट बनाम सादा ग्रीक योगर्ट'
                    : 'Compare: "Low Fat" Strawberry Yogurt vs Plain Greek Yogurt'}
                </h3>
              </div>
              <span className="text-xs text-slate-500 bg-slate-100 px-3 py-1 rounded-full self-start">
                {isHi ? '100 ग्राम सर्विंग' : '100g Serving'}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Product A: Low Fat Yogurt */}
              <div className="p-5 rounded-2xl bg-orange-50/40 border-2 border-orange-200 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold px-2.5 py-1 rounded-md bg-orange-100 text-orange-800">
                    {isHi ? 'उत्पाद A: "लो फैट" फ्रूट योगर्ट' : 'Product A: "Low Fat" Fruit Yogurt'}
                  </span>
                  <span className="text-xs text-slate-400">
                    {isHi ? 'विपणन पर जोर' : 'Marketing Focus'}
                  </span>
                </div>

                <div className="space-y-2 text-xs font-mono">
                  <div className="flex justify-between border-b border-orange-100 pb-1">
                    <span className="text-slate-600 font-sans">{isHi ? 'कैलोरी' : 'Calories'}</span>
                    <strong className="text-slate-900 font-bold">115 kcal</strong>
                  </div>
                  <div className="flex justify-between border-b border-orange-100 pb-1">
                    <span className="text-slate-600 font-sans">{isHi ? 'कुल वसा' : 'Total Fat'}</span>
                    <strong className="text-emerald-700 font-bold">0.8 g ({isHi ? 'कम वसा' : 'Low Fat'})</strong>
                  </div>
                  <div className="flex justify-between border-b border-orange-100 pb-1 bg-rose-50/80 px-2 rounded">
                    <span className="text-rose-700 font-sans font-bold">{isHi ? 'कुल चीनी' : 'Total Sugars'}</span>
                    <strong className="text-rose-700 font-bold">18.5 g ({isHi ? '4.5 चम्मच चीनी!' : '4.5 tsp sugar!'})</strong>
                  </div>
                  <div className="flex justify-between border-b border-orange-100 pb-1">
                    <span className="text-slate-600 font-sans">{isHi ? 'प्रोटीन' : 'Protein'}</span>
                    <strong className="text-slate-900 font-bold">3.2 g</strong>
                  </div>
                </div>

                <div className="text-[11px] text-slate-500 bg-white p-3 rounded-xl border border-orange-100">
                  <strong>{isHi ? 'सामग्री: ' : 'Ingredients: '}</strong>
                  {isHi
                    ? 'दूध, चीनी, हाई-फ्रुक्टोज कॉर्न सिरप, स्ट्रॉबेरी तैयारी (चीनी, स्टेबलाइजर 1442, रंग 124), योगर्ट कल्चर।'
                    : 'Milk solids, Sugar, High fructose corn syrup, Strawberry preparation (Sugar, Stabilizer 1442, Color 124), Cultures.'}
                </div>
              </div>

              {/* Product B: Plain Greek Yogurt */}
              <div className="p-5 rounded-2xl bg-emerald-50/40 border-2 border-emerald-200 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold px-2.5 py-1 rounded-md bg-emerald-100 text-emerald-800">
                    {isHi ? 'उत्पाद B: सादा प्राकृतिक ग्रीक योगर्ट' : 'Product B: Whole Plain Greek Yogurt'}
                  </span>
                  <span className="text-xs text-slate-400">
                    {isHi ? 'प्राकृतिक आहार' : 'Whole Food'}
                  </span>
                </div>

                <div className="space-y-2 text-xs font-mono">
                  <div className="flex justify-between border-b border-emerald-100 pb-1">
                    <span className="text-slate-600 font-sans">{isHi ? 'कैलोरी' : 'Calories'}</span>
                    <strong className="text-slate-900 font-bold">95 kcal</strong>
                  </div>
                  <div className="flex justify-between border-b border-emerald-100 pb-1">
                    <span className="text-slate-600 font-sans">{isHi ? 'कुल वसा' : 'Total Fat'}</span>
                    <strong className="text-slate-900 font-bold">4.5 g ({isHi ? 'प्राकृतिक डेयरी' : 'Natural Dairy'})</strong>
                  </div>
                  <div className="flex justify-between border-b border-emerald-100 pb-1 bg-emerald-100/60 px-2 rounded">
                    <span className="text-emerald-800 font-sans font-bold">{isHi ? 'कुल चीनी' : 'Total Sugars'}</span>
                    <strong className="text-emerald-800 font-bold">3.5 g ({isHi ? '0 अतिरिक्त चीनी' : '0 added sugar'})</strong>
                  </div>
                  <div className="flex justify-between border-b border-emerald-100 pb-1">
                    <span className="text-slate-600 font-sans">{isHi ? 'प्रोटीन' : 'Protein'}</span>
                    <strong className="text-emerald-700 font-bold">9.8 g ({isHi ? 'उच्च प्रोटीन' : 'High Protein'})</strong>
                  </div>
                </div>

                <div className="text-[11px] text-slate-500 bg-white p-3 rounded-xl border border-emerald-100">
                  <strong>{isHi ? 'सामग्री: ' : 'Ingredients: '}</strong>
                  {isHi
                    ? 'पाश्चुरीकृत गाय का दूध, जीवित योगर्ट कल्चर।'
                    : 'Pasteurized cow\'s milk, Active live yogurt cultures.'}
                </div>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs text-slate-600 flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <span>
                <strong>{isHi ? 'अन्वेषक का निष्कर्ष: ' : 'Detective Takeaway: '}</strong>
                {isHi
                  ? 'उत्पाद A ने प्राकृतिक डेयरी वसा हटाकर एक छोटे कप में 4 चम्मच से अधिक औद्योगिक चीनी घोल दी। उत्पाद B में तीन गुना प्रोटीन है, कोई अतिरिक्त चीनी नहीं है और यह लंबे समय तक ऊर्जा देता है!'
                  : 'Product A removes natural dairy fat but dumps over 4 teaspoons of industrial sugar syrups into a small cup. Product B has triple the protein, zero added sugars, and sustains energy longer!'}
              </span>
            </div>
          </div>
        </div>
      )}

      {/* TOPIC 2: HEALTH & HUMAN BODY ACTIVITIES */}
      {topic.id === 'health' && (
        <div className="space-y-10">
          {/* Clickable Human Body Organ Explorer */}
          <div className="bg-white rounded-3xl p-7 sm:p-10 border border-sky-200/90 shadow-lg space-y-6">
            <div className="text-center max-w-md mx-auto space-y-1">
              <span className="text-xs font-bold text-sky-600 uppercase tracking-wider">
                {isHi ? 'शारीरिक अन्वेषक' : 'Anatomical Explorer'}
              </span>
              <h3 className="text-2xl font-bold text-slate-900">
                {isHi ? 'अंगों के जैविक इंजन को समझने के लिए क्लिक करें' : 'Click an Organ to Discover Its Biological Engine'}
              </h3>
            </div>

            {/* Organ Navigation Buttons */}
            <div className="flex flex-wrap items-center justify-center gap-3">
              {(topic.bodyExplorer || []).map((part) => {
                const isSelected = selectedBodyPart === part.id;
                return (
                  <button
                    key={part.id}
                    type="button"
                    onClick={() => setSelectedBodyPart(part.id)}
                    className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center gap-2 ${
                      isSelected
                        ? 'bg-sky-600 text-white shadow-md scale-105'
                        : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                    }`}
                  >
                    <span>
                      {part.id === 'brain' && '🧠'}
                      {part.id === 'heart' && '❤️'}
                      {part.id === 'lungs' && '🫁'}
                      {part.id === 'skin' && '🛡️'}
                      {part.id === 'immune' && '⚡'}
                    </span>
                    <span>{part.name}</span>
                  </button>
                );
              })}
            </div>

            {/* Selected Organ Display Card */}
            {(() => {
              const currentPart = (topic.bodyExplorer || []).find((p) => p.id === selectedBodyPart);
              if (!currentPart) return null;
              return (
                <div className="p-6 sm:p-8 rounded-2xl bg-gradient-to-br from-sky-50 to-indigo-50/40 border border-sky-200 animate-fadeIn space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-[11px] font-bold text-sky-700 uppercase tracking-widest bg-sky-100 px-2.5 py-0.5 rounded-full">
                        {currentPart.tag}
                      </span>
                      <h4 className="text-xl font-bold text-slate-900 mt-1">
                        {currentPart.name}: {currentPart.title}
                      </h4>
                    </div>
                  </div>

                  <p className="text-sm text-slate-700 leading-relaxed font-normal">
                    {currentPart.description}
                  </p>

                  <div className="p-4 rounded-xl bg-white border border-sky-100 text-xs text-sky-950 font-semibold flex items-center gap-2.5">
                    <Sparkles className="w-4 h-4 text-sky-600 shrink-0" />
                    <span>{isHi ? 'जैविक महाशक्ति: ' : 'Biological Superpower: '}{currentPart.highlight}</span>
                  </div>
                </div>
              );
            })()}
          </div>

          {/* Animated Wound Healing Timeline */}
          <div className="bg-white rounded-3xl p-7 sm:p-10 border border-slate-200/90 shadow-lg space-y-6">
            <div>
              <span className="text-xs font-bold text-sky-600 uppercase tracking-wider">
                {isHi ? 'ऊतक पुनर्जनन समयरेखा' : 'Tissue Regeneration Timeline'}
              </span>
              <h3 className="text-xl sm:text-2xl font-bold text-slate-900">
                {isHi ? 'कटने पर आपका शरीर घाव को अपने आप कैसे भरता है' : 'How Your Body Automatically Closes and Heals a Cut'}
              </h3>
            </div>

            {/* Stage Selector Pills */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {healingStages.map((stage, idx) => (
                <button
                  key={stage.stage}
                  type="button"
                  onClick={() => setActiveHealingStage(idx)}
                  className={`p-3 rounded-2xl text-left border transition-all ${
                    activeHealingStage === idx
                      ? 'bg-sky-600 text-white border-sky-600 shadow-md'
                      : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  <span className="text-[10px] font-bold opacity-75 block">
                    {isHi ? `चरण ${stage.stage}` : `STAGE ${stage.stage}`}
                  </span>
                  <span className="text-xs font-bold truncate block">
                    {isHi ? stage.titleHi : stage.titleEn}
                  </span>
                </button>
              ))}
            </div>

            {/* Active Stage Details */}
            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
              <div className="flex items-center justify-between">
                <h4 className="text-base font-bold text-slate-900">
                  {isHi ? healingStages[activeHealingStage].titleHi : healingStages[activeHealingStage].titleEn}
                </h4>
                <span className="text-xs font-mono font-bold text-sky-600 bg-sky-50 px-2 py-0.5 rounded border border-sky-200">
                  {isHi ? healingStages[activeHealingStage].timeHi : healingStages[activeHealingStage].timeEn}
                </span>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                {isHi ? healingStages[activeHealingStage].descHi : healingStages[activeHealingStage].descEn}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* TOPIC 3: ENVIRONMENT & WASTE ACTIVITIES */}
      {topic.id === 'eco' && (
        <div className="space-y-10">
          {/* Where Does This Go? Interactive Sorting Game */}
          <div className="bg-white rounded-3xl p-7 sm:p-10 border border-emerald-200/90 shadow-lg text-center space-y-6">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <span className="text-xs font-bold text-emerald-700 uppercase tracking-wider bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
                {isHi ? 'संवादात्मक खेल: यह कचरा कहाँ जाएगा?' : 'Interactive Game: Where Does This Go?'}
              </span>
              <span className="text-xs font-bold text-slate-500">
                {isHi
                  ? `वस्तु ${currentWasteIndex + 1} कुल ${wasteItems.length} में से`
                  : `Item ${currentWasteIndex + 1} of ${wasteItems.length}`}
              </span>
            </div>

            {!gameCompleted ? (
              <div className="space-y-6 max-w-lg mx-auto">
                <div className="w-24 h-24 rounded-3xl bg-emerald-50 border-2 border-emerald-200 mx-auto flex items-center justify-center text-5xl shadow-sm animate-bounce-short">
                  {currentWasteItem?.emoji}
                </div>

                <div>
                  <h3 className="text-2xl font-black text-slate-900">
                    {currentWasteItem?.name}
                  </h3>
                  <p className="text-xs text-slate-500 mt-1">
                    {isHi
                      ? 'यह वस्तु किस निपटान या पुनर्चक्रण श्रेणी में आती है?'
                      : 'Which disposal or recovery stream does this belong to?'}
                  </p>
                </div>

                {/* 4 Category Selection Buttons */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {(['Organic', 'Recyclable / Dry', 'E-Waste', 'Special Handling'] as const).map(
                    (cat) => (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => handleWasteGuess(cat)}
                        className="py-3.5 px-4 rounded-xl font-bold text-xs sm:text-sm border-2 border-slate-200 bg-slate-50 hover:bg-emerald-50 hover:border-emerald-500 hover:text-emerald-800 text-slate-700 transition-all active:scale-95 shadow-xs"
                      >
                        {cat === 'Organic' && (isHi ? '🍃 गीला / जैविक' : '🍃 Organic')}
                        {cat === 'Recyclable / Dry' && (isHi ? '♻️ सूखा / रीसायकल' : '♻️ Recyclable / Dry')}
                        {cat === 'E-Waste' && (isHi ? '📱 ई-कचरा' : '📱 E-Waste')}
                        {cat === 'Special Handling' && (isHi ? '⚠️ विशेष निपटान' : '⚠️ Special Handling')}
                      </button>
                    )
                  )}
                </div>

                {/* Instant Feedback Overlay */}
                {wasteFeedback && (
                  <div
                    className={`p-4 rounded-2xl text-xs sm:text-sm font-semibold animate-scaleUp ${
                      wasteFeedback.isCorrect
                        ? 'bg-emerald-100 text-emerald-900 border border-emerald-300'
                        : 'bg-amber-100 text-amber-900 border border-amber-300'
                    }`}
                  >
                    <div className="flex items-center justify-center gap-2 mb-1 text-sm font-bold">
                      {wasteFeedback.isCorrect
                        ? (isHi ? '✅ बिल्कुल सही!' : '✅ Spot on!')
                        : (isHi ? '💡 सीखने का अवसर!' : '💡 Learning Opportunity!')}
                    </div>
                    {wasteFeedback.text}
                  </div>
                )}
              </div>
            ) : (
              <div className="py-6 space-y-4 animate-scaleUp">
                <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-700 mx-auto flex items-center justify-center text-3xl">
                  🏆
                </div>
                <h3 className="text-2xl font-bold text-slate-900">
                  {isHi ? 'कचरा छंटाई चुनौती पूर्ण हुई!' : 'Sorting Challenge Completed!'}
                </h3>
                <p className="text-sm text-slate-600 max-w-md mx-auto">
                  {isHi ? (
                    <>आपने <strong>{wasteItems.length} में से {gameScore}</strong> वस्तुओं का सही वर्गीकरण किया। याद रखें: गीले कचरे को सूखे प्लास्टिक और कागज से अलग रखना सबसे प्रभावी आदत है!</>
                  ) : (
                    <>You correctly classified <strong>{gameScore} out of {wasteItems.length}</strong> items. Remember: Keeping wet food separate from dry paper/plastic is the single most impactful waste habit!</>
                  )}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setCurrentWasteIndex(0);
                    setGameCompleted(false);
                    setGameScore(0);
                  }}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 hover:underline"
                >
                  <RotateCw className="w-3.5 h-3.5" /> {isHi ? 'खेल दोबारा खेलें' : 'Replay Game'}
                </button>
              </div>
            )}
          </div>

          {/* Visual Waste Journey Stages */}
          <div className="bg-white rounded-3xl p-7 sm:p-10 border border-slate-200/90 shadow-lg space-y-6">
            <div>
              <span className="text-xs font-bold text-emerald-700 uppercase tracking-wider">
                {isHi ? 'नगरपालिका अपशिष्ट चक्र' : 'The Municipal Pipeline'}
              </span>
              <h3 className="text-xl sm:text-2xl font-bold text-slate-900">
                {isHi ? 'कचरा फेंकने के बाद वास्तव में उसके साथ क्या होता है?' : 'What Actually Happens After You Throw Something Away?'}
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-5 gap-3 text-center">
              {[
                { stage: '01', nameEn: 'YOU', nameHi: 'आप', descEn: 'Source segregation at home', descHi: 'घर पर गीला व सूखा कचरा अलग करना' },
                { stage: '02', nameEn: 'BIN', nameHi: 'कूड़ेदान', descEn: 'Separate wet & dry bins', descHi: 'हरा व नीला अलग-अलग डिब्बा' },
                { stage: '03', nameEn: 'COLLECTION', nameHi: 'संग्रह', descEn: 'Municipal compartmental trucks', descHi: 'अलग चैंबर वाले कचरा वाहन' },
                { stage: '04', nameEn: 'SORTING', nameHi: 'छंटाई', descEn: 'Material Recovery Facility', descHi: 'पुनर्चक्रण केंद्र (MRF)' },
                { stage: '05', nameEn: 'RECOVERY', nameHi: 'उपयोग', descEn: 'Compost, recycling or landfill', descHi: 'जैविक खाद, रीसाइक्लिंग या लैंडफिल' },
              ].map((step) => (
                <div key={step.stage} className="p-4 rounded-2xl bg-emerald-50/50 border border-emerald-100 flex flex-col justify-between">
                  <span className="text-[10px] font-bold text-emerald-600">
                    {isHi ? `चरण ${step.stage}` : `STEP ${step.stage}`}
                  </span>
                  <strong className="text-sm text-slate-900 my-1">
                    {isHi ? step.nameHi : step.nameEn}
                  </strong>
                  <span className="text-[11px] text-slate-500">
                    {isHi ? step.descHi : step.descEn}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Bottom CTA to Post-Test */}
      <div className="p-8 rounded-3xl bg-slate-900 text-white flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xl">
        <div className="space-y-1 text-center sm:text-left">
          <h3 className="text-xl font-bold tracking-tight">
            {isHi ? 'पुनः परीक्षण के लिए तैयार हैं?' : 'Ready for the Post-Test?'}
          </h3>
          <p className="text-xs sm:text-sm text-slate-300">
            {isHi ? 'आइए देखें कि प्रारंभिक स्तर से आपके ज्ञान में कितनी वृद्धि हुई है!' : "Let's see how much your knowledge has evolved since the baseline!"}
          </p>
        </div>

        <button
          onClick={onContinue}
          className="w-full sm:w-auto py-3.5 px-8 rounded-2xl font-bold text-sm text-white shadow-md transition-all duration-200 flex items-center justify-center gap-2 shrink-0 hover:scale-[1.02]"
          style={{ backgroundColor: topic.theme.primary }}
        >
          <span>{isHi ? 'पुनः परीक्षण शुरू करें →' : 'Take Post-Test →'}</span>
        </button>
      </div>
    </div>
  );
};
