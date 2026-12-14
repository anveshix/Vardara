import { softSkillsData } from './softSkills';
import { ALL_CURRICULUM_COURSES, getCurriculumCourseById } from './curriculumData';
import { generate100XCourseMaterials } from './domainKnowledgeFactory';
import { PHASE1_FLAGSHIP_MATERIALS } from './phase1Flagship';
import { PHASE2_FLAGSHIP_MATERIALS } from './phase2Flagship';

export interface CatalogCourse {
  id: string;
  title: string;
  level: string;
  lessons: number;
  current_price_usd: number;
  original_price_usd?: number;
  students: number;
  is_soft_skill: boolean;
  category: string;
  description: string;
  icon: string;
  tagline: string;
  publisher?: string;
  content_developer?: string;
  target_audience_level?: 'Intermediate / +2 Level' | 'Graduate / Professional Level';
  duration?: string;
  syllabus?: any[];
  materials?: any;
}

// Convert Curriculum Courses into Catalog Course objects
const CURRICULUM_CATALOG_ITEMS: CatalogCourse[] = ALL_CURRICULUM_COURSES.map(course => ({
  id: course.id,
  title: course.title,
  level: course.difficulty_level,
  lessons: course.lessons_count,
  current_price_usd: course.price_usd,
  original_price_usd: course.original_price_usd,
  students: course.students_enrolled,
  is_soft_skill: true,
  category: course.category,
  description: course.course_overview,
  icon: course.icon,
  tagline: course.tagline,
  publisher: course.publisher,
  content_developer: course.content_developer,
  target_audience_level: course.target_audience_level,
  duration: course.duration,
  syllabus: course.syllabus
}));

const PHASE2_CATALOG_ITEMS = CURRICULUM_CATALOG_ITEMS.filter(c => c.category.startsWith('Phase 2'));
const PHASE1_CATALOG_ITEMS = CURRICULUM_CATALOG_ITEMS.filter(c => c.category.startsWith('Phase 1'));
const OTHER_CURRICULUM_CATALOG_ITEMS = CURRICULUM_CATALOG_ITEMS.filter(c => !c.category.startsWith('Phase 1') && !c.category.startsWith('Phase 2'));

