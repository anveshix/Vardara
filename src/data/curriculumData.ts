import { PHASE1_AI_ERA_COURSES } from './phase1Curriculum';
import { PHASE2_GROWTH_MARKET_COURSES } from './phase2Curriculum';

export interface SyllabusTopic {
  lesson_number?: number;
  week?: number;
  title: string;
  theme?: string;
  topics?: string[];
  lectures?: { number: number; title: string }[];
  readings?: {
    required?: string[];
    recommended?: string[];
  };
}

export interface CurriculumCourse {
  id: string;
  title: string;
  publisher: string;
  content_developer: string;
  target_audience_level: 'Intermediate / +2 Level' | 'Graduate / Professional Level';
  difficulty_level: string;
  lessons_count: number;
  duration?: string;
  price_usd: number;
  original_price_usd?: number;
  students_enrolled: number;
  course_overview: string;
  category: string;
  icon: string;
  tagline: string;
  syllabus: SyllabusTopic[];
}

export const INTERMEDIATE_PLUS2_COURSES: CurriculumCourse[] = [
  {
    id: "building-self-confidence",
    title: "Building Self Confidence & Executive Presence",
    publisher: "Verdara Institute of Personal Development",
    content_developer: "Verdara Behavioral Science Faculty",
    target_audience_level: "Intermediate / +2 Level",
    difficulty_level: "Beginner / +2 Level",
    lessons_count: 1,
    price_usd: 0,
    students_enrolled: 16,
    course_overview: "An introductory, high-impact module designed to establish foundational self-esteem, master cognitive reframing, and overcome personal or social anxiety.",
    category: "Personal Leadership & Confidence",
    icon: "🌟",
    tagline: "Establish foundational self-esteem and overcome personal or social evaluation anxiety.",
    syllabus: [
      {
        lesson_number: 1,
        title: "Understanding the Dimensions of Confidence",
        topics: [
          "Linguistic nuances of confidence and cognitive self-efficacy models",
          "Distinction between situational confidence and core self-esteem",
          "Overcoming the fear of social evaluation and public performance anxiety",
          "Strategies for developing a proactive, resilient self-image"
        ]
      }
    ]
  },
  {
    id: "pace-career-enhancement-program",
    title: "PACE (Personal Advancement & Career Enhancement) Program",
    publisher: "Verdara Global Workforce Initiative",
    content_developer: "Verdara Enterprise Execution Lab",
    target_audience_level: "Intermediate / +2 Level",
    difficulty_level: "Intermediate / +2 Level / Entry-Level Workers",
    lessons_count: 5,
    duration: "80 Hours",
    price_usd: 0,
    students_enrolled: 1420,
    course_overview: "A rigorous life-skills training framework designed to build foundational execution and coordination skills, demonstrably raising productivity by up to 13.5% through collaborative behavioral training.",
    category: "Workplace Execution & Productivity",
    icon: "🚀",
    tagline: "Proven life-skills framework demonstrably boosting workplace execution and coordination.",
    syllabus: [
      {
        lesson_number: 1,
        title: "Time Management & Operational Discipline",
        topics: [
          "Task prioritization strategies under assembly or operational constraints",
          "Balancing personal duties with workplace accountability",
          "Identifying and eliminating time-wasting behaviors and context switches"
        ]
      },
      {
        lesson_number: 2,
        title: "Effective Workplace Communication",
        topics: [
          "Transmitting messages clearly in structured operational environments",
          "Active listening techniques to minimize operational misunderstandings",
          "Overcoming communication anxiety in multi-tiered management systems"
        ]
      },
      {
        lesson_number: 3,
        title: "Analytical Problem Solving",
        topics: [
          "Basic problem identification techniques and 5-Whys analysis",
          "Root cause analysis in sequential work processes",
          "Formulating and documenting simple, executable standard operating solutions"
        ]
      },
      {
        lesson_number: 4,
        title: "Strategic Decision-Making Under Constraints",
        topics: [
          "Evaluating immediate vs. long-term impacts of operational choices",
          "Risk assessments for simple workflow variables",
          "Collaborative decision-making within peer cohort production lines"
        ]
      },
      {
        lesson_number: 5,
        title: "Team Simulation Capstone",
        topics: [
          "Planning and executing an end-to-end product delivery simulation",
          "Coordinating tasks across parallel peer production lines",
          "Real-time observation, peer feedback loops, and performance evaluations"
        ]
      }
    ]
  },
  {
    id: "corporate-etiquette",
    title: "Corporate Etiquette & Executive Decorum",
    publisher: "Verdara Professional Standards Council",
    content_developer: "Verdara Executive Leadership Faculty",
    target_audience_level: "Intermediate / +2 Level",
    difficulty_level: "Beginner / +2 Level / Career Transition",
    lessons_count: 17,
    price_usd: 9.0,
    original_price_usd: 19.0,
    students_enrolled: 6,
    course_overview: "Essential guide to conducting oneself professionally and maintaining decorum within a formal business or corporate environment.",
    category: "Professional Manners & Decorum",
    icon: "👔",
    tagline: "Conduct yourself with poise and professional decorum in corporate environments.",
    syllabus: [
      {
        lesson_number: 1,
        title: "Foundations of Professional Conduct",
        topics: [
          "Defining corporate etiquette and its impact on career trajectories",
          "The role of professional presentation and self-respect in business settings"
        ]
      },
      {
        lesson_number: 2,
        title: "Office Behavior and Boundary Management",
        topics: [
          "Understanding workspace boundaries and open-plan etiquette",
          "Managing peer interactions, personal device protocols, and noise discipline"
        ]
      },
      {
        lesson_number: 3,
        title: "Written & Digital Etiquette",
        topics: [
          "Structure and tone of corporate emails and asynchronous briefs",
          "Responding to communications within professional SLA limits",
          "Instant messaging decorum on enterprise chat platforms (Slack/Teams)"
        ]
      },
      {
        lesson_number: 4,
        title: "Meeting and Collaborative Decorum",
        topics: [
          "Punctuality and active preparation for executive team meetings",
          "Respectful listening and speaking protocols during group collaborations"
        ]
      }
    ]
  },
  {
    id: "basics-of-banking",
    title: "Basics of Banking & Financial Intermediation",
    publisher: "Verdara Financial Literacy & Banking Academy",
    content_developer: "Verdara Banking & Economics Faculty",
    target_audience_level: "Intermediate / +2 Level",
    difficulty_level: "Beginner / +2 Level / Vocational",
    lessons_count: 13,
    price_usd: 9.0,
    students_enrolled: 5,
    course_overview: "A clear, accessible guide breaking down the foundational role, structure, and core services of modern banking and payment systems.",
    category: "Financial Literacy & Banking",
    icon: "🏦",
    tagline: "Understand the structural role, services, and operations of modern banking.",
    syllabus: [
      {
        lesson_number: 1,
        title: "Defining the Bank and Financial Intermediation",
        topics: [
          "Analyzing the functional architecture and economic definition of commercial banks",
          "The legal, corporate, and regulatory recognition of banking institutions"
        ]
      },
      {
        lesson_number: 2,
        title: "Primary Banking Services and Accounts",
        topics: [
          "Differences between basic deposit accounts (savings, checking, term deposits)",
          "Understanding interest rates, compounding, and basic credit facilities"
        ]
      },
      {
        lesson_number: 3,
        title: "Customer Interface and Operational Security",
        topics: [
          "Handling transaction processing and client identity verification (KYC/AML)",
          "Digital payment gateways, fraud prevention, and operational safety"
        ]
      }
    ]
  },
  {
    id: "basics-of-monetary-economics",
    title: "Basics of Monetary Economics & Central Banking",
    publisher: "Verdara Macroeconomics & Policy Institute",
    content_developer: "Verdara Economic Research Council",
    target_audience_level: "Intermediate / +2 Level",
    difficulty_level: "Beginner / +2 Level / Academic",
    lessons_count: 10,
    price_usd: 9.0,
    students_enrolled: 5,
    course_overview: "A vital foundational course detailing how money supply, interest rate cycles, and central bank policies drive macroeconomic stability.",
    category: "Macroeconomics & Monetary Policy",
    icon: "📈",
    tagline: "Explore how monetary supply, inflation, and central banking fuel modern economies.",
    syllabus: [
      {
        lesson_number: 1,
        title: "Introduction to Monetary Theory",
        topics: [
          "Defining monetary economics and the evolutionary mechanics of currency",
          "How money serves as a unit of account, medium of exchange, and store of value"
        ]
      },
      {
        lesson_number: 2,
        title: "Central Banking and Policy Controls",
        topics: [
          "The role of central banks in managing money supply and targeting inflation",
          "Understanding interest rate adjustments, reserve ratios, and open market operations"
        ]
      }
    ]
  }
];

