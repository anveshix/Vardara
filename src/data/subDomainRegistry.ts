// Domain Knowledge Engine with Granular Sub-Archetypes & Safe Non-Deterministic Shuffling

export interface DeepCaseStudy {
  company: string;
  challenge: string;
  intervention: string;
  outcome: string;
  lesson: string;
}

export interface DeepFramework {
  name: string;
  steps: string[];
  matrix: string;
}

export interface DeepSelfAudit {
  prompt: string;
  checklist: string[];
}

export interface DeepNoteSection {
  title: string;
  definition: string;
  deepTheory?: string[];
  framework?: DeepFramework;
  caseStudy?: DeepCaseStudy;
  terms: string[];
  analogy: string;
  takeaway: string;
  formulaOrMetric?: string;
  selfAudit?: DeepSelfAudit;
  commonMistakes?: string[];
  practiceDrill?: {
    title?: string;
    steps: string[];
  };
  quickTemplate?: {
    title?: string;
    content: string;
  };
}

export interface DeepQuizQuestion {
  id: number;
  lessonId: number;
  difficulty: 'Foundational' | 'Intermediate' | 'Executive';
  question: string;
  options: string[];
  correctAnswer: number; // 0, 1, 2, 3
  explanation: string;
}

export interface DeepFlashcard {
  term: string;
  definition: string;
  analogy: string;
  applicationHint: string;
}

export interface DeepSlide {
  title: string;
  subtitle: string;
  content: string[];
  frameworkVisual?: string;
  speakerNotes?: string;
}

export interface DeepCurriculumPackage {
  notes: DeepNoteSection[];
  quiz: DeepQuizQuestion[];
  flashcards: DeepFlashcard[];
  slides: DeepSlide[];
  mindMap: {
    name: string;
    children: Array<{
      name: string;
      children?: Array<{ name: string; children?: Array<{ name: string }> }>;
    }>;
  };
}

// Fisher-Yates shuffle with index remapping
export function shuffleOptions(options: string[], correctIndex: number): { shuffled: string[]; newCorrectIndex: number } {
  const arr = options.map((opt, i) => ({ opt, isCorrect: i === correctIndex }));
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  const shuffled = arr.map(item => item.opt);
  const newCorrectIndex = arr.findIndex(item => item.isCorrect);
  return { shuffled, newCorrectIndex };
}

import { PHASE1_DEEP_NOTES } from './phase1DeepNotes';
import { PHASE2_DEEP_NOTES } from './phase2DeepNotes';

