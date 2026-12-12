import { useEffect, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowLeft,
  Check,
  ChevronLeft,
  ChevronRight,
  Layers,
  PenTool,
  RotateCw,
  Trash2,
  Volume2,
  Zap,
} from 'lucide-react';
import { AI_DICT } from '../data/dictionary';
import { SFX, speakEnglish } from '../utils/sfx';
import type { SavedVocabItem, Stage } from '../types/ielts';

interface VocabPracticeViewProps {
  stage: Stage;
  cardTitle: string;
  allVocab: SavedVocabItem[];
  fromNext: boolean;
  onClose: () => void;
  onContinueNext: () => void;
  onToggleMastered: (word: string) => void;
  onDeleteVocab: (word: string) => void;
  onCorrectCelebrate: (label: string, rect?: DOMRect) => void;
}

type VocabMode = 'flash' | 'quiz' | 'gap';
type VocabScope = 'stage' | 'all';

export function VocabPracticeView({
  stage,
  cardTitle,
  allVocab,
  fromNext,
  onClose,
  onContinueNext,
  onToggleMastered,
  onDeleteVocab,
  onCorrectCelebrate,
}: VocabPracticeViewProps) {
  const stagePool = useMemo(
    () => allVocab.filter((v) => v.stageId === stage.id),
    [allVocab, stage.id]
  );

  const [scope, setScope] = useState<VocabScope>(stagePool.length > 0 ? 'stage' : 'all');
  const [mode, setMode] = useState<VocabMode>('flash');
  const [idx, setIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [quizPicked, setQuizPicked] = useState<number | null>(null);
  const [gapVal, setGapVal] = useState('');
  const [gapResult, setGapResult] = useState<'ok' | 'err' | null>(null);
  const autoNextRef = useRef<number | null>(null);

  const pool = scope === 'stage' ? stagePool : allVocab;
  const safeIdx = pool.length ? Math.min(idx, pool.length - 1) : 0;
  const current = pool[safeIdx];

  useEffect(() => {
    if (autoNextRef.current) {
      window.clearTimeout(autoNextRef.current);
      autoNextRef.current = null;
    }
    setFlipped(false);
    setQuizPicked(null);
    setGapVal('');
    setGapResult(null);
    return () => {
      if (autoNextRef.current) {
        window.clearTimeout(autoNextRef.current);
        autoNextRef.current = null;
      }
    };
  }, [safeIdx, mode, scope]);

  // Deterministic shuffled choices for Quiz mode
  const quizChoices = useMemo(() => {
    if (!current) return [];
    const correctMeaning = current.vi || 'Từ vựng trọng tâm IELTS';
    const distractorPool: string[] = [];
    for (const v of allVocab) {
      if (v.word.toLowerCase() !== current.word.toLowerCase() && v.vi && v.vi !== correctMeaning) {
        distractorPool.push(v.vi);
      }
    }
    const dictVals = Object.values(AI_DICT);
    let seed = current.word.split('').reduce((s, ch) => s + ch.charCodeAt(0), 0);
    while (distractorPool.length < 3 && dictVals.length > 0) {
      seed = (seed * 31 + 17) % dictVals.length;
      const cand = dictVals[seed]?.vi;
      if (cand && cand !== correctMeaning && !distractorPool.includes(cand)) {
        distractorPool.push(cand);
      }
    }
    const opts = [
      { label: correctMeaning, ok: true },
      ...distractorPool.slice(0, 3).map((d) => ({ label: d, ok: false })),
    ];
    // Deterministic Fisher-Yates using word seed
    let s = current.word.length * 13 + safeIdx * 7;
    for (let i = opts.length - 1; i > 0; i--) {
      s = (s * 1103515245 + 12345) & 0x7fffffff;
      const j = s % (i + 1);
      [opts[i], opts[j]] = [opts[j], opts[i]];
    }
    return opts;
  }, [current, allVocab, safeIdx]);

  const moveCard = (delta: number) => {
    if (!pool.length) return;
    SFX.tap();
    setIdx((prev) => (prev + delta + pool.length) % pool.length);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="w-full max-w-2xl mx-auto p-5 sm:p-7 rounded-3xl bg-[var(--surface)] border border-[var(--line)] shadow-sm space-y-5"
    >
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3.5 border-b border-[var(--line)]">
        <div>
          <div className="text-xs font-bold text-[var(--accent)]">
            {fromNext ? 'Chặng luyện từ sau bài Reading' : 'Ôn tập từ vựng đã dịch'}
          </div>
          <h2 className="font-display text-lg sm:text-xl font-black text-[var(--ink)]">
            {cardTitle} · {pool.length} từ
          </h2>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              SFX.pop();
              onClose();
            }}
            className="inline-flex items-center gap-1 min-h-[40px] px-3.5 rounded-full bg-[var(--surface-sub)] border border-[var(--line)] text-xs font-bold text-[var(--ink)] cursor-pointer whitespace-nowrap"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Quay lại
          </button>
          {fromNext && (
            <button
              type="button"
              onClick={onContinueNext}
              className="min-h-[40px] px-4 rounded-full bg-[var(--accent)] text-white text-xs font-extrabold cursor-pointer whitespace-nowrap"
            >
              Chặng tiếp →
            </button>
          )}
        </div>
      </div>

      {/* Scope & Mode Selectors */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex p-1 rounded-xl bg-[var(--surface-sub)] border border-[var(--line)]">
          <button
            type="button"
            onClick={() => {
              SFX.tap();
              setScope('stage');
              setIdx(0);
            }}
            className={`min-h-[34px] px-3 rounded-lg text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
              scope === 'stage'
                ? 'bg-[var(--surface)] text-[var(--ink)] shadow-sm'
                : 'text-[var(--ink-muted)]'
            }`}
          >
            Bài này ({stagePool.length})
          </button>
          <button
            type="button"
            onClick={() => {
              SFX.tap();
              setScope('all');
              setIdx(0);
            }}
            className={`min-h-[34px] px-3 rounded-lg text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
              scope === 'all'
                ? 'bg-[var(--surface)] text-[var(--ink)] shadow-sm'
                : 'text-[var(--ink-muted)]'
            }`}
          >
            Tất cả ({allVocab.length})
          </button>
        </div>

        {pool.length > 0 && (
          <div className="inline-flex p-1 rounded-xl bg-[var(--surface-sub)] border border-[var(--line)]">
            <button
              type="button"
              onClick={() => {
                SFX.tap();
                setMode('flash');
              }}
              className={`inline-flex items-center gap-1 min-h-[34px] px-3 rounded-lg text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
                mode === 'flash'
                  ? 'bg-[var(--accent)] text-white'
                  : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              Flashcard
            </button>
            <button
              type="button"
              onClick={() => {
                SFX.tap();
                setMode('quiz');
              }}
              className={`inline-flex items-center gap-1 min-h-[34px] px-3 rounded-lg text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
                mode === 'quiz'
                  ? 'bg-[var(--accent)] text-white'
                  : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
              }`}
            >
              <Zap className="w-3.5 h-3.5" />
              Trắc nghiệm
            </button>
            <button
              type="button"
              onClick={() => {
                SFX.tap();
                setMode('gap');
              }}
              className={`inline-flex items-center gap-1 min-h-[34px] px-3 rounded-lg text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
                mode === 'gap'
                  ? 'bg-[var(--accent)] text-white'
                  : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
              }`}
            >
              <PenTool className="w-3.5 h-3.5" />
              Điền từ
            </button>
          </div>
        )}
      </div>

      {/* Empty State */}
      {!current ? (
        <div className="py-10 text-center space-y-2">
          <p className="font-bold text-base text-[var(--ink)]">Chưa có từ vựng nào được lưu</p>
          <p className="text-sm text-[var(--ink-muted)] max-w-md mx-auto">
            Khi đọc bài IELTS, bạn chỉ cần bôi đen từ tiếng Anh bất kỳ hoặc tra trong Từ điển AI để
            lưu từ vào đây và luyện tập ngay.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {/* Card Progress Counter + Navigation */}
          <div className="flex items-center justify-between text-xs">
            <span className="font-mono-num font-bold text-[var(--ink-muted)]">
              Thẻ {safeIdx + 1} / {pool.length}
              {current.mastered ? ' · Đã thuộc' : ''}
            </span>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => moveCard(-1)}
                aria-label="Từ trước"
                className="min-h-[36px] min-w-[36px] inline-flex items-center justify-center rounded-xl bg-[var(--surface-sub)] border border-[var(--line)] cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => moveCard(1)}
                aria-label="Từ tiếp theo"
                className="min-h-[36px] min-w-[36px] inline-flex items-center justify-center rounded-xl bg-[var(--surface-sub)] border border-[var(--line)] cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* MODE 1: 3D FLIP FLASHCARD */}
          {mode === 'flash' && (
            <div className="space-y-4">
              <div
                role="button"
                tabIndex={0}
                onClick={() => {
                  SFX.flip();
                  setFlipped((f) => !f);
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    SFX.flip();
                    setFlipped((f) => !f);
                  }
                }}
                aria-label={`Lật thẻ từ ${current.word}`}
                className="flip-perspective w-full h-[220px] sm:h-[235px] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] rounded-3xl"
              >
                <motion.div
                  animate={{ rotateY: flipped ? 180 : 0 }}
                  transition={{ duration: 0.48, ease: [0.16, 1, 0.3, 1] }}
                  className="flip-preserve relative w-full h-full"
                >
                  {/* Front */}
                  <div className="flip-face absolute inset-0 rounded-3xl bg-[var(--surface-sub)] border border-[var(--line)] p-6 flex flex-col items-center justify-center text-center gap-2">
                    <span className="text-xs font-semibold text-[var(--ink-muted)]">
                      {current.pos || 'IELTS Vocabulary'}
                    </span>
                    <div className="font-display text-3xl sm:text-4xl font-black text-[var(--accent)] tracking-tight">
                      {current.word}
                    </div>
                    {current.ipa && (
                      <div className="font-mono-num text-sm text-[var(--ink-muted)]">
                        {current.ipa}
                      </div>
                    )}
                    <div className="inline-flex items-center gap-1 text-xs text-[var(--ink-muted)] mt-2">
                      <RotateCw className="w-3.5 h-3.5" />
                      Chạm thẻ để xem nghĩa & paraphrase
                    </div>
                  </div>

                  {/* Back */}
                  <div className="flip-back-face absolute inset-0 rounded-3xl bg-[var(--accent)]/10 border border-[var(--accent)]/45 p-6 flex flex-col items-center justify-center text-center gap-2.5">
                    <div className="font-display text-xl sm:text-2xl font-extrabold text-[var(--ink)]">
                      {current.vi}
                    </div>
                    {current.para.length > 0 && (
                      <div className="text-xs text-[var(--ink-muted)]">
                        Paraphrase IELTS:{' '}
                        <strong className="text-[var(--ink)]">{current.para.join(' · ')}</strong>
                      </div>
                    )}
                    {current.note && (
                      <p className="text-xs text-[var(--ink-muted)] max-w-md leading-relaxed">
                        {current.note}
                      </p>
                    )}
                  </div>
                </motion.div>
              </div>

              {/* Action Controls */}
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      SFX.tap();
                      speakEnglish(current.word, 0.8);
                    }}
                    className="inline-flex items-center gap-1.5 min-h-[42px] px-3.5 rounded-full bg-[var(--surface-sub)] border border-[var(--line)] hover:border-[var(--accent)] text-xs font-bold text-[var(--ink)] cursor-pointer whitespace-nowrap"
                  >
                    <Volume2 className="w-4 h-4 text-[var(--accent)]" />
                    Nghe 0.8x
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      SFX.tap();
                      speakEnglish(current.word, 1.0);
                    }}
                    className="inline-flex items-center gap-1 min-h-[42px] px-3 rounded-full bg-[var(--surface-sub)] border border-[var(--line)] text-xs font-semibold text-[var(--ink-muted)] hover:text-[var(--ink)] cursor-pointer whitespace-nowrap"
                  >
                    1.0x
                  </button>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={(e) => {
                      if (!current.mastered) {
                        SFX.success(2);
                        onCorrectCelebrate('✓ Đã thuộc!', e.currentTarget.getBoundingClientRect());
                      } else {
                        SFX.pop();
                      }
                      onToggleMastered(current.word);
                    }}
                    className={`inline-flex items-center gap-1.5 min-h-[42px] px-4 rounded-full text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
                      current.mastered
                        ? 'bg-emerald-500 text-white'
                        : 'bg-emerald-500/12 border border-emerald-500/40 text-emerald-700 dark:text-emerald-300'
                    }`}
                  >
                    <Check className="w-4 h-4" />
                    {current.mastered ? 'Đã thuộc' : 'Đánh dấu thuộc'}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      SFX.pop();
                      onDeleteVocab(current.word);
                    }}
                    aria-label={`Xóa từ ${current.word}`}
                    className="min-h-[42px] min-w-[42px] inline-flex items-center justify-center rounded-full bg-red-500/10 text-red-600 dark:text-red-400 cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* MODE 2: MULTIPLE CHOICE QUIZ */}
          {mode === 'quiz' && (
            <div className="space-y-4">
              <div className="p-5 rounded-2xl bg-[var(--surface-sub)] border border-[var(--line)] text-center space-y-1.5">
                <div className="text-xs text-[var(--ink-muted)] font-medium">
                  Chọn nghĩa tiếng Việt đúng cho từ:
                </div>
                <div className="font-display text-2xl sm:text-3xl font-black text-[var(--accent)]">
                  {current.word}
                </div>
                <button
                  type="button"
                  onClick={() => speakEnglish(current.word, 0.8)}
                  className="inline-flex items-center gap-1 text-xs font-bold text-[var(--ink-muted)] hover:text-[var(--accent)] cursor-pointer pt-1"
                >
                  <Volume2 className="w-3.5 h-3.5" />
                  {current.ipa || 'Nghe phát âm'}
                </button>
              </div>

              <div className="space-y-2">
                {quizChoices.map((ch, cIdx) => {
                  const picked = quizPicked !== null;
                  let cls =
                    'bg-[var(--surface)] border-[var(--line)] hover:border-[var(--accent)] text-[var(--ink)]';
                  if (picked) {
                    if (ch.ok) {
                      cls = 'bg-emerald-500/15 border-emerald-500/60 font-bold text-[var(--ink)]';
                    } else if (quizPicked === cIdx) {
                      cls = 'bg-red-500/15 border-red-500/60 text-[var(--ink)]';
                    }
                  }
                  return (
                    <motion.button
                      key={cIdx}
                      type="button"
                      whileTap={{ scale: 0.985 }}
                      onClick={(e) => {
                        if (picked) return;
                        setQuizPicked(cIdx);
                        if (ch.ok) {
                          SFX.success(2);
                          onCorrectCelebrate('✓ Chính xác!', e.currentTarget.getBoundingClientRect());
                          if (pool.length > 1) {
                            autoNextRef.current = window.setTimeout(() => {
                              setIdx((prev) => (prev + 1) % pool.length);
                            }, 1100);
                          }
                        } else {
                          SFX.error();
                        }
                      }}
                      className={`w-full text-left min-h-[48px] px-4 py-3 rounded-2xl border text-sm transition-colors cursor-pointer ${cls}`}
                    >
                      {ch.label}
                    </motion.button>
                  );
                })}
              </div>

              <AnimatePresence>
                {quizPicked !== null && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex justify-end"
                  >
                    <button
                      type="button"
                      onClick={() => moveCard(1)}
                      className="min-h-[42px] px-5 rounded-full bg-[var(--accent)] text-white text-xs font-extrabold cursor-pointer"
                    >
                      Từ tiếp theo →
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )}

          {/* MODE 3: GAP-FILL SPELLING */}
          {mode === 'gap' && (
            <div className="space-y-4">
              <div className="p-5 rounded-2xl bg-[var(--surface-sub)] border border-[var(--line)] space-y-2.5 text-center">
                <div className="text-xs text-[var(--ink-muted)]">
                  Gõ lại chính xác từ tiếng Anh mang nghĩa:
                </div>
                <div className="font-display text-lg sm:text-xl font-extrabold text-[var(--ink)]">
                  “{current.vi}”
                </div>
                <div className="text-base pt-1">
                  <span
                    className={`gap-line ${
                      gapResult === 'ok' ? 'gap-ok' : gapResult === 'err' ? 'gap-err' : ''
                    }`}
                  >
                    {gapVal || '\u00A0'}
                  </span>
                </div>
                <div className="flex items-center justify-center gap-3 text-xs text-[var(--ink-muted)] pt-1">
                  <span>
                    Gợi ý chữ đầu:{' '}
                    <strong className="font-mono-num text-[var(--ink)]">
                      {current.word[0]}… ({current.word.length} ký tự)
                    </strong>
                  </span>
                  <button
                    type="button"
                    onClick={() => speakEnglish(current.word, 0.8)}
                    className="inline-flex items-center gap-1 text-[var(--accent)] font-bold cursor-pointer"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                    Nghe gợi ý
                  </button>
                </div>
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  const isOk = gapVal.trim().toLowerCase() === current.word.trim().toLowerCase();
                  setGapResult(isOk ? 'ok' : 'err');
                  if (isOk) {
                    SFX.success(3);
                    onCorrectCelebrate('✓ Chuẩn xác!');
                    if (pool.length > 1) {
                      autoNextRef.current = window.setTimeout(() => {
                        setIdx((prev) => (prev + 1) % pool.length);
                      }, 1100);
                    }
                  } else {
                    SFX.error();
                  }
                }}
                className="flex gap-2"
              >
                <input
                  aria-label="Gõ từ vựng tiếng Anh"
                  type="text"
                  value={gapVal}
                  onChange={(e) => {
                    setGapVal(e.target.value);
                    if (gapResult) setGapResult(null);
                  }}
                  placeholder="Gõ từ tiếng Anh..."
                  className="flex-1 min-w-0 min-h-[46px] px-4 rounded-2xl bg-[var(--surface-sub)] border border-[var(--line)] focus:border-[var(--accent)] focus:outline-none text-sm sm:text-base text-[var(--ink)]"
                />
                <button
                  type="submit"
                  className="min-h-[46px] px-5 rounded-2xl bg-[var(--accent)] text-white text-sm font-extrabold cursor-pointer shrink-0"
                >
                  Kiểm tra
                </button>
              </form>

              {gapResult && (
                <div
                  className={`p-3.5 rounded-2xl border text-xs sm:text-sm flex items-center justify-between gap-2 ${
                    gapResult === 'ok'
                      ? 'bg-emerald-500/10 border-emerald-500/35 text-emerald-700 dark:text-emerald-300'
                      : 'bg-red-500/10 border-red-500/35 text-red-700 dark:text-red-300'
                  }`}
                >
                  <span className="font-bold">
                    {gapResult === 'ok'
                      ? 'Chính xác tuyệt đối!'
                      : `Đáp án đúng là: ${current.word}`}
                  </span>
                  <button
                    type="button"
                    onClick={() => moveCard(1)}
                    className="min-h-[36px] px-3.5 rounded-full bg-[var(--surface)] border border-[var(--line)] text-xs font-bold text-[var(--ink)] cursor-pointer shrink-0"
                  >
                    Từ tiếp →
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </motion.div>
  );
}
