import React, { useEffect, useRef } from 'react';
import {
  ShieldCheck,
  ShieldAlert,
  CheckCircle2,
  XCircle,
  ArrowRight,
} from 'lucide-react';
import PhoneMockup from './PhoneMockup';
import LinkTrapModal from './LinkTrapModal';

function getFeedbackContent(scenario, answer) {
  if (!answer) return null;

  if (answer.isCorrect && scenario.isTrap) {
    return {
      isCorrect: true,
      badge: 'DOĞRU CEVAP',
      title: 'Tebrikler! Bu mesaj bir dolandırıcı tuzağıydı.',
      explanation:
        'Mesajdaki tehlike işaretlerini doğru fark ettiniz ve dolandırıcılara inanmadınız.',
    };
  }

  if (answer.isCorrect && !scenario.isTrap) {
    return {
      isCorrect: true,
      badge: 'DOĞRU CEVAP',
      title: 'Tebrikler! Bu mesaj gerçek ve güvenliydi.',
      explanation:
        'Bu mesajda sizden para, kart bilgisi veya şifre istenmiyor; yalnızca resmi bilgilendirme yapılıyor.',
    };
  }

  if (answer.action === 'clicked_link') {
    return {
      isCorrect: false,
      badge: 'YANLIŞ CEVAP',
      title: 'Mesajın içindeki sahte adrese dokundunuz.',
      explanation:
        'Dolandırıcılar korku veya merak uyandırarak mesajdaki mavi yazılı adrese dokunmanızı ister. Kısa mesajlardaki mavi adreslere hiçbir zaman dokunmayın.',
    };
  }

  if (!answer.isCorrect && scenario.isTrap) {
    return {
      isCorrect: false,
      badge: 'YANLIŞ CEVAP',
      title: 'Dikkat! Bu mesaj gerçek değil, dolandırıcı tuzağıydı.',
      explanation:
        'Resmi bir kurumdan veya yakınınızdan gelmiş gibi görünse de kart bilgilerinizi veya paranızı almak için gönderilmiş sahte bir mesajdır.',
    };
  }

  return {
    isCorrect: false,
    badge: 'YANLIŞ CEVAP',
    title: 'Bu mesaj tuzak değildi, güvenli bir bilgilendirmeydi.',
    explanation:
      'Tedbirli olmanız çok güzel; ancak bu mesajda para, kart şifresi veya sahte bir adres bulunmadığı için gerçek bir kurum mesajıdır.',
  };
}

function getClueBadgeStyle(tone) {
  if (tone === 'danger') {
    return 'bg-[#B91C1C] text-white';
  }
  if (tone === 'warning') {
    return 'bg-[#92400E] text-white';
  }
  return 'bg-[#15803D] text-white';
}

