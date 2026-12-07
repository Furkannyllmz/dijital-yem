import React from 'react';
import { ArrowRight } from 'lucide-react';
import { SCENARIOS } from '../data/scenarios';

export default function WelcomeScreen({
  totalCount = SCENARIOS.length,
  onStart,
}) {
  return (
    <section className="w-full max-w-xl mx-auto">
      <div className="bg-white border-2 border-[#9CA3AF] rounded-2xl p-5 sm:p-7 space-y-6 shadow-sm">
        <div className="space-y-3 text-center">
          <h2 className="text-[30px] sm:text-[34px] font-extrabold text-[#111827] leading-tight">
            SMS Güvenlik Simülasyonu
          </h2>
          <p className="text-[20px] sm:text-[21px] text-[#111827] font-medium leading-relaxed">
            Ekranda toplam <strong>{totalCount} kısa mesaj</strong> göreceksiniz. Her mesajın gerçek mi yoksa dolandırıcı tuzağı mı olduğuna karar verin.
          </p>
        </div>

        <button
          type="button"
          onClick={onStart}
          className="w-full min-h-[64px] bg-[#166534] hover:bg-[#14532D] active:bg-[#052E16] text-white text-[24px] font-extrabold rounded-xl px-6 py-4 flex items-center justify-center gap-3 shadow-sm"
        >
          <span>Başla</span>
          <ArrowRight className="w-7 h-7 shrink-0" strokeWidth={2.8} aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}
