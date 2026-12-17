import { lazy, Suspense, useState, useMemo, useEffect, useCallback } from 'react';
import { FileArchive, FileType2, Presentation, FileText, FileJson, FileCode, Loader2 } from 'lucide-react';
import NotesView from './NotesView';
import FlashCards from './FlashCards';
import AdaptiveQuiz from './AdaptiveQuiz';
import ChatTutor from './ChatTutor';
import LessonLockBar from './LessonLockBar';
import { getCurriculumCourseById } from '../../data/curriculumData';
import { downloadMarkdown, downloadJson, exportPPTX, exportDOCX, exportPDF, downloadAllAsZip } from '../../utils/downloadHelper';
import {
  getCourseProgress,
  markLessonQuizPassed,
  saveCourseProgress,
  CourseProgressData,
} from '../../utils/courseProgress';
import { useAuth } from '../../contexts/AuthContext';
import { fetchCloudCourseProgress, saveCloudCourseProgress } from '../../utils/cloudSync';
import type { CourseInfo, LearningMaterials, TutorContext } from '../../types/curriculum';

// Lazy-load heavy interactive tabs to keep initial bundle lean
const MindMapView = lazy(() => import('./MindMapView'));
const SlideViewer = lazy(() => import('./SlideViewer'));
const SyllabusView = lazy(() => import('./SyllabusView'));
const BlueprintView = lazy(() => import('./BlueprintView'));
const CertificateModal = lazy(() => import('./CertificateModal'));
const WorksheetGenerator = lazy(() => import('./WorksheetGenerator'));
const LessonPlanner = lazy(() => import('./LessonPlanner'));

function TabFallback({ label }: { label: string }) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[320px] gap-2 text-pine/70 font-nunito">
      <Loader2 size={24} className="animate-spin text-moss" />
      <span className="text-xs font-bold">Loading {label}...</span>
    </div>
  );
}

