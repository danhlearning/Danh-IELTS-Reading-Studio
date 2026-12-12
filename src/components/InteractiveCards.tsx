import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Eye, EyeOff, Lightbulb, RotateCw, CheckCircle2, X, XCircle, Sparkles } from 'lucide-react';
import { PREFIXES } from '../data/curriculum';
import { bandFromCount } from '../utils/ieltsEngine';
import { SFX } from '../utils/sfx';
import type {
  InfoCard,
  PrefixesCard,
  QuizCard,
  QuizRecord,
  SkimDemoCard,
  SliderCard,
} from '../types/ielts';

function formatInlineGapHint(html: string): string {
  return html.replace(/\[\[GAP\]\]/g, '<span class="gap-line-sm" aria-label="chỗ trống"></span>');
}

/* ==================== 1. INFO CARD (Progressive Reveal) ==================== */
interface InfoCardViewProps {
  card: InfoCard;
  visibleChunks: number;
  showTips: boolean;
  onRevealAll: () => void;
}

export function InfoCardView({ card, visibleChunks, showTips, onRevealAll }: InfoCardViewProps) {
  const shown = card.chunks.slice(0, visibleChunks);
  const remaining = card.chunks.length - visibleChunks;

  return (
    <div className="w-full max-w-2xl mx-auto flex flex-col gap-4">
      <div className="flex items-center justify-between gap-3">
        <span className="text-xs font-semibold text-[var(--ink-muted)] tracking-tight">
          {card.badge}
        </span>
        <span className="text-xs font-mono-num font-semibold text-[var(--ink-muted)]">
          Ý {visibleChunks}/{card.chunks.length}
        </span>
      </div>

      <h1 className="font-display text-xl sm:text-2xl font-bold text-[var(--ink)] leading-snug text-balance">
        {card.title}
      </h1>

      <div className="space-y-3">
        <AnimatePresence initial={false}>
          {shown.map((chunkHtml, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 12, scale: 0.985 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ type: 'spring', stiffness: 400, damping: 32 }}
              className="p-4 sm:p-5 rounded-2xl bg-[var(--surface-sub)] border border-[var(--line)] text-[15px] sm:text-base leading-relaxed text-[var(--ink)]"
              dangerouslySetInnerHTML={{ __html: chunkHtml }}
            />
          ))}
        </AnimatePresence>
      </div>

      {remaining > 0 && (
        <div className="flex items-center justify-between gap-2 pt-1 text-xs text-[var(--ink-muted)]">
          {showTips ? (
            <span>Bấm “Đọc tiếp” bên dưới để mở thêm {remaining} ý còn lại</span>
          ) : (
            <span />
          )}
          <button
            type="button"
            onClick={onRevealAll}
            className="text-[var(--accent)] font-bold hover:underline cursor-pointer whitespace-nowrap shrink-0 py-1 px-2 min-h-[36px]"
          >
            Mở hết ({remaining})
          </button>
        </div>
      )}
    </div>
  );
}

/* ==================== 2. QUICK QUIZ CARD ==================== */
interface QuizCardViewProps {
  card: QuizCard;
  quizRecord?: QuizRecord;
  hintLevel: number;
  hintOpen: boolean;
  autoAdvancing?: boolean;
  autoAdvanceMs?: number;
  onCancelAutoAdvance?: () => void;
  onToggleHintOpen: () => void;
  onCloseHint: () => void;
  onRequestNextHint: () => void;
  onAnswer: (optIdx: number, rect?: DOMRect) => void;
}

