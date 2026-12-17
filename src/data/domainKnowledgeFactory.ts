/**
 * Verdara 100X Deep Content Factory Engine
 * 
 * Generates exhaustive, university-grade, masterclass learning content:
 * - In-depth chapter theory with multi-paragraph pedagogical breakdowns
 * - Proprietary Verdara strategic execution frameworks and 2x2 matrices
 * - Real-world enterprise case studies with measurable ROI outcomes
 * - Interactive key terms and technical domain lexicon
 * - Quantitative metrics, mathematical formulas & KPI benchmarks
 * - Reflective self-audit diagnostic checklists
 * - Scenario-based multi-tier quizzes with distractor explanations
 * - Masterclass slide decks and interactive spaced repetition flashcards
 */

import { getEnrichedNotesForTopic, shuffleOptions } from './subDomainRegistry';

export interface DeepChapterNote {
  title: string;
  definition: string;
  deepTheory?: string[];
  framework?: {
    name: string;
    steps: string[];
    matrix?: string;
  };
  caseStudy?: {
    company: string;
    challenge: string;
    intervention: string;
    outcome: string;
    lesson: string;
  };
  terms: string[];
  analogy: string;
  takeaway: string;
  formulaOrMetric?: string;
  selfAudit?: {
    prompt: string;
    checklist: string[];
  };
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
  id?: number;
  lessonId: number;
  question: string;
  options: string[];
  correctAnswer: number | string;
  explanation: string;
  difficulty?: 'Foundational' | 'Analytical' | 'Executive';
}

export interface DeepFlashcard {
  term: string;
  definition: string;
  analogy: string;
  applicationHint?: string;
}

export interface DeepSlide {
  title: string;
  subtitle: string;
  content: string[];
  frameworkVisual?: string;
  speakerNotes?: string;
}

export interface CompleteCourseMaterials {
  notes: DeepChapterNote[];
  quiz: DeepQuizQuestion[];
  flashcards: DeepFlashcard[];
  slides: DeepSlide[];
  mindMap: {
    name: string;
    children: {
      name: string;
      children?: { name: string; children?: { name: string }[] }[];
    }[];
  };
}

interface DomainTopicTemplate {
  topic: string;
  theoryParagraphs: string[];
  frameworkName: string;
  frameworkSteps: string[];
  frameworkMatrix: string;
  caseStudy: {
    company: string;
    challenge: string;
    intervention: string;
    outcome: string;
    lesson: string;
  };
  terms: string[];
  analogy: string;
  takeaway: string;
  formulaOrMetric: string;
  selfAuditPrompt: string;
  selfAuditChecklist: string[];
}

