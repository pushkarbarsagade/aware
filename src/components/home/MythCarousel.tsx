import React, { useState } from 'react';
import { Sparkles, ArrowRight, ArrowLeft } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

interface TeaserMyth {
  id: string;
  topic: string;
  topicHi: string;
  emoji: string;
  statementEn: string;
  statementHi: string;
  verdictTitleEn: string;
  verdictTitleHi: string;
  explanationEn: string;
  explanationHi: string;
  takeawayEn: string;
  takeawayHi: string;
}

const TEASER_MYTHS: TeaserMyth[] = [
  {
    id: 'm1',
    topic: 'Nutrition',
    topicHi: 'पोषण',
    emoji: '🍞',
    statementEn: 'Commercial "Brown Bread" is always healthier than ordinary White Bread.',
    statementHi: 'बाजार में मिलने वाली "ब्राउन ब्रेड" हमेशा साधारण व्हाइट ब्रेड से ज्यादा पौष्टिक होती है।',
    verdictTitleEn: '❌ MYTH: Check the First Ingredient!',
    verdictTitleHi: '❌ मिथक: पहली सामग्री की जांच करें!',
    explanationEn: 'Up to 80% of commercial brown breads use Refined Wheat Flour (Maida) as their primary ingredient, darkened using caramel coloring (Class IV) or malt coloring to give the illusion of whole wheat.',
    explanationHi: 'बाजार में 80% तक ब्राउन ब्रेड में मुख्य घटक मैदा (Refined Wheat Flour) होता है। इसे भूरा दिखाने के लिए कृत्रिम कैरामेल रंग मिलाया जाता है।',
    takeawayEn: 'Look for "100% Whole Wheat" where whole wheat flour is explicitly listed as the first ingredient.',
    takeawayHi: 'हमेशा "100% Whole Wheat" जांचें जहां साबुत गेहूं पहली सामग्री के रूप में दर्ज हो।',
  },
  {
    id: 'm2',
    topic: 'Physiology',
    topicHi: 'शरीर विज्ञान',
    emoji: '💪',
    statementEn: 'Lactic acid buildup causes that intense muscle soreness 2 days after working out.',
    statementHi: 'व्यायाम के 2 दिन बाद होने वाले मांसपेशियों के दर्द का कारण लैक्टिक एसिड का जमा होना है।',
    verdictTitleEn: '❌ MYTH: Lactic Acid Is Cleared Within 60 Minutes',
    verdictTitleHi: '❌ मिथक: लैक्टिक एसिड 60 मिनट में बाहर निकल जाता है',
    explanationEn: 'Lactate is metabolised back into energy within an hour after exercise. Next-day soreness (DOMS) is actually caused by microscopic micro-tears in muscle z-discs and cellular inflammatory repair.',
    explanationHi: 'व्यायाम के एक घंटे के भीतर लैक्टेट ऊर्जा में बदल जाता है। अगले दिन का दर्द (DOMS) वास्तव में मांसपेशियों के रेशों में सूक्ष्म खिंचाव और उनकी जैविक मरम्मत के कारण होता है।',
    takeawayEn: 'Active recovery, 7-8 hours of sleep, and protein intake are what actually repair muscle micro-trauma.',
    takeawayHi: 'हल्का खिंचाव, 7-8 घंटे की गहरी नींद और पर्याप्त प्रोटीन ही मांसपेशियों को ठीक करते हैं।',
  },
  {
    id: 'm3',
    topic: 'Environment',
    topicHi: 'पर्यावरण',
    emoji: '🛍️',
    statementEn: 'Oxo-biodegradable plastic bags safely dissolve into organic fertilizer in nature.',
    statementHi: 'ऑक्सो-बायोडिग्रेडेबल प्लास्टिक की थैलियां प्रकृति में सुरक्षित रूप से खाद में बदल जाती हैं।',
    verdictTitleEn: '❌ MYTH: It Simply Fragments Into Microplastics',
    verdictTitleHi: '❌ मिथक: यह केवल जहरीले माइक्रोप्लास्टिक में टूटती हैं',
    explanationEn: 'Oxo-degradable plastics are standard petroleum plastics laced with chemical metal salts that cause them to fragment rapidly under sunlight into billions of toxic, non-degradable microplastics.',
    explanationHi: 'ऑक्सो-प्लास्टिक सामान्य प्लास्टिक ही होते हैं जिनमें रसायन मिलाए जाते हैं। धूप में वे नष्ट होने के बजाय अरबों जहरीले माइक्रोप्लास्टिक कणों में बिखरकर जल और मिट्टी को दूषित करते हैं।',
    takeawayEn: 'Choose reusable cloth bags. Fragmented microplastics pollute groundwater and enter food chains.',
    takeawayHi: 'कपड़े के थैले का उपयोग करें। माइक्रोप्लास्टिक भूजल और खाद्य श्रृंखला में प्रवेश कर जाते हैं।',
  },
  {
    id: 'm4',
    topic: 'Nutrition',
    topicHi: 'पोषण',
    emoji: '🧃',
    statementEn: 'Drinking 100% packed fruit juice is metabolically the same as eating whole fruit.',
    statementHi: '100% डिब्बाबंद फलों का जूस पीना पूरे फल को खाने के समान ही स्वस्थ है।',
    verdictTitleEn: '❌ MYTH: The Missing Fiber Matrix Changes Everything',
    verdictTitleHi: '❌ मिथक: फाइबर के बिना रस केवल तीव्र शुगर स्पाइक देता है',
    explanationEn: 'Whole fruit contains cellular pectin and insoluble fiber that delays fructose absorption. Drinking juice floods the portal vein with 25-30g of free liquid fructose, triggering liver fat accumulation and zero satiety.',
    explanationHi: 'साबुत फल में प्राकृतिक फाइबर होता है जो फ्रुक्टोज के अवशोषण को धीमा करता है। केवल जूस पीने से 25-30 ग्राम तरल चीनी सीधे लिवर में जाकर फैट जमा करती है और पेट भी नहीं भरता।',
    takeawayEn: 'Eat the whole fruit; don\'t drink the juice.',
    takeawayHi: 'साबुत ताजे फल खाएं, डिब्बाबंद मीठे जूस से बचें।',
  },
  {
    id: 'm5',
    topic: 'Human Body',
    topicHi: 'मानव शरीर',
    emoji: '🩹',
    statementEn: 'Pouring pure hydrogen peroxide or strong alcohol on open cuts speeds up skin healing.',
    statementHi: 'खुले घाव पर हाइड्रोजन पेरोक्साइड या तेज एल्कोहल लगाने से घाव तेजी से भरता है।',
    verdictTitleEn: '❌ MYTH: Harsh Antiseptics Destroy New Skin Cells',
    verdictTitleHi: '❌ मिथक: कठोर एंटीसेप्टिक नई त्वचा कोशिकाओं को नष्ट करते हैं',
    explanationEn: 'While hydrogen peroxide kills bacteria, it is cytotoxic — meaning it also destroys newly forming healthy granulation tissue, white blood cells, and fibroblasts, delaying closure and increasing scarring.',
    explanationHi: 'हाइड्रोजन पेरोक्साइड कीटाणुओं के साथ-साथ घाव भरने वाली नई स्वस्थ त्वचा कोशिकाओं (फाइब्रोब्लास्ट) को भी नष्ट कर देता है, जिससे घाव देर से भरता है और गहरा निशान बनता है।',
    takeawayEn: 'Wash minor cuts under clean running water and mild soap, then cover with a sterile bandage.',
    takeawayHi: 'मामूली कटने पर साफ बहते पानी और हल्के साबुन से धोएं और साफ पट्टी बांधें।',
  },
  {
    id: 'm6',
    topic: 'Nutrition',
    topicHi: 'पोषण',
    emoji: '🍪',
    statementEn: '"Sugar-free" or "No Added Sugar" biscuits and snack bars never spike blood sugar.',
    statementHi: '"शुगर-फ्री" या "नो एडेड शुगर" बिस्कुट और स्नैक बार कभी भी ब्लड शुगर नहीं बढ़ाते।',
    verdictTitleEn: '❌ MYTH: Hidden Starches & Maltodextrin Still Spike Glucose',
    verdictTitleHi: '❌ मिथक: छिपे हुए स्टार्च और माल्टोडेक्सट्रिन ग्लूकोज बढ़ाते हैं',
    explanationEn: 'Many "sugar-free" baked goods are loaded with refined white flour (Maida) or maltodextrin (Glycemic Index 110+), which digest into glucose even faster than table sugar.',
    explanationHi: 'कई "शुगर-फ्री" उत्पादों में मैदा और माल्टोडेक्सट्रिन (GI 110+) होता है, जो सामान्य चीनी से भी तेज गति से ब्लड शुगर बढ़ा सकता है।',
    takeawayEn: 'Check Total Carbohydrates and ingredients—not just the "Sugar-Free" front label.',
    takeawayHi: 'सिर्फ "शुगर-फ्री" लेबल न देखें, कुल कार्बोहाइड्रेट और सामग्री सूची भी जांचें।',
  },
  {
    id: 'm7',
    topic: 'Environment',
    topicHi: 'पर्यावरण',
    emoji: '♻️',
    statementEn: 'Any plastic container with the 3-arrow chasing triangle symbol is automatically recyclable.',
    statementHi: 'जिस भी प्लास्टिक पर 3-तीर वाला रीसाइक्लिंग त्रिकोण बना हो, वह हर जगह आसानी से रीसायकल हो जाता है।',
    verdictTitleEn: '❌ MYTH: It Is a Resin Code, Not a Recycling Guarantee',
    verdictTitleHi: '❌ मिथक: यह रीसाइक्लिंग की गारंटी नहीं, बल्कि प्लास्टिक का प्रकार कोड है',
    explanationEn: 'The numbered triangle (1–7) is a Resin Identification Code indicating the polymer type. Codes 3 (PVC), 6 (Polystyrene), and 7 (Mixed/Multi-layer) are rarely accepted by local recycling facilities.',
    explanationHi: 'त्रिकोण के अंदर 1–7 नंबर केवल प्लास्टिक के रासायनिक प्रकार को बताते हैं। कोड 3, 6 और 7 अधिकांश स्थानीय केंद्रों में रीसायकल नहीं हो पाते।',
    takeawayEn: 'Prioritize #1 (PET) and #2 (HDPE) for recycling, and avoid single-use #6/#7 packaging.',
    takeawayHi: 'रीसाइक्लिंग के लिए #1 (PET) और #2 (HDPE) को प्राथमिकता दें और #6/#7 पैकेजिंग कम करें।',
  },
  {
    id: 'm8',
    topic: 'Human Body',
    topicHi: 'मानव शरीर',
    emoji: '😴',
    statementEn: 'Sleeping less than 6 hours a night for a week measurably lowers immune defense and raises insulin resistance.',
    statementHi: 'लगातार एक हफ्ते तक 6 घंटे से कम सोने से रोग प्रतिरोधक क्षमता घटती है और इंसुलिन प्रतिरोध बढ़ता है।',
    verdictTitleEn: '✅ FACT: Deep Sleep Drives Immune & Metabolic Repair',
    verdictTitleHi: '✅ तथ्य: गहरी नींद प्रतिरक्षा और मेटाबोलिक मरम्मत के लिए आवश्यक है',
    explanationEn: 'Clinical sleep studies show that restricting sleep to under 6 hours reduces natural killer (NK) cell activity, weakens vaccine antibody response, and impairs glucose tolerance within days.',
    explanationHi: 'चिकित्सीय अध्ययनों से सिद्ध हुआ है कि 6 घंटे से कम नींद लेने से टी-कोशिकाएं और नेचुरल किलर कोशिकाएं कमजोर होती हैं तथा शरीर की ग्लूकोज संभालने की क्षमता घटती है।',
    takeawayEn: 'Protect 7–8 hours of consistent sleep as a core pillar of preventive health.',
    takeawayHi: 'निवारक स्वास्थ्य के लिए रोज़ाना 7–8 घंटे की नियमित नींद सुनिश्चित करें।',
  },
  {
    id: 'm9',
    topic: 'Nutrition',
    topicHi: 'पोषण',
    emoji: '🧂',
    statementEn: 'Himalayan Pink Salt contains far less sodium than white table salt and is safe for high blood pressure.',
    statementHi: 'सेंधा या गुलाबी नमक में साधारण सफेद नमक से बहुत कम सोडियम होता है और यह हाई बीपी में पूरी तरह सुरक्षित है।',
    verdictTitleEn: '❌ MYTH: Both Are ~97–98% Sodium Chloride',
    verdictTitleHi: '❌ मिथक: दोनों में लगभग 97–98% सोडियम क्लोराइड ही होता है',
    explanationEn: 'While pink salt contains trace minerals like iron oxide (which gives it color), its sodium content by weight is virtually identical to table salt—and it often lacks essential added iodine.',
    explanationHi: 'गुलाबी नमक में मौजूद खनिज केवल सूक्ष्म मात्रा में होते हैं; इसमें सोडियम लगभग सफेद नमक जितना ही होता है और अक्सर इसमें आयोडीन की कमी रहती है।',
    takeawayEn: 'Keep total salt intake under 5g/day (~1 tsp) regardless of salt color or brand.',
    takeawayHi: 'नमक कोई भी हो, कुल दैनिक मात्रा 5 ग्राम (लगभग 1 छोटा चम्मच) से कम रखें।',
  },
  {
    id: 'm10',
    topic: 'Environment',
    topicHi: 'पर्यावरण',
    emoji: '🌱',
    statementEn: 'Kitchen food scraps sealed inside plastic trash bags in a landfill decompose cleanly into healthy soil.',
    statementHi: 'प्लास्टिक की थैली में बंद होकर लैंडफिल में जाने वाला रसोई का गीला कचरा सुरक्षित रूप से उपजाऊ खाद बन जाता है।',
    verdictTitleEn: '❌ MYTH: Sealed Landfills Trap Wet Waste & Generate Methane',
    verdictTitleHi: '❌ मिथक: बिना ऑक्सीजन के लैंडफिल में सड़ने से मीथेन गैस निकलती है',
    explanationEn: 'When organic food waste is buried without oxygen inside plastic bags, anaerobic bacteria break it down into methane—a greenhouse gas over 28x more potent than CO₂ over 100 years.',
    explanationHi: 'जब गीला कचरा प्लास्टिक में बंद होकर बिना ऑक्सीजन के सड़ता है, तो वह खाद के बजाय मीथेन गैस बनाता है, जो ग्लोबल वार्मिंग के लिए CO₂ से 28 गुना अधिक हानिकारक है।',
    takeawayEn: 'Segregate wet kitchen waste at home for aerobic composting instead of bagging it with dry trash.',
    takeawayHi: 'गीले कचरे को सूखे कचरे से अलग रखें और घर पर ही कम्पोस्टिंग करें।',
  },
  {
    id: 'm11',
    topic: 'Human Body',
    topicHi: 'मानव शरीर',
    emoji: '💊',
    statementEn: 'Antibiotics only treat bacterial infections and have zero effect against viral colds or flu.',
    statementHi: 'एंटीबायोटिक दवाइयां केवल बैक्टीरियल संक्रमण पर काम करती हैं, वायरल जुकाम या फ्लू पर इनका कोई असर नहीं होता।',
    verdictTitleEn: '✅ FACT: Misusing Antibiotics Fuels Superbugs',
    verdictTitleHi: '✅ तथ्य: बिना जरूरत एंटीबायोटिक लेने से दवा-प्रतिरोधी बैक्टीरिया बढ़ते हैं',
    explanationEn: 'Antibiotics target bacterial cell walls or protein synthesis, which viruses do not have. Taking them for viral fevers kills beneficial gut bacteria and accelerates Antimicrobial Resistance (AMR).',
    explanationHi: 'वायरस की संरचना बैक्टीरिया से बिल्कुल अलग होती है। वायरल बुखार में एंटीबायोटिक लेने से अच्छे आंत बैक्टीरिया नष्ट होते हैं और एंटीबायोटिक प्रतिरोध (AMR) बढ़ता है।',
    takeawayEn: 'Never self-medicate with leftover antibiotics; always complete prescribed courses only when advised by a doctor.',
    takeawayHi: 'बिना डॉक्टर की सलाह के एंटीबायोटिक न लें और निर्धारित कोर्स पूरा करें।',
  },
  {
    id: 'm12',
    topic: 'Nutrition',
    topicHi: 'पोषण',
    emoji: '🫒',
    statementEn: 'Cold-pressed or "heart-healthy" cooking oils have significantly fewer calories than regular refined oil.',
    statementHi: 'कोल्ड-प्रेस्ड या "हार्ट-हेल्दी" कुकिंग ऑयल में साधारण रिफाइंड तेल की तुलना में बहुत कम कैलोरी होती है।',
    verdictTitleEn: '❌ MYTH: Every Cooking Oil Provides ~9 kcal Per Gram',
    verdictTitleHi: '❌ मिथक: हर कुकिंग ऑयल में लगभग 9 कैलोरी प्रति ग्राम होती है',
    explanationEn: 'Whether olive, mustard, coconut, or sunflower oil, all pure liquid fats are 100% fat (~120 kcal per tablespoon). Cold-pressing preserves antioxidants and flavor, not fewer calories.',
    explanationHi: 'सरसों, जैतून, नारियल या सूरजमुखी—कोई भी शुद्ध तेल 100% फैट होता है (1 बड़े चम्मच में ~120 कैलोरी)। कोल्ड-प्रेसिंग से पोषक तत्व बचते हैं, कैलोरी कम नहीं होती।',
    takeawayEn: 'Choose minimally processed oils for better fatty-acid quality, and still measure portions with a spoon.',
    takeawayHi: 'बेहतर गुणवत्ता के लिए कम प्रोसेस्ड तेल चुनें, लेकिन मात्रा हमेशा चम्मच से नापकर उपयोग करें।',
  },
];

