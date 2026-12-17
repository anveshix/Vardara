import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Leaf, Plus, Sprout } from 'lucide-react';
import { CATALOG_COURSES } from '../data/allCourses';
import { getAllProgress } from '../utils/courseProgress';

export default function LearnPage() {
  const progressByCourse = getAllProgress();
  const learningCourses = Object.values(progressByCourse)
    .map((progress) => {
      const course = CATALOG_COURSES.find((item) => item.id === progress.courseId);
      return course ? { course, progress } : null;
    })
    .filter((entry): entry is NonNullable<typeof entry> => Boolean(entry))
    .sort((a, b) => b.progress.activeLessonId - a.progress.activeLessonId);

  return (
    <div className="min-h-[calc(100vh-7rem)] bg-parchment px-4 py-8 sm:px-6 sm:py-12">
      <div className="mx-auto max-w-5xl">
        <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="flex items-center gap-2 text-sm font-bold text-moss"><Sprout size={17} /> Your learning space</p>
            <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-pine sm:text-4xl">Your courses</h1>
            <p className="mt-2 max-w-xl text-sm leading-6 text-pine/70">Pick up where you left off or choose a new skill to grow.</p>
          </div>
          <Link to="/soft-skills" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-pine px-4 py-2.5 text-sm font-extrabold text-white transition hover:bg-moss focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine">
            <Plus size={17} /> Find a course
          </Link>
        </header>

        {learningCourses.length === 0 ? (
          <section className="mt-8 rounded-3xl border border-linden bg-white px-6 py-12 text-center shadow-sm sm:px-12">
            <div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-linden/60 text-pine"><Leaf size={27} /></div>
            <h2 className="mt-5 text-2xl font-extrabold tracking-tight text-pine">Your first course is waiting</h2>
            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-pine/70">Explore the library, choose a skill that matters to you, and start with its first lesson. Your progress will appear here.</p>
            <Link to="/soft-skills" className="mt-6 inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-ember px-5 py-2.5 text-sm font-extrabold text-white transition hover:bg-[#D65E43]">
              Explore courses <ArrowRight size={16} />
            </Link>
            <p className="mt-4 text-xs text-pine/55">You can browse and learn without signing in. Sign in when you want to sync progress.</p>
          </section>
        ) : (
          <section className="mt-8">
            <div className="mb-4 flex items-center justify-between gap-3">
              <h2 className="text-lg font-extrabold text-pine">Continue learning</h2>
              <span className="text-xs font-semibold text-pine/60">{learningCourses.length} {learningCourses.length === 1 ? 'course' : 'courses'} started</span>
            </div>
            <div className="grid gap-3 md:grid-cols-2">
              {learningCourses.map(({ course, progress }) => {
                const passed = progress.quizPassedLessons.length;
                const percent = Math.min(100, Math.round((passed / Math.max(course.lessons, 1)) * 100));
                const lesson = Math.min(Math.max(progress.activeLessonId || 1, 1), course.lessons);
                return (
                  <article key={course.id} className="rounded-2xl border border-linden bg-white p-5 shadow-sm">
                    <div className="flex items-start gap-3">
                      <span aria-hidden="true" className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-linden/50 text-2xl">{course.icon}</span>
                      <div className="min-w-0 flex-1">
                        <h3 className="text-base font-extrabold leading-snug text-pine">{course.title}</h3>
                        <p className="mt-1 text-xs font-semibold text-pine/60">Lesson {lesson} of {course.lessons} · {passed} passed</p>
                      </div>
                    </div>
                    <div className="mt-4" aria-label={`${percent}% course progress`}>
                      <div className="mb-1.5 flex justify-between text-[11px] font-bold text-pine/65"><span>Quiz progress</span><span>{percent}%</span></div>
                      <div className="h-2 overflow-hidden rounded-full bg-parchment"><div className="h-full rounded-full bg-moss transition-[width]" style={{ width: `${percent}%` }} /></div>
                    </div>
                    <Link to={`/soft-skills/${course.id}`} className="mt-4 inline-flex min-h-10 w-full items-center justify-center gap-2 rounded-xl bg-pine px-4 py-2 text-sm font-extrabold text-white transition hover:bg-moss">
                      <BookOpen size={16} /> Continue course <ArrowRight size={15} />
                    </Link>
                  </article>
                );
              })}
            </div>
            <p className="mt-4 text-xs text-pine/55">Progress is saved on this device. Sign in to sync it across devices.</p>
          </section>
        )}
      </div>
    </div>
  );
}
