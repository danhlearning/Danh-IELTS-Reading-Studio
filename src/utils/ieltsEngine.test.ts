import test from 'node:test';
import assert from 'node:assert/strict';
import {
  analyzeWordMorphology,
  bandFromCount,
  computeCourseStats,
  createDefaultState,
  evaluateAnswer,
  extractOptionKey,
  extractPassageCitation,
  findNextPracticeQuestionIndex,
  isValidEnglishSelection,
  levenshtein,
  mergeLocalAndCloudState,
  resolveAiDictEntry,
  touchStreak,
} from './ieltsEngine';
import { STAGES } from '../data/curriculum';
import type { PassageParagraph, PracticeQuestion } from '../types/ielts';

test('evaluateAnswer enforces TFNG vs YES/NO rule and exact match', () => {
  const q: PracticeQuestion = {
    id: 'd1_1',
    type: 'tfng',
    tfMode: 'TFNG',
    q: '1. Sylvia Earle lives in the USA.',
    ans: ['NOT GIVEN'],
    ev: 'd1_1',
    tip: 'Dạng 1',
    h1: '',
    h2: '',
    h3: '',
    explain: '',
  };

  assert.equal(evaluateAnswer({}, q, 'NOT GIVEN').ok, true);
  assert.equal(evaluateAnswer({}, q, 'not given').ok, true);

  const yesTrap = evaluateAnswer({}, q, 'YES');
  assert.equal(yesTrap.ok, false);
  assert.match(yesTrap.diag || '', /TRUE \/ FALSE \/ NOT GIVEN/);

  const empty = evaluateAnswer({}, q, '   ');
  assert.equal(empty.ok, false);
  assert.ok(empty.diag);
});

test('evaluateAnswer checks word limits, number exceptions, and Levenshtein spelling traps', () => {
  const q: PracticeQuestion = {
    id: 'd2_1',
    type: 'gap',
    q: 'Overall position: [[GAP]]',
    ans: ['third'],
    ev: 'd2_1',
    tip: 'Gap',
    h1: '',
    h2: '',
    h3: '',
    explain: '',
  };

  assert.equal(evaluateAnswer({ wordLimit: 1, allowNumber: true }, q, 'third').ok, true);
  assert.equal(evaluateAnswer({ wordLimit: 1, allowNumber: true }, q, 'Third').ok, true);

  const tooMany = evaluateAnswer({ wordLimit: 1, allowNumber: false }, q, 'third place');
  assert.equal(tooMany.ok, false);
  assert.match(tooMany.diag || '', /Vượt giới hạn từ/);

  const typo = evaluateAnswer({ wordLimit: 1, allowNumber: false }, q, 'thrid');
  assert.equal(typo.ok, false);
  assert.match(typo.diag || '', /sai chính tả/);
});

test('bandFromCount matches Academic and General Training IDP conversion tables', () => {
  assert.equal(bandFromCount(40, 'ac'), '9.0');
  assert.equal(bandFromCount(30, 'ac'), '7.0');
  assert.equal(bandFromCount(27, 'ac'), '6.5');
  assert.equal(bandFromCount(2, 'ac'), '< 2.5');

  assert.equal(bandFromCount(40, 'gt'), '9.0');
  assert.equal(bandFromCount(39, 'gt'), '8.5');
  assert.equal(bandFromCount(34, 'gt'), '7.0');
  assert.equal(bandFromCount(30, 'gt'), '6.0');
});

test('resolveAiDictEntry resolves exact, inflected, irregular, and fuzzy dictionary words', () => {
  const exact = resolveAiDictEntry('advocate');
  assert.ok(exact);
  assert.equal(exact.key, 'advocate');
  assert.equal(exact.exact, true);

  const inflected = resolveAiDictEntry('advocates');
  assert.ok(inflected);
  assert.equal(inflected.key, 'advocate');

  const fuzzy = resolveAiDictEntry('advocat');
  assert.ok(fuzzy);
  assert.equal(fuzzy.key, 'advocate');
  assert.equal(fuzzy.exact, false);
});