export const GRADUATE_PROFESSIONAL_COURSES: CurriculumCourse[] = [
  {
    id: "soft-skill-development",
    title: "Soft Skill Development & Interpersonal Mastery",
    publisher: "Verdara Cognitive & Behavioral Research Academy",
    content_developer: "Verdara Department of Interpersonal Dynamics & Leadership",
    target_audience_level: "Graduate / Professional Level",
    difficulty_level: "Undergraduate / Graduate / Professional",
    lessons_count: 40,
    duration: "8 Weeks",
    price_usd: 0,
    students_enrolled: 850,
    course_overview: "A comprehensive master curriculum mapping the behavioral, communication, psychological, and survival skills necessary for leadership in complex social environments.",
    category: "Leadership & Interpersonal Mastery",
    icon: "🎓",
    tagline: "Master-level curriculum mapping behavioral, communication, and emotional resilience.",
    syllabus: [
      {
        week: 1,
        title: "Communication Skills 1: The Basics",
        theme: "Basics of communication",
        lectures: [
          { number: 1, title: "Understanding the Communicative Environment – I" },
          { number: 2, title: "Understanding the Communicative Environment – II" },
          { number: 3, title: "What to listen for and why?" },
          { number: 4, title: "When to speak and how?" },
          { number: 5, title: "Starting and Sustaining a Conversation" }
        ]
      },
      {
        week: 2,
        title: "Communication Skills 2: Presentation & Interaction",
        theme: "Presentation and interaction basics",
        lectures: [
          { number: 6, title: "What to Present and How Part – I" },
          { number: 7, title: "What to Present and How Part – II" },
          { number: 8, title: "Multimedia Presentation: Understanding the Basics" },
          { number: 9, title: "Communication Styles" },
          { number: 10, title: "Speaking in Groups" }
        ]
      },
      {
        week: 3,
        title: "Visual, Nonverbal and Aural Communication",
        theme: "Visual, nonverbal and aural communication",
        lectures: [
          { number: 11, title: "The World of Visual Culture I" },
          { number: 12, title: "Visual Perception" },
          { number: 13, title: "The Aural : Its relevance and Impact" },
          { number: 14, title: "The Body and the Way It Communicates" },
          { number: 15, title: "The Face, Its Expressions and What It Says" }
        ]
      },
      {
        week: 4,
        title: "Interpersonal Dynamics, Groups & Conflicts",
        theme: "Interpersonal communication and group dynamics",
        lectures: [
          { number: 16, title: "Building Relationships" },
          { number: 17, title: "Understanding Group Dynamics - I" },
          { number: 18, title: "Understanding Group Dynamics - II" },
          { number: 19, title: "Groups, Conflicts and their Resolution" },
          { number: 20, title: "Social Network, Media and Extending Our Identity" }
        ]
      },
      {
        week: 5,
        title: "Emotional Maturity, Intelligence & Empathy",
        theme: "Emotional maturity and intelligence",
        lectures: [
          { number: 21, title: "How Emotionally Mature Are You" },
          { number: 22, title: "Improving Your Emotional Intelligence" },
          { number: 23, title: "Empathy" },
          { number: 24, title: "Intrapersonal Communication" },
          { number: 25, title: "Change Tolerance" }
        ]
      },
      {
        week: 6,
        title: "Creativity, Critical Thinking & Problem Solving",
        theme: "Creativity, critical thinking and problem solving",
        lectures: [
          { number: 26, title: "Creativity : What Does It Mean" },
          { number: 27, title: "Creativity : A Detailed Exploration" },
          { number: 28, title: "Creativity : Activities Applied" },
          { number: 29, title: "Creativity at Workplace" },
          { number: 30, title: "Creativity, Critical Thinking and Problem Solving" }
        ]
      },
      {
        week: 7,
        title: "Motivation, Persuasion, Negotiation & Leadership",
        theme: "Motivation, persuasion, negotiation and leadership",
        lectures: [
          { number: 31, title: "Motivating Oneself" },
          { number: 32, title: "The art of Persuasion - I" },
          { number: 33, title: "The art of Persuasion - II" },
          { number: 34, title: "From Persuasion to Negotiation" },
          { number: 35, title: "Leadership and Motivating Others" }
        ]
      },
      {
        week: 8,
        title: "Essential Survival Strategies & Work-Life Balance",
        theme: "Essential and vocational skills: survival strategies",
        lectures: [
          { number: 36, title: "Managing Time" },
          { number: 37, title: "Managing Stress" },
          { number: 38, title: "Resilience" },
          { number: 39, title: "Work - Life Balance" },
          { number: 40, title: "Applying Soft Skills to Workplace" }
        ]
      }
    ]
  },
  {
    id: "ai-ethics-and-governance",
    title: "Ethics and Governance of Artificial Intelligence",
    publisher: "Verdara Institute for AI Governance & Public Policy",
    content_developer: "Verdara Technology Ethics & Digital Governance Fellows",
    target_audience_level: "Graduate / Professional Level",
    difficulty_level: "Graduate Level (Public Policy & Technology Ethics)",
    lessons_count: 9,
    duration: "9 Weeks",
    price_usd: 0,
    students_enrolled: 320,
    course_overview: "A high-intensity policy bootcamp for transformative leaders. Examines the norms, values, and strategic governance frameworks shaping AI systems through critical policy evaluation, algorithmic auditing, and risk management.",
    category: "AI Ethics & Public Policy Governance",
    icon: "⚖️",
    tagline: "Examine norms, moral responsibility, and institutional governance shaping artificial intelligence.",
    syllabus: [
      {
        week: 1,
        title: "INTEGRITY & EPISTEMIC SAFETY",
        topics: [
          "Evaluating AI-augmented knowledge production and cognitive biases",
          "Intellectual property value and knowledge preservation models"
        ]
      },
      {
        week: 2,
        title: "TRANSPARENCY & EXPLAINABILITY",
        topics: [
          "Relying on machine intelligence vs. human professional judgment",
          "Mitigating deceptive and hallucinatory outputs in large models",
          "Establishing human-in-the-loop oversight guardrails"
        ]
      },
      {
        week: 3,
        title: "ACCOUNTABILITY & LIABILITY",
        topics: [
          "Ethical and mechanical challenges of programming moral choices into autonomous systems",
          "Legal liability and organizational accountability frameworks for algorithmic failure"
        ]
      },
      {
        week: 4,
        title: "FAIRNESS & ALGORITHMIC BIAS",
        topics: [
          "Balancing algorithmic optimization with equitable demographic treatment",
          "Preventing systemic bias and disparate impact in model deployment"
        ]
      },
      {
        week: 5,
        title: "CONTROL, PRIVACY & SURVEILLANCE",
        topics: [
          "Balancing public safety with fundamental personal privacy rights",
          "Data provenance, digital reputation scores, and algorithmic surveillance guardrails"
        ]
      },
      {
        week: 6,
        title: "SUSTAINABILITY & INFRASTRUCTURE COSTS",
        topics: [
          "Planetary costs: compute energy consumption, water cooling, and carbon footprints",
          "Aligning machine learning infrastructure with sustainable development goals"
        ]
      },
      {
        week: 7,
        title: "POLICY MEMO STRATEGY & EVALUATION",
        topics: [
          "Collaborative drafting and structured evaluation of institutional AI policy briefs"
        ]
      },
      {
        week: 8,
        title: "DEMOCRACY & INFORMATION INTEGRITY",
        topics: [
          "The impact of AI-mediated recommendation feeds on public consensus",
          "Platform governance vs. free discourse in synthetic media generation"
        ]
      },
      {
        week: 9,
        title: "GLOBAL INTEROPERABILITY & STANDARDS",
        topics: [
          "Harmonizing AI governance across international legal systems",
          "Developing global technical safety standards and safety benchmarks"
        ]
      }
    ]
  },
  {
    id: "critical-thinking-problem-solving",
    title: "Critical Thinking & Systematic Problem Solving",
    publisher: "Verdara Applied Logic & Decision Systems Lab",
    content_developer: "Verdara Critical Reasoning Faculty",
    target_audience_level: "Graduate / Professional Level",
    difficulty_level: "Undergraduate / Graduate",
    lessons_count: 12,
    price_usd: 0,
    students_enrolled: 410,
    course_overview: "Integrates structured problem-solving frameworks with rigorous philosophical reasoning tools, teaching professionals how to deconstruct complex arguments, eliminate cognitive biases, and drive robust solutions.",
    category: "Analytical Reasoning & Decision Making",
    icon: "🧠",
    tagline: "Rigorous analytical reasoning tools to identify cognitive biases and evaluate arguments.",
    syllabus: [
      {
        lesson_number: 1,
        title: "A Problem Solving Framework",
        topics: [
          "Defining problems rigorously and stress-testing underlying assumptions",
          "Multi-dimensional option generation and systematic consequence scanning"
        ]
      },
      {
        lesson_number: 2,
        title: "Identifying & Defining a Problem",
        topics: [
          "Problem context gathering in complex multidisciplinary environments",
          "Differentiating superficial symptoms from systemic root causes"
        ]
      },
      {
        lesson_number: 3,
        title: "Arguments and Fallacies",
        topics: [
          "Inductive, deductive, and abductive logic architectures",
          "Spotting and refuting formal and informal logical fallacies"
        ]
      },
      {
        lesson_number: 4,
        title: "Cognitive Biases and Decision Anchors",
        topics: [
          "Overcoming cognitive biases (anchoring, confirmation, framing heuristics)",
          "Empathetic inquiry to establish rational consensus across teams"
        ]
      },
      {
        lesson_number: 5,
        title: "Ethical Reasoning & Trade-off Analysis",
        topics: [
          "Applying ethical principles to high-stakes organizational dilemmas",
          "Reflective equilibrium: reconciling operational metrics with ethical mandates"
        ]
      },
      {
        lesson_number: 6,
        title: "Effectiveness Monitoring & Evaluation Design",
        topics: [
          "Formulating objective metrics for solution performance tracking",
          "Designing robust test pilots to validate impact before wide rollout"
        ]
      }
    ]
  },
  {
    id: "business-storytelling-for-leaders",
    title: "Business Storytelling & Strategic Influence",
    publisher: "Verdara Executive Communications & Narrative Lab",
    content_developer: "Verdara Leadership Storytelling Fellows",
    target_audience_level: "Graduate / Professional Level",
    difficulty_level: "Graduate / Executive Level",
    lessons_count: 6,
    price_usd: 19.0,
    students_enrolled: 290,
    course_overview: "A transformative executive program treating narrative architecture not simply as presentation flair, but as a strategic leadership instrument necessary for rallying teams and executing major organizational pivots.",
    category: "Executive Communication & Influence",
    icon: "📜",
    tagline: "Treat narrative development as a strategic leadership capability for scaling organizations.",
    syllabus: [
      {
        lesson_number: 1,
        title: "Neuroscience & Cinematic Foundations",
        topics: [
          "Foundational storytelling mechanics rooted in cognitive neuroscience",
          "Structuring narrative arcs using high-retention dramatic design principles"
        ]
      },
      {
        lesson_number: 2,
        title: "Frameworks for Strategic Change & Transformation",
        topics: [
          "Narrative blueprints to guide teams through organizational change",
          "De-escalating stakeholder resistance and aligning teams behind vision"
        ]
      },
      {
        lesson_number: 3,
        title: "Advanced Data Storytelling",
        topics: [
          "Translating complex data sets and analytics into compelling narratives",
          "Structuring data trends to drive decisive executive action"
        ]
      },
      {
        lesson_number: 4,
        title: "CXO-Ready Presentation and Influence",
        topics: [
          "Designing presentations that command boardroom authority",
          "Structuring visual decks to minimize cognitive load"
        ]
      },
      {
        lesson_number: 5,
        title: "Mastering Executive Presence",
        topics: [
          "Strategic vocal modulation, physical posture, and non-verbal signaling",
          "Projecting calm authority during high-pressure Q&A sessions"
        ]
      },
      {
        lesson_number: 6,
        title: "Personal Branding & Leadership Narrative",
        topics: [
          "Crafting an authentic personal leadership narrative",
          "Harmonizing personal mission with corporate strategy"
        ]
      }
    ]
  },
  {
    id: "21st-century-skills-employability",
    title: "21st Century Skills & Career Mastery",
    publisher: "Verdara Future of Work Institute",
    content_developer: "Verdara Career Strategy Group",
    target_audience_level: "Graduate / Professional Level",
    difficulty_level: "Undergraduate / Graduate / Young Professionals",
    lessons_count: 3,
    price_usd: 0,
    students_enrolled: 530,
    course_overview: "A career acceleration program building high-demand meta-skills and professional agility to succeed in fast-evolving modern industries.",
    category: "Career Launch & Employability",
    icon: "🎯",
    tagline: "Build high-demand meta-skills to excel in modern high-growth industries.",
    syllabus: [
      {
        lesson_number: 1,
        title: "Strategic Career Planning",
        topics: [
          "Navigating emerging market sectors and drafting targeted milestones",
          "Conducting personal skills audits and closing competency gaps"
        ]
      },
      {
        lesson_number: 2,
        title: "High-Impact Professional Communication",
        topics: [
          "Mastering oral, written, and digital business communications",
          "Cross-functional collaboration across hybrid and global teams"
        ]
      },
      {
        lesson_number: 3,
        title: "21st Century Core Competencies",
        topics: [
          "Developing critical thinking, creative problem solving, and technological literacy",
          "Building internal resilience, adaptiveness, and self-directed learning habits"
        ]
      }
    ]
  },
  {
    id: "asynchronous-empathy-for-remote-teams",
    title: "Asynchronous Empathy for Distributed Teams",
    publisher: "Verdara Distributed Collaboration Academy",
    content_developer: "Verdara Remote Work Culture Research Lab",
    target_audience_level: "Graduate / Professional Level",
    difficulty_level: "Graduate / Professional",
    lessons_count: 4,
    price_usd: 9.0,
    students_enrolled: 185,
    course_overview: "A systematic curriculum treating digital communication as an architectural discipline, teaching distributed teams how to foster psychological safety, clarity, and trust across time zones.",
    category: "Remote Collaboration & Digital Empathy",
    icon: "🌐",
    tagline: "Foster psychological safety, clarity, and alignment across distributed timezones.",
    syllabus: [
      {
        lesson_number: 1,
        title: "Cognitive Anticipation in Asynchronous Work",
        topics: [
          "Predicting reader cognitive load and emotional response before sending messages",
          "Accounting for recipient context and eliminating textual ambiguity",
          "Neutralizing written negativity bias in text-based communications"
        ]
      },
      {
        lesson_number: 2,
        title: "Editorial Benevolence & High-Density Writing",
        topics: [
          "Writing with the Bottom Line Up Front (BLUF) protocol",
          "Formatting documents with scannable headers, lists, and bold callouts",
          "Reducing recipient Time-to-Understanding (TTU)"
        ]
      },
      {
        lesson_number: 3,
        title: "Digital Signaling & Rich Media Handoffs",
        topics: [
          "Using asynchronous video walkthroughs to convey nuanced context",
          "Leveraging voice memos for tonal warmth during sensitive updates",
          "Establishing team emoji conventions for lightweight acknowledgments"
        ]
      },
      {
        lesson_number: 4,
        title: "Operationalizing Team Rituals & Deep Work",
        topics: [
          "Implementing bursty communication rhythms (deep work vs. sync windows)",
          "Structuring asynchronous standups and traffic-light status updates",
          "Setting communication response norms to prevent digital fatigue"
        ]
      }
    ]
  },
  {
    id: "emotional-intelligence-in-leadership",
    title: "Emotional Intelligence & Strategic EQ",
    publisher: "Verdara Emotional Agility & Leadership Institute",
    content_developer: "Verdara Organizational Psychology Faculty",
    target_audience_level: "Graduate / Professional Level",
    difficulty_level: "Graduate / Professional Level",
    lessons_count: 17,
    price_usd: 9.0,
    original_price_usd: 19.0,
    students_enrolled: 10,
    course_overview: "How emotional self-awareness, emotional regulation, and social sensitivity drive superior team performance, resilience, and executive influence.",
    category: "Emotional Intelligence & EQ",
    icon: "❤️",
    tagline: "Master self-regulation and emotional sensitivity to drive high-impact team cohesion.",
    syllabus: [
      {
        lesson_number: 1,
        title: "The Architecture of Emotional Intelligence",
        topics: [
          "Distinction between cognitive intelligence (IQ) and emotional agility (EQ)",
          "Neurobiology of emotional triggers and amygdala hijack in high-stress settings"
        ]
      },
      {
        lesson_number: 2,
        title: "Self-Regulation and Psychological Resilience",
        topics: [
          "Tactics for emotional regulation during critical negotiations and conflicts",
          "Cultivating intrinsic motivation and long-term professional grit"
        ]
      },
      {
        lesson_number: 3,
        title: "Social Awareness, Empathy & Team Cohesion",
        topics: [
          "Reading subtle interpersonal cues in virtual and in-person settings",
          "Building high-trust environments and resolving team friction constructively"
        ]
      }
    ]
  }
];