export function QuizCardView({
  card,
  quizRecord,
  hintLevel,
  hintOpen,
  autoAdvancing,
  autoAdvanceMs = 1450,
  onCancelAutoAdvance,
  onToggleHintOpen,
  onCloseHint,
  onRequestNextHint,
  onAnswer,
}: QuizCardViewProps) {
  const [shakeIdx, setShakeIdx] = useState<number | null>(null);
  const hints = [card.hint1, card.hint2, card.hint3].slice(0, hintLevel);

  const handlePick = (idx: number, e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    if (idx !== card.answer) {
      setShakeIdx(idx);
      window.setTimeout(() => setShakeIdx(null), 380);
    }
    onAnswer(idx, rect);
  };

  return (
    <div className="relative w-full max-w-2xl mx-auto flex flex-col gap-4">
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-semibold text-[var(--ink-muted)] truncate">
          {card.badge}
        </span>
        <div className="flex items-center gap-2 shrink-0">
          {quizRecord?.ok && (
            <span className="inline-flex items-center gap-1 text-xs font-bold text-[var(--emerald)]">
              <CheckCircle2 className="w-3.5 h-3.5" />
              Đã xong
            </span>
          )}
          <motion.button
            type="button"
            whileTap={{ scale: 0.94 }}
            onClick={onToggleHintOpen}
            aria-label="Mở gợi ý câu hỏi"
            aria-expanded={hintOpen}
            title="Gợi ý (phím H)"
            className={`min-h-[34px] px-2.5 inline-flex items-center justify-center gap-1 rounded-xl border text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
              hintOpen || hintLevel > 0
                ? 'bg-amber-500/15 border-amber-500/45 text-amber-700 dark:text-amber-300'
                : 'bg-[var(--surface-sub)] border-[var(--line)] text-[var(--ink-muted)] hover:text-amber-600 dark:hover:text-amber-300 hover:border-amber-500/40'
            }`}
          >
            <Lightbulb className="w-3.5 h-3.5 text-amber-500 shrink-0" />
            <span>Gợi ý{hintLevel > 0 ? ` ${hintLevel}/3` : ''}</span>
          </motion.button>
        </div>
      </div>

      {/* Floating Hint Popover Overlay */}
      <AnimatePresence>
        {hintOpen && hints.length > 0 && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={onCloseHint}
              className="fixed inset-0 z-20"
              aria-hidden="true"
            />
            <motion.div
              role="region"
              aria-label="Bảng gợi ý nổi"
              initial={{ opacity: 0, y: -8, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -6, scale: 0.96 }}
              transition={{ type: 'spring', stiffness: 460, damping: 32 }}
              className="absolute top-10 left-0 right-0 sm:left-auto sm:right-0 sm:w-[360px] z-30 flex flex-col rounded-2xl bg-[var(--surface)]/95 backdrop-blur-xl border border-amber-500/40 shadow-2xl shadow-amber-950/15 dark:shadow-black/60 overflow-hidden"
            >
              <div className="px-3.5 py-2.5 bg-amber-500/12 border-b border-amber-500/20 flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-800 dark:text-amber-300">
                  <Lightbulb className="w-3.5 h-3.5 text-amber-500" />
                  Gợi ý ({hints.length}/3)
                </span>
                <button
                  type="button"
                  onClick={() => {
                    SFX.tap();
                    onCloseHint();
                  }}
                  aria-label="Đóng bảng gợi ý"
                  className="min-h-[28px] min-w-[28px] rounded-lg hover:bg-amber-500/15 inline-flex items-center justify-center text-amber-800 dark:text-amber-300 cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
              <div className="p-3.5 space-y-2 text-xs sm:text-[13px] text-[var(--ink)] max-h-[240px] overflow-y-auto thin-scroll">
                {hints.map((h, i) => (
                  <div
                    key={i}
                    className="p-2.5 rounded-xl bg-amber-500/[0.08] border border-amber-500/20 leading-relaxed"
                  >
                    <strong className="font-bold text-amber-700 dark:text-amber-300">
                      Tầng {i + 1}:{' '}
                    </strong>
                    <span dangerouslySetInnerHTML={{ __html: formatInlineGapHint(h) }} />
                  </div>
                ))}
              </div>
              <div className="px-3.5 py-2.5 border-t border-[var(--line)] bg-[var(--surface-sub)]/60">
                {hints.length < 3 ? (
                  <button
                    type="button"
                    onClick={onRequestNextHint}
                    className="w-full min-h-[36px] px-3 rounded-xl bg-amber-500 text-white text-xs font-bold hover:bg-amber-600 transition-colors cursor-pointer inline-flex items-center justify-center gap-1.5"
                  >
                    <Lightbulb className="w-3.5 h-3.5" />
                    Mở thêm gợi ý ({hints.length + 1}/3)
                  </button>
                ) : (
                  <span className="block w-full text-center text-[11px] font-semibold text-[var(--ink-muted)] py-1">
                    Đã mở đủ 3 tầng gợi ý cho câu này
                  </span>
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <h1 className="font-display text-lg sm:text-xl font-bold text-[var(--ink)] leading-snug text-balance">
        {card.question}
      </h1>

      <div className="space-y-2.5">
        {card.options.map((opt, idx) => {
          const isPicked = quizRecord?.picked === idx;
          const isCorrectOption = idx === card.answer;
          let stateCls =
            'bg-[var(--surface)] border-[var(--line)] hover:border-[var(--accent)] text-[var(--ink)]';
          if (quizRecord) {
            if (isCorrectOption) {
              stateCls =
                'bg-emerald-500/12 border-emerald-500/60 text-[var(--ink)] font-semibold';
            } else if (isPicked && !quizRecord.ok) {
              stateCls = 'bg-red-500/12 border-red-500/60 text-[var(--ink)]';
            }
          }

          return (
            <motion.button
              key={idx}
              type="button"
              whileTap={{ scale: 0.985 }}
              animate={
                shakeIdx === idx
                  ? { x: [0, -7, 7, -4, 4, 0] }
                  : { x: 0 }
              }
              transition={{ duration: 0.32 }}
              onClick={(e) => handlePick(idx, e)}
              className={`w-full text-left min-h-[48px] px-4 py-3 rounded-2xl border text-sm sm:text-[15px] leading-snug transition-colors cursor-pointer flex items-center justify-between gap-3 ${stateCls}`}
            >
              <span>{opt}</span>
              {quizRecord && isCorrectOption && (
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
              )}
              {quizRecord && isPicked && !quizRecord.ok && (
                <XCircle className="w-4 h-4 text-red-500 shrink-0" />
              )}
            </motion.button>
          );
        })}
      </div>

      <AnimatePresence>
        {quizRecord && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`p-4 rounded-2xl border text-xs sm:text-sm leading-relaxed space-y-1.5 ${
              quizRecord.ok
                ? 'bg-emerald-500/10 border-emerald-500/35'
                : 'bg-red-500/10 border-red-500/35'
            }`}
          >
            <div className="font-extrabold flex items-center gap-1.5">
              {quizRecord.ok ? (
                <>
                  <Sparkles className="w-4 h-4 text-emerald-500" />
                  <span className="text-emerald-700 dark:text-emerald-300">Chính xác rồi nè!</span>
                </>
              ) : (
                <>
                  <XCircle className="w-4 h-4 text-red-500" />
                  <span className="text-red-700 dark:text-red-300">Suýt đúng! Xem giải thích nhé:</span>
                </>
              )}
            </div>
            <div
              className="text-[var(--ink)]"
              dangerouslySetInnerHTML={{ __html: card.explain }}
            />
            {quizRecord.ok && autoAdvancing && (
              <div className="pt-1.5 space-y-1.5">
                <div className="flex items-center justify-between text-[11px] font-semibold text-emerald-700 dark:text-emerald-300">
                  <span>Tự động chuyển tiếp…</span>
                  <button
                    type="button"
                    onClick={() => onCancelAutoAdvance?.()}
                    className="underline cursor-pointer"
                  >
                    Ở lại xem
                  </button>
                </div>
                <div className="w-full h-1 rounded-full bg-emerald-500/20 overflow-hidden">
                  <motion.div
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: autoAdvanceMs / 1000, ease: 'linear' }}
                    style={{ transformOrigin: 'left center' }}
                    className="w-full h-full bg-emerald-500 rounded-full"
                  />
                </div>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ==================== 3. IDP BAND SCORE SLIDER ==================== */
export function IdpSliderCardView({ card }: { card: SliderCard }) {
  const [mode, setMode] = useState<'ac' | 'gt'>('ac');
  const [count, setCount] = useState(27);
  const [showTable, setShowTable] = useState(false);

  const band = bandFromCount(count, mode);

  return (
    <div className="w-full max-w-2xl mx-auto flex flex-col gap-4">
      <div className="text-xs font-semibold text-[var(--ink-muted)]">{card.badge}</div>
      <h1 className="font-display text-xl sm:text-2xl font-black text-[var(--ink)] text-balance">
        {card.title}
      </h1>
      <div
        className="text-sm sm:text-[15px] leading-relaxed text-[var(--ink-muted)]"
        dangerouslySetInnerHTML={{ __html: card.html }}
      />

      {/* Mode Switcher */}
      <div className="grid grid-cols-2 p-1 rounded-2xl bg-[var(--surface-sub)] border border-[var(--line)]">
        <button
          type="button"
          onClick={() => {
            SFX.pop();
            setMode('ac');
          }}
          className={`min-h-[42px] rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer whitespace-nowrap ${
            mode === 'ac'
              ? 'bg-[var(--accent)] text-white shadow-sm'
              : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
          }`}
        >
          Academic
        </button>
        <button
          type="button"
          onClick={() => {
            SFX.pop();
            setMode('gt');
          }}
          className={`min-h-[42px] rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer whitespace-nowrap ${
            mode === 'gt'
              ? 'bg-[var(--accent)] text-white shadow-sm'
              : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
          }`}
        >
          General Training
        </button>
      </div>

      {/* Interactive Band Meter */}
      <div className="p-5 sm:p-6 rounded-2xl bg-[var(--surface-sub)] border border-[var(--line)] text-center space-y-3">
        <div className="flex items-center justify-between text-xs font-semibold text-[var(--ink-muted)]">
          <span>Số câu làm đúng</span>
          <span className="font-mono-num font-bold text-[var(--ink)] text-sm">{count} / 40</span>
        </div>

        <motion.div
          key={`${mode}-${band}`}
          initial={{ scale: 0.9, opacity: 0.7 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 420, damping: 24 }}
          className="font-display font-mono-num text-5xl sm:text-6xl font-black text-[var(--accent)] tracking-tight"
        >
          {band}
        </motion.div>

        <div className="space-y-1.5 pt-1">
          <input
            aria-label="Số câu làm đúng trên 40 câu"
            type="range"
            min={0}
            max={40}
            value={count}
            onChange={(e) => {
              const next = Number(e.target.value);
              if (bandFromCount(next, mode) !== band) {
                SFX.tap();
              }
              setCount(next);
            }}
            className="w-full h-2 rounded-lg cursor-pointer accent-[var(--accent)]"
          />
          <div className="flex justify-between text-[11px] font-mono-num text-[var(--ink-muted)]">
            <span>0</span>
            <span>10</span>
            <span>20</span>
            <span>30</span>
            <span>40</span>
          </div>
        </div>
      </div>

      <div>
        <button
          type="button"
          onClick={() => {
            SFX.pop();
            setShowTable((s) => !s);
          }}
          className="text-xs font-bold text-[var(--accent)] hover:underline cursor-pointer py-1"
        >
          {showTable ? 'Thu gọn bảng quy đổi IDP' : 'Xem bảng quy đổi IDP đầy đủ (tr. 15)'}
        </button>

        <AnimatePresence>
          {showTable && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden"
            >
              <div className="mt-2.5 grid grid-cols-1 sm:grid-cols-2 gap-3 p-3.5 rounded-2xl bg-[var(--surface-sub)] border border-[var(--line)] text-xs leading-relaxed font-mono-num">
                <div>
                  <div className="font-sans font-bold text-[var(--ink)] mb-1">Academic</div>
                  <div className="text-[var(--ink-muted)]">
                    39–40: 9.0 · 37–38: 8.5 · 35–36: 8.0 · 33–34: 7.5 · 30–32: 7.0 · 27–29: 6.5 ·
                    23–26: 6.0 · 20–22: 5.5 · 16–19: 5.0
                  </div>
                </div>
                <div>
                  <div className="font-sans font-bold text-[var(--ink)] mb-1">General Training</div>
                  <div className="text-[var(--ink-muted)]">
                    40: 9.0 · 39: 8.5 · 38: 8.0 · 36–37: 7.5 · 34–35: 7.0 · 32–33: 6.5 · 30–31: 6.0
                    · 27–29: 5.5 · 23–26: 5.0
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

/* ==================== 4. SKIMMING DEMO CARD ==================== */
export function SkimDemoCardView({ card }: { card: SkimDemoCard }) {
  const [hidden, setHidden] = useState(false);

  return (
    <div className="w-full max-w-2xl mx-auto flex flex-col gap-4">
      <div className="text-xs font-semibold text-[var(--ink-muted)]">{card.badge}</div>
      <h1 className="font-display text-xl sm:text-2xl font-black text-[var(--ink)] text-balance">
        {card.title}
      </h1>
      <div
        className="text-sm sm:text-[15px] leading-relaxed text-[var(--ink-muted)]"
        dangerouslySetInnerHTML={{ __html: card.html }}
      />

      <div className="flex items-center justify-between gap-2">
        <motion.button
          type="button"
          whileTap={{ scale: 0.97 }}
          onClick={() => {
            SFX.flip();
            setHidden((v) => !v);
          }}
          className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-full bg-[var(--accent)] text-white text-xs sm:text-sm font-bold shadow-sm cursor-pointer whitespace-nowrap"
        >
          {hidden ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
          {hidden ? 'Hiện lại toàn bộ câu gốc' : 'Lọc bỏ thông tin phụ (Skimming)'}
        </motion.button>
      </div>

      <motion.div
        layout
        className="p-4 sm:p-5 rounded-2xl bg-[var(--surface-sub)] border border-[var(--line)] text-[15px] sm:text-base leading-relaxed text-[var(--ink)]"
      >
        (1){' '}
        {!hidden && (
          <span className="text-[var(--ink-muted)]">
            By asking people about their experiences of boredom,{' '}
          </span>
        )}
        <strong className="font-extrabold text-[var(--ink)]">Thomas Goetz and his team</strong>
        {!hidden && (
          <span className="text-[var(--ink-muted)]">
            {' '}
            at the University of Konstanz in Germany
          </span>
        )}{' '}
        <strong className="font-extrabold text-[var(--ink)]">
          have recently identified five distinct types
        </strong>
        {!hidden && (
          <span className="text-[var(--ink-muted)]">
            : indifferent, calibrating, searching, reactant and apathetic
          </span>
        )}
        . (2){' '}
        <strong className="font-extrabold text-[var(--ink)]">
          These can be plotted on two axes
        </strong>
        {!hidden && (
          <span className="text-[var(--ink-muted)]">
            {' '}
            - one running left to right, which measures low to high arousal, and the other from top
            to bottom...
          </span>
        )}
        . (3){' '}
        {!hidden && (
          <span className="text-[var(--ink-muted)]">Intriguingly, Goetz has found that </span>
        )}
        <strong className="font-extrabold text-[var(--ink)]">
          while people experience all kinds of boredom, they tend to specialise in one
        </strong>
        .
      </motion.div>
    </div>
  );
}

/* ==================== 5. PREFIX 3D FLIP GRID ==================== */
export function PrefixesCardView({ card }: { card: PrefixesCard }) {
  const slice = PREFIXES.slice(card.page * 7, card.page * 7 + 7);
  const [flipped, setFlipped] = useState<Record<number, boolean>>({});

  return (
    <div className="w-full max-w-2xl mx-auto flex flex-col gap-4">
      <div className="text-xs font-semibold text-[var(--ink-muted)]">{card.badge}</div>
      <h1 className="font-display text-xl sm:text-2xl font-black text-[var(--ink)] text-balance">
        {card.title}
      </h1>
      <div
        className="text-sm text-[var(--ink-muted)] leading-relaxed"
        dangerouslySetInnerHTML={{ __html: card.html }}
      />

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {slice.map((item, idx) => {
          const isFlipped = !!flipped[idx];
          return (
            <button
              key={item.p}
              type="button"
              onClick={() => {
                SFX.flip();
                setFlipped((prev) => ({ ...prev, [idx]: !prev[idx] }));
              }}
              aria-label={`Lật thẻ tiền tố ${item.p}`}
              className="flip-perspective h-[96px] w-full text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] rounded-2xl"
            >
              <motion.div
                animate={{ rotateY: isFlipped ? 180 : 0 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="flip-preserve relative w-full h-full"
              >
                <div className="flip-face absolute inset-0 rounded-2xl bg-[var(--surface-sub)] border border-[var(--line)] p-3 flex flex-col items-center justify-center text-center gap-1">
                  <div className="font-display font-black text-sm sm:text-base text-[var(--accent)]">
                    {item.p}
                  </div>
                  <div className="inline-flex items-center gap-1 text-[11px] text-[var(--ink-muted)]">
                    <RotateCw className="w-3 h-3" />
                    Chạm để lật
                  </div>
                </div>
                <div className="flip-back-face absolute inset-0 rounded-2xl bg-[var(--accent)]/10 border border-[var(--accent)]/50 p-3 flex flex-col items-center justify-center text-center gap-1">
                  <div className="font-bold text-xs sm:text-sm text-[var(--ink)] leading-tight">
                    {item.m}
                  </div>
                  <div className="text-[11px] text-[var(--ink-muted)] leading-tight">{item.ex}</div>
                </div>
              </motion.div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
