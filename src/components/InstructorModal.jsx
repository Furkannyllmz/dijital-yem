import React, { useState } from 'react';
import { X, Download, Trash2, LogOut, Lock, KeyRound } from 'lucide-react';
import {
  computeInstructorStats,
  exportSessionsToCsv,
  DEFAULT_INSTRUCTOR_PASSWORD,
} from '../utils/storage';

export default function InstructorModal({
  persistedStats,
  instructorAuth,
  onLoginSuccess,
  onLogout,
  onUpdatePassword,
  onClearSessions,
  onClose,
}) {
  const [passwordInput, setPasswordInput] = useState('');
  const [loginError, setLoginError] = useState('');
  const [confirmReset, setConfirmReset] = useState(false);

  const [showPasswordChange, setShowPasswordChange] = useState(false);
  const [newPassword, setNewPassword] = useState('');
  const [passwordSavedMessage, setPasswordSavedMessage] = useState('');

  const stats = computeInstructorStats(persistedStats);

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    if (passwordInput.trim() === instructorAuth.password) {
      setLoginError('');
      setPasswordInput('');
      onLoginSuccess();
    } else {
      setLoginError('Girdiğiniz şifre hatalı. Lütfen tekrar deneyin.');
    }
  };

  const handlePasswordChangeSubmit = (e) => {
    e.preventDefault();
    const trimmed = newPassword.trim();
    if (trimmed.length < 4) {
      setPasswordSavedMessage('Yeni şifre en az 4 karakter olmalıdır.');
      return;
    }
    onUpdatePassword(trimmed);
    setNewPassword('');
    setShowPasswordChange(false);
    setPasswordSavedMessage('Eğitmen şifresi güncellendi ve tarayıcıya kaydedildi.');
  };

  const handleConfirmReset = () => {
    onClearSessions();
    setConfirmReset(false);
  };

  // Unauthenticated View: Persistent Password Gate
  if (!instructorAuth.isAuthenticated) {
    return (
      <div
        className="fixed inset-0 z-50 bg-[#111827]/75 flex items-center justify-center p-3 overflow-y-auto"
        role="dialog"
        aria-modal="true"
        aria-labelledby="instructor-login-title"
      >
        <div className="w-full max-w-md bg-white border-2 border-[#374151] rounded-2xl p-4 sm:p-6 space-y-5">
          <div className="flex items-start justify-between gap-3 border-b-2 border-[#D1D5DB] pb-4">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-11 h-11 rounded-xl bg-[#F3F4F6] border-2 border-[#6B7280] flex items-center justify-center shrink-0">
                <Lock className="w-5 h-5 text-[#111827]" />
              </div>
              <div className="min-w-0">
                <h2
                  id="instructor-login-title"
                  className="text-[21px] sm:text-[23px] font-extrabold text-[#111827]"
                >
                  Eğitmen Paneli
                </h2>
                <p className="text-[17px] text-[#1F2937] font-medium">
                  İstatistikler için şifreyi girin.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="min-w-[52px] min-h-[52px] rounded-xl border-2 border-[#4B5563] text-[#111827] hover:bg-[#E5E7EB] flex items-center justify-center shrink-0"
              aria-label="Giriş Penceresini Kapat"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          <form onSubmit={handleLoginSubmit} className="space-y-4">
            <div>
              <label
                htmlFor="instructor-password"
                className="block text-[18px] font-bold text-[#111827] mb-1.5"
              >
                Eğitmen Şifresi
              </label>
              <input
                id="instructor-password"
                type="password"
                value={passwordInput}
                onChange={(e) => {
                  setPasswordInput(e.target.value);
                  if (loginError) setLoginError('');
                }}
                placeholder="Şifreyi girin"
                autoFocus
                className="w-full min-h-[56px] px-4 py-3 text-[20px] font-bold border-2 border-[#374151] rounded-xl bg-white text-[#111827] placeholder:text-[#4B5563] placeholder:font-normal focus:outline-none focus:border-[#111827]"
              />
              {!instructorAuth.isCustomPassword && (
                <p className="mt-2 text-[17px] text-[#1F2937] font-medium">
                  Varsayılan şifre: <strong>{DEFAULT_INSTRUCTOR_PASSWORD}</strong>
                </p>
              )}
              {loginError && (
                <p className="mt-2 text-[18px] font-extrabold text-[#991B1B]">
                  {loginError}
                </p>
              )}
            </div>

            <div className="grid grid-cols-2 gap-3 pt-1">
              <button
                type="button"
                onClick={onClose}
                className="min-h-[56px] px-4 py-3 rounded-xl border-2 border-[#4B5563] text-[#111827] text-[18px] font-extrabold hover:bg-[#E5E7EB]"
              >
                Vazgeç
              </button>
              <button
                type="submit"
                className="min-h-[56px] px-4 py-3 rounded-xl bg-[#15803D] hover:bg-[#14532D] text-white text-[18px] font-extrabold"
              >
                Giriş Yap
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  }

  // Authenticated View: Persistent Mobile-Friendly Instructor Dashboard
  return (
    <div
      className="fixed inset-0 z-50 bg-[#111827]/75 flex items-start sm:items-center justify-center p-2.5 sm:p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="instructor-panel-title"
    >
      <div className="w-full max-w-3xl bg-white border-2 border-[#374151] rounded-2xl p-4 sm:p-6 my-3 sm:my-6 space-y-5">
        {/* Panel Header */}
        <div className="space-y-3 border-b-2 border-[#D1D5DB] pb-4">
          <div>
            <h2
              id="instructor-panel-title"
              className="text-[23px] sm:text-[26px] font-extrabold text-[#111827]"
            >
              Eğitmen İstatistik Paneli
            </h2>
            <p className="text-[18px] text-[#1F2937] font-medium mt-1">
              Tüm sonuçlar bu cihazın tarayıcı hafızasında saklanır.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="min-h-[52px] px-4 py-2.5 rounded-xl border-2 border-[#374151] text-[#111827] hover:bg-[#E5E7EB] text-[18px] font-extrabold flex items-center justify-center gap-2"
            >
              <X className="w-5 h-5 shrink-0" />
              <span>Simülasyona Dön</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setShowPasswordChange((prev) => !prev);
                setPasswordSavedMessage('');
              }}
              className="min-h-[52px] px-4 py-2.5 rounded-xl border-2 border-[#4B5563] text-[#111827] hover:bg-[#E5E7EB] text-[18px] font-bold flex items-center justify-center gap-2"
            >
              <KeyRound className="w-5 h-5 shrink-0" />
              <span>Şifre Ayarı</span>
            </button>

            <button
              type="button"
              onClick={onLogout}
              className="min-h-[52px] px-4 py-2.5 rounded-xl bg-[#111827] hover:bg-[#030712] text-white text-[18px] font-extrabold flex items-center justify-center gap-2"
            >
              <LogOut className="w-5 h-5 shrink-0" />
              <span>Çıkış Yap</span>
            </button>
          </div>
        </div>

        {/* Optional Password Change Box */}
        {showPasswordChange && (
          <form
            onSubmit={handlePasswordChangeSubmit}
            className="bg-[#F3F4F6] border-2 border-[#6B7280] rounded-xl p-4 space-y-3"
          >
            <div>
              <label
                htmlFor="new-instructor-password"
                className="block text-[18px] font-bold text-[#111827] mb-1.5"
              >
                Yeni Eğitmen Şifresi Belirle
              </label>
              <input
                id="new-instructor-password"
                type="password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="En az 4 karakter"
                className="w-full min-h-[54px] px-4 py-2.5 text-[19px] font-bold bg-white border-2 border-[#374151] rounded-xl text-[#111827] placeholder:text-[#4B5563]"
              />
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => setShowPasswordChange(false)}
                className="min-h-[52px] px-4 py-2.5 rounded-xl bg-white border-2 border-[#4B5563] text-[#111827] text-[18px] font-bold"
              >
                İptal
              </button>
              <button
                type="submit"
                className="min-h-[52px] px-4 py-2.5 rounded-xl bg-[#15803D] hover:bg-[#14532D] text-white text-[18px] font-extrabold"
              >
                Kaydet
              </button>
            </div>
          </form>
        )}

        {passwordSavedMessage && (
          <div className="bg-[#DCFCE7] border-2 border-[#15803D] text-[#14532D] px-4 py-3 rounded-xl text-[18px] font-extrabold">
            {passwordSavedMessage}
          </div>
        )}

        {/* Top Summary Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="bg-[#F3F4F6] border-2 border-[#6B7280] rounded-xl p-4">
            <div className="text-[18px] font-bold text-[#1F2937]">
              Toplam Katılımcı Sayısı
            </div>
            <div className="mt-1 text-[34px] font-extrabold text-[#111827]">
              {stats.totalParticipants}
            </div>
          </div>

          <div className="bg-[#DCFCE7] border-2 border-[#15803D] rounded-xl p-4">
            <div className="text-[18px] font-bold text-[#14532D]">
              Genel Başarı Ortalaması
            </div>
            <div className="mt-1 text-[34px] font-extrabold text-[#14532D]">
              {stats.overallAvg !== null ? `%${stats.overallAvg}` : 'Veri Yok'}
            </div>
          </div>
        </div>

        {/* Most Errored Scenarios (Zero-Horizontal-Scroll Mobile Cards) */}
        <div className="space-y-2.5">
          <h3 className="text-[20px] font-extrabold text-[#111827]">
            Senaryo Hata Özeti
          </h3>
          <div className="space-y-2.5">
            {stats.scenarioStats.map((item, idx) => (
              <div
                key={item.id}
                className="bg-[#F3F4F6] border border-[#9CA3AF] rounded-xl p-3.5 flex flex-wrap items-center justify-between gap-2"
              >
                <div className="space-y-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-[18px] font-extrabold text-[#111827]">
                      {idx + 1}. {item.category}
                    </span>
                    <span
                      className={`inline-block text-[15px] font-extrabold px-2.5 py-0.5 rounded-md ${
                        item.isTrap
                          ? 'bg-[#B91C1C] text-white'
                          : 'bg-[#15803D] text-white'
                      }`}
                    >
                      {item.isTrap ? 'Tuzak' : 'Güvenli'}
                    </span>
                  </div>
                  <div className="text-[17px] text-[#1F2937] font-semibold">
                    Hata: {item.wrongCount} / {item.attempts}
                    {item.isTrap ? ` • Sahte Adres Tıklama: ${item.linkClickCount}` : ''}
                  </div>
                </div>
                <div className="text-[20px] font-extrabold text-[#111827] bg-white border border-[#9CA3AF] px-3 py-1 rounded-lg">
                  %{item.errorPercent} Hata
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Actions: CSV Download & Confirmed Reset */}
        <div className="pt-3 border-t-2 border-[#D1D5DB] space-y-3">
          <button
            type="button"
            disabled={stats.sessions.length === 0}
            onClick={() => exportSessionsToCsv(stats.sessions)}
            className={`w-full min-h-[56px] px-5 py-3.5 rounded-xl text-[19px] font-extrabold flex items-center justify-center gap-2.5 ${
              stats.sessions.length === 0
                ? 'bg-[#D1D5DB] text-[#374151] cursor-not-allowed'
                : 'bg-[#15803D] hover:bg-[#14532D] text-white'
            }`}
          >
            <Download className="w-5 h-5 shrink-0" />
            <span>Verileri CSV Olarak İndir</span>
          </button>

          {!confirmReset ? (
            <button
              type="button"
              disabled={stats.totalParticipants === 0}
              onClick={() => setConfirmReset(true)}
              className={`w-full min-h-[56px] px-5 py-3.5 rounded-xl text-[19px] font-extrabold border-2 flex items-center justify-center gap-2 ${
                stats.totalParticipants === 0
                  ? 'border-[#9CA3AF] text-[#4B5563] cursor-not-allowed'
                  : 'border-[#B91C1C] text-[#B91C1C] hover:bg-[#FEF2F2]'
              }`}
            >
              <Trash2 className="w-5 h-5 shrink-0" />
              <span>Verileri Sıfırla</span>
            </button>
          ) : (
            <div
              className="bg-[#FEF2F2] border-2 border-[#B91C1C] p-4 rounded-xl space-y-3"
              role="alertdialog"
              aria-label="Verileri sıfırlama onayı"
            >
              <p className="text-[19px] font-extrabold text-[#7F1D1D]">
                Tüm katılımcı kayıtları kalıcı olarak silinsin mi?
              </p>
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="min-h-[54px] px-4 py-2.5 rounded-xl bg-white border-2 border-[#4B5563] text-[#111827] text-[18px] font-extrabold"
                >
                  Vazgeç
                </button>
                <button
                  type="button"
                  onClick={handleConfirmReset}
                  className="min-h-[54px] px-4 py-2.5 rounded-xl bg-[#B91C1C] hover:bg-[#991B1B] text-white text-[18px] font-extrabold"
                >
                  Evet, Sıfırla
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