test('analyzeWordMorphology identifies IELTS prefixes and suffixes', () => {
  const res = analyzeWordMorphology('unprecedented');
  assert.ok(res.prefix);
  assert.equal(res.prefix.p, 'un');

  const res2 = analyzeWordMorphology('conservation');
  assert.ok(res2.suffix);
  assert.equal(res2.suffix.s, 'tion');
});

test('touchStreak increments consecutive days and resets after gap', () => {
  const d1 = new Date('2026-12-10T10:00:00Z');
  const d2 = new Date('2026-12-11T10:00:00Z');
  const d4 = new Date('2026-12-13T10:00:00Z');
  const s1 = createDefaultState(d1);
  const s2 = touchStreak(s1, d2);
  assert.equal(s2.streak, 2);
  const sSame = touchStreak(s2, d2);
  assert.equal(sSame.streak, 2);
  const sReset = touchStreak(s2, d4);
  assert.equal(sReset.streak, 1);
});

test('computeCourseStats tracks accuracy, completion, band projection, and wrong questions without XP', () => {
  const st = createDefaultState();
  st.completedStages = ['s1'];
  st.answers = {
    d1_1: { val: 'NOT GIVEN', ok: true, diag: null },
    d1_2: { val: 'TRUE', ok: false, diag: null },
  };
  const stats = computeCourseStats(st);
  assert.equal(stats.completedStageCount, 1);
  assert.equal(stats.solvedPracticeQuestions, 1);
  assert.equal(stats.attemptedPracticeQuestions, 2);
  assert.equal(stats.accuracyPct, 50);
  assert.equal(stats.wrongQuestions.length, 1);
  assert.equal(stats.wrongQuestions[0].question.id, 'd1_2');
});

test('isValidEnglishSelection accepts valid words/phrases and rejects Vietnamese or long spans', () => {
  assert.equal(isValidEnglishSelection('advocate'), true);
  assert.equal(isValidEnglishSelection('deep-sea exploration'), true);
  assert.equal(isValidEnglishSelection('Tiếng Việt'), false);
  assert.equal(isValidEnglishSelection('one two three four five'), false);
  assert.equal(levenshtein('kitten', 'sitting'), 3);
});

test('findNextPracticeQuestionIndex selects next unsolved question, wraps around, and returns null when all solved', () => {
  const qs: PracticeQuestion[] = ['q1', 'q2', 'q3'].map((id) => ({
    id,
    type: 'tfng',
    q: id,
    ans: ['TRUE'],
    ev: id,
    tip: '',
    h1: '',
    h2: '',
    h3: '',
    explain: '',
  }));

  assert.equal(
    findNextPracticeQuestionIndex(qs, { q1: { val: 'TRUE', ok: true, diag: null } }, 0),
    1
  );
  assert.equal(
    findNextPracticeQuestionIndex(
      qs,
      {
        q1: { val: 'TRUE', ok: true, diag: null },
        q2: { val: 'TRUE', ok: true, diag: null },
      },
      0
    ),
    2
  );
  assert.equal(
    findNextPracticeQuestionIndex(
      qs,
      {
        q2: { val: 'TRUE', ok: true, diag: null },
        q3: { val: 'TRUE', ok: true, diag: null },
      },
      2
    ),
    0
  );
  assert.equal(
    findNextPracticeQuestionIndex(
      qs,
      {
        q1: { val: 'TRUE', ok: true, diag: null },
        q2: { val: 'TRUE', ok: true, diag: null },
        q3: { val: 'TRUE', ok: true, diag: null },
      },
      2
    ),
    null
  );
});