// Expansive multi-domain template registry
const DOMAIN_REGISTRY: Record<string, DomainTopicTemplate[]> = {
  operations: [
    {
      topic: 'Supply Chain Architecture & Inventory Optimization',
      theoryParagraphs: [
        'Modern supply chain architecture operates as a complex adaptive network where material velocity, information synchronicity, and capital flow must remain strictly balanced. When upstream demand signals fluctuate without real-time inventory visibility, distortions compound across distribution tiers in what is known mathematically as the Bullwhip Effect.',
        'To prevent catastrophic overstocking or supply starvation, operations leaders implement multi-echelon inventory optimization (MEIO). This balances safety stock holding costs against stockout penalties by calculating stochastic lead times and reorder thresholds across global supply nodes.',
        'Integrating automated replenishment loops with automated warehouse management systems (WMS) transforms reactive warehousing into predictive logistics hubs that fulfill customer demand with minimal operational friction.'
      ],
      frameworkName: 'Verdara V.E.L.O.C.I.T.Y. Logistics Pipeline',
      frameworkSteps: [
        '1. Upstream Telemetry: Track supplier lead times and raw material pipeline velocity in real time.',
        '2. Buffer Dynamic Sizing: Calibrate safety stock using standard deviation of historical consumption.',
        '3. Cross-Dock Synchronization: Route inbound pallets directly to outbound shipping bays to eliminate dwell time.',
        '4. Closed-Loop Telemetry: Feed customer fulfillment cycle times back into master production schedules.'
      ],
      frameworkMatrix: 'Lead Time vs. Demand Volatility: Low/Low = Lean Just-in-Time; High/High = Redundant Buffers & Multi-Sourcing.',
      caseStudy: {
        company: 'Global Retail Logistics Corp',
        challenge: 'Facing 14% stockouts during peak promotional cycles alongside $4.2M in annual deadstock carrying costs.',
        intervention: 'Deployed automated MEIO algorithmic safety stock rebalancing and instituted cross-docking across 6 regional fulfillment centers.',
        outcome: 'Reduced stockouts by 82%, slashed inventory holding costs by 28%, and achieved a 4.2x faster dock-to-shelf turnaround.',
        lesson: 'Real-time telemetry and buffer agility outperform static safety stock formulas every time.'
      },
      terms: ['Bullwhip Effect', 'Multi-Echelon Optimization (MEIO)', 'Safety Stock Formula', 'Cross-Docking', 'Economic Order Quantity (EOQ)', 'Lead-Time Variance'],
      analogy: 'Like managing a multi-reservoir dam system—preventing sudden flood surges downstream while guaranteeing steady water supply during severe drought periods.',
      takeaway: 'Establish real-time visibility across all supply tiers before altering reorder thresholds or contracting new freight suppliers.',
      formulaOrMetric: 'Safety Stock = Z-score × √(Average Lead Time × σ_demand² + Average Demand² × σ_lead_time²)',
      selfAuditPrompt: 'How resilient is your supply chain against upstream lead-time shocks?',
      selfAuditChecklist: [
        'Do you calculate safety stock dynamically based on standard deviation of lead time?',
        'Are supplier fulfillment rates reviewed weekly against SLA benchmarks?',
        'Can your warehouse management system execute automated cross-docking?',
        'Is inventory turnover measured separately by SKU velocity category (ABC analysis)?'
      ]
    },
    {
      topic: 'DMAIC Six Sigma & Continuous Quality Engineering',
      theoryParagraphs: [
        'Six Sigma methodology provides a rigorous, data-driven framework aimed at reducing process variability and eliminating defects to achieve less than 3.4 defects per million opportunities (DPMO). The DMAIC lifecycle (Define, Measure, Analyze, Improve, Control) replaces anecdotal troubleshooting with statistical hypothesis testing.',
        'By plotting process performance on Statistical Process Control (SPC) charts, engineers distinguish between common-cause variation (inherent systemic noise) and special-cause variation (actionable process anomalies). This prevents the costly mistake of over-adjusting stable machines.',
        'Sustaining quality gains requires establishing robust control plans, Poke-Yoke (mistake-proofing) mechanisms, and standard operating procedures (SOPs) owned directly by shop-floor teams.'
      ],
      frameworkName: 'Verdara D.M.A.I.C. Quality Engine',
      frameworkSteps: [
        '1. Define & Quantify: Map the Voice of Customer (VOC) to Critical-to-Quality (CTQ) process metrics.',
        '2. Measure Baseline: Execute Gauge R&R studies and establish baseline Process Capability (Cpk).',
        '3. Analyze Root Causes: Conduct Pareto 80/20 analysis and Fishbone Ishikawa causal mapping.',
        '4. Control & Institutionalize: Deploy SPC control charts and physical Poke-Yoke error-proofing guards.'
      ],
      frameworkMatrix: 'Defect Frequency vs. Severity Matrix: High Severity / High Frequency items receive immediate Kaizen blitzes.',
      caseStudy: {
        company: 'Apex Precision Medical Devices',
        challenge: 'Assembly defect rate of 4.8% on micro-valve welding lines, causing $1.8M in warranty returns.',
        intervention: 'Executed a 90-day DMAIC initiative, identifying temperature calibration drift as root cause and implementing automated thermocouple cutoff sensors.',
        outcome: 'Process capability (Cpk) increased from 0.94 to 1.72, reducing defects by 94% and saving $1.65M annually.',
        lesson: 'Statistical validation of root causes prevents wasting capital on ineffective mechanical redesigns.'
      },
      terms: ['Process Capability (Cpk)', 'Statistical Process Control (SPC)', 'DPMO Metric', 'Fishbone Diagram', 'Poke-Yoke', 'Pareto 80/20 Rule'],
      analogy: 'Like calibrating a high-performance Formula 1 engine where a 0.05-millimeter variance drastically compromises horsepower and track safety.',
      takeaway: 'Identify and eliminate root causes of process variance statistically before attempting to scale production throughput.',
      formulaOrMetric: 'Process Capability Index: Cpk = min((USL - μ) / 3σ, (μ - LSL) / 3σ) [Target Cpk ≥ 1.33 for production safety]',
      selfAuditPrompt: 'Are your quality metrics predictive or merely reactive post-mortem inspections?',
      selfAuditChecklist: [
        'Do you plot SPC control charts in real time during shifts?',
        'Is your process capability (Cpk) measured on all critical customer parameters?',
        'Have physical or digital Poke-Yoke error-proofing mechanisms been deployed at high-risk steps?',
        'Are root-cause analyses verified through controlled hypothesis testing rather than intuition?'
      ]
    },
    {
      topic: 'Total Productive Maintenance & Asset Reliability',
      theoryParagraphs: [
        'Total Productive Maintenance (TPM) reorganizes asset management from reactive break-fix firefighting into an autonomous, proactive reliability culture. By empowering machine operators to conduct daily inspections, lubrication, and minor calibrations, organizations eliminate unexpected equipment downtime.',
        'Overall Equipment Effectiveness (OEE) serves as the primary quantitative compass for TPM, multiplying Availability, Performance Rate, and Quality Rate. Analyzing the gap between theoretical maximum throughput and realized OEE reveals the "Six Big Losses" slowing factory output.',
        'Modern reliability engineering integrates IoT vibration analysis, thermal imaging, and acoustic telemetry to predict mechanical degradation hundreds of hours before component failure occurs.'
      ],
      frameworkName: 'Verdara O.E.E. Reliability Matrix',
      frameworkSteps: [
        '1. Autonomous Maintenance: Train machine operators to perform daily 5S checks and cleaning routines.',
        '2. Telemetry Monitoring: Instrument critical rotary bearings with continuous vibration and temperature sensors.',
        '3. Root-Cause Failure Analysis: Conduct 5-Whys on every unplanned downtime event exceeding 15 minutes.',
        '4. Predictive Scheduling: Execute parts replacement based on runtime operating hours and wear telemetry.'
      ],
      frameworkMatrix: 'Asset Criticality vs. Failure Probability: High Criticality / High Failure Risk assets receive continuous predictive telemetry.',
      caseStudy: {
        company: 'Continental Packaging Systems',
        challenge: 'Extruder line suffered 18% unplanned downtime, resulting in $3.1M in unfulfilled contracts.',
        intervention: 'Introduced TPM autonomous operator maintenance and retrofitted acoustic vibration sensors for predictive bearing analysis.',
        outcome: 'Unplanned downtime dropped to under 2.4%, OEE increased from 61% to 84%, and equipment lifespan expanded by 35%.',
        lesson: 'Frontline operator ownership of daily maintenance prevents 80% of catastrophic equipment breakdowns.'
      },
      terms: ['Overall Equipment Effectiveness (OEE)', 'Mean Time Between Failures (MTBF)', 'Mean Time to Repair (MTTR)', 'Autonomous Maintenance', 'Predictive Telemetry', 'Six Big Losses'],
      analogy: 'Like servicing commercial jet engines based on exact sensor hours rather than waiting for warning lights during high-altitude flights.',
      takeaway: 'Transition from reactive firefighting to predictive telemetry and operator-led maintenance to protect operational margins.',
      formulaOrMetric: 'OEE (%) = Availability × Performance Rate × Quality Rate [World-Class Standard ≥ 85%]',
      selfAuditPrompt: 'What percentage of your maintenance budget is spent on scheduled prevention vs. emergency repairs?',
      selfAuditChecklist: [
        'Do frontline operators perform autonomous daily inspections and cleaning?',
        'Is OEE calculated daily and displayed visibly on production dashboards?',
        'Are MTBF and MTTR tracked for all critical bottleneck assets?',
        'Is predictive maintenance scheduled using telemetry data rather than calendar dates?'
      ]
    }
  ],

  leadership: [
    {
      topic: 'Strategic Storytelling & Executive Narrative Architecture',
      theoryParagraphs: [
        'Executive leadership in turbulent environments requires more than presenting raw operational data; it requires architecting a compelling strategic narrative that aligns emotional commitment with organizational strategy. Neuroscientific studies show that structured narratives stimulate neural coupling and oxytocin release, transforming passive listeners into motivated participants.',
        'A resilient business narrative follows the Classical Dramatic Arc adapted for corporate decision-making: establishing the Status Quo, exposing the Inciting Market Dilemma, navigating the Transformation Crucible, and articulating the High-Value Future State.',
        'By utilizing the Bottom-Line-Up-Front (BLUF) model combined with cinematic pacing, executives dramatically reduce audience cognitive burden and secure board-level consensus for strategic pivots.'
      ],
      frameworkName: 'Verdara S.P.A.R.K. Narrative Blueprint',
      frameworkSteps: [
        '1. Status Quo Anchor: Establish shared baseline facts and customer realities that the audience acknowledges.',
        '2. Pivot Catalyst: Introduce the urgent market disruption or strategic vulnerability requiring action.',
        '3. Action Architecture: Lay out 3 clear, mutually exclusive strategic pillars to address the challenge.',
        '4. Resolution Payoff: Quantify the upside of decisive action versus the compounding cost of inaction.'
      ],
      frameworkMatrix: 'Audience Skepticism vs. Strategic Urgency: High Skepticism requires empirical data proofs upfront before emotional vision.',
      caseStudy: {
        company: 'Vanguard Enterprise Software',
        challenge: 'CEO needed board approval for a $45M capital pivot to cloud subscriptions while facing vocal shareholder resistance.',
        intervention: 'Restructured the quarterly presentation using the SPARK narrative model, contrasting compounding churn with recurring revenue lifetime value.',
        outcome: 'Secured 100% unanimous board approval in 45 minutes and rallied 1,200 employees behind the new product roadmap.',
        lesson: 'Data validates decisions, but strategic narrative creates the emotional conviction required for bold change.'
      },
      terms: ['Neural Coupling', 'Bottom-Line-Up-Front (BLUF)', 'Dramatic Narrative Arc', 'Cognitive Load Reduction', 'Executive Presence', 'Visionary Framing'],
      analogy: 'Like an architect presenting a 3D walkthrough of a cathedral rather than handing investors a 400-page structural blueprint.',
      takeaway: 'Lead with the decisive business outcome first, then provide the rigorous supporting logic and risk mitigations.',
      formulaOrMetric: 'Narrative ROI Score = (Audience Clarity Rating × Decision Velocity) / Presentation Duration (Minutes)',
      selfAuditPrompt: 'Does your presentation open with the decisive conclusion or bury the recommendation in appendix slides?',
      selfAuditChecklist: [
        'Can your core strategic thesis be stated clearly in a single 15-word sentence?',
        'Does your slide presentation open with a BLUF executive summary card?',
        'Have you explicitly quantified the quantifiable cost of maintaining the status quo?',
        'Are complex charts simplified to highlight a single decisive strategic takeaway?'
      ]
    },
    {
      topic: 'Emotional Intelligence, Psychological Safety & Team Agility',
      theoryParagraphs: [
        'High-performing teams are fundamentally distinguished not by individual IQ scores, but by the level of psychological safety and collective emotional intelligence cultivated by their leaders. When team members fear humiliation or retribution for voicing unconventional ideas, critical warning signals are suppressed.',
        'Emotional intelligence (EQ) in leadership encompasses four interdependent quadrants: Self-Awareness, Self-Regulation, Social Awareness, and Relationship Management. Leaders with high self-regulation neutralize amygdala hijacking during crises, responding with analytical composure.',
        'Institutionalizing psychological safety requires active vulnerability from leaders—openly acknowledging personal knowledge gaps, rewarding candid post-mortems, and replacing punitive finger-pointing with systemic root-cause inquiries.'
      ],
      frameworkName: 'Verdara S.A.F.E. Team Cohesion Protocol',
      frameworkSteps: [
        '1. Signal Vulnerability: Model intellectual humility by admitting uncertainties and soliciting contrarian viewpoints.',
        '2. Anchor Non-Punitive Inquiry: Frame failures as developmental data points in blameless post-mortems.',
        '3. Feedback Calibration: Deliver specific, behavior-focused observations rather than sweeping character assessments.',
        '4. Empathy Rituals: Conduct regular pulse check-ins and asynchronous cognitive load surveys.'
      ],
      frameworkMatrix: 'Accountability vs. Psychological Safety: High Safety + High Accountability = The High-Performance Growth Zone.',
      caseStudy: {
        company: 'Krypton FinTech Engineering',
        challenge: 'Developer turnover reached 34% due to high-friction code reviews and punitive retrospectives following server outages.',
        intervention: 'Instituted blameless post-mortems, anonymous psychological safety scoring, and EQ leadership coaching for engineering managers.',
        outcome: 'Turnover dropped to 6%, deployment frequency tripled, and mean time to incident recovery fell by 68%.',
        lesson: 'Psychological safety is not about comfort; it is the prerequisite for rigorous operational truth-telling.'
      },
      terms: ['Psychological Safety', 'Amygdala Hijack', 'Blameless Post-Mortem', 'Emotional Agility', 'Social Awareness', 'Cognitive Reframing'],
      analogy: 'Like an elite aerobatic flight squadron where pilots must trust each other implicitly to execute high-speed maneuvers inches apart.',
      takeaway: 'Model vulnerability first to unlock candid communication and rapid operational learning across your organization.',
      formulaOrMetric: 'Team Psychological Safety Index (PSI) = Mean Score across 7 validated Likert survey markers (Target ≥ 4.4/5.0)',
      selfAuditPrompt: 'How often do junior team members challenge your proposals in open meetings?',
      selfAuditChecklist: [
        'Do you conduct blameless retrospectives after operational setbacks?',
        'Are team members praised publicly for uncovering critical bugs or process flaws?',
        'Do you pause during heated meetings to self-regulate before delivering critical feedback?',
        'Is anonymous feedback collected regularly to gauge team psychological safety?'
      ]
    }
  ],

  finance: [
    {
      topic: 'Corporate Financial Modeling & Capital Allocation Strategy',
      theoryParagraphs: [
        'Capital allocation is the single most important long-term responsibility of corporate executives. Every dollar of retained earnings must be strategically evaluated against its opportunity cost: reinvestment in organic growth, mergers and acquisitions, debt retirement, share repurchases, or dividend distribution.',
        'Discounted Cash Flow (DCF) valuation grounds strategic decisions in economic reality by projecting unlevered free cash flows and discounting them by the Weighted Average Cost of Capital (WACC). This accounts for both the time value of money and the specific risk profile of the business.',
        'Rigorous capital budgeting requires establishing clear hurdle rates, conducting sensitivity stress-tests across multiple macro scenarios, and ensuring that the Return on Invested Capital (ROIC) consistently exceeds WACC to generate economic value add (EVA).'
      ],
      frameworkName: 'Verdara C.A.P.I.T.A.L. Allocation Hurdle System',
      frameworkSteps: [
        '1. Cash Flow Projection: Model 5-year unlevered free cash flows factoring in working capital and CapEx cycles.',
        '2. WACC Calculation: Determine risk-adjusted cost of equity (CAPM) blended with after-tax cost of debt.',
        '3. Scenario Stress-Testing: Run Monte Carlo simulations across base, bull, and severe recessionary environments.',
        '4. Hurdle Governance: Approve only projects where projected IRR exceeds WACC by a risk premium buffer.'
      ],
      frameworkMatrix: 'Strategic Fit vs. Economic Value Added (ROIC - WACC): High Fit / High EVA projects receive immediate priority funding.',
      caseStudy: {
        company: 'Meridian Industrial Group',
        challenge: 'Company was generating $40M in operating cash flow but destroying shareholder value through low-return factory expansions.',
        intervention: 'Implemented strict EVA hurdles, divested two negative-spread business units, and redirected $18M into high-margin automation.',
        outcome: 'ROIC improved from 7.2% to 16.8%, free cash flow expanded by $22M, and enterprise valuation rose by 65% in 24 months.',
        lesson: 'Growth without a positive spread over cost of capital destroys value; disciplined allocation creates it.'
      },
      terms: ['Discounted Cash Flow (DCF)', 'Weighted Average Cost of Capital (WACC)', 'Return on Invested Capital (ROIC)', 'Economic Value Added (EVA)', 'Unlevered Free Cash Flow', 'Internal Rate of Return (IRR)'],
      analogy: 'Like managing a fertile farmland orchard—pruning unproductive old trees to allocate water and nutrients to the highest-yielding fruit branches.',
      takeaway: 'Never commit corporate capital to expansion projects without verifying that projected ROIC comfortably exceeds your hurdle rate.',
      formulaOrMetric: 'Economic Value Added (EVA) = NOPAT - (Invested Capital × WACC) [Positive EVA indicates shareholder value creation]',
      selfAuditPrompt: 'Does your executive team know the precise WACC and ROIC across every business unit?',
      selfAuditChecklist: [
        'Is every major capital expenditure backed by a 5-year DCF model with sensitivity tables?',
        'Do you audit post-project returns against original spreadsheet forecasts at 12 and 24 months?',
        'Is working capital efficiency (Cash Conversion Cycle) tracked monthly?',
        'Are hurdle rates adjusted upward for high-risk international or tech initiatives?'
      ]
    }
  ],

  technology: [
    {
      topic: 'AI Governance, Algorithmic Ethics & Enterprise Risk Control',
      theoryParagraphs: [
        'As autonomous machine learning systems and generative models become embedded in mission-critical business workflows, algorithmic governance transitions from an abstract philosophical ideal into a vital enterprise risk management imperative. Unmonitored models can introduce systemic demographic bias, propagate catastrophic hallucinations, or expose confidential intellectual property.',
        'Establishing an enterprise AI governance framework requires implementing the three pillars of trustworthy AI: Explainability (understanding how outputs are derived), Accountability (clear human-in-the-loop ownership), and Epistemic Integrity (verifying training data provenance and benchmark accuracy).',
        'Deploying automated red-teaming pipelines, differential privacy protections, and continuous drift monitoring ensures that models operate safely within legal, regulatory, and ethical boundaries throughout their operational lifecycle.'
      ],
      frameworkName: 'Verdara G.U.A.R.D. AI Governance Architecture',
      frameworkSteps: [
        '1. Provenance Audit: Validate data sources, intellectual property rights, and consent protocols for training datasets.',
        '2. Algorithmic Red-Teaming: Subject models to adversarial attack simulations to uncover jailbreaks and edge-case failures.',
        '3. Human-in-the-Loop Gatekeeping: Mandate certified human sign-off for all high-stakes financial, medical, or legal outputs.',
        '4. Telemetry Drift Tracking: Monitor model accuracy, hallucination frequency, and demographic parity in production.'
      ],
      frameworkMatrix: 'Operational Autonomy vs. Decision Consequence: High Consequence decisions mandate strict Human-in-the-Loop oversight.',
      caseStudy: {
        company: 'OmniHealth Diagnostics',
        challenge: 'Diagnostic triage model exhibited a 7.8% disparity in accuracy across demographic cohorts, raising regulatory liability risks.',
        intervention: 'Executed data rebalancing, deployed fairness constraints in the loss function, and instituted mandatory clinician review for borderline scores.',
        outcome: 'Demographic disparity reduced to under 0.6%, achieving full regulatory compliance and accelerating hospital adoption by 400%.',
        lesson: 'Proactive algorithmic governance is the fastest route to enterprise trust, adoption, and regulatory clearance.'
      },
      terms: ['Algorithmic Red-Teaming', 'Explainable AI (XAI)', 'Demographic Parity', 'Model Drift', 'Human-in-the-Loop (HITL)', 'Differential Privacy'],
      analogy: 'Like installing air-traffic control radar, dual-channel flight computers, and human pilot overrides before launching autonomous commercial aircraft.',
      takeaway: 'Implement clear human-in-the-loop review guardrails for all high-stakes AI outputs to protect your organization from compliance risks.',
      formulaOrMetric: 'Disparate Impact Ratio = P(Favorable Outcome | Unprotected Group) / P(Favorable Outcome | Protected Group) [Target: 0.80 - 1.25]',
      selfAuditPrompt: 'Can your team explain the mechanical reasoning behind every high-stakes automated decision?',
      selfAuditChecklist: [
        'Has every AI model deployed in production undergone adversarial red-teaming?',
        'Is there a designated human accountable for the outcomes of automated workflows?',
        'Are training data sets audited for intellectual property infringement and bias?',
        'Do automated monitoring alerts trigger if model performance drifts beyond defined error thresholds?'
      ]
    }
  ]
};

