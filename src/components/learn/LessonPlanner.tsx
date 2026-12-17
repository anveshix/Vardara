import { apiFetch, isApiConfigured, API_UNAVAILABLE_MESSAGE } from '../../lib/api';
import { useState } from 'react';
import { Calendar, Clock, Target, CheckCircle2, BookOpen, Sparkles, RefreshCw, Printer, Copy, Users, FileText, Award } from 'lucide-react';
import { exportPDF } from '../../utils/downloadHelper';
import type { NoteSection } from '../../types/curriculum';
import { showToast } from '../ui/ToastProvider';

export interface LessonPhase {
  phaseName: string;
  durationMinutes: number;
  instructorActivity: string;
  learnerActivity: string;
  pedagogicalPurpose: string;
  formativeCheck: string;
}

export interface LessonPlanData {
  unitTitle: string;
  lessonNumber: string;
  topic: string;
  targetAudience: string;
  totalDuration: string;
  standardsAlignment: string[];
  essentialQuestions: string[];
  bloomTaxonomyLevel: string;
  materialsNeeded: string[];
  vocabularyTerms: string[];
  phases: LessonPhase[];
  differentiation: {
    scaffoldingSupport: string;
    advancedExtension: string;
    ellSupport: string;
  };
  assessmentStrategy: {
    formative: string;
    summative: string;
    homeworkOrExtension: string;
  };
}

