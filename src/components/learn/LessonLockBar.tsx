import React, { useState } from 'react';
import { Lock, Unlock, CheckCircle2, Award, Sparkles, AlertCircle } from 'lucide-react';
import { CourseProgressData } from '../../utils/courseProgress';
import { motion, AnimatePresence } from 'motion/react';

interface LessonLockBarProps {
  courseId: string;
  moduleCount: number;
  notes: any[];
  syllabus?: any[];
  activeLessonId: number;
  onSelectLesson: (lessonId: number) => void;
  progress: CourseProgressData;
}

export default function LessonLockBar({
  courseId,
  moduleCount,
  notes,
  syllabus,
  activeLessonId,
  onSelectLesson,
  progress
}: LessonLockBarProps) {
  const [lockedNotice, setLockedNotice] = useState<string | null>(null);

  const totalLessons = Math.max(moduleCount || 1, notes?.length || 1);
  const completedCount = progress.completedLessons.length;
  const passedCount = progress.quizPassedLessons.length;
  const progressPercent = Math.round((passedCount / totalLessons) * 100);

  const handlePillClick = (lessonId: number) => {
    if (lessonId === 1) {
      onSelectLesson(1);
      setLockedNotice(null);
      return;
    }

    // Lesson N is unlocked only if Lesson N-1 was completed & passed
    const prevId = lessonId - 1;
    const isPrevCompleted = progress.completedLessons.includes(prevId);
    const isPrevPassed = progress.quizPassedLessons.includes(prevId);

    if (isPrevCompleted && isPrevPassed) {
      onSelectLesson(lessonId);
      setLockedNotice(null);
    } else {
      const prevTitle = notes?.[prevId - 1]?.title || syllabus?.[prevId - 1]?.title || `Lesson ${prevId}`;
      setLockedNotice(
        `🔒 Lesson ${lessonId} is strictly locked. You must complete ${prevTitle} and pass its end-of-lesson assessment quiz before unlocking!`
      );
    }
  };

  return (
    <div className="bg-white p-3 rounded-xl border border-linden shadow-2xs space-y-2 font-nunito mb-3">
      {/* Top Header Row: Progress Summary */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-linden/60 pb-2 text-xs">
        <div className="flex items-center gap-2">
          <span className="bg-pine text-white p-1 rounded-md">
            <Sparkles size={14} />
          </span>
          <div>
            <h4 className="font-extrabold text-pine leading-none text-xs sm:text-sm">
              Course Phased Progression
            </h4>
            <p className="text-[10px] text-pine/70 font-semibold mt-0.5">
              Sequential lock active • Complete lessons & pass quizzes to advance
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 text-xs font-bold text-pine bg-parchment px-2.5 py-1 rounded-lg border border-linden">
            <Award size={13} className="text-moss" />
            <span>{passedCount} / {totalLessons} Passed</span>
            <span className="text-moss">({progressPercent}%)</span>
          </div>

          <div className="w-24 sm:w-32 h-2.5 bg-parchment rounded-full overflow-hidden border border-linden">
            <div 
              className="h-full bg-moss transition-all duration-300" 
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>
      </div>

      {/* Locked Notice Banner */}
      <AnimatePresence>
        {lockedNotice && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="bg-amber-50 border border-amber-300 text-amber-900 p-2.5 rounded-lg text-xs font-bold flex items-center justify-between gap-2"
          >
            <div className="flex items-center gap-1.5">
              <AlertCircle size={15} className="text-amber-600 shrink-0" />
              <span>{lockedNotice}</span>
            </div>
            <button 
              onClick={() => setLockedNotice(null)}
              className="text-[10px] uppercase font-black bg-amber-200 hover:bg-amber-300 px-2 py-0.5 rounded cursor-pointer"
            >
              Dismiss
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Lesson Selection Pills */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-thin">
        {Array.from({ length: totalLessons }, (_, index) => {
          const lessonId = index + 1;
          const isUnlocked = lessonId === 1 || (progress.completedLessons.includes(lessonId - 1) && progress.quizPassedLessons.includes(lessonId - 1));
          const isCompleted = progress.completedLessons.includes(lessonId);
          const isPassed = progress.quizPassedLessons.includes(lessonId);
          const isActive = lessonId === activeLessonId;

          const lessonNote = notes?.[index];
          const lessonTitle = lessonNote?.title ? lessonNote.title.replace(/^Module \d+:\s*/i, '') : `Lesson ${lessonId}`;

          return (
            <button
              key={lessonId}
              type="button"
              onClick={() => handlePillClick(lessonId)}
              className={`shrink-0 px-2.5 py-1 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 border cursor-pointer ${
                isActive
                  ? 'bg-pine text-white border-pine shadow-2xs ring-1 ring-moss'
                  : isPassed
                  ? 'bg-moss/15 text-pine border-moss/50 hover:bg-moss/20'
                  : isUnlocked
                  ? 'bg-white text-pine border-linden hover:border-moss'
                  : 'bg-gray-100 text-gray-400 border-gray-200 opacity-70 cursor-not-allowed'
              }`}
              title={
                isUnlocked
                  ? `Lesson ${lessonId}: ${lessonTitle}`
                  : `🔒 Lesson ${lessonId} is locked. Complete Lesson ${lessonId - 1} and pass quiz to unlock.`
              }
            >
              {isPassed ? (
                <CheckCircle2 size={13} className="text-moss shrink-0" />
              ) : isUnlocked ? (
                <Unlock size={13} className={isActive ? 'text-wheat' : 'text-moss'} />
              ) : (
                <Lock size={13} className="text-gray-400 shrink-0" />
              )}

              <span className="truncate max-w-[120px] sm:max-w-[160px]">
                {lessonId}. {lessonTitle}
              </span>

              {!isUnlocked && (
                <span className="text-[9px] font-black uppercase px-1 py-0.2 bg-gray-200 text-gray-600 rounded">
                  Locked
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
