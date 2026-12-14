import type { CurriculumCourse } from './curriculumData';

/**
 * Verdara Phase 2 — AI-Era Growth & Market Skills (13-25)
 * "Bhara Dukan" Constitution: one coherent, complete, research-based shelf.
 *
 * Design rules (Verdara 100X):
 * - Proprietary Verdara frameworks/case studies/metrics only (no third-party trademarks).
 * - Every course: clear outcome, real scenarios, practice, project, 7-day plan, AI-era layer.
 * - Age-track continuity: 13-15 (Foundation), 16-18 (Launch), 19-22 (Campus-to-Career), 23-25 (Pro-Edge).
 * - Each lesson maps to Verdara material pack: notes + mind map + flashcards + quiz + worksheet + slides + tutor.
 */

export const PHASE2_GROWTH_MARKET_COURSES: CurriculumCourse[] = [
  {
    id: 'emotional-intelligence-self-awareness',
    title: 'Emotional Intelligence & Self-Awareness for Real Life',
    publisher: 'Verdara Human Skills & Leadership Academy',
    content_developer: 'Verdara Behavioral Science & Life Skills Lab',
    target_audience_level: 'Intermediate / +2 Level',
    difficulty_level: 'Seed → Sprout (13-25)',
    lessons_count: 8,
    duration: '8 Modules • 12 Study Hours • 7-Day EQ Practice Sprint',
    price_usd: 0,
    students_enrolled: 1180,
    course_overview:
      'A practical emotional intelligence course for ages 13-25. Learn to understand emotions, regulate reactions, build empathy, handle feedback/conflict, communicate with maturity, and make better decisions in school, college, relationships, and workplace — with AI as a reflection coach, not a replacement for human judgment.',
    category: 'Phase 2 · AI-Era Growth & Market Skills (13-25)',
    icon: '🧭',
    tagline: 'Phase 2 · Course 1: Understand yourself. Understand people. Respond with maturity.',
    syllabus: [
      {
        lesson_number: 1,
        title: 'EQ Foundations: Emotions, Triggers & Self-Awareness',
        theme: 'Know what is happening inside you',
        topics: [
          'What emotional intelligence is: awareness, regulation, empathy, social skill, motivation',
          'Emotions as signals (not enemies): anger, fear, shame, excitement, stress',
          'Trigger map: situation → thought → emotion → behavior → result',
          'Self-awareness habits: name it, rate it, trace it',
          'Verdara F.E.E.L. Scan: Find trigger, Examine emotion, Evaluate thought, Lead response'
        ]
      },
      {
        lesson_number: 2,
        title: 'Self-Regulation: Respond, Don’t React',
        theme: 'Control the gap between trigger and action',
        topics: [
          'Reaction vs response: the 10-second gap',
          'Managing anger, anxiety, and impulsive messages',
          'Calm-down toolkit: breath, pause, reframe, delay-send',
          'Handling criticism without exploding or shutting down',
          'Verdara P.A.U.S.E. method for emotional control'
        ]
      },
      {
        lesson_number: 3,
        title: 'Empathy & Perspective Taking',
        theme: 'Understand people before judging',
        topics: [
          'Empathy vs sympathy vs agreement',
          'Perspective taking: what might they be feeling/needing?',
          'Listening for emotion and meaning (connects to H.E.A.R.)',
          'Responding with respect in class, family, and team situations',
          'Verdara S.E.E. empathy map: Situation, Emotion, Expectation'
        ]
      },
      {
        lesson_number: 4,
        title: 'Social Awareness & Relationship Skills',
        theme: 'Read the room and build trust',
        topics: [
          'Social cues: tone, body language, context, boundaries',
          'Trust builders: reliability, honesty, respect, consistency',
          'Handling peer pressure and group dynamics',
          'Building healthy relationships: friends, mentors, teammates',
          'Verdara T.R.U.S.T. behavior checklist'
        ]
      },
      {
        lesson_number: 5,
        title: 'Communication with Emotional Maturity',
        theme: 'Say hard things well',
        topics: [
          'Using “I” statements instead of blame',
          'Asking for what you need clearly and respectfully',
          'Giving and receiving feedback without drama',
          'Repair after mistakes: apologize, own, fix',
          'Verdara C.A.R.E. conversation frame'
        ]
      },
      {
        lesson_number: 6,
        title: 'Motivation, Resilience & Growth Mindset',
        theme: 'Stay steady through ups and downs',
        topics: [
          'Intrinsic vs external motivation',
          'Handling failure, rejection, and comparison',
          'Self-talk: critic vs coach voice',
          'Resilience habits: small wins, support, routine, meaning',
          'Verdara R.I.S.E. resilience routine'
        ]
      },
      {
        lesson_number: 7,
        title: 'AI-Era EQ: Human Judgment, Digital Behavior & Boundaries',
        theme: 'Emotional intelligence in digital life',
        topics: [
          'Digital triggers: doomscrolling, comparison, online conflict, FOMO',
          'AI as reflection coach: journaling prompts, role-play, reframing (not therapy replacement)',
          'Privacy and boundaries: what not to share with AI/tools',
          'Human-first decisions: empathy, ethics, context, relationships',
          'Verdara P.A.C.E. Digital-EQ method: Pause, Assess trigger, Check privacy/context, Engage human-first'
        ]
      },
      {
        lesson_number: 8,
        title: 'Capstone: Personal EQ Playbook',
        theme: 'Proof of emotional maturity',
        topics: [
          'Build your EQ playbook: triggers, calm plan, empathy script, feedback script, boundaries',
          '7-day EQ practice sprint with daily reflection log',
          'Real scenario role-play: feedback, conflict, pressure, apology',
          'Self-audit and growth scorecard',
          'Certificate-ready evidence of practice'
        ]
      }
    ]
  },

  {
    id: 'sales-negotiation-ethical-persuasion',
    title: 'Sales, Negotiation & Ethical Persuasion',
    publisher: 'Verdara Business & Market Skills Academy',
    content_developer: 'Verdara Market Readiness Lab',
    target_audience_level: 'Intermediate / +2 Level',
    difficulty_level: 'Seed → Sprout (13-25)',
    lessons_count: 8,
    duration: '8 Modules • 12 Study Hours • 7-Day Pitch Practice Sprint',
    price_usd: 0,
    students_enrolled: 940,
    course_overview:
      'Learn to communicate value, negotiate fairly, handle objections, and influence ethically in school, freelancing, interviews, and business. Built for 13-25 with real scripts, role-plays, and AI-assisted practice.',
    category: 'Phase 2 · AI-Era Growth & Market Skills (13-25)',
    icon: '🤝',
    tagline: 'Phase 2 · Course 2: Sell value. Negotiate fairly. Influence with trust.',
    syllabus: [
      { lesson_number: 1, title: 'Persuasion Foundations: Trust Before Tactics', theme: 'Ethical influence', topics: ['Need vs manipulation', 'Value proposition basics', 'Trust signals', 'Audience/problem fit', 'Verdara V.A.L.U.E. frame'] },
      { lesson_number: 2, title: 'Understanding Customer/Stakeholder Needs', theme: 'Listen before pitching', topics: ['Discovery questions', 'Pain points and goals', 'Empathy in sales', 'Stakeholder mapping', 'Verdara A.S.K. discovery'] },
      { lesson_number: 3, title: 'Offer & Pitch Design', theme: 'Explain value clearly', topics: ['Problem-solution-benefit-proof', 'Simple pitch structure', 'Pricing/value framing', 'Handling “why you?”', 'Verdara S.H.O.W. Pitch Method'] },
      { lesson_number: 4, title: 'Negotiation Basics', theme: 'Win-win agreements', topics: ['BATNA/alternatives in simple terms', 'Anchors and concessions', 'Trade-offs, not surrender', 'Saying no professionally', 'Verdara D.E.A.L. negotiation method'] },
      { lesson_number: 5, title: 'Objections & Rejection Handling', theme: 'Stay calm under no', topics: ['Common objections', 'Clarify-respond-confirm', 'Rejection resilience', 'Follow-up discipline', 'Verdara O.B.J.E.C.T. response'] },
      { lesson_number: 6, title: 'Communication, Follow-up & Relationship Selling', theme: 'Long-term trust', topics: ['Follow-up messages', 'CRM habit basics', 'Relationship over one-time push', 'Promise and delivery', 'Verdara F.O.L.L.O.W. system'] },
      { lesson_number: 7, title: 'AI-Era Sales & Negotiation', theme: 'Smart prep, human trust', topics: ['AI for research/scripts/role-play', 'Personalization without spam', 'Ethics, honesty, privacy', 'Human trust in closing', 'Verdara E.T.H.I.C. AI-Sales Check'] },
      { lesson_number: 8, title: 'Capstone: Pitch & Negotiation Portfolio', theme: 'Proof of skill', topics: ['Create offer pitch', 'Role-play negotiation', 'Objection handling script', 'Follow-up sequence', 'Self-audit + certificate evidence'] }
    ]
  },

  {
    id: 'entrepreneurship-side-hustle-builder',
    title: 'Entrepreneurship & Side-Hustle Builder (AI-Era)',
    publisher: 'Verdara Startup & Creator Academy',
    content_developer: 'Verdara Venture Readiness Lab',
    target_audience_level: 'Intermediate / +2 Level',
    difficulty_level: 'Seed → Sprout (13-25)',
    lessons_count: 8,
    duration: '8 Modules • 12 Study Hours • 7-Day Build Sprint',
    price_usd: 0,
    students_enrolled: 860,
    course_overview:
      'A practical starter course for young creators and first-time entrepreneurs. Learn to spot problems, test ideas, build a simple offer, find first users, manage money basics, and use AI responsibly to move faster.',
    category: 'Phase 2 · AI-Era Growth & Market Skills (13-25)',
    icon: '🚀',
    tagline: 'Phase 2 · Course 3: Start small. Solve real problems. Build real value.',
    syllabus: [
      { lesson_number: 1, title: 'Entrepreneurial Mindset & Opportunity Spotting', theme: 'See problems as opportunities', topics: ['Problem-solution thinking', 'Opportunity spotting', 'Risk and learning', 'Value creation', 'Verdara S.P.O.T. opportunity scan'] },
      { lesson_number: 2, title: 'Customer Problem & Validation', theme: 'Test before building big', topics: ['Customer interviews', 'Problem validation', 'MVP thinking', 'Evidence over assumptions', 'Verdara T.E.S.T. validation'] },
      { lesson_number: 3, title: 'Offer, Pricing & Simple Business Model', theme: 'Make value clear', topics: ['Offer design', 'Basic pricing', 'Cost/revenue basics', 'Simple value proposition', 'Verdara O.F.F.E.R. canvas'] },
      { lesson_number: 4, title: 'Build MVP & First Users', theme: 'Start small', topics: ['Minimum viable offer', 'First 10 users/customers', 'Feedback loop', 'Iterate fast', 'Verdara B.U.I.L.D. sprint'] },
      { lesson_number: 5, title: 'Marketing & Sales Basics for Builders', theme: 'Get noticed', topics: ['Simple messaging', 'Channels for 13-25', 'Trust and proof', 'Basic sales conversation', 'Verdara G.R.O.W. starter plan'] },
      { lesson_number: 6, title: 'Money, Operations & Risk', theme: 'Run it responsibly', topics: ['Budget/cash basics', 'Simple operations', 'Time/cost/risk trade-offs', 'Records and promises', 'Verdara C.A.S.H. basics'] },
      { lesson_number: 7, title: 'AI-Era Entrepreneurship', theme: 'Use AI as co-pilot', topics: ['AI for research/copy/planning', 'No-code/automation thinking', 'Ethics and originality', 'Human customer understanding', 'Verdara A.I.D.E. builder workflow'] },
      { lesson_number: 8, title: 'Capstone: Side-Hustle Launch Plan', theme: 'Proof of skill', topics: ['One-page launch plan', 'Offer + pitch + budget', '7-day build sprint', 'Feedback and metrics', 'Certificate-ready evidence'] }
    ]
  },

  {
    id: 'digital-marketing-content-growth',
    title: 'Digital Marketing & Content Growth (AI-Era)',
    publisher: 'Verdara Digital Growth Academy',
    content_developer: 'Verdara Creator & Growth Lab',
    target_audience_level: 'Intermediate / +2 Level',
    difficulty_level: 'Seed → Sprout (13-25)',
    lessons_count: 8,
    duration: '8 Modules • 12 Study Hours • 7-Day Content Sprint',
    price_usd: 0,
    students_enrolled: 910,
    course_overview:
      'Learn how digital growth works: audience, content, messaging, channels, basic analytics, and ethical AI-assisted creation. Build practical skills for student projects, personal brands, and small businesses.',
    category: 'Phase 2 · AI-Era Growth & Market Skills (13-25)',
    icon: '📣',
    tagline: 'Phase 2 · Course 4: Create value. Reach people. Grow with trust.',
    syllabus: [
      { lesson_number: 1, title: 'Digital Marketing Foundations', theme: 'How growth works', topics: ['Audience, value, channel, offer', 'Attention vs trust', 'Brand basics', 'Funnel in simple terms', 'Verdara A.U.D.I.E.N.C.E. map'] },
      { lesson_number: 2, title: 'Audience & Content Strategy', theme: 'Know who you help', topics: ['Audience pain/goal', 'Content pillars', 'Message clarity', 'Value-first content', 'Verdara P.O.S.T. strategy'] },
      { lesson_number: 3, title: 'Writing & Visual Content Basics', theme: 'Create clear content', topics: ['Hooks, stories, CTAs', 'Simple design principles', 'Short-form content', 'Repurposing', 'Verdara H.O.O.K. content frame'] },
      { lesson_number: 4, title: 'Social Media & Channel Basics', theme: 'Choose right channel', topics: ['Platform fit', 'Consistency', 'Community interaction', 'Profile optimization', 'Verdara C.H.A.N.N.E.L. plan'] },
      { lesson_number: 5, title: 'Basic SEO, Email & Owned Audience', theme: 'Beyond algorithm', topics: ['Search intent basics', 'Email/value list concept', 'Owned vs rented audience', 'Simple landing/message', 'Verdara O.W.N. audience rule'] },
      { lesson_number: 6, title: 'Analytics & Improvement', theme: 'Measure what matters', topics: ['Reach/engagement/conversion basics', 'Simple experiments', 'Feedback loops', 'Improve content', 'Verdara S.C.O.R.E. Review'] },
      { lesson_number: 7, title: 'AI-Era Content & Marketing', theme: 'Create faster, stay real', topics: ['AI for ideation/drafts/repurposing', 'Human voice and proof', 'Ethics, disclosure, no spam', 'Quality and originality check', 'Verdara R.E.A.L. AI content rule'] },
      { lesson_number: 8, title: 'Capstone: 7-Day Content Growth Sprint', theme: 'Proof of skill', topics: ['Content calendar', '3-5 posts/messages', 'Performance review', 'Improvement plan', 'Certificate-ready evidence'] }
    ]
  },

  {
    id: 'data-literacy-spreadsheets-dashboards',
    title: 'Data Literacy, Spreadsheets & Decision Dashboards',
    publisher: 'Verdara Digital & Analytics Academy',
    content_developer: 'Verdara Practical Analytics Lab',
    target_audience_level: 'Intermediate / +2 Level',
    difficulty_level: 'Seed → Sprout (13-25)',
    lessons_count: 8,
    duration: '8 Modules • 12 Study Hours • 7-Day Data Practice Sprint',
    price_usd: 0,
    students_enrolled: 790,
    course_overview:
      'A beginner-friendly data literacy course for 13-25. Learn to read numbers, use spreadsheets, clean data, ask good questions, build simple dashboards, and make better decisions in study, work, and business.',
    category: 'Phase 2 · AI-Era Growth & Market Skills (13-25)',
    icon: '📊',
    tagline: 'Phase 2 · Course 5: Read data. Ask better questions. Decide smarter.',
    syllabus: [
      { lesson_number: 1, title: 'Data Literacy Foundations', theme: 'Numbers tell stories', topics: ['What data is', 'Types of data', 'Questions before charts', 'Common data mistakes', 'Verdara D.A.T.A. thinking frame'] },
      { lesson_number: 2, title: 'Spreadsheet Basics', theme: 'Organize information', topics: ['Rows/columns/tables', 'Basic formulas', 'Sorting/filtering', 'Clean structure', 'Verdara S.H.E.E.T. basics'] },
      { lesson_number: 3, title: 'Data Cleaning & Accuracy', theme: 'Garbage in, garbage out', topics: ['Missing/duplicate/wrong data', 'Validation', 'Formats and consistency', 'Accuracy checks', 'Verdara C.L.E.A.N. data routine'] },
      { lesson_number: 4, title: 'Charts & Visual Thinking', theme: 'Show clearly', topics: ['Choosing chart type', 'Labels and honesty', 'Simple visual storytelling', 'Avoid misleading charts', 'Verdara C.H.A.R.T. rule'] },
      { lesson_number: 5, title: 'Metrics & Decision Making', theme: 'Measure what matters', topics: ['KPIs/metrics basics', 'Baselines and trends', 'Decision questions', 'Context with numbers', 'Verdara M.E.T.R.I.C. decision lens'] },
      { lesson_number: 6, title: 'Simple Dashboards', theme: 'One-page view', topics: ['Dashboard purpose', 'Key metrics layout', 'Weekly review dashboard', 'Action from dashboard', 'Verdara B.O.A.R.D. dashboard frame'] },
      { lesson_number: 7, title: 'AI-Era Data Work', theme: 'AI helps, you verify', topics: ['AI for formulas/summaries/charts', 'Checking AI output', 'Privacy in data', 'Human judgment in decisions', 'Verdara A.U.D.I.T. Data Check'] },
      { lesson_number: 8, title: 'Capstone: Personal/Project Dashboard', theme: 'Proof of skill', topics: ['Build a small dataset', 'Clean and analyze', 'Create dashboard', 'Decision recommendation', 'Certificate-ready evidence'] }
    ]
  },

  {
    id: 'leadership-ownership-team-execution',
    title: 'Leadership, Ownership & Team Execution',
    publisher: 'Verdara Leadership & Workplace Academy',
    content_developer: 'Verdara Team Performance Lab',
    target_audience_level: 'Intermediate / +2 Level',
    difficulty_level: 'Seed → Sprout (13-25)',
    lessons_count: 8,
    duration: '8 Modules • 12 Study Hours • 7-Day Leadership Sprint',
    price_usd: 0,
    students_enrolled: 840,
    course_overview:
      'Practical leadership for students and early professionals. Learn ownership, decision-making, delegation, feedback, accountability, and team execution without needing a manager title.',
    category: 'Phase 2 · AI-Era Growth & Market Skills (13-25)',
    icon: '🧭',
    tagline: 'Phase 2 · Course 6: Lead by ownership, clarity, and trust.',
    syllabus: [
      { lesson_number: 1, title: 'Leadership Foundations & Ownership', theme: 'Lead without title', topics: ['Leadership vs position', 'Ownership mindset', 'Responsibility and initiative', 'Trust building', 'Verdara O.W.N.I.T. leadership frame'] },
      { lesson_number: 2, title: 'Decision Making & Priorities', theme: 'Choose well', topics: ['Decision criteria', 'Trade-offs', 'Priorities under pressure', 'Communicating decisions', 'Verdara D.E.C.I.D.E. method'] },
      { lesson_number: 3, title: 'Delegation & Team Clarity', theme: 'Get work done through others', topics: ['What to delegate', 'Clear instructions', 'Ownership and support', 'Follow-up', 'Verdara D.E.L.E.G.A.T.E. frame'] },
      { lesson_number: 4, title: 'Feedback & Accountability', theme: 'Improve performance', topics: ['Giving feedback', 'Receiving feedback', 'Accountability without blame', 'Standards and support', 'Verdara F.A.C.T.S. feedback method'] },
      { lesson_number: 5, title: 'Motivation & Team Energy', theme: 'Keep people moving', topics: ['Intrinsic motivation', 'Recognition', 'Psychological safety basics', 'Handling low morale', 'Verdara E.N.E.R.G.I.Z.E. team habits'] },
      { lesson_number: 6, title: 'Conflict & Difficult Team Moments', theme: 'Lead through tension', topics: ['Conflict styles', 'Mediation basics', 'Fair decisions', 'Repair trust', 'Verdara R.E.S.O.L.V.E. leadership use'] },
      { lesson_number: 7, title: 'AI-Era Leadership', theme: 'Human leadership with AI leverage', topics: ['AI for planning/docs/summaries', 'Human judgment and ethics', 'Transparent AI use', 'People-first leadership', 'Verdara L.E.A.D. AI-Era Check'] },
      { lesson_number: 8, title: 'Capstone: Team Execution Plan', theme: 'Proof of skill', topics: ['Lead a small project plan', 'Roles, updates, risks', 'Feedback loop', 'Execution review', 'Certificate-ready evidence'] }
    ]
  },

  {
    id: 'digital-safety-cyber-hygiene-reputation',
    title: 'Digital Safety, Cyber Hygiene & Online Reputation',
    publisher: 'Verdara Digital Life Skills Academy',
    content_developer: 'Verdara Digital Safety Lab',
    target_audience_level: 'Intermediate / +2 Level',
    difficulty_level: 'Seed → Sprout (13-25)',
    lessons_count: 8,
    duration: '8 Modules • 10 Study Hours • 7-Day Safety Sprint',
    price_usd: 0,
    students_enrolled: 770,
    course_overview:
      'A practical digital safety course for 13-25. Learn passwords, scams, privacy, social media safety, AI-era misinformation, and online reputation habits for school, college, and work life.',
    category: 'Phase 2 · AI-Era Growth & Market Skills (13-25)',
    icon: '🛡️',
    tagline: 'Phase 2 · Course 7: Stay safe online. Protect your data, money, and reputation.',
    syllabus: [
      { lesson_number: 1, title: 'Digital Footprint & Online Reputation', theme: 'What internet remembers', topics: ['Digital footprint', 'Public vs private', 'Reputation impact', 'Safe sharing', 'Verdara F.O.O.T.P.R.I.N.T. check'] },
      { lesson_number: 2, title: 'Passwords, Devices & Account Security', theme: 'Basic cyber hygiene', topics: ['Strong passwords', '2FA basics', 'Device updates', 'Phishing basics', 'Verdara L.O.C.K. routine'] },
      { lesson_number: 3, title: 'Scams, Fraud & Social Engineering', theme: 'Spot traps early', topics: ['Common scams', 'Urgency/fear tactics', 'Verification before action', 'Reporting', 'Verdara S.C.A.M. shield'] },
      { lesson_number: 4, title: 'Privacy & Data Protection', theme: 'Control your data', topics: ['Personal data types', 'Permissions and settings', 'Safe sharing', 'Data minimization', 'Verdara P.R.I.V.A.T.E. rule'] },
      { lesson_number: 5, title: 'Social Media Safety & Boundaries', theme: 'Use platforms wisely', topics: ['Oversharing risks', 'Harassment/block/report', 'Boundaries', 'Healthy digital behavior', 'Verdara B.O.U.N.D.A.R.Y. plan'] },
      { lesson_number: 6, title: 'Misinformation & AI-Era Deepfakes', theme: 'Don’t believe everything', topics: ['Fake news patterns', 'Deepfake awareness', 'Source checking', 'Pause before sharing', 'Verdara T.R.U.T.H. check'] },
      { lesson_number: 7, title: 'AI Tools, Privacy & Safe Use', theme: 'Use AI safely', topics: ['What not to paste into AI', 'Prompt privacy', 'Safe productivity', 'Human verification', 'Verdara S.A.F.E. AI use'] },
      { lesson_number: 8, title: 'Capstone: Personal Digital Safety Plan', theme: 'Proof of skill', topics: ['Security checklist', 'Privacy settings audit', 'Scam response plan', 'Reputation plan', 'Certificate-ready evidence'] }
    ]
  },

  {
    id: 'career-strategy-networking-opportunity',
    title: 'Career Strategy, Networking & Opportunity Design',
    publisher: 'Verdara Career & Future Skills Academy',
    content_developer: 'Verdara Career Design Lab',
    target_audience_level: 'Intermediate / +2 Level',
    difficulty_level: 'Seed → Sprout (13-25)',
    lessons_count: 8,
    duration: '8 Modules • 12 Study Hours • 7-Day Opportunity Sprint',
    price_usd: 0,
    students_enrolled: 730,
    course_overview:
      'A practical career strategy course for 13-25. Learn to explore paths, set direction, build skills, network professionally, find opportunities, and design a realistic career roadmap in the AI era.',
    category: 'Phase 2 · AI-Era Growth & Market Skills (13-25)',
    icon: '🧭',
    tagline: 'Phase 2 · Course 8: Design your direction. Build opportunities. Grow with intent.',
    syllabus: [
      { lesson_number: 1, title: 'Career Self-Discovery & Direction', theme: 'Know your direction', topics: ['Strengths/interests/values', 'Career myths', 'Exploration mindset', 'Direction over confusion', 'Verdara N.O.R.T.H. direction map'] },
      { lesson_number: 2, title: 'Skills, Proof & Portfolio Strategy', theme: 'Build evidence', topics: ['Skill stacking', 'Projects and proof', 'Learning plan', 'Portfolio mindset', 'Verdara P.R.O.O.F. plan'] },
      { lesson_number: 3, title: 'Networking & Relationship Building', theme: 'People open doors', topics: ['Professional networking basics', 'Warm outreach', 'Mentors and peers', 'Value-first relationships', 'Verdara L.I.N.K. networking method'] },
      { lesson_number: 4, title: 'Opportunities: Internships, Freelance, Jobs', theme: 'Find and evaluate', topics: ['Opportunity channels', 'Evaluate fit', 'Apply strategically', 'Track pipeline', 'Verdara H.U.N.T. opportunity system'] },
      { lesson_number: 5, title: 'Personal Branding & Digital Presence', theme: 'Be discoverable', topics: ['Profile clarity', 'Story and proof', 'Online presence', 'Credibility', 'Verdara B.R.A.N.D. presence frame'] },
      { lesson_number: 6, title: 'Decision Making & Career Trade-offs', theme: 'Choose wisely', topics: ['Risk/reward', 'Short-term vs long-term', 'Learning opportunities', 'Career experiments', 'Verdara C.H.O.I.C.E. lens'] },
      { lesson_number: 7, title: 'AI-Era Career Strategy', theme: 'Future-ready career moves', topics: ['AI-changing roles', 'Human+AI skills', 'Learning with AI', 'Ethics and authenticity', 'Verdara F.U.T.U.R.E. career check'] },
      { lesson_number: 8, title: 'Capstone: 90-Day Career Roadmap', theme: 'Proof of skill', topics: ['Career goal', 'Skill/portfolio/network plan', 'Opportunity pipeline', '90-day roadmap', 'Certificate-ready evidence'] }
    ]
  }
];

export const PHASE2_COURSE_IDS = PHASE2_GROWTH_MARKET_COURSES.map((c) => c.id);
