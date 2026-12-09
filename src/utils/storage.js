import { SCENARIOS } from '../data/scenarios';
import { SEED_SESSIONS } from '../data/seedSessions';

export const LOCAL_SESSIONS_KEY = 'dijital_yem_local_sessions_v2';
export const STATS_STORAGE_KEY = 'dijital_yem_stats_v1';
export const AUTH_STORAGE_KEY = 'dijital_yem_instructor_auth_v1';
const LEGACY_SESSIONS_KEY = 'dijital_yem_sessions_v1';

export const DEFAULT_INSTRUCTOR_PASSWORD = '1234';

const SEED_ID_SET = new Set(SEED_SESSIONS.map((s) => s.sessionId));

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
    1: "'unu",
    2: "'sini",
    3: "'unu",
    4: "'ını",
    5: "'sini",
    6: "'ını",
    7: "'ini",
    8: "'ini",
    9: "'ını",
    0: "'ünü",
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

function sanitizeLocalSessions(rawList) {
  if (!Array.isArray(rawList)) return [];

  return rawList
    .filter(
      (s) =>
        s &&
        typeof s === 'object' &&
        !s.isSeed &&
        !SEED_ID_SET.has(s.sessionId) &&
        Array.isArray(s.answers)
    )
    .map((session, idx) => {
      const totalCount = Number(session.totalCount) || session.answers.length;
      const correctCount =
        typeof session.correctCount === 'number'
          ? session.correctCount
          : session.answers.filter((a) => a?.isCorrect).length;
      const wrongCount = Math.max(0, totalCount - correctCount);
      const linkClickCount =
        typeof session.linkClickCount === 'number'
          ? session.linkClickCount
          : session.answers.filter((a) => a?.action === 'clicked_link').length;
      const scorePercent =
        typeof session.scorePercent === 'number'
          ? session.scorePercent
          : totalCount > 0
          ? Math.round((correctCount / totalCount) * 100)
          : 0;

      return {
        sessionId: session.sessionId || `local-katilimci-${idx + 1}`,
        participantName: `Katılımcı ${SEED_SESSIONS.length + idx + 1}`,
        isSeed: false,
        completedAt: session.completedAt || new Date().toISOString(),
        totalCount,
        correctCount,
        wrongCount,
        linkClickCount,
        scorePercent,
        answers: session.answers,
      };
    });
}

function loadLocalOnlySessions() {
  try {
    const v2Raw = localStorage.getItem(LOCAL_SESSIONS_KEY);
    if (v2Raw !== null) {
      const parsed = JSON.parse(v2Raw);
      return sanitizeLocalSessions(parsed);
    }

    // Migrate any pre-existing non-seed sessions from v1 storage once
    const v1Raw = localStorage.getItem(STATS_STORAGE_KEY);
    if (v1Raw) {
      const parsedV1 = JSON.parse(v1Raw);
      if (Array.isArray(parsedV1?.sessions) && parsedV1.sessions.length > 0) {
        const migrated = sanitizeLocalSessions(parsedV1.sessions);
        localStorage.setItem(LOCAL_SESSIONS_KEY, JSON.stringify(migrated));
        return migrated;
      }
    }

    const legacyRaw = localStorage.getItem(LEGACY_SESSIONS_KEY);
    if (legacyRaw) {
      const legacySessions = JSON.parse(legacyRaw);
      if (Array.isArray(legacySessions) && legacySessions.length > 0) {
        const migrated = sanitizeLocalSessions(legacySessions);
        localStorage.setItem(LOCAL_SESSIONS_KEY, JSON.stringify(migrated));
        return migrated;
      }
    }
  } catch {
    // Ignore storage read/parse errors
  }

  return [];
}

