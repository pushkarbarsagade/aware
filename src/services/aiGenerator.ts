import { LearningCard, ParticipantData, QuizQuestion, TopicConfig } from '../types';

export interface TailoredTrackResult {
  topic: TopicConfig;
  source: 'groq' | 'gemini' | 'smart-engine';
  profileTag: string;
}

const GROQ_ENDPOINT = 'https://api.groq.com/openai/v1/chat/completions';
const GROQ_MODEL = 'llama-3.3-70b-versatile';
const GEMINI_ENDPOINT =
  'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent';

function getGroqApiKey(): string {
  const envKey = (import.meta as unknown as { env?: Record<string, string> }).env?.VITE_GROQ_API_KEY;
  if (envKey && envKey.trim()) return envKey.trim();
  try {
    return localStorage.getItem('aware_groq_api_key')?.trim() || '';
  } catch {
    return '';
  }
}

function getGeminiApiKey(): string {
  const envKey = (import.meta as unknown as { env?: Record<string, string> }).env?.VITE_GEMINI_API_KEY;
  if (envKey && envKey.trim()) return envKey.trim();
  try {
    return localStorage.getItem('aware_gemini_api_key')?.trim() || '';
  } catch {
    return '';
  }
}

export function getAgeGroupBucket(ageVal?: number | string): 'youth' | 'adult' | 'senior' {
  const age = Number(ageVal) || 22;
  if (age <= 25) return 'youth';
  if (age <= 44) return 'adult';
  return 'senior';
}

