import React, { useState, useEffect } from 'react';
import { TOPICS, getLocalizedTopic } from './data/topics';
import { JourneyStep, TopicId, ParticipantData } from './types';
import { storageService } from './services/storage';
import { visitorTracker } from './services/visitorTracker';
import { useLanguage } from './context/LanguageContext';

// Common Components
import { Navbar } from './components/common/Navbar';
import { Footer } from './components/common/Footer';
import { ProgressBar } from './components/common/ProgressBar';
import { QrCodeModal } from './components/common/QrCodeModal';

// Home Components
import { HeroSection } from './components/home/HeroSection';
import { StatsSection } from './components/home/StatsSection';
import { MythCarousel } from './components/home/MythCarousel';
import { TopicCards } from './components/home/TopicCards';
import { HowItWorks } from './components/home/HowItWorks';
import { AboutCep } from './components/home/AboutCep';

// Journey Components
import { ParticipantDetails } from './components/journey/ParticipantDetails';
import { QuizQuestion } from './components/journey/QuizQuestion';
import { PreResultCard } from './components/journey/PreResultCard';
import { LearnSection } from './components/journey/LearnSection';
import { TopicActivity } from './components/journey/TopicActivity';
import { FinalResultCard } from './components/journey/FinalResultCard';
import { FeedbackForm } from './components/journey/FeedbackForm';
import { ThankYouCard } from './components/journey/ThankYouCard';
import { AllTopicsCompleteCard } from './components/journey/AllTopicsCompleteCard';

// Admin Dashboard
import { AdminDashboard } from './components/admin/AdminDashboard';

