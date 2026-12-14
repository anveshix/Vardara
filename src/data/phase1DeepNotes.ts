import type { DeepNoteSection } from './subDomainRegistry';

/**
 * Phase 1 (AI-Era Core Skills, 13-25) — Deep Knowledge Registry
 * Research-based, realistic, workplace/school-ready content.
 * Proprietary Verdara frameworks only. No third-party trademarks.
 */

export const PHASE1_DEEP_NOTES: Record<string, DeepNoteSection[]> = {
  'ai literacy': [
    {
      title: 'AI Literacy Foundations: What AI Can and Cannot Do',
      definition: 'AI literacy is the practical ability to understand, use, evaluate, and question AI systems so you get useful output without surrendering judgment, privacy, or truth.',
      deepTheory: [
        'Modern generative AI works by predicting likely next outputs from patterns in data. It can draft, summarize, brainstorm, translate, and restructure information quickly, but it does not "know" truth the way a human expert does. This is why fluent answers can still be wrong, outdated, or biased.',
        'For a 13-25 learner, the real advantage is not "using AI for everything" but knowing task-fit: use AI for first drafts, idea expansion, practice questions, and explanations; use human judgment for facts, decisions, ethics, and final accountability.',
        'In school, college, and office settings, AI creates value when paired with verification. The professional standard is simple: AI may assist the work, but the human owns the outcome. That means you must check claims, protect sensitive data, and disclose use when rules require it.'
      ],
      framework: {
        name: 'Verdara A.I.M. Literacy Frame',
        steps: [
          '1. Ask the right job: define whether you need ideas, summary, draft, analysis, or feedback.',
          '2. Inspect the limits: identify where AI may hallucinate, miss context, or use biased patterns.',
          '3. Make it human-owned: verify facts, edit tone, add real context, and take responsibility for the final output.'
        ],
        matrix: 'Task Risk vs. AI Usefulness: Low-risk drafting = AI assist; High-risk factual/people decisions = Human-led with verification.'
      },
      caseStudy: {
        company: 'Campus placement applicant (realistic scenario, age 19)',
        challenge: 'Used AI to draft a resume and project description, but the draft added fake tools and exaggerated results that the student could not explain in interview.',
        intervention: 'Applied Verdara A.I.M.: kept AI for structure, removed false claims, added real project metrics (2-week project, 3-member team, 15 survey responses), and practiced explaining every line.',
        outcome: 'Interview confidence improved and the candidate cleared screening because answers matched the resume evidence.',
        lesson: 'AI can polish your story, but only real evidence makes it credible.'
      },
      terms: ['Generative AI', 'Hallucination', 'Human-in-the-loop', 'Bias', 'Prompt', 'Verification'],
      analogy: 'AI is like a fast calculator for language: powerful for speed, but you still need to know the formula and check the answer.',
      takeaway: 'Use AI for speed, but use your judgment for truth, safety, and ownership.',
      formulaOrMetric: 'AI Output Quality Score = (Accuracy × 0.4) + (Relevance × 0.3) + (Originality/Context × 0.2) + (Safety/Privacy × 0.1)',
      selfAudit: {
        prompt: 'Before using AI, do you know the goal, the risk, and how you will verify the result?',
        checklist: [
          'Did I define the exact task for AI (draft, summarize, idea, quiz)?',
          'Did I avoid sharing passwords, personal IDs, or private client data?',
          'Did I verify important facts, numbers, and names?',
          'Can I explain and defend the final output in my own words?'
        ]
      }
    },
    {
      title: 'Prompt Architecture: The C.R.A.F.T. Method',
      definition: 'Prompting is the skill of giving AI clear, structured instructions so the output is relevant, usable, and aligned with your real goal.',
      deepTheory: [
        'Most poor AI outputs come from vague prompts, not weak users. "Make notes" is unclear; "Make a 10-point study note for a 16-year-old on budgeting, with examples and a 5-question quiz" gives direction, audience, format, and quality criteria.',
        'Good prompting is iterative. Professionals rarely accept the first output. They review, ask for corrections, constrain tone/length, and compare alternatives. This turns AI from a toy into a workflow tool.',
        'For 13-25 learners, prompt skill directly improves school assignments, interview prep, emails, presentations, and project planning. The key is context: who you are, who the audience is, and what "good" looks like.'
      ],
      framework: {
        name: 'Verdara C.R.A.F.T. Prompt System',
        steps: [
          '1. Context: give background, audience, and goal (who/why).',
          '2. Role: tell AI what role to play (tutor, recruiter, editor, coach).',
          '3. Action: specify the task clearly (summarize, rewrite, compare, plan).',
          '4. Format & Tone: define output shape (table, bullets, steps) and voice.',
          '5. Tighten: add constraints, examples, and ask for verification/questions.'
        ],
        matrix: 'Prompt Clarity vs. Output Usefulness: Vague prompt = generic output; Clear C.R.A.F.T. prompt = usable output.'
      },
      caseStudy: {
        company: 'Small campus event team (realistic scenario)',
        challenge: 'A student team asked AI "write sponsorship message" and got a generic, long message that sponsors ignored.',
        intervention: 'They used C.R.A.F.T.: context (college tech fest, 500 students), role (sponsorship coordinator), action (write WhatsApp + email), format (120 words), tone (polite, clear value).',
        outcome: 'Response rate improved from 2/30 to 7/30 because messages were specific and relevant.',
        lesson: 'Specific prompts produce specific results; context is the real power.'
      },
      terms: ['Prompt', 'Context', 'Constraint', 'Iteration', 'Role Prompting', 'Output Format'],
      analogy: 'A prompt is like a project brief: the clearer the brief, the better the delivered work.',
      takeaway: 'Don\'t just ask AI. Brief it with C.R.A.F.T. and then refine.',
      formulaOrMetric: 'Prompt Effectiveness = Clarity of Goal + Context + Constraints + Iteration Rounds',
      selfAudit: {
        prompt: 'Is your prompt specific enough that a human assistant could do the task correctly?',
        checklist: [
          'Did I include audience and purpose?',
          'Did I specify format, length, and tone?',
          'Did I add constraints (do/don\'t, facts to include)?',
          'Did I review and refine the first output?'
        ]
      }
    },
    {
      title: 'Critical Verification & Hallucination Control',
      definition: 'Verification is the habit of checking AI outputs for accuracy, evidence, logic, and missing context before using them in real decisions.',
      deepTheory: [
        'AI can "hallucinate" — produce confident but false facts, invented citations, wrong numbers, or outdated claims. This happens because the model predicts plausible language, not guaranteed truth. The risk is highest when users ask for specific facts, statistics, legal/medical advice, or citations.',
        'A practical verification routine protects grades, reputation, and money. For students, it prevents wrong assignment facts. For interns and employees, it prevents embarrassing client emails, wrong reports, and bad decisions.',
        'The right mindset is "trust, but verify." Use AI to accelerate thinking, then confirm important claims with primary/credible sources, original documents, or subject experts. When evidence is missing, label uncertainty instead of pretending confidence.'
      ],
      framework: {
        name: 'Verdara V.E.R.I.F.Y. Check',
        steps: [
          '1. Validate the claim: what exactly is being stated as fact?',
          '2. Evidence hunt: ask for source, date, and proof; check original source.',
          '3. Re-check numbers/names: verify dates, stats, definitions, quotes.',
          '4. Independent confirm: cross-check with a second credible source.',
          '5. Flag uncertainty: mark what is not confirmed.',
          '6. You approve: only human-approved content gets shared.'
        ],
        matrix: 'Claim Confidence vs. Evidence: High confidence + low evidence = danger zone (must verify before use).'
      },
      caseStudy: {
        company: 'College marketing intern (realistic scenario)',
        challenge: 'AI generated a competitor analysis with impressive market-share numbers and fake report names for a class presentation.',
        intervention: 'Intern applied V.E.R.I.F.Y.: checked each number, removed unverified stats, replaced with clearly labeled assumptions and two verified public data points.',
        outcome: 'Presentation scored well for honesty and clarity; faculty appreciated transparent assumptions.',
        lesson: 'A smaller verified answer beats a big fake answer.'
      },
      terms: ['Hallucination', 'Source Verification', 'Citation', 'Fact-checking', 'Confidence Trap', 'Primary Source'],
      analogy: 'AI output is like a rough map drawn from memory — useful for direction, but check the real road signs before driving fast.',
      takeaway: 'Never publish important AI-generated facts without verification.',
      formulaOrMetric: 'Verification Rate = (Verified Claims / Total Critical Claims) × 100% (Target: 100% for critical claims)',
      selfAudit: {
        prompt: 'Which claims in this output could hurt me if they are wrong?',
        checklist: [
          'Did I identify all factual claims (numbers, names, dates, quotes)?',
          'Did I verify critical claims with credible sources?',
          'Did I remove or label unverified claims?',
          'Did I avoid using fake citations?'
        ]
      }
    },
    {
      title: 'AI for Study & Learning (13-25)',
      definition: 'AI-assisted learning uses AI as a tutor and practice partner to improve understanding, recall, and application without replacing real thinking.',
      deepTheory: [
        'The best use of AI in learning is active, not passive. Copying an answer creates illusion of learning; asking AI to quiz you, explain differently, or find gaps creates real learning. Students should use AI to think more, not think less.',
        'A strong study workflow is: understand → summarize → self-test → correct mistakes → apply. AI can support each step: simplify concepts, generate flashcards, create practice questions, and give feedback on explanations.',
        'For 13-25 learners, this builds both marks and mastery. In school it helps concept clarity; in college it helps projects and revision; in early career it helps fast upskilling. But exam rules and academic honesty policies must always be respected.'
      ],
      framework: {
        name: 'Verdara L.E.A.R.N. AI Study Loop',
        steps: [
          '1. Learn: ask for a simple explanation with examples.',
          '2. Extract: turn content into notes, mind map, and key terms.',
          '3. Apply: solve practice questions/case scenarios.',
          '4. Review: ask AI to quiz you and find weak areas.',
          '5. Next: reteach in your own words and improve gaps.'
        ],
        matrix: 'Effort vs. Learning Depth: Passive copy = low depth; active self-test + teach-back = high depth.'
      },
      caseStudy: {
        company: 'Class 12 student preparing for business studies (realistic scenario)',
        challenge: 'Student read chapters repeatedly but forgot concepts in tests.',
        intervention: 'Used L.E.A.R.N. loop: AI converted chapter into simple notes, 10 flashcards, 5 scenario questions, and a weekly revision plan; student taught answers back in own words.',
        outcome: 'Mock test score improved from 52% to 74% in 3 weeks due to active recall.',
        lesson: 'AI is most powerful when it makes you practice, not when it gives final answers.'
      },
      terms: ['Active Recall', 'Spaced Repetition', 'Teach-back', 'Mind Map', 'Practice Testing', 'Learning Gap'],
      analogy: 'Using AI only to get answers is like watching gym videos; using AI to practice is like actually lifting weights.',
      takeaway: 'Make AI your coach, not your shortcut.',
      formulaOrMetric: 'Learning Retention Boost = Practice Sessions + Self-Testing + Feedback Cycles (track weekly improvement %)',
      selfAudit: {
        prompt: 'Did AI help me understand, or did I just copy?',
        checklist: [
          'Can I explain this topic without looking at AI?',
          'Did I test myself with questions?',
          'Did I correct my weak areas?',
          'Did I follow my school/college honesty rules?'
        ]
      }
    },
    {
      title: 'AI for Career & Office Productivity',
      definition: 'AI productivity means using AI to speed up routine knowledge work while maintaining quality, confidentiality, and professional judgment.',
      deepTheory: [
        'In offices, AI is useful for first drafts: emails, meeting agendas, summaries, reports, checklists, and presentations. It reduces blank-page time and helps structure thinking. But workplace outputs must be accurate, context-aware, and safe.',
        'The biggest risk in office AI use is careless data sharing. Employees may paste customer data, financials, contracts, or internal plans into tools. A professional uses data minimization: redact sensitive details and share only what is necessary.',
        'For early-career professionals (19-25), AI can create a strong advantage: faster communication, better preparation, and clearer documentation. The winning habit is "draft with AI, decide with human judgment."'
      ],
      framework: {
        name: 'Verdara W.O.R.K. AI Workflow',
        steps: [
          '1. Write the brief: goal, audience, context, deadline.',
          '2. Output draft with AI: email/report/agenda/checklist.',
          '3. Refine with facts: verify names, numbers, commitments.',
          '4. Keep it safe: remove confidential data and get human approval.'
        ],
        matrix: 'Task Value vs. Confidentiality: High-value + low-confidentiality tasks are best first AI wins; high-confidentiality tasks need redaction/approval.'
      },
      caseStudy: {
        company: 'Fresher operations coordinator (realistic scenario)',
        challenge: 'Spent 90 minutes daily writing follow-up emails and meeting summaries, often missing action items.',
        intervention: 'Used W.O.R.K.: AI drafted summaries and emails from redacted notes; coordinator verified dates/owners and sent final version.',
        outcome: 'Daily communication time dropped by about 40% and missed action items reduced in weekly reviews.',
        lesson: 'AI gives real ROI when embedded in a repeatable, verified workflow.'
      },
      terms: ['Workflow', 'Data Minimization', 'Meeting Minutes', 'Action Items', 'Redaction', 'Human Approval'],
      analogy: 'AI in office work is like an assistant who prepares the first draft; you are still the manager who signs it.',
      takeaway: 'Use AI to save time, but never outsource accountability.',
      formulaOrMetric: 'Productivity Gain = (Time Saved per Task × Tasks per Week) - Verification/Correction Time',
      selfAudit: {
        prompt: 'Is this AI-assisted output accurate, safe, and ready for a real workplace?',
        checklist: [
          'Did I remove confidential or personal data?',
          'Did I verify names, numbers, and commitments?',
          'Is the tone professional for the audience?',
          'Did I add the clear next action/owner/deadline?'
        ]
      }
    },
    {
      title: 'Responsible AI: Ethics, Bias, Privacy & Safety',
      definition: 'Responsible AI use means using AI in ways that are fair, transparent, safe, and respectful of people, data, and rules.',
      deepTheory: [
        'AI systems can reflect biases present in data and design. This can affect recommendations, screening, language, and representations. Users must watch for unfair assumptions and exclusionary outputs, especially in people-impacting decisions.',
        'Privacy is a core life skill in the AI era. Personal data (IDs, phone numbers, addresses, health/finance details) and confidential business data should not be casually shared. Data minimization and consent-aware behavior reduce harm.',
        'Responsible use also includes originality and integrity. AI can assist learning and drafting, but users should avoid plagiarism, fake credentials, misinformation, and undisclosed misuse. Trust is a long-term career asset.'
      ],
      framework: {
        name: 'Verdara S.A.F.E. AI Guardrails',
        steps: [
          '1. Source & sensitivity check: what data am I sharing? Is it safe?',
          '2. Audit for bias/fairness: who could be harmed or misrepresented?',
          '3. Fact & authenticity check: verify claims; keep work honest.',
          '4. Explain and own: be transparent where needed and take responsibility.'
        ],
        matrix: 'Data Sensitivity vs. Decision Impact: High sensitivity or high impact = strict human control and verification.'
      },
      caseStudy: {
        company: 'HR intern screening applications (realistic scenario)',
        challenge: 'Intern pasted full resumes with personal contact details into an AI tool to rank candidates quickly.',
        intervention: 'Applied S.A.F.E.: removed personal identifiers, used role criteria, manually reviewed shortlisted profiles, and documented decision reasons.',
        outcome: 'Faster screening with better privacy and fairer shortlisting.',
        lesson: 'Ethical AI use protects people and protects your credibility.'
      },
      terms: ['PII (Personal Identifiable Information)', 'Data Minimization', 'Bias', 'Consent', 'Misinformation', 'Transparency'],
      analogy: 'AI guardrails are like traffic rules: they don\'t slow good drivers, they prevent accidents.',
      takeaway: 'Be fast with AI, but be safe, fair, and honest first.',
      formulaOrMetric: 'Risk Score = Data Sensitivity × Decision Impact × Error Probability',
      selfAudit: {
        prompt: 'Would this AI use be safe and fair if it affected me or my family?',
        checklist: [
          'Did I avoid sharing sensitive personal/confidential data?',
          'Did I check for bias or harmful assumptions?',
          'Did I verify facts and avoid misinformation?',
          'Is my final work authentic and responsibly owned?'
        ]
      }
    },
    {
      title: 'Building Personal AI Workflows & Prompt Library',
      definition: 'An AI workflow is a repeatable, verified process that uses AI at specific steps to produce consistent, high-quality outcomes.',
      deepTheory: [
        'One-off prompting gives occasional help; workflows create compounding productivity. A workflow defines trigger, input, prompt, output, verification, and storage. This turns random AI use into a personal operating system.',
        'A prompt library saves your best prompts by task: study notes, exam revision, email drafting, meeting summary, project planning, interview practice. Over time, this becomes a personal skill asset.',
        'The right measure is not "how much AI I used" but "how much quality output I produced with less time and fewer errors." Young professionals who build workflows early gain a major career edge.'
      ],
      framework: {
        name: 'Verdara L.O.O.P. Workflow Builder',
        steps: [
          '1. Lay out goal: define task, audience, and success criteria.',
          '2. Operate prompt: run a C.R.A.F.T. prompt and generate draft/options.',
          '3. Own verification: check facts, context, privacy, and tone.',
          '4. Preserve template: save prompt + checklist for reuse.'
        ],
        matrix: 'Frequency vs. Value: High-frequency + high-value tasks should become standard Verdara workflows first.'
      },
      caseStudy: {
        company: 'Freelance design student (realistic scenario)',
        challenge: 'Lost time writing proposals, client updates, and project plans from scratch for every client.',
        intervention: 'Built 5 reusable L.O.O.P. workflows: proposal draft, scope checklist, weekly update, feedback summary, and invoice reminder (with human review).',
        outcome: 'Admin time reduced by 35% and client communication became more consistent.',
        lesson: 'Systems create freedom: build once, reuse many times.'
      },
      terms: ['Workflow', 'Prompt Library', 'SOP (Standard Operating Procedure)', 'Template', 'Checklist', 'Automation'],
      analogy: 'A prompt library is like a toolbox: the right tool is ready when work appears.',
      takeaway: 'Don\'t just use AI. Build your personal AI system.',
      formulaOrMetric: 'Workflow ROI = (Hours Saved × Hour Value) - (Setup Time + Error Correction Time)',
      selfAudit: {
        prompt: 'Which repeated task should I turn into an AI workflow this week?',
        checklist: [
          'Did I define the task and success criteria?',
          'Do I have a reusable C.R.A.F.T. prompt?',
          'Is there a verification step before final use?',
          'Did I save the workflow for next time?'
        ]
      }
    },
    {
      title: 'Capstone: AI-Powered Real-World Project (Proof of Skill)',
      definition: 'A capstone project proves AI literacy by applying prompt design, verification, ethics, and workflow thinking to a real problem with measurable output.',
      deepTheory: [
        'Knowledge becomes skill only when applied. A capstone forces learners to move from "I know prompts" to "I can solve a real problem responsibly with AI." This is the difference between content consumption and capability.',
        'A strong capstone includes the full chain: problem, prompt, AI output, human verification, final product, and reflection. The reflection is critical because it shows judgment — what AI got right, what it got wrong, and what the learner changed.',
        'For 13-25 learners, capstones can become portfolio proof for college, internships, and jobs. A simple but real artifact (study system, career kit, event plan, business workflow) is more valuable than a certificate alone.'
      ],
      framework: {
        name: 'Verdara P.R.O.V.E. Capstone Method',
        steps: [
          '1. Problem: pick one real school/college/office problem.',
          '2. Run prompts: use C.R.A.F.T. to generate options/drafts.',
          '3. Own checks: apply V.E.R.I.F.Y. and S.A.F.E. guardrails.',
          '4. Value output: create final usable artifact.',
          '5. Evidence log: submit prompt log, corrections, result, reflection.'
        ],
        matrix: 'Real-World Impact vs. Skill Demonstration: best capstone has high learning value and real usefulness.'
      },
      caseStudy: {
        company: 'First-year college student (realistic scenario)',
        challenge: 'Struggled to manage classes, club work, and internship applications.',
        intervention: 'Built an AI-powered weekly planning system using P.R.O.V.E.: prompts for schedule, email drafts, and study plan; verified deadlines; protected personal data.',
        outcome: 'Created a reusable weekly planner and application tracker; reduced missed deadlines over 4 weeks.',
        lesson: 'The best AI project is one that improves your real life and can be shown as proof.'
      },
      terms: ['Capstone', 'Portfolio Artifact', 'Prompt Log', 'Verification Log', 'Reflection', 'Outcome Metric'],
      analogy: 'A capstone is like a driving test: it proves you can drive on the road, not just recite traffic rules.',
      takeaway: 'Prove your skill with a real artifact, not just theory.',
      formulaOrMetric: 'Capstone Score = Problem Clarity (20) + Prompt Quality (20) + Verification/Safety (20) + Final Output (20) + Reflection (20)',
      selfAudit: {
        prompt: 'Can someone else see my artifact and understand the value I created?',
        checklist: [
          'Did I solve a real problem?',
          'Did I keep a prompt and verification log?',
          'Did I protect privacy and verify facts?',
          'Did I produce a usable final artifact and reflection?'
        ]
      }
    }
  ],
  'ai era critical thinking': [
    {
      title: 'The Critical Thinking Mindset: Facts, Assumptions, and Clarity',
      definition: 'Critical thinking is the disciplined habit of questioning information, checking evidence, and making reasoned judgments before acting.',
      deepTheory: [
        'In the AI era, information is abundant but reliability is uneven. Critical thinking helps learners separate fact (verifiable), opinion (personal view), assumption (unstated belief), and inference (conclusion drawn from evidence). This prevents fast but poor decisions.',
        'For 13-25 year olds, this skill affects everyday choices: selecting courses, believing social media claims, solving project conflicts, or accepting AI-generated answers. The goal is not to doubt everything, but to evaluate intelligently.',
        'A critical thinker asks: What is the claim? What evidence supports it? What is missing? What would change my mind? This habit improves exam answers, interviews, workplace decisions, and money choices.'
      ],
      framework: {
        name: 'Verdara C.L.E.A.R. Thinking Check',
        steps: [
          '1. Claim: state what is being said in one sentence.',
          '2. Logic: examine reasoning and hidden assumptions.',
          '3. Evidence: check proof, data, and source quality.',
          '4. Alternatives: consider other explanations/options.',
          '5. Result: decide the most reasonable action and next check.'
        ],
        matrix: 'Evidence Strength vs. Decision Impact: High-impact decisions require strong evidence; low evidence means pause and verify.'
      },
      caseStudy: {
        company: 'College project team (realistic scenario)',
        challenge: 'A team accepted an AI summary claiming a market was "growing 40% yearly" and built their pitch around it.',
        intervention: 'Using C.L.E.A.R., they found no source for the number, replaced it with verified data, and adjusted the business model.',
        outcome: 'Their pitch became credible and they avoided embarrassment during Q&A.',
        lesson: 'A confident claim without evidence is a risk, not an insight.'
      },
      terms: ['Fact', 'Opinion', 'Assumption', 'Inference', 'Evidence', 'Logical Reasoning'],
      analogy: 'Critical thinking is like a water filter: it does not stop the flow, it removes impurities before you drink.',
      takeaway: 'Do not accept information because it sounds smart. Test it.',
      formulaOrMetric: 'Decision Confidence = Evidence Quality + Logic + Relevance - Bias Risk',
      selfAudit: {
        prompt: 'Do I ask for evidence before I accept or share an important claim?',
        checklist: [
          'Can I separate facts from opinions in this message?',
          'What assumption am I making?',
          'What evidence supports this claim?',
          'What would change my conclusion?'
        ]
      }
    },
    {
      title: 'Problem Definition & Root Cause Analysis',
      definition: 'Problem solving starts by defining the real problem clearly and finding the root cause instead of treating symptoms.',
      deepTheory: [
        'Many people solve symptoms, not causes. If a student is late repeatedly, lateness is the symptom; causes may be poor sleep, unrealistic planning, transport delays, or phone distraction. Root cause analysis prevents repeated failure.',
        'A strong problem statement includes who is affected, what is happening, where/when it happens, and the impact. This turns vague frustration ("my studies are bad") into a solvable problem ("I miss 2 planned study blocks daily due to phone distraction, reducing weekly revision by 6 hours").',
        'In office and business settings, root cause tools save time and money. Teams that skip diagnosis often waste effort on the wrong fix. AI can suggest possible causes, but real observation and data confirm the true cause.'
      ],
      framework: {
        name: 'Verdara 5D Root-Cause Flow',
        steps: [
          '1. Define: write the problem in one clear sentence with impact.',
          '2. Discover: collect facts (when, where, who, how often).',
          '3. Dig: use 5 Whys to reach the root cause.',
          '4. Diagram: group causes (people, process, tools, environment).',
          '5. Decide fix: choose a cause you can control and measure.'
        ],
        matrix: 'Cause Control vs. Impact: Fix high-impact, controllable causes first.'
      },
      caseStudy: {
        company: 'Retail sales trainee (realistic scenario)',
        challenge: 'Daily sales reports were late, causing manager escalation.',
        intervention: '5D analysis showed delays happened because data came from three WhatsApp groups. Trainee created one closing checklist and a single reporting format.',
        outcome: 'Report delays dropped from 5 days/week to 1 day/week in two weeks.',
        lesson: 'A small process fix can solve a "performance" problem.'
      },
      terms: ['Root Cause', '5 Whys', 'Symptom', 'Fishbone', 'Problem Statement', 'Constraint'],
      analogy: 'Fixing symptoms is mopping the floor while the tap is open; root cause analysis closes the tap.',
      takeaway: 'Define the real problem before you rush to solutions.',
      formulaOrMetric: 'Problem Clarity Score = Specific Who + Specific What + Measurable Impact + Time Frame (0-4)',
      selfAudit: {
        prompt: 'Am I solving the visible symptom or the real cause?',
        checklist: [
          'Have I written the problem in one sentence?',
          'Did I ask "why" at least 3-5 times?',
          'Do I have evidence for the cause?',
          'Is my solution practical with my time/resources?'
        ]
      }
    },
    {
      title: 'Evidence, Logic & Argument Quality',
      definition: 'Strong arguments use clear claims, relevant evidence, and sound reasoning instead of emotion, popularity, or loud confidence.',
      deepTheory: [
        'A claim is only as strong as its evidence and logic. In social media, ads, and AI outputs, statements often sound convincing but miss proof, context, or sample quality. Critical thinkers check where data came from and whether it actually supports the claim.',
        'Claim-Evidence-Reasoning (CER) is a practical structure for school answers, debates, presentations, and workplace proposals. It forces clarity: what you believe, what proves it, and why the proof matters.',
        'Logical traps are common: correlation is not causation, one example is not a trend, and authority is not proof. Learning to spot these traps protects you from manipulation and poor decisions.'
      ],
      framework: {
        name: 'Verdara C.E.R. + Proof Test',
        steps: [
          '1. Claim: make a clear, specific statement.',
          '2. Evidence: provide relevant data/examples/source.',
          '3. Reasoning: explain how evidence supports claim.',
          '4. Proof test: check source quality, sample, and counter-example.'
        ],
        matrix: 'Evidence Quality vs. Claim Strength: Strong claim needs strong evidence; weak evidence means keep claim tentative.'
      },
      caseStudy: {
        company: 'Student debate team (realistic scenario)',
        challenge: 'Team used viral social posts as "proof" and lost credibility during rebuttal.',
        intervention: 'Rebuilt arguments with C.E.R.: one claim, two verified data points, clear reasoning, and one limitation.',
        outcome: 'Judges rated their argument as more credible and balanced; team won next round.',
        lesson: 'Credibility comes from proof quality, not volume of claims.'
      },
      terms: ['Claim', 'Evidence', 'Reasoning', 'Correlation vs Causation', 'Source Quality', 'Counterargument'],
      analogy: 'An argument without evidence is like a bridge without pillars — it may look fine until weight is applied.',
      takeaway: 'State your claim, prove it, and show your reasoning.',
      formulaOrMetric: 'Argument Strength = Claim Clarity + Evidence Relevance + Reasoning Logic - Fallacy Risk',
      selfAudit: {
        prompt: 'Would my argument still stand if someone asked for proof?',
        checklist: [
          'Is my claim specific?',
          'Do I have relevant and credible evidence?',
          'Does my reasoning actually connect evidence to claim?',
          'Have I considered a counterargument?'
        ]
      }
    },
    {
      title: 'Cognitive Biases & Thinking Traps',
      definition: 'Cognitive biases are mental shortcuts that can distort judgment, especially under stress, pressure, or information overload.',
      deepTheory: [
        'Biases are normal; everyone has them. The problem is not having biases but making important decisions without noticing them. Confirmation bias makes us prefer information that agrees with us. Sunk cost makes us continue bad choices because we already invested time or money.',
        'In group settings, herd thinking and groupthink can silence good ideas. In fast digital environments, availability bias makes recent or viral information feel more true than it is.',
        'The practical skill is bias management: pause, name the bias, seek counter-evidence, and then decide. This improves study choices, team decisions, hiring, and personal finance decisions.'
      ],
      framework: {
        name: 'Verdara B.I.A.S. Breaker',
        steps: [
          '1. Breathe & pause: slow down before reacting.',
          '2. Identify bias: name the likely trap (confirmation, sunk cost, herd, etc.).',
          '3. Ask counter-question: what evidence disagrees with me?',
          '4. Seek outside view: get data or a second perspective, then decide.'
        ],
        matrix: 'Emotion Intensity vs. Decision Stakes: High emotion + high stakes = mandatory pause and bias check.'
      },
      caseStudy: {
        company: 'Student startup team (realistic scenario)',
        challenge: 'Team kept building an app feature nobody used because they had already spent 3 months on it.',
        intervention: 'Used B.I.A.S. Breaker: identified sunk cost bias, reviewed usage data, interviewed 10 users, and pivoted to a simpler feature.',
        outcome: 'User activity improved by 28% in the next month after focusing on actual need.',
        lesson: 'Past effort should not trap future decisions.'
      },
      terms: ['Confirmation Bias', 'Sunk Cost', 'Groupthink', 'Availability Bias', 'Anchoring', 'Counter-Evidence'],
      analogy: 'Bias is like a smudged lens — you can still see, but shapes are distorted unless you clean it.',
      takeaway: 'Notice the bias before the bias drives the decision.',
      formulaOrMetric: 'Bias Risk Check = Emotional Pressure + Social Pressure + Time Pressure + Low Evidence',
      selfAudit: {
        prompt: 'Which bias most often affects my decisions?',
        checklist: [
          'Am I looking only for evidence I like?',
          'Am I continuing because I already invested?',
          'Am I following the crowd without checking?',
          'Did I seek one strong counter-view?'
        ]
      }
    },
    {
      title: 'Decision Making with Options & Trade-offs',
      definition: 'Good decisions come from comparing realistic options against clear criteria, trade-offs, and consequences.',
      deepTheory: [
        'Young adults often make decisions under urgency, peer pressure, or emotion. A decision system reduces regret by making criteria visible. Instead of asking "Which feels good now?", ask "Which option best meets my goals and constraints?"',
        'Every choice has opportunity cost: choosing one option means giving up another. A 2x2 matrix and weighted criteria make trade-offs clear for internships, courses, projects, purchases, and time use.',
        'AI can help generate options and compare pros/cons, but values and context are human. A good decision log also builds maturity: record what you chose, why, and what happened.'
      ],
      framework: {
        name: 'Verdara O.P.T.I.O.N. Decision Grid',
        steps: [
          '1. Objective: define success criteria.',
          '2. Pick options: list at least 3 realistic choices.',
          '3. Test with weights: score each option against criteria.',
          '4. Inspect risks/trade-offs: what do you gain/lose?',
          '5. Own the choice: decide, act, review outcome.',
          '6. Note learning: record decision log.'
        ],
        matrix: 'Impact vs. Effort (or Risk vs. Reward): choose high-impact, manageable-risk options first.'
      },
      caseStudy: {
        company: 'Final-year student choosing between two offers (realistic scenario)',
        challenge: 'Chose based on peer hype, ignoring 3-hour daily travel and low learning scope.',
        intervention: 'Used O.P.T.I.O.N. grid with weights: learning 30%, commute 20%, mentor 20%, pay 15%, growth 15%.',
        outcome: 'Selected lower-pay but high-learning role; built portfolio and got a better offer in 6 months.',
        lesson: 'A visible benefit is not always the best long-term decision.'
      },
      terms: ['Opportunity Cost', 'Trade-off', 'Weighted Criteria', 'Decision Matrix', 'Risk', 'Decision Log'],
      analogy: 'A decision without criteria is like shopping without a list — you buy what looks good, not what you need.',
      takeaway: 'Use criteria and evidence to decide; review outcomes to get wiser.',
      formulaOrMetric: 'Weighted Decision Score = Σ (Option Score × Criterion Weight)',
      selfAudit: {
        prompt: 'Am I choosing this because it is right, or because it is popular/urgent?',
        checklist: [
          'Did I define success criteria before choosing?',
          'Did I compare at least 3 options?',
          'Did I consider opportunity cost and risk?',
          'Did I write down why I chose this option?'
        ]
      }
    },
    {
      title: 'Creative Problem Solving & Solution Design',
      definition: 'Creative problem solving is the ability to generate multiple practical options and design a workable solution under real constraints.',
      deepTheory: [
        'Critical thinking is not only about finding flaws; it is also about building better solutions. The best approach is "diverge then converge": generate many ideas first, then evaluate and select the best one.',
        'Constraints make creativity useful. Real life has limits: time, money, skills, tools, and deadlines. A good solution works within constraints and can be tested quickly with a small prototype or pilot.',
        'For students and early professionals, this skill applies to campus events, product ideas, process improvements, and workplace bottlenecks. AI can help brainstorm options, but feasibility and context must be judged by humans.'
      ],
      framework: {
        name: 'Verdara I.D.E.A. Design Sprint',
        steps: [
          '1. Identify need: define user/problem and constraints.',
          '2. Diverge: generate many options (no judgment first).',
          '3. Evaluate: score options by impact, effort, risk, time.',
          '4. Act small: prototype/pilot, measure feedback, improve.'
        ],
        matrix: 'Impact vs. Effort: quick wins first, big bets after validation.'
      },
      caseStudy: {
        company: 'Campus club with low event attendance (realistic scenario)',
        challenge: 'Only 35 students attended events despite good speakers.',
        intervention: 'Team used I.D.E.A.: surveyed students, generated 12 ideas, tested 2 low-cost changes (WhatsApp reminders + 20-minute shorter format).',
        outcome: 'Attendance rose to 78 in next event (123% increase) with no extra budget.',
        lesson: 'Small tested ideas often beat big untested plans.'
      },
      terms: ['Divergent Thinking', 'Convergent Thinking', 'Prototype', 'Pilot', 'Constraint', 'Iteration'],
      analogy: 'Creative problem solving is like cooking with limited ingredients: constraints force smart combinations.',
      takeaway: 'Generate many options, test small, improve fast.',
      formulaOrMetric: 'Solution Score = (Impact × Feasibility) / Effort',
      selfAudit: {
        prompt: 'Did I explore enough options before choosing one solution?',
        checklist: [
          'Did I generate multiple options first?',
          'Did I consider constraints (time/money/tools)?',
          'Did I test with a small pilot/prototype?',
          'Did I measure feedback and improve?'
        ]
      }
    },
    {
      title: 'Critical Thinking with AI & Information Overload',
      definition: 'In the AI era, critical thinking means using AI to expand thinking while maintaining human judgment over truth, context, and decisions.',
      deepTheory: [
        'AI can produce fast answers, summaries, and options, but speed can create over-trust. Information overload also makes people accept the first confident response. Critical thinkers use AI as a second brain, not an authority.',
        'A strong practice is to ask AI for counterarguments, risks, assumptions, and alternative viewpoints. Then compare outputs, verify key facts, and make your own conclusion. This is especially useful for research, career decisions, and business planning.',
        'The human edge is context and values. AI may not know your budget, family situation, local constraints, or ethical priorities. Final decisions must include evidence, context, values, and accountability.'
      ],
      framework: {
        name: 'Verdara Human+AI Judgment Loop',
        steps: [
          '1. Ask: get options/summary from AI with clear prompt.',
          '2. Argue: request counterarguments, risks, and missing info.',
          '3. Audit: verify facts and filter noise.',
          '4. Act: decide using evidence + context + values + accountability.'
        ],
        matrix: 'AI Speed vs. Human Judgment: High-speed AI output needs high human judgment when stakes are high.'
      },
      caseStudy: {
        company: 'Fresher choosing a certification path (realistic scenario)',
        challenge: 'AI suggested expensive courses with generic claims; student almost bought impulsively.',
        intervention: 'Used Human+AI loop: asked for alternatives under budget, verified job-role relevance, compared 3 options, spoke to 2 seniors.',
        outcome: 'Chose a low-cost skill path and completed a portfolio project in 6 weeks.',
        lesson: 'Use AI to widen options, not to outsource judgment.'
      },
      terms: ['Information Overload', 'Counterargument', 'Assumption Check', 'Human-in-the-loop', 'Context', 'Decision Accountability'],
      analogy: 'AI is a powerful telescope; you still choose where to look and what the view means.',
      takeaway: 'Let AI generate possibilities. You verify and decide.',
      formulaOrMetric: 'AI-Assisted Decision Quality = Verified Evidence + Context Fit + Values Alignment + Accountability',
      selfAudit: {
        prompt: 'Did I use AI to think better, or to avoid thinking?',
        checklist: [
          'Did I ask AI for counterarguments/risks?',
          'Did I verify key claims?',
          'Did I apply my real context and values?',
          'Can I explain why I chose this option?'
        ]
      }
    },
    {
      title: 'Capstone: Solve a Real Problem (Proof of Skill)',
      definition: 'The capstone proves critical thinking by applying problem definition, evidence, bias control, decision-making, and solution design to a real issue.',
      deepTheory: [
        'Critical thinking becomes real when used on a live problem. The capstone requires evidence, not just opinions. Learners must define the problem, diagnose root cause, compare options, and take a measured action.',
        'A good capstone shows thinking process: what assumptions were tested, what evidence changed the decision, and what trade-offs were accepted. This is valuable for business school, interviews, and workplace performance.',
        'The outcome does not need to be huge. A small, measurable improvement with clear reasoning is strong proof of skill.'
      ],
      framework: {
        name: 'Verdara 5D Problem-to-Result Method',
        steps: [
          '1. Define problem with impact metric.',
          '2. Diagnose root cause (5 Whys/fishbone).',
          '3. Design 3 options and score trade-offs.',
          '4. Decide and do one pilot action.',
          '5. Debrief results: before/after, lessons, next step.'
        ],
        matrix: 'Learning Value vs. Real Impact: best capstone solves a real problem and shows clear thinking evidence.'
      },
      caseStudy: {
        company: 'College student managing study backlog (realistic scenario)',
        challenge: 'Missed weekly study targets and felt overwhelmed before exams.',
        intervention: 'Applied 5D: defined backlog, found root cause (unplanned phone use + no priority list), tested 45-minute focus blocks and daily top-3 plan.',
        outcome: 'Completed 85% of planned weekly tasks for 2 weeks and reduced last-minute stress.',
        lesson: 'Clear thinking plus small measured action creates real progress.'
      },
      terms: ['Capstone', 'Root Cause', 'Pilot', 'Trade-off', 'Before/After Metric', 'Reflection'],
      analogy: 'A capstone is like a workshop test: you prove skill by fixing a real machine, not by naming tools.',
      takeaway: 'Solve one real problem with evidence and measure the result.',
      formulaOrMetric: 'Capstone Score = Problem Clarity (20) + Evidence/Diagnosis (20) + Options/Decision (20) + Action Result (20) + Reflection (20)',
      selfAudit: {
        prompt: 'Can I show my thinking process and the result clearly?',
        checklist: [
          'Did I define the problem with impact?',
          'Did I find root cause with evidence?',
          'Did I compare options and trade-offs?',
          'Did I measure before/after and reflect?'
        ]
      }
    }
  ],
  'financial literacy': [
    {
      title: 'Money Mindset & Financial Goals',
      definition: 'Money mindset is the set of beliefs and habits that shape how you earn, spend, save, and protect money; goals turn that mindset into direction.',
      deepTheory: [
        'For 13-25 year olds, money stress often comes from unclear habits, impulse spending, and social comparison — not only low income. A healthy money mindset focuses on control, patience, and choices aligned with real goals.',
        'Needs, wants, and status spending are different. Needs keep life stable, wants add comfort, and status spending is often driven by pressure. Recognizing this difference prevents regret.',
        'SMART money goals make progress visible: emergency fund, phone/laptop, course fee, travel, or first investment. A clear goal changes spending decisions in daily life.'
      ],
      framework: {
        name: 'Verdara G.O.A.L. Money Map',
        steps: [
          '1. Ground reality: know income, needs, and current leaks.',
          '2. Own priorities: define what matters most now.',
          '3. Assign targets: set SMART short/mid goals.',
          '4. Lock habits: automate/save first and review weekly.'
        ],
        matrix: 'Need vs. Want / Now vs. Later: protect needs and future goals before impulse wants.'
      },
      caseStudy: {
        company: 'College student with monthly allowance (realistic scenario)',
        challenge: 'Spent money on food delivery and impulse shopping, then struggled at month end.',
        intervention: 'Used G.O.A.L. map: listed needs/wants, set ₹2,000 monthly savings goal for emergency fund, cut 2 impulse spends/week.',
        outcome: 'Saved ₹6,000 in 3 months and reduced month-end stress.',
        lesson: 'A goal gives every rupee a job.'
      },
      terms: ['Needs vs Wants', 'Delayed Gratification', 'SMART Goal', 'Money Mindset', 'Status Spending', 'Emergency Fund'],
      analogy: 'Money without goals is like water without a container — it spreads everywhere.',
      takeaway: 'Control your money mindset before it controls you.',
      formulaOrMetric: 'Goal Savings Needed per Month = Target Amount / Months Left',
      selfAudit: {
        prompt: 'Do my spending habits match my goals?',
        checklist: [
          'Can I separate needs, wants, and status spending?',
          'Do I have at least one clear money goal?',
          'Do I know my biggest money leak?',
          'Do I review spending weekly?'
        ]
      }
    },
    {
      title: 'Budgeting & Spending Control',
      definition: 'A budget is a simple plan for income and expenses that helps you spend intentionally, avoid waste, and save consistently.',
      deepTheory: [
        'Budgeting is not restriction; it is permission with boundaries. It tells money where to go before the month disappears. Even a small stipend becomes powerful with a plan.',
        'Beginner-friendly methods work best: 50-30-20 (adapted for students), envelope/cash buckets, or zero-based budgeting. The key is consistency, not complexity.',
        'UPI and one-click payments make spending frictionless. Tracking expenses daily for 2 minutes and setting limits for impulse categories restores control.'
      ],
      framework: {
        name: 'Verdara M.O.N.E.Y. Budget Flow',
        steps: [
          '1. Map income: pocket money, stipend, side income, gifts.',
          '2. Organize essentials: food, transport, fees, recharge.',
          '3. Name limits: caps for wants and impulse categories.',
          '4. Extract savings first: save on day 1.',
          '5. Yield review: weekly 10-minute check and adjust.'
        ],
        matrix: 'Planned vs. Impulse: planned needs first, planned wants second, impulse spending last.'
      },
      caseStudy: {
        company: 'First-job trainee earning monthly stipend (realistic scenario)',
        challenge: 'Spent most stipend by week 2 on delivery and shopping, then borrowed.',
        intervention: 'Used M.O.N.E.Y. flow: tracked 14 days, set weekly caps, saved 10% on payday, applied 24-hour pause for wants.',
        outcome: 'Avoided month-end borrowing within 2 months and built small emergency savings.',
        lesson: 'A written budget beats willpower alone.'
      },
      terms: ['Budget', 'Cash Flow', 'Fixed Cost', 'Variable Cost', 'Impulse Spending', '50-30-20 Rule'],
      analogy: 'A budget is like Google Maps for money — you can choose routes, but you stop getting lost.',
      takeaway: 'Track your money weekly. Small leaks sink big goals.',
      formulaOrMetric: 'Savings Rate = (Amount Saved / Total Income) × 100%',
      selfAudit: {
        prompt: 'Do I know where my last 30 days of money went?',
        checklist: [
          'Did I track expenses this week?',
          'Do I have spending caps?',
          'Do I save before wants?',
          'Did I do a weekly review?'
        ]
      }
    },
    {
      title: 'Saving, Emergency Fund & Compounding',
      definition: 'Saving builds financial safety, and compounding grows money over time when you start early and stay consistent.',
      deepTheory: [
        'An emergency fund prevents small shocks (repair, medical, travel) from becoming debt. For beginners, habit matters more than amount: save small but consistently.',
        'Pay-yourself-first means saving at the start of the month, not from leftover money. Automation makes this easier.',
        'Compounding rewards time. Even small monthly savings can grow significantly over years. Starting at 18-22 gives a major advantage over starting late.'
      ],
      framework: {
        name: 'Verdara S.A.V.E. Safety System',
        steps: [
          '1. Set target: emergency fund + one goal.',
          '2. Automate saving: pay yourself first.',
          '3. Value consistency: small regular amounts.',
          '4. Expand with compounding: increase savings as income grows.'
        ],
        matrix: 'Liquidity vs. Growth: emergency fund needs easy access; long-term goals can use growth options.'
      },
      caseStudy: {
        company: '19-year-old part-time earner (realistic scenario)',
        challenge: 'Could save only small amount and thought it was pointless.',
        intervention: 'Saved ₹500/month consistently and increased by ₹100 every 3 months; kept emergency fund separate.',
        outcome: 'Built ₹7,000+ buffer in a year and avoided borrowing for phone repair.',
        lesson: 'Small consistent saving beats occasional big intention.'
      },
      terms: ['Emergency Fund', 'Compounding', 'Simple Interest', 'Compound Interest', 'Pay Yourself First', 'Liquidity'],
      analogy: 'Compounding is like planting a tree — regular care creates shade you cannot get overnight.',
      takeaway: 'Start small, start now, stay consistent.',
      formulaOrMetric: 'Compound Value = P × (1 + r)^n (P principal, r rate, n periods)',
      selfAudit: {
        prompt: 'Do I have savings for emergencies and goals?',
        checklist: [
          'Do I save at the start of month?',
          'Do I have a starter emergency fund?',
          'Do I know my goal amount and timeline?',
          'Have I automated or scheduled saving?'
        ]
      }
    },
    {
      title: 'Banking, UPI & Digital Payment Safety',
      definition: 'Safe banking and digital payments require understanding basic accounts and protecting yourself from fraud and mistakes.',
      deepTheory: [
        'Banking basics are life skills: savings account, debit card, statements, charges, interest, and KYC. Knowing these avoids confusion and penalties.',
        'UPI/cards/wallets are convenient, but fraud uses urgency and tricks: fake refunds, OTP scams, phishing links, QR collect scams, impersonation calls.',
        'The golden rule is simple: never share OTP/PIN/CVV/passwords. Pause, verify, and use official channels. A 10-second pause can prevent loss.'
      ],
      framework: {
        name: 'Verdara S.A.F.E.-P.A.Y. Rule',
        steps: [
          '1. Stop when rushed: urgency is a scam signal.',
          '2. Authenticate source: verify app/number/link.',
          '3. Forbid secrets: never share OTP/PIN/CVV.',
          '4. Examine request: amount, receiver, collect request.',
          '5. Yes only after verify; Alert/report if suspicious.'
        ],
        matrix: 'Convenience vs. Security: convenience is good only after security checks.'
      },
      caseStudy: {
        company: 'College student using UPI (realistic scenario)',
        challenge: 'Received fake refund call asking to approve collect request and share OTP.',
        intervention: 'Paused, refused OTP, checked bank app directly, blocked and reported number.',
        outcome: 'No money loss; enabled app lock and alerts.',
        lesson: 'Urgency is the scammer’s weapon; pause is your defense.'
      },
      terms: ['KYC', 'UPI', 'OTP', 'Phishing', 'QR Scam', 'Transaction Alert'],
      analogy: 'OTP is like your house key — never give it to strangers.',
      takeaway: 'Save regularly and treat payment security as non-negotiable.',
      formulaOrMetric: 'Fraud Risk Reduction = Pause + Verify + No Secret Sharing + Alerts Enabled',
      selfAudit: {
        prompt: 'Would I recognize a payment scam right now?',
        checklist: [
          'Do I keep OTP/PIN private?',
          'Do I verify unknown requests?',
          'Are app lock and alerts enabled?',
          'Do I know how to block/report fraud?'
        ]
      }
    },
    {
      title: 'Credit, Debt & Responsible Borrowing',
      definition: 'Responsible borrowing means using credit only when necessary, affordable, and planned — while avoiding high-interest debt traps.',
      deepTheory: [
        'Not all debt is equal. Productive, planned debt may help (education/tool with repayment plan). Bad debt often comes from impulse buys, BNPL, and high-interest credit card dues.',
        'Credit score and repayment discipline affect future borrowing. Missing payments creates stress and extra cost. Before borrowing, calculate total cost and EMI burden.',
        'For 13-25 learners, the key is to avoid lifestyle debt. If you cannot afford it twice, be careful buying it once on EMI.'
      ],
      framework: {
        name: 'Verdara D.E.B.T. Check',
        steps: [
          '1. Define need: necessary or impulse?',
          '2. Estimate total cost: principal + interest + fees.',
          '3. Budget EMI: can I repay comfortably with buffer?',
          '4. Time-bound plan: repayment date and backup plan.'
        ],
        matrix: 'Need vs. Affordability: borrow only when need is real and repayment is safe.'
      },
      caseStudy: {
        company: 'Young employee buying phone on EMI (realistic scenario)',
        challenge: 'Wanted premium phone on EMI with no savings buffer.',
        intervention: 'Used D.E.B.T. check: calculated total cost, saw EMI pressure, chose lower-cost model and saved 30% first.',
        outcome: 'Avoided monthly stress and kept emergency buffer intact.',
        lesson: 'Affordable on EMI is not the same as affordable for your life.'
      },
      terms: ['Credit Score', 'EMI', 'BNPL', 'Interest Rate', 'Principal', 'Debt Trap'],
      analogy: 'Debt is like fire: useful in control, dangerous when careless.',
      takeaway: 'Borrow for value, not for impulse.',
      formulaOrMetric: 'EMI Safety Check = Total EMIs + Essentials + Savings must fit monthly income with buffer',
      selfAudit: {
        prompt: 'Is this borrowing a smart plan or an impulse trap?',
        checklist: [
          'Do I know the total repayment cost?',
          'Can I pay EMI with buffer?',
          'Is this need or status spending?',
          'Do I have a repayment plan?'
        ]
      }
    },
    {
      title: 'Intro to Investing & Risk',
      definition: 'Investing is growing money over time by taking informed risks; it requires basics of risk, return, time horizon, and diversification.',
      deepTheory: [
        'Saving and investing are different. Saving protects money for short-term needs; investing aims for long-term growth but carries risk. No legitimate investment guarantees high returns.',
        'Beginners should learn before investing: risk vs return, inflation, diversification, and time horizon. Avoid hype, tips, and pressure. Start small and disciplined.',
        'For young adults, the biggest advantage is time and habit. Learning early prevents costly mistakes later.'
      ],
      framework: {
        name: 'Verdara R.I.S.K. Investor Basics',
        steps: [
          '1. Readiness: budget + emergency fund first.',
          '2. Invest goal & horizon: why and for how long.',
          '3. Spread risk: diversify, avoid one-bet thinking.',
          '4. Keep learning: verify, avoid guaranteed-return scams.'
        ],
        matrix: 'Risk vs. Return: higher return usually means higher risk; guaranteed high return is a red flag.'
      },
      caseStudy: {
        company: '22-year-old early professional (realistic scenario)',
        challenge: 'Saw social media “double money in 30 days” scheme.',
        intervention: 'Applied R.I.S.K.: checked red flags, kept emergency fund, started small goal-based learning plan.',
        outcome: 'Avoided scam and built disciplined investing habit.',
        lesson: 'Slow and informed beats fast and fake.'
      },
      terms: ['Inflation', 'Diversification', 'Risk Appetite', 'Time Horizon', 'Mutual Fund', 'Scam Red Flag'],
      analogy: 'Investing is farming, not lottery — it needs time, care, and patience.',
      takeaway: 'Protect first, learn next, grow slowly.',
      formulaOrMetric: 'Real Return (simple view) = Return Rate - Inflation Rate',
      selfAudit: {
        prompt: 'Am I investing with understanding or with hype?',
        checklist: [
          'Do I have emergency fund first?',
          'Do I understand risk and horizon?',
          'Am I diversified?',
          'Did I avoid guaranteed-return claims?'
        ]
      }
    },
    {
      title: 'Earning, Side Income & Money Decisions in AI Era',
      definition: 'Earning skills help you create income through value-based work, while smart systems help you manage it responsibly.',
      deepTheory: [
        'For 13-25 learners, earning can start small: tutoring, freelance work, campus gigs, content, design, or local services. The key is to solve a real problem and communicate value clearly.',
        'Pricing should consider time, skill, cost, and value. Track income and basic expenses. Keep records and learn basic tax/receipt hygiene as you grow.',
        'AI can help with budgeting, offers, proposals, and planning, but do not fake skills or make scammy promises. Trust is your long-term asset.'
      ],
      framework: {
        name: 'Verdara E.A.R.N. Starter System',
        steps: [
          '1. Explore skill/service you can offer now.',
          '2. Ask fair price (time+skill+cost+value).',
          '3. Record income/expense and deliver professionally.',
          '4. Nurture trust: honest promises, quality work, repeat clients.'
        ],
        matrix: 'Skill Value vs. Market Need: best side income sits where your skill meets real need.'
      },
      caseStudy: {
        company: 'College freelancer (realistic scenario)',
        challenge: 'Did random low-price work and couldn’t track earnings.',
        intervention: 'Used E.A.R.N.: chose one service (poster design), fixed starter package, tracked orders in sheet, used AI for drafts but verified details.',
        outcome: 'Monthly side income became predictable and professional.',
        lesson: 'Treat side income like a small business.'
      },
      terms: ['Side Income', 'Pricing', 'Value', 'Invoice', 'Budgeting', 'Ethics'],
      analogy: 'Earning is like building a tap, not waiting for rain.',
      takeaway: 'Earn with skill, manage with system, grow with trust.',
      formulaOrMetric: 'Net Side Income = Total Earnings - Total Costs',
      selfAudit: {
        prompt: 'Is my earning method valuable, honest, and sustainable?',
        checklist: [
          'Do I know what value I offer?',
          'Is my pricing fair and clear?',
          'Do I track income and expenses?',
          'Am I using AI ethically in work?'
        ]
      }
    },
    {
      title: 'Capstone: Personal Money Plan',
      definition: 'The capstone turns money knowledge into a personal 30-day plan for budgeting, saving, safety, and goal progress.',
      deepTheory: [
        'Financial literacy becomes real when you run your own system. A personal money plan makes your decisions visible and trackable.',
        'A complete plan includes budget, savings target, spending limits, fraud safety checklist, and one short-term plus one long-term goal. It should be simple enough to follow daily.',
        'Review is key: what to keep, stop, and start. Small improvements every month create long-term stability.'
      ],
      framework: {
        name: 'Verdara M.A.P. 30-Day Money Plan',
        steps: [
          '1. Make budget: income, essentials, wants, savings.',
          '2. Apply safety: emergency target + fraud checklist.',
          '3. Progress review: weekly tracking and habit adjustment.'
        ],
        matrix: 'Stability vs. Growth: secure basics first, then grow with disciplined investing.'
      },
      caseStudy: {
        company: 'Young adult starting first income (realistic scenario)',
        challenge: 'Earned money but had no system and no savings.',
        intervention: 'Built M.A.P.: 30-day budget, ₹1000 savings target, UPI safety checklist, weekly review.',
        outcome: 'Completed month with savings and no fraud incidents; clearer spending control.',
        lesson: 'A simple plan creates confidence and control.'
      },
      terms: ['Money Plan', 'Savings Target', 'Spending Cap', 'Fraud Checklist', 'Net Worth', 'Weekly Review'],
      analogy: 'A personal money plan is like a fitness plan for your finances.',
      takeaway: 'Build a system you can follow every month.',
      formulaOrMetric: 'Money Health Score = Budget Followed + Savings Done + Safety Checks + Goal Progress',
      selfAudit: {
        prompt: 'Do I have a money system I can run for the next 30 days?',
        checklist: [
          'Did I make a budget and savings target?',
          'Do I have spending caps and fraud checklist?',
          'Did I set one short-term and one long-term goal?',
          'Do I have a weekly review habit?'
        ]
      }
    }
  ],
  'professional writing': [
    {
      title: 'Writing That Gets Read: Clarity First',
      definition: 'Professional writing is the ability to communicate ideas clearly, respectfully, and actionably so the reader understands and can respond quickly.',
      deepTheory: [
        'In school, college, and office, writing creates your reputation before you enter the room. A clear message saves time, reduces confusion, and builds trust. A vague message creates delays and extra follow-ups.',
        'Good writing is not fancy English. It is structured thinking. The reader should quickly see context, the main point, key facts, and the required action.',
        'For 13-25 learners, this skill applies to assignment emails, internship applications, WhatsApp updates, project reports, and client/team communication. Clarity is a career multiplier.'
      ],
      framework: {
        name: 'Verdara C.L.E.A.R. Writing Frame',
        steps: [
          '1. Context: one line of background.',
          '2. Lead point: state the main message early.',
          '3. Evidence: give key facts/details.',
          '4. Action: specify ask/deadline/next step.',
          '5. Respectful close: polite, professional ending.'
        ],
        matrix: 'Clarity vs. Length: high clarity, low unnecessary length = high-response writing.'
      },
      caseStudy: {
        company: 'Intern coordinating with manager (realistic scenario)',
        challenge: 'Sent long WhatsApp messages with no subject and no clear ask; manager kept missing tasks.',
        intervention: 'Switched to C.L.E.A.R. format with bullet points and a single CTA.',
        outcome: 'Manager replies became faster and rework reduced.',
        lesson: 'People respond to clarity, not volume.'
      },
      terms: ['Clarity', 'Call to Action (CTA)', 'Tone', 'Structure', 'Brevity', 'Readability'],
      analogy: 'A good message is like a clean signboard: you understand it in 5 seconds.',
      takeaway: 'Make the point easy to find and easy to act on.',
      formulaOrMetric: 'Message Quality = Clarity + Relevance + Actionability + Respectful Tone',
      selfAudit: {
        prompt: 'Can the reader understand my ask in 10 seconds?',
        checklist: [
          'Did I put the main point early?',
          'Is the ask/deadline clear?',
          'Did I remove unnecessary words?',
          'Is the tone respectful and professional?'
        ]
      }
    },
    {
      title: 'Professional Email Mastery',
      definition: 'Professional email writing is the skill of sending clear, well-structured emails that get understood and acted on.',
      deepTheory: [
        'Email is still the default formal channel for colleges, recruiters, clients, and offices. A good email respects the reader’s time: clear subject, quick context, specific request, and polite close.',
        'Most email mistakes are simple: vague subject, missing context, no deadline, emotional tone, or too much backstory. The fix is structure. A structured email makes you look reliable even before you have experience.',
        'For 13-25 learners, email mastery helps with assignment extensions, internship applications, project updates, and workplace coordination. Templates save time, but personalization creates trust.'
      ],
      framework: {
        name: 'Verdara S.U.B.J.E.C.T. Email Method',
        steps: [
          '1. Subject: specific purpose + key detail (date/role/topic).',
          '2. Usher context: 1 line on who you are / why writing.',
          '3. Brief body: main point + key facts.',
          '4. Job/ask: clear CTA, deadline, or question.',
          '5. End courteously: thanks + name + contact.'
        ],
        matrix: 'Urgency vs. Formality: Use clear subject labels (Request/Update/Approval/Reminder) to set expectation.'
      },
      caseStudy: {
        company: 'College student applying for internship (realistic scenario)',
        challenge: 'Sent email with subject "Hello sir" and long unclear body; no response.',
        intervention: 'Rewrote using S.U.B.J.E.C.T.: "Internship Application – BBA Student (Social Media)"; added 3-line intro, 2 proof points, resume link, and clear CTA.',
        outcome: 'Received reply within 2 days and got interview slot.',
        lesson: 'A clear subject and CTA make it easy for busy people to respond.'
      },
      terms: ['Subject Line', 'CTA', 'CC/BCC', 'Follow-up', 'Professional Sign-off', 'Email Thread'],
      analogy: 'An email subject is like a parcel label — without it, delivery gets delayed or lost.',
      takeaway: 'Write emails that are easy to scan and easy to answer.',
      formulaOrMetric: 'Email Response Readiness = Clear Subject + Context + Specific Ask + Easy Next Step',
      selfAudit: {
        prompt: 'Would a busy person understand my email in 15 seconds?',
        checklist: [
          'Is the subject specific?',
          'Did I include context and key facts?',
          'Is there one clear ask/deadline?',
          'Did I proofread name, attachments, and tone?'
        ]
      }
    },
    {
      title: 'WhatsApp, Chat & Digital Workplace Etiquette',
      definition: 'Digital etiquette is the professional behavior of communicating clearly, respectfully, and safely across chat and collaboration tools.',
      deepTheory: [
        'Chat is fast, but speed without clarity creates confusion. "Hi", "Call me", or long voice notes without context waste time. Professional chat starts with context and a clear ask.',
        'Channel choice matters: chat for quick coordination, email for formal records, call for urgent/complex issues. Good digital behavior also respects timing, boundaries, and privacy.',
        'For young professionals, digital habits become reputation. Clear updates, proper file names, and calm responses build trust in college groups, internships, and remote teams.'
      ],
      framework: {
        name: 'Verdara C.H.A.T. Etiquette Rule',
        steps: [
          '1. Context first: say who/what/why in first message.',
          '2. Highlight ask: state action needed and deadline.',
          '3. Attach neatly: use clear file names and formats.',
          '4. Time-respect: avoid spam, be polite, follow up calmly.'
        ],
        matrix: 'Urgency vs. Formality: urgent+complex = call + written summary; quick+informal = chat; formal+record = email.'
      },
      caseStudy: {
        company: 'Remote internship team (realistic scenario)',
        challenge: 'Intern sent "done" messages without links/files; team wasted time searching.',
        intervention: 'Adopted C.H.A.T.: context + task + file link + next step in one message.',
        outcome: 'Daily coordination time reduced and fewer follow-up messages were needed.',
        lesson: 'One clear chat message can save ten confused replies.'
      },
      terms: ['Asynchronous Communication', 'Channel Choice', 'Professional Tone', 'Digital Footprint', 'Escalation', 'File Naming'],
      analogy: 'Digital etiquette is like traffic rules: it keeps communication moving without collisions.',
      takeaway: 'Choose the right channel and make every message easy to process.',
      formulaOrMetric: 'Response Readiness = Context + Clear Ask + Correct Channel + Respectful Tone',
      selfAudit: {
        prompt: 'Does my chat message save time or create more work?',
        checklist: [
          'Did I include context in the first line?',
          'Is my ask/deadline clear?',
          'Did I use the right channel?',
          'Did I keep tone respectful and professional?'
        ]
      }
    },
    {
      title: 'Reports, Notes & Meeting Minutes',
      definition: 'Structured workplace writing turns discussions and work into clear records: what happened, what was decided, and who does what next.',
      deepTheory: [
        'Meetings and discussions lose value when decisions are not recorded. Good notes prevent confusion, repeat conversations, and missed deadlines. A report should answer: what is the status, what is blocked, what is next.',
        'The key is structure. Busy readers scan headings, bullets, and numbers. A one-page update with clear sections is often more useful than a long paragraph.',
        'For 13-25 learners, this skill is useful in college projects, club meetings, internships, and office work. It signals maturity and ownership.'
      ],
      framework: {
        name: 'Verdara M.O.M. + 4P Update',
        steps: [
          '1. Minutes: capture date, attendees, agenda.',
          '2. Outcomes: decisions and action items (owner + deadline).',
          '3. Message: share concise summary to stakeholders.',
          '4. 4P update: Progress, Plan, Problems, Priority next.'
        ],
        matrix: 'Detail vs. Scanability: keep enough detail for action, but format for quick scanning.'
      },
      caseStudy: {
        company: 'Campus event committee (realistic scenario)',
        challenge: 'After meetings, members forgot who was responsible for sponsors, posters, and logistics.',
        intervention: 'Used M.O.M. template with owner + deadline and shared 4P update next morning.',
        outcome: 'Missed tasks reduced and event prep became trackable.',
        lesson: 'If it is not written with an owner and deadline, it is easy to lose.'
      },
      terms: ['Minutes of Meeting (MoM)', 'Action Item', 'Owner', 'Deadline', 'Status Report', 'Blocker'],
      analogy: 'Meeting minutes are like a scoreboard: everyone can see the score and next move.',
      takeaway: 'Record decisions, owners, and deadlines — not just discussion.',
      formulaOrMetric: 'Meeting Clarity Rate = (Action Items with Owner + Deadline) / Total Action Items × 100%',
      selfAudit: {
        prompt: 'Could someone who missed the meeting act from my notes?',
        checklist: [
          'Did I capture decisions clearly?',
          'Does every action item have an owner and deadline?',
          'Did I highlight blockers and next steps?',
          'Is the format easy to scan?'
        ]
      }
    },
    {
      title: 'Applications, SOPs & Personal Statements',
      definition: 'High-stakes writing presents your story with evidence, clarity, and honesty for opportunities like internships, admissions, and roles.',
      deepTheory: [
        'Applications fail when they are generic. Selectors want evidence: what you did, how you did it, and what result came out. Stories beat adjectives.',
        'A strong personal statement connects past evidence, present skills, and future goals. It should be specific, honest, and relevant to the opportunity. Exaggeration breaks trust quickly.',
        'For 13-25 learners, this includes resumes, cover emails, SOPs, scholarship forms, and portfolio blurbs. Use S.T.A.R.-style evidence and simple language.'
      ],
      framework: {
        name: 'Verdara P.R.O.O.F. Application Frame',
        steps: [
          '1. Purpose: why this role/course/opportunity.',
          '2. Relevant evidence: projects/actions with results.',
          '3. Own contribution: what you personally did.',
          '4. Outcome & fit: what you learned and why you fit.',
          '5. Future goal: next step you want to grow into.'
        ],
        matrix: 'Claim vs. Evidence: every major claim needs one concrete proof point.'
      },
      caseStudy: {
        company: 'Student applying for scholarship (realistic scenario)',
        challenge: 'Wrote generic lines like "I am passionate" with no proof.',
        intervention: 'Used P.R.O.O.F.: added one community project, measurable result (trained 25 students), and clear learning goal.',
        outcome: 'Application became specific and credible; shortlisted for interview.',
        lesson: 'Proof makes your story believable.'
      },
      terms: ['SOP', 'Personal Statement', 'Evidence', 'Impact Bullet', 'Portfolio', 'Authenticity'],
      analogy: 'An application is a product demo — claims matter less than what you can show.',
      takeaway: 'Show evidence, not adjectives.',
      formulaOrMetric: 'Proof Ratio = Evidence-backed Claims / Total Claims',
      selfAudit: {
        prompt: 'Can I prove every strong claim in my application?',
        checklist: [
          'Did I include real examples/results?',
          'Did I explain my own contribution?',
          'Is the writing honest and specific?',
          'Did I connect my goal to this opportunity?'
        ]
      }
    },
    {
      title: 'Professional Tone, Feedback & Difficult Messages',
      definition: 'Difficult communication is the skill of addressing issues clearly and respectfully without damaging relationships or outcomes.',
      deepTheory: [
        'Avoiding hard messages creates bigger problems. The skill is to be direct but respectful: focus on behavior and impact, not personality attacks. This works in class projects, internships, and offices.',
        'Tone matters in text because readers cannot hear your voice. Short, clear, calm messages prevent escalation. When mistakes happen, quick ownership and correction rebuild trust.',
        'Saying no, asking for help, and escalating issues are professional skills. They protect quality, timelines, and mental health.'
      ],
      framework: {
        name: 'Verdara R.E.S.P.E.C.T. Message Method',
        steps: [
          '1. Recognize issue factually.',
          '2. Explain impact.',
          '3. State need/request clearly.',
          '4. Propose solution/next step.',
          '5. Encourage dialogue and confirm agreement.',
          '6. Close respectfully and track.'
        ],
        matrix: 'Assertiveness vs. Respect: high assertiveness + high respect = healthy professional communication.'
      },
      caseStudy: {
        company: 'Project intern missing deadline (realistic scenario)',
        challenge: 'Missed a task and sent a vague apology, causing confusion.',
        intervention: 'Used R.E.S.P.E.C.T.: owned delay, explained impact, shared new delivery time, asked for priority confirmation.',
        outcome: 'Manager appreciated clarity and project was replanned smoothly.',
        lesson: 'Honest, structured messages rebuild trust faster than excuses.'
      },
      terms: ['Feedback', 'Assertiveness', 'Escalation', 'Conflict Resolution', 'Apology', 'Boundary'],
      analogy: 'A difficult message is like surgery: precise and careful, not aggressive.',
      takeaway: 'Be clear, be respectful, be solution-focused.',
      formulaOrMetric: 'Difficult Message Quality = Facts + Impact + Request + Respect + Next Step',
      selfAudit: {
        prompt: 'Does my message solve the issue or escalate it?',
        checklist: [
          'Did I stick to facts and impact?',
          'Did I avoid blame/insults?',
          'Did I make a clear request/proposal?',
          'Did I offer a next step and timeline?'
        ]
      }
    },
    {
      title: 'AI-Assisted Writing with Human Voice',
      definition: 'AI-assisted writing uses AI for speed and structure while keeping the final message accurate, personal, and trustworthy.',
      deepTheory: [
        'AI is great for outlines, first drafts, grammar, and tone options. But AI drafts can sound generic, overconfident, or fake. The human must add context, facts, and voice.',
        'The biggest risks are privacy leaks and false claims. Never paste sensitive personal/client data into AI. Never let AI invent achievements, numbers, or commitments.',
        'A good workflow is: AI draft → human edit → fact check → tone check → send. This gives speed without losing credibility.'
      ],
      framework: {
        name: 'Verdara H.U.M.A.N. Edit Pass',
        steps: [
          '1. Honest: remove exaggeration and fake claims.',
          '2. Useful: keep message clear and actionable.',
          '3. Mine: add your real voice/context.',
          '4. Accurate: verify names, dates, numbers.',
          '5. Necessary: cut fluff and protect privacy.'
        ],
        matrix: 'Speed vs. Authenticity: use AI for speed, use H.U.M.A.N. pass for authenticity and trust.'
      },
      caseStudy: {
        company: 'Fresher sending LinkedIn outreach (realistic scenario)',
        challenge: 'Used raw AI message that sounded robotic and generic; no replies.',
        intervention: 'Applied H.U.M.A.N.: added real project detail, shortened message, verified profile name, kept clear CTA.',
        outcome: 'Got higher response rate and more meaningful conversations.',
        lesson: 'AI can open the draft, but your real context gets the reply.'
      },
      terms: ['AI Draft', 'Human Voice', 'Fact Check', 'Data Privacy', 'Tone Calibration', 'Authenticity'],
      analogy: 'AI is autocorrect for structure; you are the author of meaning.',
      takeaway: 'Use AI to draft fast, but make the final message truly yours.',
      formulaOrMetric: 'Authentic Writing Score = Accuracy + Personal Context + Clarity + Privacy Safety',
      selfAudit: {
        prompt: 'Would I confidently say this message in real life?',
        checklist: [
          'Did I remove fake or generic claims?',
          'Did I add my real context?',
          'Did I verify all facts?',
          'Did I protect sensitive data?'
        ]
      }
    },
    {
      title: 'Capstone: Your Professional Communication Pack',
      definition: 'The capstone proves writing skill by producing a real, usable communication pack with clear, professional, and authentic messages.',
      deepTheory: [
        'Writing skill becomes valuable when it produces real outcomes: replies, clarity, decisions, and trust. A capstone turns lessons into a portfolio of ready-to-use communication assets.',
        'A strong pack includes multiple formats because real life needs multiple channels: email, chat, report, and profile/about. Each piece must be clear, respectful, and action-oriented.',
        'Reflection completes mastery. Learners should compare before/after versions, note what improved, and save templates for reuse.'
      ],
      framework: {
        name: 'Verdara P.A.C.K. Capstone Method',
        steps: [
          '1. Pick scenarios: 4 real communication needs.',
          '2. Assemble drafts: email, chat update, one-page report, profile blurb.',
          '3. Check quality: apply C.L.E.A.R. + H.U.M.A.N. + proofread.',
          '4. Keep templates: save final versions and before/after reflection.'
        ],
        matrix: 'Clarity vs. Professional Impact: best artifacts are easy to understand and produce real action.'
      },
      caseStudy: {
        company: 'Final-year student preparing for internship (realistic scenario)',
        challenge: 'Had skills but weak communication: messy emails, no clear updates, generic profile.',
        intervention: 'Built P.A.C.K.: internship email, weekly update message, project one-page report, and LinkedIn/about blurb with proof points.',
        outcome: 'Received faster responses and felt confident in recruiter conversations.',
        lesson: 'A communication pack turns skill into visible professional readiness.'
      },
      terms: ['Communication Pack', 'Template Library', 'Before/After', 'Proofread', 'Portfolio', 'Reflection'],
      analogy: 'A communication pack is like a ready toolkit — when opportunity comes, you do not start from zero.',
      takeaway: 'Build reusable communication assets that make you look clear and reliable.',
      formulaOrMetric: 'Pack Quality Score = Clarity (25) + Tone (25) + Actionability (25) + Authenticity/Proof (25)',
      selfAudit: {
        prompt: 'Are my communication assets ready to use in real life today?',
        checklist: [
          'Did I create all 4 required artifacts?',
          'Did I apply C.L.E.A.R. and H.U.M.A.N. checks?',
          'Did I proofread and remove vague lines?',
          'Did I save templates for future use?'
        ]
      }
    }
  ],
  'interview': [
    {
      title: 'Career Clarity & Skill Inventory',
      definition: 'Career clarity is the ability to understand your strengths, interests, values, and evidence so you can choose and pursue opportunities with direction.',
      deepTheory: [
        'Many students apply randomly because they are unclear about what they want and what they can prove. Career clarity reduces confusion by connecting interests, strengths, and real evidence.',
        'A strong skill inventory includes human skills (communication, teamwork), digital/AI skills (tools, workflows), and domain skills (finance, design, coding, marketing etc.). This helps you see your real starting point.',
        'For 13-25 learners, clarity does not mean choosing one job forever. It means choosing a smart next direction, building proof, and reviewing every 90 days.'
      ],
      framework: {
        name: 'Verdara S.K.I.L.L. Map',
        steps: [
          '1. Strengths: what you do well and enjoy.',
          '2. Knowledge/skills: human + digital/AI + domain.',
          '3. Interests/values: what kind of work matters to you.',
          '4. Legacy evidence: projects, results, feedback, proof.',
          '5. Leap goal: next 90-day career goal.'
        ],
        matrix: 'Interest vs. Evidence: High interest + high evidence = pursue now; high interest + low evidence = learn/build proof.'
      },
      caseStudy: {
        company: 'Second-year college student (realistic scenario)',
        challenge: 'Applied to random internships and got no replies because resume and goals were unclear.',
        intervention: 'Built S.K.I.L.L. Map, identified social media + writing strengths, collected 2 project proofs, and targeted content internships.',
        outcome: 'Got 2 interview calls in 3 weeks with focused applications.',
        lesson: 'Clarity improves confidence and conversion.'
      },
      terms: ['Skill Inventory', 'Evidence', 'Career Goal', 'Values', 'Strengths', 'Direction'],
      analogy: 'Career clarity is like GPS: you still drive, but now you know where to go.',
      takeaway: 'Know your value before you market your value.',
      formulaOrMetric: 'Career Readiness = (Skills + Evidence + Clarity) - Confusion',
      selfAudit: {
        prompt: 'Can I clearly explain who I am, what I can do, and what proof I have?',
        checklist: [
          'Did I list my top skills and evidence?',
          'Do I know my 90-day goal?',
          'Do I know which roles fit me now?',
          'Have I identified one skill gap to close?'
        ]
      }
    },
    {
      title: 'Resume That Tells the Truth Well',
      definition: 'A resume is a one-page proof document that shows your skills, experience, and impact in a clear, honest, recruiter-friendly format.',
      deepTheory: [
        'Recruiters scan resumes quickly, so structure and relevance matter. A good fresher resume highlights education, projects, skills, achievements, and real impact — not buzzwords.',
        'Impact bullets make resumes strong: Action + Tool/Method + Result. Even class projects and volunteering can become evidence when described clearly and honestly.',
        'ATS-friendly formatting helps: clear headings, simple layout, relevant keywords, no fake claims. A truthful resume protects trust in interviews.'
      ],
      framework: {
        name: 'Verdara B.U.L.L.E.T. Resume Rule',
        steps: [
          '1. Begin with action verb.',
          '2. Use tool/method/context.',
          '3. List outcome/result.',
          '4. Link to role relevance.',
          '5. Edit for truth and brevity.',
          '6. Trim clutter and jargon.'
        ],
        matrix: 'Claim vs. Evidence: every skill claim should be supported by project, result, or example.'
      },
      caseStudy: {
        company: 'Fresher job applicant (realistic scenario)',
        challenge: 'Resume listed "teamwork, leadership, hard work" but no proof; got no callbacks.',
        intervention: 'Rewrote bullets using B.U.L.L.E.T.: "Led 4-member college project team and delivered presentation 2 days early."',
        outcome: 'Resume got shortlisted for campus interview.',
        lesson: 'Proof beats personality adjectives.'
      },
      terms: ['Resume', 'Impact Bullet', 'ATS', 'Keywords', 'Portfolio', 'Evidence'],
      analogy: 'A resume is a trailer, not the full movie — but it must be true.',
      takeaway: 'Turn your experiences into evidence.',
      formulaOrMetric: 'Bullet Strength = Action + Method + Result + Relevance',
      selfAudit: {
        prompt: 'Does every major resume claim have proof?',
        checklist: [
          'Is my resume easy to scan in 20 seconds?',
          'Do bullets show action and result?',
          'Did I remove fake or vague claims?',
          'Did I tailor keywords for the role?'
        ]
      }
    },
    {
      title: 'Personal Brand & Digital Presence',
      definition: 'Personal brand is the clear, consistent signal people get about your skills, values, and work through your online and offline presence.',
      deepTheory: [
        'People form opinions from what they can see: your profile, posts, projects, and communication style. A clean digital presence builds trust before you meet someone.',
        'Personal branding is not fake showing off. It is honest visibility: share what you learn, build, and contribute. A portfolio mindset proves capability.',
        'For 13-25 learners, LinkedIn/profile hygiene, simple portfolio, and professional communication can create opportunities through referrals and inbound messages.'
      ],
      framework: {
        name: 'Verdara P.R.E.S.E.N.C.E. Brand Frame',
        steps: [
          '1. Profile: clear photo, headline, bio.',
          '2. Real work: projects/proof links.',
          '3. Expression: share learning and value.',
          '4. Signals: consistent skills and interests.',
          '5. Engage: connect, comment, collaborate respectfully.',
          '6. Network care: follow up and give value.',
          '7. Clean footprint: remove risky/unprofessional content.',
          '8. Evolve: update every month.'
        ],
        matrix: 'Visibility vs. Credibility: High visibility without proof is noise; proof + visibility builds brand.'
      },
      caseStudy: {
        company: 'Design student seeking freelance work (realistic scenario)',
        challenge: 'Had good work but no portfolio or clear profile.',
        intervention: 'Created simple portfolio, updated headline, posted 3 project case studies using P.R.E.S.E.N.C.E.',
        outcome: 'Received 4 inbound inquiries in one month.',
        lesson: 'Visible proof creates opportunities.'
      },
      terms: ['Personal Brand', 'Digital Footprint', 'Portfolio', 'Headline', 'Credibility', 'Network'],
      analogy: 'Your digital presence is your shop window — people decide to enter based on what they see.',
      takeaway: 'Make your real work easy to find and trust.',
      formulaOrMetric: 'Brand Trust = Consistency + Proof + Professional Behavior',
      selfAudit: {
        prompt: 'If someone checks my profile today, do they understand my value in 30 seconds?',
        checklist: [
          'Is my headline/bio clear?',
          'Do I show real projects/proof?',
          'Is my content professional and useful?',
          'Is my contact/profile information updated?'
        ]
      }
    },
    {
      title: 'Opportunity Search & Smart Applications',
      definition: 'Smart job/internship search means targeting the right opportunities and sending tailored, evidence-based applications consistently.',
      deepTheory: [
        'Mass applying with the same resume rarely works. Better results come from matching your evidence to role requirements and sending fewer, better applications.',
        'Opportunities come from multiple channels: campus, portals, communities, referrals, local businesses, and direct outreach. A simple tracker prevents missed follow-ups.',
        'A good outreach message is short, specific, and respectful. It shows why you fit and makes the next step easy.'
      ],
      framework: {
        name: 'Verdara H.U.N.T. Opportunity System',
        steps: [
          '1. Hunt channels: list portals, campus, referrals, communities.',
          '2. Understand role: highlight required skills and keywords.',
          '3. Narrow & tailor: match resume/message to role.',
          '4. Track & follow up: use pipeline sheet and polite follow-ups.'
        ],
        matrix: 'Fit vs. Effort: prioritize high-fit roles where your evidence is strong.'
      },
      caseStudy: {
        company: 'Graduate seeking first role (realistic scenario)',
        challenge: 'Sent 100 generic applications with no tracking and no replies.',
        intervention: 'Used H.U.N.T.: selected 15 high-fit roles, tailored resume, tracked follow-ups.',
        outcome: 'Got 3 responses and 1 interview within 2 weeks.',
        lesson: 'Focused applications beat random volume.'
      },
      terms: ['Tailoring', 'Pipeline', 'Referral', 'Outreach', 'Role Fit', 'Follow-up'],
      analogy: 'Job search is like fishing with the right bait in the right pond, not throwing nets everywhere.',
      takeaway: 'Apply smart, not just more.',
      formulaOrMetric: 'Application Conversion = Responses / Tailored Applications',
      selfAudit: {
        prompt: 'Am I sending targeted applications or just spraying resumes?',
        checklist: [
          'Did I read the role carefully?',
          'Did I tailor my resume/message?',
          'Am I tracking applications and follow-ups?',
          'Do I have proof for key required skills?'
        ]
      }
    },
    {
      title: 'Interview Foundations & Storytelling',
      definition: 'Interview success comes from clear preparation, structured storytelling, and calm communication of real evidence.',
      deepTheory: [
        'Interviews are not memory tests; they are evidence conversations. Interviewers want to know how you think, act, and learn. Structured answers reduce rambling and anxiety.',
        'The S.T.A.R. method helps you tell real stories: Situation, Task, Action, Result. Prepare stories for common themes: teamwork, conflict, failure, leadership, learning.',
        'Presence matters: clear voice, eye contact, posture, and honesty. It is okay to say "I don’t know yet, but here is how I would approach it."'
      ],
      framework: {
        name: 'Verdara S.T.A.R. + P.I.T.C.H. Interview Method',
        steps: [
          '1. Pitch intro: 60 seconds (who, skills, proof, goal).',
          '2. STAR stories: prepare 3 real examples.',
          '3. Think aloud: show reasoning for problem questions.',
          '4. Close well: ask smart questions and thank interviewer.'
        ],
        matrix: 'Confidence vs. Evidence: calm confidence backed by proof creates trust.'
      },
      caseStudy: {
        company: 'Internship candidate (realistic scenario)',
        challenge: 'Gave generic answers and froze on "tell me about a challenge."',
        intervention: 'Prepared 60-second intro and 3 STAR stories; practiced mock interview.',
        outcome: 'Answered clearly and received internship offer.',
        lesson: 'Prepared stories create calm confidence.'
      },
      terms: ['STAR Method', 'Elevator Pitch', 'Behavioral Question', 'Mock Interview', 'Body Language', 'Role Fit'],
      analogy: 'An interview is a live demo of your thinking and behavior.',
      takeaway: 'Prepare stories with proof, not memorized lines.',
      formulaOrMetric: 'Answer Strength = Context + Action Ownership + Result Evidence + Clarity',
      selfAudit: {
        prompt: 'Can I answer common interview questions with real examples?',
        checklist: [
          'Do I have a 60-second intro?',
          'Do I have 3 STAR stories?',
          'Can I explain a failure and learning?',
          'Do I have smart questions for interviewer?'
        ]
      }
    },
    {
      title: 'Assignments, Group Discussions & Practical Rounds',
      definition: 'Practical hiring rounds test how you think, collaborate, communicate, and solve problems in real time.',
      deepTheory: [
        'Many roles include assignments, case rounds, or group discussions. These test clarity, teamwork, and problem-solving under constraints, not just theory.',
        'In group discussions, quality matters more than volume. Listen, add value, use evidence, and help the group move forward. Summarizing is a strong leadership move.',
        'Assignments should be structured: understand problem, make assumptions clear, show reasoning, and present clean output. Ask clarifying questions when needed.'
      ],
      framework: {
        name: 'Verdara R.O.U.N.D. Performance Method',
        steps: [
          '1. Read/understand brief carefully.',
          '2. Organize approach and assumptions.',
          '3. Use evidence/logic in solution.',
          '4. Narrate thinking clearly.',
          '5. Deliver clean output and next steps.'
        ],
        matrix: 'Speed vs. Quality: balance timely delivery with clear reasoning and clean output.'
      },
      caseStudy: {
        company: 'Candidate in group discussion (realistic scenario)',
        challenge: 'Spoke too much and interrupted others; panel rated poorly.',
        intervention: 'Used R.O.U.N.D.: listened, added one data point, invited others, summarized final points.',
        outcome: 'Received positive evaluation for collaboration and clarity.',
        lesson: 'Influence comes from value, not volume.'
      },
      terms: ['Group Discussion', 'Case Round', 'Take-home Assignment', 'Assumption', 'Collaboration', 'Stakeholder Communication'],
      analogy: 'A practical round is a rehearsal of the real job.',
      takeaway: 'Show how you think, work, and collaborate.',
      formulaOrMetric: 'Round Performance = Problem Understanding + Reasoning + Communication + Collaboration + Output Quality',
      selfAudit: {
        prompt: 'Do I contribute in a way that improves group outcomes?',
        checklist: [
          'Did I understand the brief fully?',
          'Did I make my assumptions clear?',
          'Did I listen and add value?',
          'Did I deliver a clear final output?'
        ]
      }
    },
    {
      title: 'AI for Career Prep (Ethical & Effective)',
      definition: 'AI can accelerate career preparation when used for practice, research, and refinement without faking identity or experience.',
      deepTheory: [
        'AI can help tailor resumes, draft outreach, practice interview questions, and research roles. This saves time and improves preparation quality.',
        'But ethical boundaries matter. Do not fake degrees, skills, projects, or certificates. Employers can detect mismatch quickly, and trust is hard to rebuild.',
        'Use AI as co-pilot: prepare better, communicate clearer, and practice more. Keep your data private and your story authentic.'
      ],
      framework: {
        name: 'Verdara T.R.U.E. AI Career Rule',
        steps: [
          '1. Tailor with AI: adapt resume/message to role.',
          '2. Rehearse: mock interviews and feedback.',
          '3. Use real proof only: no fake claims.',
          '4. Edit and own: human voice, verified facts, privacy safe.'
        ],
        matrix: 'Speed vs. Authenticity: AI can increase speed, but authenticity must stay 100%.'
      },
      caseStudy: {
        company: 'Job seeker using AI tools (realistic scenario)',
        challenge: 'AI-generated resume added tools candidate never used.',
        intervention: 'Applied T.R.U.E.: removed fake skills, kept real projects, used AI only for wording and mock interview practice.',
        outcome: 'Interview answers matched resume and trust improved.',
        lesson: 'AI should polish truth, not manufacture it.'
      },
      terms: ['Mock Interview', 'Tailoring', 'Authenticity', 'Privacy', 'Prompt', 'Verification'],
      analogy: 'AI is a makeup mirror, not a mask factory.',
      takeaway: 'Let AI sharpen your real story.',
      formulaOrMetric: 'Authentic Prep Score = Real Evidence + Practice Hours + Message Clarity - Fake Claims',
      selfAudit: {
        prompt: 'Is my AI-assisted career prep fully honest?',
        checklist: [
          'Did I remove fake skills/experience?',
          'Did I protect personal data?',
          'Did I practice explaining every claim?',
          'Does my profile sound like me?'
        ]
      }
    },
    {
      title: 'Capstone: Job-Ready Career Pack',
      definition: 'The capstone produces a complete, real career pack that proves readiness for internships, jobs, or freelance opportunities.',
      deepTheory: [
        'Career readiness becomes visible through assets: resume, pitch, profile, stories, and action plan. A capstone turns preparation into proof.',
        'A good career pack is consistent. The same skills and evidence appear across resume, LinkedIn/profile, interview stories, and portfolio. Consistency builds trust.',
        'The final step is action. A 30-day plan with applications, learning, networking, and practice turns readiness into opportunities.'
      ],
      framework: {
        name: 'Verdara C.A.R.E.E.R. Capstone Pack',
        steps: [
          '1. Create resume (1 page, proof bullets).',
          '2. Articulate 60-second pitch and 3 STAR stories.',
          '3. Refine profile/portfolio.',
          '4. Execute 30-day opportunity plan.',
          '5. Evaluate feedback and improve weekly.',
          '6. Repeat with tracking.'
        ],
        matrix: 'Readiness vs. Visibility: strong assets + consistent outreach = opportunity.'
      },
      caseStudy: {
        company: 'Final-year student (realistic scenario)',
        challenge: 'Had skills but no organized career assets.',
        intervention: 'Built C.A.R.E.E.R. pack: resume, pitch, LinkedIn draft, 3 STAR stories, 30-day application tracker.',
        outcome: 'Felt confident and secured interview opportunities through focused outreach.',
        lesson: 'A complete career pack makes you ready when opportunity appears.'
      },
      terms: ['Career Pack', 'Portfolio', 'STAR Stories', 'Application Tracker', 'Mock Interview', '30-Day Plan'],
      analogy: 'A career pack is your professional launch kit.',
      takeaway: 'Be ready with proof, not just hope.',
      formulaOrMetric: 'Career Pack Score = Resume (20) + Pitch/Stories (20) + Profile/Portfolio (20) + Action Plan (20) + Consistency (20)',
      selfAudit: {
        prompt: 'If an opportunity comes today, am I ready to respond professionally?',
        checklist: [
          'Is my resume ready and honest?',
          'Do I have a 60-second pitch and 3 STAR stories?',
          'Is my profile/portfolio updated?',
          'Do I have a 30-day action tracker?'
        ]
      }
    }
  ],
  'confidence presence growth mindset': [
    {
      title: 'Confidence Foundations: What Confidence Really Is',
      definition: 'Real confidence is the evidence-backed belief that you can prepare, act, learn, and recover — even when you feel fear or uncertainty.',
      deepTheory: [
        'Confidence is often misunderstood as a loud personality or a fear-free life. In reality, confident people feel doubt too; they simply act with preparation and self-trust. For 13-25 learners, this matters in classrooms, interviews, group discussions, presentations, and social situations where silence is often mistaken for inability.',
        'Self-efficacy — the belief "I can do this with effort and strategy" — grows from small wins. Each time you attempt, get feedback, and improve, your brain collects proof. That proof becomes confidence. Waiting to feel ready usually delays growth.',
        'Comparison is a confidence killer, especially in the AI and social-media era. You see others\' highlight reels and compare them with your behind-the-scenes. The fix is not fake positivity; it is building your own evidence through action, reflection, and progress tracking.'
      ],
      framework: {
        name: 'Verdara C.O.N.F.I.D.E.N.C.E. Loop',
        steps: [
          '1. Choose one small challenge (ask a question, speak 30 seconds, send one email).',
          '2. Own preparation: script, practice, and backup plan.',
          '3. Notice fear without obeying it: name the feeling, do the action.',
          '4. Face the moment and finish the attempt.',
          '5. Inspect feedback: what worked, what to improve.',
          '6. Do it again within 48 hours to build evidence.'
        ],
        matrix: 'Preparation vs. Exposure: low prep + low exposure = stuck; high prep + high exposure = real confidence.'
      },
      caseStudy: {
        company: 'Class 11 student avoiding presentations (realistic scenario)',
        challenge: 'Student knew answers but never spoke in class due to fear of embarrassment.',
        intervention: 'Used C.O.N.F.I.D.E.N.C.E. loop: prepared one 30-second point daily, asked one question in class, recorded weekly progress.',
        outcome: 'Within 3 weeks, student gave a 2-minute class update without freezing and reported lower anxiety before speaking.',
        lesson: 'Confidence grows from repeated evidence, not from waiting for perfect courage.'
      },
      terms: ['Self-Efficacy', 'Self-Image', 'Comparison Trap', 'Preparation', 'Exposure', 'Evidence of Action'],
      analogy: 'Confidence is like a muscle: it grows with training reps, not with motivation videos alone.',
      takeaway: 'Do small brave actions repeatedly. Evidence creates confidence.',
      formulaOrMetric: 'Confidence Growth = Attempts × Preparation Quality × Feedback Reflection',
      selfAudit: {
        prompt: 'What proof of confidence did I create this week?',
        checklist: [
          'Did I attempt one small uncomfortable action?',
          'Did I prepare before the attempt?',
          'Did I reflect after feedback?',
          'Did I repeat the action instead of avoiding it?'
        ]
      }
    },
    {
      title: 'Growth Mindset & Learning from Failure',
      definition: 'Growth mindset is the belief that abilities can improve through effort, strategy, feedback, and persistence — making failure useful data instead of identity.',
      deepTheory: [
        'A fixed mindset says "I am bad at this." A growth mindset says "I am not good at this yet." That small word changes behavior: learners with growth mindset try again, seek feedback, and adjust strategy.',
        'Failure hurts, but it is also information. A bad exam score, rejected interview, or awkward presentation shows where the system needs improvement. The question is not "Am I a failure?" but "What did this teach me?"',
        'For 13-25 learners, this skill protects long-term growth. Early careers and college life include rejection and mistakes. People who recover fast learn faster and become more resilient.'
      ],
      framework: {
        name: 'Verdara F.A.I.L. Forward Method',
        steps: [
          '1. Face the result honestly (no denial, no drama).',
          '2. Analyze cause: skill gap, strategy gap, effort gap, or situation.',
          '3. Improve one thing: practice, feedback, plan, or support.',
          '4. Leap again with a small next attempt.'
        ],
        matrix: 'Effort vs. Strategy: high effort + wrong strategy = frustration; high effort + better strategy = growth.'
      },
      caseStudy: {
        company: 'Fresher rejected in interview (realistic scenario)',
        challenge: 'After one rejection, candidate concluded "I am not fit for jobs" and stopped applying.',
        intervention: 'Used F.A.I.L. Forward: identified weak STAR answers, practiced 5 common questions, did 2 mock interviews, improved resume proof.',
        outcome: 'Cleared next interview in 21 days.',
        lesson: 'Rejection is feedback when you extract the lesson and act again.'
      },
      terms: ['Growth Mindset', 'Fixed Mindset', 'Resilience', 'Feedback', 'Reflection', 'Self-Efficacy'],
      analogy: 'Failure is like a gym soreness report — uncomfortable, but proof you trained and can grow stronger.',
      takeaway: 'Do not label yourself by one result. Learn, adjust, retry.',
      formulaOrMetric: 'Learning Velocity = (Feedback Applied per Week) × (Practice Attempts)',
      selfAudit: {
        prompt: 'How did I respond to my last mistake or rejection?',
        checklist: [
          'Did I separate my identity from the result?',
          'Did I identify the real cause?',
          'Did I apply one improvement?',
          'Did I try again within a set time?'
        ]
      }
    },
    {
      title: 'Self-Talk, Anxiety & Emotional Control',
      definition: 'Emotional control is the ability to notice stress signals, regulate your thoughts and body, and respond with clarity under pressure.',
      deepTheory: [
        'Before a presentation, interview, or difficult conversation, the body may react with fast heartbeat, sweating, shaky voice, or blank mind. This is a normal stress response, not proof of incompetence.',
        'Negative self-talk ("I will mess up", "Everyone will laugh") increases anxiety and reduces performance. Cognitive reframing replaces unhelpful thoughts with realistic, action-focused ones: "I am nervous, but I have prepared and I can handle this one step at a time."',
        'Simple regulation tools work: slow breathing, grounding (feet on floor, name 5 things you see), preparation ritual, and focusing on the first sentence. The goal is not zero anxiety; it is enough calm to act.'
      ],
      framework: {
        name: 'Verdara C.A.L.M. Reset',
        steps: [
          '1. Catch the thought: notice the negative self-talk.',
          '2. Assess evidence: is it fully true or just fear?',
          '3. Label emotion: "I feel nervous/excited/pressured."',
          '4. Move with action: breathe, ground, start with first line.'
        ],
        matrix: 'Arousal vs. Performance: too low = passive, too high = panic; regulated energy = focused action.'
      },
      caseStudy: {
        company: 'College student before viva (realistic scenario)',
        challenge: 'Knew content but went blank due to anxiety.',
        intervention: 'Used C.A.L.M.: wrote fear thought, replaced with prepared script, practiced 4-6 breathing and first 20 seconds answer.',
        outcome: 'Completed viva with clear opening and recovered after one stumble.',
        lesson: 'You do not need to remove fear; you need a reset routine.'
      },
      terms: ['Self-Talk', 'Cognitive Reframing', 'Performance Anxiety', 'Grounding', 'Breathing', 'Emotional Regulation'],
      analogy: 'Anxiety is like a fire alarm — sometimes loud, not always a fire. C.A.L.M. helps you check and act.',
      takeaway: 'Regulate your state, then perform your skill.',
      formulaOrMetric: 'Readiness Score = Preparation + Regulation + First-Step Clarity',
      selfAudit: {
        prompt: 'What is my go-to reset routine before pressure moments?',
        checklist: [
          'Can I catch my negative self-talk?',
          'Do I have a reframed realistic thought?',
          'Do I use breathing/grounding?',
          'Do I know my first sentence/action?'
        ]
      }
    },
    {
      title: 'Body Language & Executive Presence',
      definition: 'Executive presence is the ability to appear calm, clear, credible, and respectful through your body language, voice, and preparation.',
      deepTheory: [
        'People judge clarity and confidence quickly from visible signals: posture, eye contact, facial expression, voice pace, and readiness. This is not about acting fake; it is about making your message easy to trust.',
        'Presence matters in interviews, class presentations, meetings, and video calls. A simple structure — open posture, steady pace, clear opening — can dramatically improve first impression.',
        'For 13-25 learners, executive presence is a learnable skill. Practice with small scripts, mirror/camera feedback, and checklist-based improvement. Good presence supports your competence; it does not replace it.'
      ],
      framework: {
        name: 'Verdara P.R.E.S.E.N.T. Presence Frame',
        steps: [
          '1. Posture: upright, open shoulders.',
          '2. Reach eyes: natural eye contact/eye-line.',
          '3. Expression: calm, respectful face.',
          '4. Speech: slow pace, clear words, pauses.',
          '5. Entry: strong first 10 seconds.',
          '6. Neat message: structured point-reason-example.',
          '7. Time respect: finish clearly and on time.'
        ],
        matrix: 'Competence vs. Presence: high competence + low presence = underseen; high presence + no competence = not trusted. Aim for both.'
      },
      caseStudy: {
        company: 'Intern presenting project update (realistic scenario)',
        challenge: 'Spoke too fast, looked down, and unclear opening reduced impact.',
        intervention: 'Used P.R.E.S.E.N.T.: practiced 30-second opening, slowed pace, used eye-line, structured update.',
        outcome: 'Manager understood update in one pass and asked for next steps instead of clarifications.',
        lesson: 'Presence makes your competence visible.'
      },
      terms: ['Executive Presence', 'Posture', 'Eye Contact', 'Voice Modulation', 'First Impression', 'Camera Presence'],
      analogy: 'Presence is like packaging for a good product — it helps people see the value inside.',
      takeaway: 'Make your message easy to trust through calm, clear presence.',
      formulaOrMetric: 'Presence Impact = Clarity + Calmness + Credibility + Connection',
      selfAudit: {
        prompt: 'Do I look and sound ready when I speak?',
        checklist: [
          'Is my posture open and steady?',
          'Is my pace clear (not rushed)?',
          'Do I have a strong opening line?',
          'Did I structure my message clearly?'
        ]
      }
    },
    {
      title: 'Speaking Up & Public Participation',
      definition: 'Speaking up is the practical confidence to contribute ideas, ask questions, and disagree respectfully in groups.',
      deepTheory: [
        'Many capable students stay silent because they fear being wrong. But participation is how confidence grows and how ideas get better. A simple, structured point is enough.',
        'You do not need perfect English or perfect answers. You need clarity: point, reason, example. Also, "I don’t know yet, I will check and get back" is a confident and honest response.',
        'Public participation builds visibility in class, meetings, and teams. People trust contributors who communicate clearly and respectfully, not those who speak the most.'
      ],
      framework: {
        name: 'Verdara P.O.I.N.T. Speak-Up Method',
        steps: [
          '1. Point: state your idea/question clearly.',
          '2. One reason: why it matters.',
          '3. Illustrate: give short example/data.',
          '4. Next step: suggest action or ask a clear question.',
          '5. Tone: respectful and calm.'
        ],
        matrix: 'Courage vs. Clarity: courage gets you to speak; clarity makes your speaking useful.'
      },
      caseStudy: {
        company: 'Quiet student in group project (realistic scenario)',
        challenge: 'Had useful ideas but never spoke in meetings.',
        intervention: 'Used 7-day speak-up challenge: one P.O.I.N.T. contribution per meeting.',
        outcome: 'Became active contributor and was chosen to present final project section.',
        lesson: 'Small daily participation builds visible confidence.'
      },
      terms: ['Participation', 'Assertiveness', 'Clarity', 'Questioning', 'Disagreement', 'Visibility'],
      analogy: 'Speaking up is like turning on a light — your ideas can only help when they are visible.',
      takeaway: 'A short clear point is better than silent perfection.',
      formulaOrMetric: 'Participation Score = Contributions Made + Clarity + Respectful Tone',
      selfAudit: {
        prompt: 'Did I contribute value in my last group setting?',
        checklist: [
          'Did I ask or share at least one clear point?',
          'Did I use point-reason-example?',
          'Did I handle “I don’t know” honestly?',
          'Did I disagree respectfully when needed?'
        ]
      }
    },
    {
      title: 'Social Confidence & Relationship Building',
      definition: 'Social confidence is the ability to connect with people naturally through conversation, listening, boundaries, and respectful behavior.',
      deepTheory: [
        'Social confidence is not being extroverted; it is being able to start, sustain, and exit conversations respectfully. It helps in friendships, networking, teamwork, and customer interactions.',
        'Good social connection is built by curiosity and listening. Remembering names, asking follow-up questions, and showing genuine interest creates trust faster than self-promotion.',
        'Boundaries are part of confidence. Saying no, handling criticism, and resisting peer pressure protect your values and energy. Kindness and firmness can coexist.'
      ],
      framework: {
        name: 'Verdara C.O.N.N.E.C.T. Social Method',
        steps: [
          '1. Cue: start with simple context ("Hi, I liked your point about...").',
          '2. Open question: ask something easy and genuine.',
          '3. Notice and listen: focus, don’t interrupt.',
          '4. Name/remember detail.',
          '5. Exchange value: share/help briefly.',
          '6. Close politely: next step or warm exit.',
          '7. Take boundary: say no when needed.'
        ],
        matrix: 'Warmth vs. Boundaries: high warmth + clear boundaries = healthy relationships.'
      },
      caseStudy: {
        company: 'First-year student at networking event (realistic scenario)',
        challenge: 'Felt awkward and avoided conversations with seniors.',
        intervention: 'Used C.O.N.N.E.C.T.: prepared 3 opening questions, listened actively, exchanged contact with one useful follow-up.',
        outcome: 'Built 2 meaningful connections and received internship guidance.',
        lesson: 'Social confidence grows through simple, genuine reps.'
      },
      terms: ['Active Listening', 'Rapport', 'Boundary', 'Peer Pressure', 'Networking', 'Empathy'],
      analogy: 'Social confidence is like learning a dance — start with simple steps, then flow improves.',
      takeaway: 'Be curious, be kind, and keep your boundaries.',
      formulaOrMetric: 'Connection Quality = Genuine Interest + Listening + Respect + Follow-up',
      selfAudit: {
        prompt: 'Do people feel heard and respected after talking to me?',
        checklist: [
          'Can I start a simple conversation?',
          'Do I listen without interrupting?',
          'Can I say no respectfully?',
          'Do I follow up when appropriate?'
        ]
      }
    },
    {
      title: 'Confidence in the AI Era',
      definition: 'AI-era confidence is the ability to use AI as a practice and productivity partner while keeping your human judgment, authenticity, and credibility.',
      deepTheory: [
        'AI can help you practice interviews, improve writing, prepare speeches, and simulate questions. This is a confidence advantage if used ethically. But AI cannot replace your lived experience, values, and ownership.',
        'The danger is comparison and fake polish. Perfect AI-generated personas can make learners feel behind. Real confidence comes from building real skills and showing real work, not from pretending.',
        'Your human edge is judgment, empathy, creativity, ethics, and accountability. Use AI to prepare faster, then show up as yourself with proof.'
      ],
      framework: {
        name: 'Verdara H.U.M.A.N. Confidence Rule',
        steps: [
          '1. Harness AI for practice (mock, draft, feedback).',
          '2. Use your real stories and proof.',
          '3. Make it personal: your voice, values, context.',
          '4. Act in real world: publish/speak/apply.',
          '5. Nurture credibility: honest, consistent, verified.'
        ],
        matrix: 'AI Polish vs. Authenticity: high polish + low authenticity = fake; high authenticity + smart AI use = trusted confidence.'
      },
      caseStudy: {
        company: 'Student preparing for presentation (realistic scenario)',
        challenge: 'Used AI script that sounded unnatural and felt more nervous.',
        intervention: 'Used AI for structure and practice questions, rewrote in own words, rehearsed with C.A.L.M. reset.',
        outcome: 'Delivered confidently and answered questions naturally.',
        lesson: 'Use AI to prepare, not to perform as someone else.'
      },
      terms: ['Authenticity', 'Digital Confidence', 'AI Co-pilot', 'Credibility', 'Human Edge', 'Learning in Public'],
      analogy: 'AI is a gym coach, not your muscles.',
      takeaway: 'Let AI sharpen you, not replace you.',
      formulaOrMetric: 'AI-Era Confidence = Real Skill + Authentic Voice + Practice Reps + Credibility',
      selfAudit: {
        prompt: 'Am I using AI to build real confidence or fake image?',
        checklist: [
          'Did I practice with AI but keep my own voice?',
          'Can I explain my work without AI?',
          'Am I building real proof/artifacts?',
          'Am I showing up honestly online/offline?'
        ]
      }
    },
    {
      title: 'Capstone: Confidence in Action',
      definition: 'The capstone proves confidence by completing a real challenge with preparation, emotional regulation, delivery, feedback, and reflection.',
      deepTheory: [
        'Confidence becomes real only in action. Reading about confidence helps, but the evidence comes from doing the hard thing: speaking, interviewing, presenting, or having a difficult conversation.',
        'A strong capstone uses the full system: choose challenge, prepare, regulate nerves, perform, collect feedback, reflect, and repeat. This creates a personal confidence playbook.',
        'For 13-25 learners, this capstone can produce portfolio proof: a recorded pitch, presentation, interview practice log, or reflection artifact. The goal is progress, not perfection.'
      ],
      framework: {
        name: 'Verdara A.C.T. Confidence Capstone',
        steps: [
          '1. Aim: pick one real challenge with deadline.',
          '2. Condition: prepare script/practice and C.A.L.M. reset.',
          '3. Take action: perform the challenge.',
          '4. Track feedback: score confidence, clarity, and improvement.',
          '5. Tune next rep: 30-day plan with weekly challenges.'
        ],
        matrix: 'Challenge Difficulty vs. Readiness: pick a stretch challenge that is hard but doable with preparation.'
      },
      caseStudy: {
        company: 'College student preparing for placement GD (realistic scenario)',
        challenge: 'Avoided speaking in groups and feared judgment.',
        intervention: 'Ran A.C.T. capstone: 7-day speak-up drills, 2 mock GDs, one real GD, feedback log.',
        outcome: 'Spoke 3 times in real GD and received positive clarity feedback.',
        lesson: 'Confidence is built by completing real reps, not imagining them.'
      },
      terms: ['Capstone', 'Confidence Rep', 'Feedback Loop', 'Reflection', 'Portfolio Proof', '30-Day Plan'],
      analogy: 'A confidence capstone is like a stage performance after rehearsals — nerves may stay, but skill shows up.',
      takeaway: 'Pick a real challenge, do it, learn, repeat.',
      formulaOrMetric: 'Capstone Confidence Score = Preparation (20) + Regulation (20) + Delivery (20) + Feedback Use (20) + Repeat Action (20)',
      selfAudit: {
        prompt: 'Did I complete a real confidence challenge and learn from it?',
        checklist: [
          'Did I choose a real challenge and deadline?',
          'Did I prepare and use C.A.L.M. reset?',
          'Did I complete the challenge?',
          'Did I collect feedback and plan next rep?'
        ]
      }
    }
  ],
  'time energy self management': [
    {
      title: 'Time Reality Check: Where Your Time Goes',
      definition: 'Time awareness is the ability to see where your time actually goes so you can replace hidden leaks with intentional, high-value choices.',
      deepTheory: [
        'Core concept: Most people do not have a time shortage as much as a time-visibility problem. A day feels busy, but busy often includes scrolling, context switching, waiting, and unclear tasks. A 2-3 day time audit turns vague stress into real data.',
        'Real-life example (13-25): A college student says "I studied 6 hours" but actual focused study was 2.5 hours; the rest went to phone checks, switching subjects, and finding notes. A fresher says "office took all day" but 70 minutes were lost to unplanned chat and tab switching.',
        'Why this matters: You cannot improve what you do not measure. Once you see planned vs actual time, you can protect peak energy hours for important work (study, project, interview prep, deep office task) instead of giving them to leaks.',
        'Common mistake: People track time for one day, feel guilty, and stop. The goal is not guilt — it is design. Even recovering 45-90 minutes/day creates 5-10 extra hours/week.',
        'How to apply today: Do a simple 24-hour audit. Write what you did every 30-60 minutes. Mark each block as High Value (study/skill/work), Necessary (sleep/food/travel), or Leak (mindless scroll/unplanned switching). Then fix just one leak tomorrow.'
      ],
      framework: {
        name: 'Verdara T.I.M.E. Audit',
        steps: [
          '1. Track: log planned vs actual time in 30-60 minute blocks for 2-3 days (paper, notes app, or sheet).',
          '2. Identify leaks: highlight scrolling, context switching, waiting, overthinking, and "just 5 minutes" traps.',
          '3. Measure value: label blocks High-Value / Necessary / Low-Value and calculate leak hours.',
          '4. Edit tomorrow: move one high-value task to your peak energy hour and remove one leak trigger.'
        ],
        matrix: 'Value vs. Time Spent: High-time/Low-value = cut first; High-value/Low-time = protect and expand.'
      },
      caseStudy: {
        company: 'College student with exam + side project (realistic scenario)',
        challenge: 'Felt busy all day but completed only 40% of planned study tasks.',
        intervention: 'Ran T.I.M.E. audit for 3 days, found 2.5 hours/day lost to phone scrolling and task switching, and moved study block to morning peak hour.',
        outcome: 'Recovered 90 minutes/day for focused study and raised weekly completion to 75% in 2 weeks.',
        lesson: 'You can’t improve time you don’t measure.'
      },
      terms: ['Time Audit', 'Attention', 'Context Switching', 'Time Leak', 'Planned vs Actual', 'Peak Energy', 'High-Value Work'],
      analogy: 'A time audit is like checking bank statements — you finally see where your time is leaking.',
      takeaway: 'Track reality first. Then design your day around high-value work.',
      formulaOrMetric: 'Focus Recovery = Leak Hours Identified - Leak Hours Removed (per day/week)',
      commonMistakes: [
        'Guessing where time went instead of writing it down.',
        'Tracking for one day and quitting after guilt.',
        'Trying to fix every habit at once.',
        'Scheduling hard work in low-energy hours.'
      ],
      practiceDrill: {
        title: '24-Hour Time Audit Drill (Do Today)',
        steps: [
          'Step 1 (5 min): Make 3 columns — Time / Activity / Value (High, Necessary, Leak).',
          'Step 2 (all day): Fill every 30-60 minutes (set hourly reminder).',
          'Step 3 (5 min): Circle top 2 leaks and total leak minutes.',
          'Step 4 (3 min): Choose 1 high-value task for tomorrow’s peak hour.',
          'Step 5 (2 min): Remove 1 trigger (phone away / log out / keep notes ready).'
        ]
      },
      quickTemplate: {
        title: 'Time Audit Template',
        content: 'Date: ____\nPeak energy hour: ____\n\nTime | Planned | Actual | Value (H/N/L) | Leak? (Y/N)\n07:00-08:00 | ______ | ______ | ___ | ___\n08:00-09:00 | ______ | ______ | ___ | ___\n...\n\nTop 2 leaks: 1) ____ 2) ____\nTomorrow’s protected high-value block: ____ (time) — ____ (task)\nOne trigger I will remove: ____'
      },
      selfAudit: {
        prompt: 'Did I measure my real time before trying to “manage” it?',
        checklist: [
          'I tracked planned vs actual time.',
          'I identified my top 2 time leaks.',
          'I know my peak focus hour.',
          'I protected one high-value block for tomorrow.',
          'I removed one distraction trigger.'
        ]
      }
    },
    {
      title: 'Priorities & Planning Systems',
      definition: 'Planning is the skill of choosing the right outcomes and organizing time around them so effort creates visible progress, not just busyness.',
      deepTheory: [
        'Core concept: A long to-do list can feel productive but hide poor priorities. Real productivity means doing the right work first. Weekly top outcomes + daily MIT (Most Important Task) create clarity.',
        'Real-life example (13-25): A student has 12 tasks and finishes easy ones, but skips exam revision. A fresher replies to messages all day and misses the report deadline. Both were busy, not effective.',
        'Urgent vs Important: Urgent tasks shout; important tasks build your future (study, portfolio, health, skill practice). Use Eisenhower logic to decide what to do now, schedule, delegate/minimize, or drop.',
        'Planning reality: Tasks take longer than expected. Good planning includes buffers and energy matching. Plan 60-70% of day, not 100%, so surprises do not break the system.',
        'How to apply today: Pick 3 weekly outcomes. For tomorrow, choose 1 MIT and 2 support tasks. Put MIT in your best energy block before messages/social media.'
      ],
      framework: {
        name: 'Verdara P.L.A.N. Priority System',
        steps: [
          '1. Pick top 3 weekly outcomes (result-based: "finish chapter 3 notes", not "study more").',
          '2. List daily MIT first (1 task that makes the day successful).',
          '3. Allocate time blocks with buffers (25-60 min blocks + 10-15 min buffer).',
          '4. Note urgent vs important: protect important work before reactive work.'
        ],
        matrix: 'Urgent vs. Important (Eisenhower): Do now (important+urgent), Schedule (important+not urgent), Limit/Delegate (urgent+not important), Drop (not urgent+not important).'
      },
      caseStudy: {
        company: 'Intern managing classes and office tasks (realistic scenario)',
        challenge: 'Worked late daily but missed key deadlines.',
        intervention: 'Used P.L.A.N.: weekly top 3 outcomes, daily MIT before messages, 45-min blocks with 15-min buffer.',
        outcome: 'Weekly completion rate improved from 50% to 82% and deadline misses dropped in 3 weeks.',
        lesson: 'Priorities create progress; busyness creates exhaustion.'
      },
      terms: ['Prioritization', 'Eisenhower Matrix', 'MIT', 'Time Blocking', 'Buffer', 'Weekly Plan', 'Outcome'],
      analogy: 'A plan is like a shopping list in a crowded market — without it, you buy everything except what you needed.',
      takeaway: 'Plan outcomes first, then fill time around them.',
      formulaOrMetric: 'Execution Rate = (Completed Priority Tasks / Planned Priority Tasks) × 100%',
      commonMistakes: [
        'Making a 30-task list with no priority.',
        'Planning every minute with zero buffer.',
        'Doing easy tasks first and avoiding MIT.',
        'Spending peak energy on messages/social media.'
      ],
      practiceDrill: {
        title: '10-Minute Weekly + Daily Plan Drill',
        steps: [
          'Step 1: Write 3 weekly outcomes (measurable).',
          'Step 2: Choose tomorrow’s 1 MIT + 2 support tasks.',
          'Step 3: Place MIT in your peak-energy block.',
          'Step 4: Add one 15-minute buffer block.',
          'Step 5: Decide one low-value task to drop/limit.'
        ]
      },
      quickTemplate: {
        title: 'Weekly / Daily Plan Template',
        content: 'WEEKLY TOP 3 OUTCOMES:\n1) ____\n2) ____\n3) ____\n\nTOMORROW (Date: ____)\nMIT (must do): ____  [Time: ____]\nSupport task 1: ____ [Time: ____]\nSupport task 2: ____ [Time: ____]\nBuffer: ____\n\nUrgent/Important check:\nDo now: ____\nSchedule: ____\nLimit/Delegate: ____\nDrop: ____'
      },
      selfAudit: {
        prompt: 'Did I plan my priorities or just react to urgency?',
        checklist: [
          'I set 3 weekly outcomes.',
          'I chose 1 daily MIT.',
          'I time-blocked MIT in peak energy.',
          'I added buffer time.',
          'I protected important-not-urgent work.'
        ]
      }
    },
    {
      title: 'Beating Procrastination & Building Momentum',
      definition: 'Procrastination is delaying important action due to emotional friction; momentum is built by making the start small and easy.',
      deepTheory: [
        'Core concept: Procrastination is usually not laziness. It is often fear of failure, perfectionism, boredom, unclear next step, or task overload. When the task feels too big, the brain avoids it.',
        'Real-life example (13-25): A student delays a project for 10 days because "I need 4 hours" feels heavy. When they start with "write 3 headings in 10 minutes", the task becomes possible.',
        'Momentum rule: Motivation often comes after action, not before. A tiny completed start reduces anxiety and creates confidence. The first 2-10 minutes are the real battle.',
        'Common trap: All-or-nothing thinking ("If I can\'t do full study, I won\'t do anything"). Better: do a minimum version. Small progress beats perfect delay.',
        'How to apply today: Break one big task into a 2-minute start. Remove one friction point (open file, keep book ready, phone away). Start before you feel ready.'
      ],
      framework: {
        name: 'Verdara S.T.A.R.T. Anti-Procrastination Method',
        steps: [
          '1. Specify the next tiny action (2-10 min), not the whole project.',
          '2. Timebox 10-25 minutes (Pomodoro/start timer).',
          '3. Arrange environment (desk clear, phone away, materials ready).',
          '4. Remove friction (open doc/book, write first line).',
          '5. Track completion and give small reward/break.'
        ],
        matrix: 'Task Size vs. Emotional Friction: Big task + high friction = avoidance; Tiny start + low friction = momentum.'
      },
      caseStudy: {
        company: 'Student delaying final project (realistic scenario)',
        challenge: 'Kept postponing project for 10 days due to overwhelm.',
        intervention: 'Used S.T.A.R.T.: broke work into 20-minute tasks and started with "open doc and write 3 headings".',
        outcome: 'Completed first draft in 4 days after first start.',
        lesson: 'Starting small breaks the wall of procrastination.'
      },
      terms: ['Procrastination', 'Momentum', 'Task Chunking', 'Implementation Intention', 'Friction', 'Perfectionism', 'Timebox'],
      analogy: 'Starting a hard task is like pushing a heavy cycle — the first push is hardest, then motion helps.',
      takeaway: 'Make starting easy. Action creates motivation.',
      formulaOrMetric: 'Momentum Score = Starts Completed / Planned Starts × 100%',
      commonMistakes: [
        'Waiting to “feel motivated”.',
        'Keeping task too big and vague.',
        'Trying to work in a distracting environment.',
        'Quitting after one imperfect session.'
      ],
      practiceDrill: {
        title: '2-Minute Start Drill',
        steps: [
          'Step 1: Pick one avoided task.',
          'Step 2: Write the tiniest next action (2 minutes).',
          'Step 3: Set timer for 10 minutes.',
          'Step 4: Do only that tiny start now.',
          'Step 5: Mark ✅ and decide: stop or continue one more block.'
        ]
      },
      quickTemplate: {
        title: 'S.T.A.R.T. Card',
        content: 'Task I am avoiding: ____\nWhy I am avoiding it (fear/boredom/unclear/too big): ____\nTiny next action (2 min): ____\nTimer: ____ minutes\nFriction removed: ____\nAfter start, I will: [ ] stop [ ] do one more block'
      },
      selfAudit: {
        prompt: 'Did I make starting easier or keep the task scary?',
        checklist: [
          'I defined a tiny next action.',
          'I set a timer.',
          'I removed one friction point.',
          'I started even if not motivated.',
          'I tracked the start.'
        ]
      }
    },
    {
      title: 'Focus, Deep Work & Distraction Control',
      definition: 'Focus is the ability to protect attention for meaningful work by reducing distractions and using intentional deep-work blocks.',
      deepTheory: [
        'Core concept: Multitasking looks fast but creates switching cost. Every notification/tab switch forces your brain to reload context. Deep work blocks produce better output in less time.',
        'Real-life example (13-25): A student takes 3 hours for a 1-hour assignment because of reels/WhatsApp checks. A fresher writes a report slowly with 10 open tabs. One 45-minute focused block can beat 2 distracted hours.',
        'Focus is designed, not wished for. Willpower is weak against addictive apps. Environment design is stronger: phone away, notifications off, one task, clear outcome.',
        'Shallow work vs deep work: Messages/admin are shallow; learning, writing, problem-solving are deep. Batch shallow work; protect deep work.',
        'How to apply today: Do one D.E.E.P. block. Before starting, write the exact output: “Finish 10 questions / write 200 words / make 1 page notes.”'
      ],
      framework: {
        name: 'Verdara D.E.E.P. Focus Method',
        steps: [
          '1. Decide one task and one clear output.',
          '2. Eliminate distractions (phone away, notifications off, one tab).',
          '3. Enter 25-60 minute focus block (timer on).',
          '4. Pause and review: output done, distraction count, next block.'
        ],
        matrix: 'Distraction Level vs. Work Depth: Low distraction + clear goal = deep work; high distraction + unclear goal = shallow busywork.'
      },
      caseStudy: {
        company: 'Content intern writing reports (realistic scenario)',
        challenge: 'Took 3 hours for a 1-hour report due to constant phone checks.',
        intervention: 'Used D.E.E.P.: 45-min block, phone in another room, one-tab rule, 10-min break.',
        outcome: 'Finished similar report in 70 minutes with fewer errors.',
        lesson: 'Protect attention and output quality rises fast.'
      },
      terms: ['Deep Work', 'Shallow Work', 'Context Switching', 'Notification Hygiene', 'Single-tasking', 'Focus Block', 'Focus Score'],
      analogy: 'Focus is sunlight through a magnifying glass — scattered light warms, focused light creates power.',
      takeaway: 'Design your environment for focus. Don’t rely on willpower alone.',
      formulaOrMetric: 'Focus Score = Distraction-Free Minutes / Planned Focus Minutes × 100%',
      commonMistakes: [
        'Keeping phone within reach “just in case”.',
        'Starting without a clear output.',
        'Multitasking during deep work.',
        'No break, then burnout and scroll.'
      ],
      practiceDrill: {
        title: 'One Focus Block Drill (45 min)',
        steps: [
          'Step 1: Write task + exact output.',
          'Step 2: Put phone away, close extra tabs, silence notifications.',
          'Step 3: Set 45-minute timer and work on one task only.',
          'Step 4: If distracted, note it and return.',
          'Step 5: Score focus % and take 10-minute break.'
        ]
      },
      quickTemplate: {
        title: 'Focus Block Sheet',
        content: 'Task: ____\nExact output: ____\nStart time: ____  End time: ____\nDistractions (count): ____\nFocus score: ____%\nWhat helped: ____\nWhat to fix next block: ____'
      },
      selfAudit: {
        prompt: 'Did I protect one block of deep focus today?',
        checklist: [
          'I defined one clear output.',
          'I removed phone/notification distractions.',
          'I completed one focus block.',
          'I tracked distractions/focus score.',
          'I planned the next focus block.'
        ]
      }
    },
    {
      title: 'Energy, Stress & Sustainable Performance',
      definition: 'Sustainable performance comes from managing energy — sleep, breaks, movement, and stress recovery — not just pushing more hours.',
      deepTheory: [
        'Core concept: A full calendar with low energy produces poor results. Sleep, food, movement, and breaks directly affect memory, mood, and focus. “I have no time” is often “I have no energy.”',
        'Real-life example (13-25): A student studies till 2 AM, sleeps 4 hours, and forgets next day. A fresher skips lunch and breaks, then makes mistakes in simple work. Recovery is not laziness; it is maintenance.',
        'Stress signals: irritability, headache, procrastination, doom scrolling, mind blank. Catch signals early. Use short recovery routines: breath, walk, water, stretch, talk to someone.',
        'Work-rest rhythm: Use cycles like 25/5, 50/10, or 90/20 based on your capacity. Schedule hard tasks in high-energy time and routine tasks in low-energy time.',
        'How to apply today: Rate energy morning/afternoon/evening (1-5). Place hardest task in highest-energy slot. Add one recovery break before exhaustion.'
      ],
      framework: {
        name: 'Verdara E.N.E.R.G.Y. Reset',
        steps: [
          '1. Examine energy: rate sleep/focus/stress (1-5).',
          '2. Nourish basics: water, food, movement.',
          '3. Establish work-rest rhythm (25/5, 50/10, 90/20).',
          '4. Recover stress: breathe/walk/stretch/pause.',
          '5. Guard sleep: fixed wind-down routine.',
          '6. Yield schedule: hard work at peak energy.'
        ],
        matrix: 'Energy vs. Task Difficulty: High energy + hard task = best output; low energy + hard task = frustration; low energy + routine task = smart use.'
      },
      caseStudy: {
        company: 'New employee feeling burnout (realistic scenario)',
        challenge: 'Worked late, slept poorly, and performance dropped.',
        intervention: 'Used E.N.E.R.G.Y.: fixed sleep window, 50/10 rhythm, short walks, moved deep work to morning.',
        outcome: 'Better focus and fewer late-night work sessions within 2 weeks.',
        lesson: 'Energy management makes productivity sustainable.'
      },
      terms: ['Burnout', 'Recovery', 'Work-Rest Rhythm', 'Sleep Hygiene', 'Stress Signal', 'Sustainable Performance', 'Peak Energy'],
      analogy: 'Energy is like phone battery — many apps can run, but without charging performance drops.',
      takeaway: 'Manage energy to manage performance.',
      formulaOrMetric: 'Sustainable Output = Focused Hours × Energy Level - Burnout Cost',
      commonMistakes: [
        'Sacrificing sleep to “do more”.',
        'No breaks until exhaustion.',
        'Using caffeine/scrolling as only recovery.',
        'Scheduling hard work in low-energy time.'
      ],
      practiceDrill: {
        title: 'Energy Map Drill',
        steps: [
          'Step 1: Rate energy morning/afternoon/evening (1-5).',
          'Step 2: Mark your highest-energy slot.',
          'Step 3: Move one hard task into that slot.',
          'Step 4: Set one 10-minute recovery break.',
          'Step 5: Choose a fixed wind-down time tonight.'
        ]
      },
      quickTemplate: {
        title: 'Daily Energy Plan',
        content: 'Sleep hours: ____\nMorning energy (1-5): __  Afternoon: __  Evening: __\nPeak energy slot: ____\nHard task in peak slot: ____\nRoutine tasks in low-energy slot: ____\nWork-rest rhythm: ____\nRecovery break: ____\nWind-down time: ____'
      },
      selfAudit: {
        prompt: 'Am I building sustainable performance or borrowing from burnout?',
        checklist: [
          'I got reasonable sleep.',
          'I took real breaks.',
          'I noticed stress signals early.',
          'I scheduled hard work in peak energy.',
          'I used a recovery routine.'
        ]
      }
    },
    {
      title: 'Habits, Systems & Consistency',
      definition: 'Consistency is built by systems and habits that make good actions easy to repeat, even on low-motivation days.',
      deepTheory: [
        'Core concept: Motivation is unstable; systems are reliable. Habits reduce decision fatigue by making good actions automatic.',
        'Habit loop: Cue → Routine → Reward. Example: after dinner (cue), study 25 minutes (routine), tick checklist (reward). Make the cue obvious and routine small.',
        'Identity-based habits: “I am a person who plans before work.” Small actions reinforce identity, identity reinforces actions. This is stronger than willpower.',
        'No-guilt tracking: missed days are data, not failure. Use weekly review to tweak the system (smaller habit, better cue, different time).',
        'How to apply today: Design one 14-day habit. Keep it so small you can do it on a bad day (5-25 minutes).'
      ],
      framework: {
        name: 'Verdara H.A.B.I.T. System',
        steps: [
          '1. Hook cue: attach to existing routine (after tea, after class, before sleep).',
          '2. Action small: minimum version (5-10 min).',
          '3. Benefit visible: tick tracker or small reward.',
          '4. Identity: “I am the kind of person who…”',
          '5. Tweak weekly: adjust cue/time/size, don’t quit.'
        ],
        matrix: 'Ease vs. Impact: Start with easy high-impact habits (daily MIT, 25-min focus, weekly review).'
      },
      caseStudy: {
        company: 'Student trying to build study routine (realistic scenario)',
        challenge: 'Studied intensely for 2 days then stopped for a week.',
        intervention: 'Used H.A.B.I.T.: after dinner cue, 25-minute study, checklist reward, weekly tweak.',
        outcome: 'Maintained 12/14 day streak in a 14-day sprint.',
        lesson: 'Consistency comes from design, not mood.'
      },
      terms: ['Habit Loop', 'Cue', 'Routine', 'Reward', 'Identity Habit', 'Weekly Review', 'Consistency'],
      analogy: 'A habit is like an autopilot route — once set, it saves effort every day.',
      takeaway: 'Build systems that work on low-motivation days.',
      formulaOrMetric: 'Consistency Rate = Days Habit Done / Planned Days × 100%',
      commonMistakes: [
        'Starting too big (2 hours daily from day 1).',
        'No clear cue/trigger.',
        'All-or-nothing mindset after one miss.',
        'Tracking with guilt instead of adjustment.'
      ],
      practiceDrill: {
        title: 'Habit Design Drill (5 minutes)',
        steps: [
          'Step 1: Choose one habit (max 25 min).',
          'Step 2: Set cue: “After ____, I will ____.”',
          'Step 3: Define minimum version (5 min).',
          'Step 4: Create tracker (14 boxes).',
          'Step 5: Set weekly review day/time.'
        ]
      },
      quickTemplate: {
        title: 'Habit Card (14-Day Sprint)',
        content: 'Habit: ____\nIdentity: I am a person who ____\nCue: After ____, I will ____\nMinimum version (bad day): ____\nNormal version: ____\nReward/tracker: ____\nWeekly review: ____ (day/time)\n\n14-day tracker: [ ] [ ] [ ] [ ] [ ] [ ] [ ] [ ] [ ] [ ] [ ] [ ] [ ] [ ]'
      },
      selfAudit: {
        prompt: 'Is my habit easy enough to survive a bad day?',
        checklist: [
          'I have a clear cue.',
          'I have a minimum version.',
          'I track progress visibly.',
          'I use no-guilt weekly tweaks.',
          'My habit supports my identity.'
        ]
      }
    },
    {
      title: 'AI-Era Productivity: Tools without Overload',
      definition: 'AI-era productivity means using a simple tool stack and AI assistance to reduce friction and mental load without losing focus or privacy.',
      deepTheory: [
        'Core concept: More tools do not mean more productivity. Tool overload creates confusion: many apps, no system. A simple stack wins: one calendar, one task list, one notes system.',
        'AI can assist with planning, task breakdown, summaries, drafts, and weekly reviews. But AI should not decide your priorities. Human judgment chooses what matters.',
        'Privacy and focus boundaries: do not paste sensitive data into AI tools. Turn off non-essential notifications. Productivity tools should reduce noise, not become noise.',
        'Tool ROI thinking: keep tools that save time and reduce mental load. Remove tools you spend time managing but rarely use.',
        'How to apply today: Pick your simple stack, create 3 reusable AI prompts (daily plan, task breakdown, weekly review), and set one privacy rule.'
      ],
      framework: {
        name: 'Verdara S.M.A.R.T. Stack Rule',
        steps: [
          '1. Simple stack: one calendar, one task list, one notes system.',
          '2. Make AI assist: planning, summaries, task breakdown, drafts.',
          '3. Assign priorities yourself (top 3 + MIT).',
          '4. Review weekly: keep what works, remove tool noise.',
          '5. Tighten boundaries: privacy, notifications, focus time.'
        ],
        matrix: 'Tool Value vs. Tool Overhead: Keep high-value/low-overhead tools; drop high-overhead/low-value tools.'
      },
      caseStudy: {
        company: 'Early professional using 8 productivity apps (realistic scenario)',
        challenge: 'Spent more time managing tools than doing work.',
        intervention: 'Applied S.M.A.R.T.: one calendar, one task app, one notes app; used AI for planning and summaries only.',
        outcome: 'Reduced planning friction and improved daily task completion within 2 weeks.',
        lesson: 'A simple system used daily beats a complex system used never.'
      },
      terms: ['Tool Overload', 'AI Assistant', 'Task Breakdown', 'Simple Stack', 'Weekly Review', 'Digital Boundaries', 'Tool ROI'],
      analogy: 'Productivity tools are like kitchen knives — a few good ones work better than a cluttered drawer.',
      takeaway: 'Use fewer tools better. Let AI assist, not control.',
      formulaOrMetric: 'Tool ROI = Time Saved by Tool - Time Spent Managing Tool',
      commonMistakes: [
        'Using too many apps with no system.',
        'Letting AI decide priorities.',
        'Pasting sensitive data into tools.',
        'Spending more time organizing than executing.'
      ],
      practiceDrill: {
        title: 'Simple Stack Setup Drill',
        steps: [
          'Step 1: Choose 1 calendar, 1 task list, 1 notes place.',
          'Step 2: Move tomorrow’s MIT and 2 tasks into task list.',
          'Step 3: Use one AI prompt: “Break this task into 5 small steps.”',
          'Step 4: Set notification limits for focus block.',
          'Step 5: Write one privacy rule (what not to paste).'
        ]
      },
      quickTemplate: {
        title: 'AI Daily Planning Prompt (Reusable)',
        content: 'You are my productivity assistant.\nContext: I am a [student/fresher/professional]. Tomorrow I have [time available].\nMy goals: [goal 1], [goal 2], [goal 3].\nTasks: [list tasks].\nConstraints: [class/office/energy limits].\n\nPlease:\n1) Pick my 1 MIT and 2 support tasks.\n2) Create a realistic time-block plan with buffers.\n3) Break MIT into 5 small steps.\n4) Suggest one distraction to remove.\nKeep plan simple and practical.'
      },
      selfAudit: {
        prompt: 'Is my tool stack helping me execute or creating noise?',
        checklist: [
          'I use a simple stack (calendar/task/notes).',
          'AI saves me time on planning/breakdown.',
          'I set priorities myself.',
          'I have privacy/focus boundaries.',
          'I removed at least one low-value tool/habit.'
        ]
      }
    },
    {
      title: 'Capstone: Personal Execution System',
      definition: 'The capstone proves self-management by building and running a real personal execution system for 14 days with measurable results.',
      deepTheory: [
        'Core concept: Self-management becomes real when it survives normal life — classes, work, mood swings, and distractions. A capstone tests your system in real conditions.',
        'A strong execution system is simple: weekly top 3, daily MIT, 1-2 focus blocks, habit tracker, and weekly review. Consistency beats intensity.',
        'Missed plans are feedback, not failure. If you miss, diagnose cause (too big, wrong time, no cue, distraction) and tweak the system. No shame, just adjustment.',
        'Measurement makes progress visible: completion rate, focus score, consistency rate. What gets measured gets improved.',
        'How to apply today: Set up your R.U.N. system now and start a 14-day sprint on one real goal (exam prep, portfolio, fitness, project, internship tasks).'
      ],
      framework: {
        name: 'Verdara R.U.N. Execution Capstone',
        steps: [
          '1. Ready system: weekly top 3, daily MIT, 1-2 focus blocks, habit tracker.',
          '2. Use for 14 days on one real goal (minimum version allowed on bad days).',
          '3. Note results: completion %, focus score, consistency %, lessons, next tweak.'
        ],
        matrix: 'Consistency vs. Intensity: Consistent moderate effort beats intense bursts followed by burnout.'
      },
      caseStudy: {
        company: 'Student preparing for exams (realistic scenario)',
        challenge: 'Had motivation but no consistent system.',
        intervention: 'Built R.U.N. system: weekly top 3, daily MIT, two 45-min focus blocks, Sunday review for 14 days.',
        outcome: 'Improved task completion to 80%+ and reduced last-minute panic.',
        lesson: 'A simple system you run beats a perfect system you quit.'
      },
      terms: ['Execution System', 'MIT', 'Focus Block', 'Habit Tracker', 'Weekly Review', 'Consistency Rate', 'Completion Rate'],
      analogy: 'An execution system is like a personal operating system — it runs your day even when mood is low.',
      takeaway: 'Build a simple system. Run it. Review it. Improve it.',
      formulaOrMetric: 'Execution System Score = (Completion Rate + Focus Score + Consistency Rate) / 3',
      commonMistakes: [
        'Building a perfect system but not running it.',
        'Planning too many tasks per day.',
        'Quitting after one missed day.',
        'No weekly review.'
      ],
      practiceDrill: {
        title: '14-Day Sprint Setup (Start Now)',
        steps: [
          'Step 1: Choose one real 14-day goal.',
          'Step 2: Write weekly top 3 outcomes.',
          'Step 3: Set daily MIT + 2 focus blocks.',
          'Step 4: Create 14-day tracker and weekly review time.',
          'Step 5: Start Day 1 today with minimum version.'
        ]
      },
      quickTemplate: {
        title: 'Execution System Scorecard',
        content: '14-Day Goal: ____\nWeekly Top 3: 1) ____ 2) ____ 3) ____\nDaily MIT rule: ____\nFocus blocks: ____ and ____\nHabit/minimum version: ____\n\nDay 1-14 tracker: [ ] [ ] [ ] [ ] [ ] [ ] [ ] [ ] [ ] [ ] [ ] [ ] [ ] [ ]\n\nEnd of sprint:\nCompletion rate: ____%\nFocus score avg: ____%\nConsistency rate: ____%\nExecution System Score: ____\nWhat worked: ____\nWhat to fix next: ____'
      },
      selfAudit: {
        prompt: 'Did I run a real execution system for 14 days?',
        checklist: [
          'I set weekly top 3 and daily MIT.',
          'I used at least 1 focus block on most days.',
          'I tracked consistency without guilt.',
          'I did a weekly review and adjusted.',
          'I can show my scorecard/results.'
        ]
      }
    }
  ],
  'ai era communication collaboration': [
    {
      title: 'Communication Foundations: Message, Meaning & Clarity',
      definition: 'Effective communication is the skill of sending a message so the receiver understands the meaning, intent, and next action with minimum confusion.',
      deepTheory: [
        'Core concept: Communication is not just speaking or typing — it is successful understanding. A message is complete only when the other person knows what you mean and what to do next. The communication loop includes sender, message, channel, receiver, feedback, and noise.',
        'Real-life example (13-25): A class representative says "project work soon" in a group chat and everyone assumes different deadlines. A fresher tells a manager "I am working on it" but gives no date or blocker. Same effort, poor clarity, avoidable stress.',
        'Why this matters: In school, college, internships, and office, most problems are not talent problems but clarity problems. Clear communication reduces rework, conflict, delay, and embarrassment. It also builds trust fast.',
        'Common mistake: People design messages from their own head ("I know what I mean") instead of the receiver’s reality. They also use wrong channel/tone — long voice note for urgent update, emotional text for serious issue, or vague "ok" with no action.',
        'How to apply today: Before sending any message, run Verdara 7C+1: one main point, simple words, facts, full details, respectful tone, right channel. End with a clear next action and owner.'
      ],
      framework: {
        name: 'Verdara 7C+1 Message Frame',
        steps: [
          '1. Clear & Concise: one main point, simple words, no extra noise.',
          '2. Concrete & Correct: facts, examples, names, dates, no confusion.',
          '3. Coherent & Complete: logical order and all key details (who/what/when/where).',
          '4. Courteous + Context: respectful tone, right channel, audience-aware wording.'
        ],
        matrix: 'Clarity vs. Empathy: high clarity + high empathy = trusted communication; high clarity + low empathy = harsh; low clarity + high empathy = confusing.'
      },
      caseStudy: {
        company: 'College club project team (realistic scenario)',
        challenge: 'Team missed deadline because instructions were shared as scattered voice notes and no owner was assigned.',
        intervention: 'Team lead used 7C+1: one written update with goal, tasks, owners, deadline, and check-in time in the right channel.',
        outcome: 'Next event task completion improved and last-minute confusion dropped within one week.',
        lesson: 'Clear structure turns group effort into coordinated execution.'
      },
      terms: ['Sender-Receiver Loop', 'Feedback', 'Noise', 'Channel', 'Audience', 'Call to Action', 'Context'],
      analogy: 'Communication is like a GPS instruction — if it is unclear, everyone takes a different turn.',
      takeaway: 'Design your message for understanding, not just for speaking.',
      formulaOrMetric: 'Communication Clarity Score = Message Understood + Action Taken + Rework Avoided',
      commonMistakes: [
        'Giving too much information with no main point.',
        'Assuming the receiver knows the context.',
        'Using wrong channel (voice note when written summary needed).',
        'No clear next action, owner, or deadline.'
      ],
      practiceDrill: {
        title: 'Confusing-to-Clear Rewrite Drill (10 minutes)',
        steps: [
          'Step 1: Pick one confusing message you sent/received recently.',
          'Step 2: Identify the missing 7C+1 elements (context, owner, deadline, etc.).',
          'Step 3: Rewrite it in 4-6 lines with one main point.',
          'Step 4: Add next action + owner + deadline/time.',
          'Step 5: Read it as the receiver — can they act without asking a follow-up?'
        ]
      },
      quickTemplate: {
        title: '7C+1 Clear Message Template',
        content: 'Context: ____\nMain point: ____\nKey details (what/when/where): ____\nOwner: ____  Deadline: ____\nNext action: ____\nTone check: respectful + clear [Y/N]'
      },
      selfAudit: {
        prompt: 'After I speak or write, do people know exactly what to do next?',
        checklist: [
          'I stated one main point clearly.',
          'I included key facts (who/what/when).',
          'I chose the right channel and tone.',
          'I added next action/owner/deadline.',
          'I asked for or checked feedback.'
        ]
      }
    },
    {
      title: 'Active Listening & Empathy',
      definition: 'Active listening is the skill of fully understanding what someone means and feels before responding, so conversations build trust instead of confusion.',
      deepTheory: [
        'Core concept: Listening is not waiting for your turn to speak. Hearing catches words; active listening catches meaning, emotion, and context. It uses attention, paraphrase, questions, and confirmation.',
        'Real-life example (13-25): In a group project, one member says "I’ll try" and others assume yes — deadline is missed. A good listener asks, "When can you confirm?" In office, a manager explains a task and a fresher says "yes" but missed one key detail.',
        'Why this matters: Listening prevents mistakes, improves relationships, and makes people feel respected. In interviews and teamwork, good listeners ask better questions and give better answers.',
        'Common mistake: Interrupting, giving advice too quickly, checking phone, or listening only to reply. Another mistake is fake listening — nodding but not confirming understanding.',
        'How to apply today: In your next conversation, use H.E.A.R.: hold attention, echo key point in your words, ask one clarifying question, then respond. Summarize the next step.'
      ],
      framework: {
        name: 'Verdara H.E.A.R. Listening Method',
        steps: [
          '1. Hold attention: pause distractions, listen without interrupting.',
          '2. Echo key point: paraphrase in your own words ("So you mean...").',
          '3. Ask: ask one clarifying question (deadline, priority, expectation).',
          '4. Respond with empathy: acknowledge feeling/context, then give your point/next step.'
        ],
        matrix: 'Understanding vs. Response Speed: high understanding + thoughtful response = trust; fast response + low understanding = mistakes.'
      },
      caseStudy: {
        company: 'Intern receiving task from manager (realistic scenario)',
        challenge: 'Intern kept redoing work because they misunderstood instructions but didn’t clarify.',
        intervention: 'Used H.E.A.R.: paraphrased task, asked 2 clarifying questions, confirmed deadline and format in one message.',
        outcome: 'Rework reduced and manager trust improved in the next two assignments.',
        lesson: 'Listening carefully saves more time than working fast in the wrong direction.'
      },
      terms: ['Active Listening', 'Paraphrase', 'Empathy', 'Clarifying Question', 'Non-verbal Cues', 'Confirmation', 'Psychological Safety'],
      analogy: 'Listening is like reading a map before driving — if you guess, you waste fuel.',
      takeaway: 'Understand first. Respond second.',
      formulaOrMetric: 'Listening Quality = Accurate Summary + Right Question + Correct Action Taken',
      commonMistakes: [
        'Interrupting before the person finishes.',
        'Planning your reply instead of listening.',
        'Assuming meaning without confirming.',
        'Ignoring tone/body language cues.'
      ],
      practiceDrill: {
        title: '2-Minute Listen-and-Summarize Drill',
        steps: [
          'Step 1: Ask someone to speak for 60 seconds about a problem/plan.',
          'Step 2: Do not interrupt. Note key words only.',
          'Step 3: Paraphrase in 2-3 lines: "So your main point is..."',
          'Step 4: Ask one clarifying question.',
          'Step 5: Confirm next step/action.'
        ]
      },
      quickTemplate: {
        title: 'Active Listening Script',
        content: 'Paraphrase: "So what I understand is ____."\nClarify: "Just to confirm, do you mean ____?"\nEmpathy: "I can see why that matters / feels difficult."\nNext step: "So the next action is ____, and I will ____ by ____."'
      },
      selfAudit: {
        prompt: 'Did I listen to understand or just to reply?',
        checklist: [
          'I gave full attention (no phone/multitasking).',
          'I paraphrased the key point.',
          'I asked at least one clarifying question.',
          'I noticed tone/emotion/context.',
          'I confirmed the next action.'
        ]
      }
    },
    {
      title: 'Public Speaking & Confident Voice',
      definition: 'Public speaking is the trainable skill of delivering a clear message with structure, voice control, and confident presence so people can understand and trust you.',
      deepTheory: [
        'Core concept: Public speaking is not for “born speakers” only. It is a structured performance skill: clear message, simple structure, practice, and body/voice control. Confidence grows through reps.',
        'Real-life example (13-25): A student knows the answer but speaks too fast and unclearly in class. A fresher gives a project update but has no structure, so the team gets confused. A 60-second structured talk can change both outcomes.',
        'Why this matters: Speaking clearly improves class participation, viva, interviews, meetings, and leadership. People judge clarity and confidence quickly; structure helps your ideas land.',
        'Common mistake: Trying to memorize every word, speaking too fast, no pauses, no eye contact, or starting without a clear point. Another mistake is overloading slides/notes with too much information.',
        'How to apply today: Use S.P.E.A.K. for a 60-90 second talk. Practice once silently, once aloud, once with timer. Record yourself and improve one thing: pace, pause, or clarity.'
      ],
      framework: {
        name: 'Verdara S.P.E.A.K. Presence Method',
        steps: [
          '1. Structure: Hook, Point, Example/Evidence, Action/Close.',
          '2. Prepare: know audience, key message, and 3 supporting points.',
          '3. Express voice: control pace, pause, volume, and clarity.',
          '4. Anchor body: posture, eye contact, hand gestures, calm breathing.',
          '5. Keep close strong: end with clear takeaway/call to action.'
        ],
        matrix: 'Message Clarity vs. Delivery Presence: clear message + calm presence = influence; unclear message + high energy = noise.'
      },
      caseStudy: {
        company: 'Student giving 60-second class introduction (realistic scenario)',
        challenge: 'Spoke too fast, forgot key points, and lost confidence mid-way.',
        intervention: 'Used S.P.E.A.K.: wrote 4-line structure, practiced with timer 5 times, added pauses and one example.',
        outcome: 'Delivered a clear 60-second intro with better pace and confidence in next presentation.',
        lesson: 'Structure reduces fear because your brain knows the next step.'
      },
      terms: ['Hook', 'Pace', 'Pause', 'Body Language', 'Eye Contact', 'Call to Action', 'Stage Presence'],
      analogy: 'A good speech is like a good reel — strong hook, clear point, clean finish.',
      takeaway: 'Don’t perform. Communicate clearly with structure and practice.',
      formulaOrMetric: 'Speaking Clarity Score = Structure (1-5) + Voice (1-5) + Body (1-5) + Audience Understanding (1-5)',
      commonMistakes: [
        'Speaking too fast without pauses.',
        'No structure (random thoughts).',
        'Memorizing word-by-word and freezing.',
        'Looking at floor/phone/slides only.'
      ],
      practiceDrill: {
        title: '60-Second Daily Talk Drill',
        steps: [
          'Step 1: Pick a topic (my goal, one skill, one lesson learned).',
          'Step 2: Write 4 lines: Hook, Point, Example, Close.',
          'Step 3: Practice once aloud with timer (60 sec).',
          'Step 4: Record and check pace/pauses/fillers.',
          'Step 5: Repeat once with one improvement.'
        ]
      },
      quickTemplate: {
        title: '60-Second Talk Script (S.P.E.A.K.)',
        content: 'Hook (1 line): ____\nPoint (1 line): Today I want to share ____\nExample (2-3 lines): For example, ____\nClose (1 line): So my key takeaway / request is ____'
      },
      selfAudit: {
        prompt: 'Can I deliver a clear 60-second message under mild pressure?',
        checklist: [
          'I used a clear structure (hook-point-example-close).',
          'I controlled pace and used pauses.',
          'My body language looked open and steady.',
          'I stayed within time.',
          'My audience could repeat my main point.'
        ]
      }
    },
    {
      title: 'Team Collaboration & Group Work',
      definition: 'Collaboration is the skill of working with others through clear roles, shared expectations, respectful feedback, and reliable updates.',
      deepTheory: [
        'Core concept: Good teams do not run on talent alone; they run on clarity. Most group conflicts come from unclear roles, vague deadlines, and silent assumptions. Collaboration means making work visible and easy for others.',
        'Real-life example (13-25): In a college project, four people say "I’ll do something" and nobody owns the presentation. In an internship, two people duplicate work while one critical task is missed. A simple role-and-update system prevents this.',
        'Why this matters: Schools, companies, and startups all hire for collaboration. People who communicate progress, handle feedback, and support team outcomes become trusted quickly.',
        'Common mistake: Avoiding conflict, not asking for help, doing everything alone, or blaming others publicly. Another mistake is "busy" activity with no clear ownership.',
        'How to apply today: For any group task, use T.E.A.M. Sync: define target/roles, set expectations, align with short updates, and manage feedback/conflict early.'
      ],
      framework: {
        name: 'Verdara T.E.A.M. Sync Method',
        steps: [
          '1. Target & roles: define goal and who owns what.',
          '2. Expectations: deadline, quality standard, and check-in time.',
          '3. Align updates: share short progress/blocker updates.',
          '4. Manage feedback/conflict: address issues early with respect and facts.'
        ],
        matrix: 'Ownership vs. Communication: high ownership + high communication = reliable team; high ownership + low communication = silos; low ownership + high communication = noise.'
      },
      caseStudy: {
        company: 'College team preparing presentation (realistic scenario)',
        challenge: 'Work was duplicated, one section missing, and members blamed each other near deadline.',
        intervention: 'Used T.E.A.M. Sync: one shared task list, clear owners, 24-hour check-in, blocker updates.',
        outcome: 'Presentation completed on time with fewer last-minute conflicts.',
        lesson: 'Teams work better when ownership and updates are visible.'
      },
      terms: ['Ownership', 'Stakeholder Update', 'Async Update', 'Feedback', 'Blocker', 'Alignment', 'Accountability'],
      analogy: 'A team without roles is like a relay race where nobody knows who holds the baton.',
      takeaway: 'Make roles, deadlines, and updates visible.',
      formulaOrMetric: 'Team Reliability = Tasks Owned + On-Time Updates + Blockers Raised Early',
      commonMistakes: [
        'No clear owner for tasks.',
        'Assuming everyone understood the plan.',
        'Hiding blockers until deadline.',
        'Giving feedback as personal attack.'
      ],
      practiceDrill: {
        title: 'Team Sync Setup Drill (10 minutes)',
        steps: [
          'Step 1: Write the team goal in one line.',
          'Step 2: List tasks with owner and deadline.',
          'Step 3: Set one check-in time/channel.',
          'Step 4: Write one blocker-update format.',
          'Step 5: Agree on how feedback will be given (fact + impact + request).'
        ]
      },
      quickTemplate: {
        title: 'Team Update Template',
        content: 'Project/Goal: ____\nMy role: ____\nDone: ____\nIn progress: ____\nBlocker: ____\nNeed from team: ____\nNext update: ____ (time)'
      },
      selfAudit: {
        prompt: 'Do I make teamwork easier or harder for others?',
        checklist: [
          'I know my role and deadline.',
          'I share progress before being chased.',
          'I raise blockers early.',
          'I give/receive feedback respectfully.',
          'I confirm decisions in writing.'
        ]
      }
    },
    {
      title: 'Professional Conversations: Email, Meeting & Interview',
      definition: 'Professional conversation is the ability to communicate clearly and respectfully in high-stakes situations like introductions, meetings, interviews, and requests for help.',
      deepTheory: [
        'Core concept: Professional communication is not fancy English. It is clear, respectful, structured communication that helps others understand your point quickly. Context decides tone: friend, teacher, recruiter, manager, client.',
        'Real-life example (13-25): A student says "I need job" in DM vs "I’m a final-year BCA student interested in frontend internship; may I share my portfolio?" The second gets responses. In meetings, a clear 30-second update builds credibility.',
        'Why this matters: Interviews, internships, office meetings, and client calls all depend on structured communication. You may have skill, but you must be able to explain it and ask clearly.',
        'Common mistake: Speaking too much without point, being too vague, not preparing questions, or using casual tone in formal context. Another mistake is not closing with next step.',
        'How to apply today: Use M.E.E.T. for any professional conversation. Prepare your purpose, key point, and one question. End with next step/follow-up.'
      ],
      framework: {
        name: 'Verdara M.E.E.T. Pro Conversation Method',
        steps: [
          '1. Make purpose clear: why you are speaking/writing.',
          '2. Express key point: structured intro/update/answer in simple words.',
          '3. Engage: ask smart question or clarify expectation.',
          '4. End with next step: owner, deadline, or follow-up.',
          '5. Track: send short summary when needed.'
        ],
        matrix: 'Clarity vs. Professional Tone: clear + respectful = credible; casual + unclear = risky; formal + unclear = confusing.'
      },
      caseStudy: {
        company: 'Fresher in internship interview + first team meeting (realistic scenario)',
        challenge: 'Gave long answers in interview and unclear updates in meeting.',
        intervention: 'Used M.E.E.T.: prepared 45-second intro, 3-line project update, and one clarifying question; ended with next step.',
        outcome: 'Communication became sharper and received positive mentor feedback on clarity.',
        lesson: 'Professional presence comes from prepared structure, not complicated vocabulary.'
      },
      terms: ['Elevator Intro', 'Stakeholder Update', 'Meeting Etiquette', 'Clarifying Question', 'Follow-up', 'Professional Tone', 'Call to Action'],
      analogy: 'A professional conversation is like a good elevator ride — short, clear, and gets to the right floor.',
      takeaway: 'Be clear, respectful, and specific about the next step.',
      formulaOrMetric: 'Conversation Effectiveness = Purpose Clear + Message Structured + Next Step Confirmed',
      commonMistakes: [
        'No clear purpose or opening.',
        'Long rambling answers.',
        'Not asking questions/clarifications.',
        'Ending without next step or follow-up.'
      ],
      practiceDrill: {
        title: 'Professional Conversation Drill (15 minutes)',
        steps: [
          'Step 1: Write a 45-second self-intro (who you are, skill, goal).',
          'Step 2: Write a 3-line meeting update (done/in-progress/next).',
          'Step 3: Write one polite clarification request.',
          'Step 4: Practice aloud with timer.',
          'Step 5: End each with a clear next step.'
        ]
      },
      quickTemplate: {
        title: 'M.E.E.T. Scripts Pack',
        content: '45-sec Intro:\n"Hi, I’m ____. I’m currently learning/working on ____. I’m good at ____, and I’m looking for ____."\n\nMeeting Update:\n"Done: ____. In progress: ____. Blocker/need: ____. Next step by ____."\n\nClarification Request:\n"Thanks for the update. Just to confirm, should I prioritize ____ or ____? I can deliver by ____."'
      },
      selfAudit: {
        prompt: 'Can I communicate professionally in interviews, meetings, and messages?',
        checklist: [
          'I can introduce myself in 45-60 seconds.',
          'I can give a clear 3-line update.',
          'I ask relevant clarifying questions.',
          'I use respectful tone for context.',
          'I close with next step/follow-up.'
        ]
      }
    },
    {
      title: 'Difficult Conversations & Conflict Resolution',
      definition: 'Difficult conversations are handled well when you address issues early using facts, respect, and clear requests instead of blame or silence.',
      deepTheory: [
        'Core concept: Conflict is normal in teams, families, and workplaces. The problem is not conflict; the problem is avoidance or aggression. Mature communication focuses on behavior and impact, not personal attack.',
        'Real-life example (13-25): A teammate misses deadlines repeatedly. Silence creates resentment; shouting creates defense. A calm fact-impact-request conversation can reset expectations while protecting the relationship.',
        'Why this matters: People who can handle difficult conversations are trusted as leaders. This skill prevents small issues from becoming big drama, missed deadlines, or broken relationships.',
        'Common mistake: Using "you always/never", blaming publicly, delaying too long, or apologizing without changing behavior. Another mistake is winning the argument but losing trust.',
        'How to apply today: Use R.E.S.O.L.V.E. Prepare facts, speak calmly, state impact, propose solution, listen to the other side, and confirm agreement in writing.'
      ],
      framework: {
        name: 'Verdara R.E.S.O.L.V.E. Method',
        steps: [
          '1. Recognize issue early (don’t store resentment).',
          '2. Explain facts (specific behavior/time, no labels).',
          '3. State impact (on work/team/feeling).',
          '4. Offer solution/request clearly.',
          '5. Listen to their view and constraints.',
          '6. Validate agreement (who/what/when).',
          '7. Ensure follow-up/check-in.'
        ],
        matrix: 'Assertiveness vs. Respect: high assertiveness + high respect = healthy resolution; high assertiveness + low respect = aggression; low assertiveness + high respect = avoidance.'
      },
      caseStudy: {
        company: 'Intern team handling missed deadline (realistic scenario)',
        challenge: 'One member kept missing tasks; others stayed silent and resentment grew.',
        intervention: 'Used R.E.S.O.L.V.E.: discussed facts and impact privately, asked about constraints, agreed on new deadline and daily check-in.',
        outcome: 'Task delivery stabilized and team relationship recovered within two weeks.',
        lesson: 'Avoided conversations become expensive conflicts.'
      },
      terms: ['Assertiveness', 'Conflict Resolution', 'Fact vs Judgment', 'Boundary', 'Repair', 'Agreement', 'Follow-up'],
      analogy: 'A difficult conversation is like removing a thorn early — small pain now prevents big infection later.',
      takeaway: 'Be firm on facts and respectful with people.',
      formulaOrMetric: 'Conflict Resolution Speed = Time to Raise Issue + Clarity of Agreement + Follow-through Rate',
      commonMistakes: [
        'Attacking person instead of issue.',
        'Using vague complaints ("you never help").',
        'Avoiding conversation until explosion.',
        'No clear agreement/follow-up.'
      ],
      practiceDrill: {
        title: 'Difficult Conversation Role-Play',
        steps: [
          'Step 1: Write fact, impact, and request in 3 lines.',
          'Step 2: Practice saying it calmly in 30-45 seconds.',
          'Step 3: Anticipate other person’s view and prepare one question.',
          'Step 4: End with a clear agreement (who/what/when).',
          'Step 5: Send a short written follow-up summary.'
        ]
      },
      quickTemplate: {
        title: 'R.E.S.O.L.V.E. Script',
        content: 'Recognize/Fact: "When ____ happened..." (specific fact)\nImpact: "It affected ____."\nRequest/Offer: "Can we agree to ____?"\nListen: "What’s your view / what’s blocking this?"\nAgreement: "So we agreed that ____ will do ____ by ____."\nFollow-up: "Let’s check in on ____."'
      },
      selfAudit: {
        prompt: 'Can I handle a difficult conversation without blame or avoidance?',
        checklist: [
          'I used facts, not labels.',
          'I stated impact clearly.',
          'I made a respectful request.',
          'I listened to the other side.',
          'I confirmed agreement and follow-up.'
        ]
      }
    },
    {
      title: 'AI-Era Communication: Human + AI',
      definition: 'AI-era communication means using AI to draft, practice, and improve messages while humans keep authenticity, context, empathy, and accountability.',
      deepTheory: [
        'Core concept (AI-Era layer): AI can help with speed, but communication still needs human judgment. AI karega kya: draft, rewrite tone, shorten/expand, suggest structure, role-play practice, give feedback. Insaan karega kya: decide goal, choose context, add real facts, keep authentic voice, take responsibility.',
        'Real-life example (13-25): A student uses AI to draft a scholarship email but forgets to add personal details and deadline context — message looks generic. A fresher uses AI to practice interview answers but memorizes robotically. Best use: AI drafts, human personalizes and verifies.',
        'Risk kya: robotic/over-polished tone, wrong facts, missing context, privacy leak (sharing personal/sensitive data), and sounding fake. In communication, fake-sounding messages reduce trust.',
        'Best prompt/workflow kya: give AI role + audience + goal + context + tone + length + must-include facts. Ask for 2 versions. Then do human edit for truth, clarity, and your voice. Use AI for rehearsal (interview/speech feedback).',
        'Quality check kaise karein: fact-check names/dates/numbers, remove sensitive data, read aloud for natural voice, check tone for audience, and confirm next action. Never send AI output blindly.'
      ],
      framework: {
        name: 'Verdara V.O.I.C.E. AI-Era Method',
        steps: [
          '1. Verify goal & audience: what outcome do you want and who will read/hear it?',
          '2. Own your core message: your facts, intent, and boundary (human part).',
          '3. Instruct AI clearly: role, context, tone, length, format, must-include points.',
          '4. Check facts/tone/risk: accuracy, privacy, overclaim, robotic wording.',
          '5. Edit in your human voice: personalize, simplify, and add final next step.'
        ],
        matrix: 'AI Speed vs. Human Trust: high AI speed + high human authenticity = powerful communication; high AI speed + low authenticity = fake/noisy.'
      },
      caseStudy: {
        company: 'Student applying for internship (realistic scenario)',
        challenge: 'Sent AI-written emails that sounded generic and got no replies.',
        intervention: 'Used V.O.I.C.E.: gave AI context, generated 2 drafts, added real project proof, checked tone, and personalized opening/close.',
        outcome: 'Replies improved because messages felt clear, specific, and human.',
        lesson: 'AI can polish your message, but your real context creates trust.'
      },
      terms: ['Prompt', 'Tone', 'Authentic Voice', 'Context', 'Hallucination Risk', 'Privacy', 'Human-in-the-loop'],
      analogy: 'AI in communication is like autocorrect for a speech — helpful, but you must still mean what you say.',
      takeaway: 'Use AI for speed and practice. Use your human voice for trust.',
      formulaOrMetric: 'AI Communication Quality = Clarity + Authenticity + Accuracy + Privacy Safety',
      commonMistakes: [
        'Sending AI draft without personalizing.',
        'Using robotic or over-formal tone.',
        'Not fact-checking details.',
        'Sharing private/sensitive information in prompts.'
      ],
      practiceDrill: {
        title: 'AI Message Upgrade Drill',
        steps: [
          'Step 1: Write your own rough message first (3-5 lines).',
          'Step 2: Ask AI for 2 versions (formal/friendly) using V.O.I.C.E. prompt.',
          'Step 3: Check facts, tone, and remove sensitive info.',
          'Step 4: Add one real personal detail/proof.',
          'Step 5: Read aloud and send the human-edited final version.'
        ]
      },
      quickTemplate: {
        title: 'V.O.I.C.E. Prompt (Reusable)',
        content: 'Role: Act as a communication coach.\nAudience: ____ (teacher/recruiter/manager/client/team)\nGoal: ____\nContext (facts only): ____\nTone: ____ (respectful/confident/friendly/formal)\nLength: ____\nMust include: ____\nDo not include: sensitive/private data, fake claims.\n\nTask: Give 2 versions of this message. Then list what I should fact-check and how to make it sound more human.'
      },
      selfAudit: {
        prompt: 'Did I use AI to improve communication without losing my human voice?',
        checklist: [
          'I owned the goal, facts, and context.',
          'I used AI for draft/practice/feedback.',
          'I checked facts and tone.',
          'I removed sensitive/private data.',
          'The final message sounds like me and is clear.'
        ]
      }
    },
    {
      title: 'Capstone: Communication Portfolio & 30-Day Practice',
      definition: 'The capstone proves communication skill by building a real portfolio of messages, talks, and conflict scripts with feedback and a 30-day practice plan.',
      deepTheory: [
        'Core concept: Communication improves by visible practice, not by reading tips only. A portfolio turns skill into proof: intro, talk, email, team update, and conflict-resolution script.',
        'Real-life example (13-25): A student says “I have good communication skills” but cannot show evidence. Another student shows a 60-second intro video, one professional email, one meeting update, and feedback notes — much more credible.',
        'Why this matters: School, interviews, internships, and workplaces reward people who can communicate clearly under real conditions. A practice system builds confidence and consistency.',
        'Common mistake: Making one good speech and stopping. Another mistake: practicing without feedback. Improvement needs feedback loop and repetition.',
        'How to apply today: Build your S.H.I.N.E. portfolio. Collect 5 artifacts, get feedback from peer/mentor/tutor, score yourself, and run a 30-day practice plan.'
      ],
      framework: {
        name: 'Verdara S.H.I.N.E. Communication Capstone',
        steps: [
          '1. Showcase portfolio: 60-sec intro, 2-min talk, professional email, team update, conflict script.',
          '2. Hone with feedback: peer/mentor/tutor/AI practice feedback.',
          '3. Improve gaps: fix one clarity, one listening, one confidence issue.',
          '4. Narrate with confidence: deliver with structure and calm presence.',
          '5. Execute 30-day plan: daily micro-practice + weekly review.'
        ],
        matrix: 'Practice Frequency vs. Feedback Quality: high practice + high feedback = fast growth; high practice + no feedback = repeated mistakes.'
      },
      caseStudy: {
        company: 'College student preparing for internship (realistic scenario)',
        challenge: 'Had knowledge but struggled to express ideas in interviews and group discussions.',
        intervention: 'Built S.H.I.N.E. portfolio, practiced 10 minutes daily, used AI for rehearsal, and collected mentor feedback weekly for 30 days.',
        outcome: 'Clearer intro, better interview answers, and improved team update confidence.',
        lesson: 'Communication confidence is built through small repeated reps with feedback.'
      },
      terms: ['Portfolio', 'Feedback Loop', 'Self-Audit', 'Practice Plan', 'Communication Evidence', 'Presence', 'Reflection'],
      analogy: 'A communication portfolio is like a gym progress log — it shows real reps, not just intention.',
      takeaway: 'Build proof of communication. Practice, get feedback, improve.',
      formulaOrMetric: 'Communication Growth Score = (Clarity + Confidence + Listening + Collaboration + Professionalism) / 5',
      commonMistakes: [
        'No real artifacts, only claims.',
        'Practicing without feedback.',
        'Ignoring listening/collaboration and focusing only on speaking.',
        'No 30-day follow-through.'
      ],
      practiceDrill: {
        title: 'Build Your Communication Portfolio (Start Now)',
        steps: [
          'Step 1: Create 5 artifacts (intro, 2-min talk, email, team update, conflict script).',
          'Step 2: Deliver/practice one artifact today.',
          'Step 3: Get feedback from 1 person or AI coach (and verify).',
          'Step 4: Score yourself 1-5 on clarity/confidence/listening/collaboration/professionalism.',
          'Step 5: Schedule 10-minute daily practice for 30 days.'
        ]
      },
      quickTemplate: {
        title: '30-Day Communication Practice Scorecard',
        content: 'Goal: ____\nArtifacts:\n[ ] 60-sec intro\n[ ] 2-min talk\n[ ] Professional email\n[ ] Team update\n[ ] Conflict script\n\nWeek 1 focus: Clarity ____\nWeek 2 focus: Listening ____\nWeek 3 focus: Speaking/Presence ____\nWeek 4 focus: Professional + Conflict ____\n\nScore (1-5): Clarity __  Confidence __  Listening __  Collaboration __  Professionalism __\nFeedback notes: ____\nNext improvement: ____'
      },
      selfAudit: {
        prompt: 'Do I have real proof that my communication is improving?',
        checklist: [
          'I created 5 communication artifacts.',
          'I practiced with timer/real situation.',
          'I collected feedback and applied it.',
          'I improved at least one weak area.',
          'I have a 30-day practice plan.'
        ]
      }
    }
  ]
};