function buildSmartFallbackTrack(
  baseTopic: TopicConfig,
  participant: Partial<ParticipantData>,
  language: 'en' | 'hi'
): TopicConfig {
  const bucket = getAgeGroupBucket(participant.age);
  const occupation = (participant.occupation || 'Participant').toLowerCase();
  const isStudent = bucket === 'youth' || occupation.includes('student');
  const isSeniorOrHome = bucket === 'senior' || occupation.includes('homemaker');

  // Reorder and inject demographic-priority questions & cards from the track pool
  // plus age/occupation-specific tailored items so every demographic gets a distinct experience
  const prePool = [...baseTopic.preTestQuestions];
  const cardPool = [...baseTopic.learningCards];
  const postPool = [...baseTopic.postTestQuestions];

  let customPre: QuizQuestion | null = null;
  let customCard: LearningCard | null = null;
  let customPost: QuizQuestion | null = null;

  if (baseTopic.id === 'food') {
    if (isStudent) {
      customPre = language === 'hi'
        ? {
            id: 901,
            question: 'एक 500 ml एनर्जी ड्रिंक या कोल्ड कॉफी में 28g शुगर लिखा है। इसमें लगभग कितने चम्मच चीनी (4g = 1 चम्मच) होती है?',
            options: [
              { id: 'A', text: 'लगभग 2 चम्मच' },
              { id: 'B', text: 'लगभग 7 पूरी चम्मच चीनी' },
              { id: 'C', text: '1 चम्मच से कम' },
              { id: 'D', text: 'कोई चीनी नहीं क्योंकि यह लिक्विड है' },
            ],
            correctAnswer: 'B',
            explanation: 'हर 4 ग्राम शुगर 1 चम्मच चीनी के बराबर होती है। 28g शुगर का मतलब है 7 पूरी चम्मच अतिरिक्त चीनी, जो तुरंत ब्लड शुगर स्पाइक करती है।',
          }
        : {
            id: 901,
            question: 'A 500 ml campus energy drink or iced coffee lists 28g of Total Sugar. Roughly how many teaspoons of sugar (4g = 1 tsp) are you drinking?',
            options: [
              { id: 'A', text: 'About 2 teaspoons' },
              { id: 'B', text: '7 full teaspoons of sugar' },
              { id: 'C', text: 'Less than 1 teaspoon' },
              { id: 'D', text: 'Zero, because liquid sugar does not count' },
            ],
            correctAnswer: 'B',
            explanation: 'Every 4 grams of sugar equals 1 level teaspoon. A 28g serving packs 7 full teaspoons of fast-absorbing liquid sugar without any moderating fiber.',
          };
      customCard = language === 'hi'
        ? {
            id: 'ai-card-food-youth',
            number: '00',
            title: 'छात्रों व युवाओं के लिए: एनर्जी ड्रिंक्स और प्रोटीन बार का सच',
            subtitle: 'आपकी उम्र और प्रोफाइल के अनुसार विशेष कार्ड',
            badge: 'AI पर्सनलाइज़्ड',
            summary: 'एनर्जी ड्रिंक्स और "जीरो-शुगर" प्रोटीन बार अक्सर लिक्विड शुगर और माल्टोडेक्सट्रिन (GI 110+) से तुरंत ग्लूकोज स्पाइक करते हैं।',
            keyPoints: [
              '4 ग्राम शुगर = 1 पूरा चम्मच चीनी (28g = 7 चम्मच)।',
              'माल्टोडेक्सट्रिन का ग्लाइसेमिक इंडेक्स सामान्य चीनी से भी ज्यादा होता है।',
              'पढ़ाई के दौरान सादा इलेक्ट्रोलाइट पानी और साबुत फल बेहतर ऊर्जा देते हैं।',
            ],
            deepDive: {
              heading: 'युवाओं में थकान और शुगर क्रैश का कारण',
              description: 'लिक्विड शुगर पीने के 30 मिनट बाद इंसुलिन तेजी से बढ़ता है और फिर अचानक शुगर क्रैश होता है, जिससे पढ़ाई या काम में आलस्य आता है।',
              takeaway: 'लेबल पर Total Sugars को 4 से भाग देकर चम्मच गिनें।',
              factNumber: '4g = 1 tsp',
            },
          }
        : {
            id: 'ai-card-food-youth',
            number: '00',
            title: 'For Students & Young Adults: Energy Drinks & Protein Bars',
            subtitle: 'Tailored to your age & occupation profile',
            badge: 'AI Tailored',
            summary: 'Campus energy drinks and "zero-sugar" snack bars frequently hide 6–8 teaspoons of sugar or high-GI maltodextrin (GI 110–185).',
            keyPoints: [
              'Divide Total Sugar grams by 4 to count actual teaspoons (28g = 7 tsp).',
              'Maltodextrin spikes blood glucose faster than table sugar despite "No Added Sugar" claims.',
              'Plain water with electrolytes and whole nuts/fruit sustain focus without a sugar crash.',
            ],
            deepDive: {
              heading: 'Why Liquid Sugar Causes Study Fatigue',
              description: 'Liquid sucrose triggers a rapid insulin surge followed by a sharp reactive glucose dip within 45 minutes, causing mid-lecture brain fog.',
              takeaway: 'Always check Total Sugars ÷ 4 and scan the first 3 ingredients.',
              factNumber: '4g = 1 tsp',
            },
          };
      customPost = language === 'hi'
        ? {
            id: 951,
            question: 'युवाओं के लिए बनाए गए कार्ड के अनुसार, 28g शुगर वाली ड्रिंक में कितने चम्मच चीनी होती है?',
            options: [
              { id: 'A', text: '3 चम्मच' },
              { id: 'B', text: '7 चम्मच (28 ÷ 4)' },
              { id: 'C', text: '14 चम्मच' },
              { id: 'D', text: '1 चम्मच' },
            ],
            correctAnswer: 'B',
            explanation: '4 ग्राम = 1 चम्मच के नियम से 28g ÷ 4 = 7 पूरी चम्मच चीनी होती है।',
          }
        : {
            id: 951,
            question: 'Based on your personalized nutrition card, how many teaspoons of sugar are in a 28g beverage?',
            options: [
              { id: 'A', text: '3 teaspoons' },
              { id: 'B', text: '7 teaspoons (28 ÷ 4)' },
              { id: 'C', text: '14 teaspoons' },
              { id: 'D', text: '1 teaspoon' },
            ],
            correctAnswer: 'B',
            explanation: 'Using the 4g = 1 teaspoon formula, 28g divided by 4 equals 7 full teaspoons of sugar.',
          };
    } else if (isSeniorOrHome) {
      customPre = language === 'hi'
        ? {
            id: 901,
            question: 'दैनिक भोजन में साबुत फल खाना पैकेज्ड "100% फ्रूट जूस" पीने से बेहतर क्यों माना जाता है?',
            options: [
              { id: 'A', text: 'साबुत फल का फाइबर मैट्रिक्स शुगर के अवशोषण को धीमा रखता है' },
              { id: 'B', text: 'जूस में कोई विटामिन नहीं होता' },
              { id: 'C', text: 'साबुत फल में बिल्कुल फ्रुक्टोज नहीं होता' },
              { id: 'D', text: 'पैकेज्ड जूस में ज्यादा फाइबर होता है' },
            ],
            correctAnswer: 'A',
            explanation: 'साबुत फल का प्राकृतिक फाइबर शुगर को धीरे-धीरे रक्त में घुलने देता है, जबकि जूस में फाइबर निकल जाने से ब्लड शुगर तेजी से बढ़ता है।',
          }
        : {
            id: 901,
            question: 'For adults managing blood sugar and family meals, why is eating whole seasonal fruit healthier than packaged "100% Fruit Juice"?',
            options: [
              { id: 'A', text: 'Whole fruit contains a natural fiber matrix that slows sugar absorption' },
              { id: 'B', text: 'Packaged juice contains zero vitamins' },
              { id: 'C', text: 'Whole fruit has no fructose at all' },
              { id: 'D', text: 'Juices have double the dietary fiber' },
            ],
            correctAnswer: 'A',
            explanation: 'Intact cellular fiber in whole fruit slows gastric emptying and prevents sharp blood glucose spikes caused by fiber-stripped juices.',
          };
      customCard = language === 'hi'
        ? {
            id: 'ai-card-food-senior',
            number: '00',
            title: 'पारिवारिक पोषण व ब्लड शुगर नियंत्रण: फाइबर और दाल-चावल',
            subtitle: 'आपकी उम्र और भूमिका के अनुसार विशेष कार्ड',
            badge: 'AI पर्सनलाइज़्ड',
            summary: '45+ उम्र और घरेलू भोजन योजना में साबुत फल का फाइबर और दाल-चावल का प्रोटीन संतुलन सबसे प्रभावी भूमिका निभाता है।',
            keyPoints: [
              'पैकेज्ड जूस के बजाय साबुत फल खाने से ब्लड शुगर अचानक नहीं बढ़ता।',
              'दाल और चावल को मिलाकर खाने से सभी 9 आवश्यक अमीनो एसिड पूरे होते हैं।',
              '"लो-फैट" फ्लेवर्ड दही के बजाय घर का सादा दही चुनें।',
            ],
            deepDive: {
              heading: 'घरेलू भोजन से संपूर्ण पोषण',
              description: 'फ्लेवर्ड योगर्ट में वसा हटाकर 4 चम्मच चीनी मिलाई जाती है, जबकि घर के सादे दही और दाल-चावल से सुरक्षित व संतुलित पोषण मिलता है।',
              takeaway: 'फाइबर युक्त साबुत फल और घर का सादा भोजन प्राथमिकता दें।',
              factNumber: '9 Amino Acids',
            },
          }
        : {
            id: 'ai-card-food-senior',
            number: '00',
            title: 'Family Nutrition & Glucose Control: Fiber & Protein Pairing',
            subtitle: 'Tailored to your age & household profile',
            badge: 'AI Tailored',
            summary: 'For adults 45+ and household meal planners, preserving intact fruit fiber and pairing pulses with grains keeps glucose steady and muscle mass strong.',
            keyPoints: [
              'Whole fruit fiber slows sugar absorption, preventing post-meal glucose spikes.',
              'Traditional Dal + Rice pairing supplies all 9 essential amino acids.',
              'Homemade plain curd avoids the 4 teaspoons of sugar hidden in "low-fat" flavored yogurts.',
            ],
            deepDive: {
              heading: 'Protecting Metabolic Health at Home',
              description: 'Stripping fiber into juice turns fruit sugars into a rapid metabolic load, whereas whole foods and dal-rice combinations support steady energy.',
              takeaway: 'Choose whole fruits and homemade plain curd over packaged substitutes.',
              factNumber: '9 Amino Acids',
            },
          };
      customPost = language === 'hi'
        ? {
            id: 951,
            question: 'दाल और चावल को एक साथ खाने से शरीर को क्या लाभ मिलता है?',
            options: [
              { id: 'A', text: 'शरीर के सभी 9 आवश्यक अमीनो एसिड पूरे हो जाते हैं' },
              { id: 'B', text: 'यह केवल पानी की मात्रा बढ़ाता है' },
              { id: 'C', text: 'इसमें कोई प्रोटीन नहीं होता' },
              { id: 'D', text: 'यह विटामिन D बनाता है' },
            ],
            correctAnswer: 'A',
            explanation: 'दाल और चावल के अमीनो एसिड एक-दूसरे की कमी को पूरा करके संपूर्ण प्रोटीन बनाते हैं।',
          }
        : {
            id: 951,
            question: 'What nutritional advantage does pairing Dal and Rice together provide for maintaining strength with age?',
            options: [
              { id: 'A', text: 'They complement each other to supply all 9 essential amino acids' },
              { id: 'B', text: 'They remove all carbohydrates from the meal' },
              { id: 'C', text: 'They only provide water hydration' },
              { id: 'D', text: 'They replace the need for dietary fiber' },
            ],
            correctAnswer: 'A',
            explanation: 'Pulses and grains complement each other’s limiting amino acids to form a complete protein profile.',
          };
    }
  } else if (baseTopic.id === 'health') {
    if (isSeniorOrHome) {
      customPre = language === 'hi'
        ? {
            id: 902,
            question: '45 वर्ष की आयु के बाद नियमित ब्लड प्रेशर (BP) की जांच कराना क्यों आवश्यक है, भले ही कोई लक्षण न दिखें?',
            options: [
              { id: 'A', text: 'हाई बीपी (हाइपरटेंशन) अक्सर बिना किसी शुरुआती लक्षण के चुपचाप धमनियों को नुकसान पहुंचाता है' },
              { id: 'B', text: 'हाई बीपी होने पर हमेशा तेज सिरदर्द होता है' },
              { id: 'C', text: 'यह केवल 70 वर्ष के बाद ही होता है' },
              { id: 'D', text: 'बीपी मशीन केवल बुखार नापती है' },
            ],
            correctAnswer: 'A',
            explanation: 'हाइपरटेंशन को "साइलेंट किलर" कहा जाता है क्योंकि यह बिना किसी स्पष्ट लक्षण के हृदय और गुर्दों पर दबाव डालता है।',
          }
        : {
            id: 902,
            question: 'Why is regular blood pressure screening critical after age 45 even when a person feels completely fine?',
            options: [
              { id: 'A', text: 'Hypertension usually causes silent arterial damage with no early warning symptoms' },
              { id: 'B', text: 'High BP always triggers immediate severe headaches' },
              { id: 'C', text: 'Blood pressure only changes after age 75' },
              { id: 'D', text: 'BP only rises during high fever' },
            ],
            correctAnswer: 'A',
            explanation: 'Hypertension is predominantly asymptomatic in its early stages, making routine sphygmomanometer checks essential.',
          };
      customCard = language === 'hi'
        ? {
            id: 'ai-card-health-senior',
            number: '00',
            title: '45+ स्वास्थ्य सुरक्षा: साइलेंट हाइपरटेंशन और घाव की देखभाल',
            subtitle: 'आपकी उम्र और प्रोफाइल के अनुसार विशेष कार्ड',
            badge: 'AI पर्सनलाइज़्ड',
            summary: 'बढ़ती उम्र में बिना लक्षण वाले हाई बीपी की नियमित जांच और चोट लगने पर सही प्राथमिक उपचार बेहद जरूरी है।',
            keyPoints: [
              'हाई ब्लड प्रेशर अक्सर बिना सिरदर्द या चक्कर के भी बढ़ सकता है।',
              'खुले घाव पर हाइड्रोजन पेरोक्साइड या तेज़ स्पिरिट लगाने से नई त्वचा कोशिकाएं (फाइब्रोब्लास्ट) नष्ट होती हैं।',
              'साधारण साफ पानी से धोना और पपड़ी न उखाड़ना घाव को तेजी से भरता है।',
            ],
            deepDive: {
              heading: 'नियमित जांच और सुरक्षित प्राथमिक उपचार',
              description: 'हर कुछ महीनों में बीपी और शुगर की जांच कराने से गंभीर जटिलताओं को समय रहते रोका जा सकता है।',
              takeaway: 'लक्षणों का इंतजार न करें—नियमित जांच कराएं और घाव साफ पानी से धोएं।',
              factNumber: '120/80',
            },
          }
        : {
            id: 'ai-card-health-senior',
            number: '00',
            title: 'Adult Health Priority: Silent Hypertension & Safe Wound Care',
            subtitle: 'Tailored to your age profile',
            badge: 'AI Tailored',
            summary: 'Monitoring blood pressure before symptoms appear and avoiding harsh chemicals on minor cuts protects cardiovascular and tissue health.',
            keyPoints: [
              'Hypertension is mostly silent; routine checks catch elevated pressure early.',
              'Avoid pouring hydrogen peroxide or spirit on open cuts—it destroys healing fibroblasts.',
              'Rinse minor wounds gently with clean running water and leave scabs intact.',
            ],
            deepDive: {
              heading: 'Why Routine Screening Matters',
              description: 'Waiting for headaches or dizziness delays hypertension detection. Early lifestyle and medical management prevents heart and kidney strain.',
              takeaway: 'Screen blood pressure regularly and treat cuts gently with clean water.',
              factNumber: '120/80',
            },
          };
      customPost = language === 'hi'
        ? {
            id: 952,
            question: 'ताजे घाव को साफ करने के लिए सबसे सुरक्षित और वैज्ञानिक तरीका क्या है?',
            options: [
              { id: 'A', text: 'साफ बहते पानी से धोना ताकि नई मरम्मत कोशिकाएं सुरक्षित रहें' },
              { id: 'B', text: 'हाइड्रोजन पेरोक्साइड डालना' },
              { id: 'C', text: 'पपड़ी को बार-बार हटाना' },
              { id: 'D', text: 'कच्चा स्पिरिट रगड़ना' },
            ],
            correctAnswer: 'A',
            explanation: 'साफ पानी से धोने पर स्वस्थ फाइब्रोब्लास्ट कोशिकाएं सुरक्षित रहती हैं और घाव जल्दी भरता है।',
          }
        : {
            id: 952,
            question: 'What is the safest way to clean a fresh minor cut without damaging new healing cells?',
            options: [
              { id: 'A', text: 'Rinse gently with clean running water to preserve fibroblasts' },
              { id: 'B', text: 'Pour concentrated hydrogen peroxide directly inside' },
              { id: 'C', text: 'Peel off the protective scab daily' },
              { id: 'D', text: 'Scrub vigorously with alcohol spirit' },
            ],
            correctAnswer: 'A',
            explanation: 'Clean running water removes debris without killing the delicate fibroblasts that rebuild collagen.',
          };
    }
  } else if (baseTopic.id === 'eco') {
    if (isSeniorOrHome) {
      customPre = language === 'hi'
        ? {
            id: 903,
            question: 'घरेलू गीले कचरे (सब्जी के छिलके) को सूखे प्लास्टिक के साथ लैंडफिल में दबाने से क्या मुख्य खतरा होता है?',
            options: [
              { id: 'A', text: 'ऑक्सीजन की कमी से सड़न होकर खतरनाक मीथेन गैस बनती है' },
              { id: 'B', text: 'प्लास्टिक अपने आप खाद बन जाता है' },
              { id: 'C', text: 'मिट्टी तुरंत उपजाऊ हो जाती है' },
              { id: 'D', text: 'कोई गैस नहीं निकलती' },
            ],
            correctAnswer: 'A',
            explanation: 'प्लास्टिक के नीचे दबकर गीला कचरा बिना ऑक्सीजन के सड़ता है और अत्यधिक ज्वलनशील मीथेन गैस छोड़ता है।',
          }
        : {
            id: 903,
            question: 'When household wet kitchen peels are mixed with dry plastic and buried in landfills, what major hazard occurs?',
            options: [
              { id: 'A', text: 'Anaerobic decomposition produces flammable methane gas' },
              { id: 'B', text: 'The plastic naturally turns into compost' },
              { id: 'C', text: 'It purifies groundwater automatically' },
              { id: 'D', text: 'Zero greenhouse gases are released' },
            ],
            correctAnswer: 'A',
            explanation: 'Trapped under plastic without oxygen, food scraps decompose anaerobically into methane—a potent greenhouse and landfill-fire gas.',
          };
    }
  }

  const finalPre = customPre ? [customPre, ...prePool.slice(0, 7)] : prePool;
  const finalCards = customCard ? [customCard, ...cardPool] : cardPool;
  const finalPost = customPost ? [customPost, ...postPool.slice(0, 4)] : postPool;

  // Slightly reorder based on occupation so Working Professionals see stress/labeling early
  if (!isStudent && !isSeniorOrHome && finalPre.length > 2) {
    const rotated = [finalPre[1], finalPre[0], ...finalPre.slice(2)];
    return {
      ...baseTopic,
      preTestQuestions: rotated,
      learningCards: finalCards,
      postTestQuestions: finalPost,
    };
  }

  return {
    ...baseTopic,
    preTestQuestions: finalPre,
    learningCards: finalCards,
    postTestQuestions: finalPost,
  };
}