const RAW_CATALOG_COURSES: CatalogCourse[] = [
  ...PHASE2_CATALOG_ITEMS,
  ...PHASE1_CATALOG_ITEMS,
  {
    id: "building-self-confidence",
    title: "Building Self Confidence & Executive Presence",
    level: "Builder",
    lessons: 8,
    current_price_usd: 15.00,
    original_price_usd: 49.00,
    students: 59,
    is_soft_skill: true,
    category: "Soft Skills & Personal Development",
    description: "Master the core frameworks of Building Self Confidence & Executive Presence and apply them to real-world scenarios.",
    icon: "🧠",
    tagline: "Comprehensive course book for mastering Building Self Confidence & Executive Presence"
  },
  {
    id: "situational-leadership",
    title: "Situational Leadership & Team Management",
    level: "Builder",
    lessons: 8,
    current_price_usd: 15.00,
    original_price_usd: 49.00,
    students: 76,
    is_soft_skill: true,
    category: "Soft Skills & Personal Development",
    description: "Master the core frameworks of Situational Leadership & Team Management and apply them to real-world scenarios.",
    icon: "🧠",
    tagline: "Comprehensive course book for mastering Situational Leadership & Team Management"
  },
  {
    id: "negotiation-skills",
    title: "Negotiation Skills & Tactical Bargaining",
    level: "Builder",
    lessons: 8,
    current_price_usd: 15.00,
    original_price_usd: 49.00,
    students: 93,
    is_soft_skill: true,
    category: "Soft Skills & Personal Development",
    description: "Master the core frameworks of Negotiation Skills & Tactical Bargaining and apply them to real-world scenarios.",
    icon: "🧠",
    tagline: "Comprehensive course book for mastering Negotiation Skills & Tactical Bargaining"
  },
  {
    id: "corporate-etiquette",
    title: "Corporate Etiquette & Workplace Decorum",
    level: "Builder",
    lessons: 8,
    current_price_usd: 15.00,
    original_price_usd: 49.00,
    students: 110,
    is_soft_skill: true,
    category: "Soft Skills & Personal Development",
    description: "Master the core frameworks of Corporate Etiquette & Workplace Decorum and apply them to real-world scenarios.",
    icon: "🧠",
    tagline: "Comprehensive course book for mastering Corporate Etiquette & Workplace Decorum"
  },
  {
    id: "neuroscience-for-leaders",
    title: "Neuroscience for Leaders & Managers",
    level: "Builder",
    lessons: 8,
    current_price_usd: 15.00,
    original_price_usd: 49.00,
    students: 42,
    is_soft_skill: true,
    category: "Soft Skills & Personal Development",
    description: "Master the core frameworks of Neuroscience for Leaders & Managers and apply them to real-world scenarios.",
    icon: "🧠",
    tagline: "Comprehensive course book for mastering Neuroscience for Leaders & Managers"
  },
  {
    id: "sales-skills-and-techniques",
    title: "Sales Skills & Consultative Selling",
    level: "Builder",
    lessons: 8,
    current_price_usd: 15.00,
    original_price_usd: 49.00,
    students: 59,
    is_soft_skill: true,
    category: "Soft Skills & Personal Development",
    description: "Master the core frameworks of Sales Skills & Consultative Selling and apply them to real-world scenarios.",
    icon: "🧠",
    tagline: "Comprehensive course book for mastering Sales Skills & Consultative Selling"
  },
  {
    id: "telesales-skills",
    title: "Telesales Skills & Phone Mastery",
    level: "Builder",
    lessons: 8,
    current_price_usd: 15.00,
    original_price_usd: 49.00,
    students: 76,
    is_soft_skill: true,
    category: "Soft Skills & Personal Development",
    description: "Master the core frameworks of Telesales Skills & Phone Mastery and apply them to real-world scenarios.",
    icon: "🧠",
    tagline: "Comprehensive course book for mastering Telesales Skills & Phone Mastery"
  },
  {
    id: "stress-management",
    title: "Stress Management & Occupational Resilience",
    level: "Builder",
    lessons: 8,
    current_price_usd: 15.00,
    original_price_usd: 49.00,
    students: 93,
    is_soft_skill: true,
    category: "Soft Skills & Personal Development",
    description: "Master the core frameworks of Stress Management & Occupational Resilience and apply them to real-world scenarios.",
    icon: "🧠",
    tagline: "Comprehensive course book for mastering Stress Management & Occupational Resilience"
  },
  {
    id: "ethical-leadership",
    title: "Ethical Leadership & Governance",
    level: "Builder",
    lessons: 8,
    current_price_usd: 15.00,
    original_price_usd: 49.00,
    students: 110,
    is_soft_skill: true,
    category: "Soft Skills & Personal Development",
    description: "Master the core frameworks of Ethical Leadership & Governance and apply them to real-world scenarios.",
    icon: "🧠",
    tagline: "Comprehensive course book for mastering Ethical Leadership & Governance"
  },
  {
    id: "positive-psychology",
    title: "Positive Psychology at Work",
    level: "Builder",
    lessons: 8,
    current_price_usd: 15.00,
    original_price_usd: 49.00,
    students: 42,
    is_soft_skill: true,
    category: "Soft Skills & Personal Development",
    description: "Master the core frameworks of Positive Psychology at Work and apply them to real-world scenarios.",
    icon: "🧠",
    tagline: "Comprehensive course book for mastering Positive Psychology at Work"
  },
  {
    id: "nlp-core-skills",
    title: "NLP Core Skills for Influence",
    level: "Builder",
    lessons: 8,
    current_price_usd: 15.00,
    original_price_usd: 49.00,
    students: 59,
    is_soft_skill: true,
    category: "Soft Skills & Personal Development",
    description: "Master the core frameworks of NLP Core Skills for Influence and apply them to real-world scenarios.",
    icon: "🧠",
    tagline: "Comprehensive course book for mastering NLP Core Skills for Influence"
  },
  {
    id: "reinforcement-theory",
    title: "Reinforcement Theory of Motivation",
    level: "Builder",
    lessons: 8,
    current_price_usd: 15.00,
    original_price_usd: 49.00,
    students: 76,
    is_soft_skill: true,
    category: "Soft Skills & Personal Development",
    description: "Master the core frameworks of Reinforcement Theory of Motivation and apply them to real-world scenarios.",
    icon: "🧠",
    tagline: "Comprehensive course book for mastering Reinforcement Theory of Motivation"
  },
  {
    id: "social-psychology",
    title: "Social Psychology in Team Dynamics",
    level: "Builder",
    lessons: 8,
    current_price_usd: 15.00,
    original_price_usd: 49.00,
    students: 93,
    is_soft_skill: true,
    category: "Soft Skills & Personal Development",
    description: "Master the core frameworks of Social Psychology in Team Dynamics and apply them to real-world scenarios.",
    icon: "🧠",
    tagline: "Comprehensive course book for mastering Social Psychology in Team Dynamics"
  },
  {
    id: "principles-of-psychology",
    title: "Principles of Applied Psychology",
    level: "Builder",
    lessons: 8,
    current_price_usd: 15.00,
    original_price_usd: 49.00,
    students: 110,
    is_soft_skill: true,
    category: "Soft Skills & Personal Development",
    description: "Master the core frameworks of Principles of Applied Psychology and apply them to real-world scenarios.",
    icon: "🧠",
    tagline: "Comprehensive course book for mastering Principles of Applied Psychology"
  },
  {
    id: "proactive-thinking",
    title: "Proactive Thinking & Future-Proofing",
    level: "Builder",
    lessons: 8,
    current_price_usd: 15.00,
    original_price_usd: 49.00,
    students: 42,
    is_soft_skill: true,
    category: "Soft Skills & Personal Development",
    description: "Master the core frameworks of Proactive Thinking & Future-Proofing and apply them to real-world scenarios.",
    icon: "🧠",
    tagline: "Comprehensive course book for mastering Proactive Thinking & Future-Proofing"
  },
  {
    id: "pareto-analysis",
    title: "Pareto Analysis",
    level: "Builder",
    lessons: 8,
    current_price_usd: 15.00,
    original_price_usd: 49.00,
    students: 59,
    is_soft_skill: true,
    category: "Soft Skills & Personal Development",
    description: "Master the core frameworks of Pareto Analysis and apply them to real-world scenarios.",
    icon: "🧠",
    tagline: "Comprehensive course book for mastering Pareto Analysis"
  },
  {
    id: "johari-window",
    title: "Johari Window Model for Self-Awareness",
    level: "Builder",
    lessons: 8,
    current_price_usd: 15.00,
    original_price_usd: 49.00,
    students: 76,
    is_soft_skill: true,
    category: "Soft Skills & Personal Development",
    description: "Master the core frameworks of Johari Window Model for Self-Awareness and apply them to real-world scenarios.",
    icon: "🧠",
    tagline: "Comprehensive course book for mastering Johari Window Model for Self-Awareness"
  },
  {
    id: "counselling-and-psychotherapy",
    title: "Counselling & Workplace Support",
    level: "Builder",
    lessons: 8,
    current_price_usd: 15.00,
    original_price_usd: 49.00,
    students: 93,
    is_soft_skill: true,
    category: "Soft Skills & Personal Development",
    description: "Master the core frameworks of Counselling & Workplace Support and apply them to real-world scenarios.",
    icon: "🧠",
    tagline: "Comprehensive course book for mastering Counselling & Workplace Support"
  },
  {
    id: "diversity-management",
    title: "Diversity Management & Inclusive Leadership",
    level: "Builder",
    lessons: 8,
    current_price_usd: 15.00,
    original_price_usd: 49.00,
    students: 110,
    is_soft_skill: true,
    category: "Soft Skills & Personal Development",
    description: "Master the core frameworks of Diversity Management & Inclusive Leadership and apply them to real-world scenarios.",
    icon: "🧠",
    tagline: "Comprehensive course book for mastering Diversity Management & Inclusive Leadership"
  },
  {
    id: "theory-x-and-y",
    title: "Theory X and Theory Y of Motivation",
    level: "Builder",
    lessons: 8,
    current_price_usd: 15.00,
    original_price_usd: 49.00,
    students: 42,
    is_soft_skill: true,
    category: "Soft Skills & Personal Development",
    description: "Master the core frameworks of Theory X and Theory Y of Motivation and apply them to real-world scenarios.",
    icon: "🧠",
    tagline: "Comprehensive course book for mastering Theory X and Theory Y of Motivation"
  },
  {
    id: "pace-program",
    title: "PACE Career Enhancement Program",
    level: "Builder",
    lessons: 8,
    current_price_usd: 15.00,
    original_price_usd: 49.00,
    students: 59,
    is_soft_skill: true,
    category: "Soft Skills & Personal Development",
    description: "Master the core frameworks of PACE Career Enhancement Program and apply them to real-world scenarios.",
    icon: "🧠",
    tagline: "Comprehensive course book for mastering PACE Career Enhancement Program"
  },
  {
    id: "21st-century-skills-employability",
    title: "21st Century Skills & Employability",
    level: "Builder",
    lessons: 8,
    current_price_usd: 15.00,
    original_price_usd: 49.00,
    students: 76,
    is_soft_skill: true,
    category: "Soft Skills & Personal Development",
    description: "Master the core frameworks of 21st Century Skills & Employability and apply them to real-world scenarios.",
    icon: "🧠",
    tagline: "Comprehensive course book for mastering 21st Century Skills & Employability"
  },
  {
    id: "asynchronous-empathy-for-remote-teams",
    title: "Asynchronous Empathy for Remote Teams",
    level: "Builder",
    lessons: 8,
    current_price_usd: 15.00,
    original_price_usd: 49.00,
    students: 93,
    is_soft_skill: true,
    category: "Soft Skills & Personal Development",
    description: "Master the core frameworks of Asynchronous Empathy for Remote Teams and apply them to real-world scenarios.",
    icon: "🧠",
    tagline: "Comprehensive course book for mastering Asynchronous Empathy for Remote Teams"
  },
  {
    id: "emotional-intelligence-in-leadership",
    title: "Emotional Intelligence in Leadership",
    level: "Builder",
    lessons: 8,
    current_price_usd: 15.00,
    original_price_usd: 49.00,
    students: 110,
    is_soft_skill: true,
    category: "Soft Skills & Personal Development",
    description: "Master the core frameworks of Emotional Intelligence in Leadership and apply them to real-world scenarios.",
    icon: "🧠",
    tagline: "Comprehensive course book for mastering Emotional Intelligence in Leadership"
  },
  {
    id: "soft-skill-development",
    title: "Soft Skill Development",
    level: "Builder",
    lessons: 8,
    current_price_usd: 15.00,
    original_price_usd: 49.00,
    students: 42,
    is_soft_skill: true,
    category: "Soft Skills & Personal Development",
    description: "Master the core frameworks of Soft Skill Development and apply them to real-world scenarios.",
    icon: "🧠",
    tagline: "Comprehensive course book for mastering Soft Skill Development"
  },
  {
    id: "critical-thinking-problem-solving",
    title: "Critical Thinking & Problem Solving",
    level: "Builder",
    lessons: 8,
    current_price_usd: 15.00,
    original_price_usd: 49.00,
    students: 59,
    is_soft_skill: true,
    category: "Soft Skills & Personal Development",
    description: "Master the core frameworks of Critical Thinking & Problem Solving and apply them to real-world scenarios.",
    icon: "🧠",
    tagline: "Comprehensive course book for mastering Critical Thinking & Problem Solving"
  },
  {
    id: "business-storytelling-for-leaders",
    title: "Business Storytelling for Leaders",
    level: "Builder",
    lessons: 8,
    current_price_usd: 15.00,
    original_price_usd: 49.00,
    students: 76,
    is_soft_skill: true,
    category: "Soft Skills & Personal Development",
    description: "Master the core frameworks of Business Storytelling for Leaders and apply them to real-world scenarios.",
    icon: "🧠",
    tagline: "Comprehensive course book for mastering Business Storytelling for Leaders"
  },
  {
    id: "retail-supply-chain-management",
    title: "Retail Supply Chain Management",
    level: "Builder",
    lessons: 8,
    current_price_usd: 15.00,
    original_price_usd: 49.00,
    students: 93,
    is_soft_skill: false,
    category: "Operations, Business & Management",
    description: "Master the core frameworks of Retail Supply Chain Management and apply them to real-world scenarios.",
    icon: "📊",
    tagline: "Comprehensive course book for mastering Retail Supply Chain Management"
  },
  {
    id: "supply-chain-management",
    title: "End-to-End Supply Chain Management",
    level: "Builder",
    lessons: 8,
    current_price_usd: 15.00,
    original_price_usd: 49.00,
    students: 110,
    is_soft_skill: false,
    category: "Operations, Business & Management",
    description: "Master the core frameworks of End-to-End Supply Chain Management and apply them to real-world scenarios.",
    icon: "📊",
    tagline: "Comprehensive course book for mastering End-to-End Supply Chain Management"
  },
  {
    id: "maintenance-management",
    title: "Maintenance Management & Reliability",
    level: "Builder",
    lessons: 8,
    current_price_usd: 15.00,
    original_price_usd: 49.00,
    students: 42,
    is_soft_skill: false,
    category: "Operations, Business & Management",
    description: "Master the core frameworks of Maintenance Management & Reliability and apply them to real-world scenarios.",
    icon: "📊",
    tagline: "Comprehensive course book for mastering Maintenance Management & Reliability"
  },
  {
    id: "six-sigma-dmaic",
    title: "Six Sigma DMAIC & Quality Control",
    level: "Builder",
    lessons: 8,
    current_price_usd: 15.00,
    original_price_usd: 49.00,
    students: 59,
    is_soft_skill: false,
    category: "Operations, Business & Management",
    description: "Master the core frameworks of Six Sigma DMAIC & Quality Control and apply them to real-world scenarios.",
    icon: "📊",
    tagline: "Comprehensive course book for mastering Six Sigma DMAIC & Quality Control"
  },
  {
    id: "raci-matrix-governance",
    title: "RACI Matrix & Project Governance",
    level: "Builder",
    lessons: 8,
    current_price_usd: 15.00,
    original_price_usd: 49.00,
    students: 76,
    is_soft_skill: false,
    category: "Operations, Business & Management",
    description: "Master the core frameworks of RACI Matrix & Project Governance and apply them to real-world scenarios.",
    icon: "📊",
    tagline: "Comprehensive course book for mastering RACI Matrix & Project Governance"
  },
  {
    id: "project-procurement-management",
    title: "Project Procurement Management",
    level: "Builder",
    lessons: 8,
    current_price_usd: 15.00,
    original_price_usd: 49.00,
    students: 93,
    is_soft_skill: false,
    category: "Operations, Business & Management",
    description: "Master the core frameworks of Project Procurement Management and apply them to real-world scenarios.",
    icon: "📊",
    tagline: "Comprehensive course book for mastering Project Procurement Management"
  },
  {
    id: "ngo-management",
    title: "NGO Management & Social Impact",
    level: "Builder",
    lessons: 8,
    current_price_usd: 15.00,
    original_price_usd: 49.00,
    students: 110,
    is_soft_skill: false,
    category: "Operations, Business & Management",
    description: "Master the core frameworks of NGO Management & Social Impact and apply them to real-world scenarios.",
    icon: "📊",
    tagline: "Comprehensive course book for mastering NGO Management & Social Impact"
  },
  {
    id: "knowing-your-employees",
    title: "Knowing Your Employees & Retention",
    level: "Builder",
    lessons: 8,
    current_price_usd: 15.00,
    original_price_usd: 49.00,
    students: 42,
    is_soft_skill: false,
    category: "Operations, Business & Management",
    description: "Master the core frameworks of Knowing Your Employees & Retention and apply them to real-world scenarios.",
    icon: "📊",
    tagline: "Comprehensive course book for mastering Knowing Your Employees & Retention"
  },
  {
    id: "supervisory-skills",
    title: "Supervisory Skills & First-Line Management",
    level: "Builder",
    lessons: 8,
    current_price_usd: 15.00,
    original_price_usd: 49.00,
    students: 59,
    is_soft_skill: false,
    category: "Operations, Business & Management",
    description: "Master the core frameworks of Supervisory Skills & First-Line Management and apply them to real-world scenarios.",
    icon: "📊",
    tagline: "Comprehensive course book for mastering Supervisory Skills & First-Line Management"
  },
  {
    id: "managing-sales-team",
    title: "Managing a High-Performance Sales Team",
    level: "Builder",
    lessons: 8,
    current_price_usd: 15.00,
    original_price_usd: 49.00,
    students: 76,
    is_soft_skill: false,
    category: "Operations, Business & Management",
    description: "Master the core frameworks of Managing a High-Performance Sales Team and apply them to real-world scenarios.",
    icon: "📊",
    tagline: "Comprehensive course book for mastering Managing a High-Performance Sales Team"
  },
  {
    id: "analyze-your-business",
    title: "Analyze Your Business Diagnostics",
    level: "Builder",
    lessons: 8,
    current_price_usd: 15.00,
    original_price_usd: 49.00,
    students: 93,
    is_soft_skill: false,
    category: "Operations, Business & Management",
    description: "Master the core frameworks of Analyze Your Business Diagnostics and apply them to real-world scenarios.",
    icon: "📊",
    tagline: "Comprehensive course book for mastering Analyze Your Business Diagnostics"
  },
  {
    id: "strategic-game-theory",
    title: "Strategic Game Theory for Decision Makers",
    level: "Builder",
    lessons: 8,
    current_price_usd: 15.00,
    original_price_usd: 49.00,
    students: 110,
    is_soft_skill: false,
    category: "Operations, Business & Management",
    description: "Master the core frameworks of Strategic Game Theory for Decision Makers and apply them to real-world scenarios.",
    icon: "📊",
    tagline: "Comprehensive course book for mastering Strategic Game Theory for Decision Makers"
  },
  {
    id: "public-administration",
    title: "Public Administration & Governance",
    level: "Builder",
    lessons: 8,
    current_price_usd: 15.00,
    original_price_usd: 49.00,
    students: 42,
    is_soft_skill: false,
    category: "Operations, Business & Management",
    description: "Master the core frameworks of Public Administration & Governance and apply them to real-world scenarios.",
    icon: "📊",
    tagline: "Comprehensive course book for mastering Public Administration & Governance"
  },
  {
    id: "management-by-objectives",
    title: "Management by Objectives",
    level: "Builder",
    lessons: 8,
    current_price_usd: 15.00,
    original_price_usd: 49.00,
    students: 59,
    is_soft_skill: false,
    category: "Operations, Business & Management",
    description: "Master the core frameworks of Management by Objectives and apply them to real-world scenarios.",
    icon: "📊",
    tagline: "Comprehensive course book for mastering Management by Objectives"
  },
  {
    id: "levels-of-management",
    title: "Levels of Management & Org Structure",
    level: "Builder",
    lessons: 8,
    current_price_usd: 15.00,
    original_price_usd: 49.00,
    students: 76,
    is_soft_skill: false,
    category: "Operations, Business & Management",
    description: "Master the core frameworks of Levels of Management & Org Structure and apply them to real-world scenarios.",
    icon: "📊",
    tagline: "Comprehensive course book for mastering Levels of Management & Org Structure"
  },
  {
    id: "services-marketing-communication",
    title: "Services Marketing Communication",
    level: "Builder",
    lessons: 8,
    current_price_usd: 15.00,
    original_price_usd: 49.00,
    students: 93,
    is_soft_skill: false,
    category: "Operations, Business & Management",
    description: "Master the core frameworks of Services Marketing Communication and apply them to real-world scenarios.",
    icon: "📊",
    tagline: "Comprehensive course book for mastering Services Marketing Communication"
  },
  {
    id: "sales-promotion-management",
    title: "Sales Promotion & Trade Marketing",
    level: "Builder",
    lessons: 8,
    current_price_usd: 15.00,
    original_price_usd: 49.00,
    students: 110,
    is_soft_skill: false,
    category: "Operations, Business & Management",
    description: "Master the core frameworks of Sales Promotion & Trade Marketing and apply them to real-world scenarios.",
    icon: "📊",
    tagline: "Comprehensive course book for mastering Sales Promotion & Trade Marketing"
  },
  {
    id: "market-segmentation",
    title: "Market Segmentation, Targeting & Positioning",
    level: "Builder",
    lessons: 8,
    current_price_usd: 15.00,
    original_price_usd: 49.00,
    students: 42,
    is_soft_skill: false,
    category: "Operations, Business & Management",
    description: "Master the core frameworks of Market Segmentation, Targeting & Positioning and apply them to real-world scenarios.",
    icon: "📊",
    tagline: "Comprehensive course book for mastering Market Segmentation, Targeting & Positioning"
  },
  {
    id: "marketing-mix-7ps",
    title: "Marketing Mix Architecture",
    level: "Builder",
    lessons: 8,
    current_price_usd: 15.00,
    original_price_usd: 49.00,
    students: 59,
    is_soft_skill: false,
    category: "Operations, Business & Management",
    description: "Master the core frameworks of Marketing Mix Architecture and apply them to real-world scenarios.",
    icon: "📊",
    tagline: "Comprehensive course book for mastering Marketing Mix Architecture"
  },
  {
    id: "service-markets-basics",
    title: "Basics of Service Markets & Consumers",
    level: "Builder",
    lessons: 8,
    current_price_usd: 15.00,
    original_price_usd: 49.00,
    students: 76,
    is_soft_skill: false,
    category: "Operations, Business & Management",
    description: "Master the core frameworks of Basics of Service Markets & Consumers and apply them to real-world scenarios.",
    icon: "📊",
    tagline: "Comprehensive course book for mastering Basics of Service Markets & Consumers"
  },
  {
    id: "advertisement-management",
    title: "Advertising Management & Strategy",
    level: "Builder",
    lessons: 8,
    current_price_usd: 15.00,
    original_price_usd: 49.00,
    students: 93,
    is_soft_skill: false,
    category: "Operations, Business & Management",
    description: "Master the core frameworks of Advertising Management & Strategy and apply them to real-world scenarios.",
    icon: "📊",
    tagline: "Comprehensive course book for mastering Advertising Management & Strategy"
  },
  {
    id: "digital-marketing-funnels",
    title: "Digital Marketing & Growth Funnels",
    level: "Builder",
    lessons: 8,
    current_price_usd: 15.00,
    original_price_usd: 49.00,
    students: 110,
    is_soft_skill: false,
    category: "Operations, Business & Management",
    description: "Master the core frameworks of Digital Marketing & Growth Funnels and apply them to real-world scenarios.",
    icon: "📊",
    tagline: "Comprehensive course book for mastering Digital Marketing & Growth Funnels"
  },
  {
    id: "succession-planning",
    title: "Succession Planning & Leadership Pipelines",
    level: "Builder",
    lessons: 8,
    current_price_usd: 15.00,
    original_price_usd: 49.00,
    students: 42,
    is_soft_skill: false,
    category: "Operations, Business & Management",
    description: "Master the core frameworks of Succession Planning & Leadership Pipelines and apply them to real-world scenarios.",
    icon: "📊",
    tagline: "Comprehensive course book for mastering Succession Planning & Leadership Pipelines"
  },
  {
    id: "performance-management-architecture",
    title: "Performance Management Architecture",
    level: "Builder",
    lessons: 8,
    current_price_usd: 15.00,
    original_price_usd: 49.00,
    students: 59,
    is_soft_skill: false,
    category: "Operations, Business & Management",
    description: "Master the core frameworks of Performance Management Architecture and apply them to real-world scenarios.",
    icon: "📊",
    tagline: "Comprehensive course book for mastering Performance Management Architecture"
  },
  {
    id: "manpower-planning",
    title: "Manpower Planning & Talent Acquisition",
    level: "Builder",
    lessons: 8,
    current_price_usd: 15.00,
    original_price_usd: 49.00,
    students: 76,
    is_soft_skill: false,
    category: "Operations, Business & Management",
    description: "Master the core frameworks of Manpower Planning & Talent Acquisition and apply them to real-world scenarios.",
    icon: "📊",
    tagline: "Comprehensive course book for mastering Manpower Planning & Talent Acquisition"
  },
  {
    id: "compensation-rewards",
    title: "Compensation & Total Rewards Management",
    level: "Builder",
    lessons: 8,
    current_price_usd: 15.00,
    original_price_usd: 49.00,
    students: 93,
    is_soft_skill: false,
    category: "Operations, Business & Management",
    description: "Master the core frameworks of Compensation & Total Rewards Management and apply them to real-world scenarios.",
    icon: "📊",
    tagline: "Comprehensive course book for mastering Compensation & Total Rewards Management"
  },
  {
    id: "basics-of-banking",
    title: "Basics of Commercial Banking",
    level: "Builder",
    lessons: 8,
    current_price_usd: 15.00,
    original_price_usd: 49.00,
    students: 110,
    is_soft_skill: false,
    category: "Operations, Business & Management",
    description: "Master the core frameworks of Basics of Commercial Banking and apply them to real-world scenarios.",
    icon: "📊",
    tagline: "Comprehensive course book for mastering Basics of Commercial Banking"
  },
  {
    id: "basics-of-monetary-economics",
    title: "Basics of Monetary Economics",
    level: "Builder",
    lessons: 8,
    current_price_usd: 15.00,
    original_price_usd: 49.00,
    students: 42,
    is_soft_skill: false,
    category: "Operations, Business & Management",
    description: "Master the core frameworks of Basics of Monetary Economics and apply them to real-world scenarios.",
    icon: "📊",
    tagline: "Comprehensive course book for mastering Basics of Monetary Economics"
  },
  {
    id: "zero-trust-architecture",
    title: "Network Security & Zero Trust Architecture",
    level: "Builder",
    lessons: 8,
    current_price_usd: 15.00,
    original_price_usd: 49.00,
    students: 59,
    is_soft_skill: false,
    category: "Technology & Science",
    description: "Master the core frameworks of Network Security & Zero Trust Architecture and apply them to real-world scenarios.",
    icon: "💻",
    tagline: "Comprehensive course book for mastering Network Security & Zero Trust Architecture"
  },
  {
    id: "ai-ethics-and-governance",
    title: "Ethics & Governance of Artificial Intelligence",
    level: "Builder",
    lessons: 8,
    current_price_usd: 15.00,
    original_price_usd: 49.00,
    students: 76,
    is_soft_skill: false,
    category: "Technology & Science",
    description: "Master the core frameworks of Ethics & Governance of Artificial Intelligence and apply them to real-world scenarios.",
    icon: "💻",
    tagline: "Comprehensive course book for mastering Ethics & Governance of Artificial Intelligence"
  },
  {
    id: "ecosystems-energy-flow",
    title: "Ecosystems & Energy Flow",
    level: "Builder",
    lessons: 8,
    current_price_usd: 15.00,
    original_price_usd: 49.00,
    students: 93,
    is_soft_skill: false,
    category: "Technology & Science",
    description: "Master the core frameworks of Ecosystems & Energy Flow and apply them to real-world scenarios.",
    icon: "💻",
    tagline: "Comprehensive course book for mastering Ecosystems & Energy Flow"
  },

  ...OTHER_CURRICULUM_CATALOG_ITEMS,
  // --- LEADERSHIP & COMMUNICATION ---
  {
    id: "strategic-storytelling-for-executives",
    title: "Strategic Storytelling for Executives & Leaders",
    level: "Bloom",
    lessons: 6,
    current_price_usd: 15.0,
    original_price_usd: 49.0,
    students: 42,
    is_soft_skill: true,
    category: "Executive Communication & Influence",
    description: "Master narrative structure, data framing, board-level pitch craft, and crisis communication for maximum organizational impact.",
    icon: "📢",
    tagline: "Master narrative structure, data framing, and high-impact executive pitch craft"
  },
  {
    id: "agile-collaboration-and-cross-functional-teamwork",
    title: "Agile Collaboration & Cross-Functional Teamwork",
    level: "Sprout",
    lessons: 6,
    current_price_usd: 10.0,
    original_price_usd: 35.0,
    students: 36,
    is_soft_skill: true,
    category: "Workplace Execution & Productivity",
    description: "Break down departmental silos, build psychological safety, establish async workflow hygiene, and align cross-functional teams.",
    icon: "🚀",
    tagline: "Break down departmental silos, build psychological safety, and align remote & hybrid teams"
  },
  {
    id: "smart-ai-leadership",
    title: "Smart AI Leadership & Prompt Mastery",
    level: "Sprout",
    lessons: 6,
    current_price_usd: 12.0,
    original_price_usd: 39.0,
    students: 28,
    is_soft_skill: true,
    category: "Leadership & Communication",
    description: "Drive high-output human-AI synergy, master executive prompt design, delegate to autonomous AI agents, and direct smart workflows effortlessly.",
    icon: "⚡",
    tagline: "Drive high-output human-AI synergy, master executive prompt design, and direct AI workflows smartly"
  },
  {
    id: "communication-mastery",
    title: "Communication Mastery",
    level: "Sprout",
    lessons: 8,
    current_price_usd: 9.0,
    original_price_usd: 29.0,
    students: 12,
    is_soft_skill: true,
    category: "Leadership & Communication",
    description: "Speak so they listen, listen so they speak. Master foundations of encoding, decoding, active listening, and body language.",
    icon: "💬",
    tagline: "Speak so they listen, listen so they speak."
  },
  {
    id: "managing-sales-team",
    title: "Managing a Sales Team with Success",
    level: "Sprout",
    lessons: 14,
    current_price_usd: 9.0,
    original_price_usd: 29.0,
    students: 9,
    is_soft_skill: true,
    category: "Leadership & Communication",
    description: "Focuses on effective communication, resolving conflicts, and guiding a sales team to success.",
    icon: "🤝",
    tagline: "Unite target objectives with empathetic team coaching."
  },
  {
    id: "situational-leadership",
    title: "Situational Leadership",
    level: "Sprout",
    lessons: 17,
    current_price_usd: 9.0,
    original_price_usd: 19.0,
    students: 9,
    is_soft_skill: true,
    category: "Leadership & Communication",
    description: "Adjusting leadership style to meet team needs, featuring videos and framework models to teach effective leadership.",
    icon: "👑",
    tagline: "Adapt your leadership style dynamically to match your team's readiness."
  },
  {
    id: "neuroscience-for-leaders",
    title: "Neuroscience for Leaders & Managers",
    level: "Sprout",
    lessons: 16,
    current_price_usd: 9.0,
    original_price_usd: 19.0,
    students: 9,
    is_soft_skill: true,
    category: "Leadership & Communication",
    description: "Leveraging neuron activation patterns to enhance decision-making, empathy, and organizational leadership.",
    icon: "🧠",
    tagline: "Understand brain chemistry to unlock peak executive performance."
  },
  {
    id: "negotiation-skills",
    title: "Negotiation Skills",
    level: "Sprout",
    lessons: 17,
    current_price_usd: 9.0,
    original_price_usd: 29.0,
    students: 7,
    is_soft_skill: true,
    category: "Leadership & Communication",
    description: "Mastering negotiation techniques, BATNA, and ZOPA to achieve positive outcomes in personal and business contexts.",
    icon: "🤝",
    tagline: "Find win-win consensus under pressure with proven tactical empathy."
  },
  {
    id: "sales-skills-and-techniques",
    title: "Sales Skills and Techniques",
    level: "Sprout",
    lessons: 12,
    current_price_usd: 9.0,
    original_price_usd: 19.0,
    students: 7,
    is_soft_skill: true,
    category: "Leadership & Communication",
    description: "A guide to navigating everyday sales moments, presentation, pitch articulation, and selling your value.",
    icon: "💼",
    tagline: "Articulate high value, overcome objections, and close deals effortlessly."
  },
  {
    id: "telesales-skills",
    title: "Telesales Skills",
    level: "Sprout",
    lessons: 12,
    current_price_usd: 9.0,
    original_price_usd: 29.0,
    students: 3,
    is_soft_skill: true,
    category: "Leadership & Communication",
    description: "Handling remote clients and selling value, quality, and fast delivery over vocal and phone channels.",
    icon: "📞",
    tagline: "Build instant rapport and convey trust through voice modulation alone."
  },
  {
    id: "ethical-leadership",
    title: "Ethical Leadership",
    level: "Sprout",
    lessons: 17,
    current_price_usd: 9.0,
    original_price_usd: 29.0,
    students: 7,
    is_soft_skill: true,
    category: "Leadership & Communication",
    description: "Integrating moral guidance, transparency, and ethical frameworks into organizational scaling.",
    icon: "⚖️",
    tagline: "Anchor rapid growth with unshakeable moral clarity and transparency."
  },

  // --- PERSONAL DEVELOPMENT ---
  {
    id: "emotional-intelligence",
    title: "Emotional Intelligence",
    level: "Sprout",
    lessons: 17,
    current_price_usd: 9.0,
    original_price_usd: 19.0,
    students: 10,
    is_soft_skill: true,
    category: "Personal Development",
    description: "How EQ, self-awareness, and emotional regulation contribute to workplace performance and resilience.",
    icon: "💖",
    tagline: "Master your internal state to navigate any interpersonal storm."
  },
  {
    id: "positive-psychology",
    title: "Positive Psychology",
    level: "Sprout",
    lessons: 16,
    current_price_usd: 9.0,
    original_price_usd: 19.0,
    students: 7,
    is_soft_skill: true,
    category: "Personal Development",
    description: "Focuses on achieving optimal well-being, mindfulness, flow states, and constructive thinking.",
    icon: "🌱",
    tagline: "Cultivate psychological capital and sustainable optimism."
  },
  {
    id: "nlp-core-skills",
    title: "NLP Core Skills",
    level: "Sprout",
    lessons: 18,
    current_price_usd: 9.0,
    original_price_usd: 19.0,
    students: 3,
    is_soft_skill: true,
    category: "Personal Development",
    description: "Neuro-Linguistic Programming techniques to learn thinking processes, behaviors, and language patterns.",
    icon: "🗣️",
    tagline: "Rewire cognitive loops and master subtle language cues."
  },
  {
    id: "reinforcement-theory",
    title: "Reinforcement Theory of Motivation",
    level: "Sprout",
    lessons: 17,
    current_price_usd: 9.0,
    original_price_usd: 29.0,
    students: 4,
    is_soft_skill: true,
    category: "Personal Development",
    description: "Study of human behavior under positive consequences and how reinforcement drives long-term habits.",
    icon: "🎯",
    tagline: "Design incentive loops that make productive habits effortless."
  },
  {
    id: "social-psychology",
    title: "Social Psychology",
    level: "Sprout",
    lessons: 17,
    current_price_usd: 9.0,
    original_price_usd: 19.0,
    students: 2,
    is_soft_skill: true,
    category: "Personal Development",
    description: "Explores how people influence each other's thoughts, feelings, behaviors, and decision-making.",
    icon: "👥",
    tagline: "Unpack social dynamics, conformity, and group cohesion mechanics."
  },
  {
    id: "stress-management",
    title: "Stress Management",
    level: "Sprout",
    lessons: 14,
    current_price_usd: 9.0,
    original_price_usd: 19.0,
    students: 4,
    is_soft_skill: true,
    category: "Personal Development",
    description: "Handling and defusing stress by understanding why it occurs and applying practical coping mechanisms.",
    icon: "🧘",
    tagline: "Transform acute pressure into calm, focused executive energy."
  },
  {
    id: "principles-of-psychology",
    title: "Principles of Psychology",
    level: "Sprout",
    lessons: 17,
    current_price_usd: 9.0,
    original_price_usd: 29.0,
    students: 4,
    is_soft_skill: true,
    category: "Personal Development",
    description: "A foundational course for understanding human behavior, cognitive bias, and interpersonal mechanics.",
    icon: "📖",
    tagline: "Discover core psychological models governing human decision making."
  },
  {
    id: "proactive-thinking",
    title: "Proactive Thinking",
    level: "Sprout",
    lessons: 12,
    current_price_usd: 9.0,
    original_price_usd: 19.0,
    students: 4,
    is_soft_skill: true,
    category: "Personal Development",
    description: "Estimating future circumstances and planning active responses rather than waiting for events.",
    icon: "💭",
    tagline: "Anticipate friction points before they become urgent crises."
  },
  {
    id: "pareto-analysis",
    title: "Pareto Analysis",
    level: "Sprout",
    lessons: 17,
    current_price_usd: 9.0,
    original_price_usd: 19.0,
    students: 4,
    is_soft_skill: true,
    category: "Personal Development",
    description: "The 80/20 rule for managing work, identifying high-impact areas, and utilizing resources efficiently.",
    icon: "📊",
    tagline: "Focus 80% of your bandwidth on the 20% of inputs driving max results."
  },
  {
    id: "personal-branding",
    title: "Personal Branding & Image Building",
    level: "Sprout",
    lessons: 17,
    current_price_usd: 9.0,
    original_price_usd: 19.0,
    students: 6,
    is_soft_skill: true,
    category: "Personal Development",
    description: "Building a solid personal and professional image to stand out, communicate authority, and reach target audiences.",
    icon: "🌟",
    tagline: "Curate a authentic professional identity that precedes you in every room."
  },

  // --- INTERPERSONAL SKILLS & ETIQUETTE ---
  {
    id: "johari-window",
    title: "Johari Window",
    level: "Sprout",
    lessons: 10,
    current_price_usd: 9.0,
    original_price_usd: 19.0,
    students: 6,
    is_soft_skill: true,
    category: "Interpersonal Skills",
    description: "Effective 4-quadrant tool for understanding self and others, improving feedback, and reducing blind spots.",
    icon: "🪟",
    tagline: "Shrink personal blind spots through active feedback loops."
  },
  {
    id: "knowing-your-employees",
    title: "Knowing Your Employees",
    level: "Sprout",
    lessons: 17,
    current_price_usd: 9.0,
    original_price_usd: 9.0,
    students: 3,
    is_soft_skill: true,
    category: "Interpersonal Skills",
    description: "Understanding employees as individuals who strive to accomplish goals, aiding in workplace synergy.",
    icon: "💬",
    tagline: "Connect deeply with team motivations to build long-term loyalty."
  },
  {
    id: "recruitment-skills",
    title: "Recruitment Skills",
    level: "Sprout",
    lessons: 17,
    current_price_usd: 9.0,
    original_price_usd: 9.0,
    students: 4,
    is_soft_skill: true,
    category: "Interpersonal Skills",
    description: "Mastering hiring, conducting successful behavioral interviews, and recruiting the best cultural talent.",
    icon: "🎙️",
    tagline: "Spot top-tier potential and conduct structured behavioral interviews."
  },
  {
    id: "counselling-and-psychotherapy",
    title: "Introduction to Counselling & Psychotherapy",
    level: "Sprout",
    lessons: 0,
    current_price_usd: 9.0,
    original_price_usd: 9.0,
    students: 2,
    is_soft_skill: true,
    category: "Interpersonal Skills",
    description: "Exploring advisory systems, active validation, and supportive pathways for personal and professional issues.",
    icon: "🗣️",
    tagline: "Provide structured advisory support and active validation."
  },

  // --- LEADERSHIP & MANAGEMENT ---
  {
    id: "supervisory-skills",
    title: "Supervisory Skills",
    level: "Sprout",
    lessons: 12,
    current_price_usd: 9.0,
    original_price_usd: 19.0,
    students: 3,
    is_soft_skill: true,
    category: "Leadership & Management",
    description: "Equips newly promoted supervisors with skills to make an impact, delegate, and manage teams effectively.",
    icon: "👔",
    tagline: "Transition smoothly from peer contributor to respected team supervisor."
  },
  {
    id: "diversity-management",
    title: "Diversity Management",
    level: "Sprout",
    lessons: 17,
    current_price_usd: 9.0,
    original_price_usd: 19.0,
    students: 7,
    is_soft_skill: true,
    category: "Leadership & Management",
    description: "Proactive recognition of differences and formulating policies to leverage diverse perspectives in global teams.",
    icon: "🌈",
    tagline: "Turn diverse viewpoints into a formidable competitive advantage."
  },
  {
    id: "theory-x-and-y",
    title: "Theory X and Y of Motivation",
    level: "Sprout",
    lessons: 17,
    current_price_usd: 9.0,
    original_price_usd: 19.0,
    students: 6,
    is_soft_skill: true,
    category: "Leadership & Motivation",
    description: "Explores authoritative vs. cooperative management styles and how they influence workplace engagement.",
    icon: "⚡",
    tagline: "Compare micromanagement against trust-based autonomous leadership."
  },

  // --- OPERATIONS & LOGISTICS ---
  {
    id: "retail-supply-chain",
    title: "Retail Supply Chain Management",
    level: "Sprout",
    lessons: 17,
    current_price_usd: 9.0,
    original_price_usd: 29.0,
    students: 5,
    is_soft_skill: false,
    category: "Operations & Logistics",
    description: "Provides a firm foundation and backbone for success in retail operations, inventory management, and logistics systems.",
    icon: "📊",
    tagline: "Optimize inventory turnover and minimize retail distribution bottlenecks."
  },
  {
    id: "maintenance-management",
    title: "Maintenance Management",
    level: "Sprout",
    lessons: 17,
    current_price_usd: 9.0,
    original_price_usd: 9.0,
    students: 4,
    is_soft_skill: false,
    category: "Operations & Logistics",
    description: "A process in which working condition of plant or machinery is maintained at the optimum operational level.",
    icon: "🛠️",
    tagline: "Prevent costly downtime with structured predictive maintenance cycles."
  },
  {
    id: "supply-chain-management",
    title: "Supply Chain Management",
    level: "Sprout",
    lessons: 16,
    current_price_usd: 9.0,
    original_price_usd: 19.0,
    students: 4,
    is_soft_skill: false,
    category: "Operations & Logistics",
    description: "Ensuring everyone in the organization has exactly what they need to do their jobs cleanly.",
    icon: "🚚",
    tagline: "Synchronize suppliers, warehouses, and end customers seamlessly."
  },

  // --- PROJECT MANAGEMENT & QUALITY ---
  {
    id: "raci-matrix",
    title: "RACI Matrix",
    level: "Sprout",
    lessons: 17,
    current_price_usd: 9.0,
    original_price_usd: 19.0,
    students: 3,
    is_soft_skill: false,
    category: "Project Management",
    description: "Responsibility Assignment Matrix (RAM) used for clarifying roles, accountability, and project deliverables.",
    icon: "📋",
    tagline: "Eliminate project confusion by assigning exact Responsible & Accountable roles."
  },
  {
    id: "project-procurement",
    title: "Project Procurement Management",
    level: "Sprout",
    lessons: 8,
    current_price_usd: 9.0,
    original_price_usd: 19.0,
    students: 6,
    is_soft_skill: false,
    category: "Project Management",
    description: "Designed for procurement and project managers to understand structured purchasing processes and vendor contracts.",
    icon: "📦",
    tagline: "Master vendor evaluations, contracts, and strategic purchasing."
  },
  {
    id: "six-sigma",
    title: "Six Sigma",
    level: "Sprout",
    lessons: 17,
    current_price_usd: 9.0,
    original_price_usd: 19.0,
    students: 7,
    is_soft_skill: false,
    category: "Operations & Quality",
    description: "Teaches the history and practical application of the Six Sigma DMAIC process methodology to eliminate defects.",
    icon: "📈",
    tagline: "Eliminate operational variation and achieve near-zero defect quality."
  },
  {
    id: "ngo-management",
    title: "NGO Management",
    level: "Sprout",
    lessons: 11,
    current_price_usd: 9.0,
    original_price_usd: 19.0,
    students: 2,
    is_soft_skill: false,
    category: "Operations & Quality",
    description: "Manages operational frameworks, grant reporting, and stakeholder alignment for non-profit organizations.",
    icon: "🌐",
    tagline: "Streamline non-profit governance and maximize social impact."
  },

  // --- BUSINESS STRATEGY & MANAGEMENT BASICS ---
  {
    id: "analyze-your-business",
    title: "Analyze Your Business",
    level: "Sprout",
    lessons: 12,
    current_price_usd: 9.0,
    original_price_usd: 9.0,
    students: 5,
    is_soft_skill: false,
    category: "Business Strategy",
    description: "A practical course for Start-ups and Entrepreneurs covering leadership metrics, decision-making, and financial health.",
    icon: "💡",
    tagline: "Diagnose unit economics, market fit, and growth bottlenecks."
  },
  {
    id: "strategic-game-theory",
    title: "Strategic Game Theory for Managers",
    level: "Sprout",
    lessons: 17,
    current_price_usd: 14.0,
    original_price_usd: 29.0,
    students: 6,
    is_soft_skill: false,
    category: "Business Strategy",
    description: "Simple and useful concepts and payoff strategies from Game Theory for resolving competitive strategic issues.",
    icon: "♟️",
    tagline: "Anticipate competitor counter-moves using proven strategic game matrices."
  },
  {
    id: "strategic-management",
    title: "Strategic Management",
    level: "Sprout",
    lessons: 17,
    current_price_usd: 9.0,
    original_price_usd: 19.0,
    students: 7,
    is_soft_skill: false,
    category: "Business Strategy",
    description: "Moving away from micro daily operational administration to realize long-term executive vision.",
    icon: "🧭",
    tagline: "Shift focus from day-to-day fires to multi-year market positioning."
  },
  {
    id: "public-administration",
    title: "Public Administration",
    level: "Sprout",
    lessons: 11,
    current_price_usd: 9.0,
    original_price_usd: 19.0,
    students: 3,
    is_soft_skill: false,
    category: "Management Basics",
    description: "Explores the fundamental concepts of public administration and how policy implementation differs from private management.",
    icon: "🏛️",
    tagline: "Understand public policy execution and institutional administration."
  },
  {
    id: "management-by-objectives",
    title: "Management by Objectives",
    level: "Seed",
    lessons: 17,
    current_price_usd: 9.0,
    original_price_usd: 19.0,
    students: 4,
    is_soft_skill: false,
    category: "Management Basics",
    description: "An effective management technique to align corporate goals and extract the best performance from team members.",
    icon: "🎯",
    tagline: "Cascade corporate objectives into clear, measurable personal targets."
  },
  {
    id: "levels-of-management",
    title: "Levels of Management",
    level: "Sprout",
    lessons: 17,
    current_price_usd: 9.0,
    original_price_usd: 29.0,
    students: 4,
    is_soft_skill: false,
    category: "Management Basics",
    description: "Clarifies organizational roles, task delegation, and decision boundaries across hierarchical levels.",
    icon: "🏢",
    tagline: "Define clear operational boundaries between top, middle, and line managers."
  },

  // --- MARKETING & SALES ---
  {
    id: "services-marketing-comm",
    title: "Services Marketing Communication",
    level: "Sprout",
    lessons: 17,
    current_price_usd: 9.0,
    original_price_usd: 19.0,
    students: 3,
    is_soft_skill: false,
    category: "Marketing",
    description: "Establishing and maintaining a service brand through a holistic marketing communication approach.",
    icon: "📢",
    tagline: "Make intangible services tangible through clear brand positioning."
  },
  {
    id: "sales-promotion-management",
    title: "Sales Promotion Management",
    level: "Sprout",
    lessons: 12,
    current_price_usd: 9.0,
    original_price_usd: 9.0,
    students: 4,
    is_soft_skill: false,
    category: "Marketing",
    description: "Covers short-term promotional activities meant to communicate value and persuade target buyers.",
    icon: "🎯",
    tagline: "Design irresistible promotional campaigns that ignite purchase urgency."
  },
  {
    id: "market-segmentation",
    title: "Market Segmentation",
    level: "Sprout",
    lessons: 14,
    current_price_usd: 9.0,
    original_price_usd: 9.0,
    students: 4,
    is_soft_skill: false,
    category: "Marketing",
    description: "Covers how customer groups segment themselves and how to focus product offerings on their specific pain points.",
    icon: "🛒",
    tagline: "Divide broad markets into lucrative, highly targeted buyer personas."
  },
  {
    id: "marketing-skills",
    title: "Marketing Skills",
    level: "Sprout",
    lessons: 16,
    current_price_usd: 9.0,
    original_price_usd: 9.0,
    students: 3,
    is_soft_skill: false,
    category: "Marketing",
    description: "Mastering strategic marketing, business-to-business (B2B) positioning, and inbound lead generation.",
    icon: "📣",
    tagline: "Master full-funnel marketing strategy and lead generation."
  },
  {
    id: "marketing-mix",
    title: "Marketing Mix",
    level: "Sprout",
    lessons: 12,
    current_price_usd: 9.0,
    original_price_usd: 9.0,
    students: 2,
    is_soft_skill: false,
    category: "Marketing",
    description: "The classic 4 Ps / 7 Ps growth strategy framework for entrepreneurs, business owners, or marketing managers.",
    icon: "🔄",
    tagline: "Balance Product, Price, Place, and Promotion for maximum market impact."
  },
  {
    id: "basics-service-markets",
    title: "Basics of Service Markets, Consumers and Products",
    level: "Sprout",
    lessons: 17,
    current_price_usd: 9.0,
    original_price_usd: 29.0,
    students: 3,
    is_soft_skill: false,
    category: "Marketing",
    description: "Learn what drives consumer behavior and key operational characteristics of service-based marketplaces.",
    icon: "🛍️",
    tagline: "Analyze consumer psychological triggers in service marketplaces."
  },
  {
    id: "b2b-marketing",
    title: "Business 2 Business Marketing",
    level: "Sprout",
    lessons: 10,
    current_price_usd: 14.0,
    original_price_usd: 29.0,
    students: 2,
    is_soft_skill: false,
    category: "Marketing",
    description: "Deals with marketing high-ticket products and services to corporate buyers and procurement committees.",
    icon: "🏢",
    tagline: "Navigate complex corporate purchasing committees and multi-touch B2B deals."
  },
  {
    id: "advertisement-management",
    title: "Advertisement Management",
    level: "Sprout",
    lessons: 2,
    current_price_usd: 0.0,
    original_price_usd: 0.0,
    students: 10,
    is_soft_skill: false,
    category: "Marketing",
    description: "Historical context and modern mechanics of building high-converting promotional ad campaigns.",
    icon: "📺",
    tagline: "Craft memorable creative messaging and optimize ad media spend."
  },
  {
    id: "digital-marketing",
    title: "Digital Marketing",
    level: "Sprout",
    lessons: 17,
    current_price_usd: 9.0,
    original_price_usd: 9.0,
    students: 4,
    is_soft_skill: false,
    category: "Marketing",
    description: "Radically changing how modern organizations acquire customers online through SEO, social media, and content.",
    icon: "💻",
    tagline: "Leverage organic SEO, email workflows, and paid media funnels."
  },

  // --- HUMAN RESOURCES ---
  {
    id: "succession-planning",
    title: "Succession Planning",
    level: "Sprout",
    lessons: 14,
    current_price_usd: 9.0,
    original_price_usd: 19.0,
    students: 3,
    is_soft_skill: false,
    category: "Human Resources",
    description: "Understanding long-term organization goals, identifying internal talent gaps, and preparing future leaders.",
    icon: "👥",
    tagline: "Future-proof your leadership bench before key talent departs."
  },
  {
    id: "performance-management",
    title: "Performance Management",
    level: "Sprout",
    lessons: 14,
    current_price_usd: 9.0,
    original_price_usd: 19.0,
    students: 9,
    is_soft_skill: false,
    category: "Human Resources",
    description: "Systematically managing employee growth, goal alignment, productivity, and workplace satisfaction.",
    icon: "📊",
    tagline: "Build continuous feedback systems that drive top 10% performance."
  },
  {
    id: "manpower-planning",
    title: "Manpower Planning",
    level: "Sprout",
    lessons: 11,
    current_price_usd: 9.0,
    original_price_usd: 9.0,
    students: 5,
    is_soft_skill: false,
    category: "Human Resources",
    description: "Also known as Workforce Planning; formulating strategic headcount plans to fulfill organizational scaling.",
    icon: "🗺️",
    tagline: "Forecast headcount demands and prevent operational labor shortages."
  },
  {
    id: "compensation-management",
    title: "Compensation Management",
    level: "Sprout",
    lessons: 12,
    current_price_usd: 9.0,
    original_price_usd: 9.0,
    students: 3,
    is_soft_skill: false,
    category: "Human Resources",
    description: "Strategic structuring of salary, benefits, and bonuses to ensure internal equity and external competitiveness.",
    icon: "💵",
    tagline: "Design competitive salary bands and performance incentive plans."
  },

  // --- FINANCE & ECONOMICS ---
  {
    id: "services-pricing-revenue",
    title: "Services Pricing & Revenue Management",
    level: "Sprout",
    lessons: 17,
    current_price_usd: 9.0,
    original_price_usd: 29.0,
    students: 7,
    is_soft_skill: false,
    category: "Finance & Economics",
    description: "Managing service pricing tiers, yield management, and optimizing revenue streams for long-term margins.",
    icon: "💵",
    tagline: "Optimize price elasticity and maximize gross profit margins."
  },
  {
    id: "managerial-economics",
    title: "Managerial Economics",
    level: "Sprout",
    lessons: 17,
    current_price_usd: 9.0,
    original_price_usd: 29.0,
    students: 6,
    is_soft_skill: false,
    category: "Finance & Economics",
    description: "Economic foundations of supply, demand, elasticity, and market equilibrium tailored for business choices.",
    icon: "📈",
    tagline: "Apply microeconomic principles directly to pricing and production choices."
  },
  {
    id: "international-trade",
    title: "International Trade",
    level: "Sprout",
    lessons: 1,
    current_price_usd: 4.0,
    original_price_usd: 19.0,
    students: 10,
    is_soft_skill: false,
    category: "Finance & Economics",
    description: "An introduction to global trade flows, exchange rates, tariffs, and WTO regulatory guidelines.",
    icon: "🌍",
    tagline: "Understand cross-border trade mechanics, tariffs, and currency risk."
  },
  {
    id: "financial-management",
    title: "Financial Management",
    level: "Sprout",
    lessons: 17,
    current_price_usd: 9.0,
    original_price_usd: 29.0,
    students: 4,
    is_soft_skill: false,
    category: "Finance & Economics",
    description: "A course designed to unlock corporate financial management, capital allocation, and cash flow forecasting.",
    icon: "💰",
    tagline: "Manage working capital, capital budgets, and cash flow projections."
  },
  {
    id: "stocks-and-investing",
    title: "Introduction to Stocks and Investing",
    level: "Sprout",
    lessons: 17,
    current_price_usd: 9.0,
    original_price_usd: 19.0,
    students: 4,
    is_soft_skill: false,
    category: "Finance & Economics",
    description: "Guides individuals on asset allocation, stock analysis, and smart channels for compounding wealth.",
    icon: "📈",
    tagline: "Evaluate equities, valuation metrics, and portfolio diversification."
  },
  {
    id: "how-to-read-balance-sheet",
    title: "How to Read a Balance Sheet",
    level: "Seed",
    lessons: 1,
    current_price_usd: 0.0,
    original_price_usd: 0.0,
    students: 24,
    is_soft_skill: false,
    category: "Finance & Economics",
    description: "Understanding balanced proportions, assets, liabilities, and equity structure on financial spreadsheets.",
    icon: "📄",
    tagline: "Decode financial health by reading assets, liabilities, and net equity."
  },
  {
    id: "monetary-economics",
    title: "Basics of Monetary Economics",
    level: "Sprout",
    lessons: 10,
    current_price_usd: 9.0,
    original_price_usd: 9.0,
    students: 5,
    is_soft_skill: false,
    category: "Finance & Economics",
    description: "Foundations of macroeconomic money supply, central banking rules, interest policy, and inflation dynamics.",
    icon: "🏦",
    tagline: "Grasp interest rate policies, central banking, and inflation drivers."
  },
  {
    id: "auditing-basics",
    title: "Introduction to Auditing",
    level: "Sprout",
    lessons: 12,
    current_price_usd: 9.0,
    original_price_usd: 9.0,
    students: 4,
    is_soft_skill: false,
    category: "Finance & Economics",
    description: "Assess and ascertain financial compliance, operational controls, and risk management auditing.",
    icon: "📋",
    tagline: "Verify internal controls and ensure regulatory financial compliance."
  },
  {
    id: "cryptocurrency-bitcoin",
    title: "Introduction to Cryptocurrency & Bitcoin",
    level: "Sprout",
    lessons: 12,
    current_price_usd: 9.0,
    original_price_usd: 9.0,
    students: 4,
    is_soft_skill: false,
    category: "Finance & Economics",
    description: "Gain fundamental knowledge about crypto-tokens, distributed ledger systems, smart contracts, and Bitcoin.",
    icon: "🪙",
    tagline: "Understand blockchain consensus, wallet security, and tokenomics."
  },

  // --- TECHNOLOGY & PROFESSIONAL SKILLS ---
  {
    id: "network-security",
    title: "Network Security",
    level: "Sprout",
    lessons: 13,
    current_price_usd: 19.0,
    original_price_usd: 39.0,
    students: 2,
    is_soft_skill: false,
    category: "Technology",
    description: "Offers protection against threats like Malware, Spyware, Wi-Fi attacks, firewalls, and network encryption.",
    icon: "🛡️",
    tagline: "Fortify network perimeters against modern cyber threats and breaches."
  },
  {
    id: "research-analyst",
    title: "Research Analyst",
    level: "Sprout",
    lessons: 12,
    current_price_usd: 9.0,
    original_price_usd: 19.0,
    students: 5,
    is_soft_skill: false,
    category: "Professional Skills",
    description: "Mastering the fundamentals of market research, data gathering, and company financial modeling to make informed choices.",
    icon: "🔍",
    tagline: "Synthesize raw market data into high-conviction executive insights."
  }
];

