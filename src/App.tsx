import { Suspense, lazy, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { MotionConfig, motion, AnimatePresence } from 'motion/react';
import {
  BookOpen,
  ChevronDown,
  ChevronRight,
  Clock,
  Flame,
  LogIn,
  Settings,
  Zap,
} from 'lucide-react';
import { STAGES } from './data/curriculum';
import {
  STORE_KEY,
  STRAT_MINS,
  computeCourseStats,
  createDefaultState,
  evaluateAnswer,
  findNextPracticeQuestionIndex,
  isValidEnglishSelection,
  mergeLocalAndCloudState,
  mergeWithDefaultState,
  resolveAiDictEntry,
  touchStreak,
  translatePhraseOffline,
} from './utils/ieltsEngine';
import { SFX, setSoundEnabled } from './utils/sfx';
import {
  auth,
  fetchUserCloudProgress,
  googleProvider,
  onAuthStateChanged,
  saveUserCloudProgress,
  signInWithPopup,
  signOut,
} from './firebase';
import { ConfettiOverlay, triggerConfetti, triggerFloatBadge } from './components/ConfettiOverlay';
import {
  IdpSliderCardView,
  InfoCardView,
  PrefixesCardView,
  QuizCardView,
  SkimDemoCardView,
} from './components/InteractiveCards';
import type { CloudUserInfo, SelectionPopState } from './components/SheetsAndModals';
import type { AppState, BandGoal, KeywordItem, Stage, ThemeMode } from './types/ielts';

const PracticeStageView = lazy(() =>
  import('./components/PracticeStageView').then((m) => ({ default: m.PracticeStageView }))
);
const VocabPracticeView = lazy(() =>
  import('./components/VocabPracticeView').then((m) => ({ default: m.VocabPracticeView }))
);
const StagesSheet = lazy(() =>
  import('./components/SheetsAndModals').then((m) => ({ default: m.StagesSheet }))
);
const DictModal = lazy(() =>
  import('./components/SheetsAndModals').then((m) => ({ default: m.DictModal }))
);
const SettingsSheet = lazy(() =>
  import('./components/SheetsAndModals').then((m) => ({ default: m.SettingsSheet }))
);
const SelectionPopover = lazy(() =>
  import('./components/SheetsAndModals').then((m) => ({ default: m.SelectionPopover }))
);

const QUIZ_AUTO_ADVANCE_MS = 1450;
const PRACTICE_AUTO_ADVANCE_MS = 1650;

function ViewLoadingFallback() {
  return (
    <div className="w-full max-w-6xl mx-auto flex-1 flex items-center justify-center p-8">
      <div className="w-7 h-7 rounded-full border-2 border-[var(--accent)] border-t-transparent animate-spin" />
    </div>
  );
}

function getStageMinutes(stage: Stage, goal: BandGoal): number {
  const arr = STRAT_MINS[goal] || [20, 20, 20];
  const idx = stage.passageNumber
    ? stage.passageNumber - 1
    : stage.isBoss
    ? 0
    : stage.id === 's13'
    ? 2
    : 1;
  return arr[idx] * 60;
}

export default function App() {
  const [state, setState] = useState<AppState>(() => {
    try {
      const raw = localStorage.getItem(STORE_KEY);
      const loaded = mergeWithDefaultState(raw ? JSON.parse(raw) : null);
      return touchStreak(loaded);
    } catch {
      return createDefaultState();
    }
  });

  const [navDir, setNavDir] = useState<1 | -1>(1);
  const [chunkCounts, setChunkCounts] = useState<Record<string, number>>({});
  const [hintLevels, setHintLevels] = useState<Record<string, number>>({});
  const [hintOpen, setHintOpen] = useState(false);
  const [showSummary, setShowSummary] = useState(false);
  const [showVocabPractice, setShowVocabPractice] = useState(false);
  const [vocabFromNext, setVocabFromNext] = useState(false);
  const [vocabPromptedCards, setVocabPromptedCards] = useState<Record<string, boolean>>({});

  // Modals & Popovers
  const [activeSheet, setActiveSheet] = useState<'stages' | 'dict' | 'settings' | null>(null);
  const [dictPrefill, setDictPrefill] = useState('');
  const [selPop, setSelPop] = useState<SelectionPopState | null>(null);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  // Stage Timer
  const stage = useMemo(
    () => STAGES.find((s) => s.id === state.stageId) || STAGES[0],
    [state.stageId]
  );
  const cardIdx = Math.min(Math.max(0, state.cardIdx), stage.cards.length - 1);
  const card = stage.cards[cardIdx];
  const cardKey = `${stage.id}-${cardIdx}`;

  const [timerSec, setTimerSec] = useState<number>(() => getStageMinutes(stage, state.bandGoal));
  const [timerOn, setTimerOn] = useState(false);
  const [qElapsed, setQElapsed] = useState(0);
  const [autoAdvancing, setAutoAdvancing] = useState(false);
  const toastTimerRef = useRef<number | null>(null);
  const autoAdvanceTimerRef = useRef<number | null>(null);

  // Firebase Google Auth & Cloud Sync state
  const [cloudUser, setCloudUser] = useState<CloudUserInfo | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [authBusy, setAuthBusy] = useState(false);
  const [syncStatus, setSyncStatus] = useState<'idle' | 'syncing' | 'synced' | 'error'>('idle');
  const [avatarBroken, setAvatarBroken] = useState(false);
  const stateRef = useRef<AppState>(state);
  const cloudDocExistsRef = useRef(false);
  const hydratingCloudRef = useRef(false);
  const lastSyncedSigRef = useRef('');
  const syncDebounceRef = useRef<number | null>(null);

  useEffect(() => {
    stateRef.current = state;
  }, [state]);

  const cancelAutoAdvance = useCallback(() => {
    if (autoAdvanceTimerRef.current) {
      window.clearTimeout(autoAdvanceTimerRef.current);
      autoAdvanceTimerRef.current = null;
    }
    setAutoAdvancing(false);
  }, []);

  useEffect(() => () => cancelAutoAdvance(), [cancelAutoAdvance]);

  // Idle-prefetch secondary chunks so Practice & Modals open instantaneously
  useEffect(() => {
    const t = window.setTimeout(() => {
      void import('./components/PracticeStageView');
      void import('./components/SheetsAndModals');
      void import('./components/VocabPracticeView');
    }, 650);
    return () => window.clearTimeout(t);
  }, []);

  const showToast = useCallback((msg: string) => {
    setToastMsg(msg);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToastMsg(null), 2600);
  }, []);

  // Sync theme to <html>, sound engine, and localStorage
  useEffect(() => {
    document.documentElement.classList.toggle('dark', state.theme === 'dark');
  }, [state.theme]);

  useEffect(() => {
    setSoundEnabled(state.sound);
  }, [state.sound]);

  useEffect(() => {
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify(state));
    } catch {
      // Ignore quota errors
    }
  }, [state]);

  // Listen for Firebase Auth state changes and hydrate from Firestore
  useEffect(() => {
    let active = true;
    const unsub = onAuthStateChanged(auth, async (fbUser) => {
      if (!active) return;
      if (!fbUser) {
        setCloudUser(null);
        setAvatarBroken(false);
        cloudDocExistsRef.current = false;
        lastSyncedSigRef.current = '';
        setSyncStatus('idle');
        setAuthReady(true);
        return;
      }

      const info: CloudUserInfo = {
        uid: fbUser.uid,
        displayName: fbUser.displayName,
        email: fbUser.email,
        photoURL: fbUser.photoURL,
      };
      setCloudUser(info);
      setAvatarBroken(false);
      setSyncStatus('syncing');

      try {
        const res = await fetchUserCloudProgress(fbUser.uid);
        if (!active) return;
        cloudDocExistsRef.current = res.exists;

        if (res.exists && res.data) {
          const merged = touchStreak(mergeLocalAndCloudState(stateRef.current, res.data));
          const mergedSig = JSON.stringify(merged);
          const cloudOnly = touchStreak(mergeWithDefaultState(res.data));
          const cloudSig = JSON.stringify(cloudOnly);

          hydratingCloudRef.current = true;
          setState(merged);
          if (mergedSig === cloudSig) {
            lastSyncedSigRef.current = mergedSig;
            setSyncStatus('synced');
          } else {
            lastSyncedSigRef.current = '';
          }
        } else {
          lastSyncedSigRef.current = '';
        }
      } catch {
        if (!active) return;
        setSyncStatus('error');
      } finally {
        if (active) setAuthReady(true);
      }
    });

    return () => {
      active = false;
      unsub();
    };
  }, []);

  // Debounced Firestore sync when authenticated user's progress changes
  useEffect(() => {
    if (!authReady || !cloudUser) return;
    if (hydratingCloudRef.current) {
      hydratingCloudRef.current = false;
      return;
    }
    const sig = JSON.stringify(state);
    if (sig === lastSyncedSigRef.current) return;

    if (syncDebounceRef.current) {
      window.clearTimeout(syncDebounceRef.current);
    }

    const targetUid = cloudUser.uid;
    const targetName = cloudUser.displayName;
    syncDebounceRef.current = window.setTimeout(async () => {
      setSyncStatus('syncing');
      try {
        await saveUserCloudProgress(targetUid, stateRef.current, cloudDocExistsRef.current, targetName);
        cloudDocExistsRef.current = true;
        lastSyncedSigRef.current = JSON.stringify(stateRef.current);
        setSyncStatus('synced');
      } catch {
        setSyncStatus('error');
      }
    }, 1800);

    return () => {
      if (syncDebounceRef.current) {
        window.clearTimeout(syncDebounceRef.current);
        syncDebounceRef.current = null;
      }
    };
  }, [state, cloudUser, authReady]);

  const handleGoogleSignIn = useCallback(async () => {
    if (authBusy) return;
    setAuthBusy(true);
    try {
      await signInWithPopup(auth, googleProvider);
      SFX.fanfare();
      showToast('Đã đăng nhập Google và đồng bộ dữ liệu học!');
    } catch (err: unknown) {
      const code =
        typeof err === 'object' && err !== null && 'code' in err
          ? String((err as { code?: unknown }).code)
          : '';
      if (code === 'auth/popup-closed-by-user' || code === 'auth/cancelled-popup-request') {
        // User dismissed the popup voluntarily
      } else if (code === 'auth/popup-blocked') {
        SFX.error();
        showToast('Trình duyệt đang chặn cửa sổ đăng nhập. Vui lòng cho phép popup rồi thử lại.');
      } else {
        SFX.error();
        showToast('Không thể đăng nhập Google lúc này. Vui lòng thử lại.');
      }
    } finally {
      setAuthBusy(false);
    }
  }, [authBusy, showToast]);

  const handleGoogleSignOut = useCallback(async () => {
    if (authBusy) return;
    setAuthBusy(true);
    try {
      await signOut(auth);
      SFX.pop();
      showToast('Đã đăng xuất. Dữ liệu vẫn được giữ trên thiết bị này.');
    } catch {
      SFX.error();
      showToast('Không thể đăng xuất lúc này. Vui lòng thử lại.');
    } finally {
      setAuthBusy(false);
    }
  }, [authBusy, showToast]);

  const handleSyncNow = useCallback(async () => {
    if (!cloudUser) return;
    setSyncStatus('syncing');
    try {
      await saveUserCloudProgress(
        cloudUser.uid,
        stateRef.current,
        cloudDocExistsRef.current,
        cloudUser.displayName
      );
      cloudDocExistsRef.current = true;
      lastSyncedSigRef.current = JSON.stringify(stateRef.current);
      setSyncStatus('synced');
      SFX.pop();
      showToast('Đã đồng bộ tiến độ lên tài khoản Google!');
    } catch {
      setSyncStatus('error');
      SFX.error();
      showToast('Đồng bộ thất bại. Kiểm tra kết nối mạng rồi thử lại.');
    }
  }, [cloudUser, showToast]);

  const handleToggleTips = useCallback(() => {
    SFX.tap();
    setState((prev) => ({ ...prev, showTips: !prev.showTips }));
  }, []);

  // Reset countdown timer when switching stage or band goal
  useEffect(() => {
    setTimerOn(false);
    setQElapsed(0);
    setTimerSec(getStageMinutes(stage, state.bandGoal));
  }, [stage, state.bandGoal]);

  // Countdown tick
  useEffect(() => {
    if (!timerOn) return;
    const id = window.setInterval(() => {
      setTimerSec((s) => Math.max(0, s - 1));
      setQElapsed((e) => e + 1);
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerOn]);

  const stats = useMemo(() => computeCourseStats(state, STAGES), [state]);

  const visibleChunks = useMemo(() => {
    if (card.type !== 'info') return 1;
    const stored = chunkCounts[cardKey] ?? 1;
    return Math.min(Math.max(1, stored), card.chunks.length);
  }, [card, chunkCounts, cardKey]);

  const stageVocabCount = useMemo(
    () => state.savedVocab.filter((v) => v.stageId === stage.id).length,
    [state.savedVocab, stage.id]
  );

  // Save vocabulary helper
  const saveVocabWord = useCallback(
    (
      rawWord: string,
      info: { ipa: string; pos: string; vi: string; para: string[]; note: string }
    ) => {
      const word = rawWord.trim();
      if (!word) return;
      setState((prev) => {
        const keyLower = word.toLowerCase();
        const existing = prev.savedVocab.find((v) => v.word.toLowerCase() === keyLower);
        if (existing) {
          return {
            ...prev,
            savedVocab: prev.savedVocab.map((v) =>
              v.word.toLowerCase() === keyLower
                ? {
                    ...v,
                    ipa: info.ipa || v.ipa,
                    pos: info.pos || v.pos,
                    vi: info.vi || v.vi,
                    para: info.para.length ? info.para : v.para,
                    note: info.note || v.note,
                    stageId: stage.id,
                    stageTitle: stage.title,
                  }
                : v
            ),
          };
        }
        return {
          ...prev,
          savedVocab: [
            {
              word,
              ipa: info.ipa,
              pos: info.pos,
              vi: info.vi,
              para: info.para,
              note: info.note,
              stageId: stage.id,
              stageTitle: stage.title,
              mastered: false,
              addedAt: Date.now(),
            },
            ...prev.savedVocab,
          ],
        };
      });
    },
    [stage.id, stage.title]
  );

  const removeVocabWord = useCallback((rawWord: string) => {
    const low = rawWord.toLowerCase();
    setState((prev) => ({
      ...prev,
      savedVocab: prev.savedVocab.filter((v) => v.word.toLowerCase() !== low),
    }));
  }, []);

  // Text selection instant translator inside passages
  const handlePassageSelection = useCallback(() => {
    const selObj = window.getSelection();
    if (!selObj || selObj.rangeCount === 0) return;
    const raw = selObj.toString().trim();
    if (!isValidEnglishSelection(raw)) return;
    const range = selObj.getRangeAt(0);
    const rect = range.getBoundingClientRect();
    if (!rect || (rect.width === 0 && rect.height === 0)) return;

    const resolved = resolveAiDictEntry(raw, true);
    let word = raw;
    let ipa = '';
    let pos = '';
    let vi = '';
    let para: string[] = [];
    let note = '';

    if (resolved) {
      word = resolved.key;
      ipa = resolved.entry.ipa;
      pos = resolved.entry.pos;
      vi = resolved.entry.vi;
      para = resolved.entry.para;
      note = resolved.entry.note;
    } else {
      const pieces = translatePhraseOffline(raw);
      if (pieces.length > 0) {
        vi = pieces.map((p) => p.vi).join(' + ');
        pos = 'cụm từ';
      } else {
        vi = 'Nhấn “Chi tiết” để tra mở rộng Anh–Anh & cấu tạo từ.';
      }
    }

    SFX.pop();
    saveVocabWord(word, { ipa, pos, vi, para, note });
    setSelPop({
      word,
      ipa,
      pos,
      vi,
      para,
      x: rect.left + rect.width / 2,
      y: rect.bottom,
    });
  }, [saveVocabWord]);

  // Next card / stage progression helper (used by teaching cards & auto-advance)
  const advanceStageOrCard = useCallback(
    (rect?: DOMRect) => {
      cancelAutoAdvance();
      setSelPop(null);
      if (cardIdx < stage.cards.length - 1) {
        setNavDir(1);
        setShowSummary(false);
        setShowVocabPractice(false);
        setVocabFromNext(false);
        setState((prev) => ({ ...prev, cardIdx: cardIdx + 1 }));
        return;
      }

      // Completing current stage
      const alreadyDone = state.completedStages.includes(stage.id);
      const curStageIdx = STAGES.findIndex((s) => s.id === stage.id);
      const nextStage = STAGES[curStageIdx + 1];

      if (!alreadyDone) {
        SFX.fanfare();
        triggerConfetti(75);
        triggerFloatBadge(
          'Hoàn thành chặng!',
          rect ? rect.left + rect.width / 2 : undefined,
          rect?.top,
          '#007AFF'
        );
      } else {
        SFX.pop();
      }

      setNavDir(1);
      setShowSummary(false);
      setShowVocabPractice(false);
      setVocabFromNext(false);
      setState((prev) => ({
        ...prev,
        completedStages: alreadyDone ? prev.completedStages : [...prev.completedStages, stage.id],
        stageId: nextStage ? nextStage.id : prev.stageId,
        cardIdx: nextStage ? 0 : prev.cardIdx,
      }));
      if (!nextStage) {
        showToast(`Chúc mừng! Bạn đã hoàn thành trọn vẹn ${STAGES.length} chặng IELTS Reading!`);
      } else {
        showToast(`Hoàn thành! Chuyển sang ${nextStage.icon} ${nextStage.title}`);
      }
    },
    [cancelAutoAdvance, cardIdx, stage, state.completedStages, showToast]
  );

  // Quiz answer handler (auto-advances when correct)
  const handleQuickQuizAnswer = useCallback(
    (optIdx: number, rect?: DOMRect) => {
      if (card.type !== 'quiz') return;
      cancelAutoAdvance();
      const isOk = optIdx === card.answer;
      const nextComboPreview = isOk ? state.combo + 1 : 0;
      setState((prev) => {
        const nextCombo = isOk ? prev.combo + 1 : 0;
        return {
          ...prev,
          quizDone: {
            ...prev.quizDone,
            [cardKey]: { picked: optIdx, ok: isOk },
          },
          combo: nextCombo,
          bestCombo: Math.max(prev.bestCombo, nextCombo),
        };
      });

      if (isOk) {
        SFX.success(nextComboPreview);
        triggerConfetti(34);
        triggerFloatBadge(
          nextComboPreview >= 2 ? `⚡ ${nextComboPreview} câu liên tiếp!` : '✓ Chính xác!',
          rect ? rect.left + rect.width / 2 : undefined,
          rect?.top,
          '#059669'
        );
        setAutoAdvancing(true);
        autoAdvanceTimerRef.current = window.setTimeout(() => {
          setAutoAdvancing(false);
          advanceStageOrCard();
        }, QUIZ_AUTO_ADVANCE_MS);
      } else {
        SFX.error();
      }
    },
    [card, cardKey, state.combo, cancelAutoAdvance, advanceStageOrCard]
  );

  // Practice answer handler (auto-advances to next unsolved question or next stage when correct)
  const handlePracticeAnswer = useCallback(
    (qId: string, rawVal: string, rect?: DOMRect) => {
      if (card.type !== 'practice') return;
      cancelAutoAdvance();
      const qIdxNow = card.questions.findIndex((q) => q.id === qId);
      const qItem = card.questions[qIdxNow];
      if (!qItem) return;
      const res = evaluateAnswer(card, qItem, rawVal);

      const updatedAnswers = {
        ...state.answers,
        [qId]: { val: rawVal.trim(), ok: res.ok, diag: res.diag },
      };
      const nextComboPreview = res.ok ? state.combo + 1 : 0;

      setState((prev) => {
        const nextCombo = res.ok ? prev.combo + 1 : 0;
        return {
          ...prev,
          answers: {
            ...prev.answers,
            [qId]: { val: rawVal.trim(), ok: res.ok, diag: res.diag },
          },
          combo: nextCombo,
          bestCombo: Math.max(prev.bestCombo, nextCombo),
        };
      });

      if (res.ok) {
        SFX.success(nextComboPreview);
        triggerConfetti(28);
        triggerFloatBadge(
          nextComboPreview >= 2 ? `⚡ ${nextComboPreview} câu liên tiếp!` : '✓ Chính xác!',
          rect ? rect.left + rect.width / 2 : undefined,
          rect?.top,
          '#059669'
        );

        const nextQIdx = findNextPracticeQuestionIndex(card.questions, updatedAnswers, qIdxNow);
        setAutoAdvancing(true);
        autoAdvanceTimerRef.current = window.setTimeout(() => {
          setAutoAdvancing(false);
          if (nextQIdx !== null) {
            setQElapsed(0);
            setState((prev) => ({
              ...prev,
              practiceQIdx: { ...prev.practiceQIdx, [stage.id]: nextQIdx },
            }));
          } else if (stageVocabCount > 0 && !vocabPromptedCards[cardKey]) {
            SFX.fanfare();
            setShowSummary(false);
            setShowVocabPractice(true);
            setVocabFromNext(true);
            setVocabPromptedCards((prev) => ({ ...prev, [cardKey]: true }));
          } else {
            advanceStageOrCard();
          }
        }, PRACTICE_AUTO_ADVANCE_MS);
      } else {
        SFX.error();
      }
    },
    [
      card,
      state.answers,
      state.combo,
      stage.id,
      stageVocabCount,
      vocabPromptedCards,
      cardKey,
      cancelAutoAdvance,
      advanceStageOrCard,
    ]
  );

  // Hint button / popover handlers
  const activeHintKey = useMemo(() => {
    if (card.type === 'quiz') return cardKey;
    if (card.type === 'practice' && !showSummary && !showVocabPractice) {
      const qIdx = Math.min(state.practiceQIdx[stage.id] || 0, card.questions.length - 1);
      return card.questions[qIdx]?.id || null;
    }
    return null;
  }, [card, cardKey, showSummary, showVocabPractice, state.practiceQIdx, stage.id]);

  // Auto-close floating hint popover when switching question or card
  useEffect(() => {
    setHintOpen(false);
  }, [activeHintKey]);

  const handleRequestNextHint = useCallback(() => {
    if (!activeHintKey) return;
    const cur = hintLevels[activeHintKey] || 0;
    if (cur >= 3) {
      SFX.pop();
      setHintOpen(true);
      showToast('Đã mở hết cả 3 tầng gợi ý cho câu này rồi nhé!');
      return;
    }
    SFX.hint();
    setHintLevels((prev) => ({ ...prev, [activeHintKey]: cur + 1 }));
    setHintOpen(true);
  }, [activeHintKey, hintLevels, showToast]);

  const handleToggleHintOpen = useCallback(() => {
    if (!activeHintKey) return;
    if (hintOpen) {
      SFX.tap();
      setHintOpen(false);
      return;
    }
    const cur = hintLevels[activeHintKey] || 0;
    if (cur === 0) {
      SFX.hint();
      setHintLevels((prev) => ({ ...prev, [activeHintKey]: 1 }));
    } else {
      SFX.pop();
    }
    setHintOpen(true);
  }, [activeHintKey, hintOpen, hintLevels]);

  const handleNextTeachingCard = useCallback(
    (e?: React.MouseEvent<HTMLButtonElement>) => {
      const rect = e?.currentTarget?.getBoundingClientRect();
      if (card.type === 'info' && visibleChunks < card.chunks.length) {
        SFX.pop();
        setChunkCounts((prev) => ({ ...prev, [cardKey]: visibleChunks + 1 }));
        return;
      }
      const curStageIdx = STAGES.findIndex((s) => s.id === stage.id);
      const isFinalCardOfCourse =
        curStageIdx === STAGES.length - 1 && cardIdx === stage.cards.length - 1;
      if (isFinalCardOfCourse) {
        SFX.fanfare();
        setActiveSheet('stages');
        return;
      }
      advanceStageOrCard(rect);
    },
    [card, visibleChunks, cardKey, stage.id, stage.cards.length, cardIdx, advanceStageOrCard]
  );

  // Keyboard shortcuts
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelPop(null);
        setActiveSheet(null);
        setHintOpen(false);
        return;
      }
      if (activeSheet) return;
      const tag = (document.activeElement?.tagName || '').toUpperCase();
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(tag)) return;
      if (e.key === 'ArrowRight' && card.type !== 'practice' && card.type !== 'quiz') {
        handleNextTeachingCard();
      } else if (e.key.toLowerCase() === 'h') {
        handleRequestNextHint();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeSheet, card.type, handleNextTeachingCard, handleRequestNextHint]);

  // Bottom dock states — ONLY shown on teaching cards (never occupies space during Practice or Quiz!)
  const stageIdx = STAGES.findIndex((s) => s.id === stage.id);
  const activeHintCount = activeHintKey ? hintLevels[activeHintKey] || 0 : 0;

  const hasMoreChunks = card.type === 'info' && visibleChunks < card.chunks.length;
  const isFinalCourseCard = stageIdx === STAGES.length - 1 && cardIdx === stage.cards.length - 1;
  const showTeachingNext =
    !showSummary && !showVocabPractice && card.type !== 'practice' && card.type !== 'quiz';
  const showBottomDock = showTeachingNext;

  const progressPct = Math.round(((cardIdx + 1) / stage.cards.length) * 100);
  const timerMins = String(Math.floor(timerSec / 60)).padStart(2, '0');
  const timerSecs = String(timerSec % 60).padStart(2, '0');
  const timerWarn = timerSec <= 60 || qElapsed >= 90;

  // JSON Export / Import
  const handleExportJSON = () => {
    SFX.pop();
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `danh-ielts-reading-backup-${state.lastDate}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Đã xuất file sao lưu .json thành công!');
  };

  const handleImportJSON = (file: File) => {
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result || '{}'));
        setState(mergeWithDefaultState(parsed));
        SFX.fanfare();
        showToast('Đã khôi phục tiến độ học từ file .json!');
      } catch {
        SFX.error();
        showToast('File .json không hợp lệ — vui lòng kiểm tra lại.');
      }
    };
    reader.readAsText(file);
  };

  return (
    <MotionConfig reducedMotion="user">
    <div className="h-dvh w-full overflow-hidden flex flex-col bg-[var(--canvas)] text-[var(--ink)]">
      <ConfettiOverlay />

      {/* ==================== TOP BAR (3 Clean Zones) ==================== */}
      <header className="shrink-0 z-30 bg-[var(--surface)]/90 backdrop-blur-md border-b border-[var(--line)]">
        <div className="max-w-6xl mx-auto px-2.5 sm:px-6 h-14 flex items-center justify-between gap-1.5 sm:gap-3">
          {/* Zone 1: Stage Selector Trigger */}
          <button
            type="button"
            onClick={() => {
              SFX.pop();
              setActiveSheet('stages');
            }}
            aria-label={`Mở lộ trình ${STAGES.length} chặng`}
            className="min-h-[40px] flex-1 sm:flex-initial min-w-0 sm:max-w-xs px-2.5 sm:px-3 py-1 rounded-full bg-[var(--surface-sub)] border border-[var(--line)] hover:border-[var(--accent)] flex items-center gap-1.5 sm:gap-2 transition-colors cursor-pointer"
          >
            <span className="text-sm sm:text-base shrink-0" aria-hidden="true">
              {stage.icon}
            </span>
            <div className="text-left min-w-0 flex-1">
              <div className="font-display text-xs sm:text-sm font-extrabold text-[var(--ink)] truncate leading-tight">
                {stage.title}
              </div>
              <div className="text-[10px] sm:text-[11px] font-mono-num text-[var(--ink-muted)] leading-tight truncate">
                <span className="hidden sm:inline">
                  Thẻ {cardIdx + 1}/{stage.cards.length}
                </span>
                <span className="sm:hidden">
                  {cardIdx + 1}/{stage.cards.length} · 🔥{state.streak} · ⚡{state.combo}
                </span>
              </div>
            </div>
            <ChevronDown className="w-3.5 h-3.5 text-[var(--ink-muted)] shrink-0" />
          </button>

          {/* Zone 2: Quiet Dual-Streak Display (Timer / Study-Day Streak / Consecutive Correct Streak) */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            {card.type === 'practice' && (
              <button
                type="button"
                onClick={() => {
                  SFX.tap();
                  setTimerOn((v) => !v);
                }}
                aria-label="Bật tắt đồng hồ bấm giờ"
                className={`min-h-[38px] px-2 sm:px-2.5 rounded-full border text-[11px] sm:text-xs font-mono-num font-bold inline-flex items-center gap-1 cursor-pointer whitespace-nowrap transition-colors ${
                  timerWarn
                    ? 'bg-red-500/12 border-red-500/40 text-red-600 dark:text-red-400'
                    : timerOn
                    ? 'bg-[var(--accent)]/12 border-[var(--accent)]/40 text-[var(--accent)]'
                    : 'bg-[var(--surface-sub)] border-[var(--line)] text-[var(--ink)]'
                }`}
              >
                <Clock className="w-3.5 h-3.5 shrink-0" />
                <span>
                  {timerMins}:{timerSecs}
                </span>
              </button>
            )}

            {/* Dual Streak Trigger: Consecutive study days + Consecutive correct answers */}
            <button
              type="button"
              onClick={() => {
                SFX.pop();
                setActiveSheet('stages');
              }}
              aria-label="Xem chuỗi ngày học liên tiếp và chuỗi câu đúng liên tiếp"
              title="Ngày học liên tiếp & câu đúng liên tiếp"
              className="hidden sm:inline-flex items-center gap-2 min-h-[38px] px-2.5 rounded-full bg-[var(--surface-sub)] border border-[var(--line)] hover:border-[var(--accent)] text-xs font-mono-num font-bold text-[var(--ink)] cursor-pointer whitespace-nowrap transition-colors"
            >
              <span className="inline-flex items-center gap-1">
                <Flame className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                <span>{state.streak} ngày</span>
              </span>
              <span className="w-px h-3.5 bg-[var(--line)]" aria-hidden="true" />
              <motion.span
                key={state.combo}
                initial={{ scale: 0.85 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 520, damping: 24 }}
                className={`inline-flex items-center gap-0.5 ${
                  state.combo > 0
                    ? 'text-emerald-600 dark:text-emerald-400'
                    : 'text-[var(--ink-muted)]'
                }`}
              >
                <Zap className="w-3.5 h-3.5 shrink-0 fill-current" />
                <span>{state.combo} câu</span>
              </motion.span>
            </button>

            {/* Zone 3: Functional Action Triggers (Dictionary + Google Account + Settings) */}
            <button
              type="button"
              onClick={() => {
                SFX.pop();
                setDictPrefill('');
                setActiveSheet('dict');
              }}
              aria-label="Mở Từ điển AI"
              title="Từ điển AI & Paraphrase"
              className="min-h-[40px] min-w-[40px] sm:px-3 rounded-full bg-[var(--surface-sub)] border border-[var(--line)] hover:border-[var(--accent)] inline-flex items-center justify-center gap-1.5 text-xs font-bold text-[var(--ink)] cursor-pointer whitespace-nowrap transition-colors"
            >
              <BookOpen className="w-4 h-4 text-[var(--accent)]" />
              <span className="hidden md:inline">Từ điển</span>
            </button>

            {cloudUser ? (
              <button
                type="button"
                onClick={() => {
                  SFX.pop();
                  setActiveSheet('settings');
                }}
                aria-label="Tài khoản Google và đồng bộ dữ liệu"
                title={cloudUser.displayName || cloudUser.email || 'Tài khoản Google'}
                className="relative min-h-[40px] min-w-[40px] sm:pr-2.5 sm:pl-1.5 rounded-full bg-[var(--surface-sub)] border border-[var(--line)] hover:border-[var(--accent)] inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
              >
                {cloudUser.photoURL && !avatarBroken ? (
                  <img
                    src={cloudUser.photoURL}
                    alt={cloudUser.displayName || 'Avatar'}
                    referrerPolicy="no-referrer"
                    onError={() => setAvatarBroken(true)}
                    className="w-7 h-7 rounded-full object-cover"
                  />
                ) : (
                  <span className="w-7 h-7 rounded-full bg-[var(--accent)] text-white text-xs font-extrabold inline-flex items-center justify-center">
                    {(cloudUser.displayName || cloudUser.email || 'U').slice(0, 1).toUpperCase()}
                  </span>
                )}
                <span className="hidden lg:inline text-xs font-bold text-[var(--ink)] max-w-[92px] truncate">
                  {cloudUser.displayName?.split(' ')[0] || 'Đã lưu'}
                </span>
                <span
                  aria-hidden="true"
                  className={`absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full border-2 border-[var(--surface)] ${
                    syncStatus === 'syncing'
                      ? 'bg-amber-400 animate-pulse'
                      : syncStatus === 'error'
                      ? 'bg-red-500'
                      : 'bg-emerald-500'
                  }`}
                />
              </button>
            ) : (
              <button
                type="button"
                disabled={authBusy}
                onClick={() => void handleGoogleSignIn()}
                aria-label="Đăng nhập bằng tài khoản Google"
                title="Đăng nhập Google để lưu tiến độ"
                className="min-h-[40px] min-w-[40px] sm:px-3 rounded-full bg-[var(--accent)]/10 border border-[var(--accent)]/30 hover:bg-[var(--accent)]/15 text-[var(--accent)] inline-flex items-center justify-center gap-1.5 text-xs font-bold cursor-pointer whitespace-nowrap disabled:opacity-60 transition-colors"
              >
                <LogIn className="w-4 h-4 shrink-0" />
                <span className="hidden sm:inline">{authBusy ? 'Đang mở...' : 'Đăng nhập'}</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => {
                SFX.pop();
                setActiveSheet('settings');
              }}
              aria-label="Mở Cài đặt và Sổ tay Keyword Table"
              title="Cài đặt & Sổ tay"
              className="min-h-[40px] min-w-[40px] rounded-full bg-[var(--surface-sub)] border border-[var(--line)] hover:border-[var(--accent)] inline-flex items-center justify-center text-[var(--ink)] cursor-pointer transition-colors"
            >
              <Settings className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Hairline Stage Progress Bar */}
        <div className="w-full h-[3px] bg-[var(--surface-sub)] overflow-hidden">
          <motion.div
            animate={{ width: `${progressPct}%` }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="h-full bg-[var(--accent)]"
          />
        </div>
      </header>

      {/* ==================== SINGLE-SCREEN CENTRAL STAGE ==================== */}
      <main
        className={`flex-1 min-h-0 w-full overflow-hidden flex flex-col px-3.5 sm:px-6 pt-3 ${
          showBottomDock ? 'pb-2' : 'pb-[max(20px,env(safe-area-inset-bottom))]'
        }`}
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={`${cardKey}-${showVocabPractice ? 'vocab' : showSummary ? 'sum' : 'main'}`}
            initial={{ opacity: 0, x: navDir * 22, scale: 0.992 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: -navDir * 22, scale: 0.992 }}
            transition={{ type: 'spring', stiffness: 360, damping: 32, mass: 0.85 }}
            className={`flex-1 min-h-0 w-full flex flex-col ${
              card.type === 'practice' && !showVocabPractice && !showSummary
                ? ''
                : 'overflow-y-auto thin-scroll justify-start sm:justify-center py-2'
            }`}
          >
            {showVocabPractice ? (
              <Suspense fallback={<ViewLoadingFallback />}>
                <VocabPracticeView
                  stage={stage}
                  cardTitle={card.type === 'practice' ? card.title : stage.title}
                  allVocab={state.savedVocab}
                  fromNext={vocabFromNext}
                  onClose={() => {
                    setShowVocabPractice(false);
                    setVocabFromNext(false);
                  }}
                  onContinueNext={() => advanceStageOrCard()}
                  onToggleMastered={(word) => {
                    const low = word.toLowerCase();
                    setState((prev) => ({
                      ...prev,
                      savedVocab: prev.savedVocab.map((v) =>
                        v.word.toLowerCase() === low ? { ...v, mastered: !v.mastered } : v
                      ),
                    }));
                  }}
                  onDeleteVocab={removeVocabWord}
                  onCorrectCelebrate={(label, rect) => {
                    triggerFloatBadge(
                      label,
                      rect ? rect.left + rect.width / 2 : undefined,
                      rect?.top,
                      '#059669'
                    );
                  }}
                />
              </Suspense>
            ) : card.type === 'practice' ? (
              <Suspense fallback={<ViewLoadingFallback />}>
                <PracticeStageView
                  stage={stage}
                  card={card}
                  qIdx={state.practiceQIdx[stage.id] || 0}
                  answers={state.answers}
                  hintLevel={activeHintCount}
                  hintOpen={hintOpen}
                  passageFontSize={state.passageFontSize}
                  userHighlights={state.passageHighlights[stage.id] || []}
                  stageVocabCount={stageVocabCount}
                  totalVocabCount={state.savedVocab.length}
                  showSummary={showSummary}
                  showTips={state.showTips}
                  autoAdvancing={autoAdvancing}
                  autoAdvanceMs={PRACTICE_AUTO_ADVANCE_MS}
                  onToggleHintOpen={handleToggleHintOpen}
                  onCloseHint={() => setHintOpen(false)}
                  onRequestNextHint={handleRequestNextHint}
                  onToggleTips={handleToggleTips}
                  onCancelAutoAdvance={cancelAutoAdvance}
                  onChangeFontSize={(delta) =>
                    setState((prev) => ({
                      ...prev,
                      passageFontSize: Math.min(20, Math.max(13, prev.passageFontSize + delta)),
                    }))
                  }
                  onAddUserHighlight={(phrase) =>
                    setState((prev) => {
                      const cur = prev.passageHighlights[stage.id] || [];
                      if (cur.includes(phrase)) return prev;
                      return {
                        ...prev,
                        passageHighlights: {
                          ...prev.passageHighlights,
                          [stage.id]: [...cur, phrase],
                        },
                      };
                    })
                  }
                  onClearUserHighlights={() =>
                    setState((prev) => ({
                      ...prev,
                      passageHighlights: { ...prev.passageHighlights, [stage.id]: [] },
                    }))
                  }
                  onMoveQ={(delta) => {
                    cancelAutoAdvance();
                    setQElapsed(0);
                    setState((prev) => {
                      const cur = prev.practiceQIdx[stage.id] || 0;
                      const next = Math.min(card.questions.length - 1, Math.max(0, cur + delta));
                      return {
                        ...prev,
                        practiceQIdx: { ...prev.practiceQIdx, [stage.id]: next },
                      };
                    });
                  }}
                  onJumpQ={(idx) => {
                    cancelAutoAdvance();
                    setQElapsed(0);
                    setState((prev) => ({
                      ...prev,
                      practiceQIdx: { ...prev.practiceQIdx, [stage.id]: idx },
                    }));
                  }}
                  onSubmitAnswer={handlePracticeAnswer}
                  onToggleSummary={(show) => {
                    cancelAutoAdvance();
                    setShowSummary(show);
                  }}
                  onOpenVocabPractice={() => {
                    cancelAutoAdvance();
                    setShowSummary(false);
                    setShowVocabPractice(true);
                    setVocabFromNext(false);
                  }}
                  onTextSelectionInPassage={handlePassageSelection}
                />
              </Suspense>
            ) : (
              <div className="w-full max-w-2xl mx-auto p-5 sm:p-7 rounded-3xl bg-[var(--surface)] border border-[var(--line)] shadow-sm">
                {card.type === 'info' && (
                  <InfoCardView
                    card={card}
                    visibleChunks={visibleChunks}
                    showTips={state.showTips}
                    onRevealAll={() => {
                      SFX.pop();
                      setChunkCounts((prev) => ({ ...prev, [cardKey]: card.chunks.length }));
                    }}
                  />
                )}
                {card.type === 'quiz' && (
                  <QuizCardView
                    card={card}
                    quizRecord={state.quizDone[cardKey]}
                    hintLevel={hintLevels[cardKey] || 0}
                    hintOpen={hintOpen}
                    autoAdvancing={autoAdvancing}
                    autoAdvanceMs={QUIZ_AUTO_ADVANCE_MS}
                    onCancelAutoAdvance={cancelAutoAdvance}
                    onToggleHintOpen={handleToggleHintOpen}
                    onCloseHint={() => setHintOpen(false)}
                    onRequestNextHint={handleRequestNextHint}
                    onAnswer={handleQuickQuizAnswer}
                  />
                )}
                {card.type === 'slider' && <IdpSliderCardView card={card} />}
                {card.type === 'skimdemo' && <SkimDemoCardView card={card} />}
                {card.type === 'prefixes' && <PrefixesCardView card={card} />}
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* ==================== BOTTOM ACTION DOCK (Teaching Cards Only) ==================== */}
      {showBottomDock && (
        <footer className="shrink-0 z-30 px-3 sm:px-6 pt-2 pb-[max(24px,env(safe-area-inset-bottom))]">
          <div className="flex items-center justify-center">
            <motion.button
              type="button"
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.96 }}
              transition={{ type: 'spring', stiffness: 450, damping: 28 }}
              onClick={handleNextTeachingCard}
              className="inline-flex items-center gap-1.5 min-h-[46px] px-7 rounded-full bg-[var(--accent)] text-white text-sm font-extrabold shadow-lg shadow-[#007AFF]/25 cursor-pointer whitespace-nowrap"
            >
              <span>
                {hasMoreChunks
                  ? `Đọc tiếp (${visibleChunks}/${card.chunks.length})`
                  : isFinalCourseCard
                  ? `Xem lộ trình ${STAGES.length} chặng`
                  : 'Tiếp theo'}
              </span>
              <ChevronRight className="w-4 h-4 shrink-0" />
            </motion.button>
          </div>
        </footer>
      )}

      {/* ==================== TOAST FEEDBACK ==================== */}
      <AnimatePresence>
        {toastMsg && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            role="status"
            className="fixed bottom-24 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 rounded-full bg-[var(--ink)] text-[var(--canvas)] text-xs sm:text-sm font-bold shadow-xl max-w-[90vw] text-center"
          >
            {toastMsg}
          </motion.div>
        )}
      </AnimatePresence>

      {/* ==================== SHEETS, MODALS & SELECTION TRANSLATOR ==================== */}
      <Suspense fallback={null}>
        <StagesSheet
          open={activeSheet === 'stages'}
          onClose={() => setActiveSheet(null)}
          state={state}
          stats={stats}
          onSelectStage={(stageId) => {
            cancelAutoAdvance();
            setNavDir(1);
            setShowSummary(false);
            setShowVocabPractice(false);
            setVocabFromNext(false);
            setState((prev) => ({ ...prev, stageId, cardIdx: 0 }));
          }}
          onJumpWrongQuestion={(stageId, targetCardIdx, qIdx) => {
            cancelAutoAdvance();
            setNavDir(1);
            setShowSummary(false);
            setShowVocabPractice(false);
            setState((prev) => ({
              ...prev,
              stageId,
              cardIdx: targetCardIdx,
              practiceQIdx: { ...prev.practiceQIdx, [stageId]: qIdx },
            }));
          }}
        />

        <DictModal
          open={activeSheet === 'dict'}
          onClose={() => setActiveSheet(null)}
          initialQuery={dictPrefill}
          stage={stage}
          cardIdx={cardIdx}
          savedVocab={state.savedVocab}
          onSaveVocab={saveVocabWord}
          onSaveKeyword={(item: KeywordItem) => {
            setState((prev) => ({ ...prev, keywords: [item, ...prev.keywords] }));
          }}
        />

        <SettingsSheet
          open={activeSheet === 'settings'}
          onClose={() => setActiveSheet(null)}
          state={state}
          user={cloudUser}
          authBusy={authBusy}
          syncStatus={syncStatus}
          onGoogleSignIn={() => void handleGoogleSignIn()}
          onGoogleSignOut={() => void handleGoogleSignOut()}
          onSyncNow={() => void handleSyncNow()}
          onToggleSound={() => {
            setState((prev) => {
              const next = !prev.sound;
              setSoundEnabled(next);
              if (next) SFX.pop();
              return { ...prev, sound: next };
            });
          }}
          onToggleTips={handleToggleTips}
          onSetTheme={(theme: ThemeMode) => setState((prev) => ({ ...prev, theme }))}
          onSetBandGoal={(bandGoal: BandGoal) => setState((prev) => ({ ...prev, bandGoal }))}
          onAddKeyword={(item: KeywordItem) =>
            setState((prev) => ({ ...prev, keywords: [item, ...prev.keywords] }))
          }
          onDeleteKeyword={(idx: number) =>
            setState((prev) => ({
              ...prev,
              keywords: prev.keywords.filter((_, i) => i !== idx),
            }))
          }
          onExportJSON={handleExportJSON}
          onImportJSON={handleImportJSON}
          onResetAll={() => {
            cancelAutoAdvance();
            SFX.pop();
            setChunkCounts({});
            setHintLevels({});
            setShowSummary(false);
            setShowVocabPractice(false);
            setState(createDefaultState());
            showToast('Đã đặt lại toàn bộ tiến độ học!');
          }}
        />

        <SelectionPopover
          pop={selPop}
          onClose={() => {
            window.getSelection()?.removeAllRanges();
            setSelPop(null);
          }}
          onDiscard={(word) => {
            SFX.pop();
            removeVocabWord(word);
            window.getSelection()?.removeAllRanges();
            setSelPop(null);
          }}
          onOpenFullDict={(word) => {
            window.getSelection()?.removeAllRanges();
            setDictPrefill(word);
            setActiveSheet('dict');
          }}
        />
      </Suspense>
    </div>
    </MotionConfig>
  );
}
