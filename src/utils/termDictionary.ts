export interface KeyTermDetail {
  term: string;
  courseTopic: string;
  moduleTitle: string;
  level: string;
  hobby: string;
  shortDefinition: string;
  realWorldExample: string;
  relatedAnalogy: string;
  practicalTakeaway: string;
  categoryTag?: string;
}

// Curated lookup database for core soft skills terms across all 12 domains
const CURATED_TERMS: Record<string, Partial<KeyTermDetail>> = {
  // --- LEADERSHIP & INFLUENCE ---
  "Vision": {
    shortDefinition: "A vivid, inspiring picture of the future that pulls people forward beyond day-to-day tasks toward a meaningful destination.",
    realWorldExample: "A project leader tells their engineering team: 'We are not just fixing code bugs; we are creating a seamless experience so doctors can diagnose patients 5 minutes faster.'",
    relatedAnalogy: "Like a lighthouse on a stormy coast — it doesn't push the ship, but gives the captain a clear, unshakeable point to steer toward.",
    practicalTakeaway: "Always frame new initiatives by starting with the 'Why' and the future state before assigning 'What' tasks."
  },
  "Influence": {
    shortDefinition: "The ability to affect the behaviors, mindsets, or opinions of others through trust and persuasion rather than positional authority.",
    realWorldExample: "An individual contributor influences a cross-functional marketing team to adopt an agile workflow by demonstrating a successful prototype.",
    relatedAnalogy: "Like a gentle current guiding a sailboat — it doesn't force the boat violently, but smoothly carries it in the right direction.",
    practicalTakeaway: "Build influence early by listening to people's priorities and demonstrating quick wins before asking for big commitments."
  },
  "Accountability": {
    shortDefinition: "Taking full personal ownership of outcomes, admitting missteps, and delivering on promises without assigning blame.",
    realWorldExample: "When a launch deadline is missed, the manager states: 'I didn't clarify the dependencies early enough. Here is how I will fix it,' rather than blaming junior staff.",
    relatedAnalogy: "Like a captain staying at the wheel during rough seas — you accept responsibility for keeping the vessel on course regardless of weather.",
    practicalTakeaway: "Own mistakes immediately with a solution proposal. Transparency builds 10x more trust than excuses."
  },
  "Empathy": {
    shortDefinition: "The capacity to step into another person's shoes, understand their emotions and perspective, and validate their experience.",
    realWorldExample: "A manager notices a top performer slowing down and asks, 'I noticed you seem burnt out lately — how can I support you?' instead of issuing a reprimand.",
    relatedAnalogy: "Like reading the wind and water temperature before setting sail — understanding conditions helps you navigate effectively.",
    practicalTakeaway: "Practice active listening: repeat back what you heard and validate feelings before offering advice."
  },
  "Self-Awareness": {
    shortDefinition: "Recognizing your own emotional triggers, behavioral patterns, strengths, and limits in real-time.",
    realWorldExample: "A manager knows they get defensive during critical performance reviews, so they pause for 3 seconds before responding to tough questions.",
    relatedAnalogy: "Like checking your boat's instrument cluster and compass regularly so you notice drift before getting lost.",
    practicalTakeaway: "Keep a daily 2-minute journal recording moments you felt triggered and how you reacted."
  },
  "Self-Regulation": {
    shortDefinition: "The ability to pause, manage impulsive emotional reactions, and choose a constructive, deliberate response under pressure.",
    realWorldExample: "Receiving an aggressive client email, a executive drafts a response, waits 30 minutes to cool off, and removes defensive language before sending.",
    relatedAnalogy: "Like adjusting the sails during a sudden gust of wind instead of letting the boat capsize in panic.",
    practicalTakeaway: "Use the 5-second breath rule: when triggered, inhale deeply for 5 seconds before speaking or typing."
  },

  // --- COMMUNICATION MASTERY ---
  "Encoding": {
    shortDefinition: "Translating internal thoughts, data, or emotions into clear verbal, written, or visual messages that others can digest.",
    realWorldExample: "A technical architect simplifies a complex database schema into a 3-box visual diagram for C-suite stakeholders.",
    relatedAnalogy: "Like choosing the right key signature and tempo in music so the audience feels the emotion of the melody.",
    practicalTakeaway: "Tailor your vocabulary to your audience's technical background — avoid jargon when speaking with cross-functional teams."
  },
  "Decoding": {
    shortDefinition: "The process where the listener or reader interprets and assigns meaning to a received message through their own lens.",
    realWorldExample: "A team member interprets 'Let's review this tomorrow' as a helpful check-in rather than micro-management.",
    relatedAnalogy: "Like a musician interpreting sheet music — the written notes are translated into expressive acoustic sound.",
    practicalTakeaway: "Check for understanding by asking: 'To make sure I was clear, how does this fit into your schedule?'"
  },
  "Feedback Loop": {
    shortDefinition: "The bidirectional flow of response from receiver back to sender, confirming whether the message was accurately received.",
    realWorldExample: "After giving project instructions, a team lead asks the developer to summarize the next steps in their own words.",
    relatedAnalogy: "Like a musician listening to the acoustics of the concert hall during a soundcheck to adjust volume.",
    practicalTakeaway: "Never assume a message was received — close the loop with explicit confirmation questions."
  },
  "Noise": {
    shortDefinition: "Any physical, emotional, semantic, or environmental barrier that distorts or interferes with message transmission.",
    realWorldExample: "An employee's anxiety about impending company layoffs prevents them from absorbing new software training.",
    relatedAnalogy: "Like static or electrical hum in an audio amplifier that drowns out the subtle notes of a violin solo.",
    practicalTakeaway: "Identify and eliminate noise (e.g., quiet room, clear agenda, calm mood) before starting high-stakes conversations."
  },
  "Kinesics": {
    shortDefinition: "The study of non-verbal communication through body posture, facial expressions, gestures, and eye contact.",
    realWorldExample: "Leaning forward with open hands during a negotiation signals sincerity and willingness to collaborate.",
    relatedAnalogy: "Like a musician's expressive body movement on stage that conveys feeling beyond the actual musical notes.",
    practicalTakeaway: "Maintain uncrossed arms and 60-70% steady eye contact to project warmth and open confidence."
  },
  "Proxemics": {
    shortDefinition: "How people use physical space and distance in interpersonal communication to signal trust, authority, or intimacy.",
    realWorldExample: "Sitting next to a colleague at a round table rather than standing over their desk creates a collaborative atmosphere.",
    relatedAnalogy: "Like stage positioning in an orchestra — section placement determines harmony and acoustic balance.",
    practicalTakeaway: "Match the physical distance to the relationship context — respect personal space while avoiding distant detachment."
  },
  "Paralanguage": {
    shortDefinition: "Vocal signals accompanying spoken words, including pitch, tone, cadence, volume, and strategic pauses.",
    realWorldExample: "Saying 'That's a great idea' with enthusiastic pitch implies genuine support, whereas a monotone pitch implies sarcasm.",
    relatedAnalogy: "Like dynamics (crescendo and diminuendo) in music that transform plain notes into a moving performance.",
    practicalTakeaway: "Lower your pitch slightly and slow your cadence at the end of key points to project calm authority."
  },

  // --- TIME MASTERY & PRODUCTIVITY ---
  "Time audit": {
    shortDefinition: "Meticulously tracking every 15-30 minute block of your day for 1 week to uncover hidden time sinks and energy drains.",
    realWorldExample: "A software engineer discovers they lose 2.5 hours daily to context-switching between Slack and unscheduled micro-calls.",
    relatedAnalogy: "Like recording a practice session on video to pinpoint precise timing errors and awkward rhythm gaps.",
    practicalTakeaway: "Audit your time once every quarter to realign your daily calendar with high-value core priorities."
  },
  "Parkinson's Law": {
    shortDefinition: "The principle that work expands to fill the time allotted for its completion.",
    realWorldExample: "Given 2 weeks to write a 3-page report, you take 14 days; given 2 days, you finish a focused draft in 48 hours.",
    relatedAnalogy: "Like filling a musical bar — if given 4 slow beats, notes stretch out; if given a fast tempo, execution sharpens.",
    practicalTakeaway: "Set aggressive artificial micro-deadlines (e.g., 'Finish draft by 11:30 AM today') to trigger focus."
  },
  "Eisenhower matrix": {
    shortDefinition: "A 4-quadrant framework categorizing tasks by Urgency and Importance to decide whether to Do, Schedule, Delegate, or Eliminate.",
    realWorldExample: "Categorizing strategic planning as 'Important & Not Urgent' (Quadrant 2) and scheduling dedicated calendar blocks for it.",
    relatedAnalogy: "Like prioritizing master arrangement work over tuning pegs when orchestrating a complex symphony.",
    practicalTakeaway: "Protect Quadrant 2 (Important, Not Urgent) tasks before your day gets hijacked by urgent fires."
  },
  "Pomodoro": {
    shortDefinition: "A time management method using 25-minute sprints of hyper-focused work followed by 5-minute restorative breaks.",
    realWorldExample: "Writing code for 25 minutes with all notifications turned off, then taking a 5-minute physical stretch.",
    relatedAnalogy: "Like playing intense 25-minute musical practice sets with rest intervals to prevent finger muscle fatigue.",
    practicalTakeaway: "Complete 4 Pomodoro cycles before checking email in the morning to guarantee deep work output."
  },
  "RACI matrix": {
    shortDefinition: "A responsibility assignment chart mapping roles to Responsible, Accountable, Consulted, and Informed for every task.",
    realWorldExample: "Clarifying that the Senior Designer is 'Responsible' (does the work) while the Product Manager is 'Accountable' (owns final sign-off).",
    relatedAnalogy: "Like designating the Lead Violinist (Responsible) and the Conductor (Accountable) in a symphony.",
    practicalTakeaway: "Ensure every project task has exactly ONE Accountable person to eliminate confusion."
  },

  // --- PEOPLE SKILLS & NEGOTIATION ---
  "BATNA": {
    shortDefinition: "Best Alternative To a Negotiated Agreement — your strongest walk-away option if negotiation fails.",
    realWorldExample: "Having a rival job offer of $110k gives you the confidence to negotiate for $120k at your target company.",
    relatedAnalogy: "Like having a backup travel itinerary ready if your primary flight gets canceled — you stay relaxed.",
    practicalTakeaway: "Never enter a negotiation without calculating and strengthening your BATNA first."
  },
  "ZOPA": {
    shortDefinition: "Zone Of Possible Agreement — the overlapping price or conditions range where both parties can reach a deal.",
    realWorldExample: "Buyer willing to pay up to $5,000; Seller willing to accept down to $4,200. The ZOPA is between $4,200 and $5,000.",
    relatedAnalogy: "Like the shared overlap on a Venn diagram where two travelers find a destination both want to visit.",
    practicalTakeaway: "Ask probing open-ended questions early to map out the other party's bottom line and discover the ZOPA."
  },
  "Johari window": {
    shortDefinition: "A 4-quadrant model of self-awareness mapping information known/unknown to self and known/unknown to others.",
    realWorldExample: "Asking team members for 360-degree feedback to uncover blind spots (things others see but you don't).",
    relatedAnalogy: "Like viewing an artist canvas from across the gallery — others spot perspective errors you missed up close.",
    practicalTakeaway: "Actively solicit constructive feedback to shrink your 'Blind Spot' quadrant and grow your 'Open' area."
  },
  "Amygdala hijack": {
    shortDefinition: "An immediate, overwhelming emotional reaction triggered by perceive threat before the rational prefrontal cortex can process.",
    realWorldExample: "Snapping furiously at a coworker during a heated meeting when receiving unexpected criticism.",
    relatedAnalogy: "Like an emergency alarm sounding in a quiet museum, drowning out all calm contemplation.",
    practicalTakeaway: "When you feel your pulse spike, use the STOP technique (Stop, Take a breath, Observe, Proceed calmly)."
  },
  "MECE": {
    shortDefinition: "Mutually Exclusive, Completely Exhaustive — a structuring principle ensuring groups don't overlap and leave no gaps.",
    realWorldExample: "Dividing customer feedback into 3 non-overlapping categories: Product Features, Customer Service, and Pricing.",
    relatedAnalogy: "Like splitting a canvas into non-overlapping color segments that together cover 100% of the surface.",
    practicalTakeaway: "When solving problems, test your list: Are any items overlapping? Did we miss any possibility?"
  },
  "SCAMPER": {
    shortDefinition: "A creative thinking technique: Substitute, Combine, Adapt, Modify, Put to another use, Eliminate, Reverse.",
    realWorldExample: "Combining a taxi booking service with GPS location mapping to invent modern ride-sharing apps.",
    relatedAnalogy: "Like taking elements of classical painting and modern digital art to create a striking hybrid visual style.",
    practicalTakeaway: "When stuck on an idea, pick one letter from SCAMPER (e.g., 'Eliminate') and force 3 radical ideas."
  },
  "OODA loop": {
    shortDefinition: "Observe, Orient, Decide, Act — a rapid decision cycle designed to adapt quickly in dynamic environments.",
    realWorldExample: "A startup founder observes shift in market trends, re-orients strategy, decides on a pivot, and launches in 7 days.",
    relatedAnalogy: "Like a sailboat skipper constantly observing wind shifts, orienting sails, deciding course adjustments, and executing.",
    practicalTakeaway: "Shorten your decision cycle time so you adapt faster than changing external market conditions."
  },
  "Sunk cost": {
    shortDefinition: "The irrational tendency to continue investing in a failing project simply because of past non-recoverable investments.",
    realWorldExample: "Pouring another $50,000 into a legacy software tool that no longer works, just because you spent $200,000 building it.",
    relatedAnalogy: "Like keeping an unrepairable camera body just because you bought expensive accessories for it years ago.",
    practicalTakeaway: "Base future decisions strictly on future expected value, completely ignoring past non-refundable costs."
  }
};

