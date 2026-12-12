import { AI_DICT, IRREG_LEMMA, MORPH_PREFIXES, MORPH_SUFFIXES } from '../data/dictionary';
import { STAGES } from '../data/curriculum';
import type {
  AppState,
  BandGoal,
  CourseStats,
  DictResolveResult,
  EvalResult,
  MorphAnalysis,
  PassageCitation,
  PassageParagraph,
  PracticeCard,
  PracticeQuestion,
  Stage,
  WrongQuestionItem,
} from '../types/ielts';

export const STORE_KEY = 'ielts_thanhloan_apple_v2';

export const STRAT_MINS: Record<BandGoal, [number, number, number]> = {
  '5.0-5.5': [25, 25, 10],
  '6.0-7.0': [20, 20, 20],
  '7.5+': [15, 20, 25],
};

export function todayStr(now = new Date()): string {
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(
    now.getDate()
  ).padStart(2, '0')}`;
}

export function yesterdayStr(now = new Date()): string {
  const d = new Date(now.getTime() - 86400000);
  return todayStr(d);
}

export function createDefaultState(now = new Date()): AppState {
  const prefersDark =
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(prefers-color-scheme: dark)').matches;

  return {
    stageId: 's1',
    cardIdx: 0,
    practiceQIdx: {},
    completedStages: [],
    answers: {},
    quizDone: {},
    combo: 0,
    bestCombo: 0,
    streak: 1,
    lastDate: todayStr(now),
    sound: true,
    showTips: true,
    bandGoal: '6.0-7.0',
    theme: prefersDark ? 'dark' : 'light',
    passageFontSize: 15,
    passageHighlights: {},
    keywords: [
      { q: 'Mẫu (Chương III)', kq: 'financial rewards', kt: 'salaries / bonuses' },
      { q: 'Mẫu (Bài Marie Curie)', kq: 'could not attend', kt: 'was unable to enrol' },
    ],
    savedVocab: [],
  };
}

export function mergeWithDefaultState(raw: Partial<AppState> | null | undefined): AppState {
  const def = createDefaultState();
  if (!raw || typeof raw !== 'object') return def;
  return {
    stageId: typeof raw.stageId === 'string' && raw.stageId ? raw.stageId : def.stageId,
    cardIdx: typeof raw.cardIdx === 'number' && raw.cardIdx >= 0 ? Math.trunc(raw.cardIdx) : 0,
    practiceQIdx: raw.practiceQIdx && typeof raw.practiceQIdx === 'object' ? raw.practiceQIdx : {},
    completedStages: Array.isArray(raw.completedStages) ? raw.completedStages : [],
    answers: raw.answers && typeof raw.answers === 'object' ? raw.answers : {},
    quizDone: raw.quizDone && typeof raw.quizDone === 'object' ? raw.quizDone : {},
    combo: typeof raw.combo === 'number' && raw.combo >= 0 ? Math.trunc(raw.combo) : 0,
    bestCombo: typeof raw.bestCombo === 'number' && raw.bestCombo >= 0 ? Math.trunc(raw.bestCombo) : 0,
    streak: typeof raw.streak === 'number' && raw.streak >= 1 ? Math.trunc(raw.streak) : 1,
    lastDate: typeof raw.lastDate === 'string' && raw.lastDate ? raw.lastDate : def.lastDate,
    sound: typeof raw.sound === 'boolean' ? raw.sound : def.sound,
    showTips: typeof raw.showTips === 'boolean' ? raw.showTips : true,
    bandGoal:
      raw.bandGoal === '5.0-5.5' || raw.bandGoal === '6.0-7.0' || raw.bandGoal === '7.5+'
        ? raw.bandGoal
        : def.bandGoal,
    theme: raw.theme === 'dark' || raw.theme === 'light' ? raw.theme : def.theme,
    passageFontSize:
      typeof raw.passageFontSize === 'number' &&
      raw.passageFontSize >= 13 &&
      raw.passageFontSize <= 20
        ? Math.trunc(raw.passageFontSize)
        : 15,
    passageHighlights:
      raw.passageHighlights && typeof raw.passageHighlights === 'object'
        ? raw.passageHighlights
        : {},
    keywords: Array.isArray(raw.keywords) ? raw.keywords : def.keywords,
    savedVocab: Array.isArray(raw.savedVocab) ? raw.savedVocab : [],
  };
}

/**
 * Merges local offline progress with cloud progress on Google Sign-In so no answered
 * questions, saved vocabulary, or streaks are lost across devices.
 */
export function mergeLocalAndCloudState(
  local: AppState,
  cloudRaw: Partial<AppState> | null | undefined
): AppState {
  if (!cloudRaw || typeof cloudRaw !== 'object') return local;
  const cloud = mergeWithDefaultState(cloudRaw);

  const mergedCompleted = Array.from(
    new Set([...cloud.completedStages, ...local.completedStages])
  );

  const mergedAnswers: AppState['answers'] = { ...cloud.answers };
  for (const [k, rec] of Object.entries(local.answers)) {
    if (!mergedAnswers[k] || (!mergedAnswers[k].ok && rec.ok)) {
      mergedAnswers[k] = rec;
    }
  }

  const mergedQuizDone: AppState['quizDone'] = { ...cloud.quizDone };
  for (const [k, rec] of Object.entries(local.quizDone)) {
    if (!mergedQuizDone[k] || (!mergedQuizDone[k].ok && rec.ok)) {
      mergedQuizDone[k] = rec;
    }
  }

  const vocabMap = new Map<string, AppState['savedVocab'][number]>();
  for (const item of [...cloud.savedVocab, ...local.savedVocab]) {
    const key = item.word.toLowerCase();
    const prev = vocabMap.get(key);
    if (!prev) {
      vocabMap.set(key, item);
    } else {
      vocabMap.set(key, {
        ...prev,
        mastered: prev.mastered || item.mastered,
        addedAt: Math.max(prev.addedAt || 0, item.addedAt || 0),
      });
    }
  }

  const kwSeen = new Set<string>();
  const mergedKeywords: AppState['keywords'] = [];
  for (const kw of [...cloud.keywords, ...local.keywords]) {
    const sig = `${kw.kq.toLowerCase()}|${kw.kt.toLowerCase()}`;
    if (!kwSeen.has(sig)) {
      kwSeen.add(sig);
      mergedKeywords.push(kw);
    }
  }

  const mergedHighlights: Record<string, string[]> = { ...cloud.passageHighlights };
  for (const [stId, phrases] of Object.entries(local.passageHighlights)) {
    mergedHighlights[stId] = Array.from(new Set([...(mergedHighlights[stId] || []), ...phrases]));
  }

  const localHasProgress =
    Object.keys(local.answers).length > 0 || local.completedStages.length > 0;
  const cloudHasProgress =
    Object.keys(cloud.answers).length > 0 || cloud.completedStages.length > 0;

  return touchStreak({
    ...cloud,
    stageId: cloudHasProgress ? cloud.stageId : localHasProgress ? local.stageId : cloud.stageId,
    cardIdx: cloudHasProgress ? cloud.cardIdx : localHasProgress ? local.cardIdx : cloud.cardIdx,
    practiceQIdx: { ...local.practiceQIdx, ...cloud.practiceQIdx },
    completedStages: mergedCompleted,
    answers: mergedAnswers,
    quizDone: mergedQuizDone,
    combo: Math.max(cloud.combo, local.combo),
    bestCombo: Math.max(cloud.bestCombo, local.bestCombo),
    streak: Math.max(cloud.streak, local.streak),
    lastDate: cloud.lastDate >= local.lastDate ? cloud.lastDate : local.lastDate,
    passageHighlights: mergedHighlights,
    keywords: mergedKeywords.slice(0, 200),
    savedVocab: [...vocabMap.values()].sort((a, b) => (b.addedAt || 0) - (a.addedAt || 0)).slice(0, 500),
  });
}

export function touchStreak(state: AppState, now = new Date()): AppState {
  const td = todayStr(now);
  const yd = yesterdayStr(now);
  if (state.lastDate === td) return state;
  const nextStreak = state.lastDate === yd ? (state.streak || 1) + 1 : 1;
  return {
    ...state,
    streak: nextStreak,
    lastDate: td,
  };
}

export function levenshtein(a: string, b: string): number {
  const m = a.length;
  const n = b.length;
  const dp = Array.from({ length: m + 1 }, () => Array<number>(n + 1).fill(0));
  for (let i = 0; i <= m; i++) dp[i][0] = i;
  for (let j = 0; j <= n; j++) dp[0][j] = j;
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost);
    }
  }
  return dp[m][n];
}

export function countWordsBookRule(str: string): number {
  return str.trim().split(/\s+/).filter(Boolean).length;
}

export function extractOptionKey(opt: string): string {
  const trimmed = (opt || '').trim();
  const match = trimmed.match(/^([A-Za-z0-9]+)\./);
  return match ? match[1] : trimmed.charAt(0);
}

export function evaluateAnswer(
  card: Pick<PracticeCard, 'wordLimit' | 'allowNumber'>,
  qItem: PracticeQuestion,
  rawInput: string
): EvalResult {
  const clean = (rawInput || '').trim();
  if (!clean) {
    return { ok: false, diag: 'Bạn chưa nhập hoặc chọn đáp án nào nè.' };
  }

  if (qItem.type === 'tfng') {
    const up = clean.toUpperCase();
    if (qItem.tfMode === 'TFNG' && (up === 'YES' || up === 'NO')) {
      return {
        ok: false,
        diag:
          "⚠️ <span class='hl-key'>Coi chừng nhầm định dạng (Tip 4 & Lưu ý 6):</span> Đề đang hỏi <strong>TRUE / FALSE / NOT GIVEN</strong> chứ không phải YES/NO nhé!",
      };
    }
    return { ok: qItem.ans.map((a) => a.toUpperCase()).includes(up), diag: null };
  }

  if (qItem.type === 'mc') {
    return {
      ok: qItem.ans.map((a) => a.toUpperCase()).includes(clean.toUpperCase()),
      diag: null,
    };
  }

  const low = clean.toLowerCase();
  if (card.wordLimit) {
    const wc = countWordsBookRule(low);
    const nums = (low.match(/\d+/g) || []).length;
    const maxAllow = card.wordLimit + (card.allowNumber ? nums : 0);
    if (wc > maxAllow) {
      return {
        ok: false,
        diag: `⚠️ <span class='hl-key'>Vượt giới hạn từ (Lưu ý 6):</span> Bạn vừa nhập ${wc} từ, trong khi đề chỉ cho phép tối đa ${card.wordLimit} từ thôi.`,
      };
    }
  }

  if (qItem.ans.some((a) => a.toLowerCase() === low)) {
    return { ok: true, diag: null };
  }

  const bestDist = Math.min(...qItem.ans.map((a) => levenshtein(low, a.toLowerCase())));
  if (bestDist <= 2) {
    return {
      ok: false,
      diag: `⚠️ <span class='hl-key'>Ý đúng rồi nhưng sai chính tả mất rồi (Lưu ý 6):</span> Bạn soi lại từng chữ cái của <strong>${qItem.ans[0]}</strong> trong bài đọc nhé.`,
    };
  }

  return { ok: false, diag: null };
}

export function bandFromCount(c: number, mod: 'ac' | 'gt'): string {
  if (mod === 'ac') {
    if (c >= 39) return '9.0';
    if (c >= 37) return '8.5';
    if (c >= 35) return '8.0';
    if (c >= 33) return '7.5';
    if (c >= 30) return '7.0';
    if (c >= 27) return '6.5';
    if (c >= 23) return '6.0';
    if (c >= 20) return '5.5';
    if (c >= 16) return '5.0';
    if (c >= 13) return '4.5';
    if (c >= 10) return '4.0';
    if (c >= 7) return '3.5';
    if (c >= 5) return '3.0';
    if (c >= 3) return '2.5';
    return '< 2.5';
  }
  if (c >= 40) return '9.0';
  if (c === 39) return '8.5';
  if (c === 38) return '8.0';
  if (c >= 36) return '7.5';
  if (c >= 34) return '7.0';
  if (c >= 32) return '6.5';
  if (c >= 30) return '6.0';
  if (c >= 27) return '5.5';
  if (c >= 23) return '5.0';
  if (c >= 19) return '4.5';
  if (c >= 15) return '4.0';
  if (c >= 12) return '3.5';
  if (c >= 8) return '3.0';
  if (c >= 5) return '2.5';
  return '< 2.5';
}

export function normalizeDictCandidates(raw: string): string[] {
  const clean = (raw || '')
    .toLowerCase()
    .replace(/[.,!?;:"'()[\]“”‘’]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  if (!clean) return [];
  const cands = [clean];
  if (IRREG_LEMMA[clean]) cands.push(IRREG_LEMMA[clean]);
  if (clean.includes('-')) cands.push(clean.replace(/-/g, ' '));
  if (clean.endsWith('ies') && clean.length > 4) cands.push(clean.slice(0, -3) + 'y');
  if (clean.endsWith('ied') && clean.length > 4) cands.push(clean.slice(0, -3) + 'y');
  if (clean.endsWith('es') && clean.length > 3) cands.push(clean.slice(0, -2));
  if (clean.endsWith('s') && clean.length > 3) cands.push(clean.slice(0, -1));
  if (clean.endsWith('ing') && clean.length > 5) {
    const base = clean.slice(0, -3);
    cands.push(base, base + 'e');
    if (base.length >= 3 && base[base.length - 1] === base[base.length - 2]) {
      cands.push(base.slice(0, -1));
    }
  }
  if (clean.endsWith('ed') && clean.length > 4) {
    const base = clean.slice(0, -2);
    cands.push(base, base + 'e');
    if (base.length >= 3 && base[base.length - 1] === base[base.length - 2]) {
      cands.push(base.slice(0, -1));
    }
  }
  if (clean.endsWith('ly') && clean.length > 4) cands.push(clean.slice(0, -2));
  if (clean.endsWith('er') && clean.length > 4) cands.push(clean.slice(0, -2), clean.slice(0, -1));
  if (clean.endsWith('est') && clean.length > 5) cands.push(clean.slice(0, -3), clean.slice(0, -2));
  return [...new Set(cands)];
}

export function resolveAiDictEntry(raw: string, allowFuzzy = true): DictResolveResult | null {
  const cands = normalizeDictCandidates(raw);
  for (const c of cands) {
    if (AI_DICT[c]) return { key: c, entry: AI_DICT[c], exact: true };
  }
  if (!allowFuzzy || !cands.length) return null;
  const q = cands[0];
  if (q.length < 4) return null;
  let bestK: string | null = null;
  let bestD = 99;
  for (const k of Object.keys(AI_DICT)) {
    if (Math.abs(k.length - q.length) > 2) continue;
    const d = levenshtein(q, k);
    if (d < bestD) {
      bestD = d;
      bestK = k;
    }
  }
  const maxDist = q.length >= 7 ? 2 : 1;
  if (bestK && bestD <= maxDist) {
    return { key: bestK, entry: AI_DICT[bestK], exact: false };
  }
  return null;
}

export function translatePhraseOffline(raw: string): Array<{ token: string; key: string; vi: string }> {
  const tokens = (raw || '')
    .toLowerCase()
    .replace(/[^a-z\s'-]/g, ' ')
    .split(/\s+/)
    .filter((w) => w.length >= 2);
  if (tokens.length <= 1) return [];
  const pieces: Array<{ token: string; key: string; vi: string }> = [];
  for (const tok of tokens) {
    const r = resolveAiDictEntry(tok, false);
    if (r) {
      pieces.push({ token: tok, key: r.key, vi: r.entry.vi.split(/[,/]/)[0].trim() });
    }
  }
  return pieces;
}

export function analyzeWordMorphology(raw: string): MorphAnalysis {
  const w = (raw || '').toLowerCase().trim();
  const plain = w.replace(/[^a-z]/g, '');
  const prefix =
    MORPH_PREFIXES.find((p) => p.p && w.startsWith(p.p + '-')) ||
    MORPH_PREFIXES.find((p) => p.p && plain.startsWith(p.p) && plain.length - p.p.length >= 3) ||
    null;
  const rest = prefix && prefix.p ? plain.slice(prefix.p.length) : plain;
  const suffix =
    MORPH_SUFFIXES.find((s) => s.s && rest.endsWith(s.s) && rest.length - s.s.length >= 3) || null;
  const stem = suffix && suffix.s ? rest.slice(0, rest.length - suffix.s.length) : rest;
  return { prefix, suffix, stem };
}

export function stripHtml(html: string): string {
  return html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
}

export function passageToPlainText(passage: Array<{ p: string; html: string }>): string {
  return passage.map((para) => stripHtml(para.html)).join(' ');
}

export function findWordInCourse(
  raw: string,
  stages: Stage[] = STAGES
): Array<{ stageTitle: string; snippet: string }> {
  const q = (raw || '').toLowerCase().trim();
  if (q.length < 3) return [];
  const hits: Array<{ stageTitle: string; snippet: string }> = [];
  for (const st of stages) {
    for (const c of st.cards) {
      if (c.type !== 'practice') continue;
      const plain = passageToPlainText(c.passage);
      const idx = plain.toLowerCase().indexOf(q);
      if (idx >= 0) {
        const start = Math.max(0, idx - 55);
        const end = Math.min(plain.length, idx + q.length + 75);
        hits.push({
          stageTitle: `${st.icon} ${st.title}`,
          snippet: `${start > 0 ? '…' : ''}${plain.slice(start, end)}${end < plain.length ? '…' : ''}`,
        });
        if (hits.length >= 2) return hits;
      }
    }
  }
  return hits;
}

export function getContextualDictChips(stage: Stage, cardIdx: number): string[] {
  const card = stage.cards[cardIdx];
  const fallback = ['advocate', 'enrol', 'miraculous', 'unprecedented', 'preserve', 'collaboration'];
  if (!card || card.type !== 'practice') return fallback;
  const plain = passageToPlainText(card.passage).toLowerCase();
  const found: string[] = [];
  for (const k of Object.keys(AI_DICT)) {
    if (k.length < 5 || k.includes(' ')) continue;
    if (plain.includes(k)) {
      found.push(k);
      if (found.length >= 6) break;
    }
  }
  return found.length >= 3 ? found : fallback;
}

export function isValidEnglishSelection(txt: string): boolean {
  const clean = (txt || '').trim();
  if (!clean || clean.length < 2 || clean.length > 48) return false;
  if (!/^[a-zA-Z][a-zA-Z\s'-]*[a-zA-Z]$/.test(clean)) return false;
  const words = clean.split(/\s+/);
  return words.length <= 4;
}

export function computeCourseStats(state: AppState, stages: Stage[] = STAGES): CourseStats {
  let totalPracticeQuestions = 0;
  let solvedPracticeQuestions = 0;
  let attemptedPracticeQuestions = 0;
  const wrongQuestions: WrongQuestionItem[] = [];

  for (const st of stages) {
    st.cards.forEach((c, cardIdx) => {
      if (c.type !== 'practice') return;
      c.questions.forEach((q, qIdx) => {
        totalPracticeQuestions++;
        const rec = state.answers[q.id];
        if (rec) {
          attemptedPracticeQuestions++;
          if (rec.ok) {
            solvedPracticeQuestions++;
          } else {
            wrongQuestions.push({
              stageId: st.id,
              stageIcon: st.icon,
              stageTitle: st.title,
              cardIdx,
              qIdx,
              question: q,
              userVal: rec.val,
            });
          }
        }
      });
    });
  }

  const accuracyPct =
    attemptedPracticeQuestions > 0
      ? Math.round((solvedPracticeQuestions / attemptedPracticeQuestions) * 100)
      : 0;

  const projectedOutOf40 =
    attemptedPracticeQuestions > 0
      ? Math.round((solvedPracticeQuestions / attemptedPracticeQuestions) * 40)
      : 0;
  const estimatedBand =
    attemptedPracticeQuestions > 0 ? bandFromCount(projectedOutOf40, 'ac') : '—';

  return {
    completedStageCount: state.completedStages.length,
    totalStages: stages.length,
    totalPracticeQuestions,
    solvedPracticeQuestions,
    attemptedPracticeQuestions,
    accuracyPct,
    estimatedBand,
    wrongQuestions,
  };
}

/**
 * Extracts the exact cited sentence and full paragraph HTML containing the matching
 * evidence mark (`data-ev="..."`) so explanations can directly quote the reading passage.
 */
export function extractPassageCitation(
  passage: PassageParagraph[],
  evId: string
): PassageCitation | null {
  if (!evId || !Array.isArray(passage)) return null;
  const escapedId = evId.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const markRegex = new RegExp(
    `<mark[^>]*data-ev=["']${escapedId}["'][^>]*>([\\s\\S]*?)<\\/mark>`,
    'gi'
  );

  for (const para of passage) {
    const matches: string[] = [];
    let m: RegExpExecArray | null;
    markRegex.lastIndex = 0;
    while ((m = markRegex.exec(para.html)) !== null) {
      const cleaned = stripHtml(m[1]);
      if (cleaned) matches.push(cleaned);
    }
    if (matches.length > 0) {
      const citedSentence = matches.join(' … ');
      const fullPlain = stripHtml(para.html);
      // Highlight only the target evidence span inside the full paragraph HTML
      const fullParagraphHtml = para.html.replace(
        /<mark([^>]*)>([\s\S]*?)<\/mark>/gi,
        (_whole, attrs: string, inner: string) => {
          const isTarget = new RegExp(`data-ev=["']${escapedId}["']`, 'i').test(attrs);
          return isTarget ? `<mark class="ev-cite">${inner}</mark>` : inner;
        }
      );
      const rawLabel = (para.p || '').trim();
      const paragraphLabel = !rawLabel
        ? 'Trích dẫn bài đọc'
        : /^đoạn\s/i.test(rawLabel)
        ? rawLabel
        : `Đoạn ${rawLabel}`;
      return {
        paragraphLabel,
        citedSentence,
        fullParagraphHtml,
        hasExtraContext: fullPlain.length > citedSentence.length + 24,
        evidenceId: evId,
      };
    }
  }
  return null;
}

/**
 * Finds the next unsolved question index after currentIdx (wrapping around if needed).
 * Returns null when every question in the reading passage has been answered correctly.
 */
export function findNextPracticeQuestionIndex(
  questions: PracticeQuestion[],
  answers: AppState['answers'],
  currentIdx: number
): number | null {
  if (!questions.length) return null;
  for (let offset = 1; offset < questions.length; offset++) {
    const idx = (currentIdx + offset) % questions.length;
    if (!answers[questions[idx].id]?.ok) {
      return idx;
    }
  }
  return null;
}
