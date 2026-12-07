import React from 'react';
import { AlertTriangle, ShieldCheck } from 'lucide-react';

export default function LinkTrapModal({ scenario, onClose }) {
  if (!scenario) return null;

  // Safe (.gov.tr) Link Informational Dialog — does NOT count as an error
  if (!scenario.isTrap) {
    return (
      <div
        className="fixed inset-0 z-50 bg-[#111827]/75 flex items-center justify-center p-3 overflow-y-auto"
        role="dialog"
        aria-modal="true"
        aria-labelledby="safe-link-modal-title"
      >
        <div className="w-full max-w-lg max-h-[92dvh] overflow-y-auto bg-white border-4 border-[#15803D] rounded-2xl p-4 sm:p-6 text-[#111827] space-y-4">
          <div className="flex items-start gap-3.5">
            <div className="w-12 h-12 rounded-full bg-[#DCFCE7] border-2 border-[#15803D] flex items-center justify-center shrink-0">
              <ShieldCheck className="w-7 h-7 text-[#15803D]" strokeWidth={2.5} />
            </div>
            <div className="min-w-0">
              <h2
                id="safe-link-modal-title"
                className="text-[22px] sm:text-[25px] font-extrabold text-[#14532D] leading-snug"
              >
                Resmi Kurum Adresi Bilgilendirmesi
              </h2>
            </div>
          </div>

          <p className="text-[19px] sm:text-[21px] text-[#111827] font-medium leading-relaxed">
            Bu adres resmi bir devlet kurumuna aittir (<strong>.gov.tr</strong> ile bitiyor). Yine de en güvenli alışkanlık, mesaj içindeki mavi yazıya dokunmak yerine e-Devlet veya e-Nabız uygulamasını telefonunuzdan kendiniz açmaktır.
          </p>

          {scenario.link && (
            <div className="bg-[#DCFCE7] border-2 border-[#15803D] rounded-xl p-3.5 text-[18px]">
              <span className="font-extrabold text-[#14532D]">Resmi Adres: </span>
              <span className="font-bold break-all text-[#111827]">{scenario.link}</span>
            </div>
          )}

          <p className="text-[18px] sm:text-[19px] text-[#1F2937] font-medium leading-relaxed">
            Şimdi bu pencereyi kapatıp aşağıdaki yeşil <strong>GÜVENLİ</strong> veya kırmızı <strong>TUZAK</strong> butonlarından birini seçebilirsiniz.
          </p>

          <button
            type="button"
            onClick={onClose}
            className="w-full min-h-[60px] bg-[#15803D] hover:bg-[#14532D] text-white text-[21px] font-extrabold rounded-xl px-5 py-3.5"
          >
            Anladım, Mesaja Dön
          </button>
        </div>
      </div>
    );
  }

  // Trap Link Warning Dialog — recorded as wrong answer
  return (
    <div
      className="fixed inset-0 z-50 bg-[#111827]/75 flex items-center justify-center p-3 overflow-y-auto"
      role="alertdialog"
      aria-modal="true"
      aria-labelledby="trap-modal-title"
    >
      <div className="w-full max-w-lg max-h-[92dvh] overflow-y-auto bg-white border-4 border-[#B91C1C] rounded-2xl p-4 sm:p-6 text-[#111827] space-y-4">
        <div className="flex items-start gap-3.5">
          <div className="w-12 h-12 rounded-full bg-[#FEE2E2] border-2 border-[#B91C1C] flex items-center justify-center shrink-0">
            <AlertTriangle className="w-7 h-7 text-[#B91C1C]" strokeWidth={2.5} />
          </div>
          <div className="min-w-0">
            <h2
              id="trap-modal-title"
              className="text-[22px] sm:text-[25px] font-extrabold text-[#991B1B] leading-snug"
            >
              Dikkat! Tuzak Adrese Dokundunuz
            </h2>
          </div>
        </div>

        <p className="text-[19px] sm:text-[21px] text-[#111827] font-semibold leading-relaxed">
          Gerçek hayatta bu mavi yazıya dokunsaydınız şifreleriniz veya kart bilgileriniz çalınabilirdi.
        </p>

        <div className="bg-[#FEE2E2] border-2 border-[#B91C1C] rounded-xl p-3.5 space-y-2">
          {scenario.link && (
            <div className="text-[18px]">
              <span className="font-extrabold text-[#7F1D1D]">Sahte Adres: </span>
              <span className="font-bold break-all text-[#7F1D1D]">{scenario.link}</span>
            </div>
          )}
          {scenario.linkWarningDetail && (
            <p className="text-[19px] text-[#111827] font-medium leading-relaxed">
              {scenario.linkWarningDetail}
            </p>
          )}
        </div>

        <p className="text-[18px] sm:text-[19px] text-[#1F2937] font-medium leading-relaxed">
          Merak etmeyin, bu bir eğitim uygulaması olduğu için güvendesiniz. Şimdi mesajın neden tuzak olduğunu birlikte görelim.
        </p>

        <button
          type="button"
          onClick={onClose}
          className="w-full min-h-[60px] bg-[#B91C1C] hover:bg-[#991B1B] text-white text-[21px] font-extrabold rounded-xl px-5 py-3.5"
        >
          Anladım, Açıklamayı Göster
        </button>
      </div>
    </div>
  );
}
