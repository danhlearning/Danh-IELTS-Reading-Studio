import { useEffect, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Eraser,
  Highlighter,
  Info,
  Lightbulb,
  Quote,
  Search,
  Sparkles,
  Trophy,
  X,
  XCircle,
  BarChart3,
  Brain,
  Minus,
  Plus,
} from 'lucide-react';
import { extractOptionKey, extractPassageCitation } from '../utils/ieltsEngine';
import { SFX } from '../utils/sfx';
import type { AnswerRecord, PracticeCard, Stage } from '../types/ielts';

interface PracticeStageViewProps {
  stage: Stage;
  card: PracticeCard;
  qIdx: number;
  answers: Record<string, AnswerRecord>;
  hintLevel: number;
  hintOpen: boolean;
  passageFontSize: number;
  userHighlights: string[];
  stageVocabCount: number;
  totalVocabCount: number;
  showSummary: boolean;
  showTips: boolean;
  autoAdvancing?: boolean;
  autoAdvanceMs?: number;
  onToggleHintOpen: () => void;
  onCloseHint: () => void;
  onRequestNextHint: () => void;
  onToggleTips: () => void;
  onCancelAutoAdvance?: () => void;
  onChangeFontSize: (delta: number) => void;
  onAddUserHighlight: (phrase: string) => void;
  onClearUserHighlights: () => void;
  onMoveQ: (delta: number) => void;
  onJumpQ: (idx: number) => void;
  onSubmitAnswer: (qId: string, val: string, rect?: DOMRect) => void;
  onToggleSummary: (show: boolean) => void;
  onOpenVocabPractice: () => void;
  onTextSelectionInPassage: (e: React.MouseEvent | React.TouchEvent) => void;
}

