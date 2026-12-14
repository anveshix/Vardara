import type { DeepNoteSection } from './subDomainRegistry';

export const PHASE2_DEEP_NOTES: Record<string, DeepNoteSection[]> = {
  'emotional intelligence self awareness': [
    {
      title: 'EQ Foundations: Emotions, Triggers & Self-Awareness',
      definition: 'Emotional intelligence is the ability to notice, understand, and manage your emotions and understand others so you can respond wisely in real-life situations.',
      deepTheory: [
        'Core concept: Emotions are signals, not enemies. Anger may signal a boundary crossed, fear may signal risk, shame may signal a value matters, and stress may signal overload. Emotional intelligence (EQ) starts with self-awareness: naming what you feel, why you feel it, and how it pushes your behavior.',
        'Real-life example (13-25): A student gets a low mark and snaps at a friend (anger hiding embarrassment). A fresher receives blunt feedback and shuts down instead of asking questions. A teen sees friends posting wins online and feels "I am behind" (comparison trigger). In each case, the emotion is real but the first reaction may not be useful.',
        'Why this matters: School, college, relationships, and workplaces all test emotional skills. People with strong EQ do not become emotionless — they become clear. They can pause, understand the signal, and choose a response that protects goals and relationships.',
        'Common mistake: Labeling emotions as "good/bad" and suppressing them, or letting emotions control actions. Another mistake is confusing feelings with facts ("I feel rejected, so I am useless"). Feelings are data; they need interpretation.',
        'How to apply today: Use the F.E.E.L. Scan when triggered. Write situation → emotion → intensity (1-10) → thought → behavior. This builds your trigger map and gives you control over the next response.'
      ],
      framework: {
        name: 'Verdara F.E.E.L. Scan',
        steps: [
          '1. Find trigger: what happened (fact, not story)?',
          '2. Examine emotion: name it (anger/fear/stress/shame/excitement) and rate 1-10.',
          '3. Evaluate thought: what story am I telling myself?',
          '4. Lead response: choose the next useful action (pause, ask, clarify, walk away, speak calmly).'
        ],
        matrix: 'Emotion Intensity vs. Response Control: high intensity + low control = reaction; high intensity + pause = wise response.'
      },
      caseStudy: {
        company: 'College student before presentation (realistic scenario)',
        challenge: 'Felt sudden anxiety and started avoiding practice, thinking "I will mess up anyway."',
        intervention: 'Used F.E.E.L. Scan: identified trigger (public speaking), named anxiety 8/10, spotted thought ("I will fail"), chose small response (practice 5 minutes + breathing).',
        outcome: 'Completed practice and delivered presentation with fewer avoidance loops.',
        lesson: 'When you name the emotion, you gain space to choose the action.'
      },
      terms: ['Emotional Intelligence', 'Self-Awareness', 'Trigger', 'Emotion Labeling', 'Intensity', 'Reaction', 'Response'],
      analogy: 'Emotions are like dashboard warning lights — ignore them and you crash, panic and you freeze; read them and you can drive safely.',
      takeaway: 'Name the feeling. Find the trigger. Choose the response.',
      formulaOrMetric: 'Self-Awareness Score = Triggers Identified + Emotions Named Accurately + Better Responses Chosen',
      commonMistakes: [
        'Suppressing emotions until they explode.',
        'Treating feelings as facts.',
        'Reacting instantly on high-intensity emotion.',
        'Not noticing physical signals (tight chest, fast heartbeat, clenched jaw).'
      ],
      practiceDrill: {
        title: 'Trigger Map Drill (10 minutes)',
        steps: [
          'Step 1: Recall one recent emotional moment (stress/anger/embarrassment).',
          'Step 2: Write the fact (what happened) without blame.',
          'Step 3: Name emotion and rate intensity 1-10.',
          'Step 4: Write the thought/story in your mind.',
          'Step 5: Write one better response you could try next time.'
        ]
      },
      quickTemplate: {
        title: 'F.E.E.L. Scan Journal',
        content: 'Situation (fact): ____\nEmotion: ____  Intensity (1-10): __\nTrigger: ____\nThought/story: ____\nBody signal: ____\nMy usual reaction: ____\nBetter response next time: ____'
      },
      selfAudit: {
        prompt: 'Can I notice my emotions before they control me?',
        checklist: [
          'I can name my emotion clearly.',
          'I can identify the trigger.',
          'I noticed body signals.',
          'I separated feeling from fact.',
          'I chose one better response.'
        ]
      }
    },
    {
      title: 'Self-Regulation: Respond, Don’t React',
      definition: 'Self-regulation is the ability to pause between trigger and action so you respond with control, values, and long-term thinking instead of impulse.',
      deepTheory: [
        'Core concept: The power is in the gap. A trigger creates an emotional spike; reaction is instant, response is chosen. Self-regulation does not mean "never feel angry" — it means anger does not get to drive the car.',
        'Real-life example (13-25): A student gets a rude comment in group chat and types a harsh reply immediately. A fresher gets critical feedback and argues in the meeting. Pausing 10 seconds, breathing, and drafting before sending can prevent damage.',
        'Why this matters: One impulsive message, tone, or decision can hurt trust, grades, interviews, and relationships. Regulation protects reputation and mental energy.',
        'Common mistake: Venting instantly on the same channel (reply/send/post). Another mistake: bottling up until explosion. Healthy regulation is not suppression; it is controlled expression at the right time.',
        'How to apply today: Use P.A.U.S.E. before replying in emotional moments. If intensity is above 7/10, delay action. Calm body first (breath/walk/water), then choose words.'
      ],
      framework: {
        name: 'Verdara P.A.U.S.E. Control Method',
        steps: [
          '1. Pause: stop for 10 seconds before speaking/sending.',
          '2. Assess intensity: rate emotion 1-10 (if 7+, delay).',
          '3. Understand options: react now, respond later, or ask/clarify.',
          '4. Step back: breathe, walk, drink water, or write draft privately.',
          '5. Execute wise response: use calm words aligned with your goal.'
        ],
        matrix: 'Emotion Intensity vs. Action Speed: high intensity + fast action = regret; high intensity + pause = control.'
      },
      caseStudy: {
        company: 'Fresher receiving harsh feedback (realistic scenario)',
        challenge: 'Wanted to defend immediately in meeting and send an emotional message after.',
        intervention: 'Used P.A.U.S.E.: paused, rated anger 8/10, drafted message privately, waited 20 minutes, then asked for specific improvement points.',
        outcome: 'Avoided conflict escalation and got useful feedback for improvement.',
        lesson: 'A delayed response can save relationships and reputation.'
      },
      terms: ['Self-Regulation', 'Impulse Control', 'Reaction', 'Response', 'Emotional Spike', 'Delay-Send', 'Reframing'],
      analogy: 'Self-regulation is like brakes in a car — speed is useful, but without brakes you crash.',
      takeaway: 'Pause first. Respond second.',
      formulaOrMetric: 'Response Control Rate = Paused Responses / Emotional Triggers',
      commonMistakes: [
        'Replying instantly while emotionally hot.',
        'Using “send” as emotional release.',
        'Suppressing and then exploding later.',
        'Making permanent decisions in temporary emotions.'
      ],
      practiceDrill: {
        title: '10-Second Pause Drill',
        steps: [
          'Step 1: Pick one trigger that usually makes you react (message, criticism, tease).',
          'Step 2: Set a rule: no reply for 10 seconds (or 10 minutes if intensity 7+).',
          'Step 3: Take 3 slow breaths and name the emotion.',
          'Step 4: Write draft response privately (not send).',
          'Step 5: Send only the version that matches your goal and values.'
        ]
      },
      quickTemplate: {
        title: 'P.A.U.S.E. Draft Sheet',
        content: 'Trigger: ____\nEmotion + intensity (1-10): ____\nMy impulsive reaction: ____\nWhy it would harm: ____\nWise response: ____\nSend now / delay till: ____'
      },
      selfAudit: {
        prompt: 'Did I create a gap between trigger and action today?',
        checklist: [
          'I paused before reacting.',
          'I rated my emotional intensity.',
          'I used a calm-down tool.',
          'I avoided impulsive send/say.',
          'My response matched my goal.'
        ]
      }
    },
    {
      title: 'Empathy & Perspective Taking',
      definition: 'Empathy is the ability to understand another person’s feelings and perspective without necessarily agreeing, so you can respond with respect and clarity.',
      deepTheory: [
        'Core concept: Empathy is not "agree with everyone" and not "feel sorry only". It is understanding: what is this person feeling, needing, and seeing? Perspective-taking reduces unnecessary conflict.',
        'Real-life example (13-25): A teammate misses a deadline. You assume laziness, but they were stuck and afraid to ask. A parent scolds about marks; underneath may be worry. Seeing perspective does not remove accountability, but it improves the conversation.',
        'Why this matters: Empathy improves friendships, teamwork, leadership, and customer/user understanding. In office and market, people trust those who make them feel understood.',
        'Common mistake: Jumping to judgment, giving advice too fast, or making it about yourself ("same happened to me..."). Another mistake is over-empathy without boundaries.',
        'How to apply today: Use S.E.E. before responding. Ask: What is the situation? What emotion may they feel? What do they need/expect? Then respond with both empathy and clarity.'
      ],
      framework: {
        name: 'Verdara S.E.E. Empathy Map',
        steps: [
          '1. Situation: what happened from their side (facts)?',
          '2. Emotion: what might they be feeling (stress/fear/frustration/pride)?',
          '3. Expectation/Need: what do they need (support, clarity, time, respect, solution)?',
          '4. Respond: acknowledge + ask/act with clear boundary or next step.'
        ],
        matrix: 'Empathy vs. Boundaries: high empathy + clear boundary = healthy support; high empathy + no boundary = burnout; low empathy + high control = conflict.'
      },
      caseStudy: {
        company: 'Group project conflict (realistic scenario)',
        challenge: 'One member was quiet and others labeled them "not interested".',
        intervention: 'Team lead used S.E.E.: asked privately, learned member was confused about task, clarified role and offered support.',
        outcome: 'Member contributed on time and team tension reduced.',
        lesson: 'Understanding perspective often reveals the real problem.'
      },
      terms: ['Empathy', 'Perspective Taking', 'Sympathy', 'Emotional Cue', 'Validation', 'Boundary', 'Compassion'],
      analogy: 'Empathy is like switching camera angle — same scene looks different, and you understand more.',
      takeaway: 'Understand first. Judge less. Respond clearly.',
      formulaOrMetric: 'Empathy Response Quality = Accurate Emotion Read + Respectful Response + Clear Next Step',
      commonMistakes: [
        'Assuming intent without asking.',
        'Listening to fix, not to understand.',
        'Confusing empathy with agreement.',
        'Carrying others’ emotions without boundaries.'
      ],
      practiceDrill: {
        title: 'Perspective Switch Drill',
        steps: [
          'Step 1: Pick one recent disagreement.',
          'Step 2: Write your view in 3 lines.',
          'Step 3: Write their possible situation/emotion/need using S.E.E.',
          'Step 4: Write one response that shows understanding + your boundary/request.',
          'Step 5: Practice saying it calmly.'
        ]
      },
      quickTemplate: {
        title: 'S.E.E. Response Script',
        content: 'Situation I see: ____\nYou might be feeling: ____\nYou may need/expect: ____\nI understand: "I can see that ____."\nMy boundary/request: "I also need ____."\nNext step: ____'
      },
      selfAudit: {
        prompt: 'Do I try to understand people before labeling them?',
        checklist: [
          'I considered the other person’s situation.',
          'I named possible emotion/need.',
          'I responded respectfully.',
          'I kept a clear boundary.',
          'I asked instead of assuming.'
        ]
      }
    },
    {
      title: 'Social Awareness & Relationship Skills',
      definition: 'Social awareness and relationship skills help you read people and situations accurately, build trust, and maintain healthy boundaries in social and professional life.',
      deepTheory: [
        'Core concept: Social intelligence is noticing context: what is appropriate here, how people are reacting, and what the relationship needs. It includes reading cues, respecting boundaries, and building trust through consistent behavior.',
        'Real-life example (13-25): A student jokes with friends but uses same joke with teacher — wrong context. A fresher messages manager at midnight for non-urgent issue. Another person borrows money/items and returns late repeatedly — trust drops. Small social choices shape reputation.',
        'Why this matters: Opportunities come through people. Trust is built by reliability, honesty, respect, and consistency. Good relationship skills reduce drama and increase support.',
        'Common mistake: Ignoring social cues, oversharing, people-pleasing, or trying to fit in by breaking your values. Another mistake is poor boundaries (always saying yes, then resentment).',
        'How to apply today: Use T.R.U.S.T. behavior code. Before acting, read the room: what is the relationship, context, and boundary? Keep promises small and consistent.'
      ],
      framework: {
        name: 'Verdara T.R.U.S.T. Behavior Code',
        steps: [
          '1. Truthful: be honest, no fake image or gossip.',
          '2. Reliable: do what you said, on time.',
          '3. Understanding: respect feelings and context.',
          '4. Safe boundaries: say yes/no clearly; respect others’ limits.',
          '5. Time/consistency: trust grows through repeated small actions.'
        ],
        matrix: 'Warmth vs. Boundaries: high warmth + clear boundaries = healthy relationships; high warmth + no boundaries = people-pleasing; low warmth + rigid control = distance.'
      },
      caseStudy: {
        company: 'First-year intern in team (realistic scenario)',
        challenge: 'Wanted to be liked, said yes to everything, missed deadlines, and felt stressed.',
        intervention: 'Used T.R.U.S.T.: communicated capacity honestly, set one boundary, delivered smaller commitments reliably.',
        outcome: 'Team trust improved because commitments became realistic and dependable.',
        lesson: 'Trust comes from consistency, not from saying yes to everything.'
      },
      terms: ['Social Cues', 'Boundaries', 'Trust', 'Reliability', 'Peer Pressure', 'Context', 'Reputation'],
      analogy: 'Relationships are like bank accounts — small deposits build trust, repeated broken promises create overdraft.',
      takeaway: 'Be kind, clear, and consistent.',
      formulaOrMetric: 'Trust Score = Promises Kept / Promises Made (with respect + boundaries)',
      commonMistakes: [
        'People-pleasing and overcommitting.',
        'Ignoring context and social cues.',
        'Breaking small promises repeatedly.',
        'Confusing closeness with no boundaries.'
      ],
      practiceDrill: {
        title: 'Trust & Boundary Drill',
        steps: [
          'Step 1: List one relationship you want to improve (friend/teacher/teammate).',
          'Step 2: Identify one trust deposit you can make this week.',
          'Step 3: Identify one boundary you need to communicate.',
          'Step 4: Write a clear yes/no message.',
          'Step 5: Follow through on the small promise.'
        ]
      },
      quickTemplate: {
        title: 'Boundary + Trust Script',
        content: 'Respectful yes:\n"Yes, I can do ____. I’ll share it by ____."\n\nRespectful no/boundary:\n"I can’t do ____ right now because ____. I can do ____ instead / by ____."\n\nTrust deposit:\nOne small promise I will keep this week: ____'
      },
      selfAudit: {
        prompt: 'Am I building trust with clear boundaries?',
        checklist: [
          'I keep small promises.',
          'I read context before acting/speaking.',
          'I can say no respectfully.',
          'I respect others’ boundaries.',
          'My behavior is consistent.'
        ]
      }
    },
    {
      title: 'Communication with Emotional Maturity',
      definition: 'Emotionally mature communication means expressing feelings, needs, and boundaries clearly without blame, drama, or avoidance.',
      deepTheory: [
        'Core concept: Mature communication is honest and respectful. It uses "I" statements, specific facts, and clear requests. The goal is not to win; the goal is to be understood and solve the issue.',
        'Real-life example (13-25): "You never listen!" creates defense. Better: "When I was speaking and got interrupted, I felt unheard. Can I finish my point, then I’ll listen to yours?" Same issue, different impact.',
        'Why this matters: Family conflicts, group projects, friendships, and workplace feedback all need emotional maturity. This skill prevents small misunderstandings from becoming personal fights.',
        'Common mistake: Blame, sarcasm, silent treatment, or over-apologizing without change. Another mistake is dumping emotions without making a request.',
        'How to apply today: Use C.A.R.E. frame. Stay calm, state fact and feeling with "I", make clear request, and show empathy/repair where needed.'
      ],
      framework: {
        name: 'Verdara C.A.R.E. Conversation Frame',
        steps: [
          '1. Calm tone: choose right time and regulate first.',
          '2. Assert "I" statement: fact + feeling + impact.',
          '3. Request clearly: what you need next.',
          '4. Empathize/Repair: listen, acknowledge, apologize/adjust if needed.'
        ],
        matrix: 'Honesty vs. Respect: high honesty + high respect = mature conversation; high honesty + low respect = attack; low honesty + high respect = avoidance.'
      },
      caseStudy: {
        company: 'Roommate/team conflict (realistic scenario)',
        challenge: 'Small issues piled up and resulted in passive-aggressive behavior.',
        intervention: 'Used C.A.R.E.: stated specific issue, shared impact calmly, requested change, listened to other side.',
        outcome: 'Issue resolved faster and relationship stayed respectful.',
        lesson: 'Clear, calm words prevent emotional buildup.'
      },
      terms: ['I-Statement', 'Assertion', 'Boundary', 'Feedback', 'Repair', 'Apology', 'Emotional Maturity'],
      analogy: 'Mature communication is like steering with both hands — one hand is honesty, other is respect.',
      takeaway: 'Say the truth with respect and a clear request.',
      formulaOrMetric: 'Mature Message Quality = Fact Clear + Feeling Owned + Request Specific + Respect Maintained',
      commonMistakes: [
        'Blaming with “you always/never”.',
        'Using sarcasm or silent treatment.',
        'Expressing emotion but no request.',
        'Apologizing without behavior change.'
      ],
      practiceDrill: {
        title: 'I-Statement Rewrite Drill',
        steps: [
          'Step 1: Write a blame sentence you might say in anger.',
          'Step 2: Rewrite as fact + “I felt…” + impact.',
          'Step 3: Add a clear request.',
          'Step 4: Add one empathy/repair line.',
          'Step 5: Say it aloud in calm tone.'
        ]
      },
      quickTemplate: {
        title: 'C.A.R.E. Script',
        content: 'Calm opening: "Can we talk for 2 minutes?"\nI-statement: "When ____, I felt ____ because ____."\nRequest: "I need/can we ____."\nEmpathy/Repair: "I understand ____. I’m sorry for ____. Next time I will ____."'
      },
      selfAudit: {
        prompt: 'Did I communicate honestly without attacking?',
        checklist: [
          'I used a calm tone.',
          'I stated fact and feeling clearly.',
          'I made a specific request.',
          'I listened without interrupting.',
          'I repaired where needed.'
        ]
      }
    },
    {
      title: 'Motivation, Resilience & Growth Mindset',
      definition: 'Resilience is the ability to recover from setbacks with learning and support; growth mindset keeps effort and strategy moving after failure.',
      deepTheory: [
        'Core concept: Motivation rises and falls. Resilient people do not rely on mood alone; they use meaning, routine, support, and small wins. Failure is feedback when you extract a lesson and adjust strategy.',
        'Real-life example (13-25): A student fails a test and thinks "I’m bad at this" (fixed story). A resilient response is "My method didn’t work; I need practice questions and doubt clearing." Same event, different future.',
        'Why this matters: 13-25 is full of comparison, rejection, exam pressure, and career uncertainty. Resilience protects mental health and progress.',
        'Common mistake: All-or-nothing thinking, harsh self-talk, comparing your day 1 to someone’s year 5, or quitting after one setback.',
        'How to apply today: Use R.I.S.E. after a setback. Recognize what happened, interpret with coach voice, take one small next step, and use encouragement/support.'
      ],
      framework: {
        name: 'Verdara R.I.S.E. Resilience Routine',
        steps: [
          '1. Recognize setback: state fact without self-label.',
          '2. Interpret with coach voice: what can I learn/control?',
          '3. Small next step: one action in 10-30 minutes.',
          '4. Encourage/support: track win, ask for help, return to routine.'
        ],
        matrix: 'Setback Intensity vs. Recovery Action: high setback + small action = resilience; high setback + no action = stuck loop.'
      },
      caseStudy: {
        company: 'Job applicant facing rejection (realistic scenario)',
        challenge: 'Got rejected after interview and stopped applying for two weeks.',
        intervention: 'Used R.I.S.E.: wrote facts, identified one skill gap, practiced answers 20 minutes/day, asked mentor for feedback.',
        outcome: 'Regained momentum and improved next interview performance.',
        lesson: 'Recovery speed matters more than never failing.'
      },
      terms: ['Resilience', 'Growth Mindset', 'Self-Talk', 'Intrinsic Motivation', 'Comparison Trap', 'Small Win', 'Recovery'],
      analogy: 'Resilience is like a rubber ball — it falls, but it bounces back with force.',
      takeaway: 'Fall. Learn. Adjust. Rise again.',
      formulaOrMetric: 'Recovery Speed = Time from Setback to Next Useful Action',
      commonMistakes: [
        'Turning one failure into identity ("I am failure").',
        'Comparing with others constantly.',
        'Waiting to feel confident before acting.',
        'Facing setbacks alone with no support.'
      ],
      practiceDrill: {
        title: 'Coach Voice Rewrite Drill',
        steps: [
          'Step 1: Write one harsh self-talk sentence.',
          'Step 2: Rewrite it as coach voice (fact + learning + next step).',
          'Step 3: Choose one 10-minute action.',
          'Step 4: Do it now.',
          'Step 5: Record the small win.'
        ]
      },
      quickTemplate: {
        title: 'R.I.S.E. Reset Card',
        content: 'Setback (fact): ____\nCritic voice: ____\nCoach voice: ____\nWhat I can control: ____\nSmall next step (10-30 min): ____\nSupport/person/resource: ____\nSmall win: ____'
      },
      selfAudit: {
        prompt: 'Do I recover from setbacks with learning and action?',
        checklist: [
          'I separated fact from self-judgment.',
          'I used coach voice.',
          'I took one small next step.',
          'I asked for support if needed.',
          'I tracked a small win.'
        ]
      }
    },
    {
      title: 'AI-Era EQ: Human Judgment, Digital Behavior & Boundaries',
      definition: 'AI-era emotional intelligence means managing digital triggers, using AI as a reflection aid, protecting privacy, and keeping human empathy and judgment in decisions.',
      deepTheory: [
        'Core concept (AI-Era layer): Digital life creates new emotional triggers — comparison, doomscrolling, instant outrage, FOMO, and online conflict. AI can help with reflection and practice, but it cannot replace human relationships, ethics, or professional mental-health support.',
        'AI karega kya: help you journal, reframe thoughts, role-play difficult conversations, summarize options, and suggest calm scripts. Insaan karega kya: decide values, set boundaries, feel empathy, take responsibility, and choose real-world action.',
        'Risk kya: over-sharing private feelings/data with AI tools, taking AI as therapy/medical authority, using AI to manipulate people, and losing real human connection. Also digital comparison can distort self-worth.',
        'Best prompt/workflow kya: give context (situation, emotion, goal) without sensitive personal identifiers; ask AI for 2-3 response options; choose the one aligned with your values; practice aloud; act in real life.',
        'Quality check kaise karein: remove private/sensitive details, check if advice is respectful and safe, avoid manipulation, confirm with trusted human when stakes are high, and never use AI output as medical/legal/therapy final authority.'
      ],
      framework: {
        name: 'Verdara P.A.C.E. Digital-EQ Method',
        steps: [
          '1. Pause before reacting/posting/sending.',
          '2. Assess trigger: comparison, anger, fear, FOMO, or stress?',
          '3. Check context/privacy: is this safe, true, and necessary to share?',
          '4. Engage human-first: choose respectful action; use AI only as reflection/practice aid.'
        ],
        matrix: 'Digital Speed vs. Emotional Wisdom: fast reaction + low awareness = regret; pause + human judgment = healthy digital behavior.'
      },
      caseStudy: {
        company: 'Student facing online comparison stress (realistic scenario)',
        challenge: 'Felt anxious after seeing peers’ achievements and started doomscrolling nightly.',
        intervention: 'Used P.A.C.E.: paused scrolling, identified comparison trigger, limited night use, used AI journaling prompt for reframing, talked to a friend/mentor.',
        outcome: 'Reduced late-night scrolling and returned focus to personal progress plan.',
        lesson: 'Digital EQ protects attention, mood, and real-life decisions.'
      },
      terms: ['Digital Trigger', 'FOMO', 'Doomscrolling', 'Boundaries', 'AI Reflection', 'Privacy', 'Human Judgment'],
      analogy: 'AI for emotions is like a mirror — useful for reflection, but it cannot walk the path for you.',
      takeaway: 'Use AI to reflect. Use your values to act.',
      formulaOrMetric: 'Digital EQ Score = Pause Rate + Healthy Boundaries + Safe AI Use + Human-First Actions',
      commonMistakes: [
        'Reacting/posting in emotional spike.',
        'Sharing private mental-health details with unsafe tools.',
        'Using AI as replacement for human support/therapy.',
        'Comparing life with curated social feeds.'
      ],
      practiceDrill: {
        title: 'Digital Trigger Reset Drill',
        steps: [
          'Step 1: Notice one digital trigger today (comparison/outrage/FOMO).',
          'Step 2: Pause and name the emotion + intensity.',
          'Step 3: Set one boundary (close app, mute, time limit).',
          'Step 4: Use a safe AI reflection prompt or journal 3 lines.',
          'Step 5: Take one real-world positive action.'
        ]
      },
      quickTemplate: {
        title: 'Safe AI Reflection Prompt',
        content: 'Role: Act as a reflection coach (not therapist).\nSituation: ____\nEmotion: ____ (intensity __/10)\nMy goal: ____\nBoundary: do not ask for private IDs/sensitive personal data.\n\nPlease:\n1) Help me name the trigger and thought pattern.\n2) Give 2 respectful response options.\n3) Suggest one 10-minute real-world action.\n4) Remind me when to seek trusted human support.'
      },
      selfAudit: {
        prompt: 'Am I emotionally intelligent in my digital and AI-era behavior?',
        checklist: [
          'I paused before reacting online.',
          'I recognized digital triggers.',
          'I protected privacy and boundaries.',
          'I used AI as reflection aid, not authority.',
          'I chose a human-first respectful action.'
        ]
      }
    },
    {
      title: 'Capstone: Personal EQ Playbook',
      definition: 'The capstone proves emotional intelligence by building a personal EQ playbook and practicing it in real situations for 7 days with reflection and feedback.',
      deepTheory: [
        'Core concept: EQ is not a theory score; it is behavior under pressure. A personal playbook makes your best response ready before triggers happen.',
        'Real-life example (13-25): A student knows they panic before viva and react badly to criticism. With a playbook (trigger, pause script, feedback response, support person), they can handle the moment better.',
        'Why this matters: The 13-25 phase brings exams, rejection, friendships, family expectations, and early career pressure. A simple EQ system improves decisions, relationships, and confidence.',
        'Common mistake: Making a big plan and not practicing. Another mistake: tracking only failures. Track progress and small wins too.',
        'How to apply today: Build your M.A.T.U.R.E. playbook. Choose 3 triggers, 3 response scripts, 1 boundary, 1 support person, and run a 7-day EQ sprint.'
      ],
      framework: {
        name: 'Verdara M.A.T.U.R.E. EQ Capstone',
        steps: [
          '1. Map triggers: top 3 emotional triggers and patterns.',
          '2. Act with pause: P.A.U.S.E. response plan for each trigger.',
          '3. Tune empathy: S.E.E. perspective script.',
          '4. Use scripts: C.A.R.E. / boundary / apology scripts.',
          '5. Reflect daily: 2-minute log (trigger, response, result).',
          '6. Execute 7-day sprint: practice, feedback, score, improve.'
        ],
        matrix: 'Awareness vs. Practice: high awareness + daily practice = maturity; high awareness + no practice = same old reactions.'
      },
      caseStudy: {
        company: 'Student + fresher mixed routine (realistic scenario)',
        challenge: 'Under pressure, reacted to criticism, overthought messages, and avoided difficult conversations.',
        intervention: 'Built M.A.T.U.R.E. playbook, practiced 7-day sprint, used pause script and one feedback conversation.',
        outcome: 'Improved response control and handled one difficult conversation calmly with clear request.',
        lesson: 'Emotional maturity grows through prepared scripts and repeated practice.'
      },
      terms: ['EQ Playbook', 'Trigger Map', 'Pause Script', 'Boundary Script', 'Reflection Log', 'Feedback', 'Behavior Change'],
      analogy: 'An EQ playbook is like an emergency kit — you prepare before the fire, not during it.',
      takeaway: 'Prepare your responses. Practice them. Review and improve.',
      formulaOrMetric: 'EQ Growth Score = (Self-Awareness + Self-Regulation + Empathy + Communication + Recovery) / 5',
      commonMistakes: [
        'Knowing concepts but not practicing.',
        'No script for common triggers.',
        'Ignoring daily reflection.',
        'Trying to change all habits in one week.'
      ],
      practiceDrill: {
        title: '7-Day EQ Sprint Setup',
        steps: [
          'Step 1: Pick top 3 triggers.',
          'Step 2: Write one pause response for each.',
          'Step 3: Write one empathy script and one boundary script.',
          'Step 4: Practice one real conversation/response daily.',
          'Step 5: Score yourself after 7 days and set next improvement.'
        ]
      },
      quickTemplate: {
        title: 'Personal EQ Playbook',
        content: 'My top 3 triggers: 1) ____ 2) ____ 3) ____\nPause script (P.A.U.S.E.): ____\nEmpathy script (S.E.E.): ____\nMature message (C.A.R.E.): ____\nBoundary script: ____\nSupport person: ____\n\n7-day log:\nDay 1: trigger __ | response __ | result __\nDay 2: ...\nDay 7: ...\n\nEQ Growth Score (1-5): Self-awareness __ Regulation __ Empathy __ Communication __ Recovery __'
      },
      selfAudit: {
        prompt: 'Do I have a real EQ playbook I can use under pressure?',
        checklist: [
          'I mapped my top triggers.',
          'I prepared pause/empathy/boundary scripts.',
          'I practiced at least 5 of 7 days.',
          'I reflected on outcomes.',
          'I improved one response pattern.'
        ]
      }
    }
  ],

  'sales negotiation ethical persuasion': [
    {
      title: 'Persuasion Foundations: Trust Before Tactics',
      definition: 'Ethical persuasion is the skill of helping people understand value and make a good decision through trust, clarity, and honesty — never manipulation.',
      deepTheory: [
        'Core concept: Persuasion is not tricking people. Ethical persuasion means you understand a real need, offer a real solution, and communicate it clearly so the other person can decide. Trust comes before tactics.',
        'Real-life example (13-25): A student convinces a teacher to approve a project idea by showing benefit and plan. A freelancer pitches design work to a local shop by explaining how it solves a problem. A fresher negotiates internship role by showing value, not pressure.',
        'Why this matters: Sales and persuasion show up everywhere — interviews, freelancing, fundraising, project approvals, leadership, and business. People who can explain value ethically create opportunities without losing reputation.',
        'Common mistake: Pushing what you want without understanding the other person. Other mistakes: exaggerating claims, using pressure/fear, talking too much, or hiding downsides. Short-term tricks destroy long-term trust.',
        'How to apply today: Use V.A.L.U.E. before any pitch. Confirm the real need, align your offer, be honest about fit, and make the next step easy and respectful.'
      ],
      framework: {
        name: 'Verdara V.A.L.U.E. Frame',
        steps: [
          '1. Verify need: what problem does the person actually have?',
          '2. Align solution: how does your idea/offer solve it?',
          '3. Lead with trust: be honest, clear, and respectful.',
          '4. Understand outcome: what result do they want?',
          '5. Earn next step: propose a small, clear next action.'
        ],
        matrix: 'Trust vs. Pressure: high trust + clear value = ethical influence; low trust + high pressure = manipulation.'
      },
      caseStudy: {
        company: 'Student freelancer pitching poster design (realistic scenario)',
        challenge: 'Sent generic messages to many people and got no response.',
        intervention: 'Used V.A.L.U.E.: identified shop’s need for event promotion, showed 2 sample ideas, gave clear price and timeline, asked for small next step.',
        outcome: 'Got first paid project because pitch was relevant and trustworthy.',
        lesson: 'People buy clarity and trust, not pressure.'
      },
      terms: ['Value Proposition', 'Ethical Persuasion', 'Trust Signal', 'Need', 'Outcome', 'Offer', 'Next Step'],
      analogy: 'Ethical sales is like a doctor’s prescription — understand the problem first, then recommend the right solution.',
      takeaway: 'Solve a real need. Earn trust. Then ask.',
      formulaOrMetric: 'Offer Clarity = Problem Fit + Proof + Clear Next Step',
      commonMistakes: [
        'Selling before understanding need.',
        'Exaggerating or fake promises.',
        'Pressuring people to decide fast.',
        'Talking features without outcomes.'
      ],
      practiceDrill: {
        title: 'Value Message Drill',
        steps: [
          'Step 1: Pick one thing you can offer (skill/project/service/help).',
          'Step 2: Write the problem it solves for a specific person.',
          'Step 3: Write one proof/example.',
          'Step 4: Write one honest limitation.',
          'Step 5: Write a respectful next-step ask.'
        ]
      },
      quickTemplate: {
        title: 'V.A.L.U.E. Pitch Opener',
        content: 'Need: I noticed you need ____\nSolution: I can help by ____\nOutcome: This can help you ____\nProof: Example/proof: ____\nHonest fit: This is best if ____\nNext step: Would you like to ____ (small next step)?'
      },
      selfAudit: {
        prompt: 'Am I persuading with honesty and value?',
        checklist: [
          'I understood the other person’s need.',
          'I explained outcome clearly.',
          'I gave proof without exaggeration.',
          'I was honest about fit/limits.',
          'I asked for a clear next step.'
        ]
      }
    },
    {
      title: 'Understanding Customer/Stakeholder Needs',
      definition: 'Discovery is the skill of asking smart questions to understand a person’s real problem, goals, and constraints before offering a solution.',
      deepTheory: [
        'Core concept: The best persuaders listen more than they talk. Discovery means understanding pain, goal, urgency, budget/time constraints, and decision criteria. Without this, your pitch is guesswork.',
        'Real-life example (13-25): A student offers "social media help" to a local business but doesn’t ask what they need — leads or awareness? A freelancer asks 5 questions first and proposes the right package. The second wins.',
        'Why this matters: In interviews, sales, freelancing, and teamwork, asking good questions shows maturity. It also prevents wasted effort and wrong offers.',
        'Common mistake: Pitching too early, asking yes/no questions only, or hearing but not noting key needs. Another mistake: assuming you know the problem.',
        'How to apply today: Use A.S.K. in your next conversation. Ask open questions, listen, summarize need, and only then propose.'
      ],
      framework: {
        name: 'Verdara A.S.K. Discovery',
        steps: [
          '1. Ask open questions: problem, goal, current situation.',
          '2. Surface pain/goals: what hurts, what success looks like.',
          '3. Know constraints: budget, time, priority, decision-maker.',
          '4. Confirm fit: summarize need and check “Did I get this right?”'
        ],
        matrix: 'Listening Depth vs. Offer Fit: deep listening + right offer = trust; shallow listening + generic offer = rejection.'
      },
      caseStudy: {
        company: 'Teen offering tuition/help service (realistic scenario)',
        challenge: 'Offered same package to everyone; parents said “we’ll think”.',
        intervention: 'Used A.S.K.: asked about student’s weak areas, exam date, schedule, and expected result; proposed tailored plan.',
        outcome: 'Higher conversion because offer matched real need.',
        lesson: 'Discovery turns a generic pitch into a relevant solution.'
      },
      terms: ['Discovery', 'Pain Point', 'Stakeholder', 'Constraint', 'Decision Criteria', 'Open Question', 'Fit'],
      analogy: 'Discovery is like a doctor’s diagnosis — no diagnosis, no right treatment.',
      takeaway: 'Ask before you pitch.',
      formulaOrMetric: 'Discovery Quality = Key Needs Captured + Constraints Known + Fit Confirmed',
      commonMistakes: [
        'Talking more than listening.',
        'Asking only yes/no questions.',
        'Not confirming understanding.',
        'Ignoring budget/time/decision constraints.'
      ],
      practiceDrill: {
        title: 'Discovery Question Drill',
        steps: [
          'Step 1: Choose a real offer/idea you want to pitch.',
          'Step 2: Write 5 open discovery questions.',
          'Step 3: Role-play with a friend and take notes.',
          'Step 4: Summarize their need in 2 lines.',
          'Step 5: Check: “Did I understand this correctly?”'
        ]
      },
      quickTemplate: {
        title: 'A.S.K. Discovery Script',
        content: 'Open question: "What are you trying to improve/solve right now?"\nGoal: "What would a good result look like?"\nPain: "What’s the biggest challenge right now?"\nConstraint: "What timeline/budget/priority should I know?"\nConfirm: "So you need ____ by ____, and success means ____. Did I get that right?"'
      },
      selfAudit: {
        prompt: 'Did I understand the need before proposing a solution?',
        checklist: [
          'I asked open questions.',
          'I identified pain and goal.',
          'I learned constraints.',
          'I summarized and confirmed fit.',
          'I adapted my offer based on answers.'
        ]
      }
    },
    {
      title: 'Offer & Pitch Design',
      definition: 'A good pitch explains a real problem, your solution, the benefit, proof, and a clear next step in simple language.',
      deepTheory: [
        'Core concept: People don’t buy features; they buy outcomes and confidence. A strong pitch connects problem → solution → benefit → proof → next step. Keep it short and specific.',
        'Real-life example (13-25): "I make websites" is vague. Better: "I can build a simple one-page site so your coaching class gets WhatsApp inquiries from parents; here’s a sample; can I show a demo tomorrow?"',
        'Why this matters: Whether pitching an idea, project, freelance service, or yourself in interview, structure creates clarity. Clarity increases trust.',
        'Common mistake: Too much jargon, no proof, no clear audience, or no ask. Another mistake is focusing on yourself instead of customer outcome.',
        'How to apply today: Use S.H.O.W. to design a 60-second pitch. Practice with a timer and refine based on feedback.'
      ],
      framework: {
        name: 'Verdara S.H.O.W. Pitch Method',
        steps: [
          '1. State problem: the real pain/opportunity.',
          '2. Highlight solution/value: what you offer and outcome.',
          '3. Offer proof: example, result, sample, testimonial, or demo.',
          '4. Win next step: clear, low-friction ask (call/demo/trial/meeting).'
        ],
        matrix: 'Clarity vs. Proof: high clarity + strong proof = believable pitch; high claims + no proof = low trust.'
      },
      caseStudy: {
        company: 'College student pitching event sponsorship (realistic scenario)',
        challenge: 'Sponsors ignored long messages with no clear benefit.',
        intervention: 'Used S.H.O.W.: explained audience reach, offered logo placement and stall, showed past event turnout, asked for 10-minute call.',
        outcome: 'Got 2 sponsor callbacks from 10 targeted pitches.',
        lesson: 'A clear value + proof + next step improves response rate.'
      },
      terms: ['Pitch', 'Value Proposition', 'Benefit', 'Proof', 'Call to Action', 'Offer', 'Outcome'],
      analogy: 'A pitch is like a movie trailer — show the problem, promise, proof, and next step quickly.',
      takeaway: 'Make it easy to understand why and easy to say yes to next step.',
      formulaOrMetric: 'Pitch Conversion = Relevant Offers Sent → Positive Replies → Next Steps Booked',
      commonMistakes: [
        'Talking too long without structure.',
        'No proof or example.',
        'No clear next step.',
        'Focusing on features, not outcome.'
      ],
      practiceDrill: {
        title: '60-Second Pitch Drill',
        steps: [
          'Step 1: Write problem in one line.',
          'Step 2: Write solution and outcome in 2 lines.',
          'Step 3: Add one proof.',
          'Step 4: Add one low-friction next step.',
          'Step 5: Deliver in 60 seconds and refine.'
        ]
      },
      quickTemplate: {
        title: 'S.H.O.W. Pitch Script',
        content: 'Problem: "Many ____ struggle with ____."\nSolution/Value: "I help by ____, so you get ____."\nProof: "For example / here’s a sample / previous result: ____."\nNext step: "If useful, can we do a 10-minute ____ tomorrow?"'
      },
      selfAudit: {
        prompt: 'Can I explain my offer in 60 seconds with proof?',
        checklist: [
          'I stated a clear problem.',
          'I explained outcome/value.',
          'I included proof.',
          'I gave a clear next step.',
          'I kept it simple and honest.'
        ]
      }
    },
    {
      title: 'Negotiation Basics',
      definition: 'Negotiation is a structured conversation to reach a fair agreement by understanding interests, options, and limits on both sides.',
      deepTheory: [
        'Core concept: Good negotiation is not arguing to win; it is problem-solving to agree. Know your goal, minimum acceptable outcome, and alternative (walk-away option). Also understand the other side’s interests.',
        'Real-life example (13-25): A freelancer gets offered low price. Instead of angry refusal or desperate yes, they negotiate scope: "For this budget I can deliver 2 designs; for 4 designs price is X." A student negotiates project deadline with valid reason and new plan.',
        'Why this matters: Negotiation appears in salary/stipend, freelance pricing, deadlines, roles, and daily life. Fair negotiation protects value and relationships.',
        'Common mistake: Accepting too quickly out of fear, or being aggressive. Another mistake: negotiating only price when scope/time/terms can also be adjusted.',
        'How to apply today: Use D.E.A.L. Prepare your goal, walk-away, and trade-offs. Ask questions, make fair anchor, and confirm agreement clearly.'
      ],
      framework: {
        name: 'Verdara D.E.A.L. Negotiation Method',
        steps: [
          '1. Define goal & walk-away: ideal outcome and minimum acceptable.',
          '2. Explore interests: what matters most to both sides (price/time/scope/quality).',
          '3. Anchor fairly: state offer with reason/proof.',
          '4. Lock win-win agreement: trade-offs, confirm terms in writing.'
        ],
        matrix: 'Value vs. Relationship: high value + healthy relationship = win-win; high value + broken relationship = short-term win; low value + forced harmony = resentment.'
      },
      caseStudy: {
        company: 'Fresher freelancer negotiating project scope (realistic scenario)',
        challenge: 'Client asked for extra work at same low price.',
        intervention: 'Used D.E.A.L.: explained scope, offered options (same price reduced scope OR higher price full scope), confirmed in writing.',
        outcome: 'Reached fair agreement and avoided unpaid extra work.',
        lesson: 'Negotiate scope and terms, not just price.'
      },
      terms: ['Negotiation', 'BATNA/Walk-away', 'Anchor', 'Concession', 'Trade-off', 'Scope', 'Win-Win'],
      analogy: 'Negotiation is like adjusting a recipe — you can change ingredients, quantity, or time to reach a good result for both.',
      takeaway: 'Be fair, firm, and clear. Trade, don’t surrender.',
      formulaOrMetric: 'Negotiation Prep = Goal + Minimum Acceptable + Walk-away + 2 Trade-offs',
      commonMistakes: [
        'No walk-away limit.',
        'Getting emotional or aggressive.',
        'Negotiating only price.',
        'No written confirmation of terms.'
      ],
      practiceDrill: {
        title: 'Negotiation Prep Drill',
        steps: [
          'Step 1: Pick a scenario (fee, deadline, role, project scope).',
          'Step 2: Write ideal outcome, minimum acceptable, walk-away.',
          'Step 3: List 2 things you can trade (time/scope/features).',
          'Step 4: Write a fair anchor sentence with reason.',
          'Step 5: Role-play and confirm final terms.'
        ]
      },
      quickTemplate: {
        title: 'D.E.A.L. Negotiation Script',
        content: 'Goal: ____\nMinimum acceptable: ____\nWalk-away: ____\nAnchor: "Based on ____ (scope/time/value), my offer is ____."\nTrade-off: "If budget is ____, I can do ____ instead."\nConfirm: "So we agree on ____ for ____ by ____. I’ll confirm in writing."'
      },
      selfAudit: {
        prompt: 'Did I negotiate with preparation and respect?',
        checklist: [
          'I knew my goal and walk-away.',
          'I understood the other side’s interest.',
          'I used fair reason/proof.',
          'I offered trade-offs, not surrender.',
          'I confirmed terms clearly.'
        ]
      }
    },
    {
      title: 'Objections & Rejection Handling',
      definition: 'Objection handling is the skill of responding calmly to doubts and “no” by clarifying concerns, giving proof, and preserving trust.',
      deepTheory: [
        'Core concept: An objection is often a request for clarity, not a personal attack. “Too expensive”, “not now”, “I need to think” usually hide a real concern: trust, fit, timing, priority, or budget.',
        'Real-life example (13-25): A client says “too costly” to a student designer. Instead of discounting immediately, student clarifies: “Is it budget, or are you unsure about value?” Then offers smaller scope option.',
        'Why this matters: Rejection is normal in sales, interviews, and life. The skill is to stay calm, learn, and follow up professionally without desperation.',
        'Common mistake: Taking objection personally, arguing, over-discounting, or ghosting after rejection. Another mistake: not asking what the real concern is.',
        'How to apply today: Use O.B.J.E.C.T. Listen, clarify concern, respond with proof/options, confirm next step. If no, exit respectfully and keep door open.'
      ],
      framework: {
        name: 'Verdara O.B.J.E.C.T. Response',
        steps: [
          '1. Open calmly: thank them, don’t defend instantly.',
          '2. Bridge with question: "What part concerns you most?"',
          '3. Justify with proof/value: address real concern.',
          '4. Empathize: acknowledge constraint/hesitation.',
          '5. Confirm option: adjust scope/timing if fair.',
          '6. Test next step: ask for clear yes/no/later.'
        ],
        matrix: 'Concern Clarity vs. Response Quality: clear concern + calm proof = progress; unclear concern + defensive response = lost trust.'
      },
      caseStudy: {
        company: 'Student selling workshop tickets (realistic scenario)',
        challenge: 'Most people said "maybe later" and never returned.',
        intervention: 'Used O.B.J.E.C.T.: asked what blocked them (time/price/value), offered recorded option and early-bird group price.',
        outcome: 'Improved conversions and learned top 3 objections for next pitch.',
        lesson: 'Objections are data for better offers.'
      },
      terms: ['Objection', 'Rejection', 'Follow-up', 'Proof', 'Constraint', 'Scope Option', 'Next Step'],
      analogy: 'An objection is like a speed bump, not a dead end — slow down, understand it, then move wisely.',
      takeaway: 'Don’t fight objections. Clarify them.',
      formulaOrMetric: 'Objection-to-Next-Step Rate = Objections Handled / Next Steps Secured',
      commonMistakes: [
        'Arguing with the person.',
        'Discounting immediately.',
        'Not clarifying the real concern.',
        'No respectful follow-up.'
      ],
      practiceDrill: {
        title: 'Objection Role-Play Drill',
        steps: [
          'Step 1: List top 5 objections (price, time, trust, need, later).',
          'Step 2: Write one calm question for each.',
          'Step 3: Write proof/option response.',
          'Step 4: Role-play with a friend.',
          'Step 5: End with clear next step or respectful close.'
        ]
      },
      quickTemplate: {
        title: 'O.B.J.E.C.T. Script',
        content: 'Open: "Thanks for telling me."\nBridge: "Can I ask what concerns you most — price, timing, or fit?"\nRespond: "I understand. Here’s how it helps / here’s proof: ____."\nOption: "If needed, we can do ____ (smaller scope/later start)."\nNext step: "Would you like to proceed with option A or B?"'
      },
      selfAudit: {
        prompt: 'Do I handle “no” with calm and learning?',
        checklist: [
          'I stayed calm and respectful.',
          'I clarified the real concern.',
          'I gave proof or fair option.',
          'I did not pressure/manipulate.',
          'I closed with a clear next step.'
        ]
      }
    },
    {
      title: 'Communication, Follow-up & Relationship Selling',
      definition: 'Relationship selling means building long-term trust through clear communication, reliable delivery, and respectful follow-up — not one-time pushing.',
      deepTheory: [
        'Core concept: Most opportunities close after follow-up, not first message. But follow-up must add value and respect time. Trust grows when you do what you promised.',
        'Real-life example (13-25): A student sends one pitch and gives up. Another sends a polite follow-up with useful sample and clear ask. A freelancer delivers on time and gets referrals. Reliability becomes marketing.',
        'Why this matters: In careers and business, reputation compounds. People remember who was clear, respectful, and reliable.',
        'Common mistake: Spamming follow-ups, being vague, overpromising, or disappearing after commitment. Another mistake: no record of conversations/leads.',
        'How to apply today: Use F.O.L.L.O.W. Keep notes, send value-based follow-up, confirm next steps, and deliver promises.'
      ],
      framework: {
        name: 'Verdara F.O.L.L.O.W. System',
        steps: [
          '1. Fast recap: remind context in one line.',
          '2. Offer value: share useful info/sample/answer.',
          '3. Log next step: propose clear date/action.',
          '4. Listen: ask if timing/need changed.',
          '5. Own promise: deliver exactly what you committed.',
          '6. Win trust long-term: stay respectful, not pushy.'
        ],
        matrix: 'Persistence vs. Respect: high persistence + high respect = professional follow-up; high persistence + low respect = spam.'
      },
      caseStudy: {
        company: 'Fresher following up after internship inquiry (realistic scenario)',
        challenge: 'No reply after first message.',
        intervention: 'Used F.O.L.L.O.W.: sent polite recap after 4 days, added portfolio link relevant to company need, asked for 10-minute chat.',
        outcome: 'Received response and interview opportunity.',
        lesson: 'Value-based follow-up creates opportunities without annoyance.'
      },
      terms: ['Follow-up', 'Relationship Selling', 'Referral', 'Promise', 'Pipeline', 'CRM Habit', 'Trust'],
      analogy: 'Follow-up is like watering a plant — regular and right amount helps growth; flooding kills it.',
      takeaway: 'Follow up with value. Deliver with reliability.',
      formulaOrMetric: 'Follow-up Health = Value Follow-ups Sent + Replies + Promises Kept',
      commonMistakes: [
        'No follow-up at all.',
        'Spammy repeated messages.',
        'No value in follow-up.',
        'Breaking delivery promises.'
      ],
      practiceDrill: {
        title: 'Follow-up Message Drill',
        steps: [
          'Step 1: Pick one real opportunity you didn’t follow up.',
          'Step 2: Write a 3-line recap + value + next step message.',
          'Step 3: Keep tone respectful and short.',
          'Step 4: Set reminder for next follow-up date.',
          'Step 5: Log outcome in simple tracker.'
        ]
      },
      quickTemplate: {
        title: 'F.O.L.L.O.W. Message',
        content: 'Hi ____,\nRecap: I reached out about ____.\nValue: I thought this might help — ____ (sample/idea/answer).\nNext step: If you’re open, can we do a quick 10-minute chat on ____?\nIf timing is not right, I completely understand.'
      },
      selfAudit: {
        prompt: 'Do my follow-ups build trust or create annoyance?',
        checklist: [
          'I gave context in one line.',
          'I added value.',
          'I asked a clear next step.',
          'I respected timing/no.',
          'I kept my promises.'
        ]
      }
    },
    {
      title: 'AI-Era Sales & Negotiation: Smart Prep, Human Trust',
      definition: 'In the AI era, sales and negotiation improve when AI handles research and drafts while humans handle truth, empathy, ethics, and relationship trust.',
      deepTheory: [
        'Core concept (AI-Era layer): AI can speed up preparation, but trust closes opportunities. AI karega kya: research prospects, summarize needs, draft scripts, role-play objections, suggest follow-ups. Insaan karega kya: verify facts, personalize honestly, understand context, negotiate fairly, keep promises.',
        'Real-life example (13-25): A student uses AI to draft outreach for 100 people with same fake-personalized line — gets ignored. Another uses AI to research 10 relevant leads, writes honest personal lines, and follows up with value — gets replies.',
        'Risk kya: spammy automation, fake personalization, exaggerated claims, privacy misuse, and manipulative scripts. In sales, one dishonest message can damage reputation.',
        'Best prompt/workflow kya: give AI role, audience, offer, real proof, constraints, and ethical rules. Ask for 2-3 message options. Human edits for truth, relevance, and tone. Never auto-send without review.',
        'Quality check kaise karein: verify claims, remove fake personalization, protect contact data, check consent, keep promise realistic, and ensure the offer is genuinely useful.'
      ],
      framework: {
        name: 'Verdara E.T.H.I.C. AI-Sales Check',
        steps: [
          '1. Ensure truth: verify every claim, number, and proof.',
          '2. Target-fit only: contact relevant people, no spam blast.',
          '3. Human personalization: add real context and honest reason.',
          '4. Inspect claims/privacy: no exaggeration, no sensitive-data misuse.',
          '5. Close with consent: respectful next step, easy opt-out/no.'
        ],
        matrix: 'AI Speed vs. Trust: high speed + high ethics = smart growth; high speed + low ethics = spam/reputation loss.'
      },
      caseStudy: {
        company: 'Student creator offering design service (realistic scenario)',
        challenge: 'Used AI to send mass messages and got zero trust.',
        intervention: 'Used E.T.H.I.C.: shortlisted 15 relevant prospects, AI drafted options, student personalized with real observation and proof, verified claims.',
        outcome: 'Fewer messages but better replies and 2 genuine leads.',
        lesson: 'Relevant, honest outreach beats mass spam.'
      },
      terms: ['Personalization', 'Spam', 'Consent', 'Lead Quality', 'AI Draft', 'Human Trust', 'Ethical Outreach'],
      analogy: 'AI in sales is like a loudspeaker — it can spread your message, but if the message is wrong it spreads damage faster.',
      takeaway: 'Use AI to prepare. Use honesty to persuade.',
      formulaOrMetric: 'Ethical Outreach Quality = Relevant Leads + Honest Personalization + Replies + Zero Spam Complaints',
      commonMistakes: [
        'Mass spam with fake personalization.',
        'Exaggerated claims in AI scripts.',
        'Using people’s data without care.',
        'No human review before sending.'
      ],
      practiceDrill: {
        title: 'Ethical AI Outreach Drill',
        steps: [
          'Step 1: Pick 5 relevant prospects (not 100 random).',
          'Step 2: Write real reason each is relevant.',
          'Step 3: Use AI to draft 2 message options.',
          'Step 4: Run E.T.H.I.C. check (truth, privacy, consent).',
          'Step 5: Send manually and track replies.'
        ]
      },
      quickTemplate: {
        title: 'E.T.H.I.C. Outreach Prompt',
        content: 'Role: Act as an ethical sales communication coach.\nOffer: ____\nAudience: ____\nReal proof: ____\nGoal: ____ (book call/get reply)\nConstraints: no fake claims, no spam, no manipulation, respect privacy, easy opt-out.\n\nTask: Draft 2 short outreach messages with honest personalization placeholders. Also list claims to verify before sending.'
      },
      selfAudit: {
        prompt: 'Is my AI-assisted outreach ethical and trustworthy?',
        checklist: [
          'I verified all claims.',
          'I targeted relevant people only.',
          'I personalized honestly.',
          'I protected privacy and consent.',
          'I reviewed before sending.'
        ]
      }
    },
    {
      title: 'Capstone: Pitch & Negotiation Portfolio',
      definition: 'The capstone proves persuasion skill through a real pitch, discovery script, negotiation role-play, objection handling, and ethical follow-up plan.',
      deepTheory: [
        'Core concept: Persuasion skill becomes real when you can run a full conversation: discover need, pitch value, handle objections, negotiate fairly, and follow up respectfully.',
        'Real-life example (13-25): A student can use this to pitch a project idea, get freelance client, negotiate internship scope, or raise sponsorship for college event. The same system applies.',
        'Why this matters: Opportunity often goes to those who can communicate value and handle "no" with maturity. A portfolio gives proof and confidence.',
        'Common mistake: Creating a pitch but not practicing objections or negotiation. Another mistake: no follow-up system.',
        'How to apply today: Build a C.L.O.S.E. portfolio with one real offer. Practice role-play, record feedback, and run 7-day pitch sprint.'
      ],
      framework: {
        name: 'Verdara C.L.O.S.E. Capstone',
        steps: [
          '1. Clarify offer: problem, value, proof, audience.',
          '2. Listen & discover: ask needs/constraints.',
          '3. Offer pitch: 60-second S.H.O.W. pitch.',
          '4. Settle terms: handle objections and negotiate fairly.',
          '5. Evaluate ethically: follow-up, results, trust, next improvement.'
        ],
        matrix: 'Preparation vs. Real Conversation: high prep + real practice = confidence; high prep + no practice = theory only.'
      },
      caseStudy: {
        company: 'College student pitching freelance service (realistic scenario)',
        challenge: 'Had skill but couldn’t explain value or handle price objections.',
        intervention: 'Built C.L.O.S.E. portfolio: discovery questions, 60-sec pitch, 5 objection responses, negotiation script, 3 follow-ups.',
        outcome: 'Booked 3 conversations and closed 1 small paid project in 2 weeks.',
        lesson: 'Prepared conversations create opportunities.'
      },
      terms: ['Pitch Portfolio', 'Discovery Script', 'Negotiation Script', 'Objection Handling', 'Follow-up', 'Conversion', 'Ethical Sales'],
      analogy: 'A sales portfolio is like a practice kit — when the real moment comes, you’re ready.',
      takeaway: 'Prepare the full conversation, not just the pitch.',
      formulaOrMetric: 'Opportunity Conversion = Conversations Booked × (Next Steps / Conversations) × Ethical Close Rate',
      commonMistakes: [
        'Only practicing pitch, not objections.',
        'No discovery questions.',
        'No written terms after negotiation.',
        'No follow-up tracking.'
      ],
      practiceDrill: {
        title: '7-Day Pitch Practice Sprint',
        steps: [
          'Step 1: Choose one real offer/idea.',
          'Step 2: Write discovery script + 60-sec pitch.',
          'Step 3: Practice 5 objections and 1 negotiation.',
          'Step 4: Send/perform 5 ethical outreach or pitches.',
          'Step 5: Track replies, next steps, and lessons.'
        ]
      },
      quickTemplate: {
        title: 'Pitch & Negotiation Scorecard',
        content: 'Offer: ____\nAudience: ____\nDiscovery questions ready: [ ]\n60-sec S.H.O.W. pitch ready: [ ]\nObjection responses ready: [ ]\nNegotiation walk-away: ____\nFollow-up messages ready: [ ]\n\n7-day results:\nOutreach/pitches sent: __\nReplies: __\nConversations: __\nNext steps: __\nWins: __\nTrust/ethics check passed: [ ]\nNext improvement: ____'
      },
      selfAudit: {
        prompt: 'Can I run a full ethical sales/negotiation conversation?',
        checklist: [
          'I can discover needs.',
          'I can pitch clearly with proof.',
          'I can handle objections calmly.',
          'I can negotiate fairly.',
          'I can follow up respectfully and track results.'
        ]
      }
    }
  ],

  'entrepreneurship side hustle builder': [
    {
      title: 'Entrepreneurial Mindset & Opportunity Spotting',
      definition: 'Entrepreneurship is the skill of finding real problems and creating useful solutions with limited resources, learning fast, and taking responsible action.',
      deepTheory: [
        'Core concept: An entrepreneur is not just someone who starts a big company. At 13-25, entrepreneurship can mean solving a campus problem, starting a small service, tutoring, designing, freelancing, or building a useful project. The core is value creation.',
        'Real-life example (13-25): A student notices classmates struggle with notes and creates organized revision packs. Another helps local shops with WhatsApp catalogs. A fresher offers resume formatting for juniors. Small problems, real value.',
        'Why this matters: Entrepreneurship builds confidence, problem-solving, communication, money sense, and ownership. Even if you never start a company, the mindset helps in jobs and life.',
        'Common mistake: Waiting for a “perfect unique idea” or copying trends blindly. Another mistake: loving the idea more than the customer problem. Ideas are cheap; validated solutions matter.',
        'How to apply today: Use S.P.O.T. to scan your surroundings for problems. Pick one small problem you understand and can test this week.'
      ],
      framework: {
        name: 'Verdara S.P.O.T. Opportunity Scan',
        steps: [
          '1. See problem: what frustrates people around you?',
          '2. Pinpoint user: who has this problem most often?',
          '3. Observe pain/cost: time, money, stress, confusion wasted.',
          '4. Test small solution: can you solve it simply this week?'
        ],
        matrix: 'Problem Frequency vs. Pain Level: frequent + painful problems = strong opportunity.'
      },
      caseStudy: {
        company: 'College student noticing assignment formatting chaos (realistic scenario)',
        challenge: 'Students lost marks due to poor formatting and last-minute panic.',
        intervention: 'Used S.P.O.T., identified frequent pain, offered simple formatting/templates service for classmates.',
        outcome: 'Got first 8 paid requests in 2 weeks with low startup cost.',
        lesson: 'Good side hustles often start from nearby repeated problems.'
      },
      terms: ['Entrepreneurship', 'Opportunity', 'Value Creation', 'Problem-Solution Fit', 'User', 'Pain Point', 'MVP'],
      analogy: 'Opportunity spotting is like seeing puddles on a road everyone uses — the problem is visible if you observe.',
      takeaway: 'Start with a real problem, not a flashy idea.',
      formulaOrMetric: 'Opportunity Score = Frequency × Pain × Ability to Solve Simply',
      commonMistakes: [
        'Waiting for perfect idea.',
        'Ignoring real user pain.',
        'Building too big too early.',
        'Copying without understanding market.'
      ],
      practiceDrill: {
        title: 'Problem Spotting Drill',
        steps: [
          'Step 1: List 10 problems you noticed this week (school/home/college/local).',
          'Step 2: Circle problems faced by many people.',
          'Step 3: Pick one with high pain and easy start.',
          'Step 4: Write who has it and how often.',
          'Step 5: Draft one simple solution you can test.'
        ]
      },
      quickTemplate: {
        title: 'S.P.O.T. Opportunity Card',
        content: 'Problem: ____\nWho has it: ____\nHow often: ____\nPain/cost: ____\nSimple solution idea: ____\nCan I test in 7 days? [Y/N]\nFirst test: ____'
      },
      selfAudit: {
        prompt: 'Did I spot a real problem worth solving?',
        checklist: [
          'I identified a specific user.',
          'I observed a repeated problem.',
          'I understand the pain/cost.',
          'My solution is simple to test.',
          'I can take action this week.'
        ]
      }
    },
    {
      title: 'Customer Problem & Validation',
      definition: 'Validation is testing whether real people actually want your solution before you spend too much time or money building it.',
      deepTheory: [
        'Core concept: Assumptions are dangerous. Validation means talking to potential users, understanding their problem, and testing interest with evidence. Evidence can be sign-ups, pre-orders, messages, or small payments.',
        'Real-life example (13-25): A student plans an app for 3 months without asking users. Another makes a simple WhatsApp form and talks to 10 students first. The second learns faster and wastes less time.',
        'Why this matters: Time and money are limited, especially for beginners. Validation protects you from building something nobody wants.',
        'Common mistake: Asking friends "is this good?" and taking polite yes as proof. Another mistake: building in secret. Good validation uses real behavior, not compliments.',
        'How to apply today: Use T.E.S.T. Talk to 5-10 potential users, ask about the problem, show a simple offer/mockup, and measure real response.'
      ],
      framework: {
        name: 'Verdara T.E.S.T. Validation',
        steps: [
          '1. Talk to users: 5-10 real potential users.',
          '2. Examine problem: frequency, pain, current workaround.',
          '3. Show smallest offer: message, mockup, sample, or demo.',
          '4. Track evidence: replies, sign-ups, bookings, or payment intent.'
        ],
        matrix: 'Interest vs. Evidence: high interest + real action = validated signal; high compliments + no action = weak signal.'
      },
      caseStudy: {
        company: 'Fresher testing social media service for local gym (realistic scenario)',
        challenge: 'Assumed gyms wanted daily posts; many didn’t.',
        intervention: 'Used T.E.S.T.: interviewed 6 local businesses, learned they wanted WhatsApp leads and simple posters, adjusted offer.',
        outcome: 'Signed 1 pilot client in 10 days by offering what was actually needed.',
        lesson: 'Validation saves you from building the wrong thing.'
      },
      terms: ['Validation', 'Customer Interview', 'Assumption', 'MVP', 'Evidence', 'Pilot', 'Workaround'],
      analogy: 'Validation is like tasting soup before serving a full pot.',
      takeaway: 'Test with real users before building big.',
      formulaOrMetric: 'Validation Signal = Real Actions / People Contacted',
      commonMistakes: [
        'Building without user input.',
        'Taking compliments as proof.',
        'Asking leading questions.',
        'Ignoring negative feedback.'
      ],
      practiceDrill: {
        title: '5-User Validation Drill',
        steps: [
          'Step 1: List 5 people who may have the problem.',
          'Step 2: Ask 5 open questions about their current struggle.',
          'Step 3: Show a simple offer/mockup.',
          'Step 4: Ask for one real action (trial/signup/payment/booking).',
          'Step 5: Record evidence and decide: improve, pivot, or continue.'
        ]
      },
      quickTemplate: {
        title: 'T.E.S.T. Interview Notes',
        content: 'User: ____\nProblem they face: ____\nHow often: ____\nCurrent solution/workaround: ____\nWhat they liked in my idea: ____\nWhat they didn’t like: ____\nReal action taken (yes/no): ____\nNext change: ____'
      },
      selfAudit: {
        prompt: 'Do I have evidence, not just opinions?',
        checklist: [
          'I talked to real potential users.',
          'I asked about real behavior/pain.',
          'I showed a smallest offer.',
          'I tracked real actions.',
          'I learned what to change.'
        ]
      }
    },
    {
      title: 'Offer, Pricing & Simple Business Model',
      definition: 'A business offer is a clear promise of value; pricing and a simple model help you deliver it sustainably without confusion or loss.',
      deepTheory: [
        'Core concept: An offer answers: who is it for, what problem it solves, what result they get, what they pay, and what is included. Beginners should keep offers simple and clear.',
        'Real-life example (13-25): “I can help” is vague. Better: “I will design 5 Instagram posts for a local cafe in 3 days for ₹X, including 1 revision.” Clear offer = easier yes.',
        'Why this matters: Many side hustles fail not because of skill but because pricing is random, scope is unclear, and costs are ignored. Simple business math protects you.',
        'Common mistake: Underpricing everything, forgetting time/cost, or offering unlimited work. Another mistake: copying competitor price without understanding value.',
        'How to apply today: Use O.F.F.E.R. canvas. Define customer, problem, promise, price, and limits. Calculate basic cost and profit.'
      ],
      framework: {
        name: 'Verdara O.F.F.E.R. Canvas',
        steps: [
          '1. One customer: who exactly is this for?',
          '2. Frustration/problem: what pain are you solving?',
          '3. Fix/result: what outcome do you promise?',
          '4. Evidence: why should they trust you?',
          '5. Rate & limits: price, timeline, what’s included/not included.'
        ],
        matrix: 'Value vs. Price: clear value + fair price = sustainable offer; unclear value + low price = burnout.'
      },
      caseStudy: {
        company: 'Student video editor for creators (realistic scenario)',
        challenge: 'Charged low random prices and worked too many hours.',
        intervention: 'Used O.F.F.E.R.: defined package (4 reels/week, 2 revisions), set fair price, listed scope limits.',
        outcome: 'Improved profit and reduced overwork/confusion.',
        lesson: 'Clear scope protects both money and energy.'
      },
      terms: ['Offer', 'Pricing', 'Scope', 'Value Proposition', 'Cost', 'Profit', 'Business Model'],
      analogy: 'An offer is like a menu item — people should know what they get, price, and time.',
      takeaway: 'Make your offer clear, fair, and sustainable.',
      formulaOrMetric: 'Basic Profit = Price - (Direct Cost + Time Cost)',
      commonMistakes: [
        'Vague offer and scope.',
        'Underpricing due to fear.',
        'No limit on revisions/work.',
        'Ignoring time and tool costs.'
      ],
      practiceDrill: {
        title: 'Offer Design Drill',
        steps: [
          'Step 1: Pick one skill/service/product.',
          'Step 2: Define one target customer and problem.',
          'Step 3: Write clear package (deliverables, timeline, revisions).',
          'Step 4: Set price using cost + time + value.',
          'Step 5: Write what is not included.'
        ]
      },
      quickTemplate: {
        title: 'O.F.F.E.R. Canvas',
        content: 'Customer: ____\nProblem: ____\nPromise/result: ____\nDeliverables: ____\nTimeline: ____\nPrice: ____\nIncluded: ____\nNot included: ____\nProof: ____'
      },
      selfAudit: {
        prompt: 'Is my offer clear and sustainable?',
        checklist: [
          'I defined target customer.',
          'I stated clear outcome.',
          'I set scope and limits.',
          'I priced with cost/time in mind.',
          'I can explain offer in 30 seconds.'
        ]
      }
    },
    {
      title: 'Build MVP & First Users',
      definition: 'An MVP (minimum viable product/offer) is the smallest useful version you can launch quickly to learn from real users.',
      deepTheory: [
        'Core concept: Don’t build everything. Build the smallest version that solves one core problem. Then learn from real users. Speed of learning matters more than perfection.',
        'Real-life example (13-25): Instead of building a full app, a student starts with Google Form + WhatsApp group + manual service. This tests demand before heavy investment.',
        'Why this matters: Beginners often overbuild and quit. MVP keeps risk low and momentum high. First 10 users teach more than 100 ideas.',
        'Common mistake: Spending months building with no users. Another mistake: waiting for perfect logo/website. Start with usefulness and trust.',
        'How to apply today: Use B.U.I.L.D. sprint. Define one core problem, create smallest offer, get first users, collect feedback, improve weekly.'
      ],
      framework: {
        name: 'Verdara B.U.I.L.D. Sprint',
        steps: [
          '1. Begin with one core problem.',
          '2. Use smallest useful version (manual is okay).',
          '3. Invite first 10 users/customers.',
          '4. Learn from feedback and behavior.',
          '5. Do weekly improvement.'
        ],
        matrix: 'Build Effort vs. Learning: low build + high learning = smart MVP; high build + no users = waste.'
      },
      caseStudy: {
        company: 'Student starting notes/mentor service (realistic scenario)',
        challenge: 'Wanted to build full app before helping anyone.',
        intervention: 'Used B.U.I.L.D.: started with WhatsApp + simple PDF + payment QR, served 10 users manually.',
        outcome: 'Validated demand and learned what users really wanted before building tech.',
        lesson: 'Manual MVP is a smart start.'
      },
      terms: ['MVP', 'Prototype', 'Pilot', 'Feedback Loop', 'Iteration', 'Early Adopter', 'Launch'],
      analogy: 'MVP is like a sample spoon before cooking the whole meal.',
      takeaway: 'Start small. Learn fast. Improve weekly.',
      formulaOrMetric: 'MVP Learning Rate = User Feedback Loops Completed per Week',
      commonMistakes: [
        'Overbuilding before demand.',
        'Perfectionism.',
        'No feedback loop.',
        'Ignoring first users after launch.'
      ],
      practiceDrill: {
        title: '7-Day MVP Drill',
        steps: [
          'Step 1: Choose one core problem and one user group.',
          'Step 2: Define smallest deliverable (can be manual).',
          'Step 3: Offer to 10 people.',
          'Step 4: Serve 1-3 users.',
          'Step 5: Collect feedback and improve one thing.'
        ]
      },
      quickTemplate: {
        title: 'B.U.I.L.D. MVP Plan',
        content: 'Core problem: ____\nTarget users: ____\nSmallest offer: ____\nTool/channel (manual ok): ____\nFirst 10 people to contact: ____\nSuccess metric: ____\nFeedback question: "What was useful/confusing?"'
      },
      selfAudit: {
        prompt: 'Did I launch a small useful version?',
        checklist: [
          'I focused on one core problem.',
          'I built smallest version.',
          'I contacted real users.',
          'I collected feedback.',
          'I improved one thing.'
        ]
      }
    },
    {
      title: 'Marketing & Sales Basics for Builders',
      definition: 'Marketing and sales for beginners means clearly communicating your offer, reaching the right people, building trust, and asking for a simple next step.',
      deepTheory: [
        'Core concept: If people don’t know your offer, they can’t buy it. Marketing creates awareness and trust; sales helps the right person make a decision. For 13-25, this can be simple and honest.',
        'Real-life example (13-25): A student posts "DM for work" with no details. Better: “I help college clubs make event posters in 24 hours. Here are 3 samples. DM ‘POSTER’ for details.” Clear message + proof + CTA.',
        'Why this matters: Great products fail without communication. Even a small side hustle needs clear messaging and consistent outreach.',
        'Common mistake: Being shy to share, or spamming everyone. Another mistake: no proof and no clear call to action.',
        'How to apply today: Use G.R.O.W. starter plan. Define audience, message, channel, proof, and daily/weekly outreach habit.'
      ],
      framework: {
        name: 'Verdara G.R.O.W. Starter Plan',
        steps: [
          '1. Goal & audience: who do you want to reach?',
          '2. Reach message: problem + outcome + proof.',
          '3. Outreach channel: WhatsApp, Instagram, campus, community, referrals.',
          '4. Weekly follow-up: track contacts, replies, next steps.'
        ],
        matrix: 'Message Clarity vs. Consistency: clear message + consistent outreach = growth; random posting + no CTA = slow results.'
      },
      caseStudy: {
        company: 'Teen tutoring service starter (realistic scenario)',
        challenge: 'Had skill but no students.',
        intervention: 'Used G.R.O.W.: defined class 8-10 math students, posted clear offer in parent groups, shared result proof, followed up politely.',
        outcome: 'Got 3 students in one month through referrals and clear messaging.',
        lesson: 'Simple consistent outreach works better than silent talent.'
      },
      terms: ['Marketing', 'Sales', 'Call to Action', 'Proof', 'Channel', 'Lead', 'Referral'],
      analogy: 'Marketing is like putting a signboard on a useful shop — no signboard means no visitors.',
      takeaway: 'Be clear, be visible, be trustworthy.',
      formulaOrMetric: 'Simple Funnel = Reached → Replied → Interested → Paid/User',
      commonMistakes: [
        'No clear message.',
        'No proof or CTA.',
        'Inconsistent outreach.',
        'Spamming irrelevant people.'
      ],
      practiceDrill: {
        title: 'One-Message Marketing Drill',
        steps: [
          'Step 1: Write one clear offer message (problem/outcome/proof/CTA).',
          'Step 2: Choose one channel.',
          'Step 3: Send/post to 10 relevant people/places.',
          'Step 4: Track replies.',
          'Step 5: Follow up politely after 2-3 days.'
        ]
      },
      quickTemplate: {
        title: 'G.R.O.W. Message',
        content: 'Who I help: ____\nProblem: ____\nResult: ____\nProof: ____\nOffer: ____\nCTA: "DM/comment/call ____ for ____."'
      },
      selfAudit: {
        prompt: 'Are people able to understand and trust my offer?',
        checklist: [
          'My message is clear.',
          'I included proof.',
          'I added CTA.',
          'I reached relevant people.',
          'I tracked responses.'
        ]
      }
    },
    {
      title: 'Money, Operations & Risk',
      definition: 'Basic operations and money management keep a side hustle sustainable by tracking costs, time, promises, and risks.',
      deepTheory: [
        'Core concept: Making money is not same as keeping money. A side hustle needs simple operations: track income, expenses, time, deadlines, and customer promises.',
        'Real-life example (13-25): A student earns ₹3000 but spends ₹1200 on tools/travel and 20 hours of time without tracking. They feel busy but don’t know real profit. Simple tracking gives clarity.',
        'Why this matters: Good operations build trust. Missed deadlines and messy records kill reputation. Basic risk thinking prevents avoidable losses.',
        'Common mistake: No records, mixing personal and hustle money, saying yes to impossible deadlines, ignoring taxes/rules as you grow (basic awareness).',
        'How to apply today: Use C.A.S.H. basics. Track cash in/out, keep simple records, set delivery system, and plan for risks.'
      ],
      framework: {
        name: 'Verdara C.A.S.H. Basics',
        steps: [
          '1. Count money in/out: income, expenses, profit.',
          '2. Arrange records: orders, deadlines, payments, promises.',
          '3. Set delivery system: checklist, timeline, quality check.',
          '4. Handle risks: backup plan, buffer time, clear scope.'
        ],
        matrix: 'Revenue vs. Operations: high revenue + poor operations = chaos; modest revenue + strong operations = sustainable growth.'
      },
      caseStudy: {
        company: 'Fresher running small design side hustle (realistic scenario)',
        challenge: 'Missed deadlines and didn’t know actual profit.',
        intervention: 'Used C.A.S.H.: tracked income/expenses, created order sheet, added 20% time buffer, used delivery checklist.',
        outcome: 'Improved on-time delivery and understood real monthly profit.',
        lesson: 'Simple systems make small hustles reliable.'
      },
      terms: ['Cash Flow', 'Profit', 'Operations', 'Scope Creep', 'Buffer', 'Delivery Checklist', 'Risk'],
      analogy: 'Operations are like the kitchen system behind a restaurant — food quality depends on process, not just talent.',
      takeaway: 'Track money. Track promises. Deliver reliably.',
      formulaOrMetric: 'Real Profit = Income - Expenses - Tool/Transport Cost',
      commonMistakes: [
        'No money tracking.',
        'No written records.',
        'Unrealistic deadlines.',
        'Ignoring scope creep.'
      ],
      practiceDrill: {
        title: 'Side-Hustle Tracker Drill',
        steps: [
          'Step 1: Create a simple tracker (customer, offer, price, cost, due date, status).',
          'Step 2: Add one real or sample project.',
          'Step 3: Calculate profit.',
          'Step 4: Add 20% time buffer.',
          'Step 5: Create 5-step delivery checklist.'
        ]
      },
      quickTemplate: {
        title: 'C.A.S.H. Tracker',
        content: 'Order/Project: ____\nCustomer: ____\nOffer: ____\nPrice: ____\nCosts: ____\nTime spent: ____\nReal profit: ____\nDue date + buffer: ____\nStatus: ____'
      },
      selfAudit: {
        prompt: 'Is my hustle organized and sustainable?',
        checklist: [
          'I track income and expenses.',
          'I track orders/promises.',
          'I use delivery checklist.',
          'I add time buffer.',
          'I know my real profit.'
        ]
      }
    },
    {
      title: 'AI-Era Entrepreneurship: Use AI as Co-Pilot',
      definition: 'AI-era entrepreneurship means using AI to speed research, planning, and content while founders keep customer understanding, ethics, and final decisions human.',
      deepTheory: [
        'Core concept (AI-Era layer): AI can help solo builders move faster. AI karega kya: market research summaries, idea brainstorming, content drafts, customer message drafts, simple SOPs, basic analysis. Insaan karega kya: choose problem, talk to customers, make offers, build trust, handle money, and take responsibility.',
        'Real-life example (13-25): A student uses AI to draft 10 content ideas and a customer FAQ, then validates with real users and adjusts. This saves time without losing reality.',
        'Risk kya: fake market assumptions, generic copy, wrong legal/financial advice, over-automation, and copying others’ work. AI can speed mistakes too.',
        'Best prompt/workflow kya: give AI your customer, problem, offer, budget, and constraints. Ask for options/plans/scripts. Validate with real users. Keep human review.',
        'Quality check kaise karein: verify facts, test with users, check originality, protect customer data, and never treat AI as legal/financial authority.'
      ],
      framework: {
        name: 'Verdara A.I.D.E. Builder Workflow',
        steps: [
          '1. Ask clearly: define customer/problem/goal for AI.',
          '2. Iterate options: generate ideas/scripts/plans.',
          '3. Decide with evidence: test with real users.',
          '4. Execute human-first: deliver value, build trust, keep ethics.'
        ],
        matrix: 'AI Speed vs. Real-World Proof: high AI speed + real validation = smart building; high AI speed + no validation = fantasy.'
      },
      caseStudy: {
        company: 'College side-hustler offering local business reels (realistic scenario)',
        challenge: 'Spent too much time planning and not enough selling.',
        intervention: 'Used A.I.D.E.: AI made outreach drafts/content ideas; student validated with 10 shops and offered pilot package.',
        outcome: 'Saved planning time and got 2 pilot clients faster.',
        lesson: 'AI accelerates execution, but customers validate the business.'
      },
      terms: ['AI Co-pilot', 'No-code', 'Automation', 'Validation', 'Originality', 'Customer Discovery', 'Human-in-the-loop'],
      analogy: 'AI is like a power tool — it speeds work, but the builder still measures and decides.',
      takeaway: 'Use AI to move faster. Use customers to stay real.',
      formulaOrMetric: 'Builder Speed = Ideas Tested per Week with Real User Feedback',
      commonMistakes: [
        'Using AI output without validation.',
        'Copy-paste generic branding/copy.',
        'Sharing customer private data with AI.',
        'Believing AI business advice blindly.'
      ],
      practiceDrill: {
        title: 'AI Builder Sprint Drill',
        steps: [
          'Step 1: Ask AI for 5 offer ideas for one problem.',
          'Step 2: Pick 1 and ask AI for a one-page plan.',
          'Step 3: Validate with 3 real users.',
          'Step 4: Adjust offer based on evidence.',
          'Step 5: Send one real pitch.'
        ]
      },
      quickTemplate: {
        title: 'A.I.D.E. Builder Prompt',
        content: 'Role: Act as startup coach for a beginner.\nI am: [age/student/fresher].\nProblem: ____\nTarget customer: ____\nBudget/time: ____\nSkills I have: ____\n\nGive me: 3 simple side-hustle offers, 1 MVP plan for 7 days, 5 validation questions, and 1 ethical outreach message. Keep it realistic and low-risk.'
      },
      selfAudit: {
        prompt: 'Am I using AI to build faster without losing reality?',
        checklist: [
          'I used AI for planning/drafts.',
          'I validated with real users.',
          'I checked originality and facts.',
          'I protected customer data.',
          'I took real action.'
        ]
      }
    },
    {
      title: 'Capstone: Side-Hustle Launch Plan',
      definition: 'The capstone proves entrepreneurship skill by creating a real one-page side-hustle launch plan, testing it, and reviewing results with evidence.',
      deepTheory: [
        'Core concept: A launch plan turns learning into action. It does not need big money; it needs a clear problem, offer, customer, MVP, message, and review metric.',
        'Real-life example (13-25): A student launches a “study notes + doubt session” micro-offer for classmates. They test for 7 days, get 5 users, learn pricing and delivery issues, then improve.',
        'Why this matters: Action creates confidence. Small real launches teach market reality faster than endless planning.',
        'Common mistake: Making a complex plan and never launching. Another mistake: no metric, so no learning.',
        'How to apply today: Build a one-page L.A.U.N.C.H. plan and run 7-day sprint.'
      ],
      framework: {
        name: 'Verdara L.A.U.N.C.H. Capstone',
        steps: [
          '1. Lock problem & customer.',
          '2. Assemble simple offer/MVP.',
          '3. Use outreach to get first users.',
          '4. Note money/time/feedback metrics.',
          '5. Check results and improve.',
          '6. Hold next 30-day plan.'
        ],
        matrix: 'Action vs. Learning: high action + tracked learning = growth; high action + no tracking = confusion; no action + planning = stuck.'
      },
      caseStudy: {
        company: 'College student launching design templates side hustle (realistic scenario)',
        challenge: 'Had ideas but no real customers.',
        intervention: 'Used L.A.U.N.C.H.: made one-page plan, created 3 sample templates, contacted 20 relevant people, sold 4 packs.',
        outcome: 'Earned first revenue and learned which designs sold best.',
        lesson: 'A small launch creates real market feedback.'
      },
      terms: ['Launch Plan', 'MVP', 'Pilot', 'Revenue', 'Feedback', 'Iteration', 'Metrics'],
      analogy: 'A launch plan is like a first flight test — short, real, and full of learning.',
      takeaway: 'Launch small. Measure. Improve.',
      formulaOrMetric: 'Launch Score = Offers Sent + Users Served + Revenue/Value + Lessons Learned',
      commonMistakes: [
        'Planning forever.',
        'No clear offer.',
        'No outreach.',
        'No metric review.'
      ],
      practiceDrill: {
        title: '7-Day Side-Hustle Launch Sprint',
        steps: [
          'Step 1: Fill one-page L.A.U.N.C.H. plan.',
          'Step 2: Build MVP/sample.',
          'Step 3: Contact 10 relevant people.',
          'Step 4: Serve 1-3 users/pilot.',
          'Step 5: Review metrics and next 30-day step.'
        ]
      },
      quickTemplate: {
        title: 'L.A.U.N.C.H. One-Page Plan',
        content: 'Problem: ____\nCustomer: ____\nOffer/MVP: ____\nPrice: ____\nChannel: ____\n7-day outreach target: ____\nDelivery checklist: ____\nMetric: ____\nResult: ____\nNext 30-day improvement: ____'
      },
      selfAudit: {
        prompt: 'Did I launch a real small offer and learn from it?',
        checklist: [
          'I defined problem and customer.',
          'I created a simple offer/MVP.',
          'I did outreach.',
          'I served or tested with real users.',
          'I reviewed metrics and next step.'
        ]
      }
    }
  ],

  'digital marketing content growth': [
    {
      title: 'Digital Marketing Foundations',
      definition: 'Digital marketing is the skill of reaching the right audience with the right message through the right channel to create trust and action.',
      deepTheory: [
        'Core concept: Marketing is not posting randomly. It is understanding audience, value, message, channel, and desired action. Good marketing creates clarity and trust before asking for a sale/follow/click.',
        'Real-life example (13-25): A student club posts event flyers with no date/location clarity — low turnout. Another posts clear message, audience benefit, proof from last event, and registration link — better response.',
        'Why this matters: In the AI era, content is easy to produce but trust is hard to earn. Students, creators, freelancers, and small businesses need marketing to be discovered.',
        'Common mistake: Chasing likes instead of outcomes. Another mistake: copying trends without understanding audience. Vanity metrics can hide poor results.',
        'How to apply today: Use A.U.D.I.E.N.C.E. map before creating content. Define who you help, what they need, and what action you want.'
      ],
      framework: {
        name: 'Verdara A.U.D.I.E.N.C.E. Map',
        steps: [
          '1. Aim: who is the exact audience?',
          '2. Understand pain/goal: what do they want or struggle with?',
          '3. Deliver value: what useful message/offer can you give?',
          '4. Identify channel: where do they spend attention?',
          '5. Explain next action: follow, DM, register, buy, learn.',
          '6. Note proof: why should they trust you?',
          '7. Check ethics: honest, no spam, no manipulation.',
          '8. Evaluate result: what metric shows success?'
        ],
        matrix: 'Audience Fit vs. Message Clarity: right audience + clear value = growth; wrong audience + vague message = noise.'
      },
      caseStudy: {
        company: 'Student-led workshop promotion (realistic scenario)',
        challenge: 'Posted many reels but registrations were low.',
        intervention: 'Used A.U.D.I.E.N.C.E. map: targeted beginners, clarified benefit, added proof/testimonials, used clear registration CTA.',
        outcome: 'Improved registrations with fewer but clearer posts.',
        lesson: 'Clarity and audience fit beat random posting volume.'
      },
      terms: ['Audience', 'Value Proposition', 'Channel', 'CTA', 'Trust', 'Funnel', 'Brand'],
      analogy: 'Marketing is like a signboard — it must tell the right people what you offer and where to go next.',
      takeaway: 'Right audience + clear value + clear action = marketing.',
      formulaOrMetric: 'Message Fit = Audience Need + Clear Value + Proof + CTA',
      commonMistakes: [
        'Posting without audience clarity.',
        'No CTA.',
        'Chasing vanity metrics.',
        'Copying others blindly.'
      ],
      practiceDrill: {
        title: 'Audience Map Drill',
        steps: [
          'Step 1: Pick one offer/project/page.',
          'Step 2: Define exact audience (age, need, context).',
          'Step 3: Write their pain and desired outcome.',
          'Step 4: Choose one channel and one CTA.',
          'Step 5: Write one clear message.'
        ]
      },
      quickTemplate: {
        title: 'A.U.D.I.E.N.C.E. One-Page Map',
        content: 'Audience: ____\nPain/goal: ____\nValue: ____\nChannel: ____\nProof: ____\nCTA: ____\nSuccess metric: ____'
      },
      selfAudit: {
        prompt: 'Do I know who I am speaking to and why?',
        checklist: [
          'I defined a specific audience.',
          'I know their pain/goal.',
          'I offered clear value.',
          'I chose one channel.',
          'I added a clear CTA.'
        ]
      }
    },
    {
      title: 'Audience & Content Strategy',
      definition: 'Content strategy is planning what to create, for whom, and why — so every post builds trust and moves toward a goal.',
      deepTheory: [
        'Core concept: Strategy prevents random content. A good strategy defines audience, content pillars, message style, and posting rhythm. Consistency builds memory and trust.',
        'Real-life example (13-25): A student creator posts memes one day, coding tips next, random trends after — audience confused. Another posts 3 pillars: study tips, project demos, career lessons — audience understands value.',
        'Why this matters: Attention is crowded. Clear positioning helps people remember you. Strategy also reduces burnout because you know what to post.',
        'Common mistake: Posting only when motivated, chasing every trend, or creating content with no purpose. Another mistake: too many topics.',
        'How to apply today: Use P.O.S.T. strategy. Pick 3 content pillars and plan one week of value-first content.'
      ],
      framework: {
        name: 'Verdara P.O.S.T. Strategy',
        steps: [
          '1. Pick audience & goal: who and what outcome?',
          '2. Organize pillars: 2-3 repeatable content themes.',
          '3. Shape message: simple, useful, proof-based.',
          '4. Time consistency: realistic schedule you can sustain.'
        ],
        matrix: 'Consistency vs. Value: high consistency + high value = trust growth; high consistency + low value = noise; low consistency + high value = missed momentum.'
      },
      caseStudy: {
        company: 'Student tech creator (realistic scenario)',
        challenge: 'Posted irregularly and got no audience growth.',
        intervention: 'Used P.O.S.T.: chose beginner coding audience, 3 pillars (tips, mini projects, mistakes), posted 3 times/week.',
        outcome: 'Better profile clarity and steady follower growth over 6 weeks.',
        lesson: 'A simple repeatable strategy beats random bursts.'
      },
      terms: ['Content Pillar', 'Positioning', 'Consistency', 'Content Calendar', 'Value-first', 'Niche', 'Brand Voice'],
      analogy: 'Content strategy is like a restaurant menu — people come back when they know what you’re good at.',
      takeaway: 'Pick pillars. Deliver value. Stay consistent.',
      formulaOrMetric: 'Content Consistency = Posts Published / Posts Planned',
      commonMistakes: [
        'No niche/pillars.',
        'Inconsistent posting.',
        'Trend chasing only.',
        'No goal per post.'
      ],
      practiceDrill: {
        title: '3-Pillar Content Plan',
        steps: [
          'Step 1: Define audience and goal.',
          'Step 2: Choose 3 content pillars.',
          'Step 3: Write 5 post ideas (at least 1 per pillar).',
          'Step 4: Assign simple formats (text/carousel/reel/story).',
          'Step 5: Set a realistic weekly schedule.'
        ]
      },
      quickTemplate: {
        title: 'P.O.S.T. Weekly Plan',
        content: 'Audience: ____\nGoal: ____\nPillar 1: ____\nPillar 2: ____\nPillar 3: ____\nWeekly schedule: ____\nPost 1: ____ | CTA: ____\nPost 2: ____ | CTA: ____\nPost 3: ____ | CTA: ____'
      },
      selfAudit: {
        prompt: 'Does my content have a clear strategy?',
        checklist: [
          'I know my audience.',
          'I have 2-3 pillars.',
          'Each post has a goal/CTA.',
          'My schedule is realistic.',
          'I can stay consistent.'
        ]
      }
    },
    {
      title: 'Writing & Visual Content Basics',
      definition: 'Good digital content grabs attention, delivers value quickly, and guides the audience with a clear message and next action.',
      deepTheory: [
        'Core concept: Online content must be easy to scan. Strong content uses hook, value, proof/story, and CTA. Visuals should support clarity, not decorate confusion.',
        'Real-life example (13-25): A post starts with “Here are some tips…” and gets ignored. Better hook: “3 mistakes that make your resume ignored in 10 seconds.” Same topic, stronger attention.',
        'Why this matters: Good ideas fail with weak packaging. Clear hooks and structure help useful content reach people.',
        'Common mistake: Clickbait with no value, crowded designs, too much text, or no CTA. Another mistake: copying viral style without relevance.',
        'How to apply today: Use H.O.O.K. frame for each post. Write one strong hook, one key value, one proof/example, one CTA.'
      ],
      framework: {
        name: 'Verdara H.O.O.K. Content Frame',
        steps: [
          '1. Hook: grab attention with relevant problem/curiosity.',
          '2. Offer value: teach, solve, or inspire with substance.',
          '3. One proof/story: example, result, screenshot, lesson.',
          '4. Keep CTA clear: tell audience what to do next.'
        ],
        matrix: 'Hook Strength vs. Real Value: strong hook + real value = trust; strong hook + no value = clickbait.'
      },
      caseStudy: {
        company: 'College club Instagram page (realistic scenario)',
        challenge: 'Informative posts had low engagement and saves.',
        intervention: 'Used H.O.O.K.: stronger first line, one clear tip per slide, real event photo proof, “Register link in bio” CTA.',
        outcome: 'Higher saves and better event inquiries.',
        lesson: 'Packaging matters when the value is real.'
      },
      terms: ['Hook', 'CTA', 'Storytelling', 'Carousel', 'Copywriting', 'Visual Hierarchy', 'Repurposing'],
      analogy: 'A hook is like a shop window — it gets people to stop, but value makes them stay.',
      takeaway: 'Hook attention. Deliver value. Give next step.',
      formulaOrMetric: 'Content Quality = Hook + Value + Proof + CTA',
      commonMistakes: [
        'Weak opening.',
        'Too much information in one post.',
        'No proof/story.',
        'No CTA.'
      ],
      practiceDrill: {
        title: 'One-Post Rewrite Drill',
        steps: [
          'Step 1: Take one old post idea.',
          'Step 2: Write 3 hook options.',
          'Step 3: Keep one main value point.',
          'Step 4: Add proof/example.',
          'Step 5: Add one CTA and post/publish draft.'
        ]
      },
      quickTemplate: {
        title: 'H.O.O.K. Post Template',
        content: 'Hook: ____\nValue (3 points max):\n1) ____\n2) ____\n3) ____\nProof/story: ____\nCTA: ____'
      },
      selfAudit: {
        prompt: 'Is my content easy to understand and act on?',
        checklist: [
          'My hook is clear.',
          'I gave real value.',
          'I added proof/story.',
          'Design/text is easy to scan.',
          'I included CTA.'
        ]
      }
    },
    {
      title: 'Social Media & Channel Basics',
      definition: 'Channel strategy means choosing where to publish, optimizing profile, and building community through consistent, relevant presence.',
      deepTheory: [
        'Core concept: Not every platform is for every goal. Choose channel based on audience and content style. Profile should clearly say who you help and what to do next.',
        'Real-life example (13-25): A student wants internship opportunities but posts only random memes. Better: optimize LinkedIn/Instagram bio, post project proof and lessons, engage with relevant communities.',
        'Why this matters: Channels are distribution systems. Good distribution helps good content get seen. Community interaction builds trust faster than broadcast-only posting.',
        'Common mistake: Being on every platform with no consistency. Another mistake: no bio clarity, no pinned proof, no replies to comments/DMs.',
        'How to apply today: Use C.H.A.N.N.E.L. plan. Pick 1-2 primary channels and optimize profile for clarity and trust.'
      ],
      framework: {
        name: 'Verdara C.H.A.N.N.E.L. Plan',
        steps: [
          '1. Choose primary platform (1-2 only).',
          '2. Highlight profile: who you help + proof + CTA.',
          '3. Arrange content format by platform.',
          '4. Nurture community: reply, comment, collaborate.',
          '5. Notice what works: review weekly.',
          '6. Extend slowly: add channels only after consistency.',
          '7. Lead with consistency over hype.'
        ],
        matrix: 'Platform Fit vs. Consistency: right platform + consistent value = sustainable growth.'
      },
      caseStudy: {
        company: 'Fresher building personal brand (realistic scenario)',
        challenge: 'Tried 4 platforms and burned out.',
        intervention: 'Used C.H.A.N.N.E.L.: focused on LinkedIn + Instagram, optimized bio, posted 2 times/week, engaged 15 minutes/day.',
        outcome: 'More profile visits and meaningful connections in 30 days.',
        lesson: 'Focus beats platform overload.'
      },
      terms: ['Profile Optimization', 'Community', 'Engagement', 'Distribution', 'Algorithm', 'Primary Channel', 'Consistency'],
      analogy: 'A channel is like a shop location — pick where your audience already walks.',
      takeaway: 'Choose fewer channels. Show up consistently.',
      formulaOrMetric: 'Channel Focus = Primary Channels (1-2) + Weekly Consistent Posts + Community Actions',
      commonMistakes: [
        'Trying every platform.',
        'Unclear bio.',
        'Posting but no engagement.',
        'No weekly review.'
      ],
      practiceDrill: {
        title: 'Profile + Channel Setup Drill',
        steps: [
          'Step 1: Choose 1 primary channel.',
          'Step 2: Rewrite bio: who you help + value + CTA.',
          'Step 3: Pin/add 1 proof post/project.',
          'Step 4: Plan 3 posts for this week.',
          'Step 5: Spend 10 minutes/day engaging meaningfully.'
        ]
      },
      quickTemplate: {
        title: 'C.H.A.N.N.E.L. Profile Template',
        content: 'I help ____ with ____\nProof: ____\nContent themes: ____ / ____ / ____\nCTA: ____\nPrimary channel: ____\nWeekly post rhythm: ____'
      },
      selfAudit: {
        prompt: 'Is my channel choice and profile clear?',
        checklist: [
          'I chose 1-2 primary channels.',
          'My bio is clear.',
          'I have proof visible.',
          'I have weekly rhythm.',
          'I engage with community.'
        ]
      }
    },
    {
      title: 'Basic SEO, Email & Owned Audience',
      definition: 'Owned audience means building direct access to people (like email/community) so your growth is not fully dependent on social algorithms.',
      deepTheory: [
        'Core concept: Social platforms are rented attention; algorithms change. Owned audience (email list, community group, WhatsApp broadcast list with consent) gives direct connection.',
        'Real-life example (13-25): A creator depends only on one platform and reach drops. Another collects emails from interested students via free checklist and can notify them directly about new workshop.',
        'Why this matters: For students and small businesses, even a small owned audience is powerful. SEO/search also helps people find useful content when they need it.',
        'Common mistake: Ignoring email/list building, collecting contacts without consent, or never sending useful value. Another mistake: expecting instant SEO results.',
        'How to apply today: Use O.W.N. audience rule. Offer one useful free resource, collect contacts ethically, and send value consistently.'
      ],
      framework: {
        name: 'Verdara O.W.N. Audience Rule',
        steps: [
          '1. Offer value magnet: checklist/template/mini guide.',
          '2. Win consent: collect contacts ethically and clearly.',
          '3. Nurture with usefulness: send helpful content, not spam.'
        ],
        matrix: 'Owned vs Rented Reach: high owned audience + useful nurture = stable growth; rented-only audience = algorithm risk.'
      },
      caseStudy: {
        company: 'Student exam-prep page (realistic scenario)',
        challenge: 'Reach dropped when algorithm changed.',
        intervention: 'Used O.W.N.: offered free revision checklist, collected emails with consent, sent weekly tips.',
        outcome: 'Built direct audience and stable workshop turnout.',
        lesson: 'Owned audience protects growth from platform changes.'
      },
      terms: ['SEO', 'Search Intent', 'Owned Audience', 'Email List', 'Lead Magnet', 'Consent', 'Rented Audience'],
      analogy: 'Owned audience is like having your own contact book, not just borrowing a crowd from a mall.',
      takeaway: 'Build direct relationships, not just views.',
      formulaOrMetric: 'Owned Audience Growth = New Opt-ins - Unsubscribes (with consent)',
      commonMistakes: [
        'No owned audience.',
        'Collecting contacts without consent.',
        'Spamming after collecting contacts.',
        'Ignoring search intent.'
      ],
      practiceDrill: {
        title: 'Lead Magnet Drill',
        steps: [
          'Step 1: Create one simple value magnet (checklist/template).',
          'Step 2: Write opt-in message with clear benefit.',
          'Step 3: Ask for consent clearly.',
          'Step 4: Plan 3 follow-up value messages.',
          'Step 5: Track opt-ins and engagement.'
        ]
      },
      quickTemplate: {
        title: 'O.W.N. Opt-in Message',
        content: 'Free resource: ____\nWho it helps: ____\nBenefit: ____\nConsent line: "Reply YES to receive this and occasional useful tips. You can opt out anytime."\nFirst follow-up value: ____'
      },
      selfAudit: {
        prompt: 'Am I building audience I can reach directly?',
        checklist: [
          'I have a value magnet.',
          'I collect contacts with consent.',
          'I provide ongoing value.',
          'I avoid spam.',
          'I understand owned vs rented audience.'
        ]
      }
    },
    {
      title: 'Analytics & Improvement',
      definition: 'Marketing analytics means tracking the right numbers, learning what worked, and improving content based on evidence.',
      deepTheory: [
        'Core concept: Metrics should guide decisions, not ego. Views are not always value. Track metrics aligned to goal: reach, saves, replies, clicks, sign-ups, sales.',
        'Real-life example (13-25): A reel gets high views but no sign-ups. Another post gets fewer views but 10 inquiries. The second is better for business goal.',
        'Why this matters: Without review, you repeat mistakes. Simple analytics helps you do more of what works and fix what doesn’t.',
        'Common mistake: Tracking only likes/followers, not checking conversion, or changing everything at once. Another mistake: no baseline.',
        'How to apply today: Use S.C.O.R.E. review weekly. Pick one goal metric and one improvement experiment.'
      ],
      framework: {
        name: 'Verdara S.C.O.R.E. Review',
        steps: [
          '1. Set goal metric: what outcome matters this week?',
          '2. Collect numbers: reach, engagement, clicks, replies, conversions.',
          '3. Observe pattern: what worked and why?',
          '4. Run one experiment: change one variable.',
          '5. Evaluate next week: keep, tweak, or stop.'
        ],
        matrix: 'Vanity Metric vs. Value Metric: likes/views alone can mislead; goal-aligned metrics guide growth.'
      },
      caseStudy: {
        company: 'Small creator selling digital notes (realistic scenario)',
        challenge: 'High views but low sales.',
        intervention: 'Used S.C.O.R.E.: tracked clicks and DM inquiries, improved CTA and proof, tested two hooks.',
        outcome: 'Lower views on one post but higher DM conversions.',
        lesson: 'Measure what supports your goal, not just what looks big.'
      },
      terms: ['Reach', 'Engagement', 'Conversion', 'CTR', 'Baseline', 'Experiment', 'KPI'],
      analogy: 'Analytics is like a scoreboard — it shows what’s working, not just how busy you were.',
      takeaway: 'Track goal metrics. Test one change at a time.',
      formulaOrMetric: 'Conversion Rate = Desired Actions / Total Reached or Clicked',
      commonMistakes: [
        'Vanity-metric obsession.',
        'No goal metric.',
        'Changing too many things.',
        'Not reviewing weekly.'
      ],
      practiceDrill: {
        title: 'Weekly Content Review Drill',
        steps: [
          'Step 1: Pick one goal (followers, leads, sign-ups, sales).',
          'Step 2: Record metrics for 3 posts.',
          'Step 3: Identify best and worst performer.',
          'Step 4: Write one reason and one experiment.',
          'Step 5: Apply next week.'
        ]
      },
      quickTemplate: {
        title: 'S.C.O.R.E. Weekly Review',
        content: 'Goal: ____\nPost 1 metrics: ____\nPost 2 metrics: ____\nPost 3 metrics: ____\nBest performer: ____ why? ____\nWorst performer: ____ why? ____\nOne experiment next week: ____'
      },
      selfAudit: {
        prompt: 'Do I use metrics to improve decisions?',
        checklist: [
          'I track goal-aligned metrics.',
          'I know my best/worst content.',
          'I look for patterns.',
          'I run one experiment.',
          'I review weekly.'
        ]
      }
    },
    {
      title: 'AI-Era Content & Marketing',
      definition: 'AI-era marketing uses AI for speed and ideation while humans provide real voice, proof, ethics, and audience trust.',
      deepTheory: [
        'Core concept (AI-Era layer): AI can multiply content production, but audiences trust real humans and proof. AI karega kya: ideate hooks, draft captions/scripts, repurpose content, suggest calendars, summarize analytics. Insaan karega kya: choose audience, set truth/voice, add real proof, engage community, take responsibility.',
        'Real-life example (13-25): A student uses AI to generate 30 generic posts and gets low trust. Another uses AI for 10 ideas, picks 3, adds personal project proof and real story — gets better engagement.',
        'Risk kya: generic content, fake claims, plagiarism, copyright issues, spam, and loss of authentic voice. AI can also hallucinate facts/stats.',
        'Best prompt/workflow kya: give audience, goal, platform, tone, proof, offer, and constraints. Ask for multiple options. Human edits for truth, originality, and local context.',
        'Quality check kaise karein: fact-check, remove fake stats, add proof, keep voice human, disclose where needed, avoid spam, and respect platform/audience.'
      ],
      framework: {
        name: 'Verdara R.E.A.L. AI Content Rule',
        steps: [
          '1. Research/ideate with AI: generate options quickly.',
          '2. Edit with human voice: add story, context, proof.',
          '3. Authenticate facts: verify claims/stats/examples.',
          '4. Limit spam: publish useful content with consent/ethics.'
        ],
        matrix: 'AI Speed vs. Authentic Trust: high speed + real proof + human voice = growth; high speed + generic/fake = distrust.'
      },
      caseStudy: {
        company: 'Student creator promoting coding workshop (realistic scenario)',
        challenge: 'AI captions sounded generic and robotic.',
        intervention: 'Used R.E.A.L.: AI generated hooks, student added real class screenshots/results, verified claims, posted fewer but better posts.',
        outcome: 'Higher saves and more genuine inquiries.',
        lesson: 'AI scales content, but authenticity converts.'
      },
      terms: ['AI Draft', 'Authenticity', 'Repurposing', 'Originality', 'Disclosure', 'Proof', 'Spam'],
      analogy: 'AI is like a camera filter — useful, but fake filters can destroy trust.',
      takeaway: 'Use AI to create faster. Use proof to stay trusted.',
      formulaOrMetric: 'Trust Content Score = Useful Value + Real Proof + Authentic Voice + Accuracy',
      commonMistakes: [
        'Posting raw AI content.',
        'Fake stats or claims.',
        'No human story/proof.',
        'Spammy automation.'
      ],
      practiceDrill: {
        title: 'AI-to-Human Content Drill',
        steps: [
          'Step 1: Ask AI for 5 hooks/captions.',
          'Step 2: Pick 1 and rewrite in your voice.',
          'Step 3: Add real proof/example.',
          'Step 4: Fact-check claims.',
          'Step 5: Publish and track response.'
        ]
      },
      quickTemplate: {
        title: 'R.E.A.L. AI Content Prompt',
        content: 'Role: Content assistant.\nAudience: ____\nPlatform: ____\nGoal: ____\nTone: ____\nReal proof I can include: ____\nOffer/CTA: ____\n\nGive 5 hook options and 2 caption drafts. No fake stats, no exaggerated claims. Keep it simple and human.'
      },
      selfAudit: {
        prompt: 'Is my AI-assisted content real and trustworthy?',
        checklist: [
          'I used AI for ideation/drafts.',
          'I added my real voice/proof.',
          'I fact-checked claims.',
          'I avoided spam/generic copy.',
          'I kept content useful.'
        ]
      }
    },
    {
      title: 'Capstone: 7-Day Content Growth Sprint',
      definition: 'The capstone proves digital marketing skill by planning, publishing, measuring, and improving a real 7-day content sprint.',
      deepTheory: [
        'Core concept: Marketing skill grows by shipping. A 7-day sprint creates real feedback from audience behavior. Small experiments teach faster than theory.',
        'Real-life example (13-25): A student plans 3 useful posts for a club or personal page, publishes with clear CTA, reviews metrics, and improves next week.',
        'Why this matters: Execution + review builds confidence. You learn what your audience values and how to communicate clearly.',
        'Common mistake: Planning but not posting, or posting but not reviewing. Another mistake: judging success by likes only.',
        'How to apply today: Use M.E.D.I.A. capstone. Plan 3-5 posts, publish, measure, and improve one thing.'
      ],
      framework: {
        name: 'Verdara M.E.D.I.A. Capstone',
        steps: [
          '1. Map audience & goal.',
          '2. Execute content plan (3-5 posts/messages).',
          '3. Drive distribution (post, share, engage).',
          '4. Inspect metrics (goal metric + support metrics).',
          '5. Adjust next 7-day plan.'
        ],
        matrix: 'Execution vs. Learning: publish + review = growth; publish without review = guesswork.'
      },
      caseStudy: {
        company: 'Student promoting portfolio page (realistic scenario)',
        challenge: 'Posted randomly with no growth system.',
        intervention: 'Ran M.E.D.I.A. sprint: 3 posts, 1 story, 1 value DM campaign, weekly review.',
        outcome: 'Improved profile clicks and got 4 meaningful inquiries.',
        lesson: 'Small measured sprints build real digital growth skill.'
      },
      terms: ['Content Sprint', 'Calendar', 'KPI', 'CTA', 'Iteration', 'Distribution', 'Review'],
      analogy: 'A content sprint is like a fitness week — consistency and tracking matter more than one perfect workout.',
      takeaway: 'Plan. Publish. Measure. Improve.',
      formulaOrMetric: 'Sprint Score = Planned Posts Done + Goal Metric Result + Lessons Applied',
      commonMistakes: [
        'No posting schedule.',
        'No CTA.',
        'No review.',
        'Giving up after one week.'
      ],
      practiceDrill: {
        title: '7-Day Content Sprint',
        steps: [
          'Step 1: Choose audience and one goal.',
          'Step 2: Plan 3-5 content pieces.',
          'Step 3: Publish and engage daily 10 minutes.',
          'Step 4: Track goal metric.',
          'Step 5: Review and plan next sprint.'
        ]
      },
      quickTemplate: {
        title: 'M.E.D.I.A. Sprint Scorecard',
        content: 'Audience: ____\nGoal metric: ____\nPillar: ____\nPost 1: ____ | CTA: ____ | result: ____\nPost 2: ____ | CTA: ____ | result: ____\nPost 3: ____ | CTA: ____ | result: ____\nBest post: ____\nLesson: ____\nNext experiment: ____'
      },
      selfAudit: {
        prompt: 'Did I run a real content sprint with review?',
        checklist: [
          'I planned content with goal.',
          'I published consistently.',
          'I used CTAs.',
          'I tracked metrics.',
          'I chose one improvement experiment.'
        ]
      }
    }
  ],

  'data literacy spreadsheets dashboards': [
    {
      title: 'Data Literacy Foundations',
      definition: 'Data literacy is the ability to read, question, and use data to understand situations and make better decisions.',
      deepTheory: [
        'Core concept: Data is information in numbers, text, dates, or categories. Data literacy is not about being a mathematician — it is about asking the right questions: What does this number mean? Where did it come from? What is missing?',
        'Real-life example (13-25): A student sees "80% attendance" but doesn’t know if it’s safe. A small business owner sees sales went up but profit went down. A creator sees views up but followers flat. Numbers need context.',
        'Why this matters: School projects, internships, office work, and businesses all use data. People who can read data avoid bad decisions and explain choices clearly.',
        'Common mistake: Believing numbers without context, confusing average with reality, or using wrong data for the question. Another mistake: making charts before understanding the question.',
        'How to apply today: Use D.A.T.A. thinking frame. Define question, collect relevant data, analyze pattern, and turn it into action.'
      ],
      framework: {
        name: 'Verdara D.A.T.A. Thinking Frame',
        steps: [
          '1. Define question: what decision/problem are you trying to solve?',
          '2. Acquire data: what data is needed and where from?',
          '3. Think/check: is data accurate, complete, and relevant?',
          '4. Act on insight: what should you do next?'
        ],
        matrix: 'Data Quality vs. Decision Impact: high-quality data + clear question = good decision; poor data + confident decision = costly mistake.'
      },
      caseStudy: {
        company: 'Student tracking monthly expenses (realistic scenario)',
        challenge: 'Felt “money disappears” but didn’t know where.',
        intervention: 'Used D.A.T.A.: defined question (where is money going?), collected 30-day expense data, checked categories, found food/delivery overspend.',
        outcome: 'Reduced avoidable spending by 15% next month.',
        lesson: 'Simple data can reveal hidden patterns.'
      },
      terms: ['Data', 'Insight', 'Metric', 'Average', 'Outlier', 'Data Quality', 'Context'],
      analogy: 'Data is like ingredients; insight is the cooked meal. Raw ingredients alone don’t feed you.',
      takeaway: 'Ask a question first. Then use data.',
      formulaOrMetric: 'Decision Quality = Right Question + Reliable Data + Clear Insight',
      commonMistakes: [
        'No clear question.',
        'Blind trust in numbers.',
        'Ignoring missing data.',
        'Confusing correlation with cause.'
      ],
      practiceDrill: {
        title: 'Personal Data Question Drill',
        steps: [
          'Step 1: Pick one question (spending, study hours, sleep, sales, followers).',
          'Step 2: List data needed.',
          'Step 3: Collect 7 days of data.',
          'Step 4: Write 1 pattern you see.',
          'Step 5: Write 1 action to take.'
        ]
      },
      quickTemplate: {
        title: 'D.A.T.A. Question Card',
        content: 'Question: ____\nData needed: ____\nSource: ____\nData quality check: ____\nPattern/insight: ____\nAction: ____'
      },
      selfAudit: {
        prompt: 'Did I use data to answer a real question?',
        checklist: [
          'I defined a clear question.',
          'I used relevant data.',
          'I checked quality/context.',
          'I found a pattern.',
          'I chose an action.'
        ]
      }
    },
    {
      title: 'Spreadsheet Basics',
      definition: 'Spreadsheets are practical tools to organize, calculate, and analyze data using rows, columns, formulas, and filters.',
      deepTheory: [
        'Core concept: A spreadsheet is a structured table. Rows are records, columns are fields. Good structure makes analysis easy. Formulas automate calculations and reduce manual mistakes.',
        'Real-life example (13-25): A student tracks marks by subject and test. A freelancer tracks clients, payments, due dates. A club tracks event budget. One clean sheet can replace confusion.',
        'Why this matters: Spreadsheets are used in almost every office and many personal workflows. Basic spreadsheet skill gives immediate practical power.',
        'Common mistake: Messy tables (mixed data in one cell, no headers, empty random rows), manual calculations, and no formatting for dates/numbers.',
        'How to apply today: Use S.H.E.E.T. basics. Create a clean table with headers, one value per cell, and simple formulas (SUM, AVERAGE, COUNT).'
      ],
      framework: {
        name: 'Verdara S.H.E.E.T. Basics',
        steps: [
          '1. Structure table: clear headers, one record per row.',
          '2. Handle formats: date/number/currency/text correctly.',
          '3. Enter formulas: SUM, AVERAGE, COUNT, IF basics.',
          '4. Examine with filters/sort: find patterns quickly.',
          '5. Tidy layout: freeze headers, readable columns, no clutter.'
        ],
        matrix: 'Structure Quality vs. Analysis Speed: clean structure = fast analysis; messy sheet = errors and confusion.'
      },
      caseStudy: {
        company: 'Fresher tracking job applications (realistic scenario)',
        challenge: 'Lost track of where they applied and follow-up dates.',
        intervention: 'Used S.H.E.E.T.: created tracker with company, role, date, status, follow-up date, notes; filtered by status.',
        outcome: 'Improved follow-up consistency and reduced missed opportunities.',
        lesson: 'A simple sheet can become a personal system.'
      },
      terms: ['Row', 'Column', 'Cell', 'Formula', 'Filter', 'Sort', 'Header'],
      analogy: 'A spreadsheet is like a digital cupboard with labeled boxes — easy to find things when organized.',
      takeaway: 'Clean structure first, formulas second.',
      formulaOrMetric: 'Sheet Health = Clear Headers + Consistent Formats + Working Formulas',
      commonMistakes: [
        'No headers or mixed headers.',
        'Multiple values in one cell.',
        'Manual totals instead of formulas.',
        'Wrong date/number formats.'
      ],
      practiceDrill: {
        title: 'Build a Tracker Drill',
        steps: [
          'Step 1: Create table with 5 columns and 10 rows.',
          'Step 2: Add clear headers.',
          'Step 3: Use SUM or AVERAGE formula.',
          'Step 4: Sort/filter by one column.',
          'Step 5: Check for format consistency.'
        ]
      },
      quickTemplate: {
        title: 'S.H.E.E.T. Tracker Template',
        content: 'Columns: Date | Item/Task | Category | Amount/Status | Notes\nFormula examples:\n- Total: =SUM(D2:D20)\n- Average: =AVERAGE(D2:D20)\n- Count: =COUNT(A2:A20)'
      },
      selfAudit: {
        prompt: 'Is my spreadsheet clean and usable?',
        checklist: [
          'I used clear headers.',
          'One value per cell.',
          'Formats are consistent.',
          'I used formulas.',
          'I can filter/sort easily.'
        ]
      }
    },
    {
      title: 'Data Cleaning & Accuracy',
      definition: 'Data cleaning is the process of fixing errors, duplicates, missing values, and inconsistent formats so analysis is trustworthy.',
      deepTheory: [
        'Core concept: Bad data leads to bad decisions. Cleaning means making data accurate, consistent, and complete enough for the question. “Garbage in, garbage out.”',
        'Real-life example (13-25): A club budget sheet has “500”, “Rs 500”, “500/-” and blank cells. Totals become wrong. A student survey has duplicate responses. Insights become misleading.',
        'Why this matters: Most real-world data is messy. The ability to clean data is a practical superpower in studies, internships, and office work.',
        'Common mistake: Analyzing before cleaning, deleting data without thinking, or hiding missing values. Another mistake: inconsistent categories (“UPI”, “upi”, “U.P.I.”).',
        'How to apply today: Use C.L.E.A.N. routine. Check duplicates, missing values, formats, and obvious errors before calculating.'
      ],
      framework: {
        name: 'Verdara C.L.E.A.N. Data Routine',
        steps: [
          '1. Check duplicates and extra spaces.',
          '2. Look for missing values and outliers.',
          '3. Ensure consistent formats/categories.',
          '4. Align numbers/dates/units.',
          '5. Note assumptions and cleaned changes.'
        ],
        matrix: 'Data Cleanliness vs. Trust: clean data = reliable insight; dirty data = false confidence.'
      },
      caseStudy: {
        company: 'College event registration sheet (realistic scenario)',
        challenge: 'Duplicate entries and inconsistent payment status caused wrong headcount.',
        intervention: 'Used C.L.E.A.N.: removed duplicates, standardized “Paid/Pending”, fixed date formats, marked missing phone numbers.',
        outcome: 'Accurate headcount and smoother event planning.',
        lesson: 'Cleaning before analysis prevents embarrassing mistakes.'
      },
      terms: ['Data Cleaning', 'Duplicate', 'Missing Value', 'Outlier', 'Consistency', 'Validation', 'Format'],
      analogy: 'Cleaning data is like washing vegetables before cooking — skip it and the result suffers.',
      takeaway: 'Clean first. Analyze second.',
      formulaOrMetric: 'Data Error Rate = Error Rows / Total Rows',
      commonMistakes: [
        'Analyzing messy data.',
        'Ignoring duplicates.',
        'Inconsistent category names.',
        'No record of cleaning changes.'
      ],
      practiceDrill: {
        title: 'Messy Sheet Cleanup Drill',
        steps: [
          'Step 1: Create 10 rows with 3 intentional errors (duplicate, missing, format mismatch).',
          'Step 2: Find and fix them using C.L.E.A.N.',
          'Step 3: Standardize categories.',
          'Step 4: Recalculate total/average.',
          'Step 5: Note what changed.'
        ]
      },
      quickTemplate: {
        title: 'C.L.E.A.N. Checklist',
        content: 'Duplicates removed: [ ]\nMissing values marked: [ ]\nFormats standardized: [ ]\nCategories consistent: [ ]\nOutliers checked: [ ]\nAssumptions noted: ____'
      },
      selfAudit: {
        prompt: 'Can I trust this dataset?',
        checklist: [
          'I checked duplicates.',
          'I handled missing values.',
          'I standardized formats.',
          'I checked outliers/errors.',
          'I documented cleaning steps.'
        ]
      }
    },
    {
      title: 'Charts & Visual Thinking',
      definition: 'Data visualization is the skill of choosing the right chart and labels to communicate patterns honestly and clearly.',
      deepTheory: [
        'Core concept: Charts should answer a question, not decorate. Choose chart by purpose: trend over time (line), comparison (bar), part of whole (careful pie), distribution (histogram).',
        'Real-life example (13-25): A student shows monthly study hours as pie chart (confusing) instead of line chart. A project team uses 3D chart that hides real values. Simple chart wins.',
        'Why this matters: Good visuals help people understand quickly. Bad visuals mislead and damage credibility.',
        'Common mistake: Wrong chart type, no labels, truncated axes, too many colors, or cherry-picked data. Another mistake: showing chart without takeaway.',
        'How to apply today: Use C.H.A.R.T. rule. Choose right chart, label clearly, be honest, and state one insight.'
      ],
      framework: {
        name: 'Verdara C.H.A.R.T. Rule',
        steps: [
          '1. Choose chart for the question.',
          '2. Highlight key message (one insight).',
          '3. Add labels/units/time period.',
          '4. Represent honestly (no misleading scale).',
          '5. Tell action/next step.'
        ],
        matrix: 'Clarity vs. Honesty: clear + honest chart = trust; flashy + misleading chart = manipulation.'
      },
      caseStudy: {
        company: 'Student presenting project survey results (realistic scenario)',
        challenge: 'Used confusing chart and audience didn’t understand result.',
        intervention: 'Used C.H.A.R.T.: switched to simple bar chart, added labels, highlighted top 2 issues.',
        outcome: 'Audience understood findings in under 1 minute.',
        lesson: 'Simple honest visuals communicate faster.'
      },
      terms: ['Bar Chart', 'Line Chart', 'Pie Chart', 'Axis', 'Label', 'Trend', 'Visualization'],
      analogy: 'A chart is like a map — it should make the route obvious, not artistic confusion.',
      takeaway: 'Pick the right chart. Show one clear insight.',
      formulaOrMetric: 'Chart Clarity = Right Chart + Labels + Honest Scale + One Takeaway',
      commonMistakes: [
        'Wrong chart type.',
        'Missing labels/units.',
        'Misleading axes.',
        'Too much clutter.'
      ],
      practiceDrill: {
        title: 'Chart Choice Drill',
        steps: [
          'Step 1: Pick a dataset (expenses, marks, attendance, sales).',
          'Step 2: Write the question you want chart to answer.',
          'Step 3: Choose best chart type.',
          'Step 4: Add labels and one insight sentence.',
          'Step 5: Check if scale is honest.'
        ]
      },
      quickTemplate: {
        title: 'C.H.A.R.T. Caption',
        content: 'Question: ____\nChart type: ____\nWhat it shows: ____\nKey insight: ____\nAction: ____'
      },
      selfAudit: {
        prompt: 'Does my chart communicate truth clearly?',
        checklist: [
          'Chart type matches question.',
          'Labels and units are clear.',
          'Scale is honest.',
          'I highlighted one insight.',
          'I included action/takeaway.'
        ]
      }
    },
    {
      title: 'Metrics & Decision Making',
      definition: 'Metrics are meaningful numbers tied to goals; good decision-making uses metrics with context, not numbers alone.',
      deepTheory: [
        'Core concept: A metric is useful only when connected to a goal. Track a few key metrics (KPIs), compare with baseline, and look at trends. One number without context can mislead.',
        'Real-life example (13-25): A student studies 5 hours/day but scores don’t improve (effort metric without outcome). A shop gets more visitors but fewer purchases. You need the right metric.',
        'Why this matters: Metrics help in study planning, projects, internships, and business. They turn opinions into informed decisions.',
        'Common mistake: Tracking too many metrics, choosing vanity metrics, or ignoring context. Another mistake: reacting to one-day change.',
        'How to apply today: Use M.E.T.R.I.C. lens. Choose goal, baseline, trend, and decision rule.'
      ],
      framework: {
        name: 'Verdara M.E.T.R.I.C. Decision Lens',
        steps: [
          '1. Measure goal: what outcome matters?',
          '2. Establish baseline: current starting point.',
          '3. Track trend: over time, not one point.',
          '4. Review context: what influenced the number?',
          '5. Interpret with caution: avoid overclaim.',
          '6. Choose action: continue, tweak, or stop.'
        ],
        matrix: 'Metric Quality vs. Context: good metric + context = smart decision; good metric + no context = wrong conclusion.'
      },
      caseStudy: {
        company: 'Student improving exam prep (realistic scenario)',
        challenge: 'Studied long hours but mock scores were flat.',
        intervention: 'Used M.E.T.R.I.C.: tracked mock score trend, error types, focused hours; changed method to practice tests.',
        outcome: 'Mock score improved by 12% in 4 weeks.',
        lesson: 'Track outcome metrics, not just effort.'
      },
      terms: ['KPI', 'Baseline', 'Trend', 'Vanity Metric', 'Outcome Metric', 'Context', 'Decision Rule'],
      analogy: 'Metrics are like a health report — one number matters only with context and trend.',
      takeaway: 'Pick few metrics. Watch trend. Decide action.',
      formulaOrMetric: 'Improvement % = ((New - Baseline) / Baseline) × 100',
      commonMistakes: [
        'Too many metrics.',
        'No baseline.',
        'One-day overreaction.',
        'Ignoring context.'
      ],
      practiceDrill: {
        title: 'Metric Selection Drill',
        steps: [
          'Step 1: Choose one goal (study, money, content, project).',
          'Step 2: Pick 1 outcome metric and 1 effort metric.',
          'Step 3: Record baseline.',
          'Step 4: Track for 7 days.',
          'Step 5: Decide one action from trend.'
        ]
      },
      quickTemplate: {
        title: 'M.E.T.R.I.C. Tracker',
        content: 'Goal: ____\nOutcome metric: ____\nEffort metric: ____\nBaseline: ____\nCurrent: ____\nTrend: ____\nContext: ____\nAction: ____'
      },
      selfAudit: {
        prompt: 'Am I tracking metrics that lead to action?',
        checklist: [
          'I chose goal-aligned metrics.',
          'I have baseline.',
          'I tracked trend.',
          'I considered context.',
          'I took action.'
        ]
      }
    },
    {
      title: 'Simple Dashboards',
      definition: 'A dashboard is a one-page view of key metrics that helps you monitor progress and take action quickly.',
      deepTheory: [
        'Core concept: A dashboard is not a data dump. It shows only key numbers, trends, and status needed for decisions. Good dashboards answer: what is happening and what should I do?',
        'Real-life example (13-25): A student dashboard tracks study hours, mock scores, pending chapters. A side-hustle dashboard tracks leads, sales, expenses, profit. A club dashboard tracks registrations and budget.',
        'Why this matters: Dashboards save time and improve review discipline. They make progress visible and problems early.',
        'Common mistake: Too many charts, no purpose, no action column, or outdated data. Another mistake: beautiful but useless dashboard.',
        'How to apply today: Use B.O.A.R.D. frame. Keep 3-5 key metrics, trend, and action note on one page.'
      ],
      framework: {
        name: 'Verdara B.O.A.R.D. Dashboard Frame',
        steps: [
          '1. Build for one goal/audience.',
          '2. Only key metrics (3-5).',
          '3. Arrange by priority: status, trend, action.',
          '4. Refresh regularly (daily/weekly).',
          '5. Decide action from every review.'
        ],
        matrix: 'Simplicity vs. Usefulness: few key metrics + clear action = useful dashboard; many metrics + no action = clutter.'
      },
      caseStudy: {
        company: 'Fresher managing side hustle + learning (realistic scenario)',
        challenge: 'Tracked many things but missed key issues.',
        intervention: 'Used B.O.A.R.D.: one-page weekly dashboard with leads, revenue, expenses, learning hours, top task.',
        outcome: 'Weekly reviews became faster and decisions clearer.',
        lesson: 'A dashboard should drive action, not just display numbers.'
      },
      terms: ['Dashboard', 'KPI', 'Status', 'Trend', 'Review Cadence', 'Widget', 'Action Item'],
      analogy: 'A dashboard is like a car dashboard — speed, fuel, warning lights; not every engine detail.',
      takeaway: 'Show few key metrics and one clear action.',
      formulaOrMetric: 'Dashboard Usefulness = Key Metrics + Update Cadence + Action Taken',
      commonMistakes: [
        'Too many metrics.',
        'No update schedule.',
        'No action notes.',
        'Confusing layout.'
      ],
      practiceDrill: {
        title: 'One-Page Dashboard Drill',
        steps: [
          'Step 1: Choose one goal (study/money/project).',
          'Step 2: Pick 3-5 key metrics.',
          'Step 3: Create simple table/chart view.',
          'Step 4: Add status (green/yellow/red) or trend.',
          'Step 5: Write one action for next week.'
        ]
      },
      quickTemplate: {
        title: 'B.O.A.R.D. Dashboard',
        content: 'Goal: ____\nMetric 1: ____ | Baseline: __ | Current: __ | Trend: __\nMetric 2: ____ | Baseline: __ | Current: __ | Trend: __\nMetric 3: ____ | Baseline: __ | Current: __ | Trend: __\nTop issue: ____\nAction next week: ____'
      },
      selfAudit: {
        prompt: 'Does my dashboard help me act?',
        checklist: [
          'I limited to key metrics.',
          'I can read it quickly.',
          'I update it regularly.',
          'It shows trend/status.',
          'I end with action.'
        ]
      }
    },
    {
      title: 'AI-Era Data Work: AI Helps, You Verify',
      definition: 'AI-era data work uses AI for formulas, summaries, and charts while humans verify accuracy, privacy, and business meaning.',
      deepTheory: [
        'Core concept (AI-Era layer): AI can speed spreadsheet and analysis work, but wrong AI outputs can look confident. AI karega kya: suggest formulas, clean-up steps, chart ideas, summaries, SQL/excel patterns. Insaan karega kya: define question, check data, verify formula/result, protect sensitive data, make decision.',
        'Real-life example (13-25): A student asks AI for an Excel formula and gets wrong range. Without checking, totals are wrong. Another student tests formula on sample rows and catches error.',
        'Risk kya: wrong formulas, fake insights, privacy leaks (uploading sensitive data), and overtrusting summaries. AI may miss context.',
        'Best prompt/workflow kya: share column structure (not sensitive values), ask for formula + explanation + test case. Then test on sample data and edge cases.',
        'Quality check kaise karein: test formula on known rows, check totals manually for small sample, verify chart labels/units, remove private data before using AI, and apply human judgment.'
      ],
      framework: {
        name: 'Verdara A.U.D.I.T. Data Check',
        steps: [
          '1. Ask clear question and provide column structure (no sensitive data).',
          '2. Use AI for formula/chart/summary suggestion.',
          '3. Double-check with sample rows and edge cases.',
          '4. Inspect privacy: remove personal/confidential values.',
          '5. Take decision with human context.'
        ],
        matrix: 'AI Speed vs. Data Accuracy: fast AI + human audit = productivity; fast AI + no audit = wrong decisions.'
      },
      caseStudy: {
        company: 'Intern preparing weekly report (realistic scenario)',
        challenge: 'Used AI formula without testing and reported wrong totals.',
        intervention: 'Applied A.U.D.I.T.: tested formula on 5 rows manually, fixed range, removed client names before prompting AI.',
        outcome: 'Correct report and safer data handling.',
        lesson: 'AI in data work must always be audited.'
      },
      terms: ['Formula Audit', 'Edge Case', 'Data Privacy', 'Hallucination', 'Human-in-the-loop', 'Sample Test', 'Anomaly'],
      analogy: 'AI in spreadsheets is like a calculator with fast fingers — useful, but you must still check the answer.',
      takeaway: 'Use AI for speed. Audit for truth.',
      formulaOrMetric: 'AI Data Accuracy = Correct Outputs / Tested Outputs',
      commonMistakes: [
        'Trusting AI formula blindly.',
        'Sharing sensitive raw data.',
        'No sample-row testing.',
        'Ignoring context in AI summary.'
      ],
      practiceDrill: {
        title: 'AI Formula Audit Drill',
        steps: [
          'Step 1: Create a small table (10 rows).',
          'Step 2: Ask AI for formula using column names only.',
          'Step 3: Test formula on 3 known rows manually.',
          'Step 4: Test one edge case (blank/zero).',
          'Step 5: Finalize only after audit passes.'
        ]
      },
      quickTemplate: {
        title: 'A.U.D.I.T. Prompt',
        content: 'I have a spreadsheet with columns: [list columns]. No sensitive data.\nGoal: ____\nPlease suggest: 1) formula, 2) explanation, 3) 2 test cases, 4) common mistakes. I will verify manually before using.'
      },
      selfAudit: {
        prompt: 'Do I audit AI-assisted data work?',
        checklist: [
          'I defined question clearly.',
          'I did not share sensitive data.',
          'I tested formula on samples.',
          'I checked edge cases.',
          'I used human judgment for final decision.'
        ]
      }
    },
    {
      title: 'Capstone: Personal/Project Dashboard',
      definition: 'The capstone proves data skill by building a small clean dataset, analyzing it, and presenting a one-page dashboard with a clear decision recommendation.',
      deepTheory: [
        'Core concept: Data skill becomes real when you can go from question to action. This capstone uses a full cycle: question, collect, clean, analyze, visualize, decide.',
        'Real-life example (13-25): Track 30 days of expenses, 14 days of study hours, club event leads, or side-hustle sales. Build one-page dashboard and recommend one decision.',
        'Why this matters: This creates proof-of-work for internships and jobs. It also improves personal decision-making.',
        'Common mistake: Fancy charts with no question or action. Another mistake: dirty data. Keep it simple and honest.',
        'How to apply today: Build D.A.S.H. capstone with 3-5 metrics and one recommendation.'
      ],
      framework: {
        name: 'Verdara D.A.S.H. Capstone',
        steps: [
          '1. Define question and goal.',
          '2. Arrange and clean dataset.',
          '3. Show 3-5 key metrics/charts.',
          '4. Highlight decision and next action.'
        ],
        matrix: 'Insight vs. Action: clear insight + action recommendation = useful dashboard; chart-only project = incomplete.'
      },
      caseStudy: {
        company: 'Student personal expense dashboard (realistic scenario)',
        challenge: 'No clarity on monthly spending pattern.',
        intervention: 'Built D.A.S.H.: collected 30-day data, cleaned categories, created 3 charts/metrics, recommended spending cap.',
        outcome: 'Identified top leak and planned savings action.',
        lesson: 'A simple dashboard can change real behavior.'
      },
      terms: ['Dataset', 'Dashboard', 'Insight', 'Recommendation', 'Metric', 'Cleaning', 'Decision'],
      analogy: 'A capstone dashboard is like a report card for a decision — it shows status and next move.',
      takeaway: 'Turn data into a decision.',
      formulaOrMetric: 'Capstone Quality = Clean Data + Right Metrics + Clear Insight + Action',
      commonMistakes: [
        'No clear question.',
        'Unclean data.',
        'Too many charts.',
        'No recommendation.'
      ],
      practiceDrill: {
        title: '7-Day Data Dashboard Sprint',
        steps: [
          'Step 1: Pick one question and dataset.',
          'Step 2: Collect/enter 20-50 rows.',
          'Step 3: Clean data with C.L.E.A.N.',
          'Step 4: Build one-page dashboard (3-5 metrics).',
          'Step 5: Write one decision recommendation.'
        ]
      },
      quickTemplate: {
        title: 'D.A.S.H. Dashboard Report',
        content: 'Question: ____\nDataset: ____\nMetrics: 1) __ 2) __ 3) __\nKey insight: ____\nRecommendation: ____\nNext action (7 days): ____'
      },
      selfAudit: {
        prompt: 'Did I turn data into a useful decision?',
        checklist: [
          'I started with a clear question.',
          'I cleaned the data.',
          'I used right metrics/charts.',
          'I wrote a clear insight.',
          'I recommended an action.'
        ]
      }
    }
  ],

  'leadership ownership team execution': [
    {
      title: 'Leadership Foundations & Ownership',
      definition: 'Leadership is the ability to take responsibility, create clarity, and help a group move toward a goal — with or without a formal title.',
      deepTheory: [
        'Core concept: Leadership is not a position; it is behavior. A leader notices problems, takes ownership, communicates clearly, and supports the team. Students and freshers can lead in projects, clubs, and internships.',
        'Real-life example (13-25): In a group project, everyone waits. One student creates a task list, assigns roles, and sets a check-in — that is leadership. In internship, a fresher flags a risk early and proposes a fix.',
        'Why this matters: Teams need ownership. Employers and colleges value people who make work easier for others and move things forward.',
        'Common mistake: Thinking leadership means bossing people. Another mistake: waiting for permission to be useful. Leadership starts with responsibility.',
        'How to apply today: Use O.W.N.I.T. Pick one problem, own the next step, communicate clearly, and follow through.'
      ],
      framework: {
        name: 'Verdara O.W.N.I.T. Leadership Frame',
        steps: [
          '1. Observe the gap/problem.',
          '2. Willingness: take responsibility (no blame game).',
          '3. Name next step: clear action.',
          '4. Involve others: roles/support.',
          '5. Track follow-through.'
        ],
        matrix: 'Responsibility vs. Blame: high responsibility + action = leadership; high blame + no action = stagnation.'
      },
      caseStudy: {
        company: 'College fest team (realistic scenario)',
        challenge: 'Tasks were confused and everyone assumed someone else would do them.',
        intervention: 'One member used O.W.N.I.T.: listed gaps, took ownership of coordination, assigned tasks, tracked progress.',
        outcome: 'Event tasks completed on time with fewer conflicts.',
        lesson: 'Ownership creates momentum.'
      },
      terms: ['Leadership', 'Ownership', 'Initiative', 'Accountability', 'Trust', 'Responsibility', 'Follow-through'],
      analogy: 'Leadership is like picking up the loose ball in a game — you don’t need captain title to act.',
      takeaway: 'Lead by taking ownership, not by waiting for title.',
      formulaOrMetric: 'Ownership Score = Problems Flagged + Actions Taken + Follow-through Completed',
      commonMistakes: ['Waiting for title', 'Blaming others', 'Taking control without clarity', 'Not following through'],
      practiceDrill: { title: 'Ownership Drill', steps: ['Step 1: Identify one gap in a team/class project.', 'Step 2: Write one action you can take.', 'Step 3: Communicate it clearly.', 'Step 4: Do it within 24 hours.', 'Step 5: Report outcome.'] },
      quickTemplate: { title: 'O.W.N.I.T. Message', content: 'Gap I noticed: ____\nI can own: ____\nNext step: ____\nHelp needed: ____\nDeadline/check-in: ____' },
      selfAudit: { prompt: 'Did I act like an owner today?', checklist: ['I noticed a gap.', 'I took responsibility.', 'I proposed next step.', 'I involved others clearly.', 'I followed through.'] }
    },
    {
      title: 'Decision Making & Priorities',
      definition: 'Leadership decision-making is choosing a clear next action using goals, trade-offs, and available information under pressure.',
      deepTheory: [
        'Core concept: Leaders make decisions with imperfect information. Waiting for perfect certainty delays teams. Good decisions define criteria, compare options, and accept trade-offs.',
        'Real-life example (13-25): Project deadline near, team must choose: full feature or working demo. A good leader chooses based on goal, time, and impact, then communicates clearly.',
        'Why this matters: Indecision creates confusion. Clear decisions create movement, even when not perfect.',
        'Common mistake: Delaying decisions, deciding by mood, or hiding trade-offs. Another mistake: not explaining the why.',
        'How to apply today: Use D.E.C.I.D.E. Define problem, options, criteria, choose, communicate, evaluate.'
      ],
      framework: {
        name: 'Verdara D.E.C.I.D.E. Method',
        steps: [
          '1. Define the decision/problem.',
          '2. Establish options (2-3).',
          '3. Choose criteria (impact, time, cost, risk).',
          '4. Identify best option and trade-off.',
          '5. Declare decision and owner.',
          '6. Evaluate result after action.'
        ],
        matrix: 'Speed vs. Quality: fast informed decision > slow perfect delay; reckless fast decision = risk.'
      },
      caseStudy: { company: 'Intern team before demo (realistic scenario)', challenge: 'Team argued over extra features and risked missing demo.', intervention: 'Used D.E.C.I.D.E.: prioritized working core demo, postponed extras, assigned owners.', outcome: 'Delivered demo on time and planned extras after.', lesson: 'Clear priorities protect outcomes.' },
      terms: ['Decision Criteria', 'Trade-off', 'Priority', 'Option', 'Risk', 'Impact', 'Alignment'],
      analogy: 'Decision-making is like choosing a route in traffic — best route depends on time, road, and destination.',
      takeaway: 'Decide with criteria. Communicate the why.',
      formulaOrMetric: 'Decision Clarity = Criteria + Chosen Option + Owner + Next Step',
      commonMistakes: ['No criteria', 'Too many options', 'No owner', 'No review'],
      practiceDrill: { title: 'Decision Drill', steps: ['Step 1: Write one real decision.', 'Step 2: List 2-3 options.', 'Step 3: Score by impact/time/risk.', 'Step 4: Choose and communicate.', 'Step 5: Review after action.'] },
      quickTemplate: { title: 'D.E.C.I.D.E. Sheet', content: 'Decision: ____\nOptions: A__ B__ C__\nCriteria: ____\nTrade-off: ____\nFinal decision: ____\nOwner: ____\nReview date: ____' },
      selfAudit: { prompt: 'Did I make a clear, reasoned decision?', checklist: ['I defined the problem.', 'I used criteria.', 'I accepted trade-off.', 'I communicated clearly.', 'I set review.'] }
    },
    {
      title: 'Delegation & Team Clarity',
      definition: 'Delegation is assigning work with clear outcomes, context, and support so the team can execute without confusion.',
      deepTheory: [
        'Core concept: Doing everything yourself is not leadership. Delegation means giving the right task to the right person with clarity. It builds team capacity and trust.',
        'Real-life example (13-25): A club leader does all design, writing, and coordination, then burns out. Better: delegate with clear brief, deadline, and check-in.',
        'Why this matters: Teams scale through clarity. Delegation helps others grow and prevents bottlenecks.',
        'Common mistake: Dumping tasks without context, micromanaging every step, or delegating without deadline/check-in.',
        'How to apply today: Use D.E.L.E.G.A.T.E. Define outcome, explain why, set limits, give support, and check progress.'
      ],
      framework: {
        name: 'Verdara D.E.L.E.G.A.T.E. Frame',
        steps: [
          '1. Define outcome clearly.',
          '2. Explain context/why.',
          '3. Let owner know authority and limits.',
          '4. Equip with resources/support.',
          '5. Give deadline and check-in.',
          '6. Agree on success criteria.',
          '7. Trust but track progress.',
          '8. Encourage and review.'
        ],
        matrix: 'Control vs. Trust: clear brief + trust = growth; no brief + micromanage = frustration.'
      },
      caseStudy: { company: 'Project leader in college team (realistic scenario)', challenge: 'Leader micromanaged and team stopped taking initiative.', intervention: 'Used D.E.L.E.G.A.T.E.: gave clear outcomes, deadlines, check-ins, and autonomy.', outcome: 'Team ownership improved and leader workload reduced.', lesson: 'Clarity enables delegation.' },
      terms: ['Delegation', 'Brief', 'Autonomy', 'Check-in', 'Ownership', 'Micromanagement', 'Success Criteria'],
      analogy: 'Delegation is like handing over a recipe with the final dish photo — clear outcome, some freedom in method.',
      takeaway: 'Delegate outcomes, not confusion.',
      formulaOrMetric: 'Delegation Clarity = Outcome + Deadline + Authority + Check-in',
      commonMistakes: ['Vague tasks', 'Micromanaging', 'No deadline', 'No support'],
      practiceDrill: { title: 'Delegation Brief Drill', steps: ['Step 1: Pick one task to delegate.', 'Step 2: Write outcome and deadline.', 'Step 3: Define authority/limits.', 'Step 4: Set check-in.', 'Step 5: Review result.'] },
      quickTemplate: { title: 'D.E.L.E.G.A.T.E. Brief', content: 'Task/Outcome: ____\nWhy it matters: ____\nOwner: ____\nDeadline: ____\nResources: ____\nAuthority/limits: ____\nCheck-in: ____' },
      selfAudit: { prompt: 'Did I delegate with clarity?', checklist: ['Outcome was clear.', 'Deadline was set.', 'Owner knew limits.', 'Support was available.', 'I tracked without micromanaging.'] }
    },
    {
      title: 'Feedback & Accountability',
      definition: 'Accountability is keeping commitments visible and fair; feedback is the tool to improve performance without blame.',
      deepTheory: [
        'Core concept: High-trust teams give feedback early and clearly. Accountability is not punishment; it is clarity about commitments, standards, and consequences/support.',
        'Real-life example (13-25): Team member misses updates. Leader ignores until deadline. Better: give early feedback with fact-impact-request and agree next check-in.',
        'Why this matters: Without accountability, good performers burn out and poor performance becomes normal. Feedback keeps standards real.',
        'Common mistake: Avoiding feedback, attacking person, or being vague. Another mistake: no follow-up after agreement.',
        'How to apply today: Use F.A.C.T.S. feedback method. Be specific, fair, and action-oriented.'
      ],
      framework: {
        name: 'Verdara F.A.C.T.S. Feedback Method',
        steps: [
          '1. Fact: what happened (specific).',
          '2. Affect/impact: what it caused.',
          '3. Check perspective: ask their side.',
          '4. Target action: what should change next.',
          '5. Support/follow-up: agree check-in.'
        ],
        matrix: 'Care vs. Standards: high care + high standards = growth culture; low care + high standards = fear; high care + low standards = drift.'
      },
      caseStudy: { company: 'Intern team missed report (realistic scenario)', challenge: 'Repeated misses but no clear feedback.', intervention: 'Used F.A.C.T.S.: stated missed report fact, impact on team, asked blocker, agreed next deadline/check-in.', outcome: 'Improved reliability and reduced resentment.', lesson: 'Early clear feedback protects trust.' },
      terms: ['Feedback', 'Accountability', 'Standard', 'Follow-up', 'Ownership', 'Performance', 'Psychological Safety'],
      analogy: 'Feedback is like a GPS correction — better early than after you’re lost.',
      takeaway: 'Be clear, fair, and early.',
      formulaOrMetric: 'Accountability Rate = Commitments Met / Commitments Made',
      commonMistakes: ['Vague feedback', 'Personal attacks', 'No follow-up', 'Avoiding hard talks'],
      practiceDrill: { title: 'Feedback Script Drill', steps: ['Step 1: Write one fact-based feedback.', 'Step 2: Add impact.', 'Step 3: Ask perspective.', 'Step 4: Request action.', 'Step 5: Set follow-up.'] },
      quickTemplate: { title: 'F.A.C.T.S. Script', content: 'Fact: "When ____ happened..."\nImpact: "It affected ____."\nCheck: "What was your view/blocker?"\nTarget: "Next time, please ____."\nSupport/follow-up: "Let’s check in on ____."' },
      selfAudit: { prompt: 'Do I give feedback that improves work and trust?', checklist: ['I used facts.', 'I explained impact.', 'I listened.', 'I agreed on action.', 'I followed up.'] }
    },
    {
      title: 'Motivation & Team Energy',
      definition: 'Team motivation comes from clarity, progress, recognition, and psychological safety — not just speeches.',
      deepTheory: [
        'Core concept: People stay motivated when work feels meaningful, progress is visible, and environment feels safe. Leaders create energy by removing confusion and recognizing effort.',
        'Real-life example (13-25): Club volunteers lose interest when roles are unclear and efforts ignored. A simple weekly win check and appreciation improves energy.',
        'Why this matters: Teams with low energy miss deadlines and avoid responsibility. Motivation is designed through systems.',
        'Common mistake: Only motivating when crisis hits, ignoring burnout, or giving fake praise. Another mistake: no clarity.',
        'How to apply today: Use E.N.E.R.G.I.Z.E. habits: clarity, progress, recognition, support.'
      ],
      framework: {
        name: 'Verdara E.N.E.R.G.I.Z.E. Team Habits',
        steps: [
          '1. Explain purpose and goal.',
          '2. Name roles clearly.',
          '3. Encourage progress with small wins.',
          '4. Recognize effort specifically.',
          '5. Give support/remove blockers.',
          '6. Invite voice and ideas.',
          '7. Zero blame for honest mistakes.',
          '8. End with next clear step.'
        ],
        matrix: 'Clarity vs. Care: high clarity + high care = energized team; low clarity + low care = burnout/disengagement.'
      },
      caseStudy: { company: 'College project team losing momentum (realistic scenario)', challenge: 'Members stopped responding and deadlines slipped.', intervention: 'Leader used E.N.E.R.G.I.Z.E.: clarified roles, weekly wins, removed blockers, recognized contributions.', outcome: 'Participation improved and project completed.', lesson: 'Energy rises when people feel clear and valued.' },
      terms: ['Motivation', 'Psychological Safety', 'Recognition', 'Morale', 'Blocker', 'Purpose', 'Engagement'],
      analogy: 'Team energy is like a battery — clarity charges, confusion drains.',
      takeaway: 'Motivate with clarity, progress, and respect.',
      formulaOrMetric: 'Team Energy = Clarity + Progress + Recognition - Blockers',
      commonMistakes: ['No clarity', 'No recognition', 'Ignoring burnout', 'Blame culture'],
      practiceDrill: { title: 'Team Energy Check Drill', steps: ['Step 1: Ask team: what is clear/unclear?', 'Step 2: List blockers.', 'Step 3: Recognize one win.', 'Step 4: Assign next step.', 'Step 5: Recheck in 3 days.'] },
      quickTemplate: { title: 'E.N.E.R.G.I.Z.E. Check-in', content: 'Goal this week: ____\nWins: ____\nBlockers: ____\nSupport needed: ____\nNext step/owner: ____' },
      selfAudit: { prompt: 'Do I create energy or drain it?', checklist: ['I gave clarity.', 'I recognized effort.', 'I removed a blocker.', 'I invited voice.', 'I ended with next step.'] }
    },
    {
      title: 'Conflict & Difficult Team Moments',
      definition: 'Team leadership in conflict means addressing issues early, fairly, and calmly to protect trust and outcomes.',
      deepTheory: [
        'Core concept: Conflict is normal. Leaders should not avoid it or escalate it. They create safe, structured conversation focused on facts, impact, and agreements.',
        'Real-life example (13-25): Two club members clash over roles. A leader listens to both, clarifies facts, resets roles, and agrees follow-up.',
        'Why this matters: Unresolved conflict damages morale and performance. Early mediation saves relationships.',
        'Common mistake: Taking sides too fast, ignoring conflict, or shaming in public.',
        'How to apply today: Use B.R.I.D.G.E. method for team conflict.'
      ],
      framework: {
        name: 'Verdara B.R.I.D.G.E. Team Method',
        steps: [
          '1. Breathe/pause: calm the moment.',
          '2. Recognize perspectives: hear both sides.',
          '3. Identify facts and impact.',
          '4. Discuss options fairly.',
          '5. Gain agreement on next step.',
          '6. Execute follow-up/check-in.'
        ],
        matrix: 'Fairness vs. Speed: fair process + timely action = trust; quick biased decision = resentment.'
      },
      caseStudy: { company: 'Startup internship team disagreement (realistic scenario)', challenge: 'Two members blamed each other for missed task.', intervention: 'Used B.R.I.D.G.E.: heard both, clarified facts, reset ownership, set check-in.', outcome: 'Work resumed and tension reduced.', lesson: 'Fair process restores trust.' },
      terms: ['Conflict', 'Mediation', 'Fairness', 'Agreement', 'Follow-up', 'Perspective', 'Trust'],
      analogy: 'A leader in conflict is like a traffic controller — not taking sides with cars, but preventing crashes.',
      takeaway: 'Handle conflict early with fairness and structure.',
      formulaOrMetric: 'Conflict Recovery = Time to Address + Clear Agreement + Follow-through',
      commonMistakes: ['Avoiding conflict', 'Public blame', 'No agreement', 'No follow-up'],
      practiceDrill: { title: 'Conflict Mediation Drill', steps: ['Step 1: Write both perspectives.', 'Step 2: List facts only.', 'Step 3: Propose 2 options.', 'Step 4: Agree on next step.', 'Step 5: Set follow-up.'] },
      quickTemplate: { title: 'B.R.I.D.G.E. Script', content: 'Let’s pause and solve this.\nPerspective A: ____\nPerspective B: ____\nFacts: ____\nOptions: ____\nAgreement: ____\nFollow-up: ____' },
      selfAudit: { prompt: 'Did I handle conflict fairly?', checklist: ['I stayed calm.', 'I heard both sides.', 'I focused on facts.', 'I got agreement.', 'I followed up.'] }
    },
    {
      title: 'AI-Era Leadership: Human Leadership with AI Leverage',
      definition: 'AI-era leadership uses AI to improve planning and communication speed while keeping people decisions human, ethical, and transparent.',
      deepTheory: [
        'Core concept (AI-Era layer): AI can help leaders prepare, but leadership is still human. AI karega kya: summarize meetings, draft plans, track tasks, suggest agendas, analyze options. Insaan karega kya: set vision, make fair decisions, motivate people, handle emotions/conflict, take responsibility.',
        'Real-life example (13-25): Team lead uses AI to draft meeting agenda and project summary, but personally handles conflict and recognition. Good leverage.',
        'Risk kya: over-reliance on AI, biased decisions, privacy leaks, opaque AI use, and losing human connection.',
        'Best prompt/workflow kya: ask AI for agenda/summary/options with context; review for fairness and accuracy; communicate transparently to team.',
        'Quality check kaise karein: verify facts, protect team data, check bias/fairness, keep human review, and be transparent about AI-assisted docs.'
      ],
      framework: {
        name: 'Verdara L.E.A.D. AI-Era Check',
        steps: [
          '1. Let AI assist: planning, docs, summaries, options.',
          '2. Evaluate ethics/fairness: bias, privacy, accuracy.',
          '3. Act with people-first judgment: empathy and context.',
          '4. Decide transparently: own final decision and communicate clearly.'
        ],
        matrix: 'AI Efficiency vs. Human Trust: high AI efficiency + human fairness = modern leadership; high AI efficiency + low human trust = weak leadership.'
      },
      caseStudy: { company: 'Student project lead using AI tools (realistic scenario)', challenge: 'Team updates were messy and decisions slow.', intervention: 'Used L.E.A.D.: AI drafted agenda/summary, leader verified decisions, shared transparently, handled conflict personally.', outcome: 'Faster coordination without losing team trust.', lesson: 'AI can support leadership, but cannot replace human trust.' },
      terms: ['AI Leverage', 'Transparency', 'Bias', 'People-first', 'Decision Ownership', 'Privacy', 'Human-in-the-loop'],
      analogy: 'AI for leaders is like an assistant — helpful with prep, but leader still faces the team.',
      takeaway: 'Use AI to prepare. Lead humans with judgment.',
      formulaOrMetric: 'AI Leadership Quality = Efficiency Gain + Fairness + Team Trust',
      commonMistakes: ['Blind AI decisions', 'Sharing sensitive team data', 'No transparency', 'Ignoring people issues'],
      practiceDrill: { title: 'AI Leadership Prep Drill', steps: ['Step 1: Use AI to draft meeting agenda.', 'Step 2: Verify accuracy and fairness.', 'Step 3: Remove sensitive data.', 'Step 4: Lead meeting with human context.', 'Step 5: Share clear summary and owners.'] },
      quickTemplate: { title: 'L.E.A.D. AI Prompt', content: 'Role: project assistant.\nTeam context (no sensitive personal data): ____\nGoal: ____\nPlease draft: meeting agenda, 3 decision options, and summary template. I will review for fairness and make final decision.' },
      selfAudit: { prompt: 'Am I using AI responsibly as a leader?', checklist: ['I used AI for prep.', 'I verified accuracy/fairness.', 'I protected privacy.', 'I made final decision myself.', 'I communicated transparently.'] }
    },
    {
      title: 'Capstone: Team Execution Plan',
      definition: 'The capstone proves leadership skill by planning and running a small real team/project execution with roles, updates, decisions, and review.',
      deepTheory: [
        'Core concept: Leadership is proven in execution. A capstone should show you can set goal, assign roles, run updates, handle issues, and review outcomes.',
        'Real-life example (13-25): Lead a class project, club task, study group, or small event. Use one-page execution plan and weekly check-ins.',
        'Why this matters: This creates real proof of leadership and teamwork for college/career.',
        'Common mistake: Planning without follow-up. Another mistake: doing everything alone.',
        'How to apply today: Use G.U.I.D.E. capstone plan and run 7-day leadership sprint.'
      ],
      framework: {
        name: 'Verdara G.U.I.D.E. Capstone',
        steps: [
          '1. Goal & roles: clear outcome and owners.',
          '2. Updates rhythm: check-ins and communication channel.',
          '3. Issues/risk log: blockers and mitigation.',
          '4. Decisions: criteria and ownership.',
          '5. Evaluate: results, lessons, next plan.'
        ],
        matrix: 'Clarity vs. Execution: clear plan + follow-through = team success; vague plan + no follow-up = chaos.'
      },
      caseStudy: { company: 'Student leading community drive (realistic scenario)', challenge: 'Volunteers were confused and tasks slipped.', intervention: 'Used G.U.I.D.E.: one-page plan, owners, daily 10-min check-in, risk log, final review.', outcome: 'Event executed on time with better coordination.', lesson: 'Simple leadership systems improve execution.' },
      terms: ['Execution Plan', 'Roles', 'Check-in', 'Risk Log', 'Decision Log', 'Review', 'Ownership'],
      analogy: 'A team execution plan is like a match strategy — everyone knows position and next play.',
      takeaway: 'Lead with clarity, rhythm, and follow-through.',
      formulaOrMetric: 'Execution Score = Tasks Completed + On-Time Updates + Issues Resolved',
      commonMistakes: ['No roles', 'No check-ins', 'No risk log', 'No review'],
      practiceDrill: { title: '7-Day Leadership Sprint', steps: ['Step 1: Pick a small team goal.', 'Step 2: Assign roles and deadlines.', 'Step 3: Run 2 check-ins.', 'Step 4: Resolve one blocker/issue.', 'Step 5: Review results and lessons.'] },
      quickTemplate: { title: 'G.U.I.D.E. Execution Plan', content: 'Goal: ____\nRoles: ____\nDeadlines: ____\nCheck-in rhythm: ____\nRisks/blockers: ____\nDecisions: ____\nReview: ____' },
      selfAudit: { prompt: 'Did I lead a real execution cycle?', checklist: ['I set clear goal/roles.', 'I ran check-ins.', 'I handled blockers.', 'I made/communicated decisions.', 'I reviewed outcomes.'] }
    }
  ]
};
