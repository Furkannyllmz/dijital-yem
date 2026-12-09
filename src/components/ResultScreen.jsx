import React from 'react';
import { RotateCcw, Award } from 'lucide-react';
import { formatScoreAccusative } from '../utils/storage';

export default function ResultScreen({
  sessionRecord,
  onRestartForNewParticipant,
}) {
  if (!sessionRecord) return null;

  const scoreHeadline = `${sessionRecord.totalCount} sorudan ${formatScoreAccusative(
    sessionRecord.correctCount
  )} bildiniz!`;

  return (
    <section className="w-full max-w-[760px] mx-auto">
      <div className="bg-white border-[3px] border-[#15803D] rounded-2xl p-5 sm:p-8 lg:p-10 space-y-6 shadow-sm">
        <div className="text-center">
          <h2 className="text-[28px] sm:text-[34px] font-extrabold text-[#111827] leading-tight">
            Simülasyon Tamamlandı
          </h2>
        </div>

        {/* Main Total Score Highlight Banner */}
        <div className="bg-[#DCFCE7] border-2 border-[#15803D] rounded-2xl p-5 sm:p-6 text-center space-y-2.5">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-[#15803D] text-white">
            <Award className="w-7 h-7" strokeWidth={2.4} aria-hidden="true" />
          </div>
          <p className="text-[26px] sm:text-[32px] font-extrabold text-[#14532D] leading-snug">
            {scoreHeadline}
          </p>
          <p className="text-[20px] sm:text-[22px] font-extrabold text-[#111827]">
            Başarı Oranı: %{sessionRecord.scorePercent}
          </p>
        </div>

        {/* Clear Correct / Wrong Breakdown */}
        <div className="grid grid-cols-2 gap-3.5 sm:gap-4">
          <div className="bg-[#F0FDF4] border-2 border-[#15803D] rounded-xl p-4 sm:p-5 text-center">
            <div className="text-[18px] sm:text-[19px] font-extrabold text-[#14532D]">
              Doğru
            </div>
            <div className="mt-1 text-[34px] sm:text-[38px] font-extrabold text-[#15803D] leading-none">
              {sessionRecord.correctCount}
            </div>
          </div>

          <div className="bg-[#FEF2F2] border-2 border-[#B91C1C] rounded-xl p-4 sm:p-5 text-center">
            <div className="text-[18px] sm:text-[19px] font-extrabold text-[#7F1D1D]">
              Yanlış
            </div>
            <div className="mt-1 text-[34px] sm:text-[38px] font-extrabold text-[#B91C1C] leading-none">
              {sessionRecord.wrongCount}
            </div>
          </div>
        </div>

        {/* Big Restart Button */}
        <button
          type="button"
          onClick={onRestartForNewParticipant}
          className="w-full sm:max-w-md sm:mx-auto min-h-[64px] bg-[#15803D] hover:bg-[#14532D] active:bg-[#052E16] text-white text-[24px] font-extrabold rounded-xl px-6 py-4 flex items-center justify-center gap-3 shadow-sm"
        >
          <RotateCcw className="w-7 h-7 shrink-0" strokeWidth={2.6} aria-hidden="true" />
          <span>Tekrar Başla</span>
        </button>
      </div>
    </section>
  );
}
