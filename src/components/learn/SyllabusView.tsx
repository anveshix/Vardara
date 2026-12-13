import { useState } from 'react';
import { CurriculumCourse, SyllabusTopic } from '../../data/curriculumData';
import { BookOpen, ChevronDown, ChevronUp, UserCheck, Building2, GraduationCap, Clock, Award, BookMarked, CheckCircle } from 'lucide-react';

export default function SyllabusView({ course }: { course: CurriculumCourse }) {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(0);

  const toggleExpand = (index: number) => {
    setExpandedIndex(expandedIndex === index ? null : index);
  };

  return (
    <div className="space-y-3 sm:space-y-4 text-pine font-nunito">
      {/* Course Overview & Metadata Banner */}
      <div className="bg-white p-3 sm:p-4 rounded-xl border border-linden shadow-2xs space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-linden/60">
          <div className="flex items-center gap-2">
            <span className="text-2xl">{course.icon}</span>
            <div>
              <span className={`inline-block text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-md ${
                course.target_audience_level === 'Intermediate / +2 Level' 
                  ? 'bg-wheat text-pine border border-wheat-light' 
                  : 'bg-moss/15 text-moss border border-moss/30'
              }`}>
                {course.target_audience_level}
              </span>
              <p className="text-[11px] text-pine/60 font-semibold mt-0.5">Level: {course.difficulty_level}</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {course.duration && (
              <span className="flex items-center gap-1 text-xs font-bold text-pine bg-parchment px-2.5 py-1 rounded-lg border border-linden">
                <Clock size={13} className="text-moss" /> {course.duration}
              </span>
            )}
            <span className="flex items-center gap-1 text-xs font-bold text-pine bg-parchment px-2.5 py-1 rounded-lg border border-linden">
              <BookOpen size={13} className="text-ember" /> {course.lessons_count} Modules / Lessons
            </span>
            <span className="flex items-center gap-1 text-xs font-bold text-pine bg-parchment px-2.5 py-1 rounded-lg border border-linden">
              <Award size={13} className="text-moss" /> Self-Paced Mastery
            </span>
          </div>
        </div>

        {/* Publisher & Content Developer Attributons */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2 bg-parchment/70 p-2.5 sm:p-3 rounded-xl border border-linden/80">
          <div className="flex items-center gap-2">
            <div className="bg-moss/10 p-1.5 rounded-lg text-moss shrink-0">
              <Building2 size={16} />
            </div>
            <div>
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-moss block">Publisher / Institution</span>
              <p className="font-bold text-xs text-pine">{course.publisher}</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="bg-ember/10 p-1.5 rounded-lg text-ember shrink-0">
              <UserCheck size={16} />
            </div>
            <div>
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-ember block">Content Developer & Faculty</span>
              <p className="font-bold text-xs text-pine">{course.content_developer}</p>
            </div>
          </div>
        </div>

        {/* Course Overview */}
        <div>
          <h3 className="font-caveat text-xl sm:text-2xl text-pine font-bold mb-1 flex items-center gap-1.5">
            <GraduationCap className="text-moss" size={18} /> Course Overview
          </h3>
          <p className="text-xs sm:text-sm leading-relaxed text-pine/90 font-medium bg-white p-3 rounded-xl border border-linden/60 shadow-inner">
            {course.course_overview}
          </p>
        </div>
      </div>

      {/* Syllabus / Lessons Accordion List */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="font-caveat text-xl sm:text-2xl font-bold text-pine flex items-center gap-1.5">
            <BookMarked className="text-moss" size={20} /> Detailed Syllabus & Lesson Breakdown
          </h3>
          <span className="text-[11px] font-bold text-pine/70 bg-white px-2.5 py-0.5 rounded-full border border-linden">
            {course.syllabus.length} {course.syllabus[0]?.week ? 'Weeks' : 'Lessons'} Included
          </span>
        </div>

        <div className="space-y-2">
          {course.syllabus.map((item: SyllabusTopic, idx: number) => {
            const isExpanded = expandedIndex === idx;
            const itemTitle = item.title || item.theme || `Lesson ${item.lesson_number || idx + 1}`;
            
            return (
              <div 
                key={idx}
                className={`bg-white rounded-xl border transition-all overflow-hidden ${
                  isExpanded ? 'border-moss shadow-2xs ring-1 ring-moss/30' : 'border-linden hover:border-moss/50 shadow-2xs'
                }`}
              >
                {/* Accordion Header */}
                <button
                  onClick={() => toggleExpand(idx)}
                  className="w-full p-3 sm:p-3.5 flex items-center justify-between text-left cursor-pointer hover:bg-parchment/40 transition-colors"
                >
                  <div className="flex items-center gap-2.5 pr-2">
                    <span className="w-7 h-7 rounded-lg bg-moss/10 text-moss font-bold text-xs flex items-center justify-center shrink-0">
                      {item.week ? `W${item.week}` : `#${item.lesson_number || idx + 1}`}
                    </span>
                    <div>
                      <h4 className="font-bold text-xs sm:text-sm text-pine leading-snug">
                        {itemTitle}
                      </h4>
                      {item.theme && item.theme !== itemTitle && (
                        <p className="text-[11px] text-moss font-semibold mt-0.5">Theme: {item.theme}</p>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <span className="text-[11px] text-pine/60 font-semibold hidden sm:inline">
                      {isExpanded ? 'Hide' : 'Syllabus'}
                    </span>
                    <div className="p-1 rounded-md bg-parchment text-pine">
                      {isExpanded ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
                    </div>
                  </div>
                </button>

                {/* Expanded Syllabus Content */}
                {isExpanded && (
                  <div className="p-3 sm:p-4 bg-parchment/30 border-t border-linden/60 space-y-3">
                    
                    {/* Topics List */}
                    {item.topics && item.topics.length > 0 && (
                      <div className="space-y-1.5">
                        <span className="text-[10px] font-extrabold uppercase tracking-wider text-pine/70 block">
                          Key Syllabus Topics & Curriculum Components:
                        </span>
                        <ul className="grid grid-cols-1 md:grid-cols-2 gap-1.5">
                          {item.topics.map((topic, tIdx) => (
                            <li key={tIdx} className="flex items-start gap-1.5 bg-white p-2 rounded-lg border border-linden/60 text-xs font-semibold text-pine">
                              <CheckCircle size={13} className="text-moss shrink-0 mt-0.5" />
                              <span>{topic}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {/* Lectures List */}
                    {item.lectures && item.lectures.length > 0 && (
                      <div className="space-y-1.5">
                        <span className="text-[10px] font-extrabold uppercase tracking-wider text-pine/70 block">
                          Lecture Series & Topics ({item.lectures.length} Lectures):
                        </span>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-1.5">
                          {item.lectures.map((lec) => (
                            <div key={lec.number} className="flex items-center gap-2 bg-white p-2 rounded-lg border border-linden/60 text-xs font-bold text-pine">
                              <span className="w-5 h-5 rounded bg-ember/10 text-ember text-[10px] font-black flex items-center justify-center shrink-0">
                                {lec.number}
                              </span>
                              <span>{lec.title}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Readings List */}
                    {item.readings && (
                      <div className="space-y-1.5 pt-1.5 border-t border-linden/50">
                        {item.readings.required && item.readings.required.length > 0 && (
                          <div>
                            <span className="text-[10px] font-extrabold uppercase tracking-wider text-ember">
                              Required Academic Readings:
                            </span>
                            <ul className="list-disc list-inside text-xs font-medium text-pine/90 mt-0.5 space-y-0.5">
                              {item.readings.required.map((req, rIdx) => (
                                <li key={rIdx}>{req}</li>
                              ))}
                            </ul>
                          </div>
                        )}

                        {item.readings.recommended && item.readings.recommended.length > 0 && (
                          <div className="mt-1">
                            <span className="text-[10px] font-extrabold uppercase tracking-wider text-moss">
                              Recommended Extension Readings:
                            </span>
                            <ul className="list-disc list-inside text-xs font-medium text-pine/80 mt-0.5 space-y-0.5">
                              {item.readings.recommended.map((rec, rIdx) => (
                                <li key={rIdx}>{rec}</li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>
                    )}

                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