export default function LessonPlanner({
  initialTopic = 'Situational Leadership & Team Agility',
  notes = [],
}: {
  initialTopic?: string;
  notes?: NoteSection[];
}) {
  const [topic, setTopic] = useState(initialTopic);
  const [duration, setDuration] = useState('60 Minutes');
  const [pedagogicalModel, setPedagogicalModel] = useState('5E Instructional Model');
  const [isGenerating, setIsGenerating] = useState(false);
  const [copied, setCopied] = useState(false);

  const [plan, setPlan] = useState<LessonPlanData>(() => {
    const mainNote = notes && notes.length > 0 ? notes[0] : null;
    const terms = mainNote?.terms?.length
      ? mainNote.terms
      : ['Active Listening', 'Feedback Loop', 'Psychological Safety', 'Situational Directing'];
    const title = mainNote?.title ? mainNote.title.replace(/^Module \d+:\s*/, '') : topic;

    return {
      unitTitle: 'Organizational Leadership & Applied Decision Architecture',
      lessonNumber: 'Module 01 of 08',
      topic: title,
      targetAudience: 'Executive Leaders & Senior Managers',
      totalDuration: duration,
      standardsAlignment: [
        'Verdara Leadership Standard L-4: Dynamic Delegated Governance',
        'Verdara Applied Logic Area 3: Strategic Communication & Ethical Influence',
        'Verdara Competency Clause 7.1: Organizational Knowledge & Capability Building',
      ],
      essentialQuestions: [
        `How does mastering ${terms[0] || 'core communication'} prevent costly operational drift?`,
        'Under what conditions should an executive pivot from direct instruction to autonomous coaching?',
        'How can psychological safety and high accountability be co-maximized?',
      ],
      bloomTaxonomyLevel: 'Level 5 (Evaluating) & Level 6 (Creating)',
      materialsNeeded: [
        'Verdara Interactive Slide Deck & 2x2 Matrix Grid',
        'Case Study Handout with Quantifiable Financial Telemetry',
        'Self-Audit Diagnostic Rubric and Peer Review Protocol',
      ],
      vocabularyTerms: terms,
      phases: [
        {
          phaseName: '1. Anticipatory Hook & Cognitive Disruption',
          durationMinutes: 10,
          instructorActivity:
            'Present a real-world scenario of a failed $4M product launch caused entirely by misaligned feedback loops.',
          learnerActivity:
            'Individually write a 60-second diagnostic prediction before pair-sharing root causes with peers.',
          pedagogicalPurpose: 'Activate prior knowledge and trigger intellectual curiosity through cognitive dissonance.',
          formativeCheck: 'Cold-call 2 pairs to surface intuitive misconceptions.',
        },
        {
          phaseName: '2. Explicit Instruction & Framework Deconstruction',
          durationMinutes: 15,
          instructorActivity:
            'Deliver the 4-step Verdara execution protocol using slides, unpacking the quantitative metrics.',
          learnerActivity:
            'Annotate personal copy of the 2x2 matrix and record questions in the interactive notebook.',
          pedagogicalPurpose: 'Build schema and provide clear mental scaffolding for the core strategic mechanism.',
          formativeCheck: 'Quick pulse check: learners indicate confidence (1-5 fingers) on the framework steps.',
        },
        {
          phaseName: '3. Guided Practice & Collaborative Case Simulation',
          durationMinutes: 20,
          instructorActivity:
            'Facilitate a breakout simulation where teams act as board members resolving a deadlocked turnaround.',
          learnerActivity:
            'In cohorts of 3, apply the BATNA and decision matrix to calculate the optimal intervention strategy.',
          pedagogicalPurpose: 'Synthesize theory into high-stakes practical application under controlled time constraints.',
          formativeCheck: 'Circulate rooms and review interim whiteboard tradeoff matrices.',
        },
        {
          phaseName: '4. Formative Synthesis & Executive Debrief',
          durationMinutes: 10,
          instructorActivity:
            'Facilitate a plenary fishbowl where cohort leads defend their strategic intervention decisions.',
          learnerActivity: 'Offer constructive peer feedback and cross-examine counterparty assumptions.',
          pedagogicalPurpose: 'Solidify metacognition and evaluate strategic reasoning against expert rubrics.',
          formativeCheck: 'Ensure teams justify choices with empirical metrics rather than emotional intuition.',
        },
        {
          phaseName: '5. Closure, Self-Audit & Action Commitment',
          durationMinutes: 5,
          instructorActivity:
            'Guide participants through the 4-item self-audit diagnostic and assign the weekly implementation lab.',
          learnerActivity: 'Complete the digital self-audit checklist and set one bounded 7-day behavior goal.',
          pedagogicalPurpose: 'Bridge classroom learning to immediate workplace execution and behavior change.',
          formativeCheck: 'Collect digital exit tickets with 7-day commitment statements.',
        },
      ],
      differentiation: {
        scaffoldingSupport: 'Provide step-by-step decision tree prompts and pre-filled matrix templates for emerging leaders.',
        advancedExtension:
          'Challenge advanced practitioners to introduce multi-market currency inflation variables into the simulation.',
        ellSupport: 'Provide dual-coded visual slides, explicit glossary definitions, and transcript accompaniment.',
      },
      assessmentStrategy: {
        formative: 'Continuous observation during 2x2 matrix simulation and exit ticket self-audit responses.',
        summative: 'Scored Adaptive Mastery Quiz (80% target) and peer-reviewed capstone memo.',
        homeworkOrExtension:
          'Execute 1 workplace feedback session using the 2-second rule and submit a 150-word reflection log.',
      },
    };
  });

  const handleGenerateAI = async () => {
    if (!topic.trim()) {
      showToast('Please enter a lesson topic first.', 'warning');
      return;
    }

    setIsGenerating(true);
    try {
      const res = await apiFetch('/api/generate-lesson-plan', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          topic: topic.trim(),
          duration,
          pedagogicalModel,
          notesSummary: notes?.map((n) => n.title).join(', '),
        }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || !json?.data) {
        throw new Error(json?.error || `Lesson plan generation failed (${res.status}).`);
      }

      setPlan(json.data);
      showToast('Instructional lesson plan generated!', 'success');
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Lesson plan generation failed.';
      console.error('Lesson plan generation failed:', err);
      showToast(message, 'error');
    } finally {
      setIsGenerating(false);
    }
  };

  const handlePrintOrPDF = () => {
    exportPDF('printable-lesson-plan-doc', `${plan.topic.replace(/[^a-zA-Z0-9]/g, '_')}_LessonPlan`);
  };

  const handleCopy = () => {
    const text =
      `# LESSON PLAN: ${plan.topic}\n**Unit**: ${plan.unitTitle} | **Duration**: ${plan.totalDuration} | **Level**: ${plan.targetAudience}\n\n## Essential Questions\n${plan.essentialQuestions
        .map((q) => `- ${q}`)
        .join('\n')}\n\n## Instructional Phases\n` +
      plan.phases
        .map(
          (p) =>
            `### ${p.phaseName} (${p.durationMinutes} min)\n- **Instructor**: ${p.instructorActivity}\n- **Learner**: ${p.learnerActivity}\n- **Purpose**: ${p.pedagogicalPurpose}\n- **Check**: ${p.formativeCheck}\n`
        )
        .join('\n') +
      `\n## Differentiation\n- Scaffolding: ${plan.differentiation.scaffoldingSupport}\n- Extension: ${plan.differentiation.advancedExtension}\n\n## Assessment\n- Formative: ${plan.assessmentStrategy.formative}\n- Summative: ${plan.assessmentStrategy.summative}`;

    navigator.clipboard?.writeText?.(text);
    setCopied(true);
    showToast('Lesson plan copied as Markdown.', 'success');
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex flex-col space-y-4 font-nunito text-pine">
      {!isApiConfigured() && <p role="status" className="rounded-lg border border-amber-300 bg-amber-50 px-3 py-2 text-xs leading-5 text-amber-950">{API_UNAVAILABLE_MESSAGE}</p>}
      {/* Control Toolbar */}
      <div className="bg-white p-3.5 sm:p-4 rounded-xl border border-linden/80 shadow-2xs flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2 flex-1 min-w-[280px]">
          <div className="flex items-center gap-1.5 bg-parchment px-2.5 py-1 rounded-lg border border-linden">
            <BookOpen size={16} className="text-moss" />
            <input
              type="text"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="Lesson Topic"
              className="font-bold text-xs sm:text-sm text-pine bg-transparent outline-hidden w-40 sm:w-56"
            />
          </div>

          <select
            value={duration}
            onChange={(e) => setDuration(e.target.value)}
            className="bg-parchment border border-linden rounded-lg text-xs font-bold text-pine px-2.5 py-1.5 outline-hidden"
          >
            <option value="45 Minutes">45 Minutes (Standard Class)</option>
            <option value="60 Minutes">60 Minutes (Deep Block)</option>
            <option value="90 Minutes">90 Minutes (Masterclass Workshop)</option>
          </select>

          <select
            value={pedagogicalModel}
            onChange={(e) => setPedagogicalModel(e.target.value)}
            className="bg-parchment border border-linden rounded-lg text-xs font-bold text-pine px-2.5 py-1.5 outline-hidden"
          >
            <option value="5E Instructional Model">5E Pedagogical Model</option>
            <option value="Direct Instruction + Workshop">Workshop Pedagogy (I Do / We Do / You Do)</option>
            <option value="Inquiry-Based Case Method">Executive Inquiry Case Method</option>
          </select>

          <button
            type="button"
            onClick={handleGenerateAI}
            disabled={!isApiConfigured() || isGenerating}
            title={!isApiConfigured() ? API_UNAVAILABLE_MESSAGE : undefined}
            className="bg-moss hover:bg-pine text-white px-3.5 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-all shadow-2xs cursor-pointer disabled:opacity-50"
          >
            {isGenerating ? <RefreshCw size={13} className="animate-spin" /> : <Sparkles size={13} />}
            <span>{isGenerating ? 'Generating Plan...' : 'Generate Plan'}</span>
          </button>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={handleCopy}
            className="bg-parchment hover:bg-linden/50 text-pine px-2.5 py-1.5 rounded-lg text-xs font-bold border border-linden flex items-center gap-1 cursor-pointer"
            title="Copy as Markdown"
          >
            <Copy size={13} />
            <span>{copied ? 'Copied' : 'Copy'}</span>
          </button>

          <button
            type="button"
            onClick={handlePrintOrPDF}
            className="bg-pine hover:bg-moss text-white px-3.5 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 shadow-2xs cursor-pointer"
          >
            <Printer size={13} />
            <span>Print / PDF</span>
          </button>
        </div>
      </div>

      {/* PRINTABLE LESSON PLAN CANVAS */}
      <div
        id="printable-lesson-plan-doc"
        className="bg-white rounded-2xl border-2 border-linden/90 p-6 sm:p-10 shadow-sm relative overflow-hidden space-y-6"
      >
        <div className="border-b-2 border-pine/20 pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-widest text-moss mb-1">
              <span>🌱 Verdara Masterclass Pedagogical Framework</span>
            </div>
            <h1 className="font-serif text-2xl sm:text-3xl font-bold text-pine leading-tight">{plan.topic}</h1>
            <p className="text-xs text-pine/80 font-semibold mt-0.5">
              <strong>Unit:</strong> {plan.unitTitle} • <strong>Lesson:</strong> {plan.lessonNumber}
            </p>
          </div>

          <div className="bg-parchment p-3 rounded-xl border border-linden text-xs min-w-[210px] space-y-1">
            <div className="flex items-center justify-between">
              <span className="text-pine/70 font-bold flex items-center gap-1">
                <Clock size={12} /> Duration:
              </span>
              <span className="font-bold text-pine">{plan.totalDuration}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-pine/70 font-bold flex items-center gap-1">
                <Users size={12} /> Level:
              </span>
              <span className="font-bold text-moss">{plan.targetAudience}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-pine/70 font-bold flex items-center gap-1">
                <Target size={12} /> Taxonomy:
              </span>
              <span className="font-bold text-pine truncate max-w-[120px]" title={plan.bloomTaxonomyLevel}>
                {plan.bloomTaxonomyLevel}
              </span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-parchment/60 p-4 rounded-xl border border-linden space-y-2">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-pine flex items-center gap-1.5">
              <Target size={14} className="text-moss" /> Essential Inquiries
            </h3>
            <ul className="space-y-1.5 text-xs text-pine/90 font-medium">
              {plan.essentialQuestions.map((q, i) => (
                <li key={i} className="flex items-start gap-1.5">
                  <span className="font-bold text-moss">Q{i + 1}:</span>
                  <span>{q}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-parchment/60 p-4 rounded-xl border border-linden space-y-2">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-pine flex items-center gap-1.5">
              <Award size={14} className="text-moss" /> Competency &amp; Standards Alignment
            </h3>
            <ul className="space-y-1 text-xs text-pine/90 font-medium">
              {plan.standardsAlignment.map((std, i) => (
                <li key={i} className="flex items-start gap-1.5">
                  <CheckCircle2 size={13} className="text-moss shrink-0 mt-0.5" />
                  <span>{std}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-pine flex items-center gap-1.5">
              <Calendar size={14} className="text-moss" /> Instructional Sequence &amp; Time Allocation
            </h3>
            <span className="text-xs font-bold text-moss bg-moss/10 px-2 py-0.5 rounded-full">
              {plan.phases.reduce((acc, p) => acc + p.durationMinutes, 0)} Total Mins
            </span>
          </div>

          <div className="space-y-3">
            {plan.phases.map((phase, idx) => (
              <div
                key={idx}
                className="p-4 rounded-xl border border-linden/80 bg-[#FCFBF8] space-y-2 hover:border-moss/50 transition-colors"
              >
                <div className="flex items-center justify-between gap-2 border-b border-linden/50 pb-2">
                  <h4 className="font-bold text-sm text-pine flex items-center gap-2">
                    <span className="w-5 h-5 rounded-full bg-pine text-white text-[11px] flex items-center justify-center font-bold shrink-0">
                      {idx + 1}
                    </span>
                    <span>{phase.phaseName}</span>
                  </h4>
                  <span className="text-xs font-bold bg-moss/15 text-moss px-2 py-0.5 rounded-md shrink-0">
                    {phase.durationMinutes} Min
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs pt-1">
                  <div className="bg-white p-2.5 rounded-lg border border-linden/60 space-y-1">
                    <span className="font-extrabold text-[10px] uppercase text-pine/70 block">
                      👨‍🏫 Instructor Action &amp; Modeling:
                    </span>
                    <p className="text-pine font-medium leading-relaxed">{phase.instructorActivity}</p>
                  </div>

                  <div className="bg-white p-2.5 rounded-lg border border-linden/60 space-y-1">
                    <span className="font-extrabold text-[10px] uppercase text-moss block">
                      👥 Learner Practice &amp; Engagement:
                    </span>
                    <p className="text-pine font-medium leading-relaxed">{phase.learnerActivity}</p>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-1 text-[11px] text-pine/70">
                  <div>
                    <strong>Purpose:</strong> {phase.pedagogicalPurpose}
                  </div>
                  <div className="text-moss font-semibold">
                    <strong>Check:</strong> {phase.formativeCheck}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-parchment/60 p-4 rounded-xl border border-linden space-y-2">
          <h3 className="text-xs font-extrabold uppercase tracking-wider text-pine flex items-center gap-1.5">
            <Users size={14} className="text-moss" /> Differentiation &amp; Tiered Scaffolding
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
            <div className="bg-white p-3 rounded-lg border border-linden/60 space-y-1">
              <strong className="text-pine text-[11px] uppercase block font-extrabold">Support Scaffolding</strong>
              <p className="text-pine/80">{plan.differentiation.scaffoldingSupport}</p>
            </div>
            <div className="bg-white p-3 rounded-lg border border-linden/60 space-y-1">
              <strong className="text-pine text-[11px] uppercase block font-extrabold">Advanced Extension</strong>
              <p className="text-pine/80">{plan.differentiation.advancedExtension}</p>
            </div>
            <div className="bg-white p-3 rounded-lg border border-linden/60 space-y-1">
              <strong className="text-pine text-[11px] uppercase block font-extrabold">Multilingual / ELL</strong>
              <p className="text-pine/80">{plan.differentiation.ellSupport}</p>
            </div>
          </div>
        </div>

        <div className="bg-pine text-white p-4 rounded-xl space-y-2">
          <h3 className="text-xs font-extrabold uppercase tracking-wider text-linden flex items-center gap-1.5">
            <FileText size={14} className="text-moss" /> Comprehensive Assessment Protocol
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
            <div>
              <strong className="text-linden block font-bold text-[11px] uppercase">Formative Check:</strong>
              <p className="text-white/80">{plan.assessmentStrategy.formative}</p>
            </div>
            <div>
              <strong className="text-linden block font-bold text-[11px] uppercase">Summative Mastery:</strong>
              <p className="text-white/80">{plan.assessmentStrategy.summative}</p>
            </div>
            <div>
              <strong className="text-linden block font-bold text-[11px] uppercase">Workplace Application:</strong>
              <p className="text-white/80">{plan.assessmentStrategy.homeworkOrExtension}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