// Specialized Sub-Domain Knowledge Modules
const SUB_DOMAIN_REGISTRY: Record<string, DeepNoteSection[]> = {
  ...PHASE2_DEEP_NOTES,
  ...PHASE1_DEEP_NOTES,
  negotiation: [
    {
      title: 'Principled Negotiation & BATNA Architecture',
      definition: 'Negotiation methodology separating relational emotions from objective criteria, anchoring outcomes to a Best Alternative to a Negotiated Agreement (BATNA).',
      deepTheory: [
        'Positional bargaining locks parties into adversarial ego traps where concessions feel like territorial losses. Principled negotiation converts zero-sum conflicts into Pareto-optimal value creation by uncovering underlying interests rather than surface positions.',
        'Your BATNA is your reserve leverage. The Zone of Possible Agreement (ZOPA) exists only in the delta between the buyer maximum willingness-to-pay and seller minimum reservation price.',
        'Mastering tactical empathy through calibrated open-ended questions ("How am I supposed to do that?") forces the counterparty to solve your structural hurdles.'
      ],
      framework: {
        name: 'Verdara P.R.I.S.M. Negotiation Matrix',
        steps: [
          '1. Position vs Interest Decoupling: Probe five layers of "Why" behind their opening stance.',
          '2. BATNA Benchmark: Solidify walkaway alternative before entering the conference room.',
          '3. Objective Criteria Anchoring: Introduce neutral third-party market comps as evaluation standards.',
          '4. Concession Packaging: Never trade single items; exchange trade-offs across multiple orthogonal terms.'
        ],
        matrix: 'High Relational Trust vs. High Transactional Leverage: Focus on Joint Value Creation.'
      },
      caseStudy: {
        company: 'Vanguard Cloud Solutions',
        challenge: 'A Fortune 50 enterprise client demanded a 40% enterprise license discount under threat of RFP cancellation.',
        intervention: 'Uncovered the client CIO was facing strict quarterly capex limits. Vanguard restructured the deal into a 3-year opex subscription with milestone bonuses.',
        outcome: 'Secured $4.2M TCV at full price while lowering client Year 1 cash outflow by 52%.',
        lesson: 'When price appears rigid, expand the negotiating boundary to payment terms, SLA tiers, and publicity rights.'
      },
      terms: ['BATNA (Best Alternative)', 'ZOPA (Zone of Agreement)', 'Reservation Price', 'Calibrated Questions', 'Pareto-Optimal Tradeoff', 'Tactical Empathy'],
      analogy: 'Like two chefs arguing over an orange, only to realize one needs the juice for a beverage and the other needs the peel for a cake.',
      takeaway: 'Never negotiate positions; expand the pie by trading asymmetric value items across multi-dimensional contracts.',
      formulaOrMetric: 'Negotiation Surplus = Buyer Max Reservation Value (Rv_b) - Seller Min Reservation Value (Rv_s)',
      selfAudit: {
        prompt: 'Do you enter high-stakes negotiations with an actionable BATNA or just optimistic hopes?',
        checklist: [
          'Is your walkaway BATNA mathematically quantified before discussions?',
          'Do you ask calibrated "How" and "What" questions rather than closed "Why" accusations?',
          'Have you mapped out tradeable non-monetary currency items in advance?',
          'Do you separate the counterparty personality from the structural problem?'
        ]
      }
    },
    {
      title: 'High-Stakes Multi-Party Deadlock Resolution',
      definition: 'Techniques for navigating multi-stakeholder impasses, coalition dynamics, and psychological anchoring in cross-functional governance.',
      deepTheory: [
        'Multi-party negotiations fail when private side-conversations spawn asymmetric information coalitions that undermine plenary discussions.',
        'Overcoming anchoring bias requires immediate recalibration through factual counter-proposals that disrupt extreme baseline psychological anchors.'
      ],
      framework: {
        name: 'Verdara C.A.S.T. Deadlock Buster',
        steps: [
          '1. Clarify Hidden Coalitions: Map informal power networks behind official voting seats.',
          '2. Anchor Reset: Counter arbitrary demands with third-party empirical benchmarks.',
          '3. Segment Issues: Isolate resolved operational items from disputed economic clauses.',
          '4. Trial Close Sandbox: Implement 60-day reversible pilot clauses to lower perceived transition risk.'
        ],
        matrix: 'Deadlock Severity vs. Time Horizon: High Urgency / High Stakes dictates modular pilot carveouts.'
      },
      caseStudy: {
        company: 'Meridian Health Alliance',
        challenge: 'Three regional hospital boards deadlocked over centralized EMR vendor procurement for 14 months.',
        intervention: 'Introduced an autonomous arbitration committee using a weighted multi-criteria decision matrix with blinded scoring.',
        outcome: 'Consensus achieved in 21 days with 100% board ratification and $12M combined volume licensing savings.',
        lesson: 'Structured decision matrices depersonalize ideological turf wars among institutional stakeholders.'
      },
      terms: ['Anchoring Bias', 'Coalition Dynamics', 'Modular Carveouts', 'Weighted Decision Matrix', 'Multi-Criteria Analysis'],
      analogy: 'Like air traffic controllers untangling a runway bottleneck by staggering arrivals rather than halting all flights.',
      takeaway: 'Depersonalize deadlock by converting subjective political disputes into transparent, weighted scoring matrices.',
      formulaOrMetric: 'Weighted Consensus Score: WCS = Σ(Criterion_Weight_i × Option_Score_i)',
      selfAudit: {
        prompt: 'How do you dismantle bad-faith anchoring attempts during board-level discussions?',
        checklist: [
          'Do you map informal coalitions before general voting sessions?',
          'Are multi-variable options evaluated via objective scoring matrices?',
          'Have fallback pilot trial periods been pre-drafted for contentious terms?'
        ]
      }
    }
  ],

  deepwork: [
    {
      title: 'Attention Economy & Cognitive Depth Engineering',
      definition: 'Systematic discipline of eliminating continuous partial attention to operate at peak cognitive output and induce flow state.',
      deepTheory: [
        'Context switching incurs heavy attention residue. Every notification or quick inbox check fragments cognitive working memory for 23 minutes, reducing IQ equivalents and problem-solving depth.',
        'Deep Work operates under the law of high-performance output: High-Quality Work Produced = (Time Spent) × (Intensity of Focus). Maximizing the focus coefficient yields exponential output gains.'
      ],
      framework: {
        name: 'Verdara F.O.C.U.S. Time Block Matrix',
        steps: [
          '1. Attention Shielding: Implement asynchronous communications and zero-notification morning blocks.',
          '2. Monastic Sprint Protocol: 90-minute ultradian rhythm deep work sprints followed by deliberate active rest.',
          '3. Cognitive Shutdown Ritual: Formal end-of-day task reconciliation to clear Zeigarnik effect loops.',
          '4. Environment Priming: Physical and digital context isolation dedicated exclusively to deep problem solving.'
        ],
        matrix: 'Focus Intensity vs. Task Complexity: Deep Work sprints reserved strictly for non-linear strategic work.'
      },
      caseStudy: {
        company: 'Starlight Software Labs',
        challenge: 'Engineering team output plateaued due to an average of 42 Slack interruptions and 6 meetings per developer daily.',
        intervention: 'Enacted "No-Meeting Deep Mornings" (8am - 12pm) and replaced synchronous standups with async summaries.',
        outcome: 'Pull request velocity increased by 85%, while defect density decreased by 41% over two quarters.',
        lesson: 'Protecting uninterrupted blocks of cognitive focus is the single highest leverage productivity policy for technical teams.'
      },
      terms: ['Attention Residue', 'Ultradian Rhythm', 'Zeigarnik Effect', 'Context Switching Cost', 'Monastic Time Blocking', 'Asynchronous Workflow'],
      analogy: 'Like laser optical physics: diffused light illuminates a wall gently, but focused through a ruby lens, it cuts through industrial steel.',
      takeaway: 'Ruthlessly eliminate low-value context switching during prime cognitive morning hours to maximize deep intellectual throughput.',
      formulaOrMetric: 'Deep Work Output = Total Focus Hours × (Intensity Index [1-10]) / Context Switches',
      selfAudit: {
        prompt: 'How many uninterrupted 90-minute cognitive blocks do you execute each week?',
        checklist: [
          'Are your top 2 priority tasks executed in a zero-notification environment before opening email?',
          'Do you have a clear end-of-day shutdown ritual to quiet mental task residue?',
          'Are meetings consolidated into designated afternoon blocks rather than scattered throughout the day?'
        ]
      }
    }
  ],

  publicpolicy: [
    {
      title: 'AI Governance, Algorithmic Auditing & Ethical Frameworks',
      definition: 'Frameworks for ensuring artificial intelligence models adhere to transparency, fairness, accountability, safety, and regulatory compliance standards.',
      deepTheory: [
        'Algorithmic bias emerges from historical sampling skewed datasets, proxy variables, and uncalibrated loss functions. Addressing disparate impact requires socio-technical auditing and fairness-aware regularization.',
        'The EU AI Act and NIST AI Risk Management Framework classify AI deployments into tiered risk profiles, requiring rigorous conformity assessments for high-risk autonomous decision systems.'
      ],
      framework: {
        name: 'Verdara A.I. G.U.A.R.D. Governance Protocol',
        steps: [
          '1. Lineage & Provenance Tracking: Map training data origins, license legality, and demographic representation.',
          '2. Disparate Impact Auditing: Calculate equal opportunity odds and demographic parity ratios across sub-populations.',
          '3. Red-Teaming & Adversarial Probing: Stress test safety boundaries, prompt injection vectors, and hallucination bounds.',
          '4. Human-in-the-Loop Safeguards: Mandate circuit breakers and explainability dashboards for high-stakes decisions.'
        ],
        matrix: 'Model Autonomy vs. Consequence Severity: High Consequence mandates strict Human-in-the-Loop oversight.'
      },
      caseStudy: {
        company: 'FinGuard Underwriting AI',
        challenge: 'Automated mortgage approval model exhibited a 14% higher rejection disparity on zip-code proxy features.',
        intervention: 'Conducted an algorithmic bias remediation audit, removing proxy correlators and re-weighting objective credit history.',
        outcome: 'Disparate impact ratio normalized to 0.98 compliant with federal standards while maintaining 99.4% loan performance fidelity.',
        lesson: 'Proactive algorithmic audits prevent regulatory penalties and safeguard algorithmic fairness in mission-critical applications.'
      },
      terms: ['Disparate Impact', 'Demographic Parity', 'Model Lineage', 'Red-Teaming', 'Explainable AI (XAI)', 'NIST AI RMF'],
      analogy: 'Like structural civil engineering: we do not permit bridges to open until stress-tested against gale-force winds and earthquake resonances.',
      takeaway: 'Institutionalize algorithmic transparency and fairness audits before deploying autonomous decision systems into public domains.',
      formulaOrMetric: 'Disparate Impact Ratio = P(Positive Outcome | Protected Group) / P(Positive Outcome | Baseline Group) [Threshold ≥ 0.80]',
      selfAudit: {
        prompt: 'Does your technical roadmap include independent adversarial red-teaming and compliance audits?',
        checklist: [
          'Is training data provenance documented in immutable data sheets?',
          'Are models tested for disparate impact across intersectional groups?',
          'Do automated decisions include explainability pathways for end-users?',
          'Is an emergency kill-switch or human-fallback protocol active in production?'
        ]
      }
    }
  ]
};

