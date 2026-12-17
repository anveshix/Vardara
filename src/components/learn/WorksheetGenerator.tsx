import { apiFetch, isApiConfigured, API_UNAVAILABLE_MESSAGE } from '../../lib/api';
import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { FileSpreadsheet, Printer, Sparkles, RefreshCw, CheckCircle2, Copy, BookOpen, Edit3 } from 'lucide-react';
import { exportPDF } from '../../utils/downloadHelper';
import type { NoteSection } from '../../types/curriculum';
import { showToast } from '../ui/ToastProvider';
import { useAuth } from '../../contexts/AuthContext';
import { fetchCloudWorksheetDraft, saveCloudWorksheetDraft } from '../../utils/cloudSync';

export interface WorksheetExercise {
  id: number;
  type: 'fill-blank' | 'matching' | 'scenario-analysis' | 'short-answer' | 'reflection';
  title: string;
  instruction: string;
  promptText: string;
  optionsOrTerms?: string[];
  sampleSolution: string;
  rubricHint: string;
}

export interface WorksheetData {
  title: string;
  targetAudience: string;
  estimatedDuration: string;
  learningObjectives: string[];
  exercises: WorksheetExercise[];
  bonusChallenge: {
    title: string;
    scenario: string;
    deliverable: string;
  };
}

function getDraftSlug(topicKey: string): string {
  const safe = topicKey.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60);
  return safe || 'default';
}

function getDraftStorageKey(topicKey: string): string {
  return `verdara_worksheet_draft_${getDraftSlug(topicKey)}`;
}

