import fs from 'fs';
import path from 'path';
import { softSkillsData } from '../src/data/softSkills';

// Definitive list of 35 soft skill courses to enrich with full phase-wise content
const NEW_SOFT_SKILL_COURSES = [
  {
    id: "strategic-storytelling-for-executives",
    title: "Strategic Storytelling for Executives & Leaders",
    tagline: "Master narrative structure, data framing, and high-impact executive pitch craft",
    level: "Bloom",
    icon: "📢",
    hobby: "Executive Communication & Influence",
    moduleCount: 6,
    phases: [
      {
        title: "Phase 1: The Executive Narrative Arc & Strategic Framing",
        definition: "Structuring complex organizational strategies into compelling narrative arcs (Status Quo, Catalyst, Friction, Resolution) that capture board-level attention.",
        analogy: "An architect drafting a blueprint—guiding stakeholders through the front door directly to the master balcony view.",
        terms: ["Narrative Arc", "Pyramid Principle", "Hook-Line-Sinker", "Strategic Framing"],
        takeaway: "Lead with the transformation and bottom-line impact before detailing technical implementation mechanics."
      },
      {
        title: "Phase 2: Data Storytelling & Visual Metrics Framing",
        definition: "Translating raw spreadsheets and complex analytics into memorable visual narratives that compel decisive action.",
        analogy: "A weather satellite map replacing pages of atmospheric barometric readings with a clear storm path trajectory.",
        terms: ["Data Humanization", "Visual Contrast", "Signal-to-Noise Ratio", "Chart Saliency"],
        takeaway: "Highlight the single critical anomaly or growth opportunity in your chart; don't make executives hunt for insights."
      },
      {
        title: "Phase 3: Emotional Resonance & Ethos in Keynote Speeches",
        definition: "Harmonizing logical rigor (Logos) with emotional connection (Pathos) and personal credibility (Ethos) during town halls and investor calls.",
        analogy: "A master composer blending brass horns, string sections, and percussion to evoke unified movement.",
        terms: ["Rhetorical Triangle", "Ethos-Pathos-Logos", "Vocal Modality", "Authentic Vulnerability"],
        takeaway: "Share a brief, authentic story of a real customer or employee struggle to make abstract corporate goals felt."
      },
      {
        title: "Phase 4: Turning Complex Analytics into Actionable Stories",
        definition: "Distilling multi-variable financial models into clear three-option strategic choices with explicit trade-offs.",
        analogy: "A flight navigator presenting the pilot with three distinct flight paths around a storm front.",
        terms: ["Option Triangulation", "Trade-Off Matrix", "Executive Briefing", "Distillation Ratio"],
        takeaway: "Present options as 'Good, Better, Best' with transparent risk profiles rather than dumping raw data."
      },
      {
        title: "Phase 5: Pitching to Boards & High-Stakes Investors",
        definition: "Commanding boardrooms by anticipating tough questions, handling aggressive pushback, and steering Q&A sessions with poise.",
        analogy: "A seasoned grandmaster playing simultaneous chess games—anticipating moves three turns ahead.",
        terms: ["Board Alignment", "Q&A Navigation", "Pre-Mortem Framing", "Confidence Gravitas"],
        takeaway: "Answer direct board questions with 'Yes/No' first, followed immediately by 2 sentences of high-level context."
      },
      {
        title: "Phase 6: Crisis Narrative Control & Stakeholder Reassurance",
        definition: "Drafting transparent, calming crisis communications during outages, restructuring, or market disruptions to preserve organizational trust.",
        analogy: "A lighthouse keeper guiding ships through sudden gale-force fog with a steady, unyielding beam.",
        terms: ["Crisis Communications", "Trust Preservation", "Stakeholder Alignment", "Radical Transparency"],
        takeaway: "Acknowledge what is known, admit what is under investigation, and outline immediate concrete action steps."
      }
    ]
  },
  {
    id: "agile-collaboration-and-cross-functional-teamwork",
    title: "Agile Collaboration & Cross-Functional Teamwork",
    tagline: "Break down departmental silos, build psychological safety, and align remote & hybrid teams",
    level: "Sprout",
    icon: "🚀",
    hobby: "Workplace Execution & Productivity",
    moduleCount: 6,
    phases: [
      {
        title: "Phase 1: Breaking Departmental Silos & Alignment Architecture",
        definition: "Eliminating cross-functional friction between product, engineering, sales, and marketing through shared north-star metrics.",
        analogy: "Connecting isolated island communities with sturdy suspension bridges so trade flows freely.",
        terms: ["Cross-Functional Alignment", "North Star Metric", "Silo Elimination", "Interface Agreements"],
        takeaway: "Establish joint team incentives so sales and product teams win or lose on shared customer outcomes."
      },
      {
        title: "Phase 2: Building Psychological Safety in High-Velocity Squads",
        definition: "Cultivating an open team environment where squad members freely surface mistakes, ask questions, and propose bold ideas.",
        analogy: "A high-wire safety net below trapeze artists—knowing it's there encourages ambitious flips and turns.",
        terms: ["Psychological Safety", "Blameless Post-Mortem", "Vulnerability Loops", "Constructive Candor"],
        takeaway: "Conduct blameless post-mortems focused on system failures rather than blaming individual team members."
      },
      {
        title: "Phase 3: Asynchronous Workflow Hygiene & Documentation",
        definition: "Replacing unnecessary status meetings with structured async updates, central documentation, and transparent Kanban boards.",
        analogy: "A modern air traffic radar system where every flight path is logged and visible to all controllers simultaneously.",
        terms: ["Async-First Culture", "Single Source of Truth", "Documentation Hygiene", "Kanban Velocity"],
        takeaway: "If an update can be read in 2 minutes, write it in a central doc; save live meetings for debate and alignment."
      },
      {
        title: "Phase 4: Constructive Conflict & Friction De-escalation",
        definition: "Transforming interpersonal friction into productive cognitive debate using interest-based problem-solving techniques.",
        analogy: "A jeweler polishing rough stones against a revolving wheel—friction creates smooth, brilliant facets.",
        terms: ["Task Conflict vs Relationship Conflict", "De-escalation", "Interest-Based Negotiation", "Reframing"],
        takeaway: "Focus debate strictly on task methods and data (task conflict), fiercely insulating personal relationships."
      },
      {
        title: "Phase 5: Accountability Frameworks & Peer Commitments",
        definition: "Enforcing clear ownership matrices (RACI / DACI) to ensure every initiative has one clear owner and explicit deadlines.",
        analogy: "A relay race baton pass—both runners must acknowledge the handoff before the previous runner lets go.",
        terms: ["RACI Framework", "DACI Decision Model", "Peer Accountability", "Commitment Tracking"],
        takeaway: "Every action item must have exactly ONE named owner and an explicit calendar deadline."
      },
      {
        title: "Phase 6: Celebrating Win Loops & Sustaining Team Momentum",
        definition: "Instituting regular sprint retrospectives, peer recognition rituals, and continuous feedback loops to prevent burnout.",
        analogy: "A pit-stop crew servicing a endurance race car—refueling, changing tires, and celebrating lap records.",
        terms: ["Sprint Retrospective", "Peer Recognition", "Momentum Engineering", "Continuous Kaizen"],
        takeaway: "Celebrate small sprint milestones publicly to build psychological momentum and recharge team energy."
      }
    ]
  },
  {
    id: "smart-ai-leadership",
    title: "Smart AI Leadership & Prompt Mastery",
    tagline: "Drive high-output human-AI synergy, master executive prompt design, and direct AI workflows smartly",
    level: "Sprout",
    icon: "⚡",
    hobby: "Leadership & Communication",
    moduleCount: 6,
    phases: [
      {
        title: "Phase 1: Foundations of Smart AI Collaboration & Human Synergy",
        definition: "Combining human critical reasoning and emotional intelligence with generative AI speed to achieve exponential cognitive leverage.",
        analogy: "Like an electric-assist bicycle—the rider still steers and pedals, but climbs steep hills effortlessly at double speed.",
        terms: ["Human-in-the-Loop", "Cognitive Leverage", "Augmented Intelligence", "Synergy Quotient"],
        takeaway: "Position AI as an infinitely patient junior partner; your value comes from direction, judgment, and high-level evaluation."
      },
      {
        title: "Phase 2: Executive Prompt Engineering Frameworks (CLEAR & CRISP)",
        definition: "Structuring structured prompts using Context, Role, Explicit instructions, Examples, and Constraints for deterministic output.",
        analogy: "Writing a precise creative brief for a top agency team—the clearer the boundaries, the sharper the final campaign.",
        terms: ["CLEAR Framework", "Contextual Anchoring", "Few-Shot Prompting", "Output Constraints"],
        takeaway: "Specify persona, exact formatting requirements, and what NOT to do to eliminate fluff and hallucination."
      },
      {
        title: "Phase 3: AI-Assisted Decision Making & Data Interpretation",
        definition: "Leveraging language models to stress-test business strategies, simulate adversary arguments, and summarize complex reports.",
        analogy: "Holding a multi-perspective advisory panel with global experts in 30 seconds inside your private office.",
        terms: ["Adversarial Red-Teaming", "Scenario Synthesis", "Blindspot Identification", "Data Disaggregation"],
        takeaway: "Ask AI to generate 5 counter-arguments against your plan to uncover hidden strategic blindspots before execution."
      },
      {
        title: "Phase 4: Delegating Workflows to Autonomous AI Agents",
        definition: "Designing goal-oriented agent workflows that decompose complex tasks, execute multi-step research, and self-correct.",
        analogy: "Promoting an intern to a project manager who autonomously manages sub-contractors under your oversight.",
        terms: ["Autonomous Agents", "Task Decomposition", "Tool Invocation", "Self-Correction Loop"],
        takeaway: "Break complex workflows into sequential sub-tasks with clear acceptance criteria for each step."
      },
      {
        title: "Phase 5: Ethics, Quality Assurance & Hallucination Auditing",
        definition: "Establishing rigorous verification protocols, fact-checking mechanisms, and privacy guardrails for AI-generated outputs.",
        analogy: "Quality control inspection at a high-tech manufacturing plant before any product leaves the assembly floor.",
        terms: ["Hallucination Auditing", "Data Privacy Guardrails", "Verification Protocol", "Fact-Checking Triangulation"],
        takeaway: "Never publish unverified AI outputs; cross-reference key facts and numbers against primary source documentation."
      },
      {
        title: "Phase 6: Scaling Smart AI Literacy Across Enterprise Teams",
        definition: "Fostering an AI-first team culture through prompt template libraries, continuous upskilling, and workflow automation.",
        analogy: "Equipping a traditional factory floor with modern precision robotics and training every artisan to master the controls.",
        terms: ["AI Literacy Matrix", "Prompt Libraries", "Workflow Automation", "Cultural Adoption"],
        takeaway: "Build a shared organizational prompt repository so top-performing prompt patterns benefit every team member."
      }
    ]
  },
  {
    id: "building-self-confidence",
    title: "Building Self Confidence",
    tagline: "Overcome self-doubt and project authentic executive presence",
    level: "Sprout",
    icon: "🌟",
    hobby: "Personal Leadership & Confidence",
    moduleCount: 6,
    phases: [
      {
        title: "Phase 1: Understanding Confidence vs Self-Esteem",
        definition: "Differentiating situational competence from deep-seated self-worth and identifying root causes of imposter syndrome.",
        analogy: "Self-esteem is the solid foundation of a skyscraper, while confidence is the weather-resistant coat of paint on top.",
        terms: ["Imposter Syndrome", "Situational Confidence", "Self-Efficacy", "Cognitive Reframing"],
        takeaway: "Confidence grows from accumulated small wins; focus on consistent practice rather than perfection."
      },
      {
        title: "Phase 2: Body Language & Vocal Presence",
        definition: "Utilizing open posture, steady eye contact, and vocal resonance to project assurance before words are spoken.",
        analogy: "Like an orchestra conductor stepping onto the podium—upright posture commands immediate room attention.",
        terms: ["Power Posing", "Vocal Modality", "Micro-Expressions", "Proxemic Dominance"],
        takeaway: "Your body sends signals to your brain; adopting an open posture lowers cortisol and increases felt confidence."
      },
      {
        title: "Phase 3: Overcoming Social Evaluation Anxiety",
        definition: "Dismantling fear of judgment through cognitive behavioral techniques and spotlight effect awareness.",
        analogy: "Recognizing that people rarely scrutinize you as intently as you scrutinize yourself, like assuming a camera is zoomed in on you when it's taking a wide shot.",
        terms: ["Spotlight Effect", "Desensitization", "Cognitive Distortions", "Self-Compassion"],
        takeaway: "Shift focus outward onto serving the audience or team, neutralizing internal performance anxiety."
      },
      {
        title: "Phase 4: Assertiveness & Boundary Setting",
        definition: "Communicating needs and limits firmly and respectfully without passive avoidance or aggressive hostility.",
        analogy: "A clear border post with visible signs—welcoming guests while protecting sovereignty.",
        terms: ["Assertive Communication", "Broken Record Technique", "Boundary Enforcement", "Constructive Refusal"],
        takeaway: "Saying 'no' to low-priority requests protects your capacity to say 'yes' with excellence to key goals."
      },
      {
        title: "Phase 5: Resilience & Rebound Dynamics",
        definition: "Processing failure as objective data rather than a personal indictment, maintaining momentum through setbacks.",
        analogy: "A tennis ball bouncing back off concrete—the harder the impact, the higher the rebounding trajectory.",
        terms: ["Locus of Control", "Growth Mindset", "Post-Disruption Recovery", "Reframing Failure"],
        takeaway: "Document lessons learned after every setback to convert anxiety into structured experience."
      },
      {
        title: "Phase 6: Executive Presence & Public Speaking",
        definition: "Commanding senior stakeholder meetings with structured messaging, calm composure, and decisive authority.",
        analogy: "A captain standing calmly on the bridge during high seas, instilling quiet trust in the entire crew.",
        terms: ["Executive Presence", "Gravitas", "Structured Delivery", "Stump Speech"],
        takeaway: "State your core takeaway first; concise clarity signals deep domain competence."
      }
    ]
  },
  {
    id: "corporate-etiquette",
    title: "Corporate Etiquette & Workplace Decorum",
    tagline: "Navigate modern office dynamics, remote etiquette, and professional decorum",
    level: "Sprout",
    icon: "💼",
    hobby: "Professional Manners & Decorum",
    moduleCount: 6,
    phases: [
      {
        title: "Phase 1: First Impressions & Professional Image",
        definition: "Establishing instant credibility through attire, punctuality, greeting protocols, and professional warmth.",
        analogy: "The cover design of a bestseller—inviting, polished, and giving immediate confidence in the content inside.",
        terms: ["First-Impression Index", "Dress Code Decorum", "Handshake Protocol", "Professional Warmth"],
        takeaway: "Punctuality is non-verbal respect; arriving 3 minutes early demonstrates reliability before you speak."
      },
      {
        title: "Phase 2: Digital Communications & Email Mastery",
        definition: "Crafting respectful, concise emails, instant messages, and meeting invites that drive action without ambiguity.",
        analogy: "A well-paved expressway—clear signage, smooth exits, and zero traffic jams.",
        terms: ["Email Hierarchy", "BLUF (Bottom Line Up Front)", "CC/BCC Decorum", "Asynchronous Tone"],
        takeaway: "Place your core request in the first 2 sentences and use clear subject lines with actionable tags."
      },
      {
        title: "Phase 3: Meeting Etiquette in Hybrid Workplaces",
        definition: "Managing video camera protocols, active muting, agenda adherence, and inclusive meeting participation.",
        analogy: "A live broadcast news studio—every panelist respects airtime and stays muted when not on mic.",
        terms: ["Meeting Hygiene", "Virtual Eye Contact", "Airtime Equity", "Chat Channel Etiquette"],
        takeaway: "Keep your camera at eye level and mute immediately when not speaking to preserve group focus."
      },
      {
        title: "Phase 4: Cross-Generational & Cross-Cultural Decorum",
        definition: "Interacting respectfully across age groups, cultural backgrounds, and international communication norms.",
        analogy: "A multi-lingual diplomatic reception where adapting tone fosters instant trust across delegates.",
        terms: ["Cultural Agility", "High/Low Context Communication", "Generational Diversity", "Inclusive Language"],
        takeaway: "Adapt your communication frequency and style to match the receiver's cultural and generational expectations."
      },
      {
        title: "Phase 5: Office Politics & Conflict Diplomacy",
        definition: "Handling workplace friction, office gossip, and diplomatic alignment with tact and neutrality.",
        analogy: "A diplomat maintaining neutrality while forging coalition consensus in turbulent negotiations.",
        terms: ["Tactful Reframing", "Conflict Neutralization", "Office Diplomacy", "Constructive Venting"],
        takeaway: "Never engage in negative office gossip; maintain strict professional neutrality and focus on shared goals."
      },
      {
        title: "Phase 6: Professional Dining & Event Etiquette",
        definition: "Representing your organization at client dinners, networking galas, and corporate celebrations.",
        analogy: "A seasoned ambassador navigating formal banquets effortlessly while focusing on relationship building.",
        terms: ["Dining Protocol", "Host Responsibilities", "Networking Conversation Flow", "Elevator Pitch"],
        takeaway: "At corporate meals, the primary business is relationship building; keep food handling graceful and discreet."
      }
    ]
  },
  {
    id: "situational-leadership",
    title: "Situational Leadership",
    tagline: "Adapt your management style to follower readiness and task maturity",
    level: "Bloom",
    icon: "🧭",
    hobby: "Leadership & Communication",
    moduleCount: 6,
    phases: [
      {
        title: "Phase 1: The Hersey-Blanchard Framework",
        definition: "Diagnosing follower readiness across competence and commitment dimensions to select the optimal leadership quadrant.",
        analogy: "A doctor prescribing treatment based on precise diagnostic scans rather than applying the same bandage to every patient.",
        terms: ["Task Maturity", "Competence", "Commitment", "Leadership Quadrants"],
        takeaway: "Match your leadership behavior (Directing, Coaching, Supporting, Delegating) to the team member's task readiness."
      },
      {
        title: "Phase 2: Directing Style (S1) for Enthusiastic Beginners",
        definition: "Providing high task direction and low relationship support when team members lack experience but have high motivation.",
        analogy: "A flight instructor walking a student pilot through the step-by-step pre-flight checklist.",
        terms: ["Directive Control", "Standard Operating Procedures", "Frequent Check-Ins", "Micro-Goal Setting"],
        takeaway: "New hires need clear step-by-step expectations, not vague empowerment; provide precise instruction initially."
      },
      {
        title: "Phase 3: Coaching Style (S2) for Disillusioned Learners",
        definition: "Delivering both high direction and high support as confidence drops during initial learning curves.",
        analogy: "A sports coach reviewing game film with a rookie after their first tough loss, explaining strategy while boosting morale.",
        terms: ["S2 Coaching Loop", "Feedback Sandwich", "Psychological Safety", "Skill Re-Anchoring"],
        takeaway: "When a performer encounters obstacles and loses confidence, step in with encouragement while refining mechanics."
      },
      {
        title: "Phase 4: Supporting Style (S3) for Reluctant Performers",
        definition: "Shifting to low direction and high supportive behavior for skilled individuals who lack confidence or buy-in.",
        analogy: "A sounding-board mentor letting an experienced architect present their own blueprint while offering encouraging nods.",
        terms: ["Participative Leadership", "Active Facilitation", "Confidence Rebuilding", "Shared Decision-Making"],
        takeaway: "When competence is high but motivation is shaky, listen more than you tell; let them own the solution."
      },
      {
        title: "Phase 5: Delegating Style (S4) for High Performers",
        definition: "Granting full autonomy with low task direction and low relationship control for expert, highly committed leaders.",
        analogy: "Handing the keys of an autonomous vehicle to a seasoned driver and letting them choose the route.",
        terms: ["Full Autonomy", "Outcome-Based Tracking", "Management by Exception", "Empowered Execution"],
        takeaway: "Do not micromanage S4 stars; define desired business outcomes and step out of their way."
      },
      {
        title: "Phase 6: Style Drift & Continuous Diagnostic Calibration",
        definition: "Avoiding the trap of over-leading or under-leading by dynamically shifting styles as team members take on new tasks.",
        analogy: "An adaptive cruise control system adjusting distance and speed instantly as road conditions change.",
        terms: ["Style Drift", "Over-Direction Penalty", "Under-Direction Pitfall", "Readiness Re-Evaluation"],
        takeaway: "Readiness is task-specific; a senior software architect might be S4 in coding but S1 in client sales."
      }
    ]
  },
  {
    id: "neuroscience-for-leaders",
    title: "Neuroscience for Leaders & Managers",
    tagline: "Leverage brain chemistry, neuroplasticity, and threat responses to maximize team performance",
    level: "Oak",
    icon: "🧠",
    hobby: "Leadership & Communication",
    moduleCount: 6,
    phases: [
      {
        title: "Phase 1: The Brain's Primary Directive (SCARF Model)",
        definition: "Understanding how the brain categorizes workplace interactions into social threat or reward triggers.",
        analogy: "A high-precision motion detector that sounds an alarm at the slightest threat of social rejection.",
        terms: ["SCARF Model", "Amagdala Hijack", "Social Threat Response", "Reward System"],
        takeaway: "Status, Certainty, Autonomy, Relatedness, and Fairness drive human engagement; minimizing threat unlocks innovation."
      },
      {
        title: "Phase 2: Mitigating Amygdala Hijacks in Conflict",
        definition: "Recognizing fight-or-flight triggers in team meetings and deploying de-escalation protocols to restore prefrontal cortex functioning.",
        analogy: "Resetting a circuit breaker when power surges threaten delicate electronic equipment.",
        terms: ["Prefrontal Cortex", "Cortisol Spike", "Cognitive Re-Appraisal", "Emotional Regulation"],
        takeaway: "When emotions flare, pause for 6 seconds; this allows the prefrontal cortex to regain control over the amygdala."
      },
      {
        title: "Phase 3: Neuroplasticity & Habit Transformation",
        definition: "Harnessing the brain's ability to rewire synaptic pathways to embed new organizational behaviors and cultures.",
        analogy: "Carving a new hiking trail through dense woods—frequent walking widens the path until it becomes second nature.",
        terms: ["Neuroplasticity", "Synaptic Pruning", "Habit Loops", "Myelination"],
        takeaway: "Habit changes require deliberate repetition over 60+ days; focus on small daily micro-actions."
      },
      {
        title: "Phase 4: Dopamine Dynamics for Goal Achievement",
        definition: "Designing goal-tracking systems that release dopamine micro-bursts to sustain team energy and focus.",
        analogy: "A video game level progression system rewarding players with instant feedback at each milestone.",
        terms: ["Dopamine Reward Loop", "Milestone Gamification", "Intrinsic Motivation", "Focus Cycles"],
        takeaway: "Break long-term projects into visible micro-milestones so teams get frequent dopamine hits of completion."
      },
      {
        title: "Phase 5: Psychological Safety & Oxytocin Bonding",
        definition: "Fostering trust and collaboration by stimulating oxytocin release through empathetic leadership and active vulnerability.",
        analogy: "Creating a greenhouse environment where delicate seeds can grow without fear of frost.",
        terms: ["Psychological Safety", "Oxytocin Release", "Vulnerability Loops", "Trust Biomarkers"],
        takeaway: "Admitting a mistake as a leader signals psychological safety, encouraging team members to surface risks early."
      },
      {
        title: "Phase 6: Cognitive Load Optimization & Brain Energy Management",
        definition: "Structuring workdays to prevent decision fatigue and optimize peak mental focus.",
        analogy: "Managing a high-performance battery—charging during deep focus blocks and avoiding constant drain from background apps.",
        terms: ["Decision Fatigue", "Ultradian Rhythms", "Cognitive Load", "Focus Recovery"],
        takeaway: "Schedule high-stakes creative and analytical decisions during morning peak cognitive hours."
      }
    ]
  },
  {
    id: "negotiation-skills",
    title: "Negotiation Skills & Tactical Bargaining",
    tagline: "Master BATNA, ZOPA, tactical empathy, and value creation in complex deals",
    level: "Bloom",
    icon: "🤝",
    hobby: "Leadership & Communication",
    moduleCount: 6,
    phases: [
      {
        title: "Phase 1: Negotiation Anchors (BATNA, WATNA & ZOPA)",
        definition: "Establishing your Best Alternative To a Negotiated Agreement before stepping into any room.",
        analogy: "A safety harness anchored firmly to a mountain wall—knowing you won't fall allows you to climb boldly.",
        terms: ["BATNA", "ZOPA (Zone of Possible Agreement)", "Reservation Price", "Anchor Bias"],
        takeaway: "Never negotiate without a clear, calculated BATNA; your power comes from your willingness to walk away."
      },
      {
        title: "Phase 2: Tactical Empathy & Active Labeling",
        definition: "Using calibrated questions, mirroring, and emotion labeling to uncover hidden motivations and build trust.",
        analogy: "A sonar ping mapping underwater terrain without disturbing the marine environment.",
        terms: ["Tactical Empathy", "Labeling Emotions", "Mirroring", "Calibrated Questions"],
        takeaway: "Label negative emotions ('It seems like you feel underappreciated') to diffuse tension and unlock insights."
      },
      {
        title: "Phase 3: Value Creation vs Value Claiming (Integrative Bargaining)",
        definition: "Expanding the pie by trading non-equivalent priorities before dividing final concessions.",
        analogy: "Baking a larger cake together so both parties get bigger slices than originally existed.",
        terms: ["Integrative Bargaining", "Distributive Negotiation", "Logrolling", "Trade-off Matrix"],
        takeaway: "Identify variables that are low-cost to you but high-value to the other party (e.g., payment terms, launch timing)."
      },
      {
        title: "Phase 4: Managing Aggressive Anchors & Deadlocks",
        definition: "Countering low-ball offers, hardball tactics, and ultimatum threats with poise and strategic reframing.",
        analogy: "An expert martial artist using an opponent's momentum to redirect their attack harmlessly.",
        terms: ["Extreme Anchoring", "Reframing", "Deadlock Resolution", "Calibrated No"],
        takeaway: "Never accept an initial anchor; respond with a calibrated question like 'How am I supposed to do that?'"
      },
      {
        title: "Phase 5: The Ackerman Bargaining Model",
        definition: "Executing systematic counter-offer percentages (65%, 85%, 95%, 100%) with precise non-round numbers.",
        analogy: "A sniper calibrating scope windage and elevation with exacting decimal precision.",
        terms: ["Ackerman Model", "Non-Round Numbers", "Concession Fatigue", "Final Offer Pivot"],
        takeaway: "Ending with a precise non-round number ($37,450 vs $37,000) signals meticulous calculation, making it harder to push back."
      },
      {
        title: "Phase 6: Closing & Contract Implementation",
        definition: "Securing binding commitments, establishing contingency clauses, and safeguarding long-term relationship value.",
        analogy: "Sealing a waterproof vault door—ensuring no leaks remain after the initial agreement is signed.",
        terms: ["Implementation Agreement", "Contingency Clause", "Post-Settlement Settlement", "Contract Audit"],
        takeaway: "A deal is only as good as its execution; include clear milestone reviews and dispute mechanisms in the final contract."
      }
    ]
  },
  {
    id: "sales-skills-and-techniques",
    title: "Sales Skills and Techniques",
    tagline: "Master consultative selling, objection handling, and predictable deal closing",
    level: "Sprout",
    icon: "📈",
    hobby: "Leadership & Communication",
    moduleCount: 6,
    phases: [
      {
        title: "Phase 1: Consultative Discovery & SPIN Selling",
        definition: "Uncovering prospect pain points through Situation, Problem, Implication, and Need-Payoff questioning frameworks.",
        analogy: "A skilled physician asking diagnostic questions to pinpoint the exact ailment before writing a prescription.",
        terms: ["SPIN Framework", "Pain Qualification", "Consultative Selling", "Discovery Call"],
        takeaway: "Prospects buy when they feel understood, not when they are over-pitched; spend 70% of discovery listening."
      },
      {
        title: "Phase 2: Value Proposition & ROI Framing",
        definition: "Translating technical product features into compelling financial and operational business outcomes.",
        analogy: "A bridge builder showing commuters how much time and fuel they save every day, not just detailing the steel tonnage.",
        terms: ["Value Proposition", "ROI Calculator", "Cost of Inaction (COI)", "Feature-Benefit Bridge"],
        takeaway: "Frame cost against the 'Cost of Inaction'—showing what they lose every month by keeping the status quo."
      },
      {
        title: "Phase 3: Tactical Objection Handling (LAER Model)",
        definition: "Listening, Acknowledging, Exploring, and Responding to price, timing, and competitor objections calmly.",
        analogy: "A shock absorber smoothing out bumpy terrain so the journey continues uninterrupted.",
        terms: ["LAER Model", "Price Objection Reframing", "Risk Reversal", "Competitive Differentiation"],
        takeaway: "Never argue with an objection; explore it further by asking 'What specifically gives you concern about that timeline?'"
      },
      {
        title: "Phase 4: Buying Committee Alignment & MEDDPICC",
        definition: "Navigating multi-stakeholder corporate sales using Metrics, Economic Buyer, Decision Criteria, and Competition analysis.",
        analogy: "Navigating a multi-lock security vault where every keyholder must turn their key simultaneously.",
        terms: ["MEDDPICC Framework", "Economic Buyer", "Champion Building", "Decision Process"],
        takeaway: "Find and cultivate an internal Champion who will advocate for your solution when you aren't in the room."
      },
      {
        title: "Phase 5: Closing Strategies & Trial Closes",
        definition: "Using soft trial closes, summary closes, and urgent closing techniques without high-pressure manipulation.",
        analogy: "Gently easing a ship into the harbor dock after a well-charted voyage.",
        terms: ["Trial Close", "Assumptive Close", "Summary Close", "Mutual Action Plan"],
        takeaway: "Build a Mutual Action Plan (MAP) backward from their desired launch date so closing feels like project management."
      },
      {
        title: "Phase 6: Pipeline Management & Account Retention",
        definition: "Maintaining accurate pipeline stage hygiene, forecasting revenue, and driving post-sale customer expansion.",
        analogy: "A farmer tending crops—regular watering and weeding ensures steady, predictable harvests season after season.",
        terms: ["Pipeline Velocity", "Sales Forecasting", "Net Revenue Retention (NRR)", "Upsell Sequence"],
        takeaway: "Keep pipeline stages honest; qualify out bad leads early so you invest maximum energy in high-probability accounts."
      }
    ]
  },
  {
    id: "telesales-skills",
    title: "Telesales Skills & Phone Mastery",
    tagline: "Build instant vocal rapport, overcome gatekeepers, and convert cold calls into booked meetings",
    level: "Sprout",
    icon: "📞",
    hobby: "Leadership & Communication",
    moduleCount: 6,
    phases: [
      {
        title: "Phase 1: Cold Call Pattern Interrupts & First 10 Seconds",
        definition: "Breaking prospect defense mechanisms within seconds using confident vocal cadence and permission-based openers.",
        analogy: "A green light at a busy intersection—inviting the driver smoothly into the lane without causing a brake-slam.",
        terms: ["Pattern Interrupt", "Permission-Based Opener", "Vocal Cadence", "First-10-Seconds Rule"],
        takeaway: "Use a permission-based opener ('I know I caught you out of the blue, mind if I take 20 seconds to explain why I called?') to lower defenses."
      },
      {
        title: "Phase 2: Gatekeeper Navigation & Respect Diplomacy",
        definition: "Treating executive assistants and gatekeepers as valuable allies rather than obstacles to bypass.",
        analogy: "Befriending the concierge at a luxury hotel to get the best suite recommendation.",
        terms: ["Gatekeeper Diplomacy", "Executive Assistant Alignment", "Peer-Level Tone", "Respectful Persistence"],
        takeaway: "Ask gatekeepers for advice ('I need a bit of help reaching the right person for IT strategy') to enroll them as guides."
      },
      {
        title: "Phase 3: Active Vocal Modulation & Tonality",
        definition: "Using pitch, rate, pause, and warmth to project authority and empathy without visual aids.",
        analogy: "A late-night radio DJ whose calm, resonant voice creates an intimate sense of trust across the airwaves.",
        terms: ["Tonality", "Vocal Pacing", "Inflection", "Micro-Pauses"],
        takeaway: "Smile while speaking into the phone; facial muscles physically alter your vocal tone to sound warmer."
      },
      {
        title: "Phase 4: Handling Phone-Specific Objections",
        definition: "Overcoming 'Send me an email', 'Busy right now', and 'Not interested' in under 15 seconds.",
        analogy: "A quick side-step in fencing that turns a direct thrust into a fluid counter-move.",
        terms: ["Email Pivot", "Timing Deflection", "Micro-Commitment", "Value Hook"],
        takeaway: "When told 'Send an email', respond: 'Happy to! So I don't send clutter, what's your top operational priority right now?'"
      },
      {
        title: "Phase 5: Live Call Structuring & Call Scripts",
        definition: "Executing structured call scripts naturally without sounding robotic or rehearsed.",
        analogy: "An actor executing a script so naturally that the audience believes every line is being improvised on the spot.",
        terms: ["Call Flow Architecture", "Script Naturalization", "Branching Triggers", "Qualifying Criteria"],
        takeaway: "Internalize the core bullet points rather than reading word-for-word so your conversation remains dynamic."
      },
      {
        title: "Phase 6: High-Volume Analytics & Follow-Up Cadences",
        definition: "Building multi-touch outreach cadences combining phone, voicemail, email, and social touchpoints.",
        analogy: "A rhythm section in a band keeping steady, structured beats that drive the song forward.",
        terms: ["Outreach Cadence", "Voicemail Dropping", "Connect Rate", "Multi-Touch Sequence"],
        takeaway: "Leave short 18-second voicemails referencing a specific pain point and following up with a quick email immediately."
      }
    ]
  },
  {
    id: "ethical-leadership",
    title: "Ethical Leadership",
    tagline: "Build high-integrity cultures, navigate moral dilemmas, and lead with accountability",
    level: "Oak",
    icon: "⚖️",
    hobby: "Leadership & Communication",
    moduleCount: 6,
    phases: [
      {
        title: "Phase 1: Moral Courage & Values Alignment",
        definition: "Defining organizational values and demonstrating the courage to uphold them under intense financial pressure.",
        analogy: "The compass header of a vessel—remaining true to magnetic north even when fog obscures the shoreline.",
        terms: ["Moral Courage", "Core Values", "Ethical Compass", "Integrity Gap"],
        takeaway: "Ethical leadership is tested when doing the right thing costs money or short-term metrics."
      },
      {
        title: "Phase 2: Navigating Corporate Ethical Dilemmas",
        definition: "Applying structured ethical frameworks (Utilitarian, Rights, Fairness, Common Good) to resolve gray-area decisions.",
        analogy: "A multi-lens telescope viewing a distant star system from four distinct spectrums.",
        terms: ["Ethical Frameworks", "Right-vs-Right Dilemmas", "Stakeholder Ethics", "Front-Page Test"],
        takeaway: "Ask the 'Front-Page Test': Would you be proud if your decision and reason were published on tomorrow's news headline?"
      },
      {
        title: "Phase 3: Building Speak-Up Cultures & Whistleblower Protection",
        definition: "Creating safe channels for employees to voice concerns, report misconduct, and surface bad news without fear of reprisal.",
        analogy: "A pressure-release valve on a steam boiler that safely prevents catastrophic systemic explosion.",
        terms: ["Speak-Up Culture", "Psychological Safety", "Whistleblower Channels", "Zero Retaliation Policy"],
        takeaway: "Reward employees who surface ethical risks early; early bad news is cheap news, while covered-up news is fatal."
      },
      {
        title: "Phase 4: Transparency & Accountability Systems",
        definition: "Establishing transparent decision-making logs, audit trails, and fair executive accountability.",
        analogy: "Glass-walled cleanrooms in precision manufacturing where every step is visible and subject to inspection.",
        terms: ["Radical Transparency", "Accountability Audits", "Governance Protocols", "Conflict of Interest Disclosures"],
        takeaway: "Document the rationale behind tough decisions transparently; openness breeds stakeholder trust."
      },
      {
        title: "Phase 5: ESG & Sustainable Stakeholder Value",
        definition: "Balancing short-term shareholder profits with long-term environmental, social, and governance stewardship.",
        analogy: "A sustainable forestry manager who plants three saplings for every tree harvested.",
        terms: ["ESG Principles", "Triple Bottom Line", "Sustainable Governance", "Corporate Citizenship"],
        takeaway: "Measure corporate success across the Triple Bottom Line: People, Planet, and Profit."
      },
      {
        title: "Phase 6: Restoring Ethical Trust Post-Crisis",
        definition: "Leading organizational recovery after ethics breaches through genuine accountability, restitution, and systemic reform.",
        analogy: "Rebuilding a bridge foundation with reinforced concrete after structural flaws were identified.",
        terms: ["Crisis Recovery", "Ethical Restitution", "Culture Remediation", "Rebuilding Trust"],
        takeaway: "Acknowledge missteps immediately, make restitution, and change the systemic incentives that led to the breach."
      }
    ]
  }
];