test('extractPassageCitation extracts cited sentence and highlighted full paragraph HTML', () => {
  const passage: PassageParagraph[] = [
    {
      p: '1',
      html:
        "Intro sentence before evidence. <mark class='ev-mark' data-ev='b1'>Marie Curie was sole winner of the 1911 Nobel Prize for Chemistry.</mark> <mark class='ev-mark' data-ev='b2'>Other fact.</mark>",
    },
  ];

  const cite = extractPassageCitation(passage, 'b1');
  assert.ok(cite);
  assert.equal(cite.paragraphLabel, 'Đoạn 1');
  assert.equal(cite.citedSentence, 'Marie Curie was sole winner of the 1911 Nobel Prize for Chemistry.');
  assert.equal(cite.hasExtraContext, true);
  assert.match(cite.fullParagraphHtml, /<mark class="ev-cite">Marie Curie/);
  assert.doesNotMatch(cite.fullParagraphHtml, /data-ev='b2'/);
  assert.equal(extractPassageCitation(passage, 'missing'), null);
});

test('mergeLocalAndCloudState unions completed stages, answers, vocab, and retains highest streaks', () => {
  const local = createDefaultState();
  local.completedStages = ['s1'];
  local.combo = 5;
  local.bestCombo = 5;
  local.streak = 2;
  local.answers = { q1: { val: 'TRUE', ok: true, diag: null } };

  const cloud = createDefaultState();
  cloud.completedStages = ['s2'];
  cloud.combo = 2;
  cloud.bestCombo = 4;
  cloud.streak = 6;
  cloud.answers = { q2: { val: 'FALSE', ok: true, diag: null } };

  const merged = mergeLocalAndCloudState(local, cloud);
  assert.deepEqual(merged.completedStages.sort(), ['s1', 's2']);
  assert.equal(merged.answers.q1?.ok, true);
  assert.equal(merged.answers.q2?.ok, true);
  assert.equal(merged.bestCombo, 5);
  assert.equal(merged.streak, 6);
});

test('extractOptionKey handles letters, bare letters, and multi-character Roman numerals', () => {
  assert.equal(extractOptionKey('A. Option one'), 'A');
  assert.equal(extractOptionKey('D'), 'D');
  assert.equal(extractOptionKey('i. Facing local opposition'), 'i');
  assert.equal(extractOptionKey('iii. Winners and losers'), 'iii');
  assert.equal(extractOptionKey('vii. North America learns from Europe'), 'vii');
});

test('all curriculum stages have unique question IDs, valid passage citations, and grade cleanly', () => {
  const seenStageIds = new Set<string>();
  const seenQuestionIds = new Set<string>();
  let totalPracticePassages = 0;
  let totalQuestions = 0;

  for (const stage of STAGES) {
    assert.equal(seenStageIds.has(stage.id), false, `Duplicate stage id: ${stage.id}`);
    seenStageIds.add(stage.id);

    for (const card of stage.cards) {
      if (card.type !== 'practice') continue;
      totalPracticePassages++;
      for (const q of card.questions) {
        totalQuestions++;
        assert.equal(seenQuestionIds.has(q.id), false, `Duplicate question id: ${q.id}`);
        seenQuestionIds.add(q.id);

        const cite = extractPassageCitation(card.passage, q.ev);
        assert.ok(cite, `Missing citation mark data-ev="${q.ev}" in stage ${stage.id} question ${q.id}`);

        if (q.type === 'mc') {
          assert.ok(q.options && q.options.length > 0, `Missing options on MC question ${q.id}`);
          const keys = q.options.map(extractOptionKey).map((k) => k.toUpperCase());
          assert.ok(
            q.ans.every((a) => keys.includes(a.toUpperCase())),
            `MC answer ${q.ans.join(',')} not found in option keys [${keys.join(',')}] for ${q.id}`
          );
        }

        const evalRes = evaluateAnswer(card, q, q.ans[0]);
        assert.equal(
          evalRes.ok,
          true,
          `Canonical answer "${q.ans[0]}" failed evaluation on ${q.id}: ${evalRes.diag || ''}`
        );
      }
    }
  }

  assert.equal(STAGES.length, 22);
  assert.equal(totalPracticePassages, 16);
  assert.equal(totalQuestions, 134);
});

