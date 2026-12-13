export interface EducationalQuote {
  text: string;
  author: string;
  role?: string;
  region: 'Indian' | 'International';
}

export const EDUCATIONAL_QUOTES: EducationalQuote[] = [
  // --- EMINENT INDIAN EDUCATORS & LEADERS ---
  {
    text: "Learning gives creativity, creativity leads to thinking, thinking provides knowledge, knowledge makes you great.",
    author: "Dr. A.P.J. Abdul Kalam",
    role: "Scientist & 11th President of India",
    region: "Indian"
  },
  {
    text: "Education is the manifestation of the perfection already in man.",
    author: "Swami Vivekananda",
    role: "Spiritual Leader & Reformer",
    region: "Indian"
  },
  {
    text: "The highest education is that which does not merely give us information but makes our life in harmony with all existence.",
    author: "Rabindranath Tagore",
    role: "Nobel Laureate & Educator",
    region: "Indian"
  },
  {
    text: "True teachers are those who help us think for ourselves.",
    author: "Dr. Sarvepalli Radhakrishnan",
    role: "Philosopher & 2nd President of India",
    region: "Indian"
  },
  {
    text: "Live as if you were to die tomorrow. Learn as if you were to live forever.",
    author: "Mahatma Gandhi",
    role: "Father of the Nation",
    region: "Indian"
  },
  {
    text: "Awake, arise and educate, smash traditions — liberate.",
    author: "Savitribai Phule",
    role: "Pioneer Indian Social Reformer & Educator",
    region: "Indian"
  },
  {
    text: "Cultivation of mind should be the ultimate aim of human existence.",
    author: "Dr. B.R. Ambedkar",
    role: "Jurist, Reformer & Chief Architect of Indian Constitution",
    region: "Indian"
  },
  {
    text: "Real education enhances the dignity of a human being and increases his self-respect.",
    author: "Dr. A.P.J. Abdul Kalam",
    role: "Visionary Leader",
    region: "Indian"
  },

  // --- INTERNATIONAL FIGURES & PHILOSOPHERS ---
  {
    text: "Education is the most powerful weapon which you can use to change the world.",
    author: "Nelson Mandela",
    role: "Former President of South Africa & Nobel Laureate",
    region: "International"
  },
  {
    text: "Education is not the learning of facts, but the training of the mind to think.",
    author: "Albert Einstein",
    role: "Theoretical Physicist & Nobel Laureate",
    region: "International"
  },
  {
    text: "Education is not preparation for life; education is life itself.",
    author: "John Dewey",
    role: "Educational Reformer & Philosopher",
    region: "International"
  },
  {
    text: "One child, one teacher, one book, one pen can change the world.",
    author: "Malala Yousafzai",
    role: "Nobel Peace Prize Winner & Activist",
    region: "International"
  },
  {
    text: "The roots of education are bitter, but the fruit is sweet.",
    author: "Aristotle",
    role: "Ancient Greek Philosopher",
    region: "International"
  },
  {
    text: "An investment in knowledge pays the best interest.",
    author: "Benjamin Franklin",
    role: "Polymath & Founding Father",
    region: "International"
  },
  {
    text: "Knowledge is power. Information is liberating. Education is the premise of progress, in every society.",
    author: "Kofi Annan",
    role: "Former UN Secretary-General & Nobel Laureate",
    region: "International"
  },
  {
    text: "By three methods we may learn wisdom: First, by reflection, which is noblest; Second, by imitation, which is easiest; and third by experience, which is the bitterest.",
    author: "Confucius",
    role: "Ancient Teacher & Philosopher",
    region: "International"
  },
  {
    text: "The mind is not a vessel to be filled, but a fire to be kindled.",
    author: "Plutarch",
    role: "Historian & Essayist",
    region: "International"
  }
];

export function getRandomQuote(): EducationalQuote {
  const randomIndex = Math.floor(Math.random() * EDUCATIONAL_QUOTES.length);
  return EDUCATIONAL_QUOTES[randomIndex];
}
