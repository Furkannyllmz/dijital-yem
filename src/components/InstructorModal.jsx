import React, { useState } from 'react';
import {
  X,
  Download,
  Trash2,
  LogOut,
  Lock,
  KeyRound,
  Users,
  Award,
  TrendingUp,
  MousePointerClick,
} from 'lucide-react';
import {
  computeInstructorStats,
  exportSessionsToCsv,
  DEFAULT_INSTRUCTOR_PASSWORD,
} from '../utils/storage';

function getScoreBadgeClass(percent) {
  if (percent >= 85) {
    return 'bg-[#DCFCE7] text-[#14532D] border-[#15803D]';
  }
  if (percent >= 70) {
    return 'bg-[#FEF3C7] text-[#78350F] border-[#B45309]';
  }
  return 'bg-[#FEE2E2] text-[#7F1D1D] border-[#B91C1C]';
}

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
        <div className="w-full max-w-md bg-white border-2 border-[#374151] rounded-2xl p-5 sm:p-7 space-y-5 shadow-xl">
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

  // Authenticated View: Responsive Desktop (max-w-[1100px]) & Mobile Dashboard
  return (
    <div
      className="fixed inset-0 z-50 bg-[#111827]/75 flex items-start lg:items-center justify-center p-2.5 sm:p-5 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="instructor-panel-title"
    >
      <div className="w-full max-w-[1100px] bg-white border-2 border-[#374151] rounded-2xl p-4 sm:p-6 lg:p-8 my-3 sm:my-6 lg:max-h-[90vh] lg:overflow-y-auto space-y-6 shadow-xl">
        {/* Panel Header */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 border-b-2 border-[#D1D5DB] pb-5">
          <div>
            <h2
              id="instructor-panel-title"
              className="text-[23px] sm:text-[27px] font-extrabold text-[#111827]"
            >
              Eğitmen İstatistik Paneli
            </h2>
            <p className="text-[17px] sm:text-[18px] text-[#1F2937] font-medium mt-1">
              KVKK uyumlu {stats.seedCount} sabit etkinlik kaydı yüklüdür; yeni çözümler otomatik eklenir.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 lg:flex lg:items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onClose}
              className="min-h-[52px] px-4 py-2.5 rounded-xl border-2 border-[#374151] text-[#111827] hover:bg-[#E5E7EB] text-[17px] font-extrabold flex items-center justify-center gap-2"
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
              className="min-h-[52px] px-4 py-2.5 rounded-xl border-2 border-[#4B5563] text-[#111827] hover:bg-[#E5E7EB] text-[17px] font-bold flex items-center justify-center gap-2"
            >
              <KeyRound className="w-5 h-5 shrink-0" />
              <span>Şifre Ayarı</span>
            </button>

            <button
              type="button"
              onClick={onLogout}
              className="min-h-[52px] px-4 py-2.5 rounded-xl bg-[#111827] hover:bg-[#030712] text-white text-[17px] font-extrabold flex items-center justify-center gap-2"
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
            className="bg-[#F3F4F6] border-2 border-[#6B7280] rounded-xl p-4 flex flex-col sm:flex-row sm:items-end gap-3"
          >
            <div className="flex-1">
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
                className="w-full min-h-[52px] px-4 py-2.5 text-[19px] font-bold bg-white border-2 border-[#374151] rounded-xl text-[#111827] placeholder:text-[#4B5563]"
              />
            </div>
            <div className="grid grid-cols-2 sm:flex gap-2.5">
              <button
                type="button"
                onClick={() => setShowPasswordChange(false)}
                className="min-h-[52px] px-4 py-2.5 rounded-xl bg-white border-2 border-[#4B5563] text-[#111827] text-[17px] font-bold"
              >
                İptal
              </button>
              <button
                type="submit"
                className="min-h-[52px] px-5 py-2.5 rounded-xl bg-[#15803D] hover:bg-[#14532D] text-white text-[17px] font-extrabold"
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

        {/* 4 Summary KPI Cards: 1 col mobile, 2 col tablet, 4 col desktop */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          <div className="bg-[#F3F4F6] border-2 border-[#6B7280] rounded-xl p-4 space-y-1">
            <div className="flex items-center justify-between gap-2 text-[#1F2937]">
              <span className="text-[17px] font-bold">Toplam Katılımcı</span>
              <Users className="w-5 h-5 shrink-0 text-[#111827]" />
            </div>
            <div className="text-[34px] font-extrabold text-[#111827] leading-tight">
              {stats.totalParticipants}
            </div>
            <div className="text-[15px] font-semibold text-[#374151]">
              {stats.seedCount} sabit + {stats.localCount} yeni kayıt
            </div>
          </div>

          <div className="bg-[#DCFCE7] border-2 border-[#15803D] rounded-xl p-4 space-y-1">
            <div className="flex items-center justify-between gap-2 text-[#14532D]">
              <span className="text-[17px] font-bold">Başarı Ortalaması</span>
              <TrendingUp className="w-5 h-5 shrink-0 text-[#15803D]" />
            </div>
            <div className="text-[34px] font-extrabold text-[#14532D] leading-tight">
              {stats.overallAvg !== null ? `%${stats.overallAvg}` : 'Veri Yok'}
            </div>
            <div className="text-[15px] font-semibold text-[#14532D]">
              Tüm katılımcılar genelinde
            </div>
          </div>

          <div className="bg-[#EEF2FF] border-2 border-[#3730A3] rounded-xl p-4 space-y-1">
            <div className="flex items-center justify-between gap-2 text-[#1E1B4B]">
              <span className="text-[17px] font-bold">Tam Puan Alanlar</span>
              <Award className="w-5 h-5 shrink-0 text-[#3730A3]" />
            </div>
            <div className="text-[34px] font-extrabold text-[#1E1B4B] leading-tight">
              {stats.fullScoreCount}
            </div>
            <div className="text-[15px] font-semibold text-[#312E81]">
              Hatasız tamamlayan katılımcı
            </div>
          </div>

          <div className="bg-[#FEF2F2] border-2 border-[#B91C1C] rounded-xl p-4 space-y-1">
            <div className="flex items-center justify-between gap-2 text-[#7F1D1D]">
              <span className="text-[17px] font-bold">Sahte Link Tıklama</span>
              <MousePointerClick className="w-5 h-5 shrink-0 text-[#B91C1C]" />
            </div>
            <div className="text-[34px] font-extrabold text-[#991B1B] leading-tight">
              {stats.totalLinkClicks}
            </div>
            <div className="text-[15px] font-semibold text-[#7F1D1D]">
              Tuzak bağlantıya dokunma sayısı
            </div>
          </div>
        </div>

        {/* Section 1: Scenario Error Analysis (Table on Desktop, Cards on Mobile) */}
        <div className="space-y-3">
          <h3 className="text-[20px] sm:text-[22px] font-extrabold text-[#111827]">
            Senaryo Bazlı Hata Analizi
          </h3>

          {/* Desktop Table View */}
          <div className="hidden md:block border-2 border-[#9CA3AF] rounded-xl overflow-hidden">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#E5E7EB] border-b-2 border-[#9CA3AF] text-[16px] text-[#111827]">
                  <th className="py-3 px-4 font-extrabold w-14">#</th>
                  <th className="py-3 px-4 font-extrabold">Senaryo Kategorisi</th>
                  <th className="py-3 px-4 font-extrabold">Tür</th>
                  <th className="py-3 px-4 font-extrabold">Hata / Deneme</th>
                  <th className="py-3 px-4 font-extrabold">Sahte Link Tıklama</th>
                  <th className="py-3 px-4 font-extrabold w-56">Hata Oranı</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#D1D5DB] text-[17px]">
                {stats.scenarioStats.map((item, idx) => (
                  <tr key={item.id} className="hover:bg-[#F9FAFB]">
                    <td className="py-3 px-4 font-extrabold text-[#374151]">
                      {idx + 1}
                    </td>
                    <td className="py-3 px-4 font-bold text-[#111827]">
                      {item.category}
                    </td>
                    <td className="py-3 px-4">
                      <span
                        className={`inline-block text-[15px] font-extrabold px-2.5 py-0.5 rounded-md ${
                          item.isTrap
                            ? 'bg-[#B91C1C] text-white'
                            : 'bg-[#15803D] text-white'
                        }`}
                      >
                        {item.isTrap ? 'Tuzak' : 'Güvenli'}
                      </span>
                    </td>
                    <td className="py-3 px-4 font-bold text-[#111827]">
                      {item.wrongCount} / {item.attempts}
                    </td>
                    <td className="py-3 px-4 font-extrabold text-[#B91C1C]">
                      {item.isTrap ? item.linkClickCount : '—'}
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-3">
                        <div className="flex-1 h-3 bg-[#E5E7EB] rounded-full overflow-hidden border border-[#9CA3AF]">
                          <div
                            className={`h-full ${
                              item.errorPercent >= 40
                                ? 'bg-[#B91C1C]'
                                : item.errorPercent > 0
                                ? 'bg-[#D97706]'
                                : 'bg-[#15803D]'
                            }`}
                            style={{ width: `${item.errorPercent}%` }}
                          />
                        </div>
                        <span className="font-extrabold text-[#111827] w-12 text-right">
                          %{item.errorPercent}
                        </span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Card View (Zero Horizontal Scroll) */}
          <div className="md:hidden space-y-2.5">
            {stats.scenarioStats.map((item, idx) => (
              <div
                key={item.id}
                className="bg-[#F3F4F6] border border-[#9CA3AF] rounded-xl p-3.5 space-y-2"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2 min-w-0">
                    <span className="text-[18px] font-extrabold text-[#111827]">
                      {idx + 1}. {item.category}
                    </span>
                    <span
                      className={`inline-block text-[14px] font-extrabold px-2.5 py-0.5 rounded-md ${
                        item.isTrap
                          ? 'bg-[#B91C1C] text-white'
                          : 'bg-[#15803D] text-white'
                      }`}
                    >
                      {item.isTrap ? 'Tuzak' : 'Güvenli'}
                    </span>
                  </div>
                  <span className="text-[18px] font-extrabold text-[#111827] bg-white border border-[#9CA3AF] px-2.5 py-0.5 rounded-lg">
                    %{item.errorPercent} Hata
                  </span>
                </div>

                <div className="w-full h-2.5 bg-white rounded-full overflow-hidden border border-[#9CA3AF]">
                  <div
                    className={`h-full ${
                      item.errorPercent >= 40
                        ? 'bg-[#B91C1C]'
                        : item.errorPercent > 0
                        ? 'bg-[#D97706]'
                        : 'bg-[#15803D]'
                    }`}
                    style={{ width: `${item.errorPercent}%` }}
                  />
                </div>

                <div className="text-[17px] text-[#1F2937] font-semibold">
                  Hata: {item.wrongCount} / {item.attempts}
                  {item.isTrap ? ` • Sahte Link Tıklama: ${item.linkClickCount}` : ''}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Section 2: Participant Results (Katılımcı 1..10 + Local) */}
        <div className="space-y-3">
          <h3 className="text-[20px] sm:text-[22px] font-extrabold text-[#111827]">
            Katılımcı Sonuçları (KVKK Uyumlu Anonim Kayıtlar)
          </h3>

          {/* Desktop Table View */}
          <div className="hidden md:block border-2 border-[#9CA3AF] rounded-xl overflow-hidden">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#E5E7EB] border-b-2 border-[#9CA3AF] text-[16px] text-[#111827]">
                  <th className="py-3 px-4 font-extrabold">Katılımcı</th>
                  <th className="py-3 px-4 font-extrabold">Kayıt Türü</th>
                  <th className="py-3 px-4 font-extrabold">Doğru / Toplam</th>
                  <th className="py-3 px-4 font-extrabold">Sahte Link</th>
                  <th className="py-3 px-4 font-extrabold">Hata Yapılan Senaryolar</th>
                  <th className="py-3 px-4 font-extrabold text-right">Başarı</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#D1D5DB] text-[17px]">
                {stats.sessions.map((session, idx) => (
                  <tr key={session.sessionId || idx} className="hover:bg-[#F9FAFB]">
                    <td className="py-3 px-4 font-extrabold text-[#111827] whitespace-nowrap">
                      {session.participantName}
                    </td>
                    <td className="py-3 px-4 whitespace-nowrap">
                      <span
                        className={`inline-block text-[14px] font-bold px-2.5 py-0.5 rounded-md border ${
                          session.isSeed
                            ? 'bg-[#F3F4F6] text-[#1F2937] border-[#9CA3AF]'
                            : 'bg-[#EEF2FF] text-[#1E1B4B] border-[#6366F1]'
                        }`}
                      >
                        {session.isSeed ? 'Etkinlik Verisi' : 'Yeni Kayıt'}
                      </span>
                    </td>
                    <td className="py-3 px-4 font-bold text-[#111827] whitespace-nowrap">
                      {session.correctCount} / {session.totalCount}
                    </td>
                    <td className="py-3 px-4 font-extrabold text-[#B91C1C] whitespace-nowrap">
                      {session.linkClickCount}
                    </td>
                    <td className="py-3 px-4 text-[16px] text-[#1F2937] font-medium">
                      {session.wrongCategories.length > 0
                        ? session.wrongCategories.join(', ')
                        : 'Tüm soruları doğru bildi'}
                    </td>
                    <td className="py-3 px-4 text-right whitespace-nowrap">
                      <span
                        className={`inline-block text-[16px] font-extrabold px-3 py-1 rounded-lg border ${getScoreBadgeClass(
                          session.scorePercent
                        )}`}
                      >
                        %{session.scorePercent}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Stacked Cards View */}
          <div className="md:hidden space-y-2.5">
            {stats.sessions.map((session, idx) => (
              <div
                key={session.sessionId || idx}
                className="bg-[#F3F4F6] border border-[#9CA3AF] rounded-xl p-3.5 space-y-2"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="text-[19px] font-extrabold text-[#111827]">
                      {session.participantName}
                    </span>
                    <span
                      className={`inline-block text-[13px] font-bold px-2 py-0.5 rounded border ${
                        session.isSeed
                          ? 'bg-white text-[#1F2937] border-[#9CA3AF]'
                          : 'bg-[#EEF2FF] text-[#1E1B4B] border-[#6366F1]'
                      }`}
                    >
                      {session.isSeed ? 'Etkinlik' : 'Yeni'}
                    </span>
                  </div>
                  <span
                    className={`inline-block text-[17px] font-extrabold px-3 py-0.5 rounded-lg border ${getScoreBadgeClass(
                      session.scorePercent
                    )}`}
                  >
                    %{session.scorePercent}
                  </span>
                </div>

                <div className="text-[17px] font-bold text-[#111827]">
                  Doğru: {session.correctCount} / {session.totalCount} • Yanlış: {session.wrongCount}
                  {session.linkClickCount > 0
                    ? ` • Link Tıklama: ${session.linkClickCount}`
                    : ''}
                </div>

                <div className="text-[16px] text-[#1F2937] font-medium">
                  {session.wrongCategories.length > 0
                    ? `Hatalar: ${session.wrongCategories.join(', ')}`
                    : 'Tüm soruları hatasız tamamladı.'}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Actions: CSV Download & Local-Only Reset */}
        <div className="pt-4 border-t-2 border-[#D1D5DB] flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
          <button
            type="button"
            disabled={stats.sessions.length === 0}
            onClick={() => exportSessionsToCsv(stats.sessions)}
            className="w-full lg:w-auto min-h-[56px] px-6 py-3.5 rounded-xl text-[18px] font-extrabold bg-[#15803D] hover:bg-[#14532D] text-white flex items-center justify-center gap-2.5"
          >
            <Download className="w-5 h-5 shrink-0" />
            <span>Verileri CSV Olarak İndir</span>
          </button>

          {!confirmReset ? (
            <button
              type="button"
              disabled={stats.localCount === 0}
              onClick={() => setConfirmReset(true)}
              className={`w-full lg:w-auto min-h-[56px] px-6 py-3.5 rounded-xl text-[18px] font-extrabold border-2 flex items-center justify-center gap-2 ${
                stats.localCount === 0
                  ? 'border-[#9CA3AF] bg-[#F3F4F6] text-[#4B5563] cursor-not-allowed'
                  : 'border-[#B91C1C] text-[#B91C1C] hover:bg-[#FEF2F2]'
              }`}
            >
              <Trash2 className="w-5 h-5 shrink-0" />
              <span>
                {stats.localCount > 0
                  ? `Eklenen Lokal Verileri Temizle (${stats.localCount})`
                  : 'Eklenen Lokal Veri Yok (10 Sabit Veri Korunur)'}
              </span>
            </button>
          ) : (
            <div
              className="w-full lg:w-auto bg-[#FEF2F2] border-2 border-[#B91C1C] p-4 rounded-xl space-y-3"
              role="alertdialog"
              aria-label="Lokal verileri temizleme onayı"
            >
              <p className="text-[18px] font-extrabold text-[#7F1D1D]">
                Sonradan eklenen {stats.localCount} lokal kayıt silinsin mi? ({stats.seedCount} sabit etkinlik verisi korunur.)
              </p>
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="min-h-[52px] px-4 py-2.5 rounded-xl bg-white border-2 border-[#4B5563] text-[#111827] text-[17px] font-extrabold"
                >
                  Vazgeç
                </button>
                <button
                  type="button"
                  onClick={handleConfirmReset}
                  className="min-h-[52px] px-4 py-2.5 rounded-xl bg-[#B91C1C] hover:bg-[#991B1B] text-white text-[17px] font-extrabold"
                >
                  Evet, Temizle
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