export default function WorksheetGenerator({
  initialTopic = 'Strategic Critical Thinking',
  notes = [],
}: {
  initialTopic?: string;
  notes?: NoteSection[];
}) {
  const { user, authReady } = useAuth();
  const [topic, setTopic] = useState(initialTopic);
  const [gradeLevel, setGradeLevel] = useState('Executive / University');
  const [exerciseCount, setExerciseCount] = useState(5);
  const [isGenerating, setIsGenerating] = useState(false);
  const [showSolutions, setShowSolutions] = useState(false);
  const [copied, setCopied] = useState(false);

  // Stable document ID generated once per worksheet instance (never mutates on keystroke)
  const [documentId, setDocumentId] = useState(() => {
    return `VD-WS-${Math.floor(100000 + Math.random() * 900000)}`;
  });

  // Persisted student draft responses (localStorage + debounced Firestore cloud sync)
  const draftSlug = getDraftSlug(initialTopic);
  const draftKey = getDraftStorageKey(initialTopic);
  const lastCloudSerializedRef = useRef<string>('');
  const [userResponses, setUserResponses] = useState<Record<number, string>>(() => {
    try {
      const saved = localStorage.getItem(draftKey);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    if (!authReady || !user?.emailVerified) return;
    let active = true;
    fetchCloudWorksheetDraft(user.uid, draftSlug)
      .then((cloudDraft) => {
        if (!active || !cloudDraft) return;
        setUserResponses((prev) => {
          const merged = { ...cloudDraft, ...prev };
          lastCloudSerializedRef.current = JSON.stringify(merged);
          return merged;
        });
      })
      .catch((err) => {
        console.error('Failed to load cloud worksheet draft:', err);
      });
    return () => {
      active = false;
    };
  }, [authReady, user?.uid, user?.emailVerified, draftSlug]);

  useEffect(() => {
    try {
      localStorage.setItem(draftKey, JSON.stringify(userResponses));
    } catch {
      // Ignore storage quota errors
    }

    if (!authReady || !user?.emailVerified) return;
    const serialized = JSON.stringify(userResponses);
    if (serialized === lastCloudSerializedRef.current || Object.keys(userResponses).length === 0) return;

    const timer = window.setTimeout(() => {
      lastCloudSerializedRef.current = serialized;
      saveCloudWorksheetDraft(user.uid, draftSlug, topic, userResponses).catch((err) => {
        console.error('Failed to sync worksheet draft:', err);
      });
    }, 1500);

    return () => window.clearTimeout(timer);
  }, [draftKey, draftSlug, topic, userResponses, authReady, user?.uid, user?.emailVerified]);

  const [worksheet, setWorksheet] = useState<WorksheetData>(() => {
    const mainNote = notes && notes.length > 0 ? notes[0] : null;
    const terms = mainNote?.terms?.length
      ? mainNote.terms
      : ['Hypothesis Testing', 'Pareto 80/20', 'Root-Cause Analysis', 'Cognitive Bias'];
    const title = mainNote?.title ? mainNote.title.replace(/^Module \d+:\s*/, '') : topic;

    return {
      title: `${title} • Applied Mastery Worksheet`,
      targetAudience: 'Executive & University Level',
      estimatedDuration: '45 - 60 Minutes',
      learningObjectives: [
        `Deconstruct core mechanisms behind ${terms[0] || 'strategic problem solving'}.`,
        'Apply structured 4-step framework to diagnose operational bottlenecks.',
        'Synthesize qualitative feedback into actionable KPI benchmarks.',
      ],
      exercises: [
        {
          id: 1,
          type: 'fill-blank',
          title: 'Section I: Theoretical Anchor & Core Lexicon',
          instruction: 'Fill in the blanks using the exact domain terminology from the word bank.',
          promptText: `When diagnosing operational friction, leaders must isolate [BLANK 1: ${terms[0] || 'noise'}] from systemic root causes, establishing a measurable [BLANK 2: Process Baseline] before executing interventions.`,
          optionsOrTerms: terms,
          sampleSolution: `1. ${terms[0] || 'Signal'} | 2. Process Baseline`,
          rubricHint: 'Accurate vocabulary demonstrates conceptual fluency.',
        },
        {
          id: 2,
          type: 'matching',
          title: 'Section II: Conceptual Pairing Matrix',
          instruction: 'Pair each strategic principle on the left with its operational manifestation on the right.',
          promptText: `A. ${terms[0] || 'Principle A'} ➔ [  ] 1. Mitigates confirmation bias through empirical counter-evidence.\nB. ${terms[1] || 'Principle B'} ➔ [  ] 2. Isolates the top 20% of high-leverage causal factors.\nC. ${terms[2] || 'Principle C'} ➔ [  ] 3. Establishes clear walkaway thresholds before negotiations.`,
          optionsOrTerms: ['A ➔ 2', 'B ➔ 1', 'C ➔ 3'],
          sampleSolution: 'A ➔ 2, B ➔ 1, C ➔ 3',
          rubricHint: 'Checks relational comprehension between theory and execution.',
        },
        {
          id: 3,
          type: 'scenario-analysis',
          title: 'Section III: High-Stakes Case Scenario',
          instruction: 'Read the prompt below and write a 3-sentence executive recommendation.',
          promptText:
            'A high-growth logistics company notices a 12% quarterly drop in customer retention despite a 25% increase in feature releases. The engineering team blames marketing for onboarding friction, while marketing claims the software UX has degraded.',
          sampleSolution:
            '1. Establish an objective cross-functional telemetry dashboard to track user drop-off points.\n2. Conduct root-cause Pareto analysis on customer support ticket categories.\n3. Implement a 30-day feature freeze to resolve top-tier workflow defects.',
          rubricHint: 'Look for structured hypothesis testing and elimination of anecdotal finger-pointing.',
        },
        {
          id: 4,
          type: 'short-answer',
          title: 'Section IV: Quantitative & Metric Derivation',
          instruction: 'Calculate the expected impact and justify your reasoning.',
          promptText:
            'If a workflow optimization removes 18 minutes of daily context-switching per employee across a 120-person division, what is the annual recaptured capacity in hours (assuming 250 working days)?',
          sampleSolution:
            '(18 min / 60) = 0.3 hrs/day. 0.3 × 120 people = 36 hrs/day. 36 × 250 days = 9,000 annual high-leverage focus hours recaptured.',
          rubricHint: 'Precise mathematical calculations paired with business impact analysis.',
        },
        {
          id: 5,
          type: 'reflection',
          title: 'Section V: Personal Self-Audit & Action Plan',
          instruction: 'Audit your current team workflow against this principle. What is one habit you will eliminate this week?',
          promptText:
            "Identify your single greatest recurring workflow friction point. How will you apply this lesson's 4-step framework to resolve it within 7 days?",
          sampleSolution:
            'Learner identifies specific friction point (e.g. ad-hoc chat interruptions) and commits to a bounded solution (e.g. daily 9-11am async quiet blocks).',
          rubricHint: 'Actionable, bounded, and directly connected to personal practice.',
        },
      ],
      bonusChallenge: {
        title: 'Capstone Stretch Challenge',
        scenario:
          'Draft a 1-page memo to your department head proposing an institutional rollout of this framework with clear success metrics.',
        deliverable: 'Include an executive summary, 90-day phased roadmap, risk mitigation matrix, and expected ROI.',
      },
    };
  });

  const handleGenerateAI = async () => {
    if (!topic.trim()) {
      showToast('Please enter a worksheet topic first.', 'warning');
      return;
    }

    setIsGenerating(true);
    try {
      const res = await apiFetch('/api/generate-worksheet', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          topic: topic.trim(),
          gradeLevel,
          exerciseCount,
          notesSummary: notes?.map((n) => n.title).join(', '),
        }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || !json?.data) {
        throw new Error(json?.error || `Worksheet generation failed (${res.status}).`);
      }

      setWorksheet(json.data);
      setDocumentId(`VD-WS-${Math.floor(100000 + Math.random() * 900000)}`);
      showToast('Custom mastery worksheet synthesized!', 'success');
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Worksheet generation failed.';
      console.error('Worksheet generation failed:', err);
      showToast(message, 'error');
    } finally {
      setIsGenerating(false);
    }
  };

  const handlePrintOrPDF = () => {
    exportPDF('printable-worksheet-doc', `${worksheet.title.replace(/[^a-zA-Z0-9]/g, '_')}_Worksheet`);
  };

  const handleCopyText = () => {
    const text =
      `# ${worksheet.title}\n**Audience**: ${worksheet.targetAudience} | **Duration**: ${worksheet.estimatedDuration}\n\n## Objectives\n${worksheet.learningObjectives
        .map((o) => `- ${o}`)
        .join('\n')}\n\n## Exercises\n` +
      worksheet.exercises.map((e) => `### ${e.title}\n*${e.instruction}*\n${e.promptText}\n\n`).join('\n') +
      `\n## ${worksheet.bonusChallenge.title}\n${worksheet.bonusChallenge.scenario}\n**Deliverable**: ${worksheet.bonusChallenge.deliverable}`;

    navigator.clipboard?.writeText?.(text);
    setCopied(true);
    showToast('Worksheet copied as Markdown.', 'success');
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex flex-col space-y-4 font-nunito text-pine">
      {!isApiConfigured() && <p role="status" className="rounded-lg border border-amber-300 bg-amber-50 px-3 py-2 text-xs leading-5 text-amber-950">{API_UNAVAILABLE_MESSAGE}</p>}
      {/* Control Configuration Bar */}
      <div className="bg-white p-3.5 sm:p-4 rounded-xl border border-linden/80 shadow-2xs flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2 flex-1 min-w-[280px]">
          <div className="flex items-center gap-1.5 bg-parchment px-2.5 py-1 rounded-lg border border-linden">
            <FileSpreadsheet size={16} className="text-moss" />
            <input
              type="text"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="Worksheet Topic / Unit"
              className="font-bold text-xs sm:text-sm text-pine bg-transparent outline-hidden w-40 sm:w-52"
            />
          </div>

          <select
            value={gradeLevel}
            onChange={(e) => setGradeLevel(e.target.value)}
            className="bg-parchment border border-linden rounded-lg text-xs font-bold text-pine px-2.5 py-1.5 outline-hidden"
          >
            <option value="High School">High School (Grade 9-12)</option>
            <option value="Undergraduate">Undergraduate College</option>
            <option value="Executive / University">Executive &amp; Professional</option>
          </select>

          <select
            value={exerciseCount}
            onChange={(e) => setExerciseCount(Number(e.target.value))}
            aria-label="Number of exercises"
            className="bg-parchment border border-linden rounded-lg text-xs font-bold text-pine px-2.5 py-1.5 outline-hidden"
          >
            <option value={3}>3 Exercises</option>
            <option value={5}>5 Exercises</option>
            <option value={7}>7 Exercises</option>
          </select>

          <button
            type="button"
            onClick={handleGenerateAI}
            disabled={!isApiConfigured() || isGenerating}
            title={!isApiConfigured() ? API_UNAVAILABLE_MESSAGE : undefined}
            className="bg-moss hover:bg-pine text-white px-3.5 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-all shadow-2xs cursor-pointer disabled:opacity-50"
          >
            {isGenerating ? <RefreshCw size={13} className="animate-spin" /> : <Sparkles size={13} />}
            <span>{isGenerating ? 'Synthesizing...' : 'Regenerate Worksheet'}</span>
          </button>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setShowSolutions(!showSolutions)}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all border cursor-pointer ${
              showSolutions ? 'bg-ember text-white border-ember' : 'bg-parchment hover:bg-linden/50 text-pine border-linden'
            }`}
          >
            {showSolutions ? 'Hide Answer Key' : 'Show Answer Key'}
          </button>

          <button
            type="button"
            onClick={handleCopyText}
            className="bg-parchment hover:bg-linden/50 text-pine px-2.5 py-1.5 rounded-lg text-xs font-bold border border-linden flex items-center gap-1 cursor-pointer"
            title="Copy as Markdown"
          >
            <Copy size={13} />
            <span>{copied ? 'Copied' : 'Copy'}</span>
          </button>

          <button
            type="button"
            onClick={handlePrintOrPDF}
            className="bg-pine hover:bg-moss text-white px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 shadow-2xs cursor-pointer"
          >
            <Printer size={13} />
            <span>Print / PDF</span>
          </button>
        </div>
      </div>

      {/* PRINTABLE & INTERACTIVE WORKSHEET CANVAS */}
      <div
        id="printable-worksheet-doc"
        className="bg-white rounded-2xl border-2 border-linden/90 p-6 sm:p-10 shadow-sm relative overflow-hidden"
      >
        <div className="border-b-2 border-pine/20 pb-4 mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-widest text-moss mb-1">
              <span>🌱 Verdara Academy</span> • <span>Mastery Assessment Series</span>
            </div>
            <h1 className="font-serif text-2xl sm:text-3xl font-bold text-pine leading-tight">
              {worksheet.title}
            </h1>
            <div className="flex flex-wrap items-center gap-3 mt-1.5 text-xs text-pine/70 font-semibold">
              <span>
                <strong>Level:</strong> {worksheet.targetAudience}
              </span>
              <span>•</span>
              <span>
                <strong>Est. Time:</strong> {worksheet.estimatedDuration}
              </span>
            </div>
          </div>

          <div className="bg-parchment p-3 rounded-xl border border-linden text-xs min-w-[200px] space-y-1">
            <div className="flex justify-between border-b border-linden/60 pb-1">
              <span className="text-pine/70 font-bold">Learner:</span>
              <span className="font-caveat font-bold text-sm text-pine underline decoration-dotted">_________________</span>
            </div>
            <div className="flex justify-between">
              <span className="text-pine/70 font-bold">Score / Rubric:</span>
              <span className="font-bold text-moss">___ / 100 PTS</span>
            </div>
          </div>
        </div>

        <div className="bg-parchment/70 p-3.5 sm:p-4 rounded-xl border border-linden/80 mb-6">
          <h3 className="text-xs font-extrabold uppercase tracking-wider text-pine flex items-center gap-1.5 mb-2">
            <BookOpen size={14} className="text-moss" /> Intended Learning Objectives
          </h3>
          <ul className="grid grid-cols-1 md:grid-cols-3 gap-2 text-xs text-pine/90 font-medium">
            {worksheet.learningObjectives.map((obj, i) => (
              <li key={i} className="flex items-start gap-1.5">
                <CheckCircle2 size={13} className="text-moss shrink-0 mt-0.5" />
                <span>{obj}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-6">
          {worksheet.exercises.map((exercise, index) => (
            <div
              key={exercise.id}
              className="p-4 sm:p-5 rounded-xl border border-linden/70 bg-[#FCFBF8] hover:bg-white transition-all space-y-3"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded bg-moss/10 text-moss tracking-wider">
                    Question {index + 1}
                  </span>
                  <h3 className="font-bold text-sm sm:text-base text-pine mt-1">{exercise.title}</h3>
                </div>
                <span className="text-xs font-bold text-pine/60 bg-parchment px-2 py-0.5 rounded border border-linden">
                  {Math.round(100 / Math.max(worksheet.exercises.length, 1))} Pts
                </span>
              </div>

              <p className="text-xs text-pine/80 italic font-medium">{exercise.instruction}</p>

              <div className="bg-white p-3.5 rounded-lg border border-linden/60 text-xs sm:text-sm text-pine font-mono whitespace-pre-wrap leading-relaxed">
                {exercise.promptText}
              </div>

              {exercise.optionsOrTerms && exercise.optionsOrTerms.length > 0 && (
                <div className="flex flex-wrap items-center gap-1.5 bg-parchment/50 p-2 rounded-lg border border-linden/50 text-xs">
                  <span className="font-extrabold text-[10px] uppercase text-pine/70">Reference Bank:</span>
                  {exercise.optionsOrTerms.map((term, tIdx) => (
                    <span
                      key={tIdx}
                      className="bg-white px-2 py-0.5 rounded border border-linden text-pine font-bold text-[11px]"
                    >
                      {term}
                    </span>
                  ))}
                </div>
              )}

              <div className="space-y-1">
                <label className="text-[11px] font-extrabold text-pine/70 uppercase tracking-wider flex items-center gap-1">
                  <Edit3 size={12} className="text-moss" /> Learner Response / Working Draft (auto-saved):
                </label>
                <textarea
                  rows={2}
                  value={userResponses[exercise.id] || ''}
                  onChange={(e) => setUserResponses((prev) => ({ ...prev, [exercise.id]: e.target.value }))}
                  placeholder="Type your response or calculation steps here..."
                  className="w-full bg-white border border-linden rounded-lg p-2.5 text-xs text-pine outline-hidden focus:border-moss transition-colors resize-y"
                />
              </div>

              <AnimatePresence>
                {showSolutions && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="bg-emerald-50 border border-emerald-300 rounded-lg p-3 text-xs space-y-1 text-emerald-900">
                      <div className="font-extrabold text-[11px] uppercase tracking-wider text-emerald-800 flex items-center gap-1">
                        <CheckCircle2 size={13} className="text-emerald-700" /> Model Solution &amp; Rubric Criteria:
                      </div>
                      <div className="font-mono text-emerald-950 font-semibold whitespace-pre-wrap">
                        {exercise.sampleSolution}
                      </div>
                      <div className="text-[11px] text-emerald-800 italic pt-1 border-t border-emerald-200">
                        <strong>Evaluation Rubric:</strong> {exercise.rubricHint}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>

        {worksheet.bonusChallenge && (
          <div className="mt-8 p-5 bg-gradient-to-r from-pine/5 to-moss/10 rounded-2xl border-2 border-moss/30 space-y-2">
            <div className="flex items-center gap-2">
              <Sparkles size={16} className="text-moss" />
              <h3 className="font-bold text-sm sm:text-base text-pine">{worksheet.bonusChallenge.title}</h3>
              <span className="text-[10px] font-extrabold bg-moss text-white px-2 py-0.5 rounded-full uppercase">
                Bonus +15 Pts
              </span>
            </div>
            <p className="text-xs text-pine/80 font-medium">{worksheet.bonusChallenge.scenario}</p>
            <div className="text-xs font-bold text-pine bg-white/80 p-2.5 rounded-lg border border-linden">
              <strong>Deliverable Standard:</strong> {worksheet.bonusChallenge.deliverable}
            </div>
          </div>
        )}

        <div className="mt-10 pt-4 border-t border-linden/80 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-pine/60">
          <div className="flex items-center gap-2">
            <span>🌱 Verdara Universal Curriculum Engine</span>
            <span>•</span>
            <span className="font-mono">Document ID: {documentId}</span>
          </div>
          <div>Verified for Classroom &amp; Enterprise Workshop Reproduction</div>
        </div>
      </div>
    </div>
  );
}