// Deduplicate catalog courses by ID ensuring curriculum courses take priority
const catalogMap = new Map<string, CatalogCourse>();
RAW_CATALOG_COURSES.forEach(course => {
  if (!catalogMap.has(course.id)) {
    catalogMap.set(course.id, course);
  } else {
    const existing = catalogMap.get(course.id)!;
    if (!existing.syllabus && course.syllabus) {
      catalogMap.set(course.id, { ...existing, ...course });
    }
  }
});

export const CATALOG_COURSES: CatalogCourse[] = Array.from(catalogMap.values());

/**
 * Ensures every single course has substantive, domain-authentic study notes, key terms, takeaways,
 * frameworks, real-world case studies, and quizzes for ALL of its modules (100X Content Engine).
 */
export function buildComprehensiveCourseMaterials(
  title: string,
  category: string,
  description: string,
  lessonCount: number,
  existingMaterials?: any
) {
  return generate100XCourseMaterials(title, category, description, lessonCount, existingMaterials);
}

/**
 * Returns complete course details + generated or pre-existing study materials with 100X depth.
 */
export function getCourseBySlug(slug: string): any {
  // Normalize slug to handle legacy aliases
  const cleanSlug = (slug || '').toLowerCase().trim();
  const aliasMap: Record<string, string> = {
    'soft-skill-development-iit-kharagpur': 'soft-skill-development',
    'ai-ethics-governance-uchicago': 'ai-ethics-and-governance',
    'critical-thinking-suss': 'critical-thinking-problem-solving',
    'business-storytelling-iimb': 'business-storytelling-for-leaders',
    '21st-century-skills-kne': '21st-century-skills-employability',
    'asynchronous-empathy-techclass': 'asynchronous-empathy-for-remote-teams',
    'emotional-intelligence-msg': 'emotional-intelligence-in-leadership',
    'pace-program': 'pace-career-enhancement-program',
    '80/20 Rule) (pareto-analysis': 'pareto-analysis',
    'MBO) (management-by-objectives': 'management-by-objectives',
    '4 Ps & 7 Ps) (marketing-mix-7ps': 'marketing-mix-7ps'
  };

  const effectiveSlug = aliasMap[cleanSlug] || cleanSlug;

  // 1. Check curriculum dataset
  const curriculumCourse = getCurriculumCourseById(effectiveSlug) || getCurriculumCourseById(cleanSlug);

  // 2. First check if it matches a pre-existing course in softSkillsData
  const staticSoftSkill = softSkillsData.find(c => 
    c.id === effectiveSlug || c.id === cleanSlug || c.title.toLowerCase().includes(effectiveSlug.replace(/-/g, ' '))
  );

  if (staticSoftSkill) {
    const moduleCount = staticSoftSkill.moduleCount || 8;
    const materials = generate100XCourseMaterials(
      staticSoftSkill.title,
      staticSoftSkill.hobby || "Leadership & Cognitive Agility",
      staticSoftSkill.tagline || "",
      moduleCount,
      staticSoftSkill.materials
    );

    return {
      ...staticSoftSkill,
      is_soft_skill: true,
      moduleCount,
      publisher: curriculumCourse?.publisher || 'Verdara Institute of Executive Learning',
      content_developer: curriculumCourse?.content_developer || 'Verdara Instructional Design Faculty',
      target_audience_level: curriculumCourse?.target_audience_level || 'Intermediate / +2 Level',
      syllabus: curriculumCourse?.syllabus,
      materials
    };
  }

  // 3. Find in CATALOG_COURSES
  const catalogItem = CATALOG_COURSES.find(c => 
    c.id === effectiveSlug || c.id === cleanSlug || c.title.toLowerCase().includes(effectiveSlug.replace(/-/g, ' '))
  ) || CATALOG_COURSES[0];

  const lessonCount = catalogItem.lessons || curriculumCourse?.lessons_count || 8;

  // Custom notes if curriculumCourse exists
  const customNotes = curriculumCourse?.syllabus?.map((item, idx) => ({
    title: item.title || `Module ${idx + 1}`,
    definition: item.topics?.join(' • ') || item.theme || catalogItem.description,
    analogy: `Core principle in ${catalogItem.title}: ${item.topics?.[0] || 'Strategic execution'}`,
    terms: item.topics?.slice(0, 5) || [catalogItem.title, "Core Skill", "Strategic Telemetry", "Execution Standard"],
    takeaway: `Master ${item.title || 'this module'} to elevate performance in ${catalogItem.category}.`
  }));

  const flagshipMaterials =
    PHASE2_FLAGSHIP_MATERIALS[effectiveSlug] ||
    PHASE2_FLAGSHIP_MATERIALS[cleanSlug] ||
    PHASE2_FLAGSHIP_MATERIALS[catalogItem.id] ||
    PHASE1_FLAGSHIP_MATERIALS[effectiveSlug] ||
    PHASE1_FLAGSHIP_MATERIALS[cleanSlug] ||
    PHASE1_FLAGSHIP_MATERIALS[catalogItem.id];

  const existingMaterials = {
    notes: customNotes,
    ...(flagshipMaterials || {}),
  };

  const generatedMaterials = generate100XCourseMaterials(
    catalogItem.title,
    catalogItem.category,
    catalogItem.description,
    lessonCount,
    existingMaterials
  );

  return {
    id: catalogItem.id,
    title: catalogItem.title,
    tagline: catalogItem.tagline,
    level: catalogItem.level,
    moduleCount: lessonCount,
    hobby: catalogItem.category,
    icon: catalogItem.icon,
    price: catalogItem.current_price_usd,
    originalPrice: catalogItem.original_price_usd,
    students: catalogItem.students,
    isSoftSkill: catalogItem.is_soft_skill,
    category: catalogItem.category,
    description: catalogItem.description,
    publisher: catalogItem.publisher || curriculumCourse?.publisher || 'Verdara Institute of Executive Learning',
    content_developer: catalogItem.content_developer || curriculumCourse?.content_developer || 'Verdara Senior Instructional Faculty',
    target_audience_level: catalogItem.target_audience_level || curriculumCourse?.target_audience_level || 'Intermediate / +2 Level',
    duration: catalogItem.duration || curriculumCourse?.duration || '8 Modules • 16 Study Hours',
    syllabus: catalogItem.syllabus || curriculumCourse?.syllabus,
    materials: generatedMaterials
  };
}