export function App() {
  const [currentStep, setCurrentStep] = useState<JourneyStep>('landing');
  const [activeTopicId, setActiveTopicId] = useState<TopicId>('food');
  const [showAdmin, setShowAdmin] = useState(false);
  const [showQrModal, setShowQrModal] = useState(false);

  // Participant & test states
  const [participant, setParticipant] = useState<Partial<ParticipantData>>({
    name: '',
    age: '',
    occupation: '',
    education: '',
    city: '',
  });

  const [userPreAnswers, setUserPreAnswers] = useState<Record<number, string>>({});
  const [userPostAnswers, setUserPostAnswers] = useState<Record<number, string>>({});
  const [preScore, setPreScore] = useState(0);
  const [postScore, setPostScore] = useState(0);

  // Completed topics record for multi-topic badge detection
  const [completedTopics, setCompletedTopics] = useState<
    Record<
      string,
      {
        preScore: number;
        preTotal: number;
        postScore: number;
        postTotal: number;
        improvement: number;
      }
    >
  >({});

  const { language } = useLanguage();
  const activeTopic = getLocalizedTopic(activeTopicId, language);

  // Scroll to top on step change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentStep, activeTopicId]);

  // Check QR-code query parameter or hash on load & track visitor
  useEffect(() => {
    visitorTracker.recordVisit();
    const params = new URLSearchParams(window.location.search);
    if (params.get('source') === 'qr' || window.location.hash === '#qr') {
      // Direct QR-code landing experience
      setCurrentStep('landing');
    }
  }, []);

  // Handlers
  const handleStartExploring = () => {
    const el = document.getElementById('topics');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    } else {
      setCurrentStep('profile');
    }
  };

  const handleHowItWorks = () => {
    const el = document.getElementById('how-it-works');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSelectTopic = (topicId: TopicId) => {
    setActiveTopicId(topicId);
    setUserPreAnswers({});
    setUserPostAnswers({});
    setCurrentStep('profile');
  };

  const handleProfileSubmit = (details: Partial<ParticipantData>) => {
    setParticipant((prev) => ({ ...prev, ...details }));
    setCurrentStep('pretest');
  };

  const handlePreTestComplete = (answers: Record<number, string>) => {
    setUserPreAnswers(answers);
    const questions = activeTopic.preTestQuestions;
    let correctCount = 0;
    questions.forEach((q) => {
      if (answers[q.id] === q.correctAnswer) {
        correctCount++;
      }
    });

    setPreScore(correctCount);
    setCurrentStep('preresult');
  };

  const handleStartLearn = () => {
    setCurrentStep('learn');
  };

  const handleStartActivity = () => {
    setCurrentStep('activity');
  };

  const handleStartPostTest = () => {
    setCurrentStep('posttest');
  };

  const handlePostTestComplete = (answers: Record<number, string>) => {
    setUserPostAnswers(answers);
    const questions = activeTopic.postTestQuestions;
    let correctCount = 0;
    questions.forEach((q) => {
      if (answers[q.id] === q.correctAnswer) {
        correctCount++;
      }
    });

    setPostScore(correctCount);

    const prePct = Math.round((preScore / activeTopic.preTestQuestions.length) * 100);
    const postPct = Math.round((correctCount / questions.length) * 100);
    const improvement = Math.round((postPct - prePct) * 10) / 10;

    // Track completed topic
    setCompletedTopics((prev) => ({
      ...prev,
      [activeTopicId]: {
        preScore,
        preTotal: activeTopic.preTestQuestions.length,
        postScore: correctCount,
        postTotal: questions.length,
        improvement,
      },
    }));

    setCurrentStep('finalresult');
  };

  const handleFeedbackSubmit = (feedbackData: {
    usefulness: number;
    mostUseful: string;
    easyToUnderstand: string;
    wouldRecommend: string;
    takeaway: string;
  }) => {
    const prePct = Math.round((preScore / activeTopic.preTestQuestions.length) * 100);
    const postPct = Math.round((postScore / activeTopic.postTestQuestions.length) * 100);
    const improvement = Math.round((postPct - prePct) * 10) / 10;

    const fullParticipantData: ParticipantData = {
      id: participant.id || `awr-${Date.now().toString().slice(-4)}`,
      name: participant.name || 'Anonymous Learner',
      age: participant.age || 20,
      occupation: participant.occupation || 'Student',
      education: participant.education || 'Undergraduate',
      city: participant.city || 'Campus',
      topic: activeTopicId,
      preTestScore: preScore,
      preTestTotal: activeTopic.preTestQuestions.length,
      postTestScore: postScore,
      postTestTotal: activeTopic.postTestQuestions.length,
      improvementPercentage: improvement,
      feedback: feedbackData,
      createdAt: new Date().toISOString(),
    };

    storageService.saveParticipant(fullParticipantData);
    setCurrentStep('thankyou');
  };

  const handleExploreAnother = (nextTopicId?: TopicId) => {
    const target = nextTopicId || 'health';
    setActiveTopicId(target);
    setUserPreAnswers({});
    setUserPostAnswers({});
    setCurrentStep('profile');
  };

  const handleNavigateHome = () => {
    setCurrentStep('landing');
  };

  const isJourneyStep = [
    'profile',
    'pretest',
    'preresult',
    'learn',
    'activity',
    'posttest',
    'finalresult',
    'feedback',
  ].includes(currentStep);

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFDF9] text-slate-900 selection:bg-emerald-500 selection:text-white">
      {/* Global Navbar */}
      <Navbar
        currentStep={currentStep}
        onNavigate={(step, topic) => {
          if (topic) setActiveTopicId(topic);
          setCurrentStep(step);
        }}
        activeTopic={activeTopicId}
        onOpenAdmin={() => setShowAdmin(true)}
        onOpenQrModal={() => setShowQrModal(true)}
      />

      {/* Dynamic Progress Indicator during Journey */}
      {isJourneyStep && (
        <ProgressBar currentStep={currentStep} topic={activeTopic} />
      )}

      {/* Main Content Areas */}
      <main className="flex-1">
        {/* LANDING PAGE */}
        {currentStep === 'landing' && (
          <div className="space-y-4">
            <HeroSection
              onStartExploring={handleStartExploring}
              onHowItWorks={handleHowItWorks}
              onSelectTopic={handleSelectTopic}
            />
            <StatsSection />
            <MythCarousel />
            <TopicCards
              onSelectTopic={handleSelectTopic}
              completedTopics={completedTopics}
            />
            <HowItWorks />
            <AboutCep />
          </div>
        )}

        {/* 1. PARTICIPANT PROFILE DETAILS */}
        {currentStep === 'profile' && (
          <ParticipantDetails
            topic={activeTopic}
            onSelectTopic={(t) => setActiveTopicId(t)}
            onSubmit={handleProfileSubmit}
            initialData={participant}
          />
        )}

        {/* 2. PRE-TEST (ONE QUESTION AT A TIME) */}
        {currentStep === 'pretest' && (
          <QuizQuestion
            questions={activeTopic.preTestQuestions}
            topic={activeTopic}
            onComplete={handlePreTestComplete}
            title={language === 'hi' ? `${activeTopic.shortTitle} प्रारंभिक पूर्व-परीक्षण` : `${activeTopic.shortTitle} Baseline Pre-Test`}
            isPostTest={false}
          />
        )}

        {/* 3. PRE-TEST RESULT & REVIEW */}
        {currentStep === 'preresult' && (
          <PreResultCard
            score={preScore}
            total={activeTopic.preTestQuestions.length}
            topic={activeTopic}
            questions={activeTopic.preTestQuestions}
            userAnswers={userPreAnswers}
            onContinue={handleStartLearn}
          />
        )}

        {/* 4. MAGAZINE-STYLE LEARNING SECTION */}
        {currentStep === 'learn' && (
          <LearnSection
            topic={activeTopic}
            onContinue={handleStartActivity}
          />
        )}

        {/* 5. INTERACTIVE CHALLENGE / MYTH VS FACT */}
        {currentStep === 'activity' && (
          <TopicActivity
            topic={activeTopic}
            onContinue={handleStartPostTest}
          />
        )}

        {/* 6. POST-TEST (ONE QUESTION AT A TIME) */}
        {currentStep === 'posttest' && (
          <QuizQuestion
            questions={activeTopic.postTestQuestions}
            topic={activeTopic}
            onComplete={handlePostTestComplete}
            title={language === 'hi' ? `${activeTopic.shortTitle} पुनः परीक्षण सत्यापन` : `${activeTopic.shortTitle} Post-Test Verification`}
            isPostTest={true}
          />
        )}

        {/* 7. FINAL RESULTS & DIGITAL BADGE */}
        {currentStep === 'finalresult' && (
          <FinalResultCard
            preScore={preScore}
            preTotal={activeTopic.preTestQuestions.length}
            postScore={postScore}
            postTotal={activeTopic.postTestQuestions.length}
            topic={activeTopic}
            participantName={participant.name || 'AWARE Learner'}
            onContinueToFeedback={() => setCurrentStep('feedback')}
            onRetakeTopic={() => setCurrentStep('pretest')}
          />
        )}

        {/* 8. FEEDBACK FORM */}
        {currentStep === 'feedback' && (
          <FeedbackForm
            topic={activeTopic}
            onSubmit={handleFeedbackSubmit}
          />
        )}

        {/* 9. THANK YOU & NEXT TOPIC SUGGESTION */}
        {currentStep === 'thankyou' && (
          <ThankYouCard
            topic={activeTopic}
            onExploreAnother={handleExploreAnother}
            onGoHome={handleNavigateHome}
            completedTopicsCount={Object.keys(completedTopics).length}
            onViewAllCompleted={() => setCurrentStep('allcompleted')}
          />
        )}

        {/* 10. ALL 3 TOPICS COMPLETED MILESTONE */}
        {currentStep === 'allcompleted' && (
          <AllTopicsCompleteCard
            participantName={participant.name || 'AWARE Master'}
            completedStats={completedTopics}
            onGoHome={handleNavigateHome}
          />
        )}
      </main>

      {/* Global Footer */}
      <Footer
        onSelectTopic={handleSelectTopic}
        onOpenAdmin={() => setShowAdmin(true)}
      />

      {/* Admin Dashboard Protected Modal */}
      {showAdmin && (
        <AdminDashboard onClose={() => setShowAdmin(false)} />
      )}

      {/* QR Code Modal for Mobile Testing */}
      <QrCodeModal isOpen={showQrModal} onClose={() => setShowQrModal(false)} />
    </div>
  );
}

export default App;
