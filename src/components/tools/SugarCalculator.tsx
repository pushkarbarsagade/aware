import React, { useState } from 'react';
import { Sparkles, CheckCircle2, Flame } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

interface Beverage {
  id: string;
  nameEn: string;
  nameHi: string;
  categoryEn: string;
  categoryHi: string;
  emoji: string;
  volumeMl: number;
  sugarGrams: number;
  calories: number;
  sweetenerTypeEn: string;
  sweetenerTypeHi: string;
  insightEn: string;
  insightHi: string;
}

const BEVERAGES: Beverage[] = [
  {
    id: 'cola',
    nameEn: 'Standard Carbonated Cola',
    nameHi: 'कोल्ड ड्रिंक (कोला)',
    categoryEn: 'Soft Drinks',
    categoryHi: 'सॉफ्ट ड्रिंक्स',
    emoji: '🥤',
    volumeMl: 330,
    sugarGrams: 35,
    calories: 140,
    sweetenerTypeEn: 'High-Fructose Corn Syrup / Sucrose',
    sweetenerTypeHi: 'हाई-फ्रुक्टोज कॉर्न सिरप / सुक्रोज',
    insightEn: 'Exceeds the WHO 25g daily limit in just one 330ml can.',
    insightHi: 'केवल एक 330 मिली केन में ही WHO की 25 ग्राम दैनिक सुरक्षित सीमा पार हो जाती है।',
  },
  {
    id: 'mango-nectar',
    nameEn: 'Packaged Mango Fruit Drink',
    nameHi: 'पैकेटबंद मैंगो फ्रूट ड्रिंक',
    categoryEn: 'Juices & Nectars',
    categoryHi: 'जूस और पेय',
    emoji: '🧃',
    volumeMl: 350,
    sugarGrams: 46,
    calories: 190,
    sweetenerTypeEn: 'Sugar, Invert Sugar & Fruit Pulp Concentrate',
    sweetenerTypeHi: 'चीनी, इनवर्ट शुगर और पल्प कंसंट्रेट',
    insightEn: 'Marketed as "fruit", but stripped of fiber matrix, triggering rapid blood sugar spikes.',
    insightHi: 'इसे "फल" कहकर बेचा जाता है, लेकिन फाइबर न होने से यह तुरंत ब्लड शुगर स्पाइक करता है।',
  },
  {
    id: 'energy-drink',
    nameEn: 'Standard Energy Drink',
    nameHi: 'एनर्जी ड्रिंक',
    categoryEn: 'Energy Beverages',
    categoryHi: 'एनर्जी ड्रिंक्स',
    emoji: '⚡',
    volumeMl: 250,
    sugarGrams: 28,
    calories: 115,
    sweetenerTypeEn: 'Sucrose & Glucose + Caffeine (80mg)',
    sweetenerTypeHi: 'सुक्रोज, ग्लूकोज और कैफीन (80 मिलीग्राम)',
    insightEn: 'The sugar spike combined with caffeine triggers heightened heart rate and an energy crash 90 mins later.',
    insightHi: 'चीनी और कैफीन का मिश्रण दिल की धड़कन तेज करता है और 90 मिनट बाद भारी थकान लाता है।',
  },
  {
    id: 'boba-tea',
    nameEn: 'Brown Sugar Boba Milk Tea',
    nameHi: 'ब्राउन शुगर बोबा मिल्क टी',
    categoryEn: 'Specialty Teas',
    categoryHi: 'मीठी चाय',
    emoji: '🧋',
    volumeMl: 500,
    sugarGrams: 58,
    calories: 380,
    sweetenerTypeEn: 'Brown Sugar Syrup, Tapioca Pearls & Condensed Creamer',
    sweetenerTypeHi: 'ब्राउन शुगर सिरप, साबूदाना मोती और मीठा क्रीमर',
    insightEn: 'A massive 14.5 teaspoons of sugar — equal to eating 12 standard sugar cookies in one cup.',
    insightHi: 'एक ही कप में 14.5 चम्मच चीनी — जो 12 मीठे बिस्कुट खाने के बराबर है।',
  },
  {
    id: 'flavored-yogurt',
    nameEn: 'Flavored Fruit Yogurt Drink',
    nameHi: 'फ्लेवर्ड फ्रूट योगर्ट ड्रिंक',
    categoryEn: 'Dairy Drinks',
    categoryHi: 'डेयरी पेय',
    emoji: '🥛',
    volumeMl: 200,
    sugarGrams: 24,
    calories: 130,
    sweetenerTypeEn: 'Sugar & Fruit Flavored Puree',
    sweetenerTypeHi: 'चीनी और फ्रूट फ्लेवर्ड प्यूरी',
    insightEn: 'Nearly 100% of the recommended daily sugar limit packed into a small 200ml health drink.',
    insightHi: 'एक छोटे 200 मिली स्वास्थ्य पेय में ही पूरे दिन की अनुशंसित चीनी सीमा का लगभग 100% समाया है।',
  },
  {
    id: 'iced-tea',
    nameEn: 'Bottled Sweet Lemon Tea',
    nameHi: 'बोतलबंद लेमन आइस्ड टी',
    categoryEn: 'Teas',
    categoryHi: 'चाय पेय',
    emoji: '🍋',
    volumeMl: 300,
    sugarGrams: 27,
    calories: 110,
    sweetenerTypeEn: 'Cane Sugar & Liquid Invert Syrup',
    sweetenerTypeHi: 'गन्ने की चीनी और तरल सिरप',
    insightEn: 'Often perceived as healthy tea, but contains virtually the same sugar density as cola.',
    insightHi: 'लोग इसे सेहतमंद चाय समझते हैं, लेकिन इसमें कोला जितनी ही चीनी घुली होती है।',
  },
  {
    id: 'coconut-water',
    nameEn: 'Fresh Tender Coconut Water',
    nameHi: 'ताजा नारियल पानी',
    categoryEn: 'Natural Hydration',
    categoryHi: 'प्राकृतिक हाइड्रेशन',
    emoji: '🥥',
    volumeMl: 300,
    sugarGrams: 9,
    calories: 45,
    sweetenerTypeEn: 'Natural electrolytes (Potassium, Magnesium, Natural Glucose)',
    sweetenerTypeHi: 'प्राकृतिक इलेक्ट्रोलाइट्स (पोटैशियम, मैग्नीशियम)',
    insightEn: 'Naturally low in sugar with zero refined syrups, ideal for hot weather mineral recovery.',
    insightHi: 'बिना किसी रिफाइंड चीनी के प्राकृतिक रूप से कम शर्करा; खनिजों की पूर्ति के लिए सर्वोत्तम।',
  },
  {
    id: 'water',
    nameEn: 'Pure Spring Water',
    nameHi: 'शुद्ध पेयजल (पानी)',
    categoryEn: 'Gold Standard',
    categoryHi: 'सर्वोत्तम मानक',
    emoji: '💧',
    volumeMl: 500,
    sugarGrams: 0,
    calories: 0,
    sweetenerTypeEn: 'None (Pure H₂O)',
    sweetenerTypeHi: 'शून्य (शुद्ध H₂O)',
    insightEn: 'Zero metabolic burden, hydrates every cell without insulin spikes or dental enamel decay.',
    insightHi: 'शरीर पर शून्य भार; बिना इंसुलिन स्पाइक या दांतों को नुकसान पहुंचाए प्रत्येक कोशिका को सींचता है।',
  },
];