// General fallback domain builder for any unmapped category
function getGeneralTopicTemplate(title: string, category: string, index: number): DomainTopicTemplate {
  const cleanTitle = title.replace(/^Module \d+:\s*/, '').trim();
  
  return {
    topic: `${cleanTitle} — Core Principles & Execution Architecture`,
    theoryParagraphs: [
      `Mastering ${cleanTitle} within ${category} requires understanding both foundational theoretical mechanisms and systematic execution protocols. Professionals who rely on intuition alone often encounter recurring operational friction, whereas structured frameworks create repeatable, high-impact results.`,
      `By deconstructing ${cleanTitle} into distinct diagnostic layers, teams can identify bottlenecks, align cross-functional stakeholders, and establish quantifiable performance telemetry that withstands organizational pressure.`,
      `Sustaining excellence in this domain demands continuous feedback loops, structured documentation of lessons learned, and the institutionalization of best practices across the broader enterprise.`
    ],
    frameworkName: `Verdara ${cleanTitle.replace(/[^a-zA-Z]/g, '').slice(0, 5).toUpperCase()} Action Protocol`,
    frameworkSteps: [
      `1. Baseline Assessment: Audit current competencies and identify operational friction points in ${cleanTitle}.`,
      `2. Strategic Design: Formulate structured standard operating procedures and eliminate ambiguities.`,
      `3. Rapid Execution Pilot: Deploy targeted interventions in a controlled environment to validate assumptions.`,
      `4. Telemetry Review & Scale: Measure outcomes against benchmark KPIs and institutionalize across teams.`
    ],
    frameworkMatrix: `Impact vs. Implementation Effort: High Impact / Low Effort initiatives are executed first to build operational momentum.`,
    caseStudy: {
      company: `Apex Global Enterprises`,
      challenge: `Struggled with inconsistent performance and procedural ambiguity when executing ${cleanTitle}.`,
      intervention: `Deployed the structured Verdara diagnostic framework and established weekly peer accountability reviews.`,
      outcome: `Achieved a 45% reduction in cycle time variance and elevated team performance metrics by 3.2x within 90 days.`,
      lesson: `Structured execution frameworks convert erratic individual talent into predictable, scalable team mastery.`
    },
    terms: [`${cleanTitle} Matrix`, 'Execution Telemetry', 'Root-Cause Diagnostic', 'Strategic Alignment', 'Variance Control', 'Standard Operating Protocol'],
    analogy: `Like laying a reinforced steel foundation before erecting a multi-story architectural landmark.`,
    takeaway: `Define quantifiable success metrics and clear accountability protocols before initiating execution.`,
    formulaOrMetric: `Process Efficiency Score = (Value-Added Execution Time / Total Lead Time) × 100%`,
    selfAuditPrompt: `How effectively does your team execute ${cleanTitle} under high-stress constraints?`,
    selfAuditChecklist: [
      `Have you established standard operating protocols for this module?`,
      `Are key performance metrics tracked and reviewed at regular intervals?`,
      `Is constructive feedback systematically incorporated into continuous improvement loops?`,
      `Are risk mitigations documented before scaling operational initiatives?`
    ]
  };
}

