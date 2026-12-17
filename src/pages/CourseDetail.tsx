import { useParams, Link } from 'react-router-dom';
import { getCourseBySlug } from '../data/allCourses';
import MaterialsViewer from '../components/learn/MaterialsViewer';
import { ArrowLeft, ArrowRight, BookOpen, Sparkles, Tag } from 'lucide-react';

export default function CourseDetail() {
  const { slug } = useParams();
  const course = slug ? getCourseBySlug(slug) : null;

  if (!course) {
    return (
      <div className="min-h-screen bg-parchment flex items-center justify-center flex-col">
        <h2 className="font-caveat text-5xl text-pine mb-4">Course not found.</h2>
        <Link to="/soft-skills" className="text-moss font-bold hover:underline">Go back to Catalog</Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F7F5F0] flex flex-col font-nunito">
      {/* Compact, Space-Efficient Hero Header */}
      <div className="bg-pine text-white py-2.5 px-3 sm:px-6 shadow-xs border-b border-moss/30 z-10 shrink-0">
        <div className="max-w-7xl mx-auto flex flex-col gap-1.5">
          
          {/* Row 1: Back Button, Icon, Title, Subtitle */}
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 min-w-0">
              <Link 
                to="/soft-skills" 
                className="inline-flex items-center gap-1 text-linden hover:text-white transition-colors font-bold uppercase tracking-wider text-[11px] bg-white/10 hover:bg-white/20 px-2.5 py-1 rounded-lg backdrop-blur-xs shrink-0"
                title="Return to Soft Skills Catalog"
              >
                <ArrowLeft size={13} />
                <span className="hidden sm:inline">Catalog</span>
              </Link>

              <div className="text-xl sm:text-2xl bg-white/10 p-1 rounded-lg border border-white/20 shadow-2xs backdrop-blur-xs shrink-0">
                {course.icon}
              </div>

              <div className="min-w-0 flex items-baseline gap-2">
                <h1 className="font-caveat text-xl sm:text-2xl md:text-3xl font-bold text-white leading-none truncate">
                  {course.title}
                </h1>
                {course.tagline && (
                  <span className="text-xs text-linden/90 italic truncate max-w-xs lg:max-w-md hidden md:inline-block font-medium">
                    "{course.tagline}"
                  </span>
                )}
              </div>
            </div>
            <a href="#materials-content" className="inline-flex min-h-9 shrink-0 items-center gap-1 rounded-lg bg-[#F4A261] px-3 py-2 text-xs font-extrabold text-[#19352D] transition hover:bg-[#F6B179] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
              Start lesson <ArrowRight size={14} />
            </a>
          </div>

          {/* Row 2: Compact Meta Pills Bar */}
          <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
            <span className="inline-flex items-center gap-1 bg-moss/90 text-white px-2 py-0.5 rounded-md font-bold shadow-2xs">
              <Sparkles size={11} /> Level: {course.level}
            </span>

            <span className="inline-flex items-center gap-1 bg-white/10 border border-white/20 text-white px-2 py-0.5 rounded-md font-bold">
              <BookOpen size={11} /> {course.moduleCount} Lessons
            </span>

            {course.category && (
              <span className="inline-flex items-center gap-1 bg-white/10 border border-white/20 text-linden px-2 py-0.5 rounded-md font-bold">
                <Tag size={11} /> {course.category}
              </span>
            )}

            {course.isSoftSkill && (
              <span className="bg-ember/90 text-white px-2 py-0.5 rounded-md font-extrabold uppercase tracking-wider text-[10px]">
                🌱 Soft Skill
              </span>
            )}

            {course.publisher && (
              <span className="bg-white/10 text-linden px-2 py-0.5 rounded-md font-semibold truncate max-w-[180px] hidden lg:inline-block">
                Pub: <strong className="text-white">{course.publisher}</strong>
              </span>
            )}

            {course.target_audience_level && (
              <span className="bg-wheat/20 text-wheat px-2 py-0.5 rounded-md font-bold text-[10px] uppercase hidden xl:inline-block">
                {course.target_audience_level}
              </span>
            )}
          </div>

        </div>
      </div>

      {/* Main Learning Content Section - Fills available height */}
      <div className="flex-1 w-full max-w-7xl mx-auto p-2 sm:p-4 flex flex-col">
        <MaterialsViewer 
          materials={course.materials} 
          file={null} 
          courseInfo={{
            title: course.title,
            level: course.level,
            hobby: course.hobby,
            slug: course.id,
            moduleCount: course.moduleCount,
            publisher: course.publisher,
            content_developer: course.content_developer,
            category: course.category
          }}
        />
      </div>
    </div>
  );
}
