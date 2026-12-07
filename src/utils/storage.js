import { SCENARIOS } from '../data/scenarios';

export const STATS_STORAGE_KEY = 'dijital_yem_stats_v1';
export const AUTH_STORAGE_KEY = 'dijital_yem_instructor_auth_v1';
const LEGACY_SESSIONS_KEY = 'dijital_yem_sessions_v1';

export const DEFAULT_INSTRUCTOR_PASSWORD = '1234';

export function formatScoreAccusative(num) {
  const n = Math.abs(Number(num) || 0);
  if (n === 0) return "0'ını";

  const lastDigit = n % 10;
  const suffixByDigit = {
    1: "'ini",
    2: "'sini",
    3: "'ünü",
    4: "'ünü",
    5: "'ini",
    6: "'sını",
    7: "'sini",
    8: "'ini",
    9: "'unu",
  };

  if (lastDigit !== 0) {
    return `${n}${suffixByDigit[lastDigit]}`;
  }

  const tens = (n / 10) % 10;
  const suffixByTens = {
    1: "'unu", // 10'unu
    2: "'sini", // 20'sini
    3: "'unu", // 30'unu
    4: "'ını", // 40'ını
    5: "'sini", // 50'sini
    6: "'ını", // 60'ını
    7: "'ini", // 70'ini
    8: "'ini", // 80'ini
    9: "'ını", // 90'ını
    0: "'ünü", // 100'ünü
  };

  return `${n}${suffixByTens[tens] || "'unu"}`;
}

function createEmptyScenarioCounters() {
  const counters = {};
  SCENARIOS.forEach((sc) => {
    counters[sc.id] = {
      attempts: 0,
      wrongCount: 0,
      linkClickCount: 0,
    };
  });
  return counters;
}

function buildStatsFromSessions(sessionsList) {
  const safeSessions = Array.isArray(sessionsList) ? sessionsList : [];
  const counters = createEmptyScenarioCounters();

  safeSessions.forEach((session) => {
    if (!Array.isArray(session?.answers)) return;
    session.answers.forEach((ans) => {
      if (!ans || !counters[ans.scenarioId]) return;
      counters[ans.scenarioId].attempts += 1;
      if (!ans.isCorrect) {
        counters[ans.scenarioId].wrongCount += 1;
      }
      if (ans.action === 'clicked_link') {
        counters[ans.scenarioId].linkClickCount += 1;
      }
    });
  });

  const totalParticipants = safeSessions.length;
  const overallAvg =
    totalParticipants > 0
      ? Math.round(
          safeSessions.reduce((acc, s) => acc + (Number(s.scorePercent) || 0), 0) /
            totalParticipants
        )
      : null;

  return {
    version: 1,
    updatedAt: new Date().toISOString(),
    totalParticipants,
    overallAvg,
    sessions: safeSessions,
    scenarioCounters: counters,
  };
}

function normalizePersistedStats(parsed) {
  const safeSessions = Array.isArray(parsed?.sessions) ? parsed.sessions : [];
  const baseCounters = createEmptyScenarioCounters();
  const savedCounters =
    parsed?.scenarioCounters && typeof parsed.scenarioCounters === 'object'
      ? parsed.scenarioCounters
      : null;

  if (savedCounters) {
    SCENARIOS.forEach((sc) => {
      const existing = savedCounters[sc.id];
      if (existing && typeof existing === 'object') {
        baseCounters[sc.id] = {
          attempts: Number(existing.attempts) || 0,
          wrongCount: Number(existing.wrongCount) || 0,
          linkClickCount: Number(existing.linkClickCount) || 0,
        };
      }
    });
  } else if (safeSessions.length > 0) {
    return buildStatsFromSessions(safeSessions);
  }

  const totalParticipants =
    typeof parsed?.totalParticipants === 'number'
      ? parsed.totalParticipants
      : safeSessions.length;

  const overallAvg =
    totalParticipants > 0
      ? typeof parsed?.overallAvg === 'number'
        ? parsed.overallAvg
        : Math.round(
            safeSessions.reduce((acc, s) => acc + (Number(s.scorePercent) || 0), 0) /
              totalParticipants
          )
      : null;

  return {
    version: 1,
    updatedAt: parsed?.updatedAt || new Date().toISOString(),
    totalParticipants,
    overallAvg,
    sessions: safeSessions,
    scenarioCounters: baseCounters,
  };
}

export function loadPersistedStats() {
  try {
    const raw = localStorage.getItem(STATS_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object') {
        return normalizePersistedStats(parsed);
      }
    }

    // One-time migration if legacy key exists
    const legacyRaw = localStorage.getItem(LEGACY_SESSIONS_KEY);
    if (legacyRaw) {
      const legacySessions = JSON.parse(legacyRaw);
      if (Array.isArray(legacySessions) && legacySessions.length > 0) {
        const migrated = buildStatsFromSessions(legacySessions);
        localStorage.setItem(STATS_STORAGE_KEY, JSON.stringify(migrated));
        return migrated;
      }
    }
  } catch {
    // Ignore JSON or storage access errors
  }

  return buildStatsFromSessions([]);
}

