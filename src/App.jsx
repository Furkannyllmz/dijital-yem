import React, { useState } from 'react';
import { BarChart2 } from 'lucide-react';
import { SCENARIOS, shuffleScenarios } from './data/scenarios';
import {
  loadPersistedStats,
  saveSessionResult,
  resetPersistedStats,
  loadInstructorAuth,
  saveInstructorAuth,
} from './utils/storage';
import WelcomeScreen from './components/WelcomeScreen';
import SimulationScreen from './components/SimulationScreen';
import ResultScreen from './components/ResultScreen';
import InstructorModal from './components/InstructorModal';

export default function App() {
  const [stage, setStage] = useState('welcome'); // 'welcome' | 'simulation' | 'result'
  const [scenarioQueue, setScenarioQueue] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [currentAnswer, setCurrentAnswer] = useState(null);
  const [showLinkModal, setShowLinkModal] = useState(false);
  const [lastSessionRecord, setLastSessionRecord] = useState(null);

  // Initialize statistics and instructor auth/panel state directly from localStorage
  const [persistedStats, setPersistedStats] = useState(() => loadPersistedStats());
  const [instructorAuth, setInstructorAuth] = useState(() => loadInstructorAuth());

  const handleStartSimulation = () => {
    const shuffled = shuffleScenarios(SCENARIOS);
    setScenarioQueue(shuffled);
    setCurrentIndex(0);
    setAnswers([]);
    setCurrentAnswer(null);
    setShowLinkModal(false);
    setLastSessionRecord(null);
    setStage('simulation');
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const recordCurrentDecision = (action, isCorrect) => {
    const activeScenario = scenarioQueue[currentIndex];
    if (!activeScenario || currentAnswer) return;

    const entry = {
      scenarioId: activeScenario.id,
      isTrap: activeScenario.isTrap,
      action,
      isCorrect,
    };

    setCurrentAnswer(entry);
    setAnswers((prev) => [...prev, entry]);
  };

  const handleSelectSafe = () => {
    const activeScenario = scenarioQueue[currentIndex];
    if (!activeScenario) return;
    const isCorrect = !activeScenario.isTrap;
    recordCurrentDecision('marked_safe', isCorrect);
  };

  const handleSelectTrap = () => {
    const activeScenario = scenarioQueue[currentIndex];
    if (!activeScenario) return;
    const isCorrect = activeScenario.isTrap;
    recordCurrentDecision('marked_trap', isCorrect);
  };

  const handleMessageLinkClick = () => {
    const activeScenario = scenarioQueue[currentIndex];
    if (!activeScenario || currentAnswer) return;

    // Only trap links count as a wrong answer; safe (.gov.tr) links show educational info without penalizing
    if (activeScenario.isTrap) {
      recordCurrentDecision('clicked_link', false);
    }
    setShowLinkModal(true);
  };

  const handleNextMessage = () => {
    setShowLinkModal(false);
    const nextIndex = currentIndex + 1;

    if (nextIndex < scenarioQueue.length) {
      setCurrentIndex(nextIndex);
      setCurrentAnswer(null);
      window.scrollTo({ top: 0, behavior: 'instant' });
    } else {
      const { newRecord, updatedStats } = saveSessionResult({
        answers,
      });
      setLastSessionRecord(newRecord);
      setPersistedStats(updatedStats);
      setStage('result');
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  };

  const handleRestartForNewParticipant = () => {
    setStage('welcome');
    setCurrentAnswer(null);
    setAnswers([]);
    setShowLinkModal(false);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const handleOpenInstructorPanel = () => {
    setPersistedStats(loadPersistedStats());
    const updatedAuth = saveInstructorAuth({ isPanelOpen: true });
    setInstructorAuth(updatedAuth);
  };

  const handleCloseInstructorPanel = () => {
    const updatedAuth = saveInstructorAuth({ isPanelOpen: false });
    setInstructorAuth(updatedAuth);
  };

  const handleInstructorLoginSuccess = () => {
    setPersistedStats(loadPersistedStats());
    const updatedAuth = saveInstructorAuth({
      isAuthenticated: true,
      isPanelOpen: true,
    });
    setInstructorAuth(updatedAuth);
  };

  const handleInstructorLogout = () => {
    const updatedAuth = saveInstructorAuth({
      isAuthenticated: false,
      isPanelOpen: false,
    });
    setInstructorAuth(updatedAuth);
  };

  const handleInstructorPasswordUpdate = (newPassword) => {
    const updatedAuth = saveInstructorAuth({
      password: newPassword,
      isCustomPassword: true,
    });
    setInstructorAuth(updatedAuth);
  };

  const handleClearSessions = () => {
    const cleared = resetPersistedStats();
    setPersistedStats(cleared);
  };

  const currentScenario = scenarioQueue[currentIndex] || null;

  return (
    <div className="min-h-screen min-h-[100dvh] w-full max-w-full overflow-x-hidden flex flex-col bg-[#F3F4F6] text-[#111827]">
      {/* Responsive High-Contrast Header */}
      <header className="bg-white border-b-2 border-[#9CA3AF]">
        <div className="w-full max-w-[760px] lg:max-w-[1100px] mx-auto px-3 sm:px-6 py-2.5 lg:py-3.5 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={handleRestartForNewParticipant}
            className="min-h-[52px] min-w-0 flex-1 text-left py-1"
            title="Karşılama ekranına dön"
          >
            <span className="block sm:inline text-[20px] sm:text-[24px] font-extrabold text-[#111827] leading-tight tracking-tight">
              Dijital Yem
            </span>
            <span className="hidden sm:inline text-[22px] font-normal text-[#6B7280] mx-2">
              —
            </span>
            <span className="block sm:inline text-[15px] sm:text-[20px] font-bold text-[#1F2937] leading-tight">
              SMS Güvenlik Atölyesi
            </span>
          </button>

          {/* Accessible Touch-Friendly Instructor Panel Button */}
          <button
            type="button"
            onClick={handleOpenInstructorPanel}
            className="min-h-[52px] shrink-0 text-[16px] sm:text-[17px] font-extrabold text-[#111827] bg-[#F3F4F6] hover:bg-[#E5E7EB] border-2 border-[#4B5563] rounded-xl px-3.5 sm:px-4 py-2 flex items-center gap-2"
          >
            <BarChart2 className="w-5 h-5 shrink-0" strokeWidth={2.3} aria-hidden="true" />
            <span className="sm:hidden">Eğitmen</span>
            <span className="hidden sm:inline">Eğitmen Paneli</span>
          </button>
        </div>
      </header>

      {/* Main Content — Edge-to-Edge on Mobile, Centered Spacious on Desktop */}
      <main className="flex-1 w-full px-2.5 sm:px-6 py-3.5 sm:py-7 lg:py-10">
        {stage === 'welcome' && (
          <WelcomeScreen
            totalCount={SCENARIOS.length}
            onStart={handleStartSimulation}
          />
        )}

        {stage === 'simulation' && currentScenario && (
          <SimulationScreen
            scenario={currentScenario}
            currentIndex={currentIndex}
            totalCount={scenarioQueue.length}
            currentAnswer={currentAnswer}
            showLinkModal={showLinkModal}
            onSelectSafe={handleSelectSafe}
            onSelectTrap={handleSelectTrap}
            onMessageLinkClick={handleMessageLinkClick}
            onCloseLinkModal={() => setShowLinkModal(false)}
            onNext={handleNextMessage}
          />
        )}

        {stage === 'result' && lastSessionRecord && (
          <ResultScreen
            sessionRecord={lastSessionRecord}
            onRestartForNewParticipant={handleRestartForNewParticipant}
          />
        )}
      </main>

      {/* High-Contrast Project Footer */}
      <footer className="border-t-2 border-[#9CA3AF] bg-white py-3.5 px-3 text-center text-[16px] font-bold text-[#1F2937]">
        Dijital Yem – Toplumsal Duyarlılık Projesi
      </footer>

      {/* Instructor Statistics Modal */}
      {instructorAuth.isPanelOpen && (
        <InstructorModal
          persistedStats={persistedStats}
          instructorAuth={instructorAuth}
          onLoginSuccess={handleInstructorLoginSuccess}
          onLogout={handleInstructorLogout}
          onUpdatePassword={handleInstructorPasswordUpdate}
          onClearSessions={handleClearSessions}
          onClose={handleCloseInstructorPanel}
        />
      )}
    </div>
  );
}