export const ALL_CURRICULUM_COURSES: CurriculumCourse[] = [
  ...PHASE2_GROWTH_MARKET_COURSES,
  ...PHASE1_AI_ERA_COURSES,
  ...INTERMEDIATE_PLUS2_COURSES,
  ...GRADUATE_PROFESSIONAL_COURSES
];

export function getCurriculumCourseById(id: string): CurriculumCourse | undefined {
  if (!id) return undefined;
  const clean = id.toLowerCase().trim();
  
  // Direct match
  const direct = ALL_CURRICULUM_COURSES.find(c => c.id === clean);
  if (direct) return direct;

  // Slug aliases map to ensure zero broken links
  const aliasMap: Record<string, string> = {
    'soft-skill-development-iit-kharagpur': 'soft-skill-development',
    'ai-ethics-governance-uchicago': 'ai-ethics-and-governance',
    'critical-thinking-suss': 'critical-thinking-problem-solving',
    'business-storytelling-iimb': 'business-storytelling-for-leaders',
    '21st-century-skills-kne': '21st-century-skills-employability',
    'asynchronous-empathy-techclass': 'asynchronous-empathy-for-remote-teams',
    'emotional-intelligence-msg': 'emotional-intelligence-in-leadership',
    'pace-program': 'pace-career-enhancement-program',
  };

  if (aliasMap[clean]) {
    return ALL_CURRICULUM_COURSES.find(c => c.id === aliasMap[clean]);
  }

  // Partial match fallback
  return ALL_CURRICULUM_COURSES.find(c => 
    clean.includes(c.id) || c.id.includes(clean) ||
    c.title.toLowerCase().includes(clean.replace(/-/g, ' '))
  );
}