// Returns enriched notes tailored to the exact topic
export function getEnrichedNotesForTopic(topic: string, count: number = 8): DeepNoteSection[] {
  const normalized = topic.toLowerCase().replace(/[-_/,&]+/g, ' ').replace(/\s+/g, ' ').trim();

  // Check sub-domain matches (supports hyphen/space/underscore variants)
  for (const [key, list] of Object.entries(SUB_DOMAIN_REGISTRY)) {
    const normalizedKey = key.toLowerCase().replace(/[-_/,&]+/g, ' ').replace(/\s+/g, ' ').trim();
    const keyWords = normalizedKey.split(' ').filter(Boolean);
    const matches =
      normalized.includes(normalizedKey) ||
      (keyWords.length > 1 && keyWords.every((w) => normalized.includes(w)));

    if (matches) {
      // Repeat or expand to reach count
      const result: DeepNoteSection[] = [];
      for (let i = 0; i < count; i++) {
        const base = list[i % list.length];
        const cycle = Math.floor(i / list.length);
        const suffixes = [
          '',
          ' — Workplace Application',
          ' — Advanced Practice & Reflection',
          ' — Mastery Capstone'
        ];
        const suffix = suffixes[cycle] || ` — Advanced Track ${cycle + 1}`;
        result.push({
          ...base,
          title: `Module ${i + 1}: ${base.title}${suffix}`,
        });
      }
      return result;
    }
  }

  return [];
}
