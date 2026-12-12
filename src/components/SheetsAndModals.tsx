import { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  AlertCircle,
  BookMarked,
  BookOpen,
  Check,
  Cloud,
  CloudCheck,
  Download,
  ExternalLink,
  Flame,
  Globe,
  Info,
  LogIn,
  LogOut,
  Moon,
  Plus,
  RefreshCw,
  RotateCcw,
  Search,
  Sparkles,
  Sun,
  Trash2,
  Upload,
  Volume2,
  VolumeX,
  X,
  Zap,
} from 'lucide-react';
import { AI_DICT } from '../data/dictionary';
import { STAGES } from '../data/curriculum';
import {
  analyzeWordMorphology,
  findWordInCourse,
  getContextualDictChips,
  resolveAiDictEntry,
  translatePhraseOffline,
} from '../utils/ieltsEngine';
import { SFX, speakEnglish } from '../utils/sfx';
import type {
  AppState,
  BandGoal,
  CourseStats,
  KeywordItem,
  SavedVocabItem,
  Stage,
  ThemeMode,
} from '../types/ielts';

/* ==================== SHARED MODAL SHELL ==================== */
interface SheetShellProps {
  open: boolean;
  title: string;
  onClose: () => void;
  children: React.ReactNode;
}

function SheetShell({ open, title, onClose, children }: SheetShellProps) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={title}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4"
        >
          <motion.div
            initial={{ opacity: 0, y: 28, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.985 }}
            transition={{ type: 'spring', stiffness: 420, damping: 34, mass: 0.85 }}
            className="w-full sm:max-w-xl max-h-[86dvh] flex flex-col overflow-hidden rounded-t-3xl sm:rounded-3xl bg-[var(--surface)] border border-[var(--line)] shadow-2xl"
          >
            {/* Mobile Drag Handle */}
            <div className="sm:hidden pt-2.5 pb-1 flex justify-center shrink-0">
              <div className="w-10 h-1.5 rounded-full bg-[var(--ink-muted)]/25" />
            </div>

            <div className="px-5 py-3.5 border-b border-[var(--line)] flex items-center justify-between gap-3 shrink-0">
              <h2 className="font-display text-base sm:text-lg font-extrabold text-[var(--ink)] truncate">
                {title}
              </h2>
              <button
                type="button"
                onClick={onClose}
                aria-label="Đóng hộp thoại"
                className="min-h-[38px] min-w-[38px] inline-flex items-center justify-center rounded-full bg-[var(--surface-sub)] text-[var(--ink-muted)] hover:text-[var(--ink)] cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-1 min-h-0 overflow-y-auto thin-scroll px-5 pt-4 pb-[max(28px,env(safe-area-inset-bottom))] space-y-4">
              {children}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ==================== 1. STAGE ROADMAP & GLOBAL MISTAKE SHEET ==================== */
interface StagesSheetProps {
  open: boolean;
  onClose: () => void;
  state: AppState;
  stats: CourseStats;
  onSelectStage: (stageId: string) => void;
  onJumpWrongQuestion: (stageId: string, cardIdx: number, qIdx: number) => void;
}