/**
 * Generates or retrieves a detailed KeyTermDetail object for any term in any course context.
 */
export function getKeyTermDetail(
  term: string,
  courseTopic: string = "Soft Skills Mastery",
  moduleTitle: string = "General Module",
  level: string = "Sprout",
  hobby: string = "General"
): KeyTermDetail {
  const cleanTerm = term.replace(/\[|\]|\s*VIEW/gi, '').trim();
  const curated = CURATED_TERMS[cleanTerm] || CURATED_TERMS[Object.keys(CURATED_TERMS).find(k => k.toLowerCase() === cleanTerm.toLowerCase()) || ""];

  // Normalize Bloom / Sprout / Seed level representation
  const displayLevel = level.includes("Bloom") ? "Bloom (Advanced)" 
                    : level.includes("Sprout") ? "Sprout (Intermediate)" 
                    : level.includes("Seed") ? "Seed (Foundational)" 
                    : `${level} Level`;

  // Hobby analogy styling mapping
  const hobbyAnalogies: Record<string, string> = {
    "Music": `Like tuning an instrument before a performance — ${cleanTerm.toLowerCase()} ensures every note in your communication hits with perfect resonance.`,
    "Sailing": `Like adjusting your sails against variable sea winds — mastering ${cleanTerm.toLowerCase()} keeps your ship on steady course despite unpredictable waves.`,
    "Cooking": `Like adding the exact pinch of seasoning at the right temperature — ${cleanTerm.toLowerCase()} brings out the richest flavor in team collaboration.`,
    "Gardening": `Like nurturing deep soil health and root structures — ${cleanTerm.toLowerCase()} provides the underlying nutrients for sustainable organic growth.`,
    "Sports": `Like executing a rehearsed playbook maneuver under game pressure — ${cleanTerm.toLowerCase()} gives your team the decisive edge.`,
    "Art": `Like choosing the precise brushstroke and color palette — ${cleanTerm.toLowerCase()} adds depth, contrast, and elegance to your professional output.`,
    "Travel": `Like mapping out key waypoints before an expedition — ${cleanTerm.toLowerCase()} prevents you from getting lost in unfamiliar territory.`,
    "Photography": `Like adjusting lens aperture and focal depth — ${cleanTerm.toLowerCase()} brings the core subject into sharp, high-contrast clarity.`,
    "Coding": `Like refactoring messy code into a clean modular API — ${cleanTerm.toLowerCase()} reduces friction and prevents runtime errors.`
  };

  const defaultAnalogy = hobbyAnalogies[hobby] || `Like mastering a fundamental technique in ${hobby} — ${cleanTerm.toLowerCase()} builds the muscle memory needed for effortless performance.`;

  if (curated) {
    return {
      term: cleanTerm,
      courseTopic,
      moduleTitle,
      level: displayLevel,
      hobby,
      shortDefinition: curated.shortDefinition || `In ${courseTopic}, ${cleanTerm} is a vital concept that optimizes how you navigate ${moduleTitle.toLowerCase()}.`,
      realWorldExample: curated.realWorldExample || `During a critical project milestone in ${moduleTitle}, applying ${cleanTerm} resolved team friction and improved output quality.`,
      relatedAnalogy: curated.relatedAnalogy || defaultAnalogy,
      practicalTakeaway: curated.practicalTakeaway || `Apply ${cleanTerm} consistently in your daily routine to elevate your effectiveness in ${courseTopic.toLowerCase()}.`,
      categoryTag: moduleTitle
    };
  }

  // Dynamic Contextual Builder for any custom/dynamic term
  return {
    term: cleanTerm,
    courseTopic,
    moduleTitle,
    level: displayLevel,
    hobby,
    shortDefinition: `${cleanTerm} is a foundational concept in ${moduleTitle} (${courseTopic}) that provides a structured mental model for achieving predictable, high-impact outcomes at the ${displayLevel} tier.`,
    realWorldExample: `In a real-world ${courseTopic.toLowerCase()} scenario, a leader facing ambiguity leveraged ${cleanTerm} during ${moduleTitle.toLowerCase()} to align team expectations and execute cleanly.`,
    relatedAnalogy: defaultAnalogy,
    practicalTakeaway: `Before starting your next key task in ${moduleTitle}, take 60 seconds to review how ${cleanTerm} can streamline your approach and prevent avoidable rework.`,
    categoryTag: moduleTitle
  };
}
