import React from 'react';
import { ArrowRight } from 'lucide-react';
import { SCENARIOS } from '../data/scenarios';

export default function WelcomeScreen({
  totalCount = SCENARIOS.length,
  onStart,
}) {
  return (
    <section className="w-full max-w-[760px] mx-auto">
      <div className="bg-white border-2 border-[#9CA3AF] rounded-2xl p-5 sm:p-8 lg:p-10 space-y-6 lg:space-y-8 shadow-sm">
        <div className="space-y-3.5 text-center max-w-2xl mx-auto">
          <h2 className="text-[30px] sm:text-[36px] font-extrabold text-[#111827] leading-tight">
            SMS Güvenlik Simülasyonu
          </h2>
          <p className="text-[20px] sm:text-[22px] text-[#111827] font-medium leading-relaxed">
            Ekranda toplam <strong>{totalCount} kısa mesaj</strong> göreceksiniz. Her mesajın gerçek mi yoksa dolandırıcı tuzağı mı olduğuna karar verin.
          </p>
        </div>

        <button
          type="button"
          onClick={onStart}
          className="w-full sm:max-w-md sm:mx-auto min-h-[64px] bg-[#166534] hover:bg-[#14532D] active:bg-[#052E16] text-white text-[24px] font-extrabold rounded-xl px-6 py-4 flex items-center justify-center gap-3 shadow-sm"
        >
          <span>Başla</span>
          <ArrowRight className="w-7 h-7 shrink-0" strokeWidth={2.8} aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}
