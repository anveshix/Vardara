import { motion } from 'motion/react';
import { ArrowDown, ArrowRight, ArrowUpRight, BookOpen, Check, Leaf, Sparkles, WandSparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { CATALOG_COURSES } from '../data/allCourses';
import seedSproutBloomImage from '../assets/seed-sprout-bloom.png';

const journeys = [
  { age: '13–15', name: 'Foundation', stage: 'Seed' },
  { age: '16–18', name: 'Launch', stage: 'Sprout' },
  { age: '19–22', name: 'Campus to Career', stage: 'Grow' },
  { age: '23–25', name: 'Pro-Edge', stage: 'Bloom' },
];

const featured = CATALOG_COURSES.filter((course) =>
  ['emotional-intelligence-self-awareness', 'sales-negotiation-ethical-persuasion', 'ai-literacy-prompt-mastery'].includes(course.id),
).slice(0, 3);

const featuredAccents = [
  'from-[#D8F3DC] to-[#F1FAEE]',
  'from-[#FFE8D6] to-[#FFF7ED]',
  'from-[#DDE7FF] to-[#F4F6FF]',
];

export default function LandingPage() {
  const lessonCount = CATALOG_COURSES.reduce((total, course) => total + course.lessons, 0);

  return (
    <div className="relative isolate overflow-hidden bg-[#F8F7F2] text-pine">
      {/* Hero */}
      <section className="relative overflow-hidden bg-[#F8F7F2] text-pine">
        <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-28 h-[31rem] w-[31rem] rounded-full bg-[#D8F3DC]/50 blur-3xl" />
        <div aria-hidden="true" className="pointer-events-none absolute bottom-0 left-0 h-48 w-full bg-gradient-to-t from-white/50 to-transparent" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-8 px-5 pb-12 pt-12 sm:px-8 sm:pb-16 sm:pt-16 lg:min-h-[510px] lg:grid-cols-[.9fr_1.1fr] lg:gap-10 lg:px-10">
          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55 }}>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#347456]/15 bg-white/80 px-3.5 py-2 text-xs font-bold tracking-wide text-[#347456] shadow-sm">
              <Sparkles size={14} /> A practical growth platform for ages 13–25
            </div>
            <h1 className="max-w-2xl text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl lg:text-[3.8rem]">
              Grow the skills that make <span className="text-[#2D8A5D]">everything else</span> possible.
            </h1>
            <p className="mt-6 max-w-xl text-base leading-7 text-pine/75 sm:text-lg">
              Like a seed becoming a strong plant, build people skills, money sense, leadership and AI-era judgment one practical step at a time.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link to="/soft-skills" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#2D6A4F] px-5 py-3 font-extrabold text-white shadow-lg shadow-[#123C32]/15 transition hover:-translate-y-0.5 hover:bg-[#245840] focus:outline-none focus:ring-2 focus:ring-[#2D6A4F] focus:ring-offset-2">
                Explore the course library <ArrowRight size={17} />
              </Link>
              <Link to="/create" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-[#2D6A4F]/20 bg-white/80 px-5 py-3 font-bold text-[#245840] transition hover:bg-white focus:outline-none focus:ring-2 focus:ring-[#2D6A4F]">
                <WandSparkles size={17} /> Open the learning studio
              </Link>
            </div>
            <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-semibold text-pine/65">
              <span className="inline-flex items-center gap-1.5"><Check size={15} className="text-[#2D8A5D]" /> Practical, not just theory</span>
              <span className="inline-flex items-center gap-1.5"><Check size={15} className="text-[#2D8A5D]" /> Learn at your own pace</span>
            </div>
          </motion.div>

          <motion.figure initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6, delay: 0.12 }} className="relative mx-auto w-full max-w-[690px]">
            <div className="absolute -inset-4 rounded-[2rem] bg-[#95D5B2]/25 blur-2xl" />
            <div className="relative overflow-hidden rounded-[1.5rem] border border-[#E6E8DF] bg-white shadow-xl shadow-[#123C32]/10">
              <img src={seedSproutBloomImage} alt="Four stages of growth: a seed, a sprout, a young plant and a thriving leafy plant" className="block h-auto w-full" fetchPriority="high" />
              <figcaption className="grid grid-cols-4 border-t border-[#E6E8DF] bg-white px-2 py-3 sm:px-4 sm:py-4">
                {journeys.map((step, index) => (
                  <div key={step.name} className={`text-center ${index > 0 ? 'border-l border-[#E6E8DF]' : ''}`}>
                    <p className="text-[10px] font-black uppercase tracking-[.12em] text-[#548C70] sm:text-xs">{step.stage}</p>
                    <p className="mt-1 text-[10px] font-extrabold leading-tight text-pine sm:text-xs">{step.name}</p>
                    <p className="mt-1 text-[9px] font-semibold text-pine/55 sm:text-[11px]">{step.age}</p>
                  </div>
                ))}
              </figcaption>
            </div>
            <span className="absolute -bottom-3 right-5 rounded-full border border-[#D7E8D8] bg-white px-3 py-1.5 text-[10px] font-extrabold text-[#347456] shadow-md sm:right-8 sm:text-xs"><Leaf size={13} className="mr-1 inline" /> Seed → Sprout → Bloom</span>
          </motion.figure>
        </div>
      </section>

      {/* Credible scale + pathway */}
      <section className="mx-auto max-w-7xl px-5 pt-9 sm:px-8 lg:px-10">
        <div className="grid grid-cols-2 gap-3 rounded-2xl border border-[#E6E8DF] bg-white p-4 shadow-sm sm:grid-cols-4 sm:p-5">
          <div className="px-2 py-2"><p className="text-2xl font-black tracking-tight sm:text-3xl">{CATALOG_COURSES.length}+</p><p className="mt-1 text-xs font-semibold text-pine/60 sm:text-sm">courses & skill paths</p></div>
          <div className="border-l border-[#E6E8DF] px-3 py-2 sm:px-5"><p className="text-2xl font-black tracking-tight sm:text-3xl">{lessonCount}+</p><p className="mt-1 text-xs font-semibold text-pine/60 sm:text-sm">guided lessons</p></div>
          <div className="border-t border-[#E6E8DF] px-2 py-3 sm:border-l sm:border-t-0 sm:px-5 sm:py-2"><p className="text-2xl font-black tracking-tight sm:text-3xl">4</p><p className="mt-1 text-xs font-semibold text-pine/60 sm:text-sm">age-aware stages</p></div>
          <div className="border-l border-t border-[#E6E8DF] px-3 py-3 sm:px-5 sm:py-2"><p className="text-2xl font-black tracking-tight sm:text-3xl">AI-era</p><p className="mt-1 text-xs font-semibold text-pine/60 sm:text-sm">skills for a changing world</p></div>
        </div>
      </section>

      {/* Featured courses */}
      <section className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-16 lg:px-10">
        <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[.18em] text-[#548C70]">Start where you are</p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">Skills for the world you’re stepping into.</h2>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-pine/65 sm:text-base">Choose a real challenge. Build a repeatable skill. Practice it beyond the screen.</p>
          </div>
          <Link to="/soft-skills" className="inline-flex items-center gap-1.5 rounded-lg px-2 py-2 text-sm font-extrabold text-[#2D6A4F] hover:bg-[#EAF2E9]">Browse all courses <ArrowUpRight size={17} /></Link>
        </div>

        {featured.length > 0 ? (
          <div className="grid gap-4 md:grid-cols-3">
            {featured.map((course, index) => (
              <Link key={course.id} to={`/soft-skills/${course.id}`} className={`group flex min-h-56 flex-col rounded-2xl border border-[#E6E8DF] bg-gradient-to-br ${featuredAccents[index % featuredAccents.length]} p-5 transition hover:-translate-y-1 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-[#2D6A4F] sm:p-6`}>
                <div className="flex items-start justify-between gap-3">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-white/75 text-2xl shadow-sm" aria-hidden="true">{course.icon}</span>
                  <span className="rounded-full bg-white/70 px-3 py-1 text-[11px] font-extrabold text-pine/65">{course.lessons} lessons</span>
                </div>
                <h3 className="mt-5 text-xl font-extrabold leading-snug tracking-tight group-hover:text-[#2D6A4F]">{course.title}</h3>
                <p className="mt-2 line-clamp-2 text-sm leading-6 text-pine/65">{course.description}</p>
                <span className="mt-auto inline-flex items-center gap-1 pt-5 text-sm font-extrabold text-[#2D6A4F]">Explore course <ArrowRight size={15} className="transition group-hover:translate-x-1" /></span>
              </Link>
            ))}
          </div>
        ) : (
          <Link to="/soft-skills" className="flex items-center justify-between rounded-2xl border border-[#E6E8DF] bg-white p-6 font-bold hover:border-[#52B788]">Explore the full course library <ArrowRight size={18} /></Link>
        )}
      </section>

      {/* Simple next step */}
      <section className="mx-auto mb-12 w-[calc(100%-2.5rem)] max-w-7xl overflow-hidden rounded-[1.75rem] bg-[#EAF2E9] px-6 py-8 sm:mb-16 sm:px-10 sm:py-10 lg:w-[calc(100%-5rem)]">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-[.16em] text-[#548C70]"><BookOpen size={15} /> Your next 10 minutes</div>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight sm:text-3xl">Pick one skill. Take one small step.</h2>
            <p className="mt-2 text-sm leading-6 text-pine/65">Start with a lesson today; come back to your studio whenever you’re ready to make something.</p>
          </div>
          <div className="flex w-full flex-col gap-2 sm:w-auto sm:min-w-56">
            <Link to="/soft-skills" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-[#2D6A4F] px-5 py-3 text-sm font-extrabold text-white transition hover:bg-[#245840]">Find my first course <ArrowRight size={16} /></Link>
            <Link to="/create" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-5 py-2 text-sm font-bold text-[#2D6A4F] transition hover:bg-white/70">Explore learning tools <ArrowDown size={15} /></Link>
          </div>
        </div>
      </section>
    </div>
  );
}