export function saveSessionResult({ answers }) {
  const currentStats = loadPersistedStats();
  const totalCount = answers.length;
  const correctCount = answers.filter((a) => a.isCorrect).length;
  const linkClickCount = answers.filter((a) => a.action === 'clicked_link').length;
  const scorePercent = totalCount > 0 ? Math.round((correctCount / totalCount) * 100) : 0;

  const newRecord = {
    sessionId: `katilimci-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    completedAt: new Date().toISOString(),
    totalCount,
    correctCount,
    wrongCount: totalCount - correctCount,
    linkClickCount,
    scorePercent,
    answers: answers.map((a) => ({
      scenarioId: a.scenarioId,
      isTrap: a.isTrap,
      action: a.action, // 'marked_safe' | 'marked_trap' | 'clicked_link'
      isCorrect: a.isCorrect,
    })),
  };

  const updatedSessions = [...currentStats.sessions, newRecord];
  const updatedCounters = { ...currentStats.scenarioCounters };

  SCENARIOS.forEach((sc) => {
    const prev = updatedCounters[sc.id] || {
      attempts: 0,
      wrongCount: 0,
      linkClickCount: 0,
    };
    updatedCounters[sc.id] = { ...prev };
  });

  newRecord.answers.forEach((ans) => {
    const target = updatedCounters[ans.scenarioId];
    if (!target) return;
    target.attempts += 1;
    if (!ans.isCorrect) {
      target.wrongCount += 1;
    }
    if (ans.action === 'clicked_link') {
      target.linkClickCount += 1;
    }
  });

  const totalParticipants = updatedSessions.length;
  const overallAvg =
    totalParticipants > 0
      ? Math.round(
          updatedSessions.reduce((acc, s) => acc + (Number(s.scorePercent) || 0), 0) /
            totalParticipants
        )
      : null;

  const updatedStats = {
    version: 1,
    updatedAt: new Date().toISOString(),
    totalParticipants,
    overallAvg,
    sessions: updatedSessions,
    scenarioCounters: updatedCounters,
  };

  try {
    localStorage.setItem(STATS_STORAGE_KEY, JSON.stringify(updatedStats));
  } catch {
    // Ignore quota errors in restricted environments
  }

  return { newRecord, updatedStats };
}

export function resetPersistedStats() {
  const emptyStats = buildStatsFromSessions([]);
  try {
    localStorage.setItem(STATS_STORAGE_KEY, JSON.stringify(emptyStats));
    localStorage.removeItem(LEGACY_SESSIONS_KEY);
  } catch {
    // Ignore storage errors
  }
  return emptyStats;
}

export function computeInstructorStats(persistedStats) {
  const normalized = normalizePersistedStats(persistedStats);

  const scenarioStats = SCENARIOS.map((sc) => {
    const counter = normalized.scenarioCounters[sc.id] || {
      attempts: 0,
      wrongCount: 0,
      linkClickCount: 0,
    };
    const errorPercent =
      counter.attempts > 0
        ? Math.round((counter.wrongCount / counter.attempts) * 100)
        : 0;

    return {
      id: sc.id,
      title: sc.title,
      category: sc.category,
      isTrap: sc.isTrap,
      attempts: counter.attempts,
      wrongCount: counter.wrongCount,
      linkClickCount: counter.linkClickCount,
      errorPercent,
    };
  }).sort((a, b) => {
    if (b.wrongCount !== a.wrongCount) return b.wrongCount - a.wrongCount;
    if (b.linkClickCount !== a.linkClickCount) return b.linkClickCount - a.linkClickCount;
    return b.errorPercent - a.errorPercent;
  });

  return {
    totalParticipants: normalized.totalParticipants,
    overallAvg: normalized.overallAvg,
    sessions: normalized.sessions,
    scenarioStats,
  };
}

export function loadInstructorAuth() {
  const fallback = {
    password: DEFAULT_INSTRUCTOR_PASSWORD,
    isCustomPassword: false,
    isAuthenticated: false,
    isPanelOpen: false,
  };

  try {
    const raw = localStorage.getItem(AUTH_STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(fallback));
      return fallback;
    }
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') {
      return fallback;
    }
    return {
      password:
        typeof parsed.password === 'string' && parsed.password.trim().length > 0
          ? parsed.password
          : DEFAULT_INSTRUCTOR_PASSWORD,
      isCustomPassword: Boolean(parsed.isCustomPassword),
      isAuthenticated: Boolean(parsed.isAuthenticated),
      isPanelOpen: Boolean(parsed.isPanelOpen),
    };
  } catch {
    return fallback;
  }
}

export function saveInstructorAuth(nextAuth) {
  const current = loadInstructorAuth();
  const merged = {
    ...current,
    ...nextAuth,
  };
  try {
    localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(merged));
  } catch {
    // Ignore storage errors
  }
  return merged;
}

export function buildParticipantSummary(answers, scenariosById) {
  const wrongAnswers = answers.filter((a) => !a.isCorrect);
  const linkClicks = answers.filter((a) => a.action === 'clicked_link');

  if (wrongAnswers.length === 0) {
    return 'Tüm mesajları doğru değerlendirdiniz. Hem sahte adresleri ve telaş yaratan ifadeleri fark ettiniz hem de gerçek resmi bilgilendirme mesajlarını doğru ayırt ettiniz.';
  }

  const missedTraps = wrongAnswers.filter((a) => a.isTrap);
  const falseAlarms = wrongAnswers.filter((a) => !a.isTrap);

  const themeCounts = {
    odeme_ve_sahte_adres: 0,
    panik_ve_aciliyet: 0,
    duygusal_ve_iban: 0,
  };

  missedTraps.forEach((ans) => {
    const sc = scenariosById[ans.scenarioId];
    if (sc && themeCounts[sc.theme] !== undefined) {
      themeCounts[sc.theme] += 1;
    }
  });

  const parts = [];

  if (linkClicks.length > 0) {
    parts.push(
      `${linkClicks.length} mesajda mavi yazılı adrese dokundunuz; gerçek hayatta mesaj içindeki mavi adreslere dokunmamak en önemli güvenlik adımıdır.`
    );
  }

  if (missedTraps.length > 0) {
    const topTheme = Object.entries(themeCounts).sort((a, b) => b[1] - a[1])[0];
    if (topTheme && topTheme[1] > 0) {
      if (topTheme[0] === 'panik_ve_aciliyet') {
        parts.push(
          'En çok "son gün" veya "2 saat içinde" gibi acele ettiren ve telaş yaratan tuzak mesajlarda dikkatli olmanız faydalı olacaktır.'
        );
      } else if (topTheme[0] === 'duygusal_ve_iban') {
        parts.push(
          'Yakınınızdan geliyor gibi görünen acil para isteklerinde kendi rehberinizdeki numarayı arayıp sesini duymadan işlem yapmamalısınız.'
        );
      } else {
        parts.push(
          'En çok kargo, HGS veya destek ödemesi görünümüyle sahte ödeme sayfasına yönlendiren mesajlara dikkat etmelisiniz.'
        );
      }
    }
  } else if (falseAlarms.length > 0) {
    parts.push(
      'Dolandırıcı tuzaklarının tamamını yakaladınız; yalnızca şifre veya ödeme istemeyen bazı resmi bilgilendirme mesajlarına da tedbirli yaklaşarak tuzak dediniz.'
    );
  }

  return parts.slice(0, 2).join(' ');
}

export function exportSessionsToCsv(sessions) {
  const safeSessions = Array.isArray(sessions) ? sessions : [];
  const headers = [
    'Sira_No',
    'Katilim_Zamani',
    'Toplam_Soru',
    'Dogru_Sayisi',
    'Yanlis_Sayisi',
    'Tuzak_Baglanti_Tiklama',
    'Basari_Yuzdesi',
    ...SCENARIOS.map((sc) => `${sc.id}_Sonuc`),
  ];

  const escapeCell = (val) => {
    const str = String(val ?? '');
    if (str.includes(';') || str.includes('"') || str.includes('\n')) {
      return `"${str.replace(/"/g, '""')}"`;
    }
    return str;
  };

  const rows = safeSessions.map((session, idx) => {
    const answerLookup = {};
    (session.answers || []).forEach((a) => {
      if (a.action === 'clicked_link') {
        answerLookup[a.scenarioId] = 'Yanlis (Baglantiya Tikladi)';
      } else if (a.isCorrect) {
        answerLookup[a.scenarioId] = 'Dogru';
      } else {
        answerLookup[a.scenarioId] = 'Yanlis';
      }
    });

    const formattedDate = session.completedAt
      ? new Date(session.completedAt).toLocaleString('tr-TR')
      : '';

    return [
      idx + 1,
      formattedDate,
      session.totalCount,
      session.correctCount,
      session.wrongCount,
      session.linkClickCount,
      `%${session.scorePercent}`,
      ...SCENARIOS.map((sc) => answerLookup[sc.id] || '-'),
    ]
      .map(escapeCell)
      .join(';');
  });

  // Use semicolon delimiter + UTF-8 BOM so Turkish Excel opens columns cleanly
  const csvContent = '\uFEFF' + [headers.join(';'), ...rows].join('\r\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  const dateStamp = new Date().toISOString().slice(0, 10);
  link.href = url;
  link.setAttribute('download', `dijital-yem-istatistikler-${dateStamp}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