export default function SimulationScreen({
  scenario,
  currentIndex,
  totalCount,
  currentAnswer,
  showLinkModal,
  onSelectSafe,
  onSelectTrap,
  onMessageLinkClick,
  onCloseLinkModal,
  onNext,
}) {
  const progressPercent = Math.round(((currentIndex + 1) / totalCount) * 100);
  const feedback = getFeedbackContent(scenario, currentAnswer);
  const isAnswered = Boolean(currentAnswer);
  const isLastMessage = currentIndex + 1 === totalCount;
  const feedbackRef = useRef(null);

  useEffect(() => {
    if (isAnswered && !showLinkModal && feedbackRef.current) {
      const timer = setTimeout(() => {
        feedbackRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }, 60);
      return () => clearTimeout(timer);
    }
  }, [isAnswered, showLinkModal]);

  return (
    <section className="w-full max-w-[760px] mx-auto space-y-4 lg:space-y-5">
      {/* Progress Card */}
      <div className="bg-white border-2 border-[#9CA3AF] rounded-2xl px-4 sm:px-6 py-3.5 sm:py-4 space-y-2.5 shadow-sm">
        <div className="flex items-center justify-between gap-2">
          <div className="text-[20px] sm:text-[22px] font-extrabold text-[#111827]">
            Soru {currentIndex + 1} / {totalCount}
          </div>
        </div>
        <div
          className="w-full h-4 bg-[#D1D5DB] rounded-full overflow-hidden border border-[#9CA3AF]"
          role="progressbar"
          aria-valuenow={currentIndex + 1}
          aria-valuemin={1}
          aria-valuemax={totalCount}
          aria-label={`İlerleme: ${totalCount} sorudan ${currentIndex + 1}. soru`}
        >
          <div
            className="h-full bg-[#15803D] transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      {/* Realistic High-Contrast Phone Mockup */}
      <PhoneMockup
        scenario={scenario}
        isInteractive={!isAnswered}
        showHighlights={isAnswered}
        onMessageLinkClick={onMessageLinkClick}
      />

      {/* Decision Buttons (Before Answering) */}
      {!isAnswered && (
        <div className="bg-white border-2 border-[#9CA3AF] rounded-2xl p-4 sm:p-6 space-y-4 shadow-sm">
          <p className="text-center text-[20px] sm:text-[22px] font-extrabold text-[#111827]">
            Bu mesaj gerçek mi, yoksa tuzak mı?
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
            <button
              type="button"
              onClick={onSelectSafe}
              className="w-full min-h-[64px] bg-[#15803D] hover:bg-[#166534] active:bg-[#14532D] text-white rounded-xl px-4 py-3.5 flex items-center justify-center gap-3 text-[21px] sm:text-[22px] font-extrabold shadow-sm"
            >
              <ShieldCheck className="w-7 h-7 shrink-0" strokeWidth={2.5} aria-hidden="true" />
              <span>GÜVENLİ (Gerçek)</span>
            </button>

            <button
              type="button"
              onClick={onSelectTrap}
              className="w-full min-h-[64px] bg-[#B91C1C] hover:bg-[#991B1B] active:bg-[#7F1D1D] text-white rounded-xl px-4 py-3.5 flex items-center justify-center gap-3 text-[21px] sm:text-[22px] font-extrabold shadow-sm"
            >
              <ShieldAlert className="w-7 h-7 shrink-0" strokeWidth={2.5} aria-hidden="true" />
              <span>TUZAK (Dolandırıcı)</span>
            </button>
          </div>
        </div>
      )}

      {/* Instant Educational Feedback Screen (Green: Correct / Red: Wrong) */}
      {isAnswered && feedback && (
        <div
          ref={feedbackRef}
          className={`rounded-2xl p-4 sm:p-6 lg:p-7 space-y-5 border-[3px] shadow-sm ${
            feedback.isCorrect
              ? 'bg-[#F0FDF4] border-[#15803D]'
              : 'bg-[#FEF2F2] border-[#B91C1C]'
          }`}
          aria-live="polite"
        >
          {/* High-Contrast Verdict Banner */}
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              {feedback.isCorrect ? (
                <CheckCircle2
                  className="w-10 h-10 text-[#15803D] shrink-0"
                  strokeWidth={2.6}
                  aria-hidden="true"
                />
              ) : (
                <XCircle
                  className="w-10 h-10 text-[#B91C1C] shrink-0"
                  strokeWidth={2.6}
                  aria-hidden="true"
                />
              )}
              <span
                className={`inline-block text-[20px] sm:text-[22px] font-extrabold px-4 py-1.5 rounded-lg tracking-wide ${
                  feedback.isCorrect
                    ? 'bg-[#15803D] text-white'
                    : 'bg-[#B91C1C] text-white'
                }`}
              >
                {feedback.badge}
              </span>
            </div>

            <h3
              className={`text-[23px] sm:text-[26px] font-extrabold leading-snug ${
                feedback.isCorrect ? 'text-[#14532D]' : 'text-[#7F1D1D]'
              }`}
            >
              {feedback.title}
            </h3>

            <p className="text-[19px] sm:text-[21px] text-[#111827] font-semibold leading-relaxed">
              {feedback.explanation}
            </p>
          </div>

          {/* Short, Jargon-Free Explanation Points */}
          <div className="bg-white border-2 border-[#9CA3AF] rounded-xl p-4 space-y-3.5">
            <h4 className="text-[20px] sm:text-[21px] font-extrabold text-[#111827]">
              {scenario.isTrap
                ? 'Neden Tuzak? Nasıl Anlaşılır?'
                : 'Neden Güvenli? Nasıl Anlaşılır?'}
            </h4>

            <ul className="space-y-3">
              {scenario.clues.map((clue, idx) => (
                <li
                  key={idx}
                  className="bg-[#F3F4F6] border border-[#9CA3AF] rounded-xl p-3.5 space-y-1.5"
                >
                  <span
                    className={`inline-block text-[17px] font-extrabold px-3 py-1 rounded-md ${getClueBadgeStyle(
                      clue.tone
                    )}`}
                  >
                    {clue.tag}
                  </span>
                  <p className="text-[19px] sm:text-[20px] text-[#111827] font-medium leading-relaxed">
                    {clue.text}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          {/* Proceed to Next Question Button */}
          <button
            type="button"
            onClick={onNext}
            className="w-full min-h-[64px] bg-[#111827] hover:bg-[#030712] text-white text-[22px] font-extrabold rounded-xl px-5 py-4 flex items-center justify-center gap-3 shadow-sm"
          >
            <span>
              {isLastMessage ? 'Sonuçları Gör' : 'Sıradaki Soruya Geç'}
            </span>
            <ArrowRight className="w-7 h-7 shrink-0" strokeWidth={2.8} aria-hidden="true" />
          </button>
        </div>
      )}

      {/* Interactive Link Trap Warning Dialog */}
      {showLinkModal && (
        <LinkTrapModal scenario={scenario} onClose={onCloseLinkModal} />
      )}
    </section>
  );
}
