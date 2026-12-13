import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import confetti from 'canvas-confetti';
import { CheckCircle2, Award, ArrowRight, RefreshCw } from 'lucide-react';
import type { CourseInfo, QuizQuestion } from '../../types/curriculum';

export default function AdaptiveQuiz({
  quiz,
  lessonId = 1,
  totalModules = 8,
  onQuizPassed,
  onNextLesson,
  onViewCertificate,
}: {
  quiz: QuizQuestion[];
  courseId?: string;
  lessonId?: number;
  totalModules?: number;
  courseInfo?: CourseInfo;
  onQuizPassed?: (lessonId: number, percentage: number) => void;
  onNextLesson?: () => void;
  onViewCertificate?: () => void;
}) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState<string | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  // Reset quiz state whenever active lesson or question bank changes
  useEffect(() => {
    setCurrentIndex(0);
    setSelectedOpt(null);
    setShowExplanation(false);
    setScore(0);
    setIsFinished(false);
  }, [lessonId, quiz]);

  const celebrateCorrect = () => {
    confetti({ particleCount: 70, spread: 60, origin: { y: 0.6 }, colors: ['#52B788', '#E9C46A', '#E76F51', '#D8F3DC'] });
  };

  const celebrateComplete = () => {
    const end = Date.now() + 2000;
    const frame = () => {
      confetti({ particleCount: 3, angle: 60, spread: 55, origin: { x: 0 }, colors: ['#52B788', '#E9C46A', '#E76F51'] });
      confetti({ particleCount: 3, angle: 120, spread: 55, origin: { x: 1 }, colors: ['#52B788', '#E9C46A', '#E76F51'] });
      if (Date.now() < end) requestAnimationFrame(frame);
    };
    frame();
  };

  if (!quiz || quiz.length === 0) {
    return (
      <div className="bg-white p-6 rounded-xl border border-linden text-center text-pine font-bold">
        No quiz questions available for this module.
      </div>
    );
  }

  const safeIndex = Math.min(currentIndex, quiz.length - 1);
  const currentQ = quiz[safeIndex];

  const isOptionCorrect = (opt: string) => {
    if (typeof currentQ.correctAnswer === 'number') {
      return currentQ.options[currentQ.correctAnswer] === opt;
    }
    return opt === currentQ.correctAnswer || String(currentQ.correctAnswer) === opt;
  };

  const handleSelect = (opt: string) => {
    if (showExplanation) return;
    setSelectedOpt(opt);
    setShowExplanation(true);

    if (isOptionCorrect(opt)) {
      setScore((s) => s + 1);
      celebrateCorrect();
    }
  };

  const nextQuestion = () => {
    if (safeIndex < quiz.length - 1) {
      setCurrentIndex((i) => i + 1);
      setSelectedOpt(null);
      setShowExplanation(false);
    } else {
      setIsFinished(true);
      const percentage = Math.round((score / quiz.length) * 100);
      if (percentage >= 50) {
        celebrateComplete();
        onQuizPassed?.(lessonId, percentage);
      }
    }
  };

  const restart = () => {
    setCurrentIndex(0);
    setSelectedOpt(null);
    setShowExplanation(false);
    setScore(0);
    setIsFinished(false);
  };

  if (isFinished) {
    const percentage = Math.round((score / quiz.length) * 100);
    const passed = percentage >= 50;

    return (
      <div className="flex flex-col items-center justify-center min-h-[350px] text-center bg-white p-6 rounded-xl border border-linden shadow-2xs font-nunito">
        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="text-6xl sm:text-7xl mb-3">
          {passed ? '🌸' : '🌰'}
        </motion.div>

        <h2 className="font-caveat text-3xl sm:text-4xl text-pine mb-1 font-bold">
          {passed ? 'Assessment Passed!' : 'Needs Review'}
        </h2>

        <p className="text-sm sm:text-base text-pine font-semibold mb-4">
          You scored <span className="font-bold text-moss">{score} out of {quiz.length}</span> ({percentage}%)
        </p>

        {passed ? (
          <div className="bg-moss/10 border border-moss/30 text-pine p-3.5 sm:p-4 rounded-xl mb-5 max-w-lg space-y-2 text-center">
            <div className="flex items-center justify-center gap-1.5 font-bold text-moss text-sm">
              <CheckCircle2 size={18} /> Lesson {lessonId} Assessment Passed!
            </div>
            <p className="text-xs text-pine/80 font-medium">
              {lessonId >= totalModules ? (
                <span>
                  🏆 <strong>Congratulations!</strong> You have completed the final module assessment and earned your official Verdara Completion Certificate!
                </span>
              ) : (
                <span>
                  🎉 Next Lesson (Lesson {lessonId + 1}) is now <strong>UNLOCKED</strong>! Advance to continue your mastery journey.
                </span>
              )}
            </p>

            {onViewCertificate && lessonId >= totalModules && (
              <div className="pt-1">
                <button
                  type="button"
                  onClick={onViewCertificate}
                  className="bg-gradient-to-r from-amber-500 to-moss hover:from-amber-600 hover:to-pine text-white px-4 py-2 rounded-xl font-extrabold text-xs shadow-md flex items-center justify-center gap-2 transition-all mx-auto cursor-pointer"
                >
                  <Award size={16} /> View &amp; Download PDF Certificate
                </button>
              </div>
            )}
          </div>
        ) : (
          <div className="bg-amber-50 border border-amber-300 text-amber-900 p-3 rounded-xl mb-5 max-w-md text-xs font-semibold">
            Minimum score of 50% is required to unlock Lesson {lessonId + 1}. Please review the study notes and try again!
          </div>
        )}

        <div className="flex flex-wrap items-center justify-center gap-2">
          <button
            type="button"
            onClick={restart}
            className="bg-parchment hover:bg-linden/50 text-pine px-4 py-2 rounded-xl font-bold text-xs border border-linden flex items-center gap-1.5 transition-all cursor-pointer"
          >
            <RefreshCw size={13} /> Retake Quiz
          </button>

          {passed && onNextLesson && lessonId < totalModules && (
            <button
              type="button"
              onClick={onNextLesson}
              className="bg-moss hover:bg-pine text-white px-5 py-2 rounded-xl font-bold text-xs shadow-2xs flex items-center gap-1.5 transition-all cursor-pointer"
            >
              <span>Advance to Lesson {lessonId + 1}</span>
              <ArrowRight size={14} />
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto py-3 font-nunito">
      <div className="flex justify-between items-center mb-4 border-b border-linden pb-2 text-xs font-bold text-pine">
        <span className="flex items-center gap-1.5 text-moss">
          <Award size={14} /> Lesson {lessonId} Quiz • Question {safeIndex + 1} of {quiz.length}
        </span>
        <div className="flex items-center gap-2">
          <span>
            Score: <strong className="text-moss">{score}</strong>
          </span>
          <div className="w-24 h-2 bg-parchment rounded-full overflow-hidden border border-linden">
            <div
              className="h-full bg-moss transition-all duration-200"
              style={{ width: `${((safeIndex + 1) / quiz.length) * 100}%` }}
            />
          </div>
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={`${lessonId}-${safeIndex}`}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="bg-white p-4 sm:p-5 rounded-xl shadow-2xs border border-linden space-y-4"
        >
          <h2 className="text-sm sm:text-base text-pine font-bold leading-relaxed">{currentQ.question}</h2>

          <div className="space-y-2">
            {currentQ.options.map((opt: string, i: number) => {
              const isCorrect = isOptionCorrect(opt);
              let btnClass = 'border-linden hover:border-moss hover:bg-parchment/60 text-pine';

              if (showExplanation) {
                if (isCorrect) {
                  btnClass = 'border-moss bg-moss/20 text-pine font-bold ring-1 ring-moss';
                } else if (opt === selectedOpt) {
                  btnClass = 'border-ember bg-ember/20 text-pine font-bold';
                } else {
                  btnClass = 'border-linden opacity-50';
                }
              }

              return (
                <button
                  key={i}
                  type="button"
                  onClick={() => handleSelect(opt)}
                  className={`w-full text-left p-3 rounded-lg border text-xs sm:text-sm font-semibold transition-all cursor-pointer ${btnClass}`}
                >
                  {opt}
                </button>
              );
            })}
          </div>

          {showExplanation && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="p-3 bg-wheat/20 rounded-lg border border-wheat space-y-2"
            >
              <h4 className="font-bold text-pine text-xs flex items-center gap-1.5">
                <span>{selectedOpt && isOptionCorrect(selectedOpt) ? '✅ Correct Answer!' : '❌ Incorrect'}</span>
              </h4>
              <p className="text-xs text-pine/90 font-medium leading-relaxed">{currentQ.explanation}</p>

              <div className="flex justify-end pt-1">
                <button
                  type="button"
                  onClick={nextQuestion}
                  className="bg-pine hover:bg-moss text-white px-4 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1 cursor-pointer"
                >
                  {safeIndex < quiz.length - 1 ? 'Next Question ➔' : 'View Final Score ➔'}
                </button>
              </div>
            </motion.div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