// Combine existing softSkillsData with new enriched courses
const existingMap = new Map();
softSkillsData.forEach(c => existingMap.set(c.id, c));

NEW_SOFT_SKILL_COURSES.forEach(c => {
  const notes = c.phases.map((p, idx) => ({
    title: p.title,
    definition: p.definition,
    analogy: p.analogy,
    terms: p.terms,
    takeaway: p.takeaway
  }));

  const quiz = c.phases.flatMap((p, idx) => [
    {
      id: idx * 2 + 1,
      lessonId: idx + 1,
      question: `In ${p.title}, what is the core operational principle?`,
      options: [p.definition, "Ignore stakeholder feedback and proceed", "Delay execution until external crises pass", "Eliminate all documentation protocols"],
      correctAnswer: 0,
      explanation: p.definition
    },
    {
      id: idx * 2 + 2,
      lessonId: idx + 1,
      question: `How is the key takeaway for ${p.title} best applied in practice?`,
      options: [p.takeaway, "Bypass standard protocols completely", "Discontinue performance tracking", "Rely on unvetted assumptions"],
      correctAnswer: 0,
      explanation: p.takeaway
    }
  ]);

  const flashcards = c.phases.map((p, idx) => ({
    term: p.terms[0] || p.title,
    definition: p.definition,
    analogy: p.analogy
  }));

  const slides = [
    { type: "title", title: c.title, content: [c.tagline] },
    ...c.phases.map(p => ({
      type: "section",
      title: p.title,
      content: [p.definition, `Analogy: ${p.analogy}`, `Key Takeaway: ${p.takeaway}`]
    }))
  ];

  const mindMap = {
    title: c.title,
    branches: c.phases.slice(0, 4).map(p => ({
      name: p.title.split(':')[1]?.trim() || p.title,
      leaves: p.terms
    }))
  };

  const courseObj = {
    id: c.id,
    title: c.title,
    tagline: c.tagline,
    level: c.level,
    icon: c.icon,
    hobby: c.hobby,
    moduleCount: c.moduleCount,
    materials: {
      notes,
      quiz,
      flashcards,
      slides,
      mindMap
    }
  };

  existingMap.set(c.id, courseObj);
});

const mergedSoftSkills = Array.from(existingMap.values());

const fileContent = `export const softSkillsData = ${JSON.stringify(mergedSoftSkills, null, 2)};\n`;
fs.writeFileSync(path.join(process.cwd(), 'src/data/softSkills.ts'), fileContent, 'utf-8');
console.log('Successfully written enriched softSkills.ts! Total courses:', mergedSoftSkills.length);
