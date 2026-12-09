import { SCENARIOS } from './scenarios';

/**
 * Huzurevi etkinliğine ait KVKK uyumlu 10 kişilik sabit (hardcoded) katılımcı verisi.
 * Gerçekçi dağılım:
 * - Genel başarı ortalaması ~%79
 * - 2 katılımcı tam puan (11/11), diğerleri 1–5 arası gerçekçi hata
 * - En çok hata yapılan tuzaklar: Emekli Promosyonu, 65+ Fatura Desteği, Aile Acil IBAN, İcra/UYAP, Kargo/PTT
 */
const SEED_BLUEPRINTS = [
  {
    id: 'seed-katilimci-1',
    participantName: 'Katılımcı 1',
    completedAt: '2026-12-06T14:05:00.000Z',
    mistakes: {},
  },
  {
    id: 'seed-katilimci-2',
    participantName: 'Katılımcı 2',
    completedAt: '2026-12-06T14:12:00.000Z',
    mistakes: {
      'emekli-promosyon': 'clicked_link',
      'fatura-destek': 'marked_safe',
    },
  },
  {
    id: 'seed-katilimci-3',
    participantName: 'Katılımcı 3',
    completedAt: '2026-12-06T14:19:00.000Z',
    mistakes: {
      'emekli-promosyon': 'marked_safe',
      'aile-acil-iban': 'marked_safe',
      'kargo-ptt': 'clicked_link',
    },
  },
  {
    id: 'seed-katilimci-4',
    participantName: 'Katılımcı 4',
    completedAt: '2026-12-06T14:26:00.000Z',
    mistakes: {
      'fatura-destek': 'clicked_link',
    },
  },
  {
    id: 'seed-katilimci-5',
    participantName: 'Katılımcı 5',
    completedAt: '2026-12-06T14:34:00.000Z',
    mistakes: {
      'icra-uyap': 'clicked_link',
      'emekli-promosyon': 'marked_safe',
      'fatura-destek': 'marked_safe',
      'enabiz-tahlil': 'marked_trap',
    },
  },
  {
    id: 'seed-katilimci-6',
    participantName: 'Katılımcı 6',
    completedAt: '2026-12-06T14:41:00.000Z',
    mistakes: {},
  },
  {
    id: 'seed-katilimci-7',
    participantName: 'Katılımcı 7',
    completedAt: '2026-12-06T14:48:00.000Z',
    mistakes: {
      'aile-acil-iban': 'marked_safe',
      'icra-uyap': 'marked_safe',
      'hgs-borc': 'clicked_link',
    },
  },
  {
    id: 'seed-katilimci-8',
    participantName: 'Katılımcı 8',
    completedAt: '2026-12-06T14:55:00.000Z',
    mistakes: {
      'emekli-promosyon': 'clicked_link',
      'kargo-ptt': 'marked_safe',
    },
  },
  {
    id: 'seed-katilimci-9',
    participantName: 'Katılımcı 9',
    completedAt: '2026-12-06T15:03:00.000Z',
    mistakes: {
      'emekli-promosyon': 'clicked_link',
      'fatura-destek': 'clicked_link',
      'aile-acil-iban': 'marked_safe',
      'icra-uyap': 'marked_safe',
      'edevlet-belge': 'marked_trap',
    },
  },
  {
    id: 'seed-katilimci-10',
    participantName: 'Katılımcı 10',
    completedAt: '2026-12-06T15:10:00.000Z',
    mistakes: {
      'fatura-destek': 'marked_safe',
      'aile-acil-iban': 'marked_safe',
      'kargo-ptt': 'marked_safe',
    },
  },
];

function buildSeedSession(blueprint) {
  const answers = SCENARIOS.map((sc) => {
    const mistakeAction = blueprint.mistakes[sc.id];
    if (mistakeAction) {
      return {
        scenarioId: sc.id,
        isTrap: sc.isTrap,
        action: mistakeAction,
        isCorrect: false,
      };
    }

    return {
      scenarioId: sc.id,
      isTrap: sc.isTrap,
      action: sc.isTrap ? 'marked_trap' : 'marked_safe',
      isCorrect: true,
    };
  });

  const totalCount = answers.length;
  const correctCount = answers.filter((a) => a.isCorrect).length;
  const wrongCount = totalCount - correctCount;
  const linkClickCount = answers.filter((a) => a.action === 'clicked_link').length;
  const scorePercent = totalCount > 0 ? Math.round((correctCount / totalCount) * 100) : 0;

  return {
    sessionId: blueprint.id,
    participantName: blueprint.participantName,
    isSeed: true,
    completedAt: blueprint.completedAt,
    totalCount,
    correctCount,
    wrongCount,
    linkClickCount,
    scorePercent,
    answers,
  };
}

export const SEED_SESSIONS = SEED_BLUEPRINTS.map(buildSeedSession);