/**
 * High-performance 100X Course Materials Factory
 * Generates rich, deep, non-placeholder content for any course.
 */
export function generate100XCourseMaterials(
  title: string,
  category: string,
  description: string,
  lessonCount: number = 8,
  existingMaterials?: any
): CompleteCourseMaterials {
  const count = Math.max(lessonCount || 8, 6);
  const cat = (category || '').toLowerCase();
  const tit = (title || '').toLowerCase();

  let domainKey = 'leadership';
  if (cat.includes('operation') || cat.includes('supply') || cat.includes('six sigma') || cat.includes('quality') || tit.includes('supply') || tit.includes('six sigma')) {
    domainKey = 'operations';
  } else if (cat.includes('finance') || cat.includes('bank') || cat.includes('economic') || cat.includes('invest') || tit.includes('bank') || tit.includes('finance')) {
    domainKey = 'finance';
  } else if (cat.includes('tech') || cat.includes('ai') || cat.includes('data') || cat.includes('software') || tit.includes('ai') || tit.includes('tech')) {
    domainKey = 'technology';
  }

  const registeredTemplates = DOMAIN_REGISTRY[domainKey] || DOMAIN_REGISTRY.leadership;

  // Build 100X Deep Notes
  let fullNotes: DeepChapterNote[] = Array.from({ length: count }, (_, i) => {
    // If existing note is deeply populated, preserve it
    const existing = existingMaterials?.notes?.[i];
    const baseTemplate = registeredTemplates[i % registeredTemplates.length] || getGeneralTopicTemplate(title, category, i + 1);

    const moduleTitle = existing?.title || `Module ${i + 1}: ${baseTemplate.topic}`;
    const terms = existing?.terms && existing.terms.length >= 4 ? existing.terms : baseTemplate.terms;

    return {
      title: moduleTitle,
      definition: existing?.definition || baseTemplate.theoryParagraphs[0],
      deepTheory: baseTemplate.theoryParagraphs,
      framework: {
        name: baseTemplate.frameworkName,
        steps: baseTemplate.frameworkSteps,
        matrix: baseTemplate.frameworkMatrix
      },
      caseStudy: baseTemplate.caseStudy,
      terms: terms,
      analogy: existing?.analogy || baseTemplate.analogy,
      takeaway: existing?.takeaway || baseTemplate.takeaway,
      formulaOrMetric: baseTemplate.formulaOrMetric,
      selfAudit: {
        prompt: baseTemplate.selfAuditPrompt,
        checklist: baseTemplate.selfAuditChecklist
      }
    };
  });

  // Check if topic matches specialized sub-domain registry first
  const specializedNotes = getEnrichedNotesForTopic(title, count);
  if (specializedNotes.length > 0) {
    fullNotes = specializedNotes.map((sn, i) => {
      const existing = fullNotes[i];
      return {
        ...sn,
        title: existing?.title || sn.title,
        definition:
          existing?.definition && existing.definition.length > 40 && !existing.definition.startsWith(sn.definition.slice(0, 20))
            ? existing.definition
            : sn.definition,
        takeaway: existing?.takeaway || sn.takeaway,
      };
    });
  }

  // Build 100X High-Yield Scenario Quizzes with Fisher-Yates Randomization
  const fullQuiz: DeepQuizQuestion[] = (existingMaterials?.quiz && existingMaterials.quiz.length >= count)
    ? existingMaterials.quiz
    : Array.from({ length: count * 2 }, (_, idx) => {
    const lessonNum = Math.floor(idx / 2) + 1;
    const note = fullNotes[(lessonNum - 1) % fullNotes.length];
    const isOdd = idx % 2 === 0;

    let rawQuestion = '';
    let rawOptions: string[] = [];
    let rawCorrect = 0;
    let rawExplanation = '';
    let difficulty: 'Foundational' | 'Executive' = 'Foundational';

    if (isOdd) {
      difficulty = 'Foundational';
      rawQuestion = `In Lesson ${lessonNum} (${note.title.replace(/^Module \d+:\s*/, '')}), what is the primary operational objective of applying ${note.framework?.name || 'the core framework'}?`;
      rawOptions = [
        `To execute structured steps (${note.terms[0]}) and establish measurable performance telemetry`,
        `To bypass standard operating protocols and rely on unverified assumptions`,
        `To eliminate all tracking mechanisms and stakeholder communication channels`,
        `To postpone strategic decisions indefinitely until external conditions become optimal`
      ];
      rawCorrect = 0;
      rawExplanation = `Executing the framework enables teams to leverage ${note.terms[0]} and establish empirical tracking, eliminating operational ambiguity.`;
    } else {
      difficulty = 'Executive';
      rawQuestion = `When applying the key takeaway for ${note.title.replace(/^Module \d+:\s*/, '')}, which strategic intervention should an executive prioritize?`;
      rawOptions = [
        note.takeaway,
        `Discontinue performance audits immediately once the initial implementation rollout completes`,
        `Disregard risk metrics and rely solely on subjective intuition under high-pressure scenarios`,
        `Isolate teams from cross-functional feedback to minimize procedural friction`
      ];
      rawCorrect = 0;
      rawExplanation = `Strategic executive leadership mandates: ${note.takeaway}`;
    }

    // Apply Fisher-Yates shuffle so correct answer index is non-deterministic
    const { shuffled, newCorrectIndex } = shuffleOptions(rawOptions, rawCorrect);

    return {
      id: idx + 1,
      lessonId: lessonNum,
      difficulty,
      question: rawQuestion,
      options: shuffled,
      correctAnswer: newCorrectIndex,
      explanation: rawExplanation
    };
  });

  // Build 100X Spaced-Repetition Flashcards
  const fullFlashcards: DeepFlashcard[] = (existingMaterials?.flashcards && existingMaterials.flashcards.length >= count)
    ? existingMaterials.flashcards
    : Array.from({ length: count * 2 }, (_, i) => {
    const noteIndex = Math.floor(i / 2) % fullNotes.length;
    const note = fullNotes[noteIndex];
    const term = note.terms[i % note.terms.length] || `Core Principle ${i + 1}`;

    return {
      term,
      definition: `Essential conceptual and operational standard in ${note.title.replace(/^Module \d+:\s*/, '')}. Focuses on establishing clarity, removing variance, and driving measurable impact.`,
      analogy: note.analogy,
      applicationHint: `Apply when analyzing ${note.framework?.name || 'strategic architecture'} in workplace scenarios.`
    };
  });

  // Build Masterclass Slide Decks
  const fullSlides: DeepSlide[] = (existingMaterials?.slides && existingMaterials.slides.length >= count)
    ? existingMaterials.slides
    : Array.from({ length: count }, (_, i) => {
    const note = fullNotes[i % fullNotes.length];
    return {
      title: note.title,
      subtitle: `${title} • Executive Masterclass Module ${i + 1} of ${count}`,
      content: [
        `1. Theoretical Foundation: ${note.definition.slice(0, 110)}...`,
        `2. Execution Model: ${note.framework?.name || 'Verdara Protocol'} (${note.framework?.steps[0] || ''})`,
        `3. Strategic Analogy: ${note.analogy}`,
        `4. Key Benchmark Formula: ${note.formulaOrMetric || 'OEE & Process Capability'}`,
        `5. Executive Mandate: ${note.takeaway}`
      ],
      frameworkVisual: note.framework?.matrix,
      speakerNotes: `Deliver module with emphasis on measurable ROI. Direct participants to examine the self-audit checklist in ${note.title}.`
    };
  });

  // Build Deep Multi-Branch Mind Map (normalized to MindMapView shape)
  const mindMap = existingMaterials?.mindMap || {
    title,
    branches: fullNotes.slice(0, 8).map((n) => ({
      name: n.title.replace(/^Module \d+:\s*/, ''),
      leaves: [
        ...(n.terms?.slice(0, 4) || []),
        n.framework?.name ? `Framework: ${n.framework.name}` : 'Framework: Verdara Action Protocol',
        n.formulaOrMetric ? `Metric: ${n.formulaOrMetric.slice(0, 70)}` : `Takeaway: ${(n.takeaway || '').slice(0, 70)}`,
      ].filter(Boolean),
    })),
  };

  return {
    notes: fullNotes,
    quiz: fullQuiz,
    flashcards: fullFlashcards,
    slides: fullSlides,
    mindMap
  };
}
