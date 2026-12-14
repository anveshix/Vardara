import type { CurriculumCourse } from './curriculumData';

/**
 * Verdara Phase 1 — AI-Era Core Skills (13-25)
 * "Bhara Dukan" Constitution: one coherent, complete, research-based shelf.
 *
 * Design rules (Verdara 100X):
 * - Proprietary Verdara frameworks/case studies/metrics only (no third-party trademarks).
 * - Every course: clear outcome, real scenarios, practice, project, 7-day plan, AI-era layer.
 * - Age-track continuity: 13-15 (Foundation), 16-18 (Launch), 19-22 (Campus-to-Career), 23-25 (Pro-Edge).
 * - Each lesson maps to Verdara material pack: notes + mind map + flashcards + quiz + worksheet + slides + tutor.
 */

export const PHASE1_AI_ERA_COURSES: CurriculumCourse[] = [
  {
    id: 'ai-literacy-prompt-mastery',
    title: 'AI Literacy & Prompt Mastery for the AI Era',
    publisher: 'Verdara AI & Future Skills Academy',
    content_developer: 'Verdara Applied AI & Learning Systems Lab',
    target_audience_level: 'Intermediate / +2 Level',
    difficulty_level: 'Seed → Sprout (13-25)',
    lessons_count: 8,
    duration: '8 Modules • 12 Study Hours • 7-Day Practice Sprint',
    price_usd: 0,
    students_enrolled: 1240,
    course_overview:
      'A practical, research-based foundation for using AI responsibly and effectively. Learners understand how AI works (and fails), write clear prompts, verify outputs, protect privacy, and build real school/college/office workflows with human judgment at the center.',
    category: 'Phase 1 · AI-Era Core Skills (13-25)',
    icon: '🤖',
    tagline: 'Phase 1 · Course 1: Learn to think with AI, not depend on it — prompt, verify, and create real outcomes.',
    syllabus: [
      {
        lesson_number: 1,
        title: 'AI Literacy Foundations: What AI Can and Cannot Do',
        theme: 'Mental model for the AI era',
        topics: [
          'What AI is: pattern prediction from data, not human understanding or truth',
          'Strengths vs limits: speed, drafts, ideas vs hallucinations, bias, stale context',
          'Human-in-the-loop rule: AI assists, you decide and own the outcome',
          'Real scenarios: homework summary, resume draft, customer reply — where AI helps/fails',
          'Verdara AI-Era Audit: purpose, risk, privacy, verification before every use'
        ]
      },
      {
        lesson_number: 2,
        title: 'Prompt Architecture: The C.R.A.F.T. Method',
        theme: 'Clear instructions = useful outputs',
        topics: [
          'Verdara C.R.A.F.T. prompt frame: Context, Role, Action, Format, Tone/Constraints',
          'Turning vague asks into precise prompts (bad prompt → good prompt rewrites)',
          'Adding examples, audience, length, and success criteria',
          'Iterative prompting: critique, refine, compare versions',
          'Practice: one prompt for study notes, one for email, one for plan'
        ]
      },
      {
        lesson_number: 3,
        title: 'Critical Verification & Hallucination Control',
        theme: 'Trust, but verify',
        topics: [
          'Hallucination patterns: confident wrong facts, fake sources, outdated numbers',
          'Verdara V.E.R.I.F.Y. checklist: Validate claim, Evidence, Re-check source, Independent confirm, Flag uncertainty, You approve',
          'Fact vs opinion vs generated suggestion',
          'Cross-checking numbers, dates, definitions, and citations',
          'When not to use AI: exams rules, personal data, medical/legal/financial decisions without expert review'
        ]
      },
      {
        lesson_number: 4,
        title: 'AI for Study & Learning (13-25)',
        theme: 'Learn faster without cheating yourself',
        topics: [
          'Using AI as tutor: explain like I am 15, quiz me, find gaps in my understanding',
          'Active learning: summarize → self-test → teach back → apply',
          'Turning notes into flashcards, mind maps, practice questions, study plans',
          'Ethical use: support learning, avoid plagiarism and dependency',
          'Project: convert one chapter into a Verdara study pack'
        ]
      },
      {
        lesson_number: 5,
        title: 'AI for Career & Office Productivity',
        theme: 'Real workplace workflows',
        topics: [
          'Drafting professional emails, meeting agendas, reports, and presentations',
          'Using AI for brainstorming, structuring, and rewriting — not blind copy-paste',
          'Data hygiene: never paste secrets, passwords, customer data, or private records',
          'Prompt templates for office tasks: summarize, compare, plan, draft, checklist',
          'Case scenario: intern uses AI to prepare a client update with verification'
        ]
      },
      {
        lesson_number: 6,
        title: 'Responsible AI: Ethics, Bias, Privacy & Safety',
        theme: 'Safe and fair use',
        topics: [
          'Bias and fairness: how skewed data creates unfair outputs',
          'Privacy basics: personal data, consent, digital footprint, secure sharing',
          'Copyright and originality: respect creators, cite sources, add your own value',
          'Deepfakes/misinformation awareness and safe response habits',
          'Verdara Responsible-Use Pledge: transparent, safe, verified, human-owned'
        ]
      },
      {
        lesson_number: 7,
        title: 'Building Personal AI Workflows & Prompt Library',
        theme: 'From one-off use to system',
        topics: [
          'Designing repeatable workflows: input → prompt → output → verify → save',
          'Personal prompt library for study, writing, career, planning, creativity',
          'Choosing the right tool/task fit: summarize, classify, draft, ideate, extract',
          'Measuring value: time saved, quality improved, errors caught',
          'No-code mindset: automate small tasks safely with checklists'
        ]
      },
      {
        lesson_number: 8,
        title: 'Capstone: AI-Powered Real-World Project',
        theme: 'Proof of skill',
        topics: [
          'Choose a real problem: study plan, campus event plan, job application kit, or small business idea',
          'Build with Verdara C.R.A.F.T. + V.E.R.I.F.Y. workflow',
          'Deliverables: prompt log, final output, verification notes, reflection',
          'Self-audit: what AI did well, what you corrected, what you learned',
          'Portfolio artifact + certificate readiness checklist'
        ]
      }
    ]
  },

  {
    id: 'ai-era-critical-thinking-problem-solving',
    title: 'Critical Thinking & Problem Solving in the AI Era',
    publisher: 'Verdara Cognitive Skills & Applied Reasoning Academy',
    content_developer: 'Verdara Applied Logic & Decision Systems Lab',
    target_audience_level: 'Intermediate / +2 Level',
    difficulty_level: 'Seed → Sprout (13-25)',
    lessons_count: 8,
    duration: '8 Modules • 12 Study Hours • 7-Day Practice Sprint',
    price_usd: 0,
    students_enrolled: 980,
    course_overview:
      'A practical thinking system for school, college, and workplace decisions. Learners learn to define problems, separate facts from assumptions, evaluate evidence, avoid common thinking traps, and choose clear actions — especially when AI gives fast but imperfect answers.',
    category: 'Phase 1 · AI-Era Core Skills (13-25)',
    icon: '🧩',
    tagline: 'Phase 1 · Course 2: Think clearly, solve smartly, decide confidently — even when information is messy.',
    syllabus: [
      {
        lesson_number: 1,
        title: 'The Critical Thinking Mindset',
        theme: 'Clear thinking foundation',
        topics: [
          'What critical thinking is: curious, evidence-based, fair, action-oriented',
          'Fact, opinion, assumption, inference — and why the difference matters',
          'Asking better questions: What do I know? What is missing? What would change my mind?',
          'AI-era trap: confusing fluent answers with true answers',
          'Daily drill: question one claim before accepting it'
        ]
      },
      {
        lesson_number: 2,
        title: 'Problem Definition & Root Cause Analysis',
        theme: 'Solve the real problem',
        topics: [
          'Problem statement formula: who, what, where, when, impact',
          'Verdara 5-Why Ladder for root cause discovery',
          'Symptom vs cause: late homework, low sales, team conflict examples',
          'Fishbone thinking: people, process, tools, environment',
          'Practice: rewrite a vague problem into a solvable one'
        ]
      },
      {
        lesson_number: 3,
        title: 'Evidence, Logic & Argument Quality',
        theme: 'Reason with proof',
        topics: [
          'Claim-Evidence-Reasoning structure for strong arguments',
          'Checking source quality, sample size, and relevance',
          'Correlation vs causation and simple data traps',
          'Spotting weak logic in ads, social media, and AI outputs',
          'Exercise: evaluate two opposite arguments on the same issue'
        ]
      },
      {
        lesson_number: 4,
        title: 'Cognitive Biases & Thinking Traps',
        theme: 'Know your blind spots',
        topics: [
          'Common traps: confirmation bias, herd thinking, availability bias, sunk cost',
          'Emotional triggers that distort decisions under stress',
          'Verdara Bias Breaker: pause, name bias, seek counter-evidence, decide',
          'Groupthink in class projects and office meetings',
          'Self-audit: which bias affects you most?'
        ]
      },
      {
        lesson_number: 5,
        title: 'Decision Making with Options & Trade-offs',
        theme: 'Choose wisely',
        topics: [
          '2x2 decision matrix: impact vs effort / risk vs reward',
          'Pros-cons with weights (not just counting points)',
          'Opportunity cost: every yes is a no to something else',
          'Decision log: what I chose, why, what happened',
          'Scenario: choose internship, project tool, or study plan under constraints'
        ]
      },
      {
        lesson_number: 6,
        title: 'Creative Problem Solving & Solution Design',
        theme: 'Generate better options',
        topics: [
          'Diverge then converge: many ideas first, best idea next',
          'SCAMPER-style prompts for improving an idea/product/process',
          'Constraint-based creativity: solve with limited time/money/tools',
          'Prototyping small: test before big commitment',
          'Project: design a low-cost solution for a campus/office problem'
        ]
      },
      {
        lesson_number: 7,
        title: 'Critical Thinking with AI & Information Overload',
        theme: 'AI as thinking partner',
        topics: [
          'Use AI to generate options, not final judgment',
          'Prompting for counterarguments, risks, and blind spots',
          'Comparing multiple answers and building your own conclusion',
          'Managing information overload: filter, cluster, prioritize',
          'Verdara Human+AI Decision Rule: evidence + context + values + accountability'
        ]
      },
      {
        lesson_number: 8,
        title: 'Capstone: Solve a Real Problem',
        theme: 'Proof of skill',
        topics: [
          'Pick a real problem: study backlog, team conflict, budget leak, or process delay',
          'Apply Verdara problem-solving flow: Define → Diagnose → Design → Decide → Do',
          'Deliverables: problem statement, root cause map, options matrix, action plan',
          'Measure result with a simple before/after metric',
          'Reflection: what worked, what failed, what to improve next time'
        ]
      }
    ]
  },

  {
    id: 'professional-writing-digital-etiquette',
    title: 'Professional Writing & Digital Etiquette (School to Office)',
    publisher: 'Verdara Workplace Communication Academy',
    content_developer: 'Verdara Professional Skills & Writing Lab',
    target_audience_level: 'Intermediate / +2 Level',
    difficulty_level: 'Seed → Sprout (13-25)',
    lessons_count: 8,
    duration: '8 Modules • 10 Study Hours • 7-Day Writing Sprint',
    price_usd: 0,
    students_enrolled: 860,
    course_overview:
      'A practical writing and digital behavior course for students and early professionals. Learn to write clear emails, messages, reports, and applications; communicate politely on WhatsApp/LinkedIn/email; and use AI to draft without losing your voice or credibility.',
    category: 'Phase 1 · AI-Era Core Skills (13-25)',
    icon: '✍️',
    tagline: 'Phase 1 · Course 3: Write clearly. Sound professional. Get replies and results.',
    syllabus: [
      {
        lesson_number: 1,
        title: 'Writing That Gets Read: Clarity First',
        theme: 'Core writing principles',
        topics: [
          'Why clear writing creates trust in school, college, and office',
          'Verdara C.L.E.A.R. writing frame: Context, Lead point, Evidence, Action, Respectful close',
          'Short sentences, simple words, one message per paragraph',
          'Common mistakes: vague subject, long intro, no clear ask',
          'Rewrite drill: messy message → clear message'
        ]
      },
      {
        lesson_number: 2,
        title: 'Professional Email Mastery',
        theme: 'Email that works',
        topics: [
          'Subject lines that signal purpose and urgency',
          'Email structure: greeting, context, request/update, CTA, sign-off',
          'Tone control: polite, firm, confident, not rude/passive',
          'Follow-ups without sounding desperate or aggressive',
          'Templates: assignment extension, internship application, status update'
        ]
      },
      {
        lesson_number: 3,
        title: 'WhatsApp, Chat & Digital Workplace Etiquette',
        theme: 'Modern communication manners',
        topics: [
          'When to use chat vs email vs call vs meeting',
          'Professional chat habits: context first, no spam, respect time zones',
          'Voice notes, files, screenshots, and naming discipline',
          'Handling mistakes publicly: acknowledge, correct, move forward',
          'Do/Don’t checklist for student groups and office channels'
        ]
      },
      {
        lesson_number: 4,
        title: 'Reports, Notes & Meeting Minutes',
        theme: 'Structured workplace writing',
        topics: [
          'One-page update format: goal, progress, blockers, next step',
          'Meeting agenda and minutes: decisions, owners, deadlines',
          'Writing summaries from long discussions or documents',
          'Using bullets, headings, and numbers for scan-friendly docs',
          'Practice: turn a messy meeting into clear minutes'
        ]
      },
      {
        lesson_number: 5,
        title: 'Applications, SOPs & Personal Statements',
        theme: 'High-stakes writing',
        topics: [
          'Telling your story with evidence: situation, action, result',
          'Resume/profile bullets that show impact, not just duties',
          'Purpose statements: motivation, fit, goals, proof',
          'Avoiding generic claims and exaggeration',
          'Peer review checklist for honesty and clarity'
        ]
      },
      {
        lesson_number: 6,
        title: 'Professional Tone, Feedback & Difficult Messages',
        theme: 'Say hard things well',
        topics: [
          'Giving feedback with respect: behavior, impact, request',
          'Saying no, asking for help, and escalating issues professionally',
          'Handling conflict over text without emotional damage',
          'Apology and correction messages that rebuild trust',
          'Role-play: delayed project, missed deadline, unclear instruction'
        ]
      },
      {
        lesson_number: 7,
        title: 'AI-Assisted Writing with Human Voice',
        theme: 'Use AI without sounding fake',
        topics: [
          'Using AI for outline, draft, grammar, and tone alternatives',
          'Verdara H.U.M.A.N. edit pass: Honest, Useful, Mine, Accurate, Necessary',
          'Removing robotic phrasing and adding real context',
          'Privacy rule: do not paste sensitive personal/client data into AI',
          'Before/after: AI draft transformed into authentic professional message'
        ]
      },
      {
        lesson_number: 8,
        title: 'Capstone: Your Professional Communication Pack',
        theme: 'Proof of skill',
        topics: [
          'Create a real pack: email + WhatsApp update + one-page report + LinkedIn/about blurb',
          'Apply Verdara C.L.E.A.R. and H.U.M.A.N. checks',
          'Peer/tutor feedback and revision cycle',
          'Personal templates library for future use',
          'Self-audit: clarity, tone, actionability, professionalism'
        ]
      }
    ]
  },

  {
    id: 'interview-resume-personal-brand',
    title: 'Interview, Resume & Personal Brand Launchpad',
    publisher: 'Verdara Career Readiness Academy',
    content_developer: 'Verdara Career Systems & Employability Lab',
    target_audience_level: 'Intermediate / +2 Level',
    difficulty_level: 'Seed → Sprout (13-25)',
    lessons_count: 8,
    duration: '8 Modules • 12 Study Hours • 7-Day Career Sprint',
    price_usd: 0,
    students_enrolled: 760,
    course_overview:
      'A job-ready, research-based career foundation for students and early professionals. Build a clear resume, practice interviews, tell your story with proof, create a clean digital presence, and approach opportunities with confidence and ethics.',
    category: 'Phase 1 · AI-Era Core Skills (13-25)',
    icon: '🎯',
    tagline: 'Phase 1 · Course 4: Present your real value clearly — on paper, online, and in the interview room.',
    syllabus: [
      {
        lesson_number: 1,
        title: 'Career Clarity & Skill Inventory',
        theme: 'Know your value',
        topics: [
          'Mapping interests, strengths, values, and evidence',
          'Verdara Skill Stack: human skills + digital/AI skills + domain skills',
          'Understanding roles: intern, fresher, freelancer, campus leader',
          'Setting a 90-day career goal with realistic milestones',
          'Self-audit: what I can prove today vs what I must learn'
        ]
      },
      {
        lesson_number: 2,
        title: 'Resume That Tells the Truth Well',
        theme: 'Proof over claims',
        topics: [
          'Resume structure for students/freshers: education, projects, skills, impact',
          'Writing impact bullets: action + tool/method + result',
          'Turning class projects, volunteering, and side work into evidence',
          'Common resume mistakes: clutter, lies, vague buzzwords, poor formatting',
          'ATS-friendly basics: clear headings, keywords, readable layout'
        ]
      },
      {
        lesson_number: 3,
        title: 'Personal Brand & Digital Presence',
        theme: 'Be findable and credible',
        topics: [
          'Personal brand = what people remember about your work and values',
          'LinkedIn/profile basics: headline, about, proof, projects',
          'Digital footprint cleanup: what recruiters/clients can see',
          'Portfolio mindset: show work, not just certificates',
          'Content hygiene: professional photo, bio, contact, consistency'
        ]
      },
      {
        lesson_number: 4,
        title: 'Opportunity Search & Smart Applications',
        theme: 'Apply with strategy',
        topics: [
          'Finding opportunities: campus, referrals, portals, communities, local businesses',
          'Reading a role description and matching your evidence',
          'Tailoring resume and message for each opportunity',
          'Tracking applications with a simple pipeline sheet',
          'Professional outreach message: short, specific, respectful'
        ]
      },
      {
        lesson_number: 5,
        title: 'Interview Foundations & Storytelling',
        theme: 'Answer with confidence',
        topics: [
          'Interview structure: intro, fit, skills, scenario, questions',
          'Verdara S.T.A.R. story method: Situation, Task, Action, Result',
          'Common questions: tell me about yourself, strengths, failure, conflict',
          'Body language, voice, and calm under pressure',
          'Practice: 60-second intro and 2 STAR stories'
        ]
      },
      {
        lesson_number: 6,
        title: 'Assignments, Group Discussions & Practical Rounds',
        theme: 'Beyond Q&A',
        topics: [
          'Handling case tasks, presentations, and take-home assignments',
          'Group discussion etiquette: listen, add value, summarize, include others',
          'Thinking aloud during problem-solving rounds',
          'Asking smart questions about role, team, expectations, growth',
          'Salary/stipend basics and professional negotiation etiquette'
        ]
      },
      {
        lesson_number: 7,
        title: 'AI for Career Prep (Ethical & Effective)',
        theme: 'AI as career co-pilot',
        topics: [
          'Using AI to tailor resumes, practice interviews, and research roles',
          'Mock interview prompts and feedback loops',
          'Do not fake experience, skills, or certificates with AI',
          'Privacy caution: remove sensitive personal data before using tools',
          'Verdara authenticity rule: AI polishes, you prove'
        ]
      },
      {
        lesson_number: 8,
        title: 'Capstone: Job-Ready Career Pack',
        theme: 'Proof of skill',
        topics: [
          'Build your pack: one-page resume, 60-sec pitch, LinkedIn/about draft, 3 STAR stories',
          'Mock interview checklist and improvement plan',
          '30-day opportunity action plan (apply, learn, network, practice)',
          'Portfolio artifact: project/case/write-up link',
          'Self-audit: clarity, credibility, confidence, consistency'
        ]
      }
    ]
  },

  {
    id: 'financial-literacy-smart-money',
    title: 'Financial Literacy & Smart Money for 13-25',
    publisher: 'Verdara Money & Life Skills Academy',
    content_developer: 'Verdara Financial Literacy & Decision Lab',
    target_audience_level: 'Intermediate / +2 Level',
    difficulty_level: 'Seed → Sprout (13-25)',
    lessons_count: 8,
    duration: '8 Modules • 10 Study Hours • 30-Day Money Habit Plan',
    price_usd: 0,
    students_enrolled: 1100,
    course_overview:
      'A realistic money-skills course for teens and young adults. Learn budgeting, saving, banking basics, digital payments, fraud safety, goal planning, and beginner investing concepts — so money decisions become calm, informed, and responsible.',
    category: 'Phase 1 · AI-Era Core Skills (13-25)',
    icon: '💰',
    tagline: 'Phase 1 · Course 5: Control your money early — spend wisely, save consistently, grow responsibly.',
    syllabus: [
      {
        lesson_number: 1,
        title: 'Money Mindset & Financial Goals',
        theme: 'Foundation',
        topics: [
          'Needs vs wants vs status spending',
          'Money mindset: scarcity panic, impulse, comparison, delayed gratification',
          'Setting SMART money goals: emergency fund, phone/laptop, course, travel',
          'Verdara Money Map: Earn → Spend → Save → Protect → Grow',
          'Self-audit: where does my money leak?'
        ]
      },
      {
        lesson_number: 2,
        title: 'Budgeting & Spending Control',
        theme: 'Daily money system',
        topics: [
          'Simple budget methods: 50-30-20 (adapted for students), envelope, zero-based',
          'Tracking expenses: daily 2-minute log',
          'Fixed vs variable costs and pocket-money planning',
          'Cutting waste without killing joy (smart trade-offs)',
          'Practice: build a monthly student budget'
        ]
      },
      {
        lesson_number: 3,
        title: 'Saving, Emergency Fund & Compounding',
        theme: 'Build safety',
        topics: [
          'Why emergency fund comes before risky investing',
          'Pay-yourself-first habit and automation',
          'Compounding basics: time matters more than big amounts',
          'Simple vs compound interest with realistic examples',
          'Goal math: monthly saving needed for a target'
        ]
      },
      {
        lesson_number: 4,
        title: 'Banking, UPI & Digital Payment Safety',
        theme: 'Safe transactions',
        topics: [
          'Bank account basics: savings, debit card, statements, KYC',
          'UPI/cards/wallets: convenience and risks',
          'Fraud patterns: OTP scams, fake links, QR traps, impersonation',
          'Verdara SAFE-PAY rule: Stop, Ask, Verify, Exit, Protect, Alert, You-confirm',
          'What to do if fraud happens: block, report, document'
        ]
      },
      {
        lesson_number: 5,
        title: 'Credit, Debt & Responsible Borrowing',
        theme: 'Avoid money traps',
        topics: [
          'Good debt vs bad debt (simple, age-appropriate view)',
          'Credit cards, BNPL, and interest traps',
          'Credit score basics and why repayment discipline matters',
          'Borrowing checklist: need, total cost, EMI burden, repayment plan',
          'Scenario: should you buy now on EMI or save first?'
        ]
      },
      {
        lesson_number: 6,
        title: 'Intro to Investing & Risk',
        theme: 'Grow with caution',
        topics: [
          'Saving vs investing: safety, return, time horizon',
          'Risk and return: no guaranteed high returns',
          'Basic instruments overview: bank deposits, mutual funds, index-style thinking, gold, scams to avoid',
          'Diversification and long-term discipline',
          'Red flags: get-rich-quick, guaranteed tips, pressure tactics'
        ]
      },
      {
        lesson_number: 7,
        title: 'Earning, Side Income & Money Decisions in AI Era',
        theme: 'Earn smart',
        topics: [
          'Student-friendly earning: tutoring, freelance, campus gigs, small services',
          'Pricing basics: time, skill, cost, value',
          'Digital income hygiene: invoices, records, taxes awareness (basic)',
          'Using AI for budgeting, offer drafts, and planning — with human verification',
          'Ethics: no scams, no fake promises, no plagiarism'
        ]
      },
      {
        lesson_number: 8,
        title: 'Capstone: Personal Money Plan',
        theme: 'Proof of skill',
        topics: [
          'Build a 30-day money plan: budget, savings target, spending cap, fraud checklist',
          'Create a goal sheet for one short-term and one long-term goal',
          'Emergency action plan for digital fraud/loss',
          'Simple net-worth tracker (assets minus liabilities)',
          'Self-audit: habits to keep, stop, start'
        ]
      }
    ]
  },

  {
    id: 'confidence-presence-growth-mindset',
    title: 'Confidence, Executive Presence & Growth Mindset',
    publisher: 'Verdara Personal Leadership Academy',
    content_developer: 'Verdara Behavioral Science & Performance Lab',
    target_audience_level: 'Intermediate / +2 Level',
    difficulty_level: 'Seed → Sprout (13-25)',
    lessons_count: 8,
    duration: '8 Modules • 10 Study Hours • 30-Day Confidence Sprint',
    price_usd: 0,
    students_enrolled: 930,
    course_overview:
      'A practical confidence-building course for students and early professionals. Learn to manage fear, speak up, handle failure, build presence, and show up consistently in class, interviews, meetings, and social situations.',
    category: 'Phase 1 · AI-Era Core Skills (13-25)',
    icon: '🌟',
    tagline: 'Phase 1 · Course 6: Build real confidence through action — calm mind, clear voice, strong presence.',
    syllabus: [
      {
        lesson_number: 1,
        title: 'Confidence Foundations: What Confidence Really Is',
        theme: 'Mindset reset',
        topics: [
          'Confidence vs arrogance vs people-pleasing',
          'Self-efficacy: confidence grows from evidence of action',
          'Inner critic and comparison traps (social media/peer pressure)',
          'Verdara Confidence Loop: attempt → feedback → adjust → repeat',
          'Baseline self-audit and confidence goal'
        ]
      },
      {
        lesson_number: 2,
        title: 'Growth Mindset & Learning from Failure',
        theme: 'Resilience',
        topics: [
          'Fixed vs growth mindset in real situations',
          'Reframing failure as data, not identity',
          'Handling rejection: exam, interview, stage fear, social mistakes',
          'The power of "yet" and small daily improvement',
          'Reflection journal: mistake → lesson → next action'
        ]
      },
      {
        lesson_number: 3,
        title: 'Self-Talk, Anxiety & Emotional Control',
        theme: 'Inner control',
        topics: [
          'Negative self-talk patterns and cognitive reframing',
          'Performance anxiety: body signals and regulation tools',
          'Breathing, grounding, preparation rituals before big moments',
          'Verdara C.A.L.M. reset: Catch thought, Assess evidence, Label emotion, Move with action',
          'Practice: pre-presentation confidence routine'
        ]
      },
      {
        lesson_number: 4,
        title: 'Body Language & Executive Presence',
        theme: 'Outer presence',
        topics: [
          'Posture, eye contact, gestures, and voice basics',
          'First impressions in class, interviews, and meetings',
          'Presence on camera: framing, lighting, eye-line, tone',
          'Space and etiquette: respectful, confident behavior',
          'Practice: 30-second introduction with presence checklist'
        ]
      },
      {
        lesson_number: 5,
        title: 'Speaking Up & Public Participation',
        theme: 'Visible confidence',
        topics: [
          'Asking questions in class/meetings without fear',
          'Structuring a short point: point → reason → example',
          'Handling "I don\'t know" honestly and confidently',
          'Disagreeing respectfully',
          '7-day speak-up challenge'
        ]
      },
      {
        lesson_number: 6,
        title: 'Social Confidence & Relationship Building',
        theme: 'People confidence',
        topics: [
          'Starting conversations and keeping them natural',
          'Active listening and remembering names/details',
          'Boundaries: saying no without guilt',
          'Handling criticism and peer pressure',
          'Networking for students: curious, helpful, genuine'
        ]
      },
      {
        lesson_number: 7,
        title: 'Confidence in the AI Era',
        theme: 'Modern relevance',
        topics: [
          'Using AI for practice (mock interview, speech draft, feedback) without losing authenticity',
          'Avoiding comparison with AI/perfect online personas',
          'Building human edge: judgment, empathy, creativity, ownership',
          'Digital confidence: posting work, sharing ideas, learning in public',
          'Personal credibility checklist'
        ]
      },
      {
        lesson_number: 8,
        title: 'Capstone: Confidence in Action',
        theme: 'Proof of skill',
        topics: [
          'Choose a real challenge: presentation, interview, group discussion, or difficult conversation',
          'Prepare using Verdara Confidence Loop and C.A.L.M. reset',
          'Deliver, collect feedback, and reflect',
          '30-day confidence habit plan',
          'Portfolio proof: video/pitch/reflection artifact'
        ]
      }
    ]
  },

  {
    id: 'time-energy-self-management',
    title: 'Time, Energy & Self-Management for High Performance',
    publisher: 'Verdara Productivity & Performance Academy',
    content_developer: 'Verdara Behavioral Execution Lab',
    target_audience_level: 'Intermediate / +2 Level',
    difficulty_level: 'Seed → Sprout (13-25)',
    lessons_count: 8,
    duration: '8 Modules • 10 Study Hours • 14-Day Execution Sprint',
    price_usd: 0,
    students_enrolled: 1050,
    course_overview:
      'A realistic productivity system for students and early professionals. Learn to plan priorities, beat procrastination, manage energy and distractions, build habits, and deliver work consistently without burnout.',
    category: 'Phase 1 · AI-Era Core Skills (13-25)',
    icon: '⏱️',
    tagline: 'Phase 1 · Course 7: Manage your focus, not just your clock — do the right work consistently.',
    syllabus: [
      {
        lesson_number: 1,
        title: 'Time Reality Check: Where Your Time Goes',
        theme: 'Awareness',
        topics: [
          'Time audit: planned vs actual',
          'Hidden time leaks: scrolling, context switching, unclear priorities',
          'Urgent vs important: why busy is not productive',
          'Verdara Time Truth: attention is the real currency',
          'Create a personal time map'
        ]
      },
      {
        lesson_number: 2,
        title: 'Priorities & Planning Systems',
        theme: 'Plan what matters',
        topics: [
          'Eisenhower matrix for students and early professionals',
          'Weekly planning: top 3 outcomes, not 30 tasks',
          'Daily plan: MIT (Most Important Task) + buffers',
          'Time blocking and realistic estimation',
          'Planning for exams, projects, and office deadlines'
        ]
      },
      {
        lesson_number: 3,
        title: 'Beating Procrastination & Building Momentum',
        theme: 'Action',
        topics: [
          'Why we procrastinate: fear, boredom, ambiguity, overload',
          '2-minute start, task chunking, and implementation intentions',
          'Verdara S.T.A.R.T. method: Specify, Tiny step, Arrange environment, Remove friction, Track',
          'Managing perfectionism and overthinking',
          'Practice: break one big task into next actions'
        ]
      },
      {
        lesson_number: 4,
        title: 'Focus, Deep Work & Distraction Control',
        theme: 'Attention management',
        topics: [
          'Deep work blocks and shallow work batches',
          'Phone/notification hygiene and digital minimalism',
          'Single-tasking vs multitasking cost',
          'Environment design: desk, cues, noise, tools',
          'Focus score: measure distraction-free minutes'
        ]
      },
      {
        lesson_number: 5,
        title: 'Energy, Stress & Sustainable Performance',
        theme: 'Energy management',
        topics: [
          'Sleep, movement, food, breaks — performance basics',
          'Stress signals and recovery routines',
          'Work-rest rhythm: Pomodoro / 90-minute cycles adapted to you',
          'Burnout prevention for students and new employees',
          'Personal energy plan: high-energy task scheduling'
        ]
      },
      {
        lesson_number: 6,
        title: 'Habits, Systems & Consistency',
        theme: 'Long-term execution',
        topics: [
          'Habit loop: cue, routine, reward',
          'Identity-based habits: "I am a person who plans before I work"',
          'Habit stacking and tracking without guilt',
          'Weekly review: what worked, what slipped, what to adjust',
          'Design a 14-day habit sprint'
        ]
      },
      {
        lesson_number: 7,
        title: 'AI-Era Productivity: Tools without Overload',
        theme: 'Smart support',
        topics: [
          'Using AI to plan, summarize, draft, and break tasks into steps',
          'Avoiding tool overload: one calendar, one task list, one notes system',
          'Prompt templates for daily planning and weekly review',
          'Human judgment: AI suggests, you prioritize',
          'Privacy and focus boundaries when using digital tools'
        ]
      },
      {
        lesson_number: 8,
        title: 'Capstone: Personal Execution System',
        theme: 'Proof of skill',
        topics: [
          'Build your system: weekly plan + daily plan + habit tracker + review ritual',
          'Run a 14-day execution sprint on a real goal',
          'Measure: tasks completed, focus minutes, consistency rate',
          'Root-cause review of missed plans (no shame, just system fixes)',
          'Portfolio artifact: personal productivity playbook'
        ]
      }
    ]
  },

  {
    id: 'ai-era-communication-collaboration',
    title: 'AI-Era Communication, Collaboration & Public Speaking',
    publisher: 'Verdara Human Skills & Communication Academy',
    content_developer: 'Verdara Communication & Workplace Readiness Lab',
    target_audience_level: 'Intermediate / +2 Level',
    difficulty_level: 'Seed → Sprout (13-25)',
    lessons_count: 8,
    duration: '8 Modules • 12 Study Hours • 7-Day Speak-Up Sprint',
    price_usd: 0,
    students_enrolled: 1320,
    course_overview:
      'A practical communication course for school, college, interviews, and workplace. Learn to speak clearly, listen actively, collaborate in teams, present ideas, handle difficult conversations, and communicate professionally in person and online — with AI as a practice partner, not a replacement.',
    category: 'Phase 1 · AI-Era Core Skills (13-25)',
    icon: '🗣️',
    tagline: 'Phase 1 · Course 8: Say it clearly. Listen deeply. Work well with people. Lead with your voice.',
    syllabus: [
      {
        lesson_number: 1,
        title: 'Communication Foundations: Message, Meaning & Clarity',
        theme: 'Core communication system',
        topics: [
          'Communication loop: sender, message, channel, receiver, feedback, noise',
          'Why good ideas fail when communication is unclear',
          'Verdara 7C+1 check: Clear, Concise, Concrete, Correct, Coherent, Complete, Courteous + Context',
          'Choosing words for audience: classmate, teacher, recruiter, client',
          'Practice: convert a confusing message into a clear one'
        ]
      },
      {
        lesson_number: 2,
        title: 'Active Listening & Empathy',
        theme: 'Listen to understand',
        topics: [
          'Listening vs hearing vs waiting to reply',
          'Active listening tools: paraphrase, ask, confirm, summarize',
          'Empathy in class teams and workplace conflicts',
          'Non-verbal cues: posture, eye contact, tone, silence',
          'Drill: 2-minute listen-and-summarize exercise'
        ]
      },
      {
        lesson_number: 3,
        title: 'Public Speaking & Confident Voice',
        theme: 'Speak with presence',
        topics: [
          'Structuring a short talk: hook, point, example, close',
          'Voice basics: pace, pause, volume, clarity',
          'Managing stage fear with preparation and breathing',
          'Body language for confidence and credibility',
          '7-day speak-up challenge: 60-second daily talk'
        ]
      },
      {
        lesson_number: 4,
        title: 'Team Collaboration & Group Work',
        theme: 'Work well with others',
        topics: [
          'Roles in a team: owner, contributor, reviewer, coordinator',
          'Clear agreements: who does what, by when, how we update',
          'Handling free-riders, conflict, and unequal participation',
          'Giving and receiving feedback respectfully',
          'Collaboration tools and async updates for remote/hybrid teams'
        ]
      },
      {
        lesson_number: 5,
        title: 'Professional Conversations: Email, Meeting & Interview',
        theme: 'School-to-office readiness',
        topics: [
          'Introducing yourself professionally (30-60 second intro)',
          'Asking good questions in class, meetings, and interviews',
          'Meeting etiquette: prepare, contribute, summarize, follow up',
          'Saying no, asking for help, and clarifying expectations',
          'Role-play: interview answer, meeting update, clarification request'
        ]
      },
      {
        lesson_number: 6,
        title: 'Difficult Conversations & Conflict Resolution',
        theme: 'Handle pressure with maturity',
        topics: [
          'Staying calm when emotions rise',
          'Verdara R.E.S.O.L.V.E. method: Recognize issue, Explain facts, State impact, Offer solution, Listen to their view, Validate agreement, Ensure follow-up',
          'Disagreeing without disrespect',
          'Apologizing well and repairing trust',
          'Scenarios: missed deadline, unfair workload, rude comment, group conflict'
        ]
      },
      {
        lesson_number: 7,
        title: 'AI-Era Communication: Human + AI',
        theme: 'Modern advantage',
        topics: [
          'Using AI to draft, rehearse, and get feedback on messages/speeches',
          'Keeping your authentic voice (no robotic over-polish)',
          'Fact-checking and context-checking AI-written communication',
          'Digital presence: clear, respectful, credible online communication',
          'Prompt pack: rewrite for clarity, tone, audience, and length'
        ]
      },
      {
        lesson_number: 8,
        title: 'Capstone: Communication Portfolio',
        theme: 'Proof of skill',
        topics: [
          'Build a portfolio: 60-sec intro, 2-min talk, professional email, team update, conflict-resolution script',
          'Deliver and collect feedback from peer/mentor/tutor',
          'Self-audit on clarity, confidence, listening, and collaboration',
          '30-day communication practice plan',
          'Certificate-ready evidence of skill'
        ]
      }
    ]
  }
];

export const PHASE1_COURSE_IDS = PHASE1_AI_ERA_COURSES.map((c) => c.id);
