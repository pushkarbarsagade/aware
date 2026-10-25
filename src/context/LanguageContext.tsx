import React, { createContext, useContext, useState, useEffect } from 'react';

export type Language = 'en' | 'hi';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const TRANSLATIONS: Record<Language, Record<string, string>> = {
  en: {
    // Navigation
    home: 'Home',
    exploreTopics: 'Explore Topics',
    howItWorks: 'How It Works',
    aboutAware: 'About AWARE',
    startExploring: 'Start Exploring',
    chooseTopic: 'Choose a Topic',
    getQrCode: 'Scan QR on Mobile',

    // Hero
    heroTag: 'Interactive Public Awareness Initiative',
    heroHeadline1: 'How Much Do You',
    heroHeadline2: 'Really Know?',
    heroSubtitle: 'Explore everyday health, nutrition and environmental knowledge — test what you know, discover something new, and see how your awareness changes in 5 minutes.',
    jumpInto: 'Jump right into:',
    nutrition: 'Nutrition',
    humanBody: 'Human Body',
    environment: 'Environment',
    preToPost: 'Pre-Test → Post-Test',

    // Stats
    statTopics: 'Awareness Topics',
    statTopicsSub: 'Nutrition, Human Body, Environment',
    statQuestions: 'Interactive Questions',
    statQuestionsSub: 'Real-life scenarios with zero medical jargon',
    statGoal: 'Goal — Better Awareness',
    statGoalSub: 'Measure your own growth: Before vs After',

    // Myth Carousel
    mythTag: '⚡ Quick 15-Second Reality Check',
    mythTitle: 'Common Misconceptions: Fact or Myth?',
    mythSubtitle: 'Click to test your assumptions on everyday claims before starting a full journey.',
    revealVerdict: 'Reveal The Scientific Verdict →',
    smartHabit: 'Smart Habit',
    prev: 'Previous',
    next: 'Next',

    // Choose Journey
    chooseTrack: 'Interactive Learning Tracks',
    chooseTitle: 'Choose Your Awareness Journey',
    chooseSubtitle: 'Three topics. Three perspectives. One goal — understanding the world around you.',
    track1Badge: 'Track 01 • Fresh & Vital',
    track2Badge: 'Track 02 • Biological Science',
    track3Badge: 'Track 03 • Sustainable Earth',
    exploreNutrition: 'Explore Nutrition',
    exploreHealth: 'Explore Health',
    exploreEco: 'Explore Environment',
    completed: 'Completed',

    // How it works
    howItWorksTag: 'A Scientific Pedagogical Framework',
    howItWorksTitle: 'How It Works',
    howItWorksSubtitle: 'A 5-step evidence-based awareness cycle designed to measure tangible learning growth in 6 minutes.',
    step1Title: 'Tell Us About Yourself',
    step1Desc: 'Enter basic participant details (name, occupation, city). Strictly no medical or sensitive data.',
    step2Title: 'Test Yourself',
    step2Desc: 'Take an 8-question pre-test one at a time to gauge your everyday baseline knowledge.',
    step3Title: 'Learn & Discover',
    step3Desc: 'Explore punchy 45-second articles, bust persistent myths, and engage with interactive models.',
    step4Title: 'Test Again',
    step4Desc: 'Complete the short 5-question post-test to verify what you learned during the module.',
    step5Title: 'See Your Progress',
    step5Desc: 'Compare your scores on the Knowledge Meter and receive a verified digital awareness badge.',
    nextStep: 'Next step',

    // About AWARE
    aboutTag: 'Evidence-Based Public Awareness',
    aboutTitle: 'About the AWARE Initiative',
    aboutP1: 'Scientific understanding shouldn\'t stay locked inside complex research papers or difficult textbooks. AWARE was created to empower everyone with accessible, evidence-based facts directly applicable to everyday life.',
    aboutP2: 'We replace passive reading and dry checklists with an active, inquiry-driven journey where participants can test their assumptions, discover why biological and ecological mechanisms work the way they do, and see tangible proof of their own awareness growth.',
    inquiryDriven: 'Inquiry Driven',
    inquiryDesc: 'Learners actively question assumptions before discovering solutions.',
    privacyFirst: 'Privacy First',
    privacyDesc: 'No passwords, phone numbers, or private medical details requested.',
    methodologyTitle: 'AWARE Methodology & Evaluation',
    verifiedResource: 'Interactive Public Educational Resource',
    scientificallyValidated: 'Scientifically Validated',

    // Journey Steps / Progress Bar
    stepProfile: 'Profile',
    stepPreTest: 'Pre-Test',
    stepLearn: 'Learn',
    stepRetest: 'Retest',
    stepResults: 'Results',

    // Profile Details
    beforeBegin: 'Before We Begin',
    beforeBeginSub: 'Tell us a little about yourself. This information helps us understand the community impact of this awareness activity.',
    selectedTopic: 'Selected Topic',
    switchTopic: 'Switch:',
    yourName: 'Your Name',
    age: 'Age',
    city: 'City / Town',
    occupation: 'Occupation',
    education: 'Education Level',
    challengeLevel: 'Awareness Challenge Level',
    beginner: 'Beginner',
    standard: 'Standard',
    advanced: 'Advanced',
    curiousLearner: 'Curious Learner',
    everydayConsumer: 'Everyday Consumer',
    scienceSeeker: 'Fact & Science Seeker',
    selectOccupation: 'Select Occupation',
    selectEducation: 'Select Education',
    student: 'Student',
    workingProfessional: 'Working Professional',
    selfEmployed: 'Self-employed',
    homemaker: 'Homemaker',
    other: 'Other',
    school: 'School',
    undergraduate: 'Undergraduate',
    postgraduate: 'Postgraduate',
    privacyNotice: 'No phone number, email, Aadhaar, or personal medical details are collected. All inputs are used strictly for anonymous awareness analytics.',
    continuePreTest: 'Continue to Pre-Test',

    // Quiz Questions
    questionTracker: 'QUESTION',
    chooseBeforeContinue: 'Choose an answer before continuing.',
    nextQuestion: 'Next Question',
    submitPreTest: 'Submit Pre-Test →',
    submitPostTest: 'Submit & See Final Results →',
    testingBaseline: 'Testing initial baseline knowledge',
    verifyingGain: 'Verifying your knowledge gain',

    // Pre Result
    preTestCompleted: 'Pre-Test Completed',
    awarenessScore: 'Awareness Score',
    baselineLabel: 'Baseline',
    startLearning: 'Start Learning',
    reviewQuestions: 'Review Questions & Why?',
    hideReview: 'Hide Explanations',
    yourChoice: 'Your choice:',
    correctFact: 'Correct fact:',
    whyHeader: '💡 Why?',

    // Learn Section
    learnTitle: 'Learn the Science',
    learnSubtitle: 'Four concise, evidence-based insights to dispel everyday misconceptions. Tap the audio button on any card to listen aloud!',
    listenAudio: 'Listen (45s)',
    stopAudio: 'Stop',
    learnMore: '+ Learn More',
    secRead: '45 sec read',
    takeChallenge: 'Take Interactive Challenge',
    readyForChallenge: 'Ready to Put This Knowledge to the Test?',

    // Results & Badges
    evalComplete: 'Evaluation Complete',
    youMadeIt: 'You Made It! 🎉',
    growthAnalysis: 'Knowledge Growth Analysis',
    beforePre: 'Before (Pre-Test)',
    afterPost: 'After (Post-Test)',
    awarenessGain: 'Awareness Gain',
    awarenessMeter: 'AWARENESS METER',
    mastery: 'Mastery',
    officialCredential: 'Official Credential',
    verifiedBadge: 'Your Verified Digital Badge',
    downloadCert: 'Download Certificate (PNG)',
    print: 'Print',
    shareGrowth: 'Share My Growth',
    linkCopied: 'Link Copied!',
    retakeTopic: 'Retake Topic',
    provideFeedback: 'Provide Feedback →',
    coreKnowledge: 'Core Awareness Knowledge',
    showSugarCalculator: 'Try Interactive Beverage Sugar Calculator',
    hideSugarCalculator: 'Hide Beverage Sugar Calculator',
    methodologyPreTitle: 'Pre-Test Baseline:',
    methodologyPreDesc: 'Standardized 8-question pre-test measures initial knowledge without early answer leakage.',
    methodologyScaffTitle: 'Interactive Scaffolding:',
    methodologyScaffDesc: 'Engages curiosity through Myth vs Fact reveals, food label analysis, and waste sorting challenges.',
    methodologyFormulaTitle: 'Measured Growth Formula:',
    methodologyFormulaDesc: 'Improvement is calculated using standard educational metrics:',
    footerDesc: 'An interactive public educational awareness platform bridging the gap between scientific consensus and everyday choices across nutrition, physiology, and environmental waste.',
    footerZeroTrackers: 'Zero intrusive trackers • Privacy respecting • Open educational resource',
    footerDisclaimerTitle: 'Educational Disclaimer:',
    footerDisclaimerDesc: 'This website is developed exclusively for general educational awareness and public scientific literacy. It is not a diagnostic tool or substitute for professional medical, nutritional, or municipal regulatory advice.',
    footerMadeWith: 'Made with for AWARE Public Initiative',
    footerFaculty: 'Faculty & Admin Portal',
    backToTop: 'Back to Top',
    programResources: 'Program & Resources',
    awarenessTracks: 'Awareness Journeys',
    trackNutrition: 'Food & Nutrition',
    trackHealth: 'Health & Human Body',
    trackEco: 'Environment & Waste',

    // Feedback
    communityFeedback: 'Community Feedback',
    oneLastQuestion: 'One Last Question',
    feedbackSub: 'Your feedback directly informs our educational initiative and future public awareness modules.',
    q1Useful: '1. How useful was this activity for you?',
    notUseful: '1 — Not useful',
    veryUseful: '5 — Very useful',
    q2Part: '2. Which part did you find most useful?',
    q3Easy: '3. Was the information easy to understand?',
    q4Recommend: '4. Would you recommend this activity to classmates or family?',
    q5Learned: '5. What is one new thing or habit you learned today?',
    completeJourney: 'Complete Awareness Journey →',

    // Thank You
    thankYouTitle: 'Thank You for Learning With AWARE.',
    thankYouSubtitle: 'Awareness begins with curiosity.',
    brandMotto: 'Learn. Question. Understand.',
    overallCompletion: 'Overall Program Completion',
    viewMasterTrophy: 'View All-Tracks Master Trophy Badge →',
    backHome: 'Back to Home',

    // All Completed
    grandMilestone: 'Grand Program Milestone',
    awareCompleteTitle: '🎉 AWARE COMPLETE',
    comprehensiveSummary: 'Comprehensive Learning Summary',
    highestHonor: 'Highest Platform Honor',
  },

  hi: {
    // Navigation
    home: 'होम',
    exploreTopics: 'विषय देखें',
    howItWorks: 'यह कैसे काम करता है',
    aboutAware: 'अवेयर के बारे में',
    startExploring: 'शुरुआत करें',
    chooseTopic: 'विषय चुनें',
    getQrCode: 'मोबाइल पर QR स्कैन करें',

    // Hero
    heroTag: 'जन जागरूकता पहल',
    heroHeadline1: 'आप वास्तव में',
    heroHeadline2: 'कितना जानते हैं?',
    heroSubtitle: 'दैनिक स्वास्थ्य, पोषण और पर्यावरण से जुड़े ज्ञान को जानें — अपनी जानकारी परखें, कुछ नया सीखें और देखें कि आपकी जागरूकता में 5 मिनट में क्या बदलाव आता है।',
    jumpInto: 'सीधे शुरू करें:',
    nutrition: 'पोषण',
    humanBody: 'मानव शरीर',
    environment: 'पर्यावरण',
    preToPost: 'पूर्व-परीक्षण → पुनः परीक्षण',

    // Stats
    statTopics: 'जागरूकता विषय',
    statTopicsSub: 'पोषण, मानव शरीर, पर्यावरण',
    statQuestions: 'संवादात्मक प्रश्न',
    statQuestionsSub: 'वास्तविक जीवन से जुड़े बिना किसी जटिल भाषा के प्रश्न',
    statGoal: 'लक्ष्य — बेहतर जागरूकता',
    statGoalSub: 'अपनी प्रगति मापें: पहले बनाम बाद में',

    // Myth Carousel
    mythTag: '⚡ त्वरित 15-सेकंड की हकीकत जांच',
    mythTitle: 'आम भ्रांतियां: सच या मिथक?',
    mythSubtitle: 'पूरी यात्रा शुरू करने से पहले सामान्य दावों पर अपनी समझ परखें।',
    revealVerdict: 'वैज्ञानिक फैसला देखें →',
    smartHabit: 'स्वस्थ आदत',
    prev: 'पिछला',
    next: 'अगला',

    // Choose Journey
    chooseTrack: 'संवादात्मक शिक्षण ट्रैक',
    chooseTitle: 'अपनी जागरूकता यात्रा चुनें',
    chooseSubtitle: 'तीन विषय। तीन दृष्टिकोण। एक लक्ष्य — अपने आसपास की दुनिया को समझना।',
    track1Badge: 'ट्रैक 01 • ताजगी और ऊर्जा',
    track2Badge: 'ट्रैक 02 • जैविक विज्ञान',
    track3Badge: 'ट्रैक 03 • टिकाऊ पृथ्वी',
    exploreNutrition: 'पोषण यात्रा शुरू करें',
    exploreHealth: 'स्वास्थ्य यात्रा शुरू करें',
    exploreEco: 'पर्यावरण यात्रा शुरू करें',
    completed: 'पूर्ण हुआ',

    // How it works
    howItWorksTag: 'वैज्ञानिक शैक्षणिक ढांचा',
    howItWorksTitle: 'यह कैसे काम करता है',
    howItWorksSubtitle: '6 मिनट में वास्तविक ज्ञान वृद्धि को मापने के लिए 5-चरणीय साक्ष्य-आधारित चक्र।',
    step1Title: 'अपने बारे में बताएं',
    step1Desc: 'सामान्य विवरण (नाम, पेशा, शहर) दर्ज करें। कोई संवेदनशील जानकारी नहीं ली जाती।',
    step2Title: 'स्वयं को परखें',
    step2Desc: 'अपनी बुनियादी जानकारी जांचने के लिए 8 प्रश्नों का पूर्व-परीक्षण दें।',
    step3Title: 'सीखें और समझें',
    step3Desc: '45-सेकंड के लेख पढ़ें, मिथकों का सच जानें और संवादात्मक मॉडल देखें।',
    step4Title: 'पुनः परीक्षण दें',
    step4Desc: 'आपने क्या सीखा, इसकी पुष्टि के लिए 5 प्रश्नों का पोस्ट-टेस्ट दें।',
    step5Title: 'अपनी प्रगति देखें',
    step5Desc: 'नॉलेज मीटर पर स्कोर की तुलना करें और अपना डिजिटल जागरूकता बैज प्राप्त करें।',
    nextStep: 'अगला चरण',

    // About AWARE
    aboutTag: 'साक्ष्य-आधारित जन जागरूकता',
    aboutTitle: 'अवेयर पहल के बारे में',
    aboutP1: 'वैज्ञानिक ज्ञान जटिल शोध पत्रों में बंद नहीं रहना चाहिए। अवेयर का उद्देश्य सभी को दैनिक जीवन में उपयोगी, वैज्ञानिक और प्रमाणित ज्ञान से सशक्त बनाना है।',
    aboutP2: 'हम नीरस सर्वे और उबाऊ किताबों के बजाय एक सक्रिय सीखने की यात्रा प्रदान करते हैं जहां आप अपनी धारणाओं का परीक्षण कर सकते हैं और अपनी प्रगति देख सकते हैं।',
    inquiryDriven: 'जिज्ञासा आधारित',
    inquiryDesc: 'समाधान जानने से पहले प्रतिभागी अपनी समझ पर सवाल उठाते हैं।',
    privacyFirst: 'पूर्ण गोपनीयता',
    privacyDesc: 'कोई पासवर्ड, फोन नंबर या व्यक्तिगत मेडिकल विवरण नहीं मांगा जाता।',
    methodologyTitle: 'अवेयर कार्यप्रणाली और मूल्यांकन',
    verifiedResource: 'संवादात्मक जन-शैक्षणिक संसाधन',
    scientificallyValidated: 'वैज्ञानिक रूप से प्रमाणित',

    // Journey Steps / Progress Bar
    stepProfile: 'प्रोफ़ाइल',
    stepPreTest: 'पूर्व-परीक्षण',
    stepLearn: 'सीखें',
    stepRetest: 'पुनः परीक्षण',
    stepResults: 'परिणाम',

    // Profile Details
    beforeBegin: 'शुरू करने से पहले',
    beforeBeginSub: 'अपने बारे में संक्षेप में बताएं। यह जानकारी हमें इस जागरूकता पहल के प्रभाव को समझने में मदद करती है।',
    selectedTopic: 'चयनित विषय',
    switchTopic: 'बदलें:',
    yourName: 'आपका नाम',
    age: 'आयु',
    city: 'शहर / कस्बा',
    occupation: 'पेशा',
    education: 'शिक्षा का स्तर',
    challengeLevel: 'चुनौती का स्तर',
    beginner: 'आरंभिक',
    standard: 'मानक',
    advanced: 'उन्नत',
    curiousLearner: 'जिज्ञासु शिक्षार्थी',
    everydayConsumer: 'दैनिक उपभोक्ता',
    scienceSeeker: 'विज्ञान अन्वेषक',
    selectOccupation: 'पेशा चुनें',
    selectEducation: 'शिक्षा चुनें',
    student: 'विद्यार्थी',
    workingProfessional: 'कार्यरत पेशेवर',
    selfEmployed: 'स्व-नियोजित',
    homemaker: 'गृहिणी',
    other: 'अन्य',
    school: 'विद्यालय',
    undergraduate: 'स्नातक (UG)',
    postgraduate: 'परास्नातक (PG)',
    privacyNotice: 'कोई फोन नंबर, ईमेल, आधार या मेडिकल विवरण नहीं लिया जाता। डेटा का उपयोग केवल अनाम सांख्यिकी के लिए होता है।',
    continuePreTest: 'पूर्व-परीक्षण शुरू करें',

    // Quiz Questions
    questionTracker: 'प्रश्न',
    chooseBeforeContinue: 'आगे बढ़ने से पहले एक उत्तर चुनें।',
    nextQuestion: 'अगला प्रश्न',
    submitPreTest: 'पूर्व-परीक्षण जमा करें →',
    submitPostTest: 'अंतिम परिणाम देखें →',
    testingBaseline: 'प्रारंभिक जानकारी की जांच',
    verifyingGain: 'सीखी गई जानकारी का सत्यापन',

    // Pre Result
    preTestCompleted: 'पूर्व-परीक्षण पूर्ण हुआ',
    awarenessScore: 'जागरूकता स्कोर',
    baselineLabel: 'बुनियादी स्तर',
    startLearning: 'सीखना शुरू करें',
    reviewQuestions: 'प्रश्न और कारण देखें (Why?)',
    hideReview: 'समीक्षा छिपाएं',
    yourChoice: 'आपका उत्तर:',
    correctFact: 'सही तथ्य:',
    whyHeader: '💡 कारण (Why?)',

    // Learn Section
    learnTitle: 'विज्ञान को समझें',
    learnSubtitle: 'दैनिक भ्रांतियों को दूर करने के लिए चार संक्षिप्त वैज्ञानिक तथ्य। सुनने के लिए ऑडियो बटन दबाएं!',
    listenAudio: 'ऑडियो सुनें (45s)',
    stopAudio: 'रोकें',
    learnMore: '+ और जानें',
    secRead: '45 सेकंड पाठ',
    takeChallenge: 'संवादात्मक चुनौती लें',
    readyForChallenge: 'ज्ञान का परीक्षण करने के लिए तैयार हैं?',

    // Results & Badges
    evalComplete: 'मूल्यांकन पूर्ण',
    youMadeIt: 'बधाई हो, आपने कर दिखाया! 🎉',
    growthAnalysis: 'जागरूकता वृद्धि विश्लेषण',
    beforePre: 'पहले (पूर्व-परीक्षण)',
    afterPost: 'बाद में (पुनः परीक्षण)',
    awarenessGain: 'ज्ञान में वृद्धि',
    awarenessMeter: 'नॉलेज मीटर',
    mastery: 'दक्षता',
    officialCredential: 'आधिकारिक प्रमाण-पत्र',
    verifiedBadge: 'आपका सत्यापित डिजिटल बैज',
    downloadCert: 'प्रमाण-पत्र डाउनलोड करें (PNG)',
    print: 'प्रिंट करें',
    shareGrowth: 'अपनी प्रगति साझा करें',
    linkCopied: 'लिंक कॉपी हो गया!',
    retakeTopic: 'विषय दोबारा पढ़ें',
    provideFeedback: 'फीडबैक दें →',
    coreKnowledge: 'मुख्य जागरूकता ज्ञान',
    showSugarCalculator: 'संवादात्मक पेय शर्करा कैलकुलेटर चलाएं',
    hideSugarCalculator: 'पेय शर्करा कैलकुलेटर छिपाएं',
    methodologyPreTitle: 'पूर्व-परीक्षण बुनियादी जांच:',
    methodologyPreDesc: 'मानकीकृत 8-प्रश्नों का पूर्व-परीक्षण बिना उत्तर लीक किए प्रारंभिक ज्ञान को मापता है।',
    methodologyScaffTitle: 'संवादात्मक शिक्षण:',
    methodologyScaffDesc: 'मिथक बनाम सच, खाद्य लेबल विश्लेषण और कचरा पृथक्करण द्वारा जिज्ञासा को प्रेरित करता है।',
    methodologyFormulaTitle: 'मापी गई प्रगति का सूत्र:',
    methodologyFormulaDesc: 'प्रगति की गणना शैक्षणिक मानकों के अनुसार की जाती है:',
    footerDesc: 'पोषण, शरीर विज्ञान और अपशिष्ट पर्यावरण में वैज्ञानिक तथ्यों और दैनिक विकल्पों के बीच की खाई को पाटने वाला जन-जागरूकता मंच।',
    footerZeroTrackers: 'शून्य ट्रैकर • पूर्ण गोपनीयता • खुला शैक्षणिक संसाधन',
    footerDisclaimerTitle: 'शैक्षणिक अस्वीकरण:',
    footerDisclaimerDesc: 'यह वेबसाइट केवल सामान्य जन-जागरूकता और वैज्ञानिक साक्षरता के लिए बनाई गई है। यह किसी चिकित्सीय परामर्श या आधिकारिक सलाह का विकल्प नहीं है।',
    footerMadeWith: 'अवेयर जन-पहल के लिए प्रेमपूर्वक निर्मित',
    footerFaculty: 'संकाय और व्यवस्थापक पोर्टल',
    backToTop: 'ऊपर जाएं',
    programResources: 'कार्यक्रम और संसाधन',
    awarenessTracks: 'जागरूकता यात्राएं',
    trackNutrition: 'भोजन और पोषण',
    trackHealth: 'स्वास्थ्य और मानव शरीर',
    trackEco: 'पर्यावरण और कचरा प्रबंधन',

    // Feedback
    communityFeedback: 'सामुदायिक प्रतिक्रिया',
    oneLastQuestion: 'एक अंतिम प्रश्न',
    feedbackSub: 'आपकी प्रतिक्रिया हमारे भविष्य के जन-जागरूकता कार्यक्रमों को बेहतर बनाने में मदद करती है।',
    q1Useful: '1. यह गतिविधि आपके लिए कितनी उपयोगी रही?',
    notUseful: '1 — उपयोगी नहीं',
    veryUseful: '5 — बहुत उपयोगी',
    q2Part: '2. कौन सा हिस्सा सबसे ज्यादा उपयोगी लगा?',
    q3Easy: '3. क्या जानकारी समझने में आसान थी?',
    q4Recommend: '4. क्या आप इसे अपने दोस्तों या परिवार को सुझाएंगे?',
    q5Learned: '5. आज आपने कौन सी एक नई बात या आदत सीखी?',
    completeJourney: 'जागरूकता यात्रा पूर्ण करें →',

    // Thank You
    thankYouTitle: 'अवेयर के साथ सीखने के लिए धन्यवाद।',
    thankYouSubtitle: 'जागरूकता की शुरुआत जिज्ञासा से होती है।',
    brandMotto: 'Learn. Question. Understand.',
    overallCompletion: 'समग्र कार्यक्रम पूर्णता',
    viewMasterTrophy: 'सभी ट्रैक का मास्टर ट्रॉफी बैज देखें →',
    backHome: 'होम पेज पर वापस जाएं',

    // All Completed
    grandMilestone: 'भव्य कार्यक्रम उपलब्धि',
    awareCompleteTitle: '🎉 अवेयर पूर्ण हुआ',
    comprehensiveSummary: 'समग्र शिक्षण सारांश',
    highestHonor: 'सर्वोच्च मंच सम्मान',
  },
};

const LanguageContext = createContext<LanguageContextType>({
  language: 'en',
  setLanguage: () => {},
  t: (key: string) => key,
});

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>('en');

  useEffect(() => {
    const saved = localStorage.getItem('aware_language_v1') as Language;
    if (saved === 'en' || saved === 'hi') {
      setLanguageState(saved);
    }
  }, []);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem('aware_language_v1', lang);
  };

  const t = (key: string): string => {
    return TRANSLATIONS[language]?.[key] || TRANSLATIONS.en?.[key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);