export default function MaterialsViewer({
  materials,
  courseInfo,
}: {
  materials: LearningMaterials;
  file: File | null;
  courseInfo?: CourseInfo;
}) {
  const { user, authReady } = useAuth();
  const courseId = useMemo(() => {
    return courseInfo?.slug || courseInfo?.id || 'verdara-course';
  }, [courseInfo]);

  const [progress, setProgress] = useState<CourseProgressData>(() => getCourseProgress(courseId));
  const [activeLessonId, setActiveLessonId] = useState<number>(() => getCourseProgress(courseId).activeLessonId || 1);
  const [showCertificateModal, setShowCertificateModal] = useState<boolean>(false);
  const [tutorPrefill, setTutorPrefill] = useState<string>('');
  const totalModules = courseInfo?.moduleCount || materials?.notes?.length || 8;

  // Load and merge cloud progress on course change or sign-in
  useEffect(() => {
    const local = getCourseProgress(courseId);
    setProgress(local);
    setActiveLessonId(Math.min(totalModules, Math.max(1, local.activeLessonId || 1)));

    if (!authReady || !user?.emailVerified) return;
    let active = true;
    fetchCloudCourseProgress(user.uid, courseId)
      .then((cloud) => {
        if (!active || !cloud) return;
        const mergedScores: Record<number, number> = { ...local.scores };
        for (const [k, v] of Object.entries(cloud.scores)) {
          const numKey = Number(k);
          mergedScores[numKey] = Math.max(mergedScores[numKey] || 0, Number(v));
        }
        const merged: CourseProgressData = {
          courseId,
          completedLessons: Array.from(new Set([...local.completedLessons, ...cloud.completedLessons])),
          quizPassedLessons: Array.from(new Set([...local.quizPassedLessons, ...cloud.quizPassedLessons])),
          scores: mergedScores,
          activeLessonId: Math.max(local.activeLessonId, cloud.activeLessonId),
        };
        saveCourseProgress(merged);
        setProgress(merged);
        setActiveLessonId(Math.min(totalModules, Math.max(1, merged.activeLessonId || 1)));
      })
      .catch((err) => {
        console.error('Cloud progress load failed:', err);
      });

    return () => {
      active = false;
    };
  }, [courseId, authReady, user?.uid, user?.emailVerified, totalModules]);

  const persistActiveLesson = useCallback((lessonId: number) => {
    setActiveLessonId(lessonId);
    const updated = { ...getCourseProgress(courseId), activeLessonId: lessonId };
    saveCourseProgress(updated);
    setProgress(updated);
    if (authReady && user?.emailVerified) {
      saveCloudCourseProgress(user.uid, updated).catch((err) => console.error('Cloud active lesson sync failed:', err));
    }
  }, [courseId, authReady, user?.uid, user?.emailVerified]);

  const handleQuizPassed = useCallback(
    (lessonId: number, scorePercentage: number) => {
      const updated = markLessonQuizPassed(courseId, lessonId, scorePercentage, totalModules);
      setProgress(updated);
      if (authReady && user?.emailVerified) {
        saveCloudCourseProgress(user.uid, updated).catch((err) => {
          console.error('Cloud quiz pass sync failed:', err);
        });
      }
    },
    [courseId, authReady, user?.uid, user?.emailVerified, totalModules]
  );

  const handleNextLesson = useCallback(() => {
    persistActiveLesson(Math.min(activeLessonId + 1, totalModules));
    setActiveTab('notes');
  }, [persistActiveLesson, activeLessonId, totalModules]);

  const curriculumCourse = useMemo(() => {
    if (courseInfo?.slug) {
      return getCurriculumCourseById(courseInfo.slug);
    }
    return null;
  }, [courseInfo]);

  const [activeTab, setActiveTab] = useState('notes');

  const primaryTabs = [
    { id: 'notes', label: 'Lesson notes', icon: '📝' },
    { id: 'quiz', label: 'Practice quiz', icon: '🧠' },
    { id: 'flashcards', label: 'Flashcards', icon: '🃏' },
    { id: 'mindmap', label: 'Mind map', icon: '🗺️' },
    { id: 'tutor', label: 'Ask tutor', icon: '🤖' },
  ];
  const resourceTabs = [
    ...(curriculumCourse ? [{ id: 'syllabus', label: 'Course plan' }] : []),
    { id: 'slides', label: 'Slides' },
    { id: 'blueprint', label: 'Blueprint' },
    { id: 'worksheet', label: 'Practice worksheet' },
    { id: 'planner', label: 'Lesson plan' },
  ];

  const handleAskTutor = useCallback((term: string) => {
    setTutorPrefill(term);
    setActiveTab('tutor');
  }, []);

  const clearTutorPrefill = useCallback(() => setTutorPrefill(''), []);

  const currentLessonQuiz = useMemo(() => {
    if (!materials?.quiz) return [];
    const lessonQuestions = materials.quiz.filter((q) => q.lessonId === activeLessonId);
    if (lessonQuestions.length > 0) return lessonQuestions;

    const startIdx = (activeLessonId - 1) * 2;
    const sliced = materials.quiz.slice(startIdx, startIdx + 2);
    return sliced.length > 0 ? sliced : materials.quiz.slice(0, 3);
  }, [materials?.quiz, activeLessonId]);

  const tutorContext: TutorContext = useMemo(() => {
    const activeNote = materials?.notes?.[activeLessonId - 1] || materials?.notes?.[0];
    const summaryChunks = (materials?.notes || [])
      .slice(0, 4)
      .map((n) => `${n.title}: ${n.definition}`)
      .join('\n');

    return {
      courseTitle: courseInfo?.title || 'Verdara Learning Notebook',
      lessonTitle: activeNote?.title || `Lesson ${activeLessonId}`,
      summary: summaryChunks.slice(0, 4000),
    };
  }, [courseInfo?.title, materials?.notes, activeLessonId]);

  const isCourseCompleted =
    progress.quizPassedLessons.length >= totalModules || progress.quizPassedLessons.includes(totalModules);

  return (
    <div className="flex flex-col h-full font-nunito">
      <LessonLockBar
        courseId={courseId}
        moduleCount={totalModules}
        notes={materials?.notes || []}
        syllabus={curriculumCourse?.syllabus || []}
        activeLessonId={activeLessonId}
        onSelectLesson={persistActiveLesson}
        progress={progress}
      />

      {/* Tabs & Export Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-2 border-b border-linden/80 pb-2">
        <div role="tablist" aria-label="Lesson materials" className="flex min-w-0 gap-1 overflow-x-auto pb-1">
          {primaryTabs.map((tab) => (
            <button
              key={tab.id}
              id={`tab-${tab.id}`}
              role="tab"
              aria-selected={activeTab === tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`shrink-0 px-2.5 py-1.5 rounded-lg font-bold text-xs flex items-center gap-1 transition-all cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-moss ${
                activeTab === tab.id ? 'bg-moss text-white shadow-2xs' : 'bg-parchment/70 text-pine hover:bg-linden/50'
              }`}
            >
              <span aria-hidden="true" className="text-xs">{tab.icon}</span> <span>{tab.label}</span>
            </button>
          ))}
          <label className="sr-only" htmlFor="more-study-tools">More study tools</label>
          <select
            id="more-study-tools"
            aria-label="More study tools"
            value={resourceTabs.some((tab) => tab.id === activeTab) ? activeTab : ''}
            onChange={(event) => event.target.value && setActiveTab(event.target.value)}
            className="shrink-0 rounded-lg border border-linden bg-white px-2.5 py-1.5 text-xs font-bold text-pine focus-visible:outline focus-visible:outline-2 focus-visible:outline-moss"
          >
            <option value="">More tools…</option>
            {resourceTabs.map((tab) => <option key={tab.id} value={tab.id}>{tab.label}</option>)}
          </select>
        </div>
        <details className="relative shrink-0">
          <summary className="cursor-pointer list-none rounded-lg border border-linden bg-white px-3 py-1.5 text-xs font-bold text-pine hover:bg-parchment focus-visible:outline focus-visible:outline-2 focus-visible:outline-moss">Download</summary>
          <div className="absolute right-0 top-full z-30 mt-1 flex min-w-36 flex-col gap-1 rounded-xl border border-linden bg-white p-2 shadow-lg">

          <button
            type="button"
            onClick={() => downloadMarkdown(materials)}
            className="flex items-center gap-1 px-2 py-0.5 bg-wheat/30 text-pine font-bold text-[11px] rounded-md hover:bg-wheat transition-colors cursor-pointer"
            title="Download Markdown"
          >
            <FileCode size={11} /> MD
          </button>

          <button
            type="button"
            onClick={() => downloadJson(materials)}
            className="flex items-center gap-1 px-2 py-0.5 bg-wheat/30 text-pine font-bold text-[11px] rounded-md hover:bg-wheat transition-colors cursor-pointer"
            title="Download JSON"
          >
            <FileJson size={11} /> JSON
          </button>

          <button
            type="button"
            onClick={() => exportDOCX(materials)}
            className="flex items-center gap-1 px-2 py-0.5 bg-linden/50 text-pine font-bold text-[11px] rounded-md hover:bg-linden transition-colors cursor-pointer"
            title="Download DOCX"
          >
            <FileText size={11} /> DOCX
          </button>

          <button
            type="button"
            onClick={() => exportPPTX(materials)}
            className="flex items-center gap-1 px-2 py-0.5 bg-ember/20 text-ember font-bold text-[11px] rounded-md hover:bg-ember/40 transition-colors cursor-pointer"
            title="Download PPTX"
          >
            <Presentation size={11} /> PPTX
          </button>

          <button
            type="button"
            onClick={() => exportPDF('materials-content')}
            className="flex items-center gap-1 px-2 py-0.5 bg-moss/20 text-moss font-bold text-[11px] rounded-md hover:bg-moss/40 transition-colors cursor-pointer"
            title="Download Current Tab as PDF"
          >
            <FileType2 size={11} /> PDF
          </button>

          <button
            type="button"
            onClick={() => downloadAllAsZip(materials)}
            className="flex items-center gap-1 px-2.5 py-0.5 bg-moss text-white font-bold text-[11px] rounded-md hover:bg-pine transition-colors shadow-2xs ml-0.5 cursor-pointer"
            title="Download All as ZIP"
          >
            <FileArchive size={11} /> ZIP All
          </button>

          {isCourseCompleted && (
            <button
              type="button"
              onClick={() => setShowCertificateModal(true)}
              className="flex items-center gap-1 px-3 py-0.5 bg-gradient-to-r from-amber-500 to-moss text-white font-extrabold text-[11px] rounded-md hover:opacity-90 transition-all shadow-xs ml-1 cursor-pointer"
              title="View Official Completion Certificate"
            >
              🎓 Certificate
            </button>
          )}
          </div>
        </details>
      </div>

      <div
        id="materials-content"
        role="tabpanel"
        aria-labelledby={primaryTabs.some((tab) => tab.id === activeTab) ? `tab-${activeTab}` : undefined}
        tabIndex={0}
        className="bg-parchment/60 p-3 sm:p-4 rounded-xl min-h-[500px] border border-linden/80 shadow-inner relative overflow-hidden flex-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-moss"
      >
        {activeTab === 'syllabus' && curriculumCourse && (
          <Suspense fallback={<TabFallback label="Curriculum Syllabus" />}>
            <SyllabusView course={curriculumCourse} />
          </Suspense>
        )}
        {activeTab === 'notes' && (
          <NotesView notes={materials?.notes || []} courseInfo={courseInfo} onAskTutor={handleAskTutor} />
        )}
        {activeTab === 'mindmap' && (
          <Suspense fallback={<TabFallback label="Interactive Mind Map" />}>
            <MindMapView mindmap={materials?.mindMap} />
          </Suspense>
        )}
        {activeTab === 'flashcards' && (
          <FlashCards flashcards={materials?.flashcards || []} courseInfo={courseInfo} />
        )}
        {activeTab === 'blueprint' && (
          <Suspense fallback={<TabFallback label="Mastery Blueprint" />}>
            <BlueprintView subjectQuery={courseInfo?.title} />
          </Suspense>
        )}
        {activeTab === 'quiz' && (
          <AdaptiveQuiz
            quiz={currentLessonQuiz}
            courseId={courseId}
            lessonId={activeLessonId}
            totalModules={totalModules}
            courseInfo={courseInfo}
            onQuizPassed={handleQuizPassed}
            onNextLesson={handleNextLesson}
            onViewCertificate={() => setShowCertificateModal(true)}
          />
        )}
        {activeTab === 'slides' && (
          <Suspense fallback={<TabFallback label="Slide Deck Studio" />}>
            <SlideViewer slides={materials?.slides || []} />
          </Suspense>
        )}
        {activeTab === 'worksheet' && (
          <Suspense fallback={<TabFallback label="Mastery Worksheet Generator" />}>
            <WorksheetGenerator
              initialTopic={courseInfo?.title || 'Applied Leadership & Problem Solving'}
              notes={materials?.notes || []}
            />
          </Suspense>
        )}
        {activeTab === 'planner' && (
          <Suspense fallback={<TabFallback label="Instructional Lesson Planner" />}>
            <LessonPlanner
              initialTopic={courseInfo?.title || 'Applied Leadership & Problem Solving'}
              notes={materials?.notes || []}
            />
          </Suspense>
        )}
        {activeTab === 'tutor' && (
          <ChatTutor
            context={tutorContext}
            prefillPrompt={tutorPrefill}
            onPrefillConsumed={clearTutorPrefill}
          />
        )}
      </div>

      {showCertificateModal && (
        <Suspense fallback={null}>
          <CertificateModal
            isOpen={showCertificateModal}
            onClose={() => setShowCertificateModal(false)}
            courseInfo={courseInfo}
            scorePercentage={progress?.scores?.[activeLessonId] || 95}
          />
        </Suspense>
      )}
    </div>
  );
}
