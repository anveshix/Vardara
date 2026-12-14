import type { DeepFlashcard, DeepQuizQuestion, DeepSlide } from './domainKnowledgeFactory';

export type Phase2FlagshipMaterials = {
  mindMap: any;
  quiz: DeepQuizQuestion[];
  flashcards: DeepFlashcard[];
  slides: DeepSlide[];
};

export const PHASE2_FLAGSHIP_MATERIALS: Record<string, Phase2FlagshipMaterials> = {
  'emotional-intelligence-self-awareness': {
    mindMap: {
      title: 'Emotional Intelligence & Self-Awareness (13–25)',
      branches: [
        { name: '1. EQ Foundations (F.E.E.L.)', leaves: ['Find trigger', 'Examine emotion 1-10', 'Evaluate thought', 'Lead wise response', 'Emotions as signals'] },
        { name: '2. Self-Regulation (P.A.U.S.E.)', leaves: ['Pause 10 seconds', 'Assess intensity', 'Understand options', 'Step back/breathe', 'Execute wise response'] },
        { name: '3. Empathy (S.E.E.)', leaves: ['Situation', 'Emotion', 'Expectation/need', 'No judgment', 'Respond with boundary'] },
        { name: '4. Relationships (T.R.U.S.T.)', leaves: ['Truthful', 'Reliable', 'Understanding', 'Safe boundaries', 'Consistency over time'] },
        { name: '5. Mature Communication (C.A.R.E.)', leaves: ['Calm tone', 'I-statement', 'Clear request', 'Empathize/repair', 'No blame/drama'] },
        { name: '6. Resilience (R.I.S.E.)', leaves: ['Recognize setback', 'Coach voice', 'Small next step', 'Encourage/support', 'Recovery speed'] },
        { name: '7. AI-Era Digital EQ (P.A.C.E.)', leaves: ['Pause before reacting', 'Assess digital trigger', 'Check privacy/context', 'Engage human-first', 'AI = reflection aid'] },
        { name: '8. Capstone (M.A.T.U.R.E.)', leaves: ['Map triggers', 'Pause scripts', 'Empathy scripts', 'Daily reflection', '7-day EQ sprint'] },
        { name: '7-Day EQ Sprint', leaves: ['Day 1: trigger map', 'Day 2-6: practice one script/day', 'Daily 2-min reflection', 'Day 7: score & review', 'One real conversation'] },
        { name: 'Common Mistakes to Avoid', leaves: ['Reacting instantly', 'Suppressing emotions', 'Assuming intent', 'People-pleasing', 'Sharing private data with AI'] },
        { name: 'Templates & Tools', leaves: ['F.E.E.L. journal', 'P.A.U.S.E. draft sheet', 'S.E.E. empathy script', 'C.A.R.E. message', 'P.A.C.E. AI prompt', 'EQ Playbook scorecard'] }
      ]
    },
    quiz: [
      { lessonId: 1, question: 'You feel angry after a friend’s comment. Best F.E.E.L. first step?', options: ['Reply immediately', 'Find trigger and name emotion/intensity before acting', 'Pretend nothing happened', 'Blame your personality'], correctAnswer: 'Find trigger and name emotion/intensity before acting', explanation: 'F.E.E.L. starts with awareness: identify trigger, emotion, thought, then choose response.' },
      { lessonId: 1, question: 'Which statement shows self-awareness?', options: ['“I’m just bad at everything.”', '“I feel embarrassed (7/10) because I think I failed publicly; I need a small next step.”', '“They made me do it.”', '“Emotions are stupid.”'], correctAnswer: '“I feel embarrassed (7/10) because I think I failed publicly; I need a small next step.”', explanation: 'Self-awareness separates fact, emotion, thought, and next action.' },
      { lessonId: 2, question: 'You get a rude message and feel 9/10 anger. Best P.A.U.S.E. move?', options: ['Send a harsh reply now', 'Pause, assess intensity, step back, then respond wisely or delay', 'Post about it publicly', 'Keep anger inside forever'], correctAnswer: 'Pause, assess intensity, step back, then respond wisely or delay', explanation: 'High intensity means delay action; regulate first, then respond.' },
      { lessonId: 2, question: 'Self-regulation means:', options: ['Never feeling emotions', 'Controlling actions by pausing and choosing response', 'Always agreeing with others', 'Avoiding all conflict'], correctAnswer: 'Controlling actions by pausing and choosing response', explanation: 'Regulation is response control, not emotion suppression.' },
      { lessonId: 3, question: 'A teammate missed a deadline. Best S.E.E. response?', options: ['Assume they are lazy', 'Consider situation/emotion/need, ask, then agree on next step', 'Complain to everyone', 'Ignore it completely'], correctAnswer: 'Consider situation/emotion/need, ask, then agree on next step', explanation: 'S.E.E. builds perspective and leads to respectful action.' },
      { lessonId: 3, question: 'Empathy is NOT:', options: ['Understanding someone’s feeling', 'Seeing perspective', 'Automatically agreeing with everything', 'Responding respectfully'], correctAnswer: 'Automatically agreeing with everything', explanation: 'Empathy means understanding; you can still set boundaries.' },
      { lessonId: 4, question: 'Which builds trust most over time?', options: ['Big promises you miss', 'Small commitments kept consistently with honest boundaries', 'People-pleasing always', 'Never saying no'], correctAnswer: 'Small commitments kept consistently with honest boundaries', explanation: 'T.R.U.S.T. grows through reliability, honesty, and boundaries.' },
      { lessonId: 4, question: 'A healthy boundary sounds like:', options: ['“Do whatever you want, I don’t matter.”', '“I can’t do this tonight, but I can help tomorrow at 5 PM.”', '“You always ruin my life.”', 'Silent treatment'], correctAnswer: '“I can’t do this tonight, but I can help tomorrow at 5 PM.”', explanation: 'Clear boundaries are respectful and specific.' },
      { lessonId: 5, question: 'Best C.A.R.E. message?', options: ['“You never listen!”', '“When I was interrupted, I felt unheard. Can I finish my point, then I’ll listen to yours?”', '“Whatever.”', '“It’s fine” (but stay angry)'], correctAnswer: '“When I was interrupted, I felt unheard. Can I finish my point, then I’ll listen to yours?”', explanation: 'C.A.R.E. uses calm fact, I-statement, and clear request.' },
      { lessonId: 5, question: 'A good apology includes:', options: ['Excuse only', 'Ownership, understanding impact, and behavior change', 'Blaming the other person', 'Ignoring the issue'], correctAnswer: 'Ownership, understanding impact, and behavior change', explanation: 'Repair means own it, understand impact, and fix behavior.' },
      { lessonId: 6, question: 'After failing a test, best R.I.S.E. response?', options: ['“I am useless.”', 'Recognize fact, use coach voice, take one small study action, seek support', 'Quit studying', 'Hide the result'], correctAnswer: 'Recognize fact, use coach voice, take one small study action, seek support', explanation: 'R.I.S.E. focuses on recovery and next useful action.' },
      { lessonId: 6, question: 'Resilience is best measured by:', options: ['Never failing', 'How fast you return to a useful next action after setback', 'Never feeling sad', 'Always being positive'], correctAnswer: 'How fast you return to a useful next action after setback', explanation: 'Recovery speed and learning action show resilience.' },
      { lessonId: 7, question: 'Best P.A.C.E. use for online comparison/FOMO?', options: ['Keep doomscrolling', 'Pause, assess trigger, check context/privacy, engage human-first action', 'Post angry response', 'Share private feelings with unknown tools'], correctAnswer: 'Pause, assess trigger, check context/privacy, engage human-first action', explanation: 'P.A.C.E. manages digital triggers with boundaries and human judgment.' },
      { lessonId: 7, question: 'Safe AI role in emotional situations is:', options: ['Replace therapy/medical advice', 'Reflection/practice aid with privacy and human judgment', 'Decide your relationships', 'Store and expose private details'], correctAnswer: 'Reflection/practice aid with privacy and human judgment', explanation: 'AI can help reflect/practice scripts; humans own values, boundaries, and real decisions.' },
      { lessonId: 8, question: 'A strong M.A.T.U.R.E. capstone includes:', options: ['Only reading about EQ', 'Trigger map, scripts, 7-day practice, reflection log, and growth score', 'No real conversations', 'Only motivation quotes'], correctAnswer: 'Trigger map, scripts, 7-day practice, reflection log, and growth score', explanation: 'EQ maturity is proven by practiced behavior and reflection.' },
      { lessonId: 8, question: 'If you reacted badly once during your 7-day sprint, best next step?', options: ['Quit sprint', 'Log it, learn trigger, adjust script, continue next day', 'Hide it', 'Blame others only'], correctAnswer: 'Log it, learn trigger, adjust script, continue next day', explanation: 'Growth comes from reflection and adjustment, not perfection.' }
    ],
    flashcards: [
      { term: 'Emotional Intelligence', definition: 'Skill of understanding and managing emotions in self and others.', analogy: 'Emotional GPS.', applicationHint: 'Use before reacting.' },
      { term: 'Trigger', definition: 'Situation/event that sparks an emotional reaction.', analogy: 'Alarm button.', applicationHint: 'Map your top 3.' },
      { term: 'F.E.E.L. Scan', definition: 'Find trigger, Examine emotion, Evaluate thought, Lead response.', analogy: 'Emotion dashboard check.', applicationHint: 'Use in 60 seconds.' },
      { term: 'P.A.U.S.E.', definition: 'Pause, Assess, Understand options, Step back, Execute wise response.', analogy: 'Brake pedal.', applicationHint: 'Use when intensity is high.' },
      { term: 'Empathy', definition: 'Understanding another’s feelings/perspective.', analogy: 'Camera angle switch.', applicationHint: 'Understand before judging.' },
      { term: 'S.E.E. Map', definition: 'Situation, Emotion, Expectation/need.', analogy: 'People-reading lens.', applicationHint: 'Use in conflict.' },
      { term: 'T.R.U.S.T. Code', definition: 'Truthful, Reliable, Understanding, Safe boundaries, Time/consistency.', analogy: 'Relationship bank account.', applicationHint: 'Keep small promises.' },
      { term: 'Boundary', definition: 'A clear limit that protects your time, energy, and values.', analogy: 'Fence with gate.', applicationHint: 'Say no respectfully.' },
      { term: 'C.A.R.E. Frame', definition: 'Calm tone, Assert I-statement, Request clearly, Empathize/repair.', analogy: 'Mature conversation script.', applicationHint: 'Use in hard talks.' },
      { term: 'I-Statement', definition: 'Expressing fact/feeling/need without blaming.', analogy: 'Clear mirror.', applicationHint: '“When..., I felt..., I need...”' },
      { term: 'R.I.S.E.', definition: 'Recognize setback, Interpret with coach voice, Small step, Encourage/support.', analogy: 'Bounce-back routine.', applicationHint: 'Use after failure.' },
      { term: 'Coach Voice', definition: 'Supportive inner voice focused on learning and next step.', analogy: 'Good mentor inside.', applicationHint: 'Replace harsh self-talk.' },
      { term: 'P.A.C.E. Digital-EQ', definition: 'Pause, Assess trigger, Check privacy/context, Engage human-first.', analogy: 'Digital seatbelt.', applicationHint: 'Use before posting/replying.' },
      { term: 'FOMO', definition: 'Fear of missing out; anxiety from comparing with others online.', analogy: 'Comparison trap.', applicationHint: 'Limit triggers.' },
      { term: 'M.A.T.U.R.E. Capstone', definition: 'Map triggers, Act with pause, Tune empathy, Use scripts, Reflect, Execute 7-day sprint.', analogy: 'EQ playbook.', applicationHint: 'Practice daily.' },
      { term: 'EQ Growth Score', definition: 'Average of self-awareness, regulation, empathy, communication, recovery.', analogy: 'Maturity dashboard.', applicationHint: 'Review weekly.' }
    ],
    slides: [
      { title: 'Emotional Intelligence & Self-Awareness', subtitle: 'Phase 2 · Course 1 · Verdara (13–25)', content: ['Understand emotions', 'Respond with maturity', 'Build better relationships', 'Use AI as reflection aid, not authority'], frameworkVisual: 'Awareness → Pause → Choice → Growth' },
      { title: 'EQ Foundations', subtitle: 'Verdara F.E.E.L. Scan', content: ['Find trigger', 'Examine emotion (1-10)', 'Evaluate thought', 'Lead wise response'], frameworkVisual: 'Trigger → Thought → Emotion → Behavior → Result' },
      { title: 'Self-Regulation', subtitle: 'Verdara P.A.U.S.E.', content: ['Pause 10 seconds', 'Assess intensity', 'Understand options', 'Step back and calm', 'Execute wise response'], frameworkVisual: 'Reaction vs Response Gap' },
      { title: 'Empathy & Relationships', subtitle: 'Verdara S.E.E. + T.R.U.S.T.', content: ['Situation-Emotion-Expectation', 'Listen without judging', 'Build trust by consistency', 'Keep healthy boundaries'], frameworkVisual: 'Empathy + Boundaries = Healthy Support' },
      { title: 'Mature Communication', subtitle: 'Verdara C.A.R.E.', content: ['Calm tone', 'I-statement (fact+feeling)', 'Clear request', 'Empathy and repair'], frameworkVisual: 'Honesty vs Respect' },
      { title: 'Resilience & Growth Mindset', subtitle: 'Verdara R.I.S.E.', content: ['Recognize setback', 'Coach voice', 'Small next step', 'Support and encouragement'], frameworkVisual: 'Recovery Speed = Time to Next Useful Action' },
      { title: 'AI-Era Digital EQ', subtitle: 'Verdara P.A.C.E.', content: ['Digital triggers: FOMO/comparison/outrage', 'AI for reflection/role-play only', 'Protect privacy and boundaries', 'Human-first decisions'], frameworkVisual: 'Digital Speed vs Emotional Wisdom' },
      { title: 'Capstone: Personal EQ Playbook', subtitle: 'Verdara M.A.T.U.R.E.', content: ['Map top triggers', 'Prepare scripts', '7-day EQ sprint', 'Daily reflection + score'], frameworkVisual: 'EQ Growth Score / 5' }
    ]
  },

  'sales-negotiation-ethical-persuasion': {
    mindMap: {
      title: 'Sales, Negotiation & Ethical Persuasion (13–25)',
      branches: [
        { name: '1. Trust Foundations (V.A.L.U.E.)', leaves: ['Verify need', 'Align solution', 'Lead with trust', 'Understand outcome', 'Earn next step'] },
        { name: '2. Discovery (A.S.K.)', leaves: ['Ask open questions', 'Surface pain/goals', 'Know constraints', 'Confirm fit', 'Listen before pitching'] },
        { name: '3. Pitch Design (S.H.O.W.)', leaves: ['State problem', 'Highlight value', 'Offer proof', 'Win next step', '60-second clarity'] },
        { name: '4. Negotiation (D.E.A.L.)', leaves: ['Define goal/walk-away', 'Explore interests', 'Anchor fairly', 'Lock win-win agreement', 'Trade-offs not surrender'] },
        { name: '5. Objections (O.B.J.E.C.T.)', leaves: ['Open calmly', 'Bridge with question', 'Justify with proof', 'Empathize', 'Confirm next step'] },
        { name: '6. Follow-up (F.O.L.L.O.W.)', leaves: ['Fast recap', 'Offer value', 'Log next step', 'Own promise', 'Win long-term trust'] },
        { name: '7. AI-Era Sales (E.T.H.I.C.)', leaves: ['Ensure truth', 'Target-fit only', 'Human personalization', 'Inspect claims/privacy', 'Consent-based close'] },
        { name: '8. Capstone (C.L.O.S.E.)', leaves: ['Clarify offer', 'Listen & discover', 'Offer pitch', 'Settle terms', 'Evaluate ethically'] },
        { name: '7-Day Pitch Sprint', leaves: ['Day 1: offer + audience', 'Day 2: discovery script', 'Day 3: 60-sec pitch', 'Day 4-6: outreach/role-play', 'Day 7: review scorecard'] },
        { name: 'Common Mistakes to Avoid', leaves: ['Pitch before listening', 'Fake promises', 'Pressure tactics', 'No walk-away', 'Spammy AI outreach'] },
        { name: 'Templates & Tools', leaves: ['V.A.L.U.E. opener', 'A.S.K. questions', 'S.H.O.W. pitch', 'D.E.A.L. script', 'O.B.J.E.C.T. replies', 'E.T.H.I.C. prompt', 'Scorecard'] }
      ]
    },
    quiz: [
      { lessonId: 1, question: 'A friend wants to pitch a service but starts with price. Best V.A.L.U.E. first step?', options: ['Push discount immediately', 'Verify the real need/problem before offering solution', 'Talk only about features', 'Pressure for quick yes'], correctAnswer: 'Verify the real need/problem before offering solution', explanation: 'Ethical persuasion starts with understanding need, not pushing an offer.' },
      { lessonId: 1, question: 'Which is ethical persuasion?', options: ['Exaggerating results to close fast', 'Explaining real value honestly and letting the person decide', 'Hiding limitations', 'Creating fake urgency'], correctAnswer: 'Explaining real value honestly and letting the person decide', explanation: 'Trust and honesty are the foundation of sustainable persuasion.' },
      { lessonId: 2, question: 'Best A.S.K. discovery question?', options: ['"Will you buy now?"', '"What are you trying to improve right now, and what would success look like?"', '"You need this, right?"', '"Can I send my price list?"'], correctAnswer: '"What are you trying to improve right now, and what would success look like?"', explanation: 'Open questions reveal pain, goals, and fit.' },
      { lessonId: 2, question: 'After discovery, what should you do before pitching?', options: ['Assume you understood', 'Summarize need and confirm fit', 'Start a long feature demo', 'Offer random discount'], correctAnswer: 'Summarize need and confirm fit', explanation: 'Confirming fit prevents wrong offers and builds trust.' },
      { lessonId: 3, question: 'Which S.H.O.W. pitch is strongest?', options: ['"I do many things, hire me."', '"Local shops struggle to get inquiries. I can build a 1-page WhatsApp site; here’s a sample; can we do a 10-min demo tomorrow?"', '"My service is cheap."', '"Trust me, I’m best."'], correctAnswer: '"Local shops struggle to get inquiries. I can build a 1-page WhatsApp site; here’s a sample; can we do a 10-min demo tomorrow?"', explanation: 'It shows problem, value, proof, and clear next step.' },
      { lessonId: 3, question: 'What makes a pitch believable?', options: ['Big claims only', 'Clear outcome plus proof', 'Long jargon', 'Pressure'], correctAnswer: 'Clear outcome plus proof', explanation: 'Proof reduces doubt and increases trust.' },
      { lessonId: 4, question: 'Client asks for extra work at same low price. Best D.E.A.L. response?', options: ['Agree angrily and overwork', 'State fair anchor and offer trade-off (reduced scope or higher price)', 'Ghost client', 'Insult client'], correctAnswer: 'State fair anchor and offer trade-off (reduced scope or higher price)', explanation: 'Negotiate scope/terms fairly with clear options.' },
      { lessonId: 4, question: 'What is a walk-away in negotiation?', options: ['An insult', 'Your minimum acceptable limit/alternative before saying no', 'A discount strategy', 'A pressure tactic'], correctAnswer: 'Your minimum acceptable limit/alternative before saying no', explanation: 'Knowing walk-away prevents unfair agreements.' },
      { lessonId: 5, question: 'Prospect says “too expensive.” Best O.B.J.E.C.T. move?', options: ['Argue immediately', 'Ask what concerns them most (price, value, timing) and respond with proof/option', 'Give huge discount instantly', 'End rudely'], correctAnswer: 'Ask what concerns them most (price, value, timing) and respond with proof/option', explanation: 'Clarify the real concern before responding.' },
      { lessonId: 5, question: 'After rejection, the best professional action is:', options: ['Spam messages daily', 'Thank them, leave respectfully, and follow up later with value if appropriate', 'Bad-mouth them', 'Fake urgency'], correctAnswer: 'Thank them, leave respectfully, and follow up later with value if appropriate', explanation: 'Respect preserves long-term trust and reputation.' },
      { lessonId: 6, question: 'A good F.O.L.L.O.W. message should include:', options: ['Only “??”', 'Context recap, value, and clear next step', 'Threat to miss opportunity', '10 attachments with no context'], correctAnswer: 'Context recap, value, and clear next step', explanation: 'Follow-up should be respectful and useful.' },
      { lessonId: 6, question: 'What builds relationship selling?', options: ['Overpromising', 'Reliable delivery and honest communication', 'One-time pressure', 'Ignoring after sale'], correctAnswer: 'Reliable delivery and honest communication', explanation: 'Trust compounds when promises are kept.' },
      { lessonId: 7, question: 'Best E.T.H.I.C. use of AI for outreach?', options: ['Mass spam 500 people with fake personalization', 'Research relevant leads, draft options, verify truth/privacy, personalize honestly', 'Send AI output without review', 'Invent fake testimonials'], correctAnswer: 'Research relevant leads, draft options, verify truth/privacy, personalize honestly', explanation: 'AI should improve relevance and speed, not create spam or lies.' },
      { lessonId: 7, question: 'Which is an AI-sales risk?', options: ['Clear consent', 'Fake claims or privacy misuse', 'Relevant personalization', 'Verified proof'], correctAnswer: 'Fake claims or privacy misuse', explanation: 'Unethical AI outreach damages trust and reputation.' },
      { lessonId: 8, question: 'A strong C.L.O.S.E. capstone includes:', options: ['Only a pitch script', 'Discovery, pitch, objection handling, negotiation, follow-up, and results review', 'No real practice', 'Only discounts'], correctAnswer: 'Discovery, pitch, objection handling, negotiation, follow-up, and results review', explanation: 'Real persuasion skill covers the full conversation flow.' },
      { lessonId: 8, question: 'You got 10 outreach replies but no next steps. Best improvement?', options: ['Blame market only', 'Review pitch/ask clarity, improve proof, and test clearer next step', 'Send angry follow-ups', 'Stop tracking'], correctAnswer: 'Review pitch/ask clarity, improve proof, and test clearer next step', explanation: 'Use scorecard data to improve offer, proof, and CTA.' }
    ],
    flashcards: [
      { term: 'Ethical Persuasion', definition: 'Influencing through honest value and trust, not manipulation.', analogy: 'Doctor prescription.', applicationHint: 'Need first.' },
      { term: 'V.A.L.U.E.', definition: 'Verify need, Align solution, Lead with trust, Understand outcome, Earn next step.', analogy: 'Trust-first pitch.', applicationHint: 'Use before offering.' },
      { term: 'Discovery', definition: 'Asking questions to understand real needs and constraints.', analogy: 'Diagnosis.', applicationHint: 'Ask before pitching.' },
      { term: 'A.S.K.', definition: 'Ask open questions, Surface pain/goals, Know constraints.', analogy: 'Listening map.', applicationHint: 'Confirm fit.' },
      { term: 'S.H.O.W. Pitch', definition: 'State problem, Highlight value, Offer proof, Win next step.', analogy: 'Movie trailer.', applicationHint: '60 seconds.' },
      { term: 'Proof', definition: 'Evidence that your claim is real (sample, result, demo).', analogy: 'Receipt.', applicationHint: 'Show, don’t just claim.' },
      { term: 'Negotiation', definition: 'Fair agreement-making through interests and trade-offs.', analogy: 'Recipe adjustment.', applicationHint: 'Prepare walk-away.' },
      { term: 'D.E.A.L.', definition: 'Define goal/walk-away, Explore interests, Anchor fairly, Lock agreement.', analogy: 'Fair deal structure.', applicationHint: 'Confirm in writing.' },
      { term: 'Objection', definition: 'A concern or doubt that blocks decision.', analogy: 'Speed bump.', applicationHint: 'Clarify real concern.' },
      { term: 'O.B.J.E.C.T.', definition: 'Open, Bridge, Justify, Empathize, Confirm option, Test next step.', analogy: 'Calm response path.', applicationHint: 'No arguing.' },
      { term: 'F.O.L.L.O.W.', definition: 'Fast recap, Offer value, Log next step, Listen, Own promise, Win trust.', analogy: 'Professional follow-up.', applicationHint: 'No spam.' },
      { term: 'Relationship Selling', definition: 'Building long-term trust through value and reliability.', analogy: 'Compounding trust.', applicationHint: 'Keep promises.' },
      { term: 'E.T.H.I.C. AI-Sales', definition: 'Ensure truth, Target-fit, Human personalization, Inspect privacy, Consent close.', analogy: 'Ethical filter.', applicationHint: 'Review before send.' },
      { term: 'Consent', definition: 'Respectful permission/choice to continue conversation.', analogy: 'Open door.', applicationHint: 'Easy opt-out.' },
      { term: 'C.L.O.S.E. Capstone', definition: 'Clarify, Listen, Offer pitch, Settle terms, Evaluate ethically.', analogy: 'Full conversation kit.', applicationHint: 'Practice end-to-end.' },
      { term: 'Conversion', definition: 'Movement from outreach to next step or agreement.', analogy: 'Funnel result.', applicationHint: 'Track honestly.' }
    ],
    slides: [
      { title: 'Sales, Negotiation & Ethical Persuasion', subtitle: 'Phase 2 · Course 2 · Verdara (13–25)', content: ['Sell value, not pressure', 'Negotiate fairly', 'Handle no with maturity', 'Use AI ethically, keep human trust'], frameworkVisual: 'Trust + Value + Proof' },
      { title: 'Trust Before Tactics', subtitle: 'Verdara V.A.L.U.E.', content: ['Verify need', 'Align solution', 'Lead with trust', 'Understand outcome', 'Earn next step'], frameworkVisual: 'Need → Value → Trust → Next Step' },
      { title: 'Discovery & Pitch', subtitle: 'Verdara A.S.K. + S.H.O.W.', content: ['Ask open questions', 'Confirm fit', 'Problem-solution-benefit-proof', 'Clear next step'], frameworkVisual: '60-second pitch' },
      { title: 'Negotiation Basics', subtitle: 'Verdara D.E.A.L.', content: ['Goal + walk-away', 'Explore interests', 'Anchor fairly', 'Trade-offs and written terms'], frameworkVisual: 'Value vs Relationship' },
      { title: 'Objections & Rejection', subtitle: 'Verdara O.B.J.E.C.T.', content: ['Stay calm', 'Clarify real concern', 'Give proof/options', 'Confirm next step', 'Respect no'], frameworkVisual: 'Objection = request for clarity' },
      { title: 'Follow-up & Trust', subtitle: 'Verdara F.O.L.L.O.W.', content: ['Recap context', 'Add value', 'Clear next step', 'Own promises', 'No spam'], frameworkVisual: 'Persistence + Respect' },
      { title: 'AI-Era Ethical Sales', subtitle: 'Verdara E.T.H.I.C.', content: ['AI researches/drafts', 'Human verifies and personalizes', 'No fake claims/spam', 'Protect privacy/consent', 'Trust closes'], frameworkVisual: 'AI Speed vs Trust' },
      { title: 'Capstone: Pitch Portfolio', subtitle: 'Verdara C.L.O.S.E.', content: ['Discovery script', '60-sec pitch', 'Objection + negotiation role-play', 'Follow-up sequence', 'Results scorecard'], frameworkVisual: 'Opportunity Conversion' }
    ]
  },

  'entrepreneurship-side-hustle-builder': {
    mindMap: {
      title: 'Entrepreneurship & Side-Hustle Builder (13–25)',
      branches: [
        { name: '1. Opportunity Spotting (S.P.O.T.)', leaves: ['See problem', 'Pinpoint user', 'Observe pain/cost', 'Test small solution', 'Frequency x pain'] },
        { name: '2. Validation (T.E.S.T.)', leaves: ['Talk to users', 'Examine problem', 'Show smallest offer', 'Track evidence', 'Actions over compliments'] },
        { name: '3. Offer & Pricing (O.F.F.E.R.)', leaves: ['One customer', 'Frustration/problem', 'Fix/result', 'Evidence', 'Rate & limits'] },
        { name: '4. MVP & First Users (B.U.I.L.D.)', leaves: ['Begin with one problem', 'Use smallest version', 'Invite first 10', 'Learn feedback', 'Do weekly improvement'] },
        { name: '5. Marketing & Sales (G.R.O.W.)', leaves: ['Goal & audience', 'Reach message', 'Outreach channel', 'Weekly follow-up', 'Proof + CTA'] },
        { name: '6. Money & Operations (C.A.S.H.)', leaves: ['Count money in/out', 'Arrange records', 'Set delivery system', 'Handle risks', 'Real profit'] },
        { name: '7. AI-Era Builder (A.I.D.E.)', leaves: ['Ask clearly', 'Iterate options', 'Decide with evidence', 'Execute human-first', 'AI speed + real validation'] },
        { name: '8. Capstone (L.A.U.N.C.H.)', leaves: ['Lock problem/customer', 'Assemble MVP', 'Use outreach', 'Note metrics', 'Check & improve'] },
        { name: '7-Day Build Sprint', leaves: ['Day 1: problem/user', 'Day 2: validate', 'Day 3: offer', 'Day 4-6: MVP + outreach', 'Day 7: review metrics'] },
        { name: 'Common Mistakes to Avoid', leaves: ['Perfect idea trap', 'Building without users', 'Underpricing/no scope', 'No records', 'Blind AI advice'] },
        { name: 'Templates & Tools', leaves: ['S.P.O.T. card', 'T.E.S.T. notes', 'O.F.F.E.R. canvas', 'B.U.I.L.D. MVP plan', 'G.R.O.W. message', 'C.A.S.H. tracker', 'A.I.D.E. prompt', 'L.A.U.N.C.H. plan'] }
      ]
    },
    quiz: [
      { lessonId: 1, question: 'You want to start a side hustle. Best S.P.O.T. starting point?', options: ['Copy a random trend', 'Find a repeated real problem for a specific user', 'Build app for 6 months first', 'Wait for perfect idea'], correctAnswer: 'Find a repeated real problem for a specific user', explanation: 'Entrepreneurship starts with real problem and user, not random trends.' },
      { lessonId: 1, question: 'Which opportunity is strongest?', options: ['Rare problem with low pain', 'Frequent problem with high pain you can solve simply', 'Cool idea nobody needs', 'Only you like it'], correctAnswer: 'Frequent problem with high pain you can solve simply', explanation: 'Frequency x pain x simple solvability creates strong opportunity.' },
      { lessonId: 2, question: '10 friends say “nice idea” but no one signs up. What does T.E.S.T. say?', options: ['Compliments are enough', 'Need real action evidence (signup/booking/payment intent)', 'Build full product now', 'Ignore feedback'], correctAnswer: 'Need real action evidence (signup/booking/payment intent)', explanation: 'Validation needs real behavior, not polite compliments.' },
      { lessonId: 2, question: 'Best validation move before building big?', options: ['Talk to 5-10 real users and test smallest offer', 'Spend all savings on ads', 'Keep idea secret', 'Assume market'], correctAnswer: 'Talk to 5-10 real users and test smallest offer', explanation: 'T.E.S.T. reduces risk by learning from real users early.' },
      { lessonId: 3, question: 'Which is a clear O.F.F.E.R.?', options: ['“I can help with design.”', '"I will design 5 Instagram posts for local cafes in 3 days for ₹X, including 1 revision."', '"DM for anything"', '"I’ll try my best"'], correctAnswer: '"I will design 5 Instagram posts for local cafes in 3 days for ₹X, including 1 revision."', explanation: 'Clear offer states customer, deliverable, timeline, price, and limits.' },
      { lessonId: 3, question: 'Why track scope and limits?', options: ['To confuse customers', 'To prevent overwork and unclear expectations', 'To avoid delivery', 'To charge randomly'], correctAnswer: 'To prevent overwork and unclear expectations', explanation: 'Scope clarity protects time, money, and trust.' },
      { lessonId: 4, question: 'Best MVP example for a beginner?', options: ['Build full app before any user', 'Start with manual service using WhatsApp/Form and serve first users', 'Wait for perfect branding', 'Hire big team first'], correctAnswer: 'Start with manual service using WhatsApp/Form and serve first users', explanation: 'MVP should be smallest useful version that creates learning.' },
      { lessonId: 4, question: 'What matters most in MVP stage?', options: ['Perfection', 'Speed of learning from real users', 'Fancy logo', 'Secret planning'], correctAnswer: 'Speed of learning from real users', explanation: 'B.U.I.L.D. focuses on feedback loops and improvement.' },
      { lessonId: 5, question: 'Which G.R.O.W. message is better?', options: ['"DM for work"', '"I help college clubs make event posters in 24 hours. Here are 3 samples. DM POSTER."', '"I am best"', 'No CTA'], correctAnswer: '"I help college clubs make event posters in 24 hours. Here are 3 samples. DM POSTER."', explanation: 'Good outreach has audience, outcome, proof, and CTA.' },
      { lessonId: 5, question: 'You got no replies after one post. Best next step?', options: ['Quit forever', 'Improve message/proof and do consistent relevant outreach + follow-up', 'Spam random people', 'Remove offer'], correctAnswer: 'Improve message/proof and do consistent relevant outreach + follow-up', explanation: 'Growth needs clear message and consistent respectful outreach.' },
      { lessonId: 6, question: 'You earned ₹3000 but don’t know profit. What should you use?', options: ['Guess', 'C.A.S.H. basics: track income, costs, time, records', 'Spend more', 'Ignore numbers'], correctAnswer: 'C.A.S.H. basics: track income, costs, time, records', explanation: 'Real profit needs tracking of income and costs.' },
      { lessonId: 6, question: 'What prevents scope creep?', options: ['No written offer', 'Clear scope, limits, and delivery checklist', 'Saying yes to everything', 'No deadline'], correctAnswer: 'Clear scope, limits, and delivery checklist', explanation: 'Operations and scope clarity keep delivery sustainable.' },
      { lessonId: 7, question: 'Best A.I.D.E. use for a side hustle?', options: ['Let AI decide everything with no user validation', 'Use AI for drafts/plans, then validate with real users and execute ethically', 'Copy competitor content blindly', 'Share customer private data'], correctAnswer: 'Use AI for drafts/plans, then validate with real users and execute ethically', explanation: 'AI gives speed; customers and ethics keep it real.' },
      { lessonId: 7, question: 'Biggest AI builder risk?', options: ['Fast drafts', 'No validation and blind trust in AI output', 'Asking good prompts', 'Using checklists'], correctAnswer: 'No validation and blind trust in AI output', explanation: 'AI can produce confident but wrong assumptions.' },
      { lessonId: 8, question: 'A strong L.A.U.N.C.H. capstone includes:', options: ['Only idea notes', 'One-page plan, MVP, outreach, real test, metrics review', 'No users', 'No tracking'], correctAnswer: 'One-page plan, MVP, outreach, real test, metrics review', explanation: 'Capstone proves action + learning + evidence.' },
      { lessonId: 8, question: 'You contacted 20 people and got 2 users. Best response?', options: ['Call it failure and stop', 'Review metrics/feedback, improve offer/message, run next sprint', 'Delete records', 'Blame users'], correctAnswer: 'Review metrics/feedback, improve offer/message, run next sprint', explanation: 'Small launches are for learning and iteration.' }
    ],
    flashcards: [
      { term: 'Entrepreneurship', definition: 'Creating value by solving real problems with action and learning.', analogy: 'Problem-solver mindset.', applicationHint: 'Start small.' },
      { term: 'S.P.O.T.', definition: 'See problem, Pinpoint user, Observe pain, Test small solution.', analogy: 'Opportunity scanner.', applicationHint: 'Look nearby.' },
      { term: 'Validation', definition: 'Testing real demand before building big.', analogy: 'Taste before serving.', applicationHint: 'Need evidence.' },
      { term: 'T.E.S.T.', definition: 'Talk, Examine problem, Show smallest offer, Track evidence.', analogy: 'Reality check.', applicationHint: '5-10 users.' },
      { term: 'O.F.F.E.R.', definition: 'One customer, Frustration, Fix, Evidence, Rate & limits.', analogy: 'Clear menu.', applicationHint: 'Define scope.' },
      { term: 'MVP', definition: 'Smallest useful version to learn from real users.', analogy: 'Sample spoon.', applicationHint: 'Manual is ok.' },
      { term: 'B.U.I.L.D.', definition: 'Begin with one problem, Use smallest version, Invite first 10, Learn, Do improvement.', analogy: 'Sprint loop.', applicationHint: 'Weekly.' },
      { term: 'G.R.O.W.', definition: 'Goal/audience, Reach message, Outreach channel, Weekly follow-up.', analogy: 'Starter growth plan.', applicationHint: 'Clear CTA.' },
      { term: 'C.A.S.H.', definition: 'Count money, Arrange records, Set delivery system, Handle risks.', analogy: 'Hustle control panel.', applicationHint: 'Track profit.' },
      { term: 'Real Profit', definition: 'Income minus expenses and real costs/time.', analogy: 'True score.', applicationHint: 'Don’t guess.' },
      { term: 'A.I.D.E.', definition: 'Ask clearly, Iterate options, Decide with evidence, Execute human-first.', analogy: 'AI co-pilot workflow.', applicationHint: 'Validate.' },
      { term: 'Scope Creep', definition: 'Unplanned extra work beyond agreed offer.', analogy: 'Leaking bucket.', applicationHint: 'Set limits.' },
      { term: 'Pilot', definition: 'Small trial with real users before scaling.', analogy: 'Test flight.', applicationHint: 'Learn fast.' },
      { term: 'L.A.U.N.C.H.', definition: 'Lock problem, Assemble MVP, Use outreach, Note metrics, Check, Hold next plan.', analogy: 'One-page launch.', applicationHint: '7-day sprint.' },
      { term: 'Validation Signal', definition: 'Real user action showing interest/demand.', analogy: 'Proof pulse.', applicationHint: 'Actions > compliments.' },
      { term: 'Side Hustle', definition: 'Small income/value project alongside study or work.', analogy: 'Mini venture.', applicationHint: 'Keep it sustainable.' }
    ],
    slides: [
      { title: 'Entrepreneurship & Side-Hustle Builder', subtitle: 'Phase 2 · Course 3 · Verdara (13–25)', content: ['Solve real problems', 'Start small and test', 'Earn and learn responsibly', 'Use AI as co-pilot, not truth engine'], frameworkVisual: 'Problem → MVP → Users → Learn' },
      { title: 'Opportunity & Validation', subtitle: 'Verdara S.P.O.T. + T.E.S.T.', content: ['Find repeated problem', 'Talk to real users', 'Show smallest offer', 'Track real evidence'], frameworkVisual: 'Actions > Compliments' },
      { title: 'Offer & Pricing', subtitle: 'Verdara O.F.F.E.R.', content: ['One clear customer', 'Problem and result', 'Proof and price', 'Scope and limits'], frameworkVisual: 'Basic Profit = Price - Costs' },
      { title: 'MVP & First Users', subtitle: 'Verdara B.U.I.L.D.', content: ['Smallest useful version', 'Manual is okay', 'First 10 users', 'Feedback loop', 'Weekly improvement'], frameworkVisual: 'Low Build + High Learning' },
      { title: 'Marketing & Sales Basics', subtitle: 'Verdara G.R.O.W.', content: ['Clear message', 'Right channel', 'Proof + CTA', 'Consistent outreach', 'Follow-up respectfully'], frameworkVisual: 'Reached → Replied → Paid/User' },
      { title: 'Money & Operations', subtitle: 'Verdara C.A.S.H.', content: ['Track income/expense', 'Records and deadlines', 'Delivery checklist', 'Time buffer', 'Handle risks'], frameworkVisual: 'Real Profit' },
      { title: 'AI-Era Entrepreneurship', subtitle: 'Verdara A.I.D.E.', content: ['AI drafts and plans', 'Validate with users', 'Protect data/originality', 'Human trust and decisions', 'No blind AI advice'], frameworkVisual: 'AI Speed + Real Validation' },
      { title: 'Capstone: Launch Plan', subtitle: 'Verdara L.A.U.N.C.H.', content: ['One-page plan', '7-day build sprint', 'Real outreach', 'Metrics review', 'Next 30-day step'], frameworkVisual: 'Launch Score' }
    ]
  },

  'digital-marketing-content-growth': {
    mindMap: {
      title: 'Digital Marketing & Content Growth (13–25)',
      branches: [
        { name: '1. Foundations (A.U.D.I.E.N.C.E.)', leaves: ['Aim audience', 'Understand pain/goal', 'Deliver value', 'Identify channel', 'CTA + proof'] },
        { name: '2. Strategy (P.O.S.T.)', leaves: ['Pick audience/goal', 'Organize pillars', 'Shape message', 'Time consistency', 'Weekly plan'] },
        { name: '3. Content Creation (H.O.O.K.)', leaves: ['Hook attention', 'Offer value', 'One proof/story', 'Keep CTA clear', 'Scannable design'] },
        { name: '4. Channels (C.H.A.N.N.E.L.)', leaves: ['Choose 1-2 platforms', 'Highlight profile', 'Arrange formats', 'Nurture community', 'Notice what works'] },
        { name: '5. Owned Audience (O.W.N.)', leaves: ['Offer value magnet', 'Win consent', 'Nurture with usefulness', 'Email/community', 'Algorithm-proof'] },
        { name: '6. Analytics (S.C.O.R.E.)', leaves: ['Set goal metric', 'Collect numbers', 'Observe pattern', 'Run experiment', 'Evaluate'] },
        { name: '7. AI-Era Marketing (R.E.A.L.)', leaves: ['Research with AI', 'Edit human voice', 'Authenticate facts', 'Limit spam', 'Proof over hype'] },
        { name: '8. Capstone (M.E.D.I.A.)', leaves: ['Map goal', 'Execute 3-5 posts', 'Drive distribution', 'Inspect metrics', 'Adjust next sprint'] },
        { name: '7-Day Content Sprint', leaves: ['Day 1: audience/plan', 'Day 2-5: create/publish', 'Daily: engage 10 min', 'Day 6: review metrics', 'Day 7: improve next plan'] },
        { name: 'Common Mistakes to Avoid', leaves: ['Random posting', 'Vanity metrics', 'No CTA/proof', 'Platform overload', 'Raw AI spam'] },
        { name: 'Templates & Tools', leaves: ['A.U.D.I.E.N.C.E. map', 'P.O.S.T. plan', 'H.O.O.K. post', 'Profile template', 'Opt-in message', 'S.C.O.R.E. review', 'R.E.A.L. prompt'] }
      ]
    },
    quiz: [
      { lessonId: 1, question: 'Your posts get likes but no sign-ups. Best A.U.D.I.E.N.C.E. fix?', options: ['Post more randomly', 'Define specific audience, value, proof, and clear CTA', 'Buy followers', 'Copy viral trends only'], correctAnswer: 'Define specific audience, value, proof, and clear CTA', explanation: 'Marketing works when audience, value, and action are clear.' },
      { lessonId: 1, question: 'Which metric is most aligned for a workshop registration goal?', options: ['Likes only', 'Registrations/clicks to register', 'Random views', 'Number of hashtags'], correctAnswer: 'Registrations/clicks to register', explanation: 'Goal-aligned metrics matter more than vanity metrics.' },
      { lessonId: 2, question: 'Best P.O.S.T. strategy for a beginner creator?', options: ['Post about everything', 'Choose 2-3 content pillars and consistent schedule', 'Post once a month', 'Only chase trends'], correctAnswer: 'Choose 2-3 content pillars and consistent schedule', explanation: 'Pillars and consistency build clarity and trust.' },
      { lessonId: 2, question: 'Why use content pillars?', options: ['To confuse audience', 'To make content repeatable and memorable', 'To avoid value', 'To post randomly'], correctAnswer: 'To make content repeatable and memorable', explanation: 'Pillars create positioning and reduce content burnout.' },
      { lessonId: 3, question: 'Which H.O.O.K. post is better?', options: ['"Some tips..."', '"3 resume mistakes that get you ignored in 10 seconds" + value + proof + CTA', 'Long paragraph with no structure', 'Only hashtags'], correctAnswer: '"3 resume mistakes that get you ignored in 10 seconds" + value + proof + CTA', explanation: 'Strong hook plus real value and CTA improves action.' },
      { lessonId: 3, question: 'What makes content clickbait?', options: ['Strong hook + real value', 'Strong hook + no real value/proof', 'Clear CTA', 'Useful example'], correctAnswer: 'Strong hook + no real value/proof', explanation: 'Clickbait promises but fails to deliver value.' },
      { lessonId: 4, question: 'Best C.H.A.N.N.E.L. move for a beginner?', options: ['Use 6 platforms at once', 'Pick 1-2 primary channels and optimize profile', 'No bio or CTA', 'Post without engaging'], correctAnswer: 'Pick 1-2 primary channels and optimize profile', explanation: 'Focus and consistency beat platform overload.' },
      { lessonId: 4, question: 'A strong profile should include:', options: ['Only selfie', 'Who you help, value/proof, and CTA', 'Random quotes only', 'No information'], correctAnswer: 'Who you help, value/proof, and CTA', explanation: 'Profile clarity converts visitors into followers/leads.' },
      { lessonId: 5, question: 'What is owned audience?', options: ['Followers you can never contact directly', 'Direct contact audience like email/community with consent', 'Paid ads only', 'Fake followers'], correctAnswer: 'Direct contact audience like email/community with consent', explanation: 'Owned audience reduces dependence on algorithms.' },
      { lessonId: 5, question: 'Best O.W.N. practice?', options: ['Collect contacts without permission', 'Offer value magnet and collect contacts with consent', 'Spam every day', 'Never provide value'], correctAnswer: 'Offer value magnet and collect contacts with consent', explanation: 'Consent and value build trusted owned audience.' },
      { lessonId: 6, question: 'A post got 10k views but zero inquiries. Best S.C.O.R.E. response?', options: ['Celebrate views only', 'Check goal metric, analyze CTA/proof/fit, run one experiment', 'Delete page', 'Change everything randomly'], correctAnswer: 'Check goal metric, analyze CTA/proof/fit, run one experiment', explanation: 'Review goal metrics and test one improvement.' },
      { lessonId: 6, question: 'What is a vanity metric?', options: ['A metric aligned to goal', 'A number that looks good but may not drive outcome', 'A conversion', 'A verified lead'], correctAnswer: 'A number that looks good but may not drive outcome', explanation: 'Views/likes can be vanity if goal is sign-ups or sales.' },
      { lessonId: 7, question: 'Best R.E.A.L. use of AI in content?', options: ['Post raw AI captions', 'Use AI for ideas/drafts, then add human voice/proof and fact-check', 'Invent stats', 'Spam comments'], correctAnswer: 'Use AI for ideas/drafts, then add human voice/proof and fact-check', explanation: 'AI gives speed; humans provide trust and accuracy.' },
      { lessonId: 7, question: 'Main AI content risk?', options: ['Faster ideation', 'Generic/fake content harming trust', 'Better planning', 'Repurposing'], correctAnswer: 'Generic/fake content harming trust', explanation: 'Unverified or generic AI content reduces credibility.' },
      { lessonId: 8, question: 'A strong M.E.D.I.A. capstone means:', options: ['Only planning', 'Publishing 3-5 pieces, tracking metrics, and improving next sprint', 'One random post', 'No CTA'], correctAnswer: 'Publishing 3-5 pieces, tracking metrics, and improving next sprint', explanation: 'Execution plus review proves marketing skill.' },
      { lessonId: 8, question: 'After a 7-day sprint, what should you do?', options: ['Stop completely', 'Inspect metrics and run one next experiment', 'Ignore data', 'Change all pillars daily'], correctAnswer: 'Inspect metrics and run one next experiment', explanation: 'Sprints are for learning and iteration.' }
    ],
    flashcards: [
      { term: 'Digital Marketing', definition: 'Reaching right audience with right message and channel for action.', analogy: 'Clear signboard.', applicationHint: 'Audience first.' },
      { term: 'A.U.D.I.E.N.C.E.', definition: 'Aim, Understand, Deliver value, Identify channel, Explain action, Note proof, Check ethics, Evaluate.', analogy: 'Marketing map.', applicationHint: 'Before posting.' },
      { term: 'P.O.S.T.', definition: 'Pick audience/goal, Organize pillars, Shape message, Time consistency.', analogy: 'Content strategy.', applicationHint: '3 pillars.' },
      { term: 'Content Pillar', definition: 'A repeatable theme you consistently create content about.', analogy: 'Menu category.', applicationHint: '2-3 only.' },
      { term: 'H.O.O.K.', definition: 'Hook, Offer value, One proof/story, Keep CTA.', analogy: 'Scroll-stopper frame.', applicationHint: 'First line matters.' },
      { term: 'CTA', definition: 'Call to action; tells audience next step.', analogy: 'Direction sign.', applicationHint: 'One clear CTA.' },
      { term: 'C.H.A.N.N.E.L.', definition: 'Choose platform, Highlight profile, Arrange formats, Nurture community, Notice, Extend, Lead consistency.', analogy: 'Distribution plan.', applicationHint: '1-2 platforms.' },
      { term: 'Owned Audience', definition: 'Direct reachable audience with consent (email/community).', analogy: 'Your contact book.', applicationHint: 'Build early.' },
      { term: 'O.W.N.', definition: 'Offer value magnet, Win consent, Nurture with usefulness.', analogy: 'Trust list builder.', applicationHint: 'No spam.' },
      { term: 'S.C.O.R.E.', definition: 'Set goal, Collect numbers, Observe pattern, Run experiment, Evaluate.', analogy: 'Weekly review loop.', applicationHint: 'One experiment.' },
      { term: 'Vanity Metric', definition: 'Metric that looks good but may not support real goal.', analogy: 'Loud applause, no sales.', applicationHint: 'Track conversions too.' },
      { term: 'R.E.A.L.', definition: 'Research with AI, Edit human voice, Authenticate facts, Limit spam.', analogy: 'Authenticity filter.', applicationHint: 'No raw AI.' },
      { term: 'Repurposing', definition: 'Turning one content into multiple formats.', analogy: 'One recipe, many dishes.', applicationHint: 'Save effort.' },
      { term: 'M.E.D.I.A.', definition: 'Map goal, Execute content, Drive distribution, Inspect metrics, Adjust.', analogy: 'Sprint system.', applicationHint: '7-day cycle.' },
      { term: 'Conversion Rate', definition: 'Desired actions divided by total reached/clicked.', analogy: 'Outcome ratio.', applicationHint: 'Goal metric.' },
      { term: 'Lead Magnet', definition: 'Free useful resource offered for opt-in.', analogy: 'Value gift.', applicationHint: 'Need consent.' }
    ],
    slides: [
      { title: 'Digital Marketing & Content Growth', subtitle: 'Phase 2 · Course 4 · Verdara (13–25)', content: ['Reach right audience', 'Create useful content', 'Build trust and action', 'Use AI ethically with human voice'], frameworkVisual: 'Audience + Value + Proof + CTA' },
      { title: 'Foundations & Strategy', subtitle: 'Verdara A.U.D.I.E.N.C.E. + P.O.S.T.', content: ['Know audience and pain', 'Pick 2-3 pillars', 'Clear message', 'Consistent schedule'], frameworkVisual: 'Message Fit' },
      { title: 'Content That Works', subtitle: 'Verdara H.O.O.K.', content: ['Hook attention', 'Offer real value', 'Add proof/story', 'Clear CTA', 'Scannable format'], frameworkVisual: 'Hook + Value + Proof + CTA' },
      { title: 'Channels & Profile', subtitle: 'Verdara C.H.A.N.N.E.L.', content: ['Pick 1-2 platforms', 'Optimize bio', 'Post consistently', 'Engage community', 'Review weekly'], frameworkVisual: 'Focus over overload' },
      { title: 'Owned Audience', subtitle: 'Verdara O.W.N.', content: ['Value magnet', 'Consent-based opt-in', 'Useful follow-ups', 'Reduce algorithm risk'], frameworkVisual: 'Owned vs Rented Reach' },
      { title: 'Analytics & Improvement', subtitle: 'Verdara S.C.O.R.E.', content: ['Goal metric', 'Collect numbers', 'Observe patterns', 'One experiment', 'Evaluate next week'], frameworkVisual: 'Conversion Rate' },
      { title: 'AI-Era Marketing', subtitle: 'Verdara R.E.A.L.', content: ['AI for ideation/drafts', 'Human voice and proof', 'Fact-check claims', 'No spam/fake stats', 'Trust first'], frameworkVisual: 'AI Speed + Authentic Trust' },
      { title: 'Capstone: Content Sprint', subtitle: 'Verdara M.E.D.I.A.', content: ['7-day sprint', '3-5 posts/messages', 'Track goal metric', 'Learn and improve', 'Certificate-ready proof'], frameworkVisual: 'Sprint Score' }
    ]
  },

  'data-literacy-spreadsheets-dashboards': {
    mindMap: {
      title: 'Data Literacy, Spreadsheets & Dashboards (13–25)',
      branches: [
        { name: '1. Data Thinking (D.A.T.A.)', leaves: ['Define question', 'Acquire data', 'Think/check quality', 'Act on insight', 'Context matters'] },
        { name: '2. Spreadsheets (S.H.E.E.T.)', leaves: ['Structure table', 'Handle formats', 'Enter formulas', 'Examine with filters', 'Tidy layout'] },
        { name: '3. Cleaning (C.L.E.A.N.)', leaves: ['Check duplicates', 'Look for missing/outliers', 'Ensure consistency', 'Align units/formats', 'Note assumptions'] },
        { name: '4. Charts (C.H.A.R.T.)', leaves: ['Choose right chart', 'Highlight one insight', 'Add labels/units', 'Represent honestly', 'Tell action'] },
        { name: '5. Metrics (M.E.T.R.I.C.)', leaves: ['Measure goal', 'Establish baseline', 'Track trend', 'Review context', 'Choose action'] },
        { name: '6. Dashboards (B.O.A.R.D.)', leaves: ['Build for goal', 'Only key metrics', 'Arrange by priority', 'Refresh regularly', 'Decide action'] },
        { name: '7. AI-Era Data (A.U.D.I.T.)', leaves: ['Ask clear question', 'Use AI suggestions', 'Double-check samples', 'Inspect privacy', 'Take human decision'] },
        { name: '8. Capstone (D.A.S.H.)', leaves: ['Define question', 'Arrange/clean dataset', 'Show 3-5 metrics', 'Highlight decision', 'Next action'] },
        { name: '7-Day Data Sprint', leaves: ['Day 1: question+data', 'Day 2-3: clean sheet', 'Day 4-5: charts/metrics', 'Day 6: dashboard', 'Day 7: decision review'] },
        { name: 'Common Mistakes to Avoid', leaves: ['No clear question', 'Messy data', 'Wrong chart', 'Vanity metrics', 'Blind AI formulas'] },
        { name: 'Templates & Tools', leaves: ['D.A.T.A. card', 'S.H.E.E.T. tracker', 'C.L.E.A.N. checklist', 'C.H.A.R.T. caption', 'M.E.T.R.I.C. tracker', 'B.O.A.R.D. dashboard', 'A.U.D.I.T. prompt'] }
      ]
    },
    quiz: [
      { lessonId: 1, question: 'You see “sales increased 20%”. Best D.A.T.A. thinking step?', options: ['Celebrate immediately', 'Define question and check context/quality (profit? period? source?)', 'Post chart without context', 'Ignore data'], correctAnswer: 'Define question and check context/quality (profit? period? source?)', explanation: 'Data needs context and a clear question before decisions.' },
      { lessonId: 1, question: 'Which is an insight, not just raw data?', options: ['"500"', '"Food delivery is 35% of spending, highest category; reduce by ₹500 next month"', '"Blue chart"', '"Many numbers"'], correctAnswer: '"Food delivery is 35% of spending, highest category; reduce by ₹500 next month"', explanation: 'Insight connects pattern to meaning and action.' },
      { lessonId: 2, question: 'Best S.H.E.E.T. structure practice?', options: ['Mix many values in one cell', 'Clear headers, one record per row, consistent formats', 'No headers', 'Manual totals only'], correctAnswer: 'Clear headers, one record per row, consistent formats', explanation: 'Clean structure makes formulas and analysis reliable.' },
      { lessonId: 2, question: 'Which formula use is correct for total?', options: ['Add manually every time', '=SUM(D2:D20)', 'Type "total" in cell', 'Use random range'], correctAnswer: '=SUM(D2:D20)', explanation: 'Formulas automate calculation and reduce errors.' },
      { lessonId: 3, question: 'Your sheet has “UPI, upi, U.P.I.”. Best C.L.E.A.N. action?', options: ['Ignore', 'Standardize categories to one format', 'Delete all rows', 'Make new chart first'], correctAnswer: 'Standardize categories to one format', explanation: 'Consistency is essential for accurate grouping and totals.' },
      { lessonId: 3, question: 'What should come before analysis?', options: ['Fancy dashboard', 'Data cleaning and quality checks', 'Guessing', 'Random colors'], correctAnswer: 'Data cleaning and quality checks', explanation: 'Dirty data creates false insights.' },
      { lessonId: 4, question: 'Best chart for monthly trend over 12 months?', options: ['Line chart', 'Random 3D pie', 'Crowded table only', 'Unlabeled chart'], correctAnswer: 'Line chart', explanation: 'Line charts show trends over time clearly.' },
      { lessonId: 4, question: 'A misleading chart usually has:', options: ['Clear labels', 'Honest scale and one insight', 'Truncated/manipulated axis or missing labels', 'Source and units'], correctAnswer: 'Truncated/manipulated axis or missing labels', explanation: 'Charts must represent data honestly.' },
      { lessonId: 5, question: 'You studied 6 hours daily but scores didn’t improve. Best M.E.T.R.I.C. move?', options: ['Track only hours', 'Track outcome metric (mock score/errors) with baseline and trend', 'Quit', 'Guess reason'], correctAnswer: 'Track outcome metric (mock score/errors) with baseline and trend', explanation: 'Outcome metrics + context guide better decisions than effort alone.' },
      { lessonId: 5, question: 'A vanity metric is:', options: ['A metric tied to decision/goal', 'A number that looks good but may not indicate real progress', 'A baseline', 'A trend line'], correctAnswer: 'A number that looks good but may not indicate real progress', explanation: 'Use goal-aligned metrics, not ego metrics.' },
      { lessonId: 6, question: 'A good B.O.A.R.D. dashboard should have:', options: ['50 charts', '3-5 key metrics, trend/status, and action', 'No update', 'Only decoration'], correctAnswer: '3-5 key metrics, trend/status, and action', explanation: 'Dashboards should be simple and actionable.' },
      { lessonId: 6, question: 'Dashboard is useful when:', options: ['It looks pretty only', 'It leads to a clear decision/action', 'It has no goal', 'It is never updated'], correctAnswer: 'It leads to a clear decision/action', explanation: 'Action is the purpose of dashboard review.' },
      { lessonId: 7, question: 'AI gives a spreadsheet formula. Best A.U.D.I.T. step?', options: ['Use blindly', 'Test on sample rows/edge cases and protect sensitive data', 'Share all private data', 'Skip checking'], correctAnswer: 'Test on sample rows/edge cases and protect sensitive data', explanation: 'AI outputs in data work must be audited.' },
      { lessonId: 7, question: 'What should you avoid when using AI for data work?', options: ['Giving column structure', 'Sharing sensitive raw personal/confidential data', 'Testing formulas', 'Asking for explanation'], correctAnswer: 'Sharing sensitive raw personal/confidential data', explanation: 'Protect privacy while using AI assistance.' },
      { lessonId: 8, question: 'A strong D.A.S.H. capstone includes:', options: ['Random charts', 'Clear question, cleaned data, 3-5 metrics, insight, and action recommendation', 'No dataset', 'Only colors'], correctAnswer: 'Clear question, cleaned data, 3-5 metrics, insight, and action recommendation', explanation: 'Capstone must turn data into decision.' },
      { lessonId: 8, question: 'Best final line in a dashboard report?', options: ['"Data is interesting."', '"Based on trend, reduce category X by 10% next week and review."', '"Many charts."', 'No action'], correctAnswer: '"Based on trend, reduce category X by 10% next week and review."', explanation: 'Dashboards should end with a clear action.' }
    ],
    flashcards: [
      { term: 'Data Literacy', definition: 'Ability to read, question, and use data for decisions.', analogy: 'Number sense.', applicationHint: 'Ask question first.' },
      { term: 'D.A.T.A.', definition: 'Define question, Acquire data, Think/check, Act on insight.', analogy: 'Data thinking loop.', applicationHint: 'Start with question.' },
      { term: 'S.H.E.E.T.', definition: 'Structure, Handle formats, Enter formulas, Examine filters, Tidy layout.', analogy: 'Spreadsheet hygiene.', applicationHint: 'Clean structure first.' },
      { term: 'C.L.E.A.N.', definition: 'Check duplicates, Look missing/outliers, Ensure consistency, Align units, Note assumptions.', analogy: 'Wash before cook.', applicationHint: 'Before analysis.' },
      { term: 'C.H.A.R.T.', definition: 'Choose chart, Highlight insight, Add labels, Represent honestly, Tell action.', analogy: 'Visual map.', applicationHint: 'One message.' },
      { term: 'M.E.T.R.I.C.', definition: 'Measure goal, Establish baseline, Track trend, Review context, Interpret, Choose action.', analogy: 'Decision lens.', applicationHint: 'Avoid vanity metrics.' },
      { term: 'B.O.A.R.D.', definition: 'Build for goal, Only key metrics, Arrange priority, Refresh, Decide action.', analogy: 'Car dashboard.', applicationHint: '3-5 metrics.' },
      { term: 'A.U.D.I.T.', definition: 'Ask, Use AI, Double-check, Inspect privacy, Take decision.', analogy: 'Calculator check.', applicationHint: 'Test formulas.' },
      { term: 'D.A.S.H.', definition: 'Define question, Arrange/clean, Show metrics, Highlight decision.', analogy: 'One-page report.', applicationHint: 'End with action.' },
      { term: 'KPI', definition: 'Key performance indicator; metric tied to goal.', analogy: 'Scoreboard number.', applicationHint: 'Pick few.' },
      { term: 'Baseline', definition: 'Starting value used for comparison.', analogy: 'Starting line.', applicationHint: 'Measure before improving.' },
      { term: 'Outlier', definition: 'Value far from normal pattern.', analogy: 'Odd one out.', applicationHint: 'Check before deleting.' },
      { term: 'Vanity Metric', definition: 'Looks impressive but doesn’t show real progress.', analogy: 'Applause without result.', applicationHint: 'Use outcome metrics.' },
      { term: 'Data Cleaning', definition: 'Fixing errors/duplicates/formats to make data trustworthy.', analogy: 'Filtering water.', applicationHint: 'Do first.' },
      { term: 'Dashboard', definition: 'One-page view of key metrics for decisions.', analogy: 'Control panel.', applicationHint: 'Keep simple.' },
      { term: 'Edge Case', definition: 'Unusual input like blank/zero/extreme value.', analogy: 'Stress test.', applicationHint: 'Test formulas.' }
    ],
    slides: [
      { title: 'Data Literacy, Spreadsheets & Dashboards', subtitle: 'Phase 2 · Course 5 · Verdara (13–25)', content: ['Read data with context', 'Use spreadsheets confidently', 'Build simple dashboards', 'Use AI with audit'], frameworkVisual: 'Question → Data → Insight → Action' },
      { title: 'Data Thinking & Spreadsheets', subtitle: 'Verdara D.A.T.A. + S.H.E.E.T.', content: ['Define right question', 'Clean table structure', 'Formats and formulas', 'Filter/sort for patterns'], frameworkVisual: 'Clean structure = fast analysis' },
      { title: 'Data Cleaning', subtitle: 'Verdara C.L.E.A.N.', content: ['Remove duplicates', 'Handle missing values', 'Standardize formats', 'Check outliers', 'Note assumptions'], frameworkVisual: 'Garbage in, garbage out' },
      { title: 'Charts & Metrics', subtitle: 'Verdara C.H.A.R.T. + M.E.T.R.I.C.', content: ['Right chart for question', 'Honest labels/scale', 'Baseline and trend', 'Goal-aligned metrics', 'One action'], frameworkVisual: 'Insight with context' },
      { title: 'Dashboards', subtitle: 'Verdara B.O.A.R.D.', content: ['3-5 key metrics', 'Status/trend view', 'Regular refresh', 'Simple layout', 'Action every review'], frameworkVisual: 'Car dashboard' },
      { title: 'AI-Era Data Work', subtitle: 'Verdara A.U.D.I.T.', content: ['AI suggests formulas/charts', 'Test sample rows', 'Check edge cases', 'Protect sensitive data', 'Human decision final'], frameworkVisual: 'AI Speed + Data Accuracy' },
      { title: '7-Day Data Sprint', subtitle: 'Practice Plan', content: ['Pick question', 'Collect 20-50 rows', 'Clean data', 'Build dashboard', 'Recommend action'], frameworkVisual: 'Practice + proof' },
      { title: 'Capstone: Dashboard', subtitle: 'Verdara D.A.S.H.', content: ['Define question', 'Arrange/clean dataset', 'Show 3-5 metrics', 'Clear insight', 'Action recommendation'], frameworkVisual: 'Insight → Action' }
    ]
  },

  'leadership-ownership-team-execution': {
    mindMap: {
      title: 'Leadership, Ownership & Team Execution (13–25)',
      branches: [
        { name: '1. Ownership (O.W.N.I.T.)', leaves: ['Observe gap', 'Willingness to own', 'Name next step', 'Involve others', 'Track follow-through'] },
        { name: '2. Decisions (D.E.C.I.D.E.)', leaves: ['Define decision', 'Establish options', 'Choose criteria', 'Identify trade-off', 'Declare & evaluate'] },
        { name: '3. Delegation (D.E.L.E.G.A.T.E.)', leaves: ['Define outcome', 'Explain context', 'Limits/authority', 'Equip support', 'Check-in/review'] },
        { name: '4. Feedback (F.A.C.T.S.)', leaves: ['Fact', 'Affect/impact', 'Check perspective', 'Target action', 'Support/follow-up'] },
        { name: '5. Team Energy (E.N.E.R.G.I.Z.E.)', leaves: ['Explain goal', 'Name roles', 'Encourage progress', 'Recognize effort', 'Remove blockers'] },
        { name: '6. Conflict (B.R.I.D.G.E.)', leaves: ['Breathe/pause', 'Recognize perspectives', 'Identify facts', 'Discuss options', 'Gain agreement/follow-up'] },
        { name: '7. AI-Era Leadership (L.E.A.D.)', leaves: ['Let AI assist', 'Evaluate ethics/fairness', 'Act people-first', 'Decide transparently', 'Human owns decisions'] },
        { name: '8. Capstone (G.U.I.D.E.)', leaves: ['Goal & roles', 'Updates rhythm', 'Issues/risk log', 'Decisions', 'Evaluate results'] },
        { name: '7-Day Leadership Sprint', leaves: ['Day 1: goal/roles', 'Day 2-3: delegate/decide', 'Day 4-5: feedback/check-ins', 'Day 6: resolve blocker', 'Day 7: review'] },
        { name: 'Common Mistakes to Avoid', leaves: ['Waiting for title', 'Vague delegation', 'No feedback', 'Avoiding conflict', 'Blind AI decisions'] },
        { name: 'Templates & Tools', leaves: ['O.W.N.I.T. message', 'D.E.C.I.D.E. sheet', 'Delegation brief', 'F.A.C.T.S. script', 'Check-in template', 'B.R.I.D.G.E. script', 'L.E.A.D. prompt'] }
      ]
    },
    quiz: [
      { lessonId: 1, question: 'Team is stuck and no one acts. Best O.W.N.I.T. move?', options: ['Wait for manager title', 'Observe gap, own next step, involve others, follow through', 'Blame team', 'Do nothing'], correctAnswer: 'Observe gap, own next step, involve others, follow through', explanation: 'Leadership starts with ownership and action.' },
      { lessonId: 1, question: 'Ownership means:', options: ['Controlling everyone', 'Taking responsibility and following through', 'Avoiding mistakes', 'Only giving orders'], correctAnswer: 'Taking responsibility and following through', explanation: 'Ownership is responsible action and follow-through.' },
      { lessonId: 2, question: 'A fast but informed decision needs:', options: ['No criteria', 'Criteria, options, trade-off, clear owner', 'Only mood', 'Endless delay'], correctAnswer: 'Criteria, options, trade-off, clear owner', explanation: 'D.E.C.I.D.E. makes decisions clear and actionable.' },
      { lessonId: 2, question: 'After deciding, a leader should:', options: ['Hide reasoning', 'Declare decision, owner, and review', 'Change daily without reason', 'Avoid accountability'], correctAnswer: 'Declare decision, owner, and review', explanation: 'Communication and review complete decision-making.' },
      { lessonId: 3, question: 'Good D.E.L.E.G.A.T.E. delegation includes:', options: ['Vague task dump', 'Outcome, context, limits, deadline, check-in', 'Micromanaging every step', 'No support'], correctAnswer: 'Outcome, context, limits, deadline, check-in', explanation: 'Clarity enables ownership.' },
      { lessonId: 3, question: 'Micromanagement usually happens when:', options: ['Brief is clear', 'Trust is missing or brief is unclear', 'Team has autonomy', 'Outcomes are defined'], correctAnswer: 'Trust is missing or brief is unclear', explanation: 'Clear outcomes and check-ins reduce micromanagement.' },
      { lessonId: 4, question: 'Best F.A.C.T.S. feedback opening?', options: ['"You are useless."', '"When the report missed deadline, the team had to rush..."', '"Whatever"', 'No feedback'], correctAnswer: '"When the report missed deadline, the team had to rush..."', explanation: 'Start with fact and impact, not labels.' },
      { lessonId: 4, question: 'Accountability is strongest when:', options: ['Only punishment exists', 'Commitments, support, and follow-up are clear', 'No standards exist', 'Issues are ignored'], correctAnswer: 'Commitments, support, and follow-up are clear', explanation: 'Accountability needs clarity and follow-up.' },
      { lessonId: 5, question: 'Team energy drops mostly due to:', options: ['Clear roles', 'Confusion and blockers', 'Recognition', 'Progress'], correctAnswer: 'Confusion and blockers', explanation: 'Clarity and support are key energy drivers.' },
      { lessonId: 5, question: 'Good E.N.E.R.G.I.Z.E. habit?', options: ['Ignore wins', 'Recognize progress and remove blockers', 'Blame mistakes publicly', 'No check-ins'], correctAnswer: 'Recognize progress and remove blockers', explanation: 'Recognition and support sustain momentum.' },
      { lessonId: 6, question: 'Best B.R.I.D.G.E. conflict response?', options: ['Pick side immediately', 'Pause, hear perspectives, identify facts, agree next step', 'Shame in group chat', 'Avoid issue'], correctAnswer: 'Pause, hear perspectives, identify facts, agree next step', explanation: 'Fair structured process restores trust.' },
      { lessonId: 6, question: 'Conflict resolution is complete when:', options: ['People vented only', 'Agreement and follow-up exist', 'One person won loudly', 'No record'], correctAnswer: 'Agreement and follow-up exist', explanation: 'Follow-up ensures change happens.' },
      { lessonId: 7, question: 'Best L.E.A.D. use of AI for leaders?', options: ['Let AI decide people issues', 'Use AI for prep/summaries but keep human fairness and final decision', 'Share sensitive team data', 'Hide AI use'], correctAnswer: 'Use AI for prep/summaries but keep human fairness and final decision', explanation: 'AI assists; leader owns people decisions.' },
      { lessonId: 7, question: 'AI leadership risk is:', options: ['Faster agenda drafting', 'Biased/opaque decisions and privacy leaks', 'Better summaries', 'Time saved'], correctAnswer: 'Biased/opaque decisions and privacy leaks', explanation: 'Leaders must audit ethics, fairness, and privacy.' },
      { lessonId: 8, question: 'A strong G.U.I.D.E. capstone includes:', options: ['Only motivation talk', 'Goal, roles, check-ins, risk log, decisions, review', 'No ownership', 'No follow-up'], correctAnswer: 'Goal, roles, check-ins, risk log, decisions, review', explanation: 'Execution leadership requires system and follow-through.' },
      { lessonId: 8, question: 'After a project review, best next step?', options: ['Ignore lessons', 'Capture lessons and set next plan/owners', 'Blame team', 'Stop tracking'], correctAnswer: 'Capture lessons and set next plan/owners', explanation: 'Reviews should produce learning and next action.' }
    ],
    flashcards: [
      { term: 'Ownership', definition: 'Taking responsibility for outcomes and next steps.', analogy: 'Pick up loose ball.', applicationHint: 'Act without title.' },
      { term: 'O.W.N.I.T.', definition: 'Observe, Willingness, Name next step, Involve, Track.', analogy: 'Leadership starter.', applicationHint: 'Use on gaps.' },
      { term: 'D.E.C.I.D.E.', definition: 'Define, Establish options, Choose criteria, Identify trade-off, Declare, Evaluate.', analogy: 'Decision map.', applicationHint: 'Use under pressure.' },
      { term: 'D.E.L.E.G.A.T.E.', definition: 'Define outcome, Explain, Limits, Equip, Give deadline, Agree criteria, Trust track, Encourage.', analogy: 'Clear handoff.', applicationHint: 'No micromanage.' },
      { term: 'F.A.C.T.S.', definition: 'Fact, Affect, Check, Target action, Support/follow-up.', analogy: 'Fair feedback.', applicationHint: 'Be specific.' },
      { term: 'E.N.E.R.G.I.Z.E.', definition: 'Explain goal, Name roles, Encourage, Recognize, Give support, Invite voice, Zero blame, End next step.', analogy: 'Team battery charger.', applicationHint: 'Weekly check-in.' },
      { term: 'B.R.I.D.G.E.', definition: 'Breathe, Recognize perspectives, Identify facts, Discuss options, Gain agreement, Execute follow-up.', analogy: 'Conflict bridge.', applicationHint: 'Be fair.' },
      { term: 'L.E.A.D. AI-Era', definition: 'Let AI assist, Evaluate ethics, Act people-first, Decide transparently.', analogy: 'AI assistant + human leader.', applicationHint: 'Own decision.' },
      { term: 'G.U.I.D.E.', definition: 'Goal/roles, Updates, Issues/risks, Decisions, Evaluate.', analogy: 'Execution playbook.', applicationHint: 'Run projects.' },
      { term: 'Delegation', definition: 'Assigning work with clear outcome and support.', analogy: 'Relay handoff.', applicationHint: 'Outcome + deadline.' },
      { term: 'Accountability', definition: 'Clear commitments with follow-through.', analogy: 'Scoreboard.', applicationHint: 'Track promises.' },
      { term: 'Psychological Safety', definition: 'Team feels safe to speak and learn.', analogy: 'Safe ground.', applicationHint: 'No blame for honesty.' },
      { term: 'Trade-off', definition: 'Giving up one thing to gain another.', analogy: 'Route choice.', applicationHint: 'Name it.' },
      { term: 'Check-in', definition: 'Short progress update rhythm.', analogy: 'Pulse check.', applicationHint: 'Regular.' },
      { term: 'Risk Log', definition: 'List of risks/blockers and mitigation.', analogy: 'Warning board.', applicationHint: 'Review weekly.' },
      { term: 'Execution', definition: 'Turning plan into completed work.', analogy: 'Game day.', applicationHint: 'Follow through.' }
    ],
    slides: [
      { title: 'Leadership, Ownership & Team Execution', subtitle: 'Phase 2 · Course 6 · Verdara (13–25)', content: ['Lead without title', 'Own outcomes', 'Create clarity', 'Use AI with human judgment'], frameworkVisual: 'Clarity + Trust + Execution' },
      { title: 'Ownership & Decisions', subtitle: 'Verdara O.W.N.I.T. + D.E.C.I.D.E.', content: ['Take responsibility', 'Define options/criteria', 'Accept trade-offs', 'Communicate clearly'], frameworkVisual: 'Owner + Next Step' },
      { title: 'Delegation & Feedback', subtitle: 'Verdara D.E.L.E.G.A.T.E. + F.A.C.T.S.', content: ['Clear outcome and deadline', 'Support not micromanage', 'Fact-based feedback', 'Follow-up'], frameworkVisual: 'Care + Standards' },
      { title: 'Team Energy', subtitle: 'Verdara E.N.E.R.G.I.Z.E.', content: ['Purpose and roles', 'Small wins', 'Recognition', 'Remove blockers', 'Psychological safety'], frameworkVisual: 'Team Energy Battery' },
      { title: 'Conflict Leadership', subtitle: 'Verdara B.R.I.D.G.E.', content: ['Pause', 'Hear perspectives', 'Facts and impact', 'Agreement', 'Follow-up'], frameworkVisual: 'Fair process' },
      { title: 'AI-Era Leadership', subtitle: 'Verdara L.E.A.D.', content: ['AI for prep/summaries', 'Check fairness/privacy', 'People-first decisions', 'Transparent communication'], frameworkVisual: 'AI Efficiency + Human Trust' },
      { title: 'Capstone Execution', subtitle: 'Verdara G.U.I.D.E.', content: ['Goal and roles', 'Update rhythm', 'Risk log', 'Decision log', 'Review lessons'], frameworkVisual: 'Execution Score' },
      { title: '7-Day Leadership Sprint', subtitle: 'Practice', content: ['Lead small project', 'Run check-ins', 'Give feedback', 'Resolve blocker', 'Review results'], frameworkVisual: 'Practice → Proof' }
    ]
  }
};