export const MythCarousel: React.FC = () => {
  const { t, language } = useLanguage();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});

  const currentMyth = TEASER_MYTHS[currentIndex];
  const isCurrentRevealed = !!revealed[currentMyth.id];

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % TEASER_MYTHS.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + TEASER_MYTHS.length) % TEASER_MYTHS.length);
  };

  const handleReveal = () => {
    setRevealed((prev) => ({ ...prev, [currentMyth.id]: true }));
  };

  const isHi = language === 'hi';

  return (
    <section className="py-12 bg-gradient-to-b from-white to-slate-50/80 border-b border-slate-200/70">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="text-center space-y-2 mb-8">
          <span className="text-xs font-bold uppercase tracking-widest text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
            {t('mythTag')}
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            {t('mythTitle')}
          </h2>
          <p className="text-xs sm:text-sm text-slate-500">
            {t('mythSubtitle')}
          </p>
        </div>

        {/* Carousel Card */}
        <div className="bg-white rounded-3xl p-6 sm:p-9 border border-slate-200 shadow-md relative overflow-hidden space-y-6">
          {/* Top Indicator */}
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-slate-100 text-slate-700">
              <span>{currentMyth.emoji}</span>
              <span>{isHi ? `${currentMyth.topicHi} भ्रांति` : `${currentMyth.topic} Misconception`}</span>
            </span>

            <span className="text-xs font-bold text-slate-400 font-mono">
              {currentIndex + 1} / {TEASER_MYTHS.length}
            </span>
          </div>

          {/* Statement */}
          <div className="min-h-16 flex items-center justify-center text-center">
            <h3 className="text-lg sm:text-xl font-black text-slate-900 leading-snug max-w-2xl">
              "{isHi ? currentMyth.statementHi : currentMyth.statementEn}"
            </h3>
          </div>

          {/* Reveal Verdict Area */}
          {!isCurrentRevealed ? (
            <div className="text-center pt-2">
              <button
                type="button"
                onClick={handleReveal}
                className="py-3 px-6 rounded-2xl bg-slate-900 hover:bg-emerald-600 text-white font-bold text-xs sm:text-sm shadow-md transition-all duration-200 hover:scale-105"
              >
                {t('revealVerdict')}
              </button>
            </div>
          ) : (
            <div className="p-5 rounded-2xl bg-amber-50/70 border border-amber-200/90 text-xs sm:text-sm space-y-2 animate-scaleUp">
              <h4 className="font-black text-base text-slate-900 flex items-center gap-2">
                <span>{isHi ? currentMyth.verdictTitleHi : currentMyth.verdictTitleEn}</span>
              </h4>
              <p className="text-slate-700 leading-relaxed font-normal">
                {isHi ? currentMyth.explanationHi : currentMyth.explanationEn}
              </p>
              <div className="pt-2 text-emerald-900 font-bold flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>{t('smartHabit')}: {isHi ? currentMyth.takeawayHi : currentMyth.takeawayEn}</span>
              </div>
            </div>
          )}

          {/* Carousel Controls */}
          <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
            <button
              onClick={handlePrev}
              className="p-2 rounded-xl text-slate-500 hover:bg-slate-100 transition-colors flex items-center gap-1 text-xs font-semibold"
            >
              <ArrowLeft className="w-4 h-4" />
              <span className="hidden sm:inline">{t('prev')}</span>
            </button>

            {/* Dots */}
            <div className="flex gap-1.5">
              {TEASER_MYTHS.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentIndex(idx)}
                  className={`w-2.5 h-2.5 rounded-full transition-all ${
                    currentIndex === idx ? 'w-6 bg-emerald-600' : 'bg-slate-200'
                  }`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>

            <button
              onClick={handleNext}
              className="p-2 rounded-xl text-slate-500 hover:bg-slate-100 transition-colors flex items-center gap-1 text-xs font-semibold"
            >
              <span className="hidden sm:inline">{t('next')}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