function buildMergedStats(localSessionsList) {
  const cleanLocal = sanitizeLocalSessions(localSessionsList);
  const mergedSessions = [...SEED_SESSIONS, ...cleanLocal];
  const counters = createEmptyScenarioCounters();

  mergedSessions.forEach((session) => {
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

  const totalParticipants = mergedSessions.length;
  const overallAvg =
    totalParticipants > 0
      ? Math.round(
          mergedSessions.reduce((acc, s) => acc + (Number(s.scorePercent) || 0), 0) /
            totalParticipants
        )
      : null;

  return {
    version: 2,
    updatedAt: new Date().toISOString(),
    seedCount: SEED_SESSIONS.length,
    localCount: cleanLocal.length,
    totalParticipants,
    overallAvg,
    sessions: mergedSessions,
    localSessions: cleanLocal,
    scenarioCounters: counters,
  };
}

export function loadPersistedStats() {
  const localSessions = loadLocalOnlySessions();
  return buildMergedStats(localSessions);
}

export function saveSessionResult({ answers }) {
  const existingLocal = loadLocalOnlySessions();
  const totalCount = answers.length;
  const correctCount = answers.filter((a) => a.isCorrect).length;
  const linkClickCount = answers.filter((a) => a.action === 'clicked_link').length;
  const scorePercent = totalCount > 0 ? Math.round((correctCount / totalCount) * 100) : 0;
  const nextNumber = SEED_SESSIONS.length + existingLocal.length + 1;

  const newRecord = {
    sessionId: `katilimci-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    participantName: `Katılımcı ${nextNumber}`,
    isSeed: false,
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

  const updatedLocal = [...existingLocal, newRecord];

  try {
    localStorage.setItem(LOCAL_SESSIONS_KEY, JSON.stringify(updatedLocal));
  } catch {
    // Ignore quota errors in restricted environments
  }

  const updatedStats = buildMergedStats(updatedLocal);
  return { newRecord, updatedStats };
}

export function resetPersistedStats() {
  // Only clears locally added sessions; hardcoded 10 SEED_SESSIONS are NEVER removed
  try {
    localStorage.setItem(LOCAL_SESSIONS_KEY, JSON.stringify([]));
    localStorage.removeItem(STATS_STORAGE_KEY);
    localStorage.removeItem(LEGACY_SESSIONS_KEY);
  } catch {
    // Ignore storage errors
  }
  return buildMergedStats([]);
}

export function computeInstructorStats(persistedStats) {
  const baseStats =
    persistedStats &&
    Array.isArray(persistedStats.sessions) &&
    persistedStats.sessions.length >= SEED_SESSIONS.length
      ? persistedStats
      : loadPersistedStats();

  const scenariosById = Object.fromEntries(SCENARIOS.map((sc) => [sc.id, sc]));

  const scenarioStats = SCENARIOS.map((sc) => {
    const counter = baseStats.scenarioCounters?.[sc.id] || {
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

  const sessions = baseStats.sessions.map((s, idx) => {
    const wrongCategories = (s.answers || [])
      .filter((a) => !a.isCorrect)
      .map((a) => scenariosById[a.scenarioId]?.category || a.scenarioId);

    return {
      ...s,
      participantName: s.participantName || `Katılımcı ${idx + 1}`,
      wrongCategories,
    };
  });

  const fullScoreCount = sessions.filter(
    (s) => s.totalCount > 0 && s.correctCount === s.totalCount
  ).length;

  const totalLinkClicks = sessions.reduce(
    (acc, s) => acc + (Number(s.linkClickCount) || 0),
    0
  );

  return {
    totalParticipants: baseStats.totalParticipants,
    seedCount: baseStats.seedCount ?? SEED_SESSIONS.length,
    localCount:
      typeof baseStats.localCount === 'number'
        ? baseStats.localCount
        : Math.max(0, sessions.length - SEED_SESSIONS.length),
    overallAvg: baseStats.overallAvg,
    fullScoreCount,
    totalLinkClicks,
    sessions,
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

export function exportSessionsToCsv(sessions) {
  const safeSessions = Array.isArray(sessions) ? sessions : [];
  const headers = [
    'Sira_No',
    'Katilimci',
    'Veri_Kaynagi',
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
      session.participantName || `Katılımcı ${idx + 1}`,
      session.isSeed ? 'Sabit Etkinlik Verisi' : 'Cihazda Eklenen Kayit',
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