function escapeRegExp(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function formatGapHint(text: string): string {
  return text.replace(/\[\[GAP\]\]/g, '<span class="gap-line-sm" aria-label="chỗ trống"></span>');
}

function renderGapQuestionHtml(text: string, liveVal: string, ansRec?: AnswerRecord): string {
  const shown = liveVal || ansRec?.val || '';
  const stateCls = ansRec ? (ansRec.ok ? 'gap-ok' : 'gap-err') : '';
  const safeShown = shown
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
  return text.replace(
    /\[\[GAP\]\]/g,
    `<span class="gap-line ${stateCls}">${safeShown || '&nbsp;'}</span>`
  );
}

export function PracticeStageView({
  stage,
  card,
  qIdx,
  answers,
  hintLevel,
  hintOpen,
  passageFontSize,
  userHighlights,
  stageVocabCount,
  totalVocabCount,
  showSummary,
  showTips,
  autoAdvancing,
  autoAdvanceMs = 1650,
  onToggleHintOpen,
  onCloseHint,
  onRequestNextHint,
  onToggleTips,
  onCancelAutoAdvance,
  onChangeFontSize,
  onAddUserHighlight,
  onClearUserHighlights,
  onMoveQ,
  onJumpQ,
  onSubmitAnswer,
  onToggleSummary,
  onOpenVocabPractice,
  onTextSelectionInPassage,
}: PracticeStageViewProps) {
  const [mobileTab, setMobileTab] = useState<'passage' | 'question'>('question');
  const [highlightMode, setHighlightMode] = useState(false);
  const [activeEv, setActiveEv] = useState<string | null>(null);
  const [gapDraft, setGapDraft] = useState('');
  const [qDir, setQDir] = useState(1);
  const [expandFullParagraph, setExpandFullParagraph] = useState(false);
  const passageRef = useRef<HTMLDivElement | null>(null);
  const touchStartPosRef = useRef<{ x: number; y: number } | null>(null);

  const qs = card.questions;
  const safeQIdx = Math.min(Math.max(0, qIdx), qs.length - 1);
  const qItem = qs[safeQIdx];
  const ansRec = answers[qItem.id];
  const solvedCount = qs.filter((q) => answers[q.id]?.ok).length;
  const solvedAll = solvedCount === qs.length;
  const bossHpPct = Math.round(((qs.length - solvedCount) / qs.length) * 100);
  const vocabReadyCount = stageVocabCount || totalVocabCount;

  const citation = useMemo(
    () => extractPassageCitation(card.passage, qItem.ev),
    [card.passage, qItem.ev]
  );

  useEffect(() => {
    setGapDraft(ansRec?.val || '');
    setActiveEv(ansRec ? qItem.ev : null);
    setExpandFullParagraph(false);
  }, [qItem.id, ansRec, qItem.ev]);

  // Apply active evidence spotlight inside passage DOM
  useEffect(() => {
    const el = passageRef.current;
    if (!el) return;
    const marks = el.querySelectorAll('mark.ev-mark');
    marks.forEach((m) => {
      const isTarget = activeEv && m.getAttribute('data-ev') === activeEv;
      m.classList.toggle('ev-active', Boolean(isTarget));
    });
  }, [activeEv, card.passage, userHighlights, mobileTab]);

  // Enrich each paragraph HTML with user highlights safely (longest-first to avoid partial tag nesting)
  const renderedParagraphs = useMemo(() => {
    const ordered = [...userHighlights]
      .filter((p) => p.length >= 2)
      .sort((a, b) => b.length - a.length);
    return card.passage.map((para) => {
      let html = para.html;
      for (const phrase of ordered) {
        const re = new RegExp(`(?![^<]*>)(${escapeRegExp(phrase)})`, 'gi');
        html = html.replace(re, '<mark class="user-hl">$1</mark>');
      }
      return { p: para.p, html };
    });
  }, [card.passage, userHighlights]);

  const handleJumpEvidence = (evId: string) => {
    onCancelAutoAdvance?.();
    SFX.highlight();
    setActiveEv(evId);
    setMobileTab('passage');
    window.setTimeout(() => {
      const target = passageRef.current?.querySelector(`mark.ev-mark[data-ev="${evId}"]`);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }, 90);
  };

  const handlePassageTouchStart = (e: React.TouchEvent) => {
    const t = e.touches[0];
    if (t) {
      touchStartPosRef.current = { x: t.clientX, y: t.clientY };
    }
  };

  const handlePassageMouseUp = (e: React.MouseEvent | React.TouchEvent) => {
    if ('changedTouches' in e && touchStartPosRef.current) {
      const t = e.changedTouches[0];
      const dx = t ? Math.abs(t.clientX - touchStartPosRef.current.x) : 0;
      const dy = t ? Math.abs(t.clientY - touchStartPosRef.current.y) : 0;
      touchStartPosRef.current = null;
      // Ignore finger scroll swipes; only trigger selection when text is actually non-collapsed and stationary
      if (dy > 14 && dy > dx * 1.4) {
        const selObj = window.getSelection();
        if (!selObj || selObj.isCollapsed) return;
      }
    }
    if (highlightMode) {
      const sel = window.getSelection()?.toString().trim() || '';
      if (sel.length >= 2 && sel.length <= 120) {
        SFX.highlight();
        onAddUserHighlight(sel);
        window.getSelection()?.removeAllRanges();
        return;
      }
    }
    onTextSelectionInPassage(e);
  };

  // ==================== WRONG SUMMARY VIEW ====================
  if (showSummary) {
    const wrongs = qs
      .map((q, idx) => ({ q, idx }))
      .filter((item) => !answers[item.q.id]?.ok);

    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-2xl mx-auto p-5 sm:p-7 rounded-3xl bg-[var(--surface)] border border-[var(--line)] shadow-sm space-y-5"
      >
        <div className="text-center space-y-1.5">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-[var(--accent)]/12 text-[var(--accent)] mx-auto">
            {wrongs.length === 0 ? <Trophy className="w-6 h-6" /> : <BarChart3 className="w-6 h-6" />}
          </div>
          <h2 className="font-display text-xl sm:text-2xl font-black text-[var(--ink)]">
            Tổng kết: {solvedCount}/{qs.length} câu đúng
          </h2>
          <p className="text-sm text-[var(--ink-muted)]">
            {wrongs.length === 0
              ? 'Tuyệt vời! Bạn đã nắm chắc trọn vẹn bài đọc này rồi.'
              : `Còn ${wrongs.length} câu chưa đúng — bấm vào từng câu để làm lại ngay:`}
          </p>
        </div>

        {wrongs.length > 0 && (
          <div className="space-y-2 max-h-60 overflow-y-auto thin-scroll pr-1">
            {wrongs.map((w) => (
              <div
                key={w.q.id}
                className="p-3.5 rounded-2xl bg-[var(--surface-sub)] border border-[var(--line)] flex items-center justify-between gap-3"
              >
                <div className="min-w-0">
                  <div className="text-sm font-bold text-[var(--ink)] flex flex-wrap items-center gap-2">
                    <span>Câu {w.idx + 1}</span>
                    <span className="text-xs font-medium text-[var(--ink-muted)]">· {w.q.tip}</span>
                  </div>
                  <div className="text-xs text-[var(--ink-muted)] mt-0.5">
                    Đáp án chuẩn: <strong className="text-[var(--ink)]">{w.q.ans[0]}</strong>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    SFX.pop();
                    onToggleSummary(false);
                    onJumpQ(w.idx);
                  }}
                  className="min-h-[40px] px-3.5 py-1.5 rounded-full bg-[var(--accent)]/12 text-[var(--accent)] text-xs font-bold hover:bg-[var(--accent)] hover:text-white transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  Làm lại
                </button>
              </div>
            ))}
          </div>
        )}

        {vocabReadyCount > 0 && (
          <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm">
            <div className="flex items-center gap-2 font-bold text-[var(--ink)]">
              <Brain className="w-4 h-4 text-amber-500 shrink-0" />
              <span>
                Từ đã dịch {stageVocabCount > 0 ? 'trong bài này' : 'đã lưu'}: {vocabReadyCount} từ
              </span>
            </div>
            <button
              type="button"
              onClick={() => {
                SFX.pop();
                onToggleSummary(false);
                onOpenVocabPractice();
              }}
              className="min-h-[40px] px-4 py-1.5 rounded-full bg-[var(--accent)] text-white text-xs font-extrabold cursor-pointer whitespace-nowrap"
            >
              Luyện từ ngay
            </button>
          </div>
        )}

        <div className="flex justify-center">
          <button
            type="button"
            onClick={() => {
              SFX.pop();
              onToggleSummary(false);
            }}
            className="min-h-[44px] px-5 py-2 rounded-full bg-[var(--surface-sub)] border border-[var(--line)] text-sm font-bold text-[var(--ink)] hover:border-[var(--accent)] transition-colors cursor-pointer"
          >
            Quay lại câu hỏi
          </button>
        </div>
      </motion.div>
    );
  }

  // ==================== MAIN PRACTICE SPLIT WORKSPACE ====================
  const hints = [qItem.h1, qItem.h2, qItem.h3].slice(0, hintLevel);

  return (
    <div className="w-full max-w-6xl mx-auto h-full flex flex-col gap-3 min-h-0">
      {/* Compact Stage Practice Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2 shrink-0">
        <div className="flex items-center gap-2 min-w-0">
          <span className="text-xs font-semibold text-[var(--ink-muted)] truncate">
            {card.badge}
          </span>
          {card.wordLimit && (
            <>
              <span aria-hidden="true" className="text-xs text-[var(--ink-muted)]">·</span>
              <span className="text-xs font-bold text-[var(--amber)] whitespace-nowrap">
                Tối đa {card.wordLimit} từ{card.allowNumber ? ' &/hoặc số' : ''}
              </span>
            </>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
          {stage.isBoss && (
            <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-red-500/10 border border-red-500/30 text-[11px] sm:text-xs font-mono-num font-bold text-red-600 dark:text-red-400">
              <span>HP {qs.length - solvedCount}/{qs.length}</span>
              <div className="w-10 sm:w-14 h-2 rounded-full bg-red-500/20 overflow-hidden">
                <motion.div
                  animate={{ width: `${bossHpPct}%` }}
                  transition={{ duration: 0.35 }}
                  className="h-full bg-red-500 rounded-full"
                />
              </div>
            </div>
          )}

          {vocabReadyCount > 0 && (
            <button
              type="button"
              onClick={() => {
                SFX.pop();
                onOpenVocabPractice();
              }}
              className="inline-flex items-center gap-1 min-h-[34px] px-2.5 sm:px-3 py-1 rounded-full bg-amber-500/12 border border-amber-500/35 text-[11px] sm:text-xs font-bold text-amber-700 dark:text-amber-300 cursor-pointer whitespace-nowrap"
            >
              <Brain className="w-3.5 h-3.5 shrink-0" />
              <span>Luyện từ ({vocabReadyCount})</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => {
              SFX.pop();
              onToggleSummary(true);
            }}
            className="inline-flex items-center gap-1 min-h-[34px] px-2.5 sm:px-3 py-1 rounded-full bg-[var(--surface)] border border-[var(--line)] hover:border-[var(--accent)] text-[11px] sm:text-xs font-bold text-[var(--ink)] transition-colors cursor-pointer whitespace-nowrap"
          >
            <BarChart3 className="w-3.5 h-3.5 text-[var(--accent)] shrink-0" />
            <span className="font-mono-num">
              Tổng kết ({solvedCount}/{qs.length})
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Segmented Switcher (Passage vs Question) */}
      <div className="lg:hidden grid grid-cols-2 p-1 rounded-2xl bg-[var(--surface-sub)] border border-[var(--line)] shrink-0">
        <button
          type="button"
          onClick={() => {
            SFX.tap();
            setMobileTab('passage');
          }}
          className={`relative min-h-[40px] rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap ${
            mobileTab === 'passage' ? 'text-[var(--ink)]' : 'text-[var(--ink-muted)]'
          }`}
        >
          {mobileTab === 'passage' && (
            <motion.span
              layoutId="mobilePracticeTab"
              transition={{ type: 'spring', stiffness: 460, damping: 34 }}
              className="absolute inset-0 rounded-xl bg-[var(--surface)] shadow-sm"
            />
          )}
          <span className="relative z-10 inline-flex items-center gap-1.5">
            <BookOpen className="w-3.5 h-3.5" />
            Bài đọc
          </span>
        </button>
        <button
          type="button"
          onClick={() => {
            SFX.tap();
            setMobileTab('question');
          }}
          className={`relative min-h-[40px] rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap ${
            mobileTab === 'question' ? 'text-[var(--ink)]' : 'text-[var(--ink-muted)]'
          }`}
        >
          {mobileTab === 'question' && (
            <motion.span
              layoutId="mobilePracticeTab"
              transition={{ type: 'spring', stiffness: 460, damping: 34 }}
              className="absolute inset-0 rounded-xl bg-[var(--surface)] shadow-sm"
            />
          )}
          <span className="relative z-10 font-mono-num">
            Câu {safeQIdx + 1}/{qs.length}
          </span>
        </button>
      </div>

      {/* 2-Column Split on Desktop/Tablet, Active Tab on Mobile */}
      <div className="flex-1 min-h-0 grid grid-cols-1 lg:grid-cols-12 gap-3.5">
        {/* LEFT PANE: READING PASSAGE */}
        <section
          aria-label="Bài đọc IELTS"
          className={`${
            mobileTab === 'passage' ? 'flex' : 'hidden lg:flex'
          } lg:col-span-7 flex-col min-h-0 rounded-3xl bg-[var(--surface)] border border-[var(--line)] overflow-hidden`}
        >
          {/* Passage Mini-Toolbar: Title + Highlight Pen + Tips Toggle + Font Size */}
          <div className="px-4 py-2.5 border-b border-[var(--line)] flex items-center justify-between gap-2 shrink-0 bg-[var(--surface)]">
            <h2 className="font-display text-sm sm:text-[15px] font-bold text-[var(--ink)] truncate">
              {card.title}
            </h2>

            <div className="flex items-center gap-1 shrink-0">
              {!showTips && (
                <button
                  type="button"
                  onClick={() => {
                    SFX.tap();
                    onToggleTips();
                  }}
                  aria-label="Hiện lại mẹo hướng dẫn"
                  title="Hiện mẹo đọc bài"
                  className="min-h-[34px] min-w-[34px] inline-flex items-center justify-center rounded-xl bg-[var(--surface-sub)] text-[var(--ink-muted)] hover:text-[var(--accent)] transition-colors cursor-pointer"
                >
                  <Info className="w-3.5 h-3.5" />
                </button>
              )}

              <button
                type="button"
                onClick={() => {
                  SFX.tap();
                  setHighlightMode((v) => !v);
                }}
                aria-label="Bật tắt bút đánh dấu bài đọc"
                title={
                  highlightMode
                    ? 'Đang bật Bút đánh dấu: bôi đen để tô màu'
                    : 'Bật bút đánh dấu từ khóa trong bài'
                }
                className={`inline-flex items-center gap-1 min-h-[34px] px-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                  highlightMode
                    ? 'bg-sky-500 text-white shadow-sm shadow-sky-500/25'
                    : 'bg-[var(--surface-sub)] text-[var(--ink-muted)] hover:text-[var(--ink)]'
                }`}
              >
                <Highlighter className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Đánh dấu</span>
              </button>

              {userHighlights.length > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    SFX.pop();
                    onClearUserHighlights();
                  }}
                  aria-label="Xóa tất cả đánh dấu"
                  title="Xóa đánh dấu"
                  className="min-h-[34px] min-w-[34px] inline-flex items-center justify-center rounded-xl bg-[var(--surface-sub)] text-[var(--ink-muted)] hover:text-red-500 transition-colors cursor-pointer"
                >
                  <Eraser className="w-3.5 h-3.5" />
                </button>
              )}

              <div className="flex items-center rounded-xl bg-[var(--surface-sub)] border border-[var(--line)] overflow-hidden ml-0.5">
                <button
                  type="button"
                  onClick={() => {
                    SFX.tap();
                    onChangeFontSize(-1);
                  }}
                  aria-label="Thu nhỏ cỡ chữ bài đọc"
                  className="min-h-[34px] px-2 text-[var(--ink-muted)] hover:text-[var(--ink)] cursor-pointer"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="text-[11px] font-mono-num font-bold px-1 text-[var(--ink-muted)]">
                  {passageFontSize}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    SFX.tap();
                    onChangeFontSize(1);
                  }}
                  aria-label="Phóng to cỡ chữ bài đọc"
                  className="min-h-[34px] px-2 text-[var(--ink-muted)] hover:text-[var(--ink)] cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>

          <AnimatePresence initial={false}>
            {(showTips || highlightMode) && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="overflow-hidden border-b border-[var(--line)] bg-[var(--surface-sub)]/60 shrink-0"
              >
                <div className="px-4 py-1.5 flex items-center justify-between gap-2 text-[11px] text-[var(--ink-muted)]">
                  <span className="truncate">
                    {highlightMode
                      ? 'Bút đánh dấu đang bật: bôi đen cụm từ bất kỳ để tô màu ghi nhớ.'
                      : 'Mẹo: Bôi đen bất kỳ từ tiếng Anh nào trong bài để dịch nhanh & lưu từ vựng.'}
                  </span>
                  {!highlightMode && (
                    <button
                      type="button"
                      onClick={() => {
                        SFX.tap();
                        onToggleTips();
                      }}
                      aria-label="Tắt mẹo hướng dẫn"
                      title="Ẩn mẹo để rộng không gian đọc"
                      className="min-h-[26px] min-w-[26px] inline-flex items-center justify-center rounded-lg hover:bg-[var(--surface)] text-[var(--ink-muted)] hover:text-[var(--ink)] transition-colors cursor-pointer shrink-0"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div
            ref={passageRef}
            onTouchStart={handlePassageTouchStart}
            onMouseUp={handlePassageMouseUp}
            onTouchEnd={handlePassageMouseUp}
            style={{ fontSize: `${passageFontSize}px` }}
            className="flex-1 min-h-0 overflow-y-auto thin-scroll px-5 py-4 space-y-4 leading-[1.72] text-[var(--ink)] select-text"
          >
            {renderedParagraphs.map((para, idx) => (
              <div key={`${para.p}-${idx}`} className="flex items-start gap-3">
                {para.p && (
                  <span className="font-mono-num text-xs font-extrabold text-[var(--accent)] mt-1.5 shrink-0 min-w-[20px]">
                    {para.p}
                  </span>
                )}
                <p
                  className="m-0 flex-1 min-w-0"
                  dangerouslySetInnerHTML={{ __html: para.html }}
                />
              </div>
            ))}
          </div>
        </section>

        {/* RIGHT PANE: QUESTION & SMART GRADING */}
        <section
          aria-label="Câu hỏi thực hành"
          className={`${
            mobileTab === 'question' ? 'flex' : 'hidden lg:flex'
          } relative lg:col-span-5 flex-col min-h-0 rounded-3xl bg-[var(--surface)] border border-[var(--line)] overflow-hidden`}
        >
          {/* Question Number Header + Zero-Footprint Hint Trigger + Quick Arrows */}
          <div className="px-4 py-2.5 border-b border-[var(--line)] flex items-center justify-between gap-2 shrink-0">
            <div className="flex items-center gap-2 min-w-0">
              <span className="text-xs font-mono-num font-extrabold text-[var(--accent)] shrink-0">
                Câu {safeQIdx + 1}/{qs.length}
              </span>
              <span aria-hidden="true" className="text-xs text-[var(--ink-muted)] shrink-0">·</span>
              <span className="text-xs text-[var(--ink-muted)] truncate max-w-[115px] sm:max-w-[140px]">
                {qItem.tip}
              </span>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <motion.button
                type="button"
                whileTap={{ scale: 0.94 }}
                onClick={onToggleHintOpen}
                aria-label="Mở gợi ý câu hỏi"
                aria-expanded={hintOpen}
                title="Gợi ý (phím H)"
                className={`min-h-[36px] px-2.5 inline-flex items-center justify-center gap-1 rounded-xl border text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
                  hintOpen || hintLevel > 0
                    ? 'bg-amber-500/15 border-amber-500/45 text-amber-700 dark:text-amber-300'
                    : 'bg-[var(--surface-sub)] border-[var(--line)] text-[var(--ink-muted)] hover:text-amber-600 dark:hover:text-amber-300 hover:border-amber-500/40'
                }`}
              >
                <Lightbulb className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                <span>Gợi ý{hintLevel > 0 ? ` ${hintLevel}/3` : ''}</span>
              </motion.button>

              <button
                type="button"
                disabled={safeQIdx === 0}
                onClick={() => {
                  SFX.tap();
                  setQDir(-1);
                  onMoveQ(-1);
                }}
                aria-label="Câu hỏi trước"
                className="min-h-[36px] min-w-[36px] inline-flex items-center justify-center rounded-xl bg-[var(--surface-sub)] border border-[var(--line)] text-[var(--ink)] disabled:opacity-35 cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                disabled={safeQIdx === qs.length - 1}
                onClick={() => {
                  SFX.tap();
                  setQDir(1);
                  onMoveQ(1);
                }}
                aria-label="Câu hỏi tiếp theo"
                className="min-h-[36px] min-w-[36px] inline-flex items-center justify-center rounded-xl bg-[var(--surface-sub)] border border-[var(--line)] text-[var(--ink)] disabled:opacity-35 cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Floating Hint Popover Overlay (Zero Layout Shift / Zero Wasted Space) */}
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
                  initial={{ opacity: 0, y: 12, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.96 }}
                  transition={{ type: 'spring', stiffness: 460, damping: 32 }}
                  className="absolute bottom-3 left-3 right-3 sm:left-auto sm:right-3 sm:w-[360px] max-h-[58%] z-30 flex flex-col rounded-2xl bg-[var(--surface)]/95 backdrop-blur-xl border border-amber-500/40 shadow-2xl shadow-amber-950/15 dark:shadow-black/60 overflow-hidden"
                >
                  <div className="px-3.5 py-2.5 bg-amber-500/12 border-b border-amber-500/20 flex items-center justify-between gap-2 shrink-0">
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

                  <div className="p-3.5 overflow-y-auto thin-scroll space-y-2.5 text-xs sm:text-[13px] text-[var(--ink)]">
                    {hints.map((h, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ type: 'spring', stiffness: 440, damping: 30 }}
                        className="p-2.5 rounded-xl bg-amber-500/[0.08] border border-amber-500/20 leading-relaxed"
                      >
                        <strong className="font-bold text-amber-700 dark:text-amber-300">
                          Tầng {i + 1}:{' '}
                        </strong>
                        <span dangerouslySetInnerHTML={{ __html: formatGapHint(h) }} />
                      </motion.div>
                    ))}
                  </div>

                  <div className="px-3.5 py-2.5 border-t border-[var(--line)] bg-[var(--surface-sub)]/60 flex items-center justify-between gap-2 shrink-0">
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
                      <span className="w-full text-center text-[11px] font-semibold text-[var(--ink-muted)] py-1">
                        Đã mở đủ 3 tầng gợi ý cho câu này
                      </span>
                    )}
                  </div>
                </motion.div>
              </>
            )}
          </AnimatePresence>

          {/* Question Status Strip (Interactive Jump Dots) */}
          <div className="px-4 py-2 border-b border-[var(--line)] flex flex-wrap items-center gap-1.5 shrink-0">
            {qs.map((q, idx) => {
              const rec = answers[q.id];
              const isCurrent = idx === safeQIdx;
              let dotCls = 'bg-[var(--surface-sub)] text-[var(--ink-muted)] border-transparent';
              if (rec?.ok) {
                dotCls = 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/40';
              } else if (rec && !rec.ok) {
                dotCls = 'bg-red-500/15 text-red-700 dark:text-red-300 border-red-500/40';
              }
              if (isCurrent) {
                dotCls = 'bg-[var(--accent)] text-white border-[var(--accent)]';
              }
              return (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => {
                    SFX.tap();
                    setQDir(idx > safeQIdx ? 1 : -1);
                    onJumpQ(idx);
                  }}
                  aria-label={`Chuyển đến câu ${idx + 1}`}
                  className={`min-w-[28px] h-[28px] rounded-lg border text-xs font-mono-num font-bold transition-all cursor-pointer shrink-0 ${dotCls}`}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>

          {/* Question Content Scroll Area */}
          <div className="flex-1 min-h-0 overflow-y-auto thin-scroll p-4 sm:p-5">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={qItem.id}
                initial={{ opacity: 0, x: qDir * 18, scale: 0.99 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: -qDir * 14, scale: 0.99 }}
                transition={{ type: 'spring', stiffness: 420, damping: 34, mass: 0.85 }}
                className="space-y-4"
              >
                <div
                  className="text-[15px] sm:text-base font-semibold leading-relaxed text-[var(--ink)]"
                  dangerouslySetInnerHTML={{
                    __html: renderGapQuestionHtml(qItem.q, gapDraft, ansRec),
                  }}
                />

                {/* Input Area by Question Type */}
                {qItem.type === 'tfng' && (
                  <div className="grid grid-cols-3 gap-2">
                    {(qItem.tfMode === 'YNNG'
                      ? ['YES', 'NO', 'NOT GIVEN']
                      : ['TRUE', 'FALSE', 'NOT GIVEN']
                    ).map((opt) => {
                      const isCorrectOpt = ansRec && qItem.ans.includes(opt);
                      const isWrongPicked =
                        ansRec && !ansRec.ok && ansRec.val.toUpperCase() === opt;
                      let cls =
                        'bg-[var(--surface-sub)] border-[var(--line)] hover:border-[var(--accent)] hover:bg-[var(--surface)] text-[var(--ink)]';
                      if (isCorrectOpt) {
                        cls =
                          'bg-emerald-500/15 border-emerald-500/60 text-emerald-800 dark:text-emerald-200 font-bold ring-2 ring-emerald-500/20';
                      } else if (isWrongPicked) {
                        cls =
                          'bg-red-500/15 border-red-500/60 text-red-700 dark:text-red-300 font-bold ring-2 ring-red-500/20';
                      }
                      return (
                        <motion.button
                          key={`${qItem.id}-${opt}`}
                          type="button"
                          whileHover={{ y: -1 }}
                          whileTap={{ scale: 0.96 }}
                          transition={{ type: 'spring', stiffness: 480, damping: 28 }}
                          onClick={(e) =>
                            onSubmitAnswer(qItem.id, opt, e.currentTarget.getBoundingClientRect())
                          }
                          className={`min-h-[46px] px-2 py-2.5 rounded-2xl border text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${cls}`}
                        >
                          {opt}
                        </motion.button>
                      );
                    })}
                  </div>
                )}

                {qItem.type === 'mc' && qItem.options && (
                  <div className="space-y-2">
                    {qItem.options.map((opt) => {
                      const letter = extractOptionKey(opt);
                      const isCorrectOpt =
                        ansRec &&
                        qItem.ans.some((a) => a.toUpperCase() === letter.toUpperCase());
                      const isWrongPicked =
                        ansRec && !ansRec.ok && ansRec.val.toUpperCase() === letter.toUpperCase();
                      let cls =
                        'bg-[var(--surface-sub)] border-[var(--line)] hover:border-[var(--accent)] hover:bg-[var(--surface)] text-[var(--ink)]';
                      if (isCorrectOpt) {
                        cls =
                          'bg-emerald-500/15 border-emerald-500/60 text-[var(--ink)] font-semibold ring-2 ring-emerald-500/20';
                      } else if (isWrongPicked) {
                        cls =
                          'bg-red-500/15 border-red-500/60 text-[var(--ink)] ring-2 ring-red-500/20';
                      }
                      return (
                        <motion.button
                          key={`${qItem.id}-${opt}`}
                          type="button"
                          whileHover={{ y: -1 }}
                          whileTap={{ scale: 0.985 }}
                          transition={{ type: 'spring', stiffness: 480, damping: 28 }}
                          onClick={(e) =>
                            onSubmitAnswer(
                              qItem.id,
                              letter,
                              e.currentTarget.getBoundingClientRect()
                            )
                          }
                          className={`w-full text-left min-h-[46px] px-4 py-2.5 rounded-2xl border text-sm leading-snug transition-colors cursor-pointer ${cls}`}
                        >
                          {opt}
                        </motion.button>
                      );
                    })}
                  </div>
                )}

                {qItem.type === 'gap' && (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      onSubmitAnswer(qItem.id, gapDraft);
                    }}
                    className="flex gap-2"
                  >
                    <input
                      aria-label="Nhập đáp án điền từ"
                      type="text"
                      value={gapDraft}
                      onChange={(e) => setGapDraft(e.target.value)}
                      placeholder="Nhập đáp án..."
                      className="flex-1 min-w-0 min-h-[46px] px-4 py-2.5 rounded-2xl bg-[var(--surface-sub)] border border-[var(--line)] focus:border-[var(--accent)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]/20 text-sm sm:text-base text-[var(--ink)]"
                    />
                    <motion.button
                      type="submit"
                      whileTap={{ scale: 0.96 }}
                      className="min-h-[46px] px-5 rounded-2xl bg-[var(--accent)] text-white text-sm font-bold cursor-pointer shrink-0 shadow-sm whitespace-nowrap"
                    >
                      Chấm
                    </motion.button>
                  </form>
                )}

                {/* Smart Grading Feedback + Direct Passage Citation */}
                <AnimatePresence>
                  {ansRec && (
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.985 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 6 }}
                      transition={{ type: 'spring', stiffness: 380, damping: 28 }}
                      className={`p-4 rounded-2xl border text-xs sm:text-sm space-y-3 leading-relaxed ${
                        ansRec.ok
                          ? 'bg-emerald-500/10 border-emerald-500/35'
                          : 'bg-red-500/10 border-red-500/35'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 flex-wrap">
                        <span className="font-bold inline-flex items-center gap-1.5">
                          {ansRec.ok ? (
                            <>
                              <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                              <span className="text-emerald-700 dark:text-emerald-300">
                                Chính xác rồi nè!
                              </span>
                            </>
                          ) : (
                            <>
                              <XCircle className="w-4 h-4 text-red-500" />
                              <span className="text-red-700 dark:text-red-300">
                                Chưa khớp mất rồi!
                              </span>
                            </>
                          )}
                        </span>

                        <button
                          type="button"
                          onClick={() => handleJumpEvidence(qItem.ev)}
                          className="inline-flex items-center gap-1 min-h-[34px] px-3 py-1 rounded-full bg-[var(--surface)] border border-[var(--line)] hover:border-[var(--accent)] text-xs font-bold text-[var(--ink)] cursor-pointer whitespace-nowrap transition-colors"
                        >
                          <Search className="w-3.5 h-3.5 text-[var(--accent)]" />
                          Soi trong bài
                        </button>
                      </div>

                      {ansRec.diag && (
                        <div
                          className="text-[var(--ink)]"
                          dangerouslySetInnerHTML={{ __html: ansRec.diag }}
                        />
                      )}

                      {/* Quoted Passage Evidence Block */}
                      {citation && (
                        <div className="p-3 rounded-xl bg-[var(--surface)]/85 border border-[var(--line)] space-y-1.5">
                          <div className="flex items-center justify-between gap-2">
                            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[var(--accent)]">
                              <Quote className="w-3 h-3 shrink-0" />
                              Dẫn chứng · {citation.paragraphLabel}
                            </span>
                            {citation.hasExtraContext && (
                              <button
                                type="button"
                                onClick={() => {
                                  onCancelAutoAdvance?.();
                                  SFX.tap();
                                  setExpandFullParagraph((v) => !v);
                                }}
                                className="text-[11px] font-semibold text-[var(--ink-muted)] hover:text-[var(--accent)] cursor-pointer whitespace-nowrap"
                              >
                                {expandFullParagraph ? 'Thu gọn câu' : 'Xem cả đoạn'}
                              </button>
                            )}
                          </div>
                          <AnimatePresence mode="wait" initial={false}>
                            {expandFullParagraph ? (
                              <motion.p
                                key="full"
                                initial={{ opacity: 0, y: 4 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -3 }}
                                transition={{ duration: 0.16 }}
                                className="m-0 text-xs sm:text-[13px] leading-relaxed text-[var(--ink)]"
                                dangerouslySetInnerHTML={{ __html: citation.fullParagraphHtml }}
                              />
                            ) : (
                              <motion.p
                                key="sentence"
                                initial={{ opacity: 0, y: 4 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -3 }}
                                transition={{ duration: 0.16 }}
                                className="m-0 text-xs sm:text-[13px] leading-relaxed text-[var(--ink)]"
                              >
                                “<mark className="ev-cite">{citation.citedSentence}</mark>”
                              </motion.p>
                            )}
                          </AnimatePresence>
                        </div>
                      )}

                      <div className="text-[var(--ink)]">
                        <strong className="font-bold">Giải thích: </strong>
                        <span
                          dangerouslySetInnerHTML={{ __html: formatGapHint(qItem.explain) }}
                        />
                      </div>

                      {ansRec.ok && autoAdvancing && (
                        <div className="pt-1 space-y-1.5">
                          <div className="flex items-center justify-between text-[11px] font-semibold text-emerald-700 dark:text-emerald-300">
                            <span>Tự động chuyển sang câu tiếp theo…</span>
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

                      {solvedAll && vocabReadyCount > 0 && (
                        <div className="pt-2.5 border-t border-[var(--line)] flex flex-wrap items-center justify-between gap-2">
                          <span className="text-xs font-bold inline-flex items-center gap-1.5 text-[var(--ink)]">
                            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                            Bạn đã lưu {vocabReadyCount} từ để luyện!
                          </span>
                          <button
                            type="button"
                            onClick={() => {
                              SFX.pop();
                              onOpenVocabPractice();
                            }}
                            className="min-h-[36px] px-3.5 py-1 rounded-full bg-[var(--accent)] text-white text-xs font-bold cursor-pointer whitespace-nowrap"
                          >
                            Luyện từ ngay
                          </button>
                        </div>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            </AnimatePresence>
          </div>
        </section>
      </div>
    </div>
  );
}
