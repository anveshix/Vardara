import type { LearningMaterials } from '../types/curriculum';

export const PHASE1_FLAGSHIP_MATERIALS: Record<string, LearningMaterials> = {
  'ai-literacy-prompt-mastery': {
    mindMap: {
      title: 'AI Literacy & Prompt Mastery (AI-Era)',
      branches: [
        {
          name: '1. AI Foundations (A.I.M.)',
          leaves: ['AI = pattern prediction, not truth', 'Human-in-the-loop', 'Use-case fit: draft/ideas/summary', 'Risk: hallucination/bias', 'Metric: AI Output Quality Score']
        },
        {
          name: '2. Prompting (C.R.A.F.T.)',
          leaves: ['Context + Role + Action', 'Format + Tone + Constraints', 'Bad prompt → good prompt', 'Iterate & compare', 'Prompt library habit']
        },
        {
          name: '3. Verify (V.E.R.I.F.Y.)',
          leaves: ['Find factual claims', 'Check source/date/number', 'Independent confirmation', 'Label uncertainty', 'No fake citations']
        },
        {
          name: '4. Study with AI (L.E.A.R.N.)',
          leaves: ['Explain simply', 'Notes + mind map', 'Self-quiz / active recall', 'Teach-back', 'Follow exam honesty rules']
        },
        {
          name: '5. Office Productivity (W.O.R.K.)',
          leaves: ['Brief first', 'AI drafts email/report/agenda', 'Verify facts & commitments', 'Redact confidential data', 'Human approval']
        },
        {
          name: '6. Responsible AI (S.A.F.E.)',
          leaves: ['Data minimization / PII', 'Bias & fairness check', 'Originality & transparency', 'Misinformation/deepfake awareness', 'Risk = Sensitivity × Impact × Error']
        },
        {
          name: '7. Workflows & Prompt Library (L.O.O.P.)',
          leaves: ['Repeatable task system', 'Prompt + checklist + template', 'Measure time saved', 'Store best prompts', 'Workflow ROI']
        },
        {
          name: '8. Capstone (P.R.O.V.E.)',
          leaves: ['Real problem', 'Prompt log', 'Verification/safety log', 'Final artifact', 'Reflection + metric']
        },
        {
          name: '7-Day Practice Plan',
          leaves: ['Day 1: A.I.M. audit 3 tasks', 'Day 2: rewrite 5 bad prompts', 'Day 3: verify 10 AI claims', 'Day 4: build study pack', 'Day 5: draft office email+agenda', 'Day 6: privacy/bias checklist', 'Day 7: capstone artifact']
        },
        {
          name: 'AI-Era Guardrails (13–25)',
          leaves: ['No passwords/OTP/personal IDs', 'No blind copy-paste', 'Cite/verify facts', 'AI assists, you own', 'Use for learning, not cheating']
        }
      ]
    },
    quiz: [
      {
        lessonId: 1,
        question: 'A 19-year-old uses AI to write a project report. The report sounds perfect but includes a statistic with no source. What is the best Verdara A.I.M. action?',
        options: ['Submit it because it sounds confident', 'Verify the statistic with a credible source or remove/label it before using', 'Ask AI to make the statistic bigger', 'Hide that AI was used and hope no one checks'],
        correctAnswer: 'Verify the statistic with a credible source or remove/label it before using',
        explanation: 'A.I.M. requires human ownership: AI can assist, but unverified claims must be checked or removed before sharing.'
      },
      {
        lessonId: 2,
        question: 'Which prompt best follows Verdara C.R.A.F.T. for a student who needs internship email help?',
        options: ['Write an email.', 'Write a 120-word polite internship application email to a local design studio. I am a first-year BBA student with Canva and Instagram project experience. Include subject line and clear CTA.', 'Make it professional.', 'Tell them I need a job fast.'],
        correctAnswer: 'Write a 120-word polite internship application email to a local design studio. I am a first-year BBA student with Canva and Instagram project experience. Include subject line and clear CTA.',
        explanation: 'It includes context, role/goal, action, format, tone, and constraints — the C.R.A.F.T. elements.'
      },
      {
        lessonId: 3,
        question: 'AI gives a confident answer with a fake book citation. What does this most likely represent?',
        options: ['A hallucination/confidence trap that must be verified', 'Proof that AI is always right', 'A good reason to copy without checking', 'A formatting issue only'],
        correctAnswer: 'A hallucination/confidence trap that must be verified',
        explanation: 'AI can generate plausible but false citations. V.E.R.I.F.Y. requires checking sources before use.'
      },
      {
        lessonId: 4,
        question: 'Which use of AI shows the Verdara L.E.A.R.N. study loop?',
        options: ['Copying the full answer into homework', 'Asking AI to explain a concept, generate 5 quiz questions, then teaching the answer back in your own words', 'Skipping study because AI knows everything', 'Using AI during an exam against rules'],
        correctAnswer: 'Asking AI to explain a concept, generate 5 quiz questions, then teaching the answer back in your own words',
        explanation: 'L.E.A.R.N. uses AI for active learning: understand, practice, review, and self-test.'
      },
      {
        lessonId: 5,
        question: 'An intern wants AI to draft a client meeting summary. What is the safest W.O.R.K. step before sending?',
        options: ['Paste all customer phone numbers and contracts into AI for best results', 'Redact sensitive data, verify names/dates/action items, then get human approval', 'Send the first draft immediately', 'Ask AI to guess missing commitments'],
        correctAnswer: 'Redact sensitive data, verify names/dates/action items, then get human approval',
        explanation: 'W.O.R.K. requires safe data handling, fact verification, and human accountability before sharing.'
      },
      {
        lessonId: 6,
        question: 'Which action violates Verdara S.A.F.E. guardrails?',
        options: ['Removing personal IDs before using an AI tool', 'Checking an output for biased assumptions', 'Pasting confidential customer records into a public AI prompt without permission', 'Taking responsibility for the final output'],
        correctAnswer: 'Pasting confidential customer records into a public AI prompt without permission',
        explanation: 'S.A.F.E. requires data sensitivity checks and data minimization; confidential personal data should not be exposed.'
      },
      {
        lessonId: 7,
        question: 'A student repeats the same AI task every week. What is the best L.O.O.P. move?',
        options: ['Start from scratch every time', 'Save a reusable prompt + verification checklist as a workflow template', 'Stop verifying because it worked once', 'Use a vague prompt to save time'],
        correctAnswer: 'Save a reusable prompt + verification checklist as a workflow template',
        explanation: 'L.O.O.P. turns repeated tasks into reliable workflows with prompts, checks, and reuse.'
      },
      {
        lessonId: 8,
        question: 'What makes a strong Verdara P.R.O.V.E. capstone?',
        options: ['Only a long essay about AI', 'A real problem solved with prompt log, verification/safety checks, final artifact, and reflection', 'A copied AI answer with no changes', 'A project with no evidence of process'],
        correctAnswer: 'A real problem solved with prompt log, verification/safety checks, final artifact, and reflection',
        explanation: 'P.R.O.V.E. requires real-world problem solving plus evidence of process, safety, and learning.'
      }
    ],
    flashcards: [
      { term: 'AI Literacy', definition: 'Ability to understand, use, evaluate, and question AI systems responsibly.', analogy: 'Like digital driving skills for the AI road.', applicationHint: 'Use before any school/office AI task.' },
      { term: 'Human-in-the-loop', definition: 'A human reviews and approves important AI outputs before action.', analogy: 'Pilot + autopilot.', applicationHint: 'Always for resumes, reports, decisions.' },
      { term: 'Hallucination', definition: 'A confident but false AI output (fact, number, citation).', analogy: 'A map that looks real but has wrong roads.', applicationHint: 'Verify facts and sources.' },
      { term: 'C.R.A.F.T. Prompt', definition: 'Context, Role, Action, Format, Tone/Constraints.', analogy: 'A clear project brief.', applicationHint: 'Use for study, email, plans, interview prep.' },
      { term: 'V.E.R.I.F.Y.', definition: 'Validate, Evidence, Re-check, Independent confirm, Flag uncertainty, You approve.', analogy: 'Quality check before publish.', applicationHint: 'Use on any important claim.' },
      { term: 'L.E.A.R.N. Loop', definition: 'Learn, Extract, Apply, Review, Next.', analogy: 'Gym routine for the brain.', applicationHint: 'Use AI for active study, not copying.' },
      { term: 'W.O.R.K. Workflow', definition: 'Write brief, Output draft, Refine facts, Keep safe.', analogy: 'Office SOP for AI use.', applicationHint: 'Emails, minutes, reports, checklists.' },
      { term: 'S.A.F.E. Guardrails', definition: 'Sensitivity, Audit bias, Fact/authenticity, Explain/own.', analogy: 'Seatbelt and traffic rules.', applicationHint: 'Before sharing data or decisions.' },
      { term: 'L.O.O.P. Workflow', definition: 'Lay out goal, Operate prompt, Own verification, Preserve template.', analogy: 'Recipe you can reuse.', applicationHint: 'Turn repeated tasks into systems.' },
      { term: 'P.R.O.V.E. Capstone', definition: 'Problem, Run prompts, Own checks, Value output, Evidence log.', analogy: 'Driving test for AI skill.', applicationHint: 'Build portfolio proof.' },
      { term: 'Data Minimization', definition: 'Share only the minimum data needed; remove sensitive details.', analogy: 'Carry only needed cash, not your whole locker.', applicationHint: 'Redact PII/confidential data.' },
      { term: 'Prompt Library', definition: 'A saved collection of reusable prompts and checklists by task.', analogy: 'Personal toolbox.', applicationHint: 'Save your best prompts weekly.' },
      { term: 'Active Recall', definition: 'Testing yourself to retrieve knowledge instead of rereading.', analogy: 'Practice match, not just watching highlights.', applicationHint: 'Ask AI to quiz you.' },
      { term: 'Bias', definition: 'Unfair skew in outputs due to data, design, or assumptions.', analogy: 'A tilted weighing scale.', applicationHint: 'Review people-impacting outputs.' },
      { term: 'Workflow ROI', definition: 'Value gained from time saved minus setup and correction cost.', analogy: 'Profit from a process.', applicationHint: 'Measure if AI workflow is worth keeping.' },
      { term: 'Portfolio Artifact', definition: 'A real work sample that proves your skill.', analogy: 'Show, don\'t just tell.', applicationHint: 'Use capstone output in resume/interview.' }
    ],
    slides: [
      { title: 'AI Literacy & Prompt Mastery', subtitle: 'Phase 1 · Course 1 · Verdara (13–25)', content: ['AI-Era skill for school, college, and office', 'Goal: think with AI, not depend on it', 'Verdara rule: AI assists, you own the outcome'] },
      { title: 'What AI Can & Cannot Do', subtitle: 'A.I.M. Literacy Frame', content: ['Can: draft, summarize, brainstorm, structure', 'Cannot: guarantee truth, understand context fully, take responsibility', 'A.I.M. = Ask job, Inspect limits, Make human-owned'], frameworkVisual: 'Task Risk vs AI Usefulness Matrix' },
      { title: 'Prompt Like a Pro', subtitle: 'C.R.A.F.T. Prompt System', content: ['Context: who/why', 'Role + Action', 'Format + Tone/Constraints', 'Tighten with examples and iteration'], frameworkVisual: 'Vague Prompt → C.R.A.F.T. Prompt → Useful Output' },
      { title: 'Verify Before You Trust', subtitle: 'V.E.R.I.F.Y. Check', content: ['Find factual claims', 'Check evidence/source/date', 'Cross-confirm critical facts', 'Flag uncertainty, then approve'], frameworkVisual: 'Confidence vs Evidence danger zone' },
      { title: 'AI for Study', subtitle: 'L.E.A.R.N. Loop', content: ['Use AI as tutor, not answer machine', 'Active recall + teach-back', 'Make notes, mind maps, quizzes', 'Respect exam/academic honesty rules'] },
      { title: 'AI for Office & Career', subtitle: 'W.O.R.K. Workflow', content: ['Draft emails, agendas, summaries, checklists', 'Verify names/numbers/commitments', 'Redact confidential data', 'Human approval before sending'] },
      { title: 'Responsible AI', subtitle: 'S.A.F.E. Guardrails', content: ['Protect personal/confidential data', 'Check bias and fairness', 'Verify facts and originality', 'Own final output and impact'], frameworkVisual: 'Risk = Sensitivity × Impact × Error' },
      { title: 'Capstone: Prove Your Skill', subtitle: 'P.R.O.V.E. Method', content: ['Pick a real problem', 'Keep prompt + verification log', 'Create usable artifact', 'Reflect: what AI did, what you corrected'], frameworkVisual: 'Capstone Score = 20+20+20+20+20' }
    ]
  },

  'ai-era-critical-thinking-problem-solving': {
    mindMap: {
      title: 'Critical Thinking & Problem Solving (AI-Era)',
      branches: [
        { name: '1. Thinking Mindset (C.L.E.A.R.)', leaves: ['Fact vs opinion vs assumption', 'Claim-evidence-reasoning habit', 'Ask: what is missing?', 'Avoid confident nonsense', 'Decision confidence formula'] },
        { name: '2. Root Cause (5D)', leaves: ['Problem statement: who/what/when/impact', '5 Whys', 'Fishbone: people/process/tools/env', 'Symptom vs cause', 'Fix controllable high-impact cause'] },
        { name: '3. Evidence & Logic (C.E.R.)', leaves: ['Claim + Evidence + Reasoning', 'Source quality/sample', 'Correlation vs causation', 'Counterargument', 'Proof test'] },
        { name: '4. Biases (B.I.A.S. Breaker)', leaves: ['Confirmation bias', 'Sunk cost', 'Groupthink/herd', 'Pause-name-counter evidence', 'Bias risk check'] },
        { name: '5. Decisions (O.P.T.I.O.N.)', leaves: ['2x2 matrix', 'Weighted criteria', 'Opportunity cost', 'Risk/trade-off', 'Decision log'] },
        { name: '6. Creative Solutions (I.D.E.A.)', leaves: ['Diverge then converge', 'Constraints spark creativity', 'Prototype/pilot', 'Impact × feasibility / effort', 'Iterate fast'] },
        { name: '7. AI + Info Overload (Human+AI Loop)', leaves: ['Ask AI for options', 'Ask for counterarguments/risks', 'Verify key facts', 'Decide with context + values', 'Human accountability'] },
        { name: '8. Capstone (5D Result)', leaves: ['Real problem', 'Root cause map', 'Option matrix', 'Pilot action', 'Before/after metric + reflection'] },
        { name: '7-Day Practice Plan', leaves: ['Day 1: C.L.E.A.R. on 3 claims', 'Day 2: write 1 problem statement', 'Day 3: 5 Whys on real issue', 'Day 4: bias check journal', 'Day 5: decision matrix', 'Day 6: AI counterargument drill', 'Day 7: capstone pilot'] }
      ]
    },
    quiz: [
      { lessonId: 1, question: 'A viral post says "This career is useless now." No data is shown. What is the best first C.L.E.A.R. step?', options: ['Share it quickly before others', 'Identify the claim and ask for evidence/source before accepting it', 'Argue emotionally in comments', 'Assume it is true because it sounds confident'], correctAnswer: 'Identify the claim and ask for evidence/source before accepting it', explanation: 'C.L.E.A.R. starts by stating the claim and checking evidence/logic before deciding.' },
      { lessonId: 2, question: 'A student keeps missing assignment deadlines. Which is the best root-cause approach?', options: ['Blame laziness and move on', 'Use 5 Whys to find why deadlines are missed and fix the controllable cause', 'Only work harder at the last minute', 'Ignore it until exams'], correctAnswer: 'Use 5 Whys to find why deadlines are missed and fix the controllable cause', explanation: '5D/5 Whys finds the real cause behind a repeated symptom so the fix actually works.' },
      { lessonId: 3, question: 'A claim says "ice cream causes crime because both rise in summer." What is the issue?', options: ['Strong causal proof', 'Correlation mistaken for causation', 'Perfect sample quality', 'A verified experiment'], correctAnswer: 'Correlation mistaken for causation', explanation: 'Two things happening together do not prove one causes the other; a third factor may explain both.' },
      { lessonId: 4, question: 'A team continues a failing project because they already spent 3 months on it. Which bias is this?', options: ['Sunk cost bias', 'Beginner’s luck', 'Random sampling', 'Confirmation of evidence'], correctAnswer: 'Sunk cost bias', explanation: 'Sunk cost bias makes people continue poor choices because of past investment rather than future value.' },
      { lessonId: 5, question: 'You must choose between two internships. Which method is most aligned with Verdara O.P.T.I.O.N.?', options: ['Pick the one friends like', 'Score options against weighted criteria like learning, commute, mentor, growth', 'Choose randomly', 'Take the first offer without comparison'], correctAnswer: 'Score options against weighted criteria like learning, commute, mentor, growth', explanation: 'O.P.T.I.O.N. uses clear criteria, trade-offs, and weighted comparison for better decisions.' },
      { lessonId: 6, question: 'Your club event has low attendance and no extra budget. What is the best I.D.E.A. move?', options: ['Do nothing and hope', 'Generate multiple low-cost ideas, test a small pilot, measure result', 'Spend heavily without testing', 'Copy another college blindly'], correctAnswer: 'Generate multiple low-cost ideas, test a small pilot, measure result', explanation: 'I.D.E.A. uses divergent thinking, then tests a small feasible solution and learns from feedback.' },
      { lessonId: 7, question: 'AI gives one confident career recommendation. What should you do next?', options: ['Follow it blindly', 'Ask for counterarguments/risks, verify key facts, and decide using your context and values', 'Reject all AI help', 'Post it as truth'], correctAnswer: 'Ask for counterarguments/risks, verify key facts, and decide using your context and values', explanation: 'Human+AI loop uses AI for options but keeps evidence, context, values, and accountability human.' },
      { lessonId: 8, question: 'What makes a strong Course 2 capstone?', options: ['A vague opinion about problems', 'A real problem with root cause, options, pilot action, and before/after result', 'Only a list of biases', 'An AI answer copied as solution'], correctAnswer: 'A real problem with root cause, options, pilot action, and before/after result', explanation: 'The 5D capstone proves skill through real problem solving and measurable improvement.' }
    ],
    flashcards: [
      { term: 'Critical Thinking', definition: 'Evaluating information and reasoning before accepting or acting.', analogy: 'Water filter for information.', applicationHint: 'Use before sharing or deciding.' },
      { term: 'Fact vs Opinion', definition: 'Fact can be verified; opinion is a personal view.', analogy: 'Thermometer vs taste preference.', applicationHint: 'Label claims correctly.' },
      { term: 'Assumption', definition: 'Something accepted without proof.', analogy: 'A hidden trapdoor.', applicationHint: 'Ask what you are taking for granted.' },
      { term: 'Root Cause', definition: 'The real underlying reason a problem keeps happening.', analogy: 'Source of a leak.', applicationHint: 'Use 5 Whys.' },
      { term: '5 Whys', definition: 'A method of asking why repeatedly to find root cause.', analogy: 'Peeling onion layers.', applicationHint: 'Stop when cause is controllable.' },
      { term: 'C.E.R.', definition: 'Claim, Evidence, Reasoning.', analogy: 'Court case structure.', applicationHint: 'Use in answers and presentations.' },
      { term: 'Correlation vs Causation', definition: 'Things happening together does not mean one causes the other.', analogy: 'Rain and umbrellas appear together, but umbrellas do not cause rain.', applicationHint: 'Check third factors.' },
      { term: 'Confirmation Bias', definition: 'Favoring information that supports existing beliefs.', analogy: 'Only listening to fans.', applicationHint: 'Seek counter-evidence.' },
      { term: 'Sunk Cost Bias', definition: 'Continuing a bad choice because of past investment.', analogy: 'Finishing a bad movie because you bought the ticket.', applicationHint: 'Decide based on future value.' },
      { term: 'Opportunity Cost', definition: 'What you give up when you choose one option.', analogy: 'Choosing one road means missing another.', applicationHint: 'Compare trade-offs.' },
      { term: 'Decision Matrix', definition: 'A table to score options against criteria.', analogy: 'Scoreboard for choices.', applicationHint: 'Use for internships, tools, plans.' },
      { term: 'Divergent Thinking', definition: 'Generating many possible ideas.', analogy: 'Opening many doors.', applicationHint: 'Do before judging ideas.' },
      { term: 'Prototype/Pilot', definition: 'A small test before full rollout.', analogy: 'Taste before cooking full meal.', applicationHint: 'Test low-cost first.' },
      { term: 'Counterargument', definition: 'A reasoned opposing view.', analogy: 'Stress test for your idea.', applicationHint: 'Ask AI for risks/alternatives.' },
      { term: 'Information Overload', definition: 'Too much information reduces clarity and decision quality.', analogy: 'Too many tabs open in brain.', applicationHint: 'Filter, cluster, prioritize.' },
      { term: 'Human+AI Loop', definition: 'Use AI for options, humans verify and decide with context/values.', analogy: 'GPS suggests, driver decides.', applicationHint: 'Use for high-stakes decisions.' }
    ],
    slides: [
      { title: 'Critical Thinking & Problem Solving', subtitle: 'Phase 1 · Course 2 · Verdara (13–25)', content: ['Think clearly in an AI-noisy world', 'Solve real problems with evidence', 'Decide with context, values, accountability'] },
      { title: 'Critical Thinking Mindset', subtitle: 'C.L.E.A.R. Check', content: ['Claim, Logic, Evidence, Alternatives, Result', 'Fact vs opinion vs assumption', 'Ask: what would change my mind?'], frameworkVisual: 'Evidence Strength vs Decision Impact' },
      { title: 'Find the Real Problem', subtitle: '5D Root-Cause Flow', content: ['Define problem with impact', '5 Whys + fishbone', 'Symptom vs cause', 'Fix controllable high-impact cause'] },
      { title: 'Use Evidence & Logic', subtitle: 'C.E.R. + Proof Test', content: ['Claim + Evidence + Reasoning', 'Check source quality and sample', 'Correlation is not causation', 'Prepare counterargument'] },
      { title: 'Beat Biases', subtitle: 'B.I.A.S. Breaker', content: ['Pause before reacting', 'Name the bias', 'Seek counter-evidence', 'Decide after review'], frameworkVisual: 'Emotion + Stakes = Pause' },
      { title: 'Make Better Decisions', subtitle: 'O.P.T.I.O.N. Grid', content: ['Define criteria', 'Compare 3 options', 'Weighted trade-offs', 'Decision log and review'], frameworkVisual: 'Impact vs Effort / Risk vs Reward' },
      { title: 'Solve Creatively', subtitle: 'I.D.E.A. Sprint', content: ['Diverge many ideas', 'Converge with criteria', 'Pilot small', 'Measure and iterate'], frameworkVisual: 'Impact × Feasibility / Effort' },
      { title: 'AI + Capstone', subtitle: 'Human+AI Loop / 5D Result', content: ['AI gives options, humans verify/decide', 'Solve one real problem', 'Before/after metric', 'Reflection = proof of skill'], frameworkVisual: 'Capstone Score 20+20+20+20+20' }
    ]
  },

  'professional-writing-digital-etiquette': {
    mindMap: {
      title: 'Professional Writing & Digital Etiquette (13–25)',
      branches: [
        { name: '1. Clarity First (C.L.E.A.R.)', leaves: ['Context before detail', 'Lead point early', 'Evidence/facts', 'Action + deadline', 'Respectful close'] },
        { name: '2. Email Mastery (S.U.B.J.E.C.T.)', leaves: ['Specific subject line', 'Context in 1 line', 'Brief body', 'Clear CTA', 'Polite sign-off'] },
        { name: '3. Chat Etiquette (C.H.A.T.)', leaves: ['Context first', 'Highlight ask', 'Attach neatly', 'Time respect', 'Right channel choice'] },
        { name: '4. Reports & MoM (M.O.M.+4P)', leaves: ['Decisions recorded', 'Owner + deadline', 'Progress/Plan/Problems/Priority', 'Scan-friendly format', 'Blockers visible'] },
        { name: '5. Applications (P.R.O.O.F.)', leaves: ['Purpose', 'Relevant evidence', 'Own contribution', 'Outcome & fit', 'Future goal'] },
        { name: '6. Difficult Messages (R.E.S.P.E.C.T.)', leaves: ['Fact + impact', 'Clear request', 'Respectful tone', 'Solution/next step', 'Confirm agreement'] },
        { name: '7. AI Writing (H.U.M.A.N.)', leaves: ['AI draft for speed', 'Honest + Useful + Mine', 'Accurate facts', 'Necessary only (privacy)', 'Authentic voice'] },
        { name: '8. Capstone (P.A.C.K.)', leaves: ['Email + chat + report + profile', 'Before/after rewrite', 'Proofread checklist', 'Template library', 'Portfolio-ready pack'] },
        { name: '7-Day Writing Sprint', leaves: ['Day 1: rewrite 3 messy messages', 'Day 2: write 2 emails', 'Day 3: chat etiquette drill', 'Day 4: meeting minutes', 'Day 5: application bullet', 'Day 6: difficult message role-play', 'Day 7: full P.A.C.K.'] }
      ]
    },
    quiz: [
      { lessonId: 1, question: 'You need to message a teacher about a missed assignment. Which C.L.E.A.R. message is best?', options: ['Sorry sir.', 'Context: I missed yesterday’s submission due to fever. Lead point: I request a 24-hour extension. I can submit by 5 PM tomorrow. Thank you.', 'I was sick and lots happened and maybe I can send later sometime.', 'Send no message and submit late'], correctAnswer: 'Context: I missed yesterday’s submission due to fever. Lead point: I request a 24-hour extension. I can submit by 5 PM tomorrow. Thank you.', explanation: 'It gives context, main point, action/deadline, and respectful tone.' },
      { lessonId: 2, question: 'Which email subject line follows Verdara S.U.B.J.E.C.T.?', options: ['Hi', 'Urgent!!!', 'Internship Application – BBA Student (Marketing) | May 2026', 'Need job'], correctAnswer: 'Internship Application – BBA Student (Marketing) | May 2026', explanation: 'A specific subject tells the reader purpose and key detail immediately.' },
      { lessonId: 3, question: 'Best C.H.A.T. practice for a project group message?', options: ['Just type "Done"', 'Send 10 voice notes with no summary', 'Context + what is done + file/link + next ask/deadline in one clear message', 'Tag everyone repeatedly without details'], correctAnswer: 'Context + what is done + file/link + next ask/deadline in one clear message', explanation: 'C.H.A.T. makes messages easy to understand and act on.' },
      { lessonId: 4, question: 'After a meeting, what makes minutes useful?', options: ['Only jokes and general discussion', 'Decisions plus action items with owner and deadline', 'A long paragraph with no names', 'No written record'], correctAnswer: 'Decisions plus action items with owner and deadline', explanation: 'M.O.M. is useful when people know decisions and who does what by when.' },
      { lessonId: 5, question: 'Which application line shows P.R.O.O.F.?', options: ['I am very passionate and hardworking.', 'I led a 3-member team to run a campus survey of 40 students and improved event sign-ups by 25%.', 'I am the best candidate ever.', 'I can do anything.'], correctAnswer: 'I led a 3-member team to run a campus survey of 40 students and improved event sign-ups by 25%.', explanation: 'It gives concrete action, scope, and measurable result.' },
      { lessonId: 6, question: 'A teammate missed a deadline. Which R.E.S.P.E.C.T. response is best?', options: ['You are useless.', 'I noticed the report was not submitted yesterday (fact). It delayed our review (impact). Can you share it by 3 PM today (request)?', 'Ignore it and do everything yourself', 'Complain to everyone but not to them'], correctAnswer: 'I noticed the report was not submitted yesterday (fact). It delayed our review (impact). Can you share it by 3 PM today (request)?', explanation: 'It is factual, respectful, and solution-focused with a clear request.' },
      { lessonId: 7, question: 'You use AI to draft a job email. What is the right H.U.M.A.N. step?', options: ['Send immediately', 'Add fake achievements to impress', 'Verify facts, remove fluff, add your real context, and protect sensitive data', 'Paste your passwords for better personalization'], correctAnswer: 'Verify facts, remove fluff, add your real context, and protect sensitive data', explanation: 'H.U.M.A.N. keeps AI-assisted writing accurate, authentic, and safe.' },
      { lessonId: 8, question: 'A strong P.A.C.K. capstone includes:', options: ['Only one random message', 'Email, chat update, one-page report, and profile blurb with clear/proofread writing', 'Copied templates with no context', 'Only emojis and voice notes'], correctAnswer: 'Email, chat update, one-page report, and profile blurb with clear/proofread writing', explanation: 'P.A.C.K. proves skill across real communication formats with quality checks.' }
    ],
    flashcards: [
      { term: 'C.L.E.A.R.', definition: 'Context, Lead point, Evidence, Action, Respectful close.', analogy: 'A clean signboard.', applicationHint: 'Use for any message.' },
      { term: 'CTA', definition: 'Call to Action — the specific next step you want.', analogy: 'The “turn here” sign.', applicationHint: 'Every email/update needs one.' },
      { term: 'Subject Line', definition: 'The email label that tells purpose and priority.', analogy: 'Parcel label.', applicationHint: 'Make it specific.' },
      { term: 'C.H.A.T.', definition: 'Context first, Highlight ask, Attach neatly, Time-respect.', analogy: 'Traffic rules for chat.', applicationHint: 'Use in WhatsApp/Teams.' },
      { term: 'M.O.M.', definition: 'Minutes of Meeting: decisions, owners, deadlines.', analogy: 'Scoreboard after a huddle.', applicationHint: 'Share after meetings.' },
      { term: '4P Update', definition: 'Progress, Plan, Problems, Priority next.', analogy: 'Dashboard snapshot.', applicationHint: 'Use for status reports.' },
      { term: 'P.R.O.O.F.', definition: 'Purpose, Relevant evidence, Own contribution, Outcome/fit, Future goal.', analogy: 'Product demo.', applicationHint: 'Use in applications/SOPs.' },
      { term: 'R.E.S.P.E.C.T.', definition: 'Recognize, Explain impact, State request, Propose solution, Encourage dialogue, Confirm, Track.', analogy: 'Precise surgery.', applicationHint: 'Use for difficult messages.' },
      { term: 'H.U.M.A.N.', definition: 'Honest, Useful, Mine, Accurate, Necessary.', analogy: 'Editor pass after AI draft.', applicationHint: 'Use before sending AI-assisted writing.' },
      { term: 'Action Item', definition: 'A task with a clear owner and deadline.', analogy: 'A baton in relay.', applicationHint: 'Capture in every meeting.' },
      { term: 'Tone', definition: 'How your message feels to the reader.', analogy: 'Volume and mood of voice.', applicationHint: 'Be calm, clear, respectful.' },
      { term: 'Digital Footprint', definition: 'The professional impression left by your online messages.', analogy: 'Footprints in wet cement.', applicationHint: 'Write as if it can be forwarded.' },
      { term: 'Proof Ratio', definition: 'Evidence-backed claims divided by total claims.', analogy: 'Receipt vs promise.', applicationHint: 'Improve applications with proof.' },
      { term: 'Scanability', definition: 'How easily a reader can find key points quickly.', analogy: 'A good map.', applicationHint: 'Use bullets, headings, numbers.' },
      { term: 'Follow-up', definition: 'A polite reminder or next-step message after no response.', analogy: 'A gentle nudge.', applicationHint: 'Include context and ask.' },
      { term: 'P.A.C.K.', definition: 'Pick scenarios, Assemble drafts, Check quality, Keep templates.', analogy: 'Ready toolkit.', applicationHint: 'Build your communication portfolio.' }
    ],
    slides: [
      { title: 'Professional Writing & Digital Etiquette', subtitle: 'Phase 1 · Course 3 · Verdara (13–25)', content: ['Write clearly. Sound professional.', 'Get replies and results.', 'From school messages to office communication'] },
      { title: 'Clarity First', subtitle: 'C.L.E.A.R. Writing Frame', content: ['Context', 'Lead point', 'Evidence', 'Action', 'Respectful close'], frameworkVisual: 'Clarity vs Length = Response' },
      { title: 'Email Mastery', subtitle: 'S.U.B.J.E.C.T. Method', content: ['Specific subject line', 'Context + key facts', 'Clear ask/deadline', 'Polite close + proofread'] },
      { title: 'Chat & Digital Etiquette', subtitle: 'C.H.A.T. Rule', content: ['Context first', 'Highlight ask', 'Attach neatly', 'Respect time and channel'] },
      { title: 'Reports & Meeting Minutes', subtitle: 'M.O.M. + 4P Update', content: ['Decisions recorded', 'Owner + deadline', 'Progress/Plan/Problems/Priority', 'Easy to scan'] },
      { title: 'Applications & Proof', subtitle: 'P.R.O.O.F. Frame', content: ['Show evidence, not adjectives', 'Own your contribution', 'Connect goal to opportunity', 'Be honest and specific'] },
      { title: 'Difficult Messages + AI', subtitle: 'R.E.S.P.E.C.T. + H.U.M.A.N.', content: ['Fact + impact + request', 'Respectful and solution-focused', 'AI drafts fast, human voice wins', 'Verify facts, protect privacy'] },
      { title: 'Capstone: Communication Pack', subtitle: 'P.A.C.K. Method', content: ['Email + chat + report + profile blurb', 'Before/after improvement', 'Save templates', 'Portfolio-ready proof'], frameworkVisual: 'Pack Score 25+25+25+25' }
    ]
  },

  'interview-resume-personal-brand': {
    mindMap: {
      title: 'Interview, Resume & Personal Brand (13–25)',
      branches: [
        { name: '1. Career Clarity (S.K.I.L.L.)', leaves: ['Strengths & interests', 'Human + AI/digital + domain skills', 'Evidence inventory', '90-day goal', 'Gap to close'] },
        { name: '2. Resume (B.U.L.L.E.T.)', leaves: ['Action verb', 'Tool/method/context', 'Result/impact', 'Role relevance', 'Truth + brevity'] },
        { name: '3. Personal Brand (P.R.E.S.E.N.C.E.)', leaves: ['Clear profile', 'Proof/portfolio', 'Share learning', 'Consistent signals', 'Clean digital footprint'] },
        { name: '4. Opportunity Hunt (H.U.N.T.)', leaves: ['Right channels', 'Understand role', 'Tailor resume/message', 'Track follow-ups', 'Fit vs effort'] },
        { name: '5. Interview (S.T.A.R.+P.I.T.C.H.)', leaves: ['60-second intro', '3 STAR stories', 'Think aloud', 'Smart questions', 'Calm presence'] },
        { name: '6. Practical Rounds (R.O.U.N.D.)', leaves: ['Read brief', 'Organize assumptions', 'Use evidence', 'Narrate thinking', 'Deliver clean output'] },
        { name: '7. AI Career Prep (T.R.U.E.)', leaves: ['Tailor with AI', 'Rehearse mock interviews', 'Use real proof only', 'Edit/own + privacy', 'No fake claims'] },
        { name: '8. Capstone (C.A.R.E.E.R.)', leaves: ['Resume ready', 'Pitch + 3 STAR stories', 'Profile/portfolio', '30-day action plan', 'Feedback loop'] },
        { name: '7-Day Career Sprint', leaves: ['Day 1: skill inventory', 'Day 2: resume bullets', 'Day 3: LinkedIn/profile', 'Day 4: 10-role hunt list', 'Day 5: 60-sec pitch', 'Day 6: mock interview', 'Day 7: career pack'] }
      ]
    },
    quiz: [
      { lessonId: 1, question: 'A student applies to many random roles but gets no response. Best first step?', options: ['Apply to 200 more randomly', 'Build a S.K.I.L.L. map to identify strengths, evidence, and a 90-day goal', 'Copy someone else’s career path', 'Wait for luck'], correctAnswer: 'Build a S.K.I.L.L. map to identify strengths, evidence, and a 90-day goal', explanation: 'Career clarity helps you target the right roles with real evidence.' },
      { lessonId: 2, question: 'Which resume bullet is strongest?', options: ['Hardworking team player', 'Responsible for many things', 'Led 4-member team to deliver campus event report 2 days early, improving review time', 'I am passionate'], correctAnswer: 'Led 4-member team to deliver campus event report 2 days early, improving review time', explanation: 'B.U.L.L.E.T. bullets show action, context, and result.' },
      { lessonId: 3, question: 'What builds personal brand credibility?', options: ['Fake luxury lifestyle posts', 'Consistent proof of real work, clear profile, and professional behavior', 'Hiding all work', 'Copying viral content only'], correctAnswer: 'Consistent proof of real work, clear profile, and professional behavior', explanation: 'P.R.E.S.E.N.C.E. is about visible proof and trust, not fake image.' },
      { lessonId: 4, question: 'Best H.U.N.T. strategy?', options: ['Same resume to every job', 'Tailor resume/message to high-fit roles and track follow-ups', 'Only apply once a year', 'Never follow up'], correctAnswer: 'Tailor resume/message to high-fit roles and track follow-ups', explanation: 'Focused tailoring and tracking improves conversion.' },
      { lessonId: 5, question: 'In an interview, how should you answer a behavioral question?', options: ['Give a vague claim', 'Use a STAR story with situation, task, action, and result', 'Blame others', 'Memorize a fake story'], correctAnswer: 'Use a STAR story with situation, task, action, and result', explanation: 'STAR gives structured evidence and clarity.' },
      { lessonId: 6, question: 'In a group discussion, what is the best move?', options: ['Interrupt to dominate', 'Listen, add value with evidence, and help summarize', 'Stay silent the whole time', 'Attack other participants'], correctAnswer: 'Listen, add value with evidence, and help summarize', explanation: 'R.O.U.N.D. values collaboration, reasoning, and clear contribution.' },
      { lessonId: 7, question: 'How should AI be used for career prep?', options: ['Add fake skills to resume', 'Tailor, rehearse, and refine using real proof only', 'Paste sensitive personal data everywhere', 'Let AI invent projects'], correctAnswer: 'Tailor, rehearse, and refine using real proof only', explanation: 'T.R.U.E. keeps AI use ethical, authentic, and effective.' },
      { lessonId: 8, question: 'A complete career capstone pack includes:', options: ['Only a resume', 'Resume, 60-sec pitch, 3 STAR stories, profile/portfolio, and 30-day action plan', 'A random certificate only', 'Only AI-generated bio'], correctAnswer: 'Resume, 60-sec pitch, 3 STAR stories, profile/portfolio, and 30-day action plan', explanation: 'C.A.R.E.E.R. pack makes you ready and visible for opportunities.' }
    ],
    flashcards: [
      { term: 'S.K.I.L.L. Map', definition: 'Strengths, Knowledge/skills, Interests/values, Legacy evidence, Leap goal.', analogy: 'Career GPS.', applicationHint: 'Start before applying.' },
      { term: 'Impact Bullet', definition: 'Resume line showing action, method, and result.', analogy: 'Proof snapshot.', applicationHint: 'Replace vague adjectives.' },
      { term: 'B.U.L.L.E.T.', definition: 'Begin, Use context, List result, Link relevance, Edit truth, Trim clutter.', analogy: 'Resume quality filter.', applicationHint: 'Rewrite each bullet.' },
      { term: 'Personal Brand', definition: 'How people perceive your skills, values, and work.', analogy: 'Shop window.', applicationHint: 'Be consistent and real.' },
      { term: 'Portfolio', definition: 'Collection of real work samples/proof.', analogy: 'Demo reel.', applicationHint: 'Show projects and outcomes.' },
      { term: 'H.U.N.T.', definition: 'Hunt channels, Understand role, Narrow/tailor, Track/follow up.', analogy: 'Smart fishing.', applicationHint: 'Use for job search.' },
      { term: 'Tailoring', definition: 'Adapting resume/message to a specific role.', analogy: 'Custom key for a lock.', applicationHint: 'Match role keywords and proof.' },
      { term: 'STAR Method', definition: 'Situation, Task, Action, Result.', analogy: 'Story structure.', applicationHint: 'Use in behavioral interviews.' },
      { term: 'Elevator Pitch', definition: 'A clear 60-second intro about who you are and what you offer.', analogy: 'Trailer.', applicationHint: 'Practice aloud.' },
      { term: 'R.O.U.N.D.', definition: 'Read, Organize, Use evidence, Narrate, Deliver.', analogy: 'Game plan.', applicationHint: 'Use in GD/case rounds.' },
      { term: 'T.R.U.E.', definition: 'Tailor, Rehearse, Use real proof, Edit and own.', analogy: 'Mirror not mask.', applicationHint: 'Use AI ethically.' },
      { term: 'Mock Interview', definition: 'Practice interview with feedback.', analogy: 'Practice match.', applicationHint: 'Do before real interview.' },
      { term: 'ATS', definition: 'Applicant Tracking System that scans resumes.', analogy: 'Gate scanner.', applicationHint: 'Use clear headings/keywords.' },
      { term: 'Digital Footprint', definition: 'Online traces that shape your reputation.', analogy: 'Footprints in cement.', applicationHint: 'Keep it professional.' },
      { term: 'Application Pipeline', definition: 'Tracker for roles applied, status, follow-ups.', analogy: 'Sales funnel for jobs.', applicationHint: 'Review weekly.' },
      { term: 'C.A.R.E.E.R. Pack', definition: 'Resume, pitch, stories, profile, plan, evaluate, repeat.', analogy: 'Launch kit.', applicationHint: 'Keep ready for opportunities.' }
    ],
    slides: [
      { title: 'Interview, Resume & Personal Brand', subtitle: 'Phase 1 · Course 4 · Verdara (13–25)', content: ['Present your real value clearly', 'On paper, online, and in interviews', 'Proof + clarity + consistency'] },
      { title: 'Career Clarity', subtitle: 'S.K.I.L.L. Map', content: ['Know strengths and skills', 'Collect evidence', 'Set 90-day goal', 'Choose smart next direction'], frameworkVisual: 'Interest vs Evidence' },
      { title: 'Resume That Works', subtitle: 'B.U.L.L.E.T. Rule', content: ['Action + method + result', 'No vague adjectives', 'Tailor to role', 'Keep truthful and scannable'] },
      { title: 'Personal Brand', subtitle: 'P.R.E.S.E.N.C.E. Frame', content: ['Clear profile', 'Show real work', 'Share learning', 'Build trust and visibility'] },
      { title: 'Smart Applications', subtitle: 'H.U.N.T. System', content: ['Find right channels', 'Match role fit', 'Tailor message/resume', 'Track follow-ups'] },
      { title: 'Interview Confidence', subtitle: 'S.T.A.R. + P.I.T.C.H.', content: ['60-second intro', '3 proof stories', 'Think aloud calmly', 'Ask smart questions'] },
      { title: 'Practical Rounds & AI', subtitle: 'R.O.U.N.D. + T.R.U.E.', content: ['Handle GD/case/assignments', 'Collaborate and reason clearly', 'Use AI for prep, not fake claims', 'Protect privacy'] },
      { title: 'Capstone: Career Pack', subtitle: 'C.A.R.E.E.R. Method', content: ['Resume + pitch + stories', 'Profile/portfolio ready', '30-day action plan', 'Weekly review'], frameworkVisual: 'Career Pack Score 20x5' }
    ]
  },

  'financial-literacy-smart-money': {
    mindMap: {
      title: 'Financial Literacy & Smart Money (13–25)',
      branches: [
        { name: '1. Money Mindset (G.O.A.L.)', leaves: ['Needs vs wants vs status', 'SMART goals', 'Money leaks', 'Delayed gratification', 'Monthly goal math'] },
        { name: '2. Budgeting (M.O.N.E.Y.)', leaves: ['Track income/expenses', 'Essentials vs wants', 'Spending caps', 'Save first', 'Weekly review'] },
        { name: '3. Saving & Compounding (S.A.V.E.)', leaves: ['Emergency fund', 'Pay yourself first', 'Consistency', 'Compounding over time', 'Liquidity vs growth'] },
        { name: '4. Banking & UPI Safety (S.A.F.E.-P.A.Y.)', leaves: ['KYC/account basics', 'No OTP/PIN sharing', 'Verify links/QR/collect requests', 'Alerts & app lock', 'Report fraud fast'] },
        { name: '5. Debt & Credit (D.E.B.T.)', leaves: ['Good vs bad debt', 'Total cost + interest', 'EMI safety', 'Credit discipline', 'Avoid BNPL traps'] },
        { name: '6. Investing & Risk (R.I.S.K.)', leaves: ['Emergency fund first', 'Goal + horizon', 'Diversification', 'No guaranteed returns', 'Learn before investing'] },
        { name: '7. Earning in AI Era (E.A.R.N.)', leaves: ['Skill to service', 'Fair pricing', 'Track net income', 'Ethical work', 'AI for planning, not scams'] },
        { name: '8. Capstone (M.A.P.)', leaves: ['30-day budget', 'Savings target', 'Fraud checklist', 'Short + long goals', 'Weekly review'] },
        { name: '30-Day Money Habit Plan', leaves: ['Week 1: track every spend', 'Week 2: set caps + save first', 'Week 3: fraud-safety drill', 'Week 4: goal review + net worth'] }
      ]
    },
    quiz: [
      { lessonId: 1, question: 'You want a new phone but also need an emergency fund. What is the best G.O.A.L. move?', options: ['Buy phone immediately on impulse', 'Define goal, timeline, and save monthly before status spending', 'Ignore goals and spend randomly', 'Borrow from friends for wants'], correctAnswer: 'Define goal, timeline, and save monthly before status spending', explanation: 'G.O.A.L. aligns spending with priorities and clear targets.' },
      { lessonId: 2, question: 'Which habit best supports M.O.N.E.Y. budgeting?', options: ['Track expenses only once a year', 'Save first and do a weekly 10-minute review', 'Spend first, save if anything remains', 'Never check bank balance'], correctAnswer: 'Save first and do a weekly 10-minute review', explanation: 'M.O.N.E.Y. uses saving first and regular review for control.' },
      { lessonId: 3, question: 'Why is an emergency fund important before risky investing?', options: ['It makes scams profitable', 'It protects you from small shocks so you do not fall into debt', 'It is useless for beginners', 'It guarantees stock returns'], correctAnswer: 'It protects you from small shocks so you do not fall into debt', explanation: 'S.A.V.E. puts safety first: emergency fund creates stability.' },
      { lessonId: 4, question: 'You get a call asking for OTP to “reverse a wrong UPI payment.” What should you do?', options: ['Share OTP quickly', 'Refuse OTP, verify in app, block/report the number', 'Click unknown link', 'Approve collect request without checking'], correctAnswer: 'Refuse OTP, verify in app, block/report the number', explanation: 'S.A.F.E.-P.A.Y. says never share OTP and always verify through official channels.' },
      { lessonId: 5, question: 'Before taking an EMI, what is the smartest D.E.B.T. check?', options: ['Check only monthly EMI', 'Check total cost, EMI affordability with buffer, and repayment plan', 'Buy because friends bought it', 'Ignore interest and fees'], correctAnswer: 'Check total cost, EMI affordability with buffer, and repayment plan', explanation: 'D.E.B.T. requires full cost and safe repayment planning.' },
      { lessonId: 6, question: 'An online tip promises “guaranteed 20% monthly return.” What should you do?', options: ['Invest all money fast', 'Treat as red flag, verify, and follow R.I.S.K. basics', 'Borrow to invest', 'Share OTP to start'], correctAnswer: 'Treat as red flag, verify, and follow R.I.S.K. basics', explanation: 'Guaranteed high returns are a scam red flag; investing needs risk awareness.' },
      { lessonId: 7, question: 'A student starts freelance design work. What is the best E.A.R.N. practice?', options: ['No records, random prices', 'Define service, fair pricing, track net income, deliver honestly', 'Fake skills to get clients', 'Never communicate with clients'], correctAnswer: 'Define service, fair pricing, track net income, deliver honestly', explanation: 'E.A.R.N. builds sustainable income through value, records, and trust.' },
      { lessonId: 8, question: 'A strong M.A.P. capstone includes:', options: ['Only a wish list', '30-day budget, savings target, fraud checklist, goals, weekly review', 'Only investing in risky tips', 'No tracking'], correctAnswer: '30-day budget, savings target, fraud checklist, goals, weekly review', explanation: 'M.A.P. turns financial literacy into a real monthly system.' }
    ],
    flashcards: [
      { term: 'Budget', definition: 'A plan for income, spending, and saving.', analogy: 'Money map.', applicationHint: 'Review weekly.' },
      { term: 'Savings Rate', definition: 'Percent of income saved.', analogy: 'Financial fitness score.', applicationHint: 'Save before wants.' },
      { term: 'Emergency Fund', definition: 'Money kept for unexpected expenses.', analogy: 'Safety helmet.', applicationHint: 'Build before risky investing.' },
      { term: 'Compounding', definition: 'Earning returns on returns over time.', analogy: 'Snowball.', applicationHint: 'Start early, stay consistent.' },
      { term: 'UPI', definition: 'Digital payment system for instant transfers.', analogy: 'Digital cash tap.', applicationHint: 'Verify before paying.' },
      { term: 'OTP', definition: 'One-time password for verification.', analogy: 'House key.', applicationHint: 'Never share.' },
      { term: 'Phishing', definition: 'Fake messages/links used to steal money or data.', analogy: 'Baited hook.', applicationHint: 'Don’t click unknown links.' },
      { term: 'Credit Score', definition: 'A record-based indicator of credit discipline.', analogy: 'Financial trust score.', applicationHint: 'Pay dues on time.' },
      { term: 'EMI', definition: 'Fixed monthly loan repayment.', analogy: 'Monthly slice of a big cost.', applicationHint: 'Check total cost and buffer.' },
      { term: 'BNPL', definition: 'Buy Now Pay Later short-term credit.', analogy: 'Small loan in disguise.', applicationHint: 'Avoid impulse use.' },
      { term: 'Diversification', definition: 'Spreading money across options to reduce risk.', analogy: 'Don’t put all eggs in one basket.', applicationHint: 'Avoid one-bet investing.' },
      { term: 'Inflation', definition: 'Rise in prices over time reducing buying power.', analogy: 'Shrinking rupee.', applicationHint: 'Plan long-term goals.' },
      { term: 'Net Income', definition: 'Earnings minus costs.', analogy: 'Real take-home from a gig.', applicationHint: 'Track side income.' },
      { term: 'S.A.F.E.-P.A.Y.', definition: 'Stop, Authenticate, Forbid secrets, Examine, Yes only after verify.', analogy: 'Payment seatbelt.', applicationHint: 'Use for every digital payment.' },
      { term: 'D.E.B.T.', definition: 'Define need, Estimate total cost, Budget EMI, Time-bound plan.', analogy: 'Loan checklist.', applicationHint: 'Use before borrowing.' },
      { term: 'M.A.P.', definition: 'Make budget, Apply safety, Progress review.', analogy: 'Monthly finance GPS.', applicationHint: 'Run 30-day plan.' }
    ],
    slides: [
      { title: 'Financial Literacy & Smart Money', subtitle: 'Phase 1 · Course 5 · Verdara (13–25)', content: ['Control money early', 'Spend wisely, save consistently, grow responsibly', 'Practical habits for real life'] },
      { title: 'Mindset & Goals', subtitle: 'G.O.A.L. Money Map', content: ['Needs vs wants vs status', 'SMART goals', 'Find money leaks', 'Give every rupee a job'], frameworkVisual: 'Need/Want × Now/Later' },
      { title: 'Budgeting', subtitle: 'M.O.N.E.Y. Flow', content: ['Map income', 'Organize essentials', 'Set limits', 'Save first', 'Weekly review'] },
      { title: 'Saving & Compounding', subtitle: 'S.A.V.E. System', content: ['Emergency fund first', 'Pay yourself first', 'Consistency beats size', 'Compounding needs time'] },
      { title: 'UPI & Fraud Safety', subtitle: 'S.A.F.E.-P.A.Y. Rule', content: ['Never share OTP/PIN', 'Verify links/requests', 'Pause on urgency', 'Report and block scams'], frameworkVisual: 'Convenience vs Security' },
      { title: 'Debt & Credit', subtitle: 'D.E.B.T. Check', content: ['Need vs impulse', 'Total cost, not just EMI', 'Repayment buffer', 'Avoid debt traps'] },
      { title: 'Investing & Earning', subtitle: 'R.I.S.K. + E.A.R.N.', content: ['Learn before investing', 'No guaranteed returns', 'Start small side income', 'Track net income and trust'], frameworkVisual: 'Risk vs Return / Skill vs Need' },
      { title: 'Capstone: 30-Day Money Plan', subtitle: 'M.A.P. Method', content: ['Budget + savings target', 'Fraud checklist', 'Short + long goals', 'Weekly review'], frameworkVisual: 'Money Health Score' }
    ]
  },

  'confidence-presence-growth-mindset': {
    mindMap: {
      title: 'Confidence, Executive Presence & Growth Mindset (13–25)',
      branches: [
        { name: '1. Confidence Foundations (C.O.N.F.I.D.E.N.C.E.)', leaves: ['Confidence = evidence + action', 'Small brave reps', 'Prepare then expose', 'Comparison trap', 'Track proof of action'] },
        { name: '2. Growth Mindset (F.A.I.L. Forward)', leaves: ['Fixed vs growth', 'Failure = data', 'Analyze cause', 'Improve one thing', 'Try again fast'] },
        { name: '3. Anxiety Control (C.A.L.M.)', leaves: ['Catch negative self-talk', 'Assess evidence', 'Label emotion', 'Breathing + grounding', 'First line/action ready'] },
        { name: '4. Executive Presence (P.R.E.S.E.N.T.)', leaves: ['Posture + eye-line', 'Calm voice/pace', 'Strong first 10 seconds', 'Structured message', 'Camera presence'] },
        { name: '5. Speaking Up (P.O.I.N.T.)', leaves: ['Point-reason-example', 'Ask questions', 'Disagree respectfully', 'Honest “I don’t know yet”', '7-day speak-up challenge'] },
        { name: '6. Social Confidence (C.O.N.N.E.C.T.)', leaves: ['Start conversation', 'Listen deeply', 'Remember details', 'Boundaries/say no', 'Genuine networking'] },
        { name: '7. AI-Era Confidence (H.U.M.A.N.)', leaves: ['AI for practice', 'Real stories only', 'Own voice/context', 'Show real work', 'Credibility over fake polish'] },
        { name: '8. Capstone (A.C.T.)', leaves: ['Real challenge', 'Prepare + regulate', 'Perform', 'Feedback log', '30-day confidence plan'] },
        { name: '30-Day Confidence Sprint', leaves: ['Week 1: one small speak-up daily', 'Week 2: 60-sec intro practice', 'Week 3: real group/presentation rep', 'Week 4: capstone challenge + reflection'] },
        { name: 'Pre-Performance C.A.L.M. Routine', leaves: ['Feet grounded', 'Slow exhale breathing', 'Reframed thought', 'First sentence ready', 'Start within 10 seconds'] }
      ]
    },
    quiz: [
      { lessonId: 1, question: 'A student feels nervous and waits to “feel confident” before speaking in class. What is the best C.O.N.F.I.D.E.N.C.E. move?', options: ['Wait until fear disappears completely', 'Take one small prepared action, get feedback, and repeat to build evidence', 'Avoid speaking all semester', 'Copy someone else’s personality'], correctAnswer: 'Take one small prepared action, get feedback, and repeat to build evidence', explanation: 'Confidence is built through small reps, preparation, and feedback — not waiting for perfect readiness.' },
      { lessonId: 2, question: 'After failing a mock interview, which response shows F.A.I.L. Forward?', options: ['“I am useless, I should stop.”', 'Analyze what went wrong, improve one skill, and try again with a better plan', 'Blame luck only', 'Never apply again'], correctAnswer: 'Analyze what went wrong, improve one skill, and try again with a better plan', explanation: 'F.A.I.L. Forward treats failure as data: face result, analyze cause, improve, leap again.' },
      { lessonId: 3, question: 'Before a presentation your mind says “I will mess up.” Best C.A.L.M. response?', options: ['Believe the thought and leave', 'Catch the thought, assess evidence, label emotion, breathe/ground, start with first line', 'Speak without any preparation', 'Pretend anxiety does not exist and panic silently'], correctAnswer: 'Catch the thought, assess evidence, label emotion, breathe/ground, start with first line', explanation: 'C.A.L.M. regulates state so you can act despite nervousness.' },
      { lessonId: 4, question: 'Which behavior best shows P.R.E.S.E.N.T. executive presence in an interview?', options: ['Look down, speak very fast, no opening', 'Open posture, clear eye-line, calm pace, structured opening', 'Use slang and interrupt', 'Memorize robotic lines with no meaning'], correctAnswer: 'Open posture, clear eye-line, calm pace, structured opening', explanation: 'Presence makes competence visible through calm, clear, respectful signals.' },
      { lessonId: 5, question: 'You disagree in a team meeting. Best P.O.I.N.T. response?', options: ['Stay silent even though you see a risk', 'State your point, give one reason/example, suggest next step respectfully', 'Attack the person', 'Say “whatever” and leave'], correctAnswer: 'State your point, give one reason/example, suggest next step respectfully', explanation: 'P.O.I.N.T. helps you speak up with clarity and respect.' },
      { lessonId: 6, question: 'A friend keeps pressuring you to skip class. What is a confident C.O.N.N.E.C.T. boundary?', options: ['Agree to avoid discomfort', 'Say no clearly and respectfully: “I can’t skip today, I need to attend class.”', 'Insult them', 'Ghost them without communication'], correctAnswer: 'Say no clearly and respectfully: “I can’t skip today, I need to attend class.”', explanation: 'Social confidence includes warm boundaries — kindness with firmness.' },
      { lessonId: 7, question: 'How should AI be used for confidence building?', options: ['Generate a fake persona and pretend to be someone else', 'Use AI for practice and feedback, but keep your real stories and voice', 'Avoid all preparation', 'Let AI answer live for you'], correctAnswer: 'Use AI for practice and feedback, but keep your real stories and voice', explanation: 'H.U.M.A.N. uses AI as co-pilot while keeping authenticity and credibility.' },
      { lessonId: 8, question: 'What makes a strong A.C.T. confidence capstone?', options: ['Only reading about confidence', 'Completing a real challenge with preparation, delivery, feedback, and a next 30-day plan', 'Watching motivational videos only', 'Waiting for confidence to appear'], correctAnswer: 'Completing a real challenge with preparation, delivery, feedback, and a next 30-day plan', explanation: 'A.C.T. proves confidence through real action and reflection.' }
    ],
    flashcards: [
      { term: 'Self-Efficacy', definition: 'Belief that you can succeed through effort and strategy.', analogy: 'Inner “I can learn this” switch.', applicationHint: 'Build it with small wins.' },
      { term: 'C.O.N.F.I.D.E.N.C.E. Loop', definition: 'Choose challenge, prepare, act, get feedback, repeat.', analogy: 'Training reps.', applicationHint: 'Use for any fear area.' },
      { term: 'Growth Mindset', definition: 'Belief that skills can improve with effort and strategy.', analogy: '“Not yet” mindset.', applicationHint: 'Use after mistakes.' },
      { term: 'F.A.I.L. Forward', definition: 'Face result, Analyze cause, Improve one thing, Leap again.', analogy: 'Debugging yourself.', applicationHint: 'Use after rejection/failure.' },
      { term: 'C.A.L.M. Reset', definition: 'Catch thought, Assess evidence, Label emotion, Move with action.', analogy: 'Mental reset button.', applicationHint: 'Use before speaking/interview.' },
      { term: 'Cognitive Reframing', definition: 'Replacing unhelpful thoughts with realistic, useful ones.', analogy: 'Changing camera lens.', applicationHint: 'Turn panic into plan.' },
      { term: 'Executive Presence', definition: 'Calm, clear, credible communication through behavior and message.', analogy: 'Signal of trust.', applicationHint: 'Use in meetings/interviews.' },
      { term: 'P.R.E.S.E.N.T.', definition: 'Posture, Reach eyes, Expression, Speech, Entry, Neat message, Time respect.', analogy: 'Presence checklist.', applicationHint: 'Practice before presentations.' },
      { term: 'P.O.I.N.T.', definition: 'Point, One reason, Illustrate, Next step, Tone.', analogy: 'Mini speech structure.', applicationHint: 'Use to speak up clearly.' },
      { term: 'Boundary', definition: 'A respectful limit that protects your values, time, or energy.', analogy: 'Fence with a gate.', applicationHint: 'Say no without guilt.' },
      { term: 'Social Confidence', definition: 'Ability to connect naturally with listening and respect.', analogy: 'Social dance.', applicationHint: 'Start small conversations.' },
      { term: 'C.O.N.N.E.C.T.', definition: 'Cue, Open question, Notice/listen, Name detail, Exchange value, Close, Take boundary.', analogy: 'Conversation map.', applicationHint: 'Use in networking.' },
      { term: 'H.U.M.A.N. Confidence Rule', definition: 'Harness AI, Use real proof, Make personal, Act in real world, Nurture credibility.', analogy: 'Coach, not mask.', applicationHint: 'Use AI ethically for confidence.' },
      { term: 'Performance Anxiety', definition: 'Stress response before being evaluated or seen.', analogy: 'Loud alarm.', applicationHint: 'Regulate, don’t avoid.' },
      { term: 'Evidence of Action', definition: 'Proof created by attempts and progress.', analogy: 'Training log.', applicationHint: 'Track weekly reps.' },
      { term: 'A.C.T. Capstone', definition: 'Aim, Condition, Take action, Track feedback, Tune next rep.', analogy: 'Stage after rehearsal.', applicationHint: 'Complete one real challenge.' }
    ],
    slides: [
      { title: 'Confidence, Executive Presence & Growth Mindset', subtitle: 'Phase 1 · Course 6 · Verdara (13–25)', content: ['Build real confidence through action', 'Calm mind, clear voice, strong presence', 'School, college, interview, office ready'] },
      { title: 'Confidence Foundations', subtitle: 'C.O.N.F.I.D.E.N.C.E. Loop', content: ['Confidence is built, not born', 'Small brave reps create evidence', 'Prepare + expose + reflect', 'Stop waiting for perfect readiness'], frameworkVisual: 'Preparation vs Exposure' },
      { title: 'Growth Mindset', subtitle: 'F.A.I.L. Forward', content: ['Failure = data, not identity', 'Find cause: skill/strategy/effort', 'Improve one thing', 'Try again quickly'], frameworkVisual: 'Effort + Strategy = Growth' },
      { title: 'Anxiety & Self-Talk', subtitle: 'C.A.L.M. Reset', content: ['Catch negative thought', 'Assess evidence', 'Label emotion', 'Breathe, ground, start first line'], frameworkVisual: 'Arousal vs Performance' },
      { title: 'Executive Presence', subtitle: 'P.R.E.S.E.N.T. Frame', content: ['Posture, eye-line, voice', 'Strong first 10 seconds', 'Structured message', 'Visible competence'], frameworkVisual: 'Competence + Presence = Trust' },
      { title: 'Speak Up & Social Confidence', subtitle: 'P.O.I.N.T. + C.O.N.N.E.C.T.', content: ['Point-reason-example', 'Ask and disagree respectfully', 'Listen and build rapport', 'Set warm boundaries'] },
      { title: 'Confidence in AI Era', subtitle: 'H.U.M.A.N. Rule', content: ['Use AI for practice/feedback', 'Keep real stories and voice', 'Show real work publicly', 'Credibility over fake polish'] },
      { title: 'Capstone: Confidence in Action', subtitle: 'A.C.T. Method', content: ['Pick real challenge', 'Prepare + regulate + perform', 'Collect feedback', '30-day confidence sprint'], frameworkVisual: 'Capstone Score 20x5' }
    ]
  },

  'time-energy-self-management': {
    mindMap: {
      title: 'Time, Energy & Self-Management (13–25)',
      branches: [
        { name: '1. Time Audit (T.I.M.E.)', leaves: ['Track planned vs actual', 'Find time leaks', 'Measure value H/N/L', 'Protect peak hours', 'Attention is currency'] },
        { name: '2. Priorities (P.L.A.N.)', leaves: ['Top 3 weekly outcomes', 'Daily MIT', 'Time blocks + buffers', 'Urgent vs important', 'Protect important work'] },
        { name: '3. Anti-Procrastination (S.T.A.R.T.)', leaves: ['Tiny next action', 'Timebox 10-25 min', 'Arrange environment', 'Remove friction', 'Track momentum'] },
        { name: '4. Focus (D.E.E.P.)', leaves: ['One clear output', 'No notifications', '25-60 min block', 'Pause/review', 'Focus score'] },
        { name: '5. Energy (E.N.E.R.G.Y.)', leaves: ['Sleep + breaks', 'Work-rest rhythm', 'Stress recovery', 'Hard task at peak energy', 'Burnout prevention'] },
        { name: '6. Habits (H.A.B.I.T.)', leaves: ['Cue + routine + reward', 'Small start', 'Identity habit', 'Track without guilt', 'Weekly tweak'] },
        { name: '7. AI-Era Productivity (S.M.A.R.T.)', leaves: ['One calendar/task/notes', 'AI for breakdown/summaries', 'Human sets priorities', 'Tool ROI', 'Privacy/focus boundaries'] },
        { name: '8. Capstone (R.U.N.)', leaves: ['Weekly + daily plan', 'Focus blocks', '14-day execution sprint', 'Completion/focus/consistency', 'Review without shame'] },
        { name: '14-Day Execution Sprint', leaves: ['Day 1: time audit', 'Day 2: weekly top 3', 'Days 3-13: MIT + 2 focus blocks', 'Daily: 2-min review', 'Day 14: full system review'] },
        { name: 'Common Mistakes to Avoid', leaves: ['No time audit', '30-task list', 'Waiting for motivation', 'Phone during deep work', 'Sleep sacrifice', 'Too many tools'] },
        { name: 'Templates & Tools', leaves: ['Time audit sheet', 'Weekly/MIT planner', 'S.T.A.R.T. card', 'Focus block sheet', 'Habit card', 'AI planning prompt', 'Execution scorecard'] }
      ]
    },
    quiz: [
      { lessonId: 1, question: 'You feel busy all day but finish little. Best first T.I.M.E. step?', options: ['Work longer without tracking', 'Do a 2-3 day time audit to compare planned vs actual and find leaks', 'Delete all tasks', 'Multitask more'], correctAnswer: 'Do a 2-3 day time audit to compare planned vs actual and find leaks', explanation: 'T.I.M.E. starts with tracking reality so you can see leaks and recover focus.' },
      { lessonId: 1, question: 'After a time audit, you find 2 hours/day lost to scrolling. Best next move?', options: ['Feel guilty and do nothing', 'Protect one high-value block and remove one scroll trigger tomorrow', 'Try to fix every habit at once', 'Ignore the data'], correctAnswer: 'Protect one high-value block and remove one scroll trigger tomorrow', explanation: 'Audit is useful only when you convert insight into one small system change.' },
      { lessonId: 2, question: 'Which plan follows Verdara P.L.A.N.?', options: ['A list of 40 random tasks', 'Top 3 weekly outcomes, daily MIT, time blocks with buffers', 'Only urgent messages', 'No plan, just vibes'], correctAnswer: 'Top 3 weekly outcomes, daily MIT, time blocks with buffers', explanation: 'P.L.A.N. prioritizes outcomes and protects important work with realistic scheduling.' },
      { lessonId: 2, question: 'What should you do with your Most Important Task (MIT)?', options: ['Do it after all messages and social media', 'Place it in your peak-energy block before reactive work', 'Leave it for midnight', 'Split it into 20 tiny tasks but never start'], correctAnswer: 'Place it in your peak-energy block before reactive work', explanation: 'MIT gets your best energy and protected time, not leftover attention.' },
      { lessonId: 3, question: 'You keep delaying a big assignment. Best S.T.A.R.T. move?', options: ['Wait for motivation', 'Break it into a tiny next action and start a 10-25 minute timer', 'Do it all at midnight before deadline', 'Keep thinking about it'], correctAnswer: 'Break it into a tiny next action and start a 10-25 minute timer', explanation: 'S.T.A.R.T. lowers friction and builds momentum through small starts.' },
      { lessonId: 3, question: 'Why does “2-minute start” work against procrastination?', options: ['It makes the task disappear magically', 'It reduces emotional friction and creates momentum through action', 'It guarantees perfection', 'It avoids all effort'], correctAnswer: 'It reduces emotional friction and creates momentum through action', explanation: 'Starting small is easier than facing the whole task; action often creates motivation.' },
      { lessonId: 4, question: 'What is the best D.E.E.P. focus setup?', options: ['Phone beside you with notifications on', 'One task, distractions removed, 25-60 minute focus block, then review', '10 tabs and chat open', 'Study while watching reels'], correctAnswer: 'One task, distractions removed, 25-60 minute focus block, then review', explanation: 'D.E.E.P. protects attention by removing distractions and working in clear blocks.' },
      { lessonId: 4, question: 'You checked your phone 8 times in 45 minutes. What should you track?', options: ['Only total hours sitting', 'Distraction-free minutes and focus score', 'How many apps installed', 'Nothing'], correctAnswer: 'Distraction-free minutes and focus score', explanation: 'Focus score shows real attention quality, not just time spent at desk.' },
      { lessonId: 5, question: 'You are exhausted and making mistakes at night. Best E.N.E.R.G.Y. response?', options: ['Push all night daily', 'Use work-rest rhythm, recover, and schedule hard work in peak energy time', 'Skip sleep permanently', 'Drink more caffeine only'], correctAnswer: 'Use work-rest rhythm, recover, and schedule hard work in peak energy time', explanation: 'E.N.E.R.G.Y. treats energy as the base of sustainable performance.' },
      { lessonId: 5, question: 'Which is a smart energy-based scheduling decision?', options: ['Do hardest study in lowest-energy slot', 'Do hard task in peak-energy slot and routine tasks in low-energy slot', 'Never take breaks', 'Use sleep time for deep work daily'], correctAnswer: 'Do hard task in peak-energy slot and routine tasks in low-energy slot', explanation: 'Matching task difficulty to energy improves output and reduces burnout.' },
      { lessonId: 6, question: 'Which habit is most H.A.B.I.T.-friendly?', options: ['Study 6 hours from day 1', 'After dinner, study 25 minutes and tick tracker', 'Only study when motivated', 'Feel guilty after missing one day and quit'], correctAnswer: 'After dinner, study 25 minutes and tick tracker', explanation: 'H.A.B.I.T. uses cue, small action, reward/tracking, and no-guilt adjustment.' },
      { lessonId: 6, question: 'You missed one day of your habit. Best response?', options: ['Quit the whole plan', 'Use no-guilt review: identify cause, tweak cue/size, continue next day', 'Punish yourself', 'Double habit to 5 hours'], correctAnswer: 'Use no-guilt review: identify cause, tweak cue/size, continue next day', explanation: 'Consistency comes from adjustment, not guilt-driven quitting.' },
      { lessonId: 7, question: 'How should AI be used in productivity?', options: ['Let AI decide your life priorities', 'Use AI to break tasks/summarize/plan, but you set priorities and boundaries', 'Use 15 tools with no system', 'Paste sensitive data everywhere'], correctAnswer: 'Use AI to break tasks/summarize/plan, but you set priorities and boundaries', explanation: 'S.M.A.R.T. stack uses AI as assistant while humans keep judgment and focus.' },
      { lessonId: 7, question: 'You have 8 productivity apps and still feel disorganized. Best fix?', options: ['Add 4 more apps', 'Use a simple stack (one calendar, one task list, one notes) and remove low-value tools', 'Stop planning completely', 'Keep switching tools daily'], correctAnswer: 'Use a simple stack (one calendar, one task list, one notes) and remove low-value tools', explanation: 'Tool overload increases friction; simple systems improve execution.' },
      { lessonId: 8, question: 'A strong R.U.N. capstone looks like:', options: ['A perfect plan never used', '14-day real execution with planning, focus blocks, tracking, and review', 'Only motivation quotes', 'No measurement'], correctAnswer: '14-day real execution with planning, focus blocks, tracking, and review', explanation: 'R.U.N. proves self-management through real, measured execution.' },
      { lessonId: 8, question: 'After 14 days your completion rate is 60%. Best next step?', options: ['Quit because it was not perfect', 'Review causes, reduce overload, adjust system, run next 14-day sprint', 'Delete the tracker', 'Blame yourself only'], correctAnswer: 'Review causes, reduce overload, adjust system, run next 14-day sprint', explanation: 'Execution systems improve through review and iteration, not shame.' }
    ],
    flashcards: [
      { term: 'Time Audit', definition: 'Tracking planned vs actual time to find leaks.', analogy: 'Bank statement for time.', applicationHint: 'Do for 2-3 days.' },
      { term: 'Peak Energy Hour', definition: 'Time of day when your focus is naturally highest.', analogy: 'Your brain’s prime time.', applicationHint: 'Schedule MIT here.' },
      { term: 'MIT', definition: 'Most Important Task for the day.', analogy: 'Big rock first.', applicationHint: 'Do before messages.' },
      { term: 'Eisenhower Matrix', definition: 'Urgent/important prioritization grid.', analogy: 'Traffic signal for tasks.', applicationHint: 'Protect important-not-urgent work.' },
      { term: 'Procrastination', definition: 'Delaying important action due to friction/emotion.', analogy: 'Wall before start.', applicationHint: 'Use tiny next step.' },
      { term: 'S.T.A.R.T.', definition: 'Specify, Timebox, Arrange, Remove friction, Track.', analogy: 'Starter motor.', applicationHint: 'Use when stuck.' },
      { term: 'Deep Work', definition: 'Focused work without distraction on a cognitively demanding task.', analogy: 'Laser beam.', applicationHint: '25-60 min block.' },
      { term: 'Focus Score', definition: 'Distraction-free minutes divided by planned focus minutes.', analogy: 'Attention batting average.', applicationHint: 'Track daily.' },
      { term: 'Work-Rest Rhythm', definition: 'Alternating focused work and recovery breaks.', analogy: 'Sprint and breathe.', applicationHint: 'Try 50/10 or 90/20.' },
      { term: 'Burnout', definition: 'Chronic exhaustion from prolonged stress without recovery.', analogy: 'Overheated engine.', applicationHint: 'Notice signals early.' },
      { term: 'Habit Loop', definition: 'Cue, routine, reward pattern.', analogy: 'Autopilot route.', applicationHint: 'Attach to existing routine.' },
      { term: 'Consistency Rate', definition: 'Days done divided by planned days.', analogy: 'Streak health.', applicationHint: 'Track without guilt.' },
      { term: 'Tool Overload', definition: 'Too many apps/systems causing confusion and lost time.', analogy: 'Cluttered kitchen drawer.', applicationHint: 'Keep simple stack.' },
      { term: 'S.M.A.R.T. Stack', definition: 'Simple stack, Make AI assist, Assign priorities, Review, Tighten boundaries.', analogy: 'Clean desk system.', applicationHint: 'One calendar/task/notes.' },
      { term: 'R.U.N.', definition: 'Ready system, Use for 14 days, Note results.', analogy: 'Personal OS test.', applicationHint: 'Run capstone sprint.' },
      { term: 'Execution System Score', definition: 'Average of completion rate, focus score, and consistency rate.', analogy: 'Performance dashboard.', applicationHint: 'Review weekly.' }
    ],
    slides: [
      { title: 'Time, Energy & Self-Management', subtitle: 'Phase 1 · Course 7 · Verdara (13–25)', content: ['Manage focus, not just clock', 'Do the right work consistently', 'Build a sustainable execution system'], frameworkVisual: 'Simple system > motivation' },
      { title: 'Time Reality Check', subtitle: 'T.I.M.E. Audit', content: ['Track planned vs actual', 'Find time leaks', 'Measure value (H/N/L)', 'Protect peak energy hours'], frameworkVisual: 'Value vs Time Spent' },
      { title: 'Priorities & Planning', subtitle: 'P.L.A.N. System', content: ['Top 3 weekly outcomes', 'Daily MIT first', 'Time blocks + buffers', 'Urgent vs important'], frameworkVisual: 'Eisenhower Matrix' },
      { title: 'Beat Procrastination', subtitle: 'S.T.A.R.T. Method', content: ['Tiny next action', 'Timebox start', 'Arrange environment', 'Track momentum'], frameworkVisual: 'Task Size vs Friction' },
      { title: 'Deep Focus', subtitle: 'D.E.E.P. Method', content: ['One task, one output', 'Remove distractions', '25-60 min focus block', 'Review focus score'] },
      { title: 'Energy & Sustainability', subtitle: 'E.N.E.R.G.Y. Reset', content: ['Sleep, breaks, movement', 'Work-rest rhythm', 'Stress recovery', 'Hard work at peak energy'], frameworkVisual: 'Energy vs Task Difficulty' },
      { title: 'Habits & AI Productivity', subtitle: 'H.A.B.I.T. + S.M.A.R.T.', content: ['Cue-routine-reward', 'Small consistent habits', 'Simple tool stack', 'AI assists, you prioritize'] },
      { title: 'Capstone: Execution System', subtitle: 'R.U.N. Method', content: ['Weekly + daily plan', '14-day sprint', 'Track completion/focus/consistency', 'Review and improve'], frameworkVisual: 'Execution System Score = (C+F+K)/3' }
    ]
  },

  'ai-era-communication-collaboration': {
    mindMap: {
      title: 'AI-Era Communication, Collaboration & Public Speaking (13–25)',
      branches: [
        { name: '1. Foundations (7C+1)', leaves: ['Sender-message-receiver-feedback', 'One main point', 'Concrete facts', 'Right channel/tone', 'Clear next action'] },
        { name: '2. Active Listening (H.E.A.R.)', leaves: ['Hold attention', 'Echo/paraphrase', 'Ask clarifying question', 'Respond with empathy', 'Confirm next step'] },
        { name: '3. Public Speaking (S.P.E.A.K.)', leaves: ['Hook-point-example-close', 'Pace/pause/volume', 'Body language', 'Practice with timer', 'Strong close'] },
        { name: '4. Team Collaboration (T.E.A.M.)', leaves: ['Clear roles/owners', 'Deadlines/expectations', 'Async updates', 'Feedback early', 'Visible blockers'] },
        { name: '5. Professional Conversations (M.E.E.T.)', leaves: ['45-sec intro', 'Meeting update', 'Clarifying questions', 'Respectful tone', 'Next step + follow-up'] },
        { name: '6. Difficult Conversations (R.E.S.O.L.V.E.)', leaves: ['Fact not blame', 'State impact', 'Request solution', 'Listen to other view', 'Agreement + follow-up'] },
        { name: '7. AI-Era Communication (V.O.I.C.E.)', leaves: ['AI drafts/practices', 'Human owns context/voice', 'Risks: fake tone/privacy/errors', 'Prompt with role+goal+tone', 'Fact-check and personalize'] },
        { name: '8. Capstone (S.H.I.N.E.)', leaves: ['5-artifact portfolio', 'Peer/mentor feedback', 'Self-audit score', '30-day practice plan', 'Certificate-ready proof'] },
        { name: '30-Day Speak-Up Sprint', leaves: ['Week 1: clarity + 7C+1', 'Week 2: listening + team updates', 'Week 3: 60-sec talks', 'Week 4: pro + conflict scripts', 'Daily 10-min practice'] },
        { name: 'Common Mistakes to Avoid', leaves: ['Vague messages', 'Interrupting/not listening', 'No structure in speech', 'Silent resentment', 'Sending raw AI drafts'] },
        { name: 'Templates & Tools', leaves: ['7C+1 message', 'Listening script', '60-sec talk', 'Team update', 'M.E.E.T. scripts', 'R.E.S.O.L.V.E. script', 'V.O.I.C.E. prompt', '30-day scorecard'] }
      ]
    },
    quiz: [
      { lessonId: 1, question: 'Your team is confused by a vague WhatsApp message. Best 7C+1 fix?', options: ['Send a longer voice note with no structure', 'Rewrite with one main point, key facts, owner/deadline, and clear next action', 'Assume everyone understands', 'Use angry tone so they read it'], correctAnswer: 'Rewrite with one main point, key facts, owner/deadline, and clear next action', explanation: '7C+1 makes the message clear, complete, courteous, and actionable.' },
      { lessonId: 1, question: 'Which part of communication is most often the real problem?', options: ['Lack of talent', 'Clarity/noise/context mismatch causing misunderstanding', 'Using simple words', 'Asking for feedback'], correctAnswer: 'Clarity/noise/context mismatch causing misunderstanding', explanation: 'Communication fails when meaning is lost through noise, wrong channel, or missing context.' },
      { lessonId: 2, question: 'A teammate explains a problem and you want to use H.E.A.R. What should you do first?', options: ['Interrupt with solution', 'Hold attention, then echo key point and ask a clarifying question', 'Check phone while nodding', 'Defend yourself immediately'], correctAnswer: 'Hold attention, then echo key point and ask a clarifying question', explanation: 'H.E.A.R. starts with full attention and confirms understanding before responding.' },
      { lessonId: 2, question: 'Which response shows active listening?', options: ['“Anyway, my point is…”', '“So you mean the deadline moved to Friday and you need help with slides — right?”', '“Ok.” (no confirmation)', '“You always do this.”'], correctAnswer: '“So you mean the deadline moved to Friday and you need help with slides — right?”', explanation: 'Paraphrasing confirms meaning and reduces mistakes.' },
      { lessonId: 3, question: 'You have 60 seconds to speak in class. Best S.P.E.A.K. structure?', options: ['Speak random points until time ends', 'Hook, point, example/evidence, clear close', 'Read fast with no pauses', 'Apologize repeatedly'], correctAnswer: 'Hook, point, example/evidence, clear close', explanation: 'A simple structure makes short talks clear and confident.' },
      { lessonId: 3, question: 'What reduces speaking anxiety most effectively?', options: ['Memorizing every word with no practice', 'Structure + timed practice + breathing/pause control', 'Avoiding all speaking', 'Speaking very fast to finish'], correctAnswer: 'Structure + timed practice + breathing/pause control', explanation: 'Confidence grows through preparation and reps, not memorization alone.' },
      { lessonId: 4, question: 'A group project is messy. Best T.E.A.M. Sync move?', options: ['Let everyone do “something”', 'Define goal, owners, deadlines, and a check-in/update channel', 'Only complain in private', 'Do all work yourself silently'], correctAnswer: 'Define goal, owners, deadlines, and a check-in/update channel', explanation: 'T.E.A.M. makes ownership and updates visible.' },
      { lessonId: 4, question: 'You are blocked on a task before deadline. Best collaboration behavior?', options: ['Hide it and hope', 'Share a clear blocker update early and ask for what you need', 'Blame teammate publicly', 'Wait for someone to notice'], correctAnswer: 'Share a clear blocker update early and ask for what you need', explanation: 'Early blocker updates protect team outcomes and trust.' },
      { lessonId: 5, question: 'Which is a strong 45-second professional intro?', options: ['“I need a job, please help.”', '“Hi, I’m Asha, a BCA student building frontend projects. I’m good at React and looking for an internship where I can improve UI and teamwork.”', 'A 5-minute life story', '“Whatever role is fine.”'], correctAnswer: '“Hi, I’m Asha, a BCA student building frontend projects. I’m good at React and looking for an internship where I can improve UI and teamwork.”', explanation: 'A good intro is clear, specific, and relevant to audience/goal.' },
      { lessonId: 5, question: 'How should you end a meeting update using M.E.E.T.?', options: ['Stop after listing problems', 'End with next step, owner/deadline, or follow-up', 'Say “that’s all” with no clarity', 'Ask no questions'], correctAnswer: 'End with next step, owner/deadline, or follow-up', explanation: 'Professional conversations should close with clear action.' },
      { lessonId: 6, question: 'A teammate keeps missing deadlines. Best R.E.S.O.L.V.E. opening?', options: ['“You are lazy and irresponsible.”', '“When the report was submitted two days late, the team had to rush. Can we agree on a check-in plan?”', 'Stay silent and stay angry', 'Complain to everyone except them'], correctAnswer: '“When the report was submitted two days late, the team had to rush. Can we agree on a check-in plan?”', explanation: 'R.E.S.O.L.V.E. uses facts, impact, and respectful request instead of blame.' },
      { lessonId: 6, question: 'What completes a difficult conversation?', options: ['Winning the argument', 'A clear agreement (who/what/when) and follow-up', 'Avoiding emotion only', 'Sending no summary'], correctAnswer: 'A clear agreement (who/what/when) and follow-up', explanation: 'Resolution needs explicit agreement and follow-through.' },
      { lessonId: 7, question: 'Best use of AI in communication (V.O.I.C.E.)?', options: ['Send AI draft blindly', 'Use AI to draft/practice, then human checks facts, tone, privacy, and adds authentic voice', 'Paste sensitive data and ask for magic', 'Let AI decide your intent'], correctAnswer: 'Use AI to draft/practice, then human checks facts, tone, privacy, and adds authentic voice', explanation: 'AI assists speed; humans own context, truth, and trust.' },
      { lessonId: 7, question: 'Which is a real AI communication risk?', options: ['Clear next action', 'Robotic/fake tone, wrong facts, or privacy leak', 'Using a template', 'Practicing with timer'], correctAnswer: 'Robotic/fake tone, wrong facts, or privacy leak', explanation: 'AI outputs can sound generic, be wrong, or expose sensitive information if unchecked.' },
      { lessonId: 8, question: 'What makes a strong S.H.I.N.E. capstone?', options: ['Just saying “I am confident now”', 'A portfolio of 5 artifacts + feedback + self-audit + 30-day practice plan', 'Only one AI-generated email', 'No practice record'], correctAnswer: 'A portfolio of 5 artifacts + feedback + self-audit + 30-day practice plan', explanation: 'Communication skill needs visible evidence, feedback, and consistent reps.' },
      { lessonId: 8, question: 'After feedback says your speaking is fast and unclear, best next step?', options: ['Stop speaking', 'Practice 60-sec talks with timer, add pauses, and track weekly improvement', 'Ignore feedback', 'Only read theory'], correctAnswer: 'Practice 60-sec talks with timer, add pauses, and track weekly improvement', explanation: 'Growth comes from deliberate practice + feedback loop.' }
    ],
    flashcards: [
      { term: '7C+1', definition: 'Clear, Concise, Concrete, Correct, Coherent, Complete, Courteous + Context.', analogy: 'Quality checklist for messages.', applicationHint: 'Use before sending.' },
      { term: 'Communication Loop', definition: 'Sender, message, channel, receiver, feedback, noise.', analogy: 'Two-way radio.', applicationHint: 'Check feedback.' },
      { term: 'Active Listening', definition: 'Listening to understand meaning and emotion, not just reply.', analogy: 'Full attention antenna.', applicationHint: 'Paraphrase first.' },
      { term: 'H.E.A.R.', definition: 'Hold attention, Echo, Ask, Respond with empathy.', analogy: 'Listening compass.', applicationHint: 'Use in meetings.' },
      { term: 'S.P.E.A.K.', definition: 'Structure, Prepare, Express voice, Anchor body, Keep close.', analogy: 'Speaker roadmap.', applicationHint: 'Use for 60-sec talk.' },
      { term: 'Elevator Intro', definition: 'A short 30-60 second professional introduction.', analogy: 'Personal trailer.', applicationHint: 'Who, skill, goal.' },
      { term: 'T.E.A.M. Sync', definition: 'Target/roles, Expectations, Align updates, Manage feedback.', analogy: 'Team huddle system.', applicationHint: 'Use in group projects.' },
      { term: 'Blocker Update', definition: 'Early message about what is stuck and what help is needed.', analogy: 'Warning light.', applicationHint: 'Raise before deadline.' },
      { term: 'M.E.E.T.', definition: 'Make purpose clear, Express key point, Engage, End next step, Track.', analogy: 'Professional conversation map.', applicationHint: 'Use in meetings/interviews.' },
      { term: 'R.E.S.O.L.V.E.', definition: 'Recognize, Explain facts, State impact, Offer solution, Listen, Validate agreement, Ensure follow-up.', analogy: 'Conflict repair steps.', applicationHint: 'Use calmly and early.' },
      { term: 'Assertiveness', definition: 'Expressing needs clearly while respecting others.', analogy: 'Firm but polite voice.', applicationHint: 'Fact + impact + request.' },
      { term: 'V.O.I.C.E.', definition: 'Verify goal, Own message, Instruct AI, Check risks, Edit in human voice.', analogy: 'AI communication filter.', applicationHint: 'Never send raw AI draft.' },
      { term: 'Authentic Voice', definition: 'Your real tone, facts, and personality in communication.', analogy: 'Human signature.', applicationHint: 'Personalize AI drafts.' },
      { term: 'AI Risk (Communication)', definition: 'Robotic tone, wrong facts, missing context, privacy leak.', analogy: 'Autopilot errors.', applicationHint: 'Fact-check and protect data.' },
      { term: 'S.H.I.N.E.', definition: 'Showcase, Hone, Improve, Narrate, Execute 30-day plan.', analogy: 'Communication gym plan.', applicationHint: 'Build portfolio proof.' },
      { term: 'Feedback Loop', definition: 'Practice, get feedback, improve, repeat.', analogy: 'Mirror + coach.', applicationHint: 'Use weekly.' }
    ],
    slides: [
      { title: 'AI-Era Communication & Collaboration', subtitle: 'Phase 1 · Course 8 · Verdara (13–25)', content: ['Say it clearly', 'Listen deeply', 'Work well with people', 'Use AI without losing your human voice'], frameworkVisual: 'Clarity + Empathy + Practice' },
      { title: 'Communication Foundations', subtitle: 'Verdara 7C+1', content: ['One main point', 'Concrete facts', 'Complete details', 'Courteous + context', 'Clear next action'], frameworkVisual: 'Sender → Message → Channel → Receiver → Feedback' },
      { title: 'Active Listening & Empathy', subtitle: 'Verdara H.E.A.R.', content: ['Hold attention', 'Echo/paraphrase', 'Ask clarifying question', 'Respond with empathy', 'Confirm next step'], frameworkVisual: 'Understand first, respond second' },
      { title: 'Public Speaking & Presence', subtitle: 'Verdara S.P.E.A.K.', content: ['Hook-point-example-close', 'Pace, pause, volume', 'Body language', 'Practice with timer', 'Strong close'], frameworkVisual: 'Speaking Clarity Score (1-20)' },
      { title: 'Team Collaboration', subtitle: 'Verdara T.E.A.M. Sync', content: ['Clear roles/owners', 'Expectations + deadlines', 'Async updates', 'Early blocker sharing', 'Respectful feedback'], frameworkVisual: 'Ownership vs Communication' },
      { title: 'Professional & Difficult Conversations', subtitle: 'Verdara M.E.E.T. + R.E.S.O.L.V.E.', content: ['45-sec intro / 3-line update', 'Ask/clarify politely', 'Fact + impact + request', 'Listen to other view', 'Agreement + follow-up'], frameworkVisual: 'Assertiveness vs Respect' },
      { title: 'AI-Era Communication', subtitle: 'Verdara V.O.I.C.E.', content: ['AI drafts/practices/summarizes', 'Human owns context & truth', 'Risks: fake tone, errors, privacy', 'Prompt with role/goal/tone', 'Fact-check + personalize'], frameworkVisual: 'AI Speed + Human Trust' },
      { title: 'Capstone: Communication Portfolio', subtitle: 'Verdara S.H.I.N.E.', content: ['5 communication artifacts', 'Feedback loop', 'Self-audit score', '30-day speak-up sprint', 'Certificate-ready proof'], frameworkVisual: 'Communication Growth Score / 5' }
    ]
  }
};