export const SugarCalculator: React.FC = () => {
  const { language } = useLanguage();
  const isHi = language === 'hi';

  const [selectedDrinkId, setSelectedDrinkId] = useState<string>('cola');
  const [servingsCount, setServingsCount] = useState<number>(1);

  const currentDrink = BEVERAGES.find((b) => b.id === selectedDrinkId) || BEVERAGES[0];

  const totalSugar = currentDrink.sugarGrams * servingsCount;
  const totalCalories = currentDrink.calories * servingsCount;
  // 1 level teaspoon of sugar = approx 4 grams
  const teaspoons = Math.round((totalSugar / 4) * 10) / 10;
  const whoDailyLimit = 25; // 25g free sugar recommended by WHO for adults
  const whoPercentage = Math.round((totalSugar / whoDailyLimit) * 100);

  return (
    <div className="bg-white rounded-3xl p-6 sm:p-9 border border-orange-200/90 shadow-xl space-y-7">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
        <div>
          <span className="text-xs font-bold text-orange-600 uppercase tracking-wider flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{isHi ? 'संवादात्मक पोषण उपकरण' : 'Interactive Nutrition Tool'}</span>
          </span>
          <h3 className="text-xl sm:text-2xl font-black text-slate-900 mt-0.5">
            {isHi ? 'पेय शर्करा चम्मच कैलकुलेटर' : 'Beverage Sugar Stack Calculator'}
          </h3>
        </div>
        <span className="text-xs font-bold px-3 py-1 rounded-full bg-orange-100 text-orange-800">
          {isHi ? 'WHO मानक: 25 ग्राम/दिन सीमा' : 'WHO Standard: 25g/Day Limit'}
        </span>
      </div>

      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
        {isHi
          ? 'तरल चीनी पूरे भोजन की तुलना में रक्तप्रवाह में 4 गुना तेजी से प्रवेश करती है क्योंकि इसमें पाचन को धीमा करने वाला फाइबर नहीं होता। नीचे किसी भी पेय को चुनकर देखें कि उसमें कितने चम्मच छिपी हुई चीनी है।'
          : 'Liquid sugars enter the bloodstream up to 4× faster than sugars inside whole foods because there is no cellular fiber matrix to slow digestion. Select a beverage to visualize how many hidden teaspoons are inside.'}
      </p>

      {/* Beverage Selector Chips */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        {BEVERAGES.map((drink) => {
          const isSelected = selectedDrinkId === drink.id;
          return (
            <button
              key={drink.id}
              type="button"
              onClick={() => setSelectedDrinkId(drink.id)}
              className={`p-3 rounded-2xl text-left border-2 transition-all flex flex-col justify-between ${
                isSelected
                  ? 'border-orange-500 bg-orange-50/70 shadow-sm scale-[1.02]'
                  : 'border-slate-200/80 bg-slate-50/60 hover:bg-white text-slate-700'
              }`}
            >
              <div className="flex items-center justify-between text-xl mb-1">
                <span>{drink.emoji}</span>
                <span className="text-[10px] font-mono font-bold text-slate-400">{drink.volumeMl}ml</span>
              </div>
              <strong className="text-xs font-bold text-slate-900 leading-tight block truncate">
                {isHi ? drink.nameHi : drink.nameEn}
              </strong>
              <span className="text-[10px] text-slate-500 block mt-0.5">
                {drink.sugarGrams}g {isHi ? 'चीनी' : 'sugar'}
              </span>
            </button>
          );
        })}
      </div>

      {/* Servings Slider */}
      <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2">
        <div className="flex justify-between text-xs font-bold text-slate-700">
          <span>
            {isHi ? 'सर्विंग की संख्या:' : 'Number of Servings:'} {servingsCount}{' '}
            {isHi ? (servingsCount === 1 ? 'बोतल/केन' : 'बोतलें/केन') : (servingsCount === 1 ? 'bottle/can' : 'bottles/cans')}
          </span>
          <span className="text-slate-500">{currentDrink.volumeMl * servingsCount} ml {isHi ? 'कुल' : 'total'}</span>
        </div>
        <input
          type="range"
          min={1}
          max={4}
          step={1}
          value={servingsCount}
          onChange={(e) => setServingsCount(parseInt(e.target.value, 10))}
          className="w-full accent-orange-600 cursor-pointer"
        />
        <div className="flex justify-between text-[10px] text-slate-400 font-semibold px-1">
          <span>1 {isHi ? 'केन/गिलास' : 'can/glass'}</span>
          <span>2 {isHi ? 'केन' : 'cans'}</span>
          <span>3 {isHi ? 'केन' : 'cans'}</span>
          <span>4 {isHi ? 'केन (दैनिक भारी सेवन)' : 'cans (Daily heavy consumer)'}</span>
        </div>
      </div>

      {/* Results Dashboard */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
        {/* Metric 1: Total Sugar Grams */}
        <div className="p-5 rounded-2xl bg-orange-50 border border-orange-200 space-y-1">
          <span className="text-xs font-bold uppercase tracking-wider text-orange-800">
            {isHi ? 'कुल चीनी' : 'Total Sugar'}
          </span>
          <div className="text-3xl font-black text-orange-700">
            {totalSugar} <span className="text-base font-normal">{isHi ? 'ग्राम' : 'grams'}</span>
          </div>
          <p className="text-[11px] text-orange-900/70 font-medium">
            ≈ {teaspoons} {isHi ? 'चम्मच चीनी' : 'level teaspoons of sugar'}
          </p>
        </div>

        {/* Metric 2: WHO Daily Limit Comparison */}
        <div
          className={`p-5 rounded-2xl border space-y-1 ${
            whoPercentage > 100
              ? 'bg-rose-50 border-rose-200 text-rose-900'
              : 'bg-emerald-50 border-emerald-200 text-emerald-900'
          }`}
        >
          <span className="text-xs font-bold uppercase tracking-wider">
            {isHi ? 'WHO दैनिक सीमा' : 'WHO Daily Limit'}
          </span>
          <div className="text-3xl font-black">
            {whoPercentage}%
          </div>
          <p className="text-[11px] font-medium">
            {whoPercentage > 100
              ? (isHi ? '⚠️ 24 घंटे की सुरक्षित सीमा पार!' : '⚠️ Exceeds safe 24-hour limit!')
              : (isHi ? '✅ सुरक्षित दैनिक सीमा के भीतर' : '✅ Within safe daily limit')}
          </p>
        </div>

        {/* Metric 3: Liquid Calories */}
        <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-1">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
            {isHi ? 'शून्य-पोषक कैलोरी' : 'Empty Calories'}
          </span>
          <div className="text-3xl font-black text-slate-900 flex items-center justify-center gap-1">
            <Flame className="w-5 h-5 text-amber-500" />
            <span>{totalCalories}</span>
          </div>
          <p className="text-[11px] text-slate-500 font-medium">
            {isHi ? 'शून्य प्रोटीन, शून्य फाइबर' : 'Zero protein, zero fiber'}
          </p>
        </div>
      </div>

      {/* Visual Teaspoon Stack Animation */}
      <div className="p-6 rounded-2xl bg-gradient-to-br from-amber-50/60 to-orange-50/60 border border-orange-200/80 space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-slate-800 uppercase tracking-wider">
            {isHi ? `दृश्यमान चम्मच ढेर (${teaspoons} चम्मच)` : `Visual Teaspoon Stack (${teaspoons} Teaspoons)`}
          </span>
          <span className="text-[11px] text-slate-500 font-mono">
            {isHi ? '1 चम्मच = 4.0g चीनी' : '1 tsp = 4.0g sugar'}
          </span>
        </div>

        {teaspoons > 0 ? (
          <div className="flex flex-wrap gap-1.5 p-3 rounded-xl bg-white/80 border border-orange-100 min-h-16 items-center">
            {Array.from({ length: Math.min(Math.ceil(teaspoons), 40) }).map((_, i) => (
              <div
                key={i}
                className="w-7 h-7 rounded-lg bg-orange-500 text-white flex items-center justify-center text-xs shadow-xs transition-transform hover:scale-125"
                title={`${isHi ? 'चम्मच' : 'Teaspoon'} #${i + 1}`}
              >
                🥄
              </div>
            ))}
            {teaspoons > 40 && (
              <span className="text-xs font-bold text-orange-700 pl-2">
                +{teaspoons - 40} {isHi ? 'और चम्मच!' : 'more spoons!'}
              </span>
            )}
          </div>
        ) : (
          <div className="p-4 rounded-xl bg-emerald-50 text-emerald-800 text-xs font-bold flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            <span>
              {isHi
                ? 'शून्य चीनी चम्मच! शुद्ध, मेटाबॉलिक रूप से स्वच्छ हाइड्रेशन।'
                : 'Zero sugar teaspoons! Pure, metabolically clean hydration.'}
            </span>
          </div>
        )}

        <div className="text-xs text-slate-600 space-y-1 pt-1">
          <p>
            <strong>{isHi ? 'घोषित मीठा तत्व: ' : 'Declared Sweetener: '}</strong>
            <span className="font-mono text-slate-800">{isHi ? currentDrink.sweetenerTypeHi : currentDrink.sweetenerTypeEn}</span>
          </p>
          <p>
            <strong>{isHi ? 'वैज्ञानिक तथ्य: ' : 'Clinical Insight: '}</strong>
            <span>{isHi ? currentDrink.insightHi : currentDrink.insightEn}</span>
          </p>
        </div>
      </div>
    </div>
  );
};