export function StagesSheet({
  open,
  onClose,
  state,
  stats,
  onSelectStage,
  onJumpWrongQuestion,
}: StagesSheetProps) {
  const [tab, setTab] = useState<'roadmap' | 'mistakes'>('roadmap');
  const [roadmapFilter, setRoadmapFilter] = useState<'all' | 'core' | 'extra'>('all');

  const practicePassageCount = useMemo(
    () => STAGES.filter((st) => st.cards.some((c) => c.type === 'practice')).length,
    []
  );
  const extraStageCount = useMemo(
    () => STAGES.filter((st) => st.region.includes('Kho đề')).length,
    []
  );

  const regions = useMemo(() => {
    const filtered = STAGES.filter((st) => {
      if (roadmapFilter === 'extra') return st.region.includes('Kho đề');
      if (roadmapFilter === 'core') return !st.region.includes('Kho đề');
      return true;
    });
    const map = new Map<string, Stage[]>();
    for (const st of filtered) {
      const list = map.get(st.region) || [];
      list.push(st);
      map.set(st.region, list);
    }
    return [...map.entries()];
  }, [roadmapFilter]);

  return (
    <SheetShell open={open} title={`Lộ trình ${STAGES.length} chặng & Năng lực`} onClose={onClose}>
      {/* Compact Course Stats Strip (Band · Accuracy · Day Streak · Answer Streak) */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        <div className="p-3 rounded-2xl bg-[var(--surface-sub)] border border-[var(--line)] text-center">
          <div className="text-[11px] font-medium text-[var(--ink-muted)]">Band ước tính</div>
          <div className="font-display font-mono-num text-xl font-bold text-[var(--accent)]">
            {stats.estimatedBand}
          </div>
        </div>
        <div className="p-3 rounded-2xl bg-[var(--surface-sub)] border border-[var(--line)] text-center">
          <div className="text-[11px] font-medium text-[var(--ink-muted)]">Độ chính xác</div>
          <div className="font-display font-mono-num text-xl font-bold text-emerald-600 dark:text-emerald-400">
            {stats.attemptedPracticeQuestions ? `${stats.accuracyPct}%` : '—'}
          </div>
        </div>
        <div className="p-3 rounded-2xl bg-[var(--surface-sub)] border border-[var(--line)] text-center">
          <div className="text-[11px] font-medium text-[var(--ink-muted)] inline-flex items-center justify-center gap-1">
            <Flame className="w-3 h-3 text-amber-500" />
            Ngày liên tiếp
          </div>
          <div className="font-display font-mono-num text-xl font-bold text-[var(--ink)]">
            {state.streak}
          </div>
        </div>
        <div className="p-3 rounded-2xl bg-[var(--surface-sub)] border border-[var(--line)] text-center">
          <div className="text-[11px] font-medium text-[var(--ink-muted)] inline-flex items-center justify-center gap-1">
            <Zap className="w-3 h-3 text-amber-500" />
            Kỷ lục đúng
          </div>
          <div className="font-display font-mono-num text-xl font-bold text-[var(--ink)]">
            {state.bestCombo}
          </div>
        </div>
      </div>

      {/* Tab Switcher */}
      <div className="grid grid-cols-2 p-1 rounded-2xl bg-[var(--surface-sub)] border border-[var(--line)]">
        <button
          type="button"
          onClick={() => {
            SFX.tap();
            setTab('roadmap');
          }}
          className={`relative min-h-[40px] rounded-xl text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
            tab === 'roadmap' ? 'text-[var(--ink)]' : 'text-[var(--ink-muted)]'
          }`}
        >
          {tab === 'roadmap' && (
            <motion.span
              layoutId="stagesSheetTab"
              transition={{ type: 'spring', stiffness: 460, damping: 34 }}
              className="absolute inset-0 rounded-xl bg-[var(--surface)] shadow-sm"
            />
          )}
          <span className="relative z-10">
            {STAGES.length} Chặng ({stats.completedStageCount}/{stats.totalStages})
          </span>
        </button>
        <button
          type="button"
          onClick={() => {
            SFX.tap();
            setTab('mistakes');
          }}
          className={`relative min-h-[40px] rounded-xl text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
            tab === 'mistakes' ? 'text-[var(--ink)]' : 'text-[var(--ink-muted)]'
          }`}
        >
          {tab === 'mistakes' && (
            <motion.span
              layoutId="stagesSheetTab"
              transition={{ type: 'spring', stiffness: 460, damping: 34 }}
              className="absolute inset-0 rounded-xl bg-[var(--surface)] shadow-sm"
            />
          )}
          <span className="relative z-10">Ôn câu sai ({stats.wrongQuestions.length})</span>
        </button>
      </div>

      {tab === 'roadmap' ? (
        <div className="space-y-4">
          <div className="grid grid-cols-3 gap-1 p-1 rounded-xl bg-[var(--surface-sub)] border border-[var(--line)]">
            {[
              { id: 'all' as const, label: `Tất cả (${STAGES.length})` },
              { id: 'core' as const, label: `Giáo trình (${STAGES.length - extraStageCount})` },
              { id: 'extra' as const, label: `Kho đề (${extraStageCount})` },
            ].map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => {
                  SFX.tap();
                  setRoadmapFilter(f.id);
                }}
                className={`min-h-[34px] px-2 rounded-lg text-[11px] sm:text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
                  roadmapFilter === f.id
                    ? 'bg-[var(--surface)] text-[var(--accent)] shadow-sm'
                    : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          {regions.map(([regionName, stages]) => (
            <div key={regionName} className="space-y-2">
              <div className="text-xs font-bold text-[var(--ink-muted)] px-1">{regionName}</div>
              <div className="space-y-1.5">
                {stages.map((st) => {
                  const isActive = st.id === state.stageId;
                  const isDone = state.completedStages.includes(st.id);
                  const practiceCard = st.cards.find((c) => c.type === 'practice');
                  const qCount = practiceCard && practiceCard.type === 'practice' ? practiceCard.questions.length : 0;
                  const solved =
                    practiceCard && practiceCard.type === 'practice'
                      ? practiceCard.questions.filter((q) => state.answers[q.id]?.ok).length
                      : 0;

                  return (
                    <button
                      key={st.id}
                      type="button"
                      onClick={() => {
                        SFX.pop();
                        onSelectStage(st.id);
                        onClose();
                      }}
                      className={`w-full min-h-[54px] px-3.5 py-2.5 rounded-2xl border text-left flex items-center justify-between gap-3 transition-all cursor-pointer ${
                        isActive
                          ? 'bg-[var(--accent)]/10 border-[var(--accent)]'
                          : 'bg-[var(--surface-sub)] border-transparent hover:border-[var(--line)]'
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="text-lg shrink-0" aria-hidden="true">
                          {st.icon}
                        </span>
                        <div className="min-w-0">
                          <div className="text-sm font-bold text-[var(--ink)] truncate">
                            {st.title}
                          </div>
                          <div className="text-[11px] text-[var(--ink-muted)] font-mono-num">
                            {st.cards.length} thẻ
                            {qCount > 0 ? ` · Bài đọc ${solved}/${qCount}` : ''}
                          </div>
                        </div>
                      </div>

                      <div className="shrink-0">
                        {isDone ? (
                          <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
                            <Check className="w-3.5 h-3.5" />
                          </span>
                        ) : isActive ? (
                          <span className="text-xs font-extrabold text-[var(--accent)]">Đang học</span>
                        ) : null}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="space-y-2.5">
          {stats.wrongQuestions.length === 0 ? (
            <div className="py-10 text-center space-y-2">
              <Sparkles className="w-7 h-7 text-emerald-500 mx-auto" />
              <div className="font-bold text-sm text-[var(--ink)]">
                Chưa có câu sai nào cần ôn!
              </div>
              <p className="text-xs text-[var(--ink-muted)] max-w-xs mx-auto">
                Mọi câu trả lời chưa đúng trong {practicePassageCount} bài Reading sẽ tự động gom về đây để bạn luyện
                lại siêu nhanh.
              </p>
            </div>
          ) : (
            stats.wrongQuestions.map((item) => (
              <div
                key={item.question.id}
                className="p-3.5 rounded-2xl bg-[var(--surface-sub)] border border-[var(--line)] flex items-center justify-between gap-3"
              >
                <div className="min-w-0 space-y-0.5">
                  <div className="text-xs font-bold text-[var(--ink-muted)] truncate">
                    {item.stageIcon} {item.stageTitle} · Câu {item.qIdx + 1}
                  </div>
                  <div className="text-xs text-[var(--ink)]">
                    Bạn chọn: <span className="text-red-500 font-semibold">{item.userVal}</span> ·
                    Chuẩn: <strong className="text-emerald-600 dark:text-emerald-400">{item.question.ans[0]}</strong>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    SFX.pop();
                    onJumpWrongQuestion(item.stageId, item.cardIdx, item.qIdx);
                    onClose();
                  }}
                  className="min-h-[38px] px-3.5 rounded-full bg-[var(--accent)] text-white text-xs font-bold cursor-pointer shrink-0 whitespace-nowrap"
                >
                  Sửa ngay
                </button>
              </div>
            ))
          )}
        </div>
      )}
    </SheetShell>
  );
}

/* ==================== 2. OFFLINE AI DICTIONARY MODAL ==================== */
interface DictModalProps {
  open: boolean;
  onClose: () => void;
  initialQuery: string;
  stage: Stage;
  cardIdx: number;
  savedVocab: SavedVocabItem[];
  onSaveVocab: (word: string, info: { ipa: string; pos: string; vi: string; para: string[]; note: string }) => void;
  onSaveKeyword: (item: KeywordItem) => void;
}

export function DictModal({
  open,
  onClose,
  initialQuery,
  stage,
  cardIdx,
  savedVocab,
  onSaveVocab,
  onSaveKeyword,
}: DictModalProps) {
  const chips = useMemo(() => getContextualDictChips(stage, cardIdx), [stage, cardIdx]);
  const [query, setQuery] = useState(initialQuery || chips[0]);
  const [onlineDef, setOnlineDef] = useState<{
    loading: boolean;
    error?: string;
    phonetic?: string;
    pos?: string;
    definition?: string;
    example?: string;
  } | null>(null);
  const [savedKwNotice, setSavedKwNotice] = useState(false);

  useEffect(() => {
    if (open) {
      setQuery(initialQuery || chips[0]);
      setOnlineDef(null);
      setSavedKwNotice(false);
    }
  }, [open, initialQuery, chips]);

  const trimmed = query.trim();
  const resolved = useMemo(() => (trimmed ? resolveAiDictEntry(trimmed, true) : null), [trimmed]);
  const phrasePieces = useMemo(
    () => (!resolved && trimmed ? translatePhraseOffline(trimmed) : []),
    [resolved, trimmed]
  );
  const morph = useMemo(() => (trimmed ? analyzeWordMorphology(trimmed) : null), [trimmed]);
  const courseHits = useMemo(() => (trimmed ? findWordInCourse(trimmed) : []), [trimmed]);

  const activeWord = resolved?.key || trimmed;
  const isSavedInVocab = savedVocab.some((v) => v.word.toLowerCase() === activeWord.toLowerCase());

  const handleFetchOnline = async () => {
    const cleanWord = activeWord.split(/\s+/)[0].replace(/[^a-zA-Z-]/g, '');
    if (!cleanWord) return;
    SFX.tap();
    setOnlineDef({ loading: true });
    try {
      const res = await fetch(
        `https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(cleanWord)}`
      );
      if (!res.ok) throw new Error('not-found');
      const data = await res.json();
      const first = data[0];
      const meaning = first?.meanings?.[0];
      const def = meaning?.definitions?.[0];
      if (!def) throw new Error('empty');
      setOnlineDef({
        loading: false,
        phonetic: first.phonetic || '',
        pos: meaning.partOfSpeech || '',
        definition: def.definition,
        example: def.example,
      });
    } catch {
      setOnlineDef({
        loading: false,
        error: 'Không kết nối được từ điển Anh–Anh mở rộng lúc này — bạn vẫn dùng trọn vẹn kho offline bên trên nhé!',
      });
    }
  };

  return (
    <SheetShell open={open} title="Từ điển AI · Giải mã & Paraphrase IELTS" onClose={onClose}>
      <div className="flex items-center justify-between text-xs text-[var(--ink-muted)]">
        <span className="font-mono-num">Kho offline {Object.keys(AI_DICT).length} từ</span>
        <span className="font-mono-num">Đã lưu: {savedVocab.length} từ</span>
      </div>

      {/* Search Bar */}
      <div className="flex gap-2">
        <div className="relative flex-1 min-w-0">
          <Search className="w-4 h-4 text-[var(--ink-muted)] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            aria-label="Nhập từ hoặc cụm tiếng Anh cần tra"
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setOnlineDef(null);
              setSavedKwNotice(false);
            }}
            placeholder="Nhập từ tiếng Anh cần giải mã..."
            className="w-full min-h-[46px] pl-10 pr-4 rounded-2xl bg-[var(--surface-sub)] border border-[var(--line)] focus:border-[var(--accent)] focus:outline-none text-sm text-[var(--ink)]"
          />
        </div>
      </div>

      {/* Contextual Word Chips */}
      <div className="flex flex-wrap items-center gap-1.5">
        <span className="text-[11px] font-bold text-[var(--ink-muted)] mr-1">Gợi ý bài này:</span>
        {chips.map((w) => (
          <button
            key={w}
            type="button"
            onClick={() => {
              SFX.tap();
              setQuery(w);
              setOnlineDef(null);
              setSavedKwNotice(false);
            }}
            className={`min-h-[32px] px-3 rounded-full text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
              query.toLowerCase() === w.toLowerCase()
                ? 'bg-[var(--accent)] text-white'
                : 'bg-[var(--surface-sub)] text-[var(--ink)] hover:border-[var(--accent)] border border-[var(--line)]'
            }`}
          >
            {w}
          </button>
        ))}
      </div>

      {/* Lookup Results */}
      {trimmed && (
        <div className="space-y-3">
          {resolved ? (
            <div className="p-4 rounded-2xl bg-[var(--surface-sub)] border border-[var(--line)] space-y-3">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="flex items-baseline gap-2 flex-wrap">
                    <span className="font-display text-xl font-black text-[var(--accent)]">
                      {resolved.key}
                    </span>
                    <span className="font-mono-num text-xs text-[var(--ink-muted)]">
                      {resolved.entry.ipa}
                    </span>
                    <span className="text-xs font-semibold text-[var(--ink-muted)]">
                      · {resolved.entry.pos}
                    </span>
                  </div>
                  {!resolved.exact && (
                    <div className="text-[11px] text-amber-600 dark:text-amber-400 font-medium mt-0.5">
                      Gợi ý gần nhất cho “{trimmed}”
                    </div>
                  )}
                </div>

                <div className="flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    onClick={() => speakEnglish(resolved.key, 0.8)}
                    aria-label={`Phát âm ${resolved.key}`}
                    className="min-h-[36px] px-2.5 rounded-xl bg-[var(--surface)] border border-[var(--line)] text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
                  >
                    <Volume2 className="w-3.5 h-3.5 text-[var(--accent)]" />
                    0.8x
                  </button>
                </div>
              </div>

              <div className="text-sm sm:text-[15px] font-bold text-[var(--ink)]">
                {resolved.entry.vi}
              </div>

              {resolved.entry.para.length > 0 && (
                <div className="text-xs text-[var(--ink-muted)] space-y-1">
                  <div className="font-bold text-[var(--ink)]">Paraphrase hay gặp trong IELTS:</div>
                  <div className="flex flex-wrap gap-1.5">
                    {resolved.entry.para.map((p) => (
                      <button
                        key={p}
                        type="button"
                        onClick={() => {
                          SFX.tap();
                          setQuery(p);
                        }}
                        className="px-2.5 py-1 rounded-lg bg-[var(--surface)] border border-[var(--line)] hover:border-[var(--accent)] text-xs font-semibold text-[var(--ink)] cursor-pointer"
                      >
                        {p}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {resolved.entry.note && (
                <div className="text-xs text-[var(--ink-muted)] leading-relaxed pt-1 border-t border-[var(--line)]">
                  <strong className="text-[var(--ink)]">Ghi chú giáo trình:</strong>{' '}
                  {resolved.entry.note}
                </div>
              )}

              {/* Actions: Save to Vocab / Save to Keyword Table / Online Dict */}
              <div className="flex flex-wrap items-center gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => {
                    SFX.success(1);
                    onSaveVocab(resolved.key, resolved.entry);
                  }}
                  className={`inline-flex items-center gap-1.5 min-h-[38px] px-3.5 rounded-full text-xs font-bold cursor-pointer whitespace-nowrap ${
                    isSavedInVocab
                      ? 'bg-emerald-500/15 border border-emerald-500/40 text-emerald-700 dark:text-emerald-300'
                      : 'bg-[var(--accent)] text-white'
                  }`}
                >
                  <BookMarked className="w-3.5 h-3.5" />
                  {isSavedInVocab ? 'Đã lưu luyện từ' : 'Lưu vào sổ từ vựng'}
                </button>

                {resolved.entry.para.length > 0 && (
                  <button
                    type="button"
                    onClick={() => {
                      SFX.pop();
                      onSaveKeyword({
                        q: stage.title,
                        kq: resolved.key,
                        kt: resolved.entry.para.slice(0, 2).join(' / '),
                      });
                      setSavedKwNotice(true);
                    }}
                    className="inline-flex items-center gap-1.5 min-h-[38px] px-3.5 rounded-full bg-[var(--surface)] border border-[var(--line)] text-xs font-bold text-[var(--ink)] cursor-pointer whitespace-nowrap"
                  >
                    <Plus className="w-3.5 h-3.5 text-[var(--accent)]" />
                    {savedKwNotice ? 'Đã lưu Keyword Table' : 'Thêm Keyword Table'}
                  </button>
                )}

                <button
                  type="button"
                  onClick={handleFetchOnline}
                  className="inline-flex items-center gap-1.5 min-h-[38px] px-3.5 rounded-full bg-[var(--surface)] border border-[var(--line)] text-xs font-bold text-[var(--ink-muted)] hover:text-[var(--ink)] cursor-pointer whitespace-nowrap"
                >
                  <Globe className="w-3.5 h-3.5" />
                  Mở rộng Anh–Anh
                </button>
              </div>
            </div>
          ) : phrasePieces.length > 0 ? (
            <div className="p-4 rounded-2xl bg-[var(--surface-sub)] border border-[var(--line)] space-y-2">
              <div className="text-xs font-bold text-[var(--accent)]">
                Giải mã từng từ trong cụm “{trimmed}”:
              </div>
              <div className="space-y-1.5 text-sm">
                {phrasePieces.map((p, i) => (
                  <div key={i}>
                    <strong className="text-[var(--ink)]">{p.token}</strong> ({p.key}) →{' '}
                    <span className="text-[var(--ink-muted)]">{p.vi}</span>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="p-4 rounded-2xl bg-[var(--surface-sub)] border border-[var(--line)] space-y-2.5 text-sm">
              <div className="font-bold text-[var(--ink)]">
                Chưa có “{trimmed}” trong kho offline 1.083 từ.
              </div>
              <button
                type="button"
                onClick={handleFetchOnline}
                className="inline-flex items-center gap-1.5 min-h-[38px] px-4 rounded-full bg-[var(--accent)] text-white text-xs font-bold cursor-pointer"
              >
                <Globe className="w-3.5 h-3.5" />
                Tra từ điển Anh–Anh trực tuyến
              </button>
            </div>
          )}

          {/* Morphology Breakdown */}
          {morph && (morph.prefix || morph.suffix) && (
            <div className="p-3.5 rounded-2xl bg-[var(--surface-sub)] border border-[var(--line)] text-xs space-y-1.5">
              <div className="font-bold text-[var(--ink)]">Phân tích cấu tạo từ (Mẹo đoán nghĩa):</div>
              {morph.prefix && (
                <div className="text-[var(--ink-muted)]">
                  Tiền tố <strong className="text-[var(--accent)]">{morph.prefix.p}-</strong>:{' '}
                  {morph.prefix.m}
                </div>
              )}
              {morph.suffix && (
                <div className="text-[var(--ink-muted)]">
                  Hậu tố <strong className="text-[var(--accent)]">-{morph.suffix.s}</strong>:{' '}
                  {morph.suffix.pos} · {morph.suffix.hint}
                </div>
              )}
            </div>
          )}

          {/* Course Occurrences */}
          {courseHits.length > 0 && (
            <div className="p-3.5 rounded-2xl bg-[var(--surface-sub)] border border-[var(--line)] text-xs space-y-2">
              <div className="font-bold text-[var(--ink)] flex items-center gap-1.5">
                <BookOpen className="w-3.5 h-3.5 text-[var(--accent)]" />
                Xuất hiện trong bài đọc khóa học:
              </div>
              {courseHits.map((hit, i) => (
                <div key={i} className="space-y-0.5 text-[var(--ink-muted)]">
                  <div className="font-semibold text-[var(--ink)]">{hit.stageTitle}</div>
                  <div className="italic leading-relaxed">{hit.snippet}</div>
                </div>
              ))}
            </div>
          )}

          {/* Online Dictionary Expansion Result */}
          {onlineDef && (
            <div className="p-3.5 rounded-2xl bg-[var(--surface-sub)] border border-[var(--line)] text-xs space-y-1.5">
              {onlineDef.loading ? (
                <div className="text-[var(--ink-muted)]">Đang tra từ điển Anh–Anh mở rộng...</div>
              ) : onlineDef.error ? (
                <div className="text-[var(--ink-muted)]">{onlineDef.error}</div>
              ) : (
                <>
                  <div className="font-bold text-[var(--accent)]">
                    Mở rộng Anh–Anh {onlineDef.phonetic ? `(${onlineDef.phonetic})` : ''} ·{' '}
                    <em>{onlineDef.pos}</em>
                  </div>
                  <div className="text-[var(--ink)]">
                    <strong>Definition:</strong> {onlineDef.definition}
                  </div>
                  {onlineDef.example && (
                    <div className="text-[var(--ink-muted)]">
                      <strong>Example:</strong> “{onlineDef.example}”
                    </div>
                  )}
                </>
              )}
            </div>
          )}
        </div>
      )}
    </SheetShell>
  );
}

/* ==================== 3. SETTINGS, GOOGLE ACCOUNT, KEYWORD TABLE & BACKUP SHEET ==================== */
export interface CloudUserInfo {
  uid: string;
  displayName: string | null;
  email: string | null;
  photoURL: string | null;
}

interface SettingsSheetProps {
  open: boolean;
  onClose: () => void;
  state: AppState;
  user: CloudUserInfo | null;
  authBusy: boolean;
  syncStatus: 'idle' | 'syncing' | 'synced' | 'error';
  onGoogleSignIn: () => void;
  onGoogleSignOut: () => void;
  onSyncNow: () => void;
  onToggleSound: () => void;
  onToggleTips: () => void;
  onSetTheme: (theme: ThemeMode) => void;
  onSetBandGoal: (goal: BandGoal) => void;
  onAddKeyword: (item: KeywordItem) => void;
  onDeleteKeyword: (idx: number) => void;
  onExportJSON: () => void;
  onImportJSON: (file: File) => void;
  onResetAll: () => void;
}

export function SettingsSheet({
  open,
  onClose,
  state,
  user,
  authBusy,
  syncStatus,
  onGoogleSignIn,
  onGoogleSignOut,
  onSyncNow,
  onToggleSound,
  onToggleTips,
  onSetTheme,
  onSetBandGoal,
  onAddKeyword,
  onDeleteKeyword,
  onExportJSON,
  onImportJSON,
  onResetAll,
}: SettingsSheetProps) {
  const [kwQ, setKwQ] = useState('');
  const [kwKq, setKwKq] = useState('');
  const [kwKt, setKwKt] = useState('');
  const [confirmReset, setConfirmReset] = useState(false);
  const [avatarBroken, setAvatarBroken] = useState(false);

  useEffect(() => {
    setAvatarBroken(false);
  }, [user?.photoURL]);

  const handleAddKw = (e: React.FormEvent) => {
    e.preventDefault();
    if (!kwKq.trim() || !kwKt.trim()) return;
    SFX.success(1);
    onAddKeyword({
      q: kwQ.trim() || 'Ghi chú',
      kq: kwKq.trim(),
      kt: kwKt.trim(),
    });
    setKwQ('');
    setKwKq('');
    setKwKt('');
  };

  const userInitial = (user?.displayName || user?.email || 'U').trim().charAt(0).toUpperCase();

  return (
    <SheetShell open={open} title="Tài khoản, Cài đặt & Sổ tay" onClose={onClose}>
      {/* Google Account Cloud Sync */}
      <div className="p-4 rounded-2xl bg-[var(--surface-sub)] border border-[var(--line)] space-y-3 text-sm">
        <div className="flex items-center justify-between gap-2">
          <div className="inline-flex items-center gap-2 font-bold text-[var(--ink)]">
            {syncStatus === 'synced' && user ? (
              <CloudCheck className="w-4 h-4 text-emerald-500" />
            ) : (
              <Cloud className="w-4 h-4 text-[var(--accent)]" />
            )}
            <span>Đồng bộ tài khoản Google</span>
          </div>
          {user && (
            <span className="text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
              {syncStatus === 'syncing'
                ? 'Đang đồng bộ…'
                : syncStatus === 'error'
                ? 'Chưa đồng bộ'
                : 'Đã đồng bộ'}
            </span>
          )}
        </div>

        {user ? (
          <div className="space-y-3">
            <div className="flex items-center gap-3 p-2.5 rounded-xl bg-[var(--surface)] border border-[var(--line)]">
              {user.photoURL && !avatarBroken ? (
                <img
                  src={user.photoURL}
                  alt={user.displayName || 'Ảnh đại diện Google'}
                  referrerPolicy="no-referrer"
                  onError={() => setAvatarBroken(true)}
                  className="w-10 h-10 rounded-full object-cover shrink-0 border border-[var(--line)]"
                />
              ) : (
                <div className="w-10 h-10 rounded-full bg-[var(--accent)]/15 text-[var(--accent)] font-bold text-sm flex items-center justify-center shrink-0">
                  {userInitial}
                </div>
              )}
              <div className="min-w-0 flex-1">
                <div className="font-bold text-sm text-[var(--ink)] truncate">
                  {user.displayName || 'Học viên IELTS'}
                </div>
                <div className="text-xs text-[var(--ink-muted)] truncate">{user.email}</div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                disabled={authBusy || syncStatus === 'syncing'}
                onClick={() => {
                  SFX.tap();
                  onSyncNow();
                }}
                className="inline-flex items-center gap-1.5 min-h-[38px] px-3.5 rounded-full bg-[var(--accent)]/12 text-[var(--accent)] text-xs font-bold cursor-pointer disabled:opacity-50 whitespace-nowrap"
              >
                <RefreshCw
                  className={`w-3.5 h-3.5 ${syncStatus === 'syncing' ? 'animate-spin' : ''}`}
                />
                Đồng bộ ngay
              </button>
              <button
                type="button"
                disabled={authBusy}
                onClick={() => {
                  SFX.pop();
                  onGoogleSignOut();
                }}
                className="inline-flex items-center gap-1.5 min-h-[38px] px-3.5 rounded-full bg-[var(--surface)] border border-[var(--line)] text-xs font-bold text-[var(--ink-muted)] hover:text-red-500 cursor-pointer ml-auto whitespace-nowrap"
              >
                <LogOut className="w-3.5 h-3.5" />
                Đăng xuất
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-3">
            <p className="text-xs text-[var(--ink-muted)] leading-relaxed">
              Đăng nhập Google để tự động lưu tiến độ {STAGES.length} chặng, chuỗi ngày học, từ vựng đã lưu và
              phần highlight bài đọc trên mọi thiết bị.
            </p>
            <button
              type="button"
              disabled={authBusy}
              onClick={() => {
                SFX.pop();
                onGoogleSignIn();
              }}
              className="w-full min-h-[44px] px-4 rounded-2xl bg-[var(--accent)] text-white text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-2 shadow-sm cursor-pointer disabled:opacity-60"
            >
              <LogIn className="w-4 h-4" />
              {authBusy ? 'Đang kết nối Google…' : 'Đăng nhập bằng Google'}
            </button>
          </div>
        )}
      </div>

      {/* Theme + Sound + Tips + Band Goal */}
      <div className="p-4 rounded-2xl bg-[var(--surface-sub)] border border-[var(--line)] space-y-3.5 text-sm">
        <div className="flex items-center justify-between gap-3">
          <div>
            <div className="font-bold text-[var(--ink)]">Giao diện hiển thị</div>
            <div className="text-xs text-[var(--ink-muted)]">Sáng dịu mắt hoặc Tối tập trung ban đêm</div>
          </div>
          <div className="inline-flex p-1 rounded-xl bg-[var(--surface)] border border-[var(--line)]">
            <button
              type="button"
              onClick={() => {
                SFX.tap();
                onSetTheme('light');
              }}
              aria-label="Chế độ sáng"
              className={`min-h-[34px] px-3 rounded-lg text-xs font-bold inline-flex items-center gap-1 cursor-pointer ${
                state.theme === 'light'
                  ? 'bg-[var(--accent)] text-white'
                  : 'text-[var(--ink-muted)]'
              }`}
            >
              <Sun className="w-3.5 h-3.5" />
              Sáng
            </button>
            <button
              type="button"
              onClick={() => {
                SFX.tap();
                onSetTheme('dark');
              }}
              aria-label="Chế độ tối"
              className={`min-h-[34px] px-3 rounded-lg text-xs font-bold inline-flex items-center gap-1 cursor-pointer ${
                state.theme === 'dark'
                  ? 'bg-[var(--accent)] text-white'
                  : 'text-[var(--ink-muted)]'
              }`}
            >
              <Moon className="w-3.5 h-3.5" />
              Tối
            </button>
          </div>
        </div>

        <div className="flex items-center justify-between gap-3 pt-3 border-t border-[var(--line)]">
          <div>
            <div className="font-bold text-[var(--ink)]">Hiệu ứng âm thanh SFX</div>
            <div className="text-xs text-[var(--ink-muted)]">Phản hồi âm thanh khi bấm, đúng/sai & chuỗi đúng</div>
          </div>
          <button
            type="button"
            onClick={onToggleSound}
            className={`min-h-[38px] px-3.5 rounded-full text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap ${
              state.sound
                ? 'bg-[var(--accent)] text-white'
                : 'bg-[var(--surface)] border border-[var(--line)] text-[var(--ink-muted)]'
            }`}
          >
            {state.sound ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
            {state.sound ? 'Đang bật' : 'Đang tắt'}
          </button>
        </div>

        <div className="flex items-center justify-between gap-3 pt-3 border-t border-[var(--line)]">
          <div>
            <div className="font-bold text-[var(--ink)]">Hiển thị mẹo hướng dẫn</div>
            <div className="text-xs text-[var(--ink-muted)]">Tắt để tối ưu diện tích đọc bài & làm câu hỏi</div>
          </div>
          <button
            type="button"
            onClick={() => {
              SFX.tap();
              onToggleTips();
            }}
            className={`min-h-[38px] px-3.5 rounded-full text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap ${
              state.showTips
                ? 'bg-[var(--accent)] text-white'
                : 'bg-[var(--surface)] border border-[var(--line)] text-[var(--ink-muted)]'
            }`}
          >
            <Info className="w-3.5 h-3.5" />
            {state.showTips ? 'Đang hiện' : 'Đang ẩn'}
          </button>
        </div>

        <div className="flex items-center justify-between gap-3 pt-3 border-t border-[var(--line)]">
          <div>
            <div className="font-bold text-[var(--ink)]">Mục tiêu Band (chiến thuật giờ)</div>
            <div className="text-xs text-[var(--ink-muted)]">Tự căn đồng hồ làm bài theo mục tiêu</div>
          </div>
          <select
            aria-label="Chọn mục tiêu Band IELTS"
            value={state.bandGoal}
            onChange={(e) => {
              SFX.tap();
              onSetBandGoal(e.target.value as BandGoal);
            }}
            className="min-h-[38px] px-3 rounded-xl bg-[var(--surface)] border border-[var(--line)] text-xs font-bold text-[var(--ink)] cursor-pointer"
          >
            <option value="5.0-5.5">5.0–5.5 (25-25-10)</option>
            <option value="6.0-7.0">6.0–7.0 (20-20-20)</option>
            <option value="7.5+">7.5+ (15-20-25)</option>
          </select>
        </div>
      </div>

      {/* Keyword Table Notebook */}
      <div className="p-4 rounded-2xl bg-[var(--surface-sub)] border border-[var(--line)] space-y-3">
        <div className="font-bold text-sm text-[var(--ink)]">
          Sổ tay Keyword Table (Chương III tr. 337)
        </div>
        <form onSubmit={handleAddKw} className="space-y-2">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <input
              type="text"
              value={kwQ}
              onChange={(e) => setKwQ(e.target.value)}
              placeholder="Câu hỏi / Bài (VD: Q1)"
              className="w-full min-h-[40px] px-3 rounded-xl bg-[var(--surface)] border border-[var(--line)] text-xs text-[var(--ink)]"
            />
            <input
              type="text"
              value={kwKq}
              onChange={(e) => setKwKq(e.target.value)}
              placeholder="Từ khóa trong câu hỏi"
              className="w-full min-h-[40px] px-3 rounded-xl bg-[var(--surface)] border border-[var(--line)] text-xs text-[var(--ink)]"
            />
          </div>
          <div className="flex gap-2">
            <input
              type="text"
              value={kwKt}
              onChange={(e) => setKwKt(e.target.value)}
              placeholder="Paraphrase tương ứng trong bài đọc"
              className="flex-1 min-w-0 min-h-[40px] px-3 rounded-xl bg-[var(--surface)] border border-[var(--line)] text-xs text-[var(--ink)]"
            />
            <button
              type="submit"
              className="min-h-[40px] px-4 rounded-xl bg-[var(--accent)] text-white text-xs font-extrabold cursor-pointer shrink-0 whitespace-nowrap"
            >
              + Thêm
            </button>
          </div>
        </form>

        <div className="max-h-40 overflow-y-auto thin-scroll space-y-1.5">
          {state.keywords.map((kw, i) => (
            <div
              key={`${kw.kq}-${i}`}
              className="px-3 py-2 rounded-xl bg-[var(--surface)] border border-[var(--line)] flex items-center justify-between gap-2 text-xs"
            >
              <div className="min-w-0 break-words text-[var(--ink)]">
                <strong>{kw.q}:</strong> {kw.kq} ↔ <span className="hl-good">{kw.kt}</span>
              </div>
              <button
                type="button"
                onClick={() => {
                  SFX.pop();
                  onDeleteKeyword(i);
                }}
                aria-label={`Xóa từ khóa ${kw.kq}`}
                className="min-h-[32px] min-w-[32px] inline-flex items-center justify-center text-red-500 cursor-pointer shrink-0"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Backup & GitHub Repo Reference */}
      <div className="p-4 rounded-2xl bg-[var(--surface-sub)] border border-[var(--line)] space-y-3 text-xs">
        <div className="flex items-center justify-between gap-2">
          <span className="font-bold text-sm text-[var(--ink)]">Sao lưu & Kết nối nguồn</span>
          <a
            href="https://github.com/DanhHumanInterior/Danh-IELTS-Reading"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 text-[var(--accent)] font-bold hover:underline"
          >
            GitHub Repo
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>
        <p className="text-[var(--ink-muted)] leading-relaxed">
          Tiến độ tự động lưu trên trình duyệt. Bạn có thể xuất hoặc nhập file <code>.json</code> để
          đồng bộ giữa điện thoại, máy tính bảng và laptop.
        </p>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onExportJSON}
            className="inline-flex items-center gap-1.5 min-h-[38px] px-3.5 rounded-full bg-[var(--accent)]/12 text-[var(--accent)] font-bold cursor-pointer whitespace-nowrap"
          >
            <Download className="w-3.5 h-3.5" />
            Xuất .json
          </button>

          <label className="inline-flex items-center gap-1.5 min-h-[38px] px-3.5 rounded-full bg-[var(--surface)] border border-[var(--line)] text-[var(--ink)] font-bold cursor-pointer whitespace-nowrap">
            <Upload className="w-3.5 h-3.5" />
            Nhập .json
            <input
              type="file"
              accept=".json"
              className="hidden"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) onImportJSON(file);
                e.target.value = '';
              }}
            />
          </label>

          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="inline-flex items-center gap-1 min-h-[38px] px-3.5 rounded-full bg-red-500/10 text-red-600 dark:text-red-400 font-bold cursor-pointer ml-auto whitespace-nowrap"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Học lại từ đầu
            </button>
          ) : (
            <div className="flex items-center gap-1.5 ml-auto">
              <span className="text-red-500 font-bold inline-flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5" />
                Chắc chắn?
              </span>
              <button
                type="button"
                onClick={() => {
                  onResetAll();
                  setConfirmReset(false);
                  onClose();
                }}
                className="min-h-[34px] px-3 rounded-full bg-red-600 text-white font-bold cursor-pointer"
              >
                Xóa hết
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="min-h-[34px] px-3 rounded-full bg-[var(--surface)] border border-[var(--line)] text-[var(--ink)] font-bold cursor-pointer"
              >
                Hủy
              </button>
            </div>
          )}
        </div>
      </div>
    </SheetShell>
  );
}

/* ==================== 4. FLOATING HIGHLIGHT-TO-TRANSLATE POPOVER ==================== */
export interface SelectionPopState {
  word: string;
  ipa: string;
  pos: string;
  vi: string;
  para: string[];
  x: number;
  y: number;
}

interface SelectionPopoverProps {
  pop: SelectionPopState | null;
  onClose: () => void;
  onDiscard: (word: string) => void;
  onOpenFullDict: (word: string) => void;
}

export function SelectionPopover({
  pop,
  onClose,
  onDiscard,
  onOpenFullDict,
}: SelectionPopoverProps) {
  return (
    <AnimatePresence>
      {pop && (
        <motion.div
          initial={{ opacity: 0, y: 8, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 4, scale: 0.96 }}
          transition={{ duration: 0.16 }}
          style={{
            left: Math.max(12, Math.min(window.innerWidth - 332, pop.x - 160)),
            top: Math.max(68, Math.min(window.innerHeight - 210, pop.y + 12)),
          }}
          className="fixed z-40 w-[min(92vw,320px)] p-4 rounded-2xl bg-[var(--surface)] border border-[var(--line)] shadow-2xl space-y-2"
        >
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <div className="font-display text-base font-black text-[var(--accent)] truncate">
                {pop.word}
              </div>
              <div className="text-[11px] font-mono-num text-[var(--ink-muted)]">
                {[pop.ipa, pop.pos].filter(Boolean).join(' · ')}
              </div>
            </div>
            <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                onClick={() => speakEnglish(pop.word, 0.8)}
                aria-label="Nghe phát âm"
                className="min-h-[32px] min-w-[32px] inline-flex items-center justify-center rounded-lg bg-[var(--surface-sub)] text-[var(--accent)] cursor-pointer"
              >
                <Volume2 className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={onClose}
                aria-label="Đóng khung dịch nhanh"
                className="min-h-[32px] min-w-[32px] inline-flex items-center justify-center rounded-lg bg-[var(--surface-sub)] text-[var(--ink-muted)] cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <div className="text-sm font-bold text-[var(--ink)]">{pop.vi}</div>

          {pop.para.length > 0 && (
            <div className="text-[11px] text-[var(--ink-muted)]">
              Paraphrase: <strong className="text-[var(--ink)]">{pop.para.slice(0, 3).join(', ')}</strong>
            </div>
          )}

          <div className="pt-2 border-t border-[var(--line)] flex items-center justify-between gap-2 text-[11px]">
            <span className="text-emerald-600 dark:text-emerald-400 font-bold inline-flex items-center gap-1">
              <Check className="w-3 h-3" />
              Đã tự lưu luyện từ
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => onDiscard(pop.word)}
                className="text-[var(--ink-muted)] hover:text-red-500 font-semibold cursor-pointer"
              >
                Bỏ lưu
              </button>
              <button
                type="button"
                onClick={() => {
                  const w = pop.word;
                  onClose();
                  onOpenFullDict(w);
                }}
                className="text-[var(--accent)] font-bold hover:underline cursor-pointer"
              >
                Chi tiết
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