export async function generateTailoredTrack(
  baseTopic: TopicConfig,
  participant: Partial<ParticipantData>,
  language: 'en' | 'hi'
): Promise<TailoredTrackResult> {
  const age = participant.age || 22;
  const occupation = participant.occupation || 'Student';
  const education = participant.education || 'Undergraduate';
  const experience = participant.experienceLevel || 'Standard';
  const profileTag =
    language === 'hi'
      ? `उम्र ${age} • ${occupation} के लिए तैयार`
      : `Tailored for Age ${age} • ${occupation}`;

  const groqKey = getGroqApiKey();
  const geminiKey = getGeminiApiKey();

  if (!groqKey && !geminiKey) {
    return {
      topic: buildSmartFallbackTrack(baseTopic, participant, language),
      source: 'smart-engine',
      profileTag,
    };
  }

  const langInstruction =
    language === 'hi'
      ? 'Write ALL questions, options, explanations, and learning cards in natural, clear Hindi (Devanagari script).'
      : 'Write ALL questions, options, explanations, and learning cards in clear, accessible English.';

  const prompt = `You are an expert science educator for a Community Engagement Program (CEP) in India.
Generate a personalized awareness journey for a participant with:
- Topic: ${baseTopic.title} (${baseTopic.id})
- Age: ${age} years
- Occupation: ${occupation}
- Education: ${education}
- Challenge Level: ${experience}
- Language: ${langInstruction}

Return ONLY valid JSON matching this exact schema:
{
  "preTestQuestions": [
    {
      "id": 1,
      "question": "string",
      "options": [
        {"id": "A", "text": "string"},
        {"id": "B", "text": "string"},
        {"id": "C", "text": "string"},
        {"id": "D", "text": "string"}
      ],
      "correctAnswer": "A",
      "explanation": "Clear 2-sentence scientific explanation"
    }
  ],
  "learningCards": [
    {
      "id": "card-1",
      "number": "01",
      "title": "string",
      "subtitle": "string",
      "badge": "AI Tailored",
      "summary": "string",
      "keyPoints": ["point 1", "point 2", "point 3"],
      "deepDive": {
        "heading": "string",
        "description": "string",
        "takeaway": "string",
        "factNumber": "short stat"
      }
    }
  ],
  "postTestQuestions": [
    {
      "id": 101,
      "question": "Post-test question directly verifying concepts from learningCards and preTestQuestions",
      "options": [
        {"id": "A", "text": "string"},
        {"id": "B", "text": "string"},
        {"id": "C", "text": "string"},
        {"id": "D", "text": "string"}
      ],
      "correctAnswer": "A",
      "explanation": "string"
    }
  ]
}

Generate exactly 4 preTestQuestions, 3 learningCards explaining those concepts, and 4 postTestQuestions testing those exact concepts tailored to a ${age}-year-old ${occupation}. Keep every field concise so it loads fast.`;

  const isValidParsed = (parsed: any) =>
    parsed &&
    Array.isArray(parsed.preTestQuestions) &&
    parsed.preTestQuestions.length >= 3 &&
    Array.isArray(parsed.learningCards) &&
    parsed.learningCards.length >= 2 &&
    Array.isArray(parsed.postTestQuestions) &&
    parsed.postTestQuestions.length >= 3;

  // 1. Try Groq API first (ultra-fast inference)
  if (groqKey) {
    try {
      const response = await fetch(GROQ_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${groqKey}`,
        },
        body: JSON.stringify({
          model: GROQ_MODEL,
          temperature: 0.7,
          response_format: { type: 'json_object' },
          messages: [
            {
              role: 'system',
              content:
                'You are an expert science educator. Respond strictly with valid JSON matching the requested schema.',
            },
            { role: 'user', content: prompt },
          ],
        }),
      });

      if (!response.ok) {
        throw new Error(`Groq API status ${response.status}`);
      }

      const data = await response.json();
      const rawText = data?.choices?.[0]?.message?.content;
      if (!rawText) {
        throw new Error('Empty Groq response');
      }

      const parsed = JSON.parse(rawText);
      if (isValidParsed(parsed)) {
        return {
          topic: {
            ...baseTopic,
            preTestQuestions: parsed.preTestQuestions,
            learningCards: parsed.learningCards,
            postTestQuestions: parsed.postTestQuestions,
          },
          source: 'groq',
          profileTag,
        };
      }
      throw new Error('Incomplete Groq schema');
    } catch (err) {
      console.warn('Groq API failed, checking Gemini or fallback:', err);
    }
  }

  // 2. Try Gemini API if configured
  if (geminiKey) {
    try {
      const response = await fetch(`${GEMINI_ENDPOINT}?key=${encodeURIComponent(geminiKey)}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: {
            temperature: 0.7,
            responseMimeType: 'application/json',
            thinkingConfig: { thinkingBudget: 0 },
          },
        }),
      });

      if (!response.ok) {
        throw new Error(`Gemini API status ${response.status}`);
      }

      const data = await response.json();
      const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text;
      if (!rawText) {
        throw new Error('Empty Gemini response');
      }

      const parsed = JSON.parse(rawText);
      if (isValidParsed(parsed)) {
        return {
          topic: {
            ...baseTopic,
            preTestQuestions: parsed.preTestQuestions,
            learningCards: parsed.learningCards,
            postTestQuestions: parsed.postTestQuestions,
          },
          source: 'gemini',
          profileTag,
        };
      }

      throw new Error('Incomplete Gemini schema');
    } catch (err) {
      console.warn('Gemini API failed, using smart fallback:', err);
    }
  }

  // 3. Smart demographic fallback if no live AI key succeeded
  return {
    topic: buildSmartFallbackTrack(baseTopic, participant, language),
    source: 'smart-engine',
    profileTag,
  };
}
