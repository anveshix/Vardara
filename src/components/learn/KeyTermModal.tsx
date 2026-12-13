import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Sparkles, BookOpen, Lightbulb, Briefcase, CheckCircle2, Copy, Check, MessageSquare } from 'lucide-react';
import { KeyTermDetail } from '../../utils/termDictionary';

interface KeyTermModalProps {
  termDetail: KeyTermDetail | null;
  onClose: () => void;
  onAskTutor?: (term: string) => void;
}

export default function KeyTermModal({ termDetail, onClose, onAskTutor }: KeyTermModalProps) {
  const [copied, setCopied] = useState(false);

  // Close on Escape key press
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!termDetail) return null;

  const handleCopySummary = () => {
    const textToCopy = `📌 Key Term: ${termDetail.term}\n📚 Course: ${termDetail.courseTopic} (${termDetail.moduleTitle})\n\n💡 Short Definition:\n${termDetail.shortDefinition}\n\n💼 Real-World Example:\n${termDetail.realWorldExample}\n\n🎨 Related Analogy:\n${termDetail.relatedAnalogy}\n\n🎯 Practical Takeaway:\n${termDetail.practicalTakeaway}`;
    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6 sm:p-4 bg-pine/60 backdrop-blur-sm overflow-y-auto">
        {/* Backdrop click to close */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 cursor-pointer"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          transition={{ type: "spring", damping: 25, stiffness: 300 }}
          className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl border-2 border-moss/30 overflow-hidden z-10 max-h-[90vh] flex flex-col my-auto"
        >
          {/* Top Banner Header */}
          <div className="bg-gradient-to-r from-pine via-pine to-moss text-white p-6 md:p-8 relative">
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
              aria-label="Close modal"
            >
              <X size={20} />
            </button>

            <div className="flex flex-wrap items-center gap-2 mb-3">
              <span className="bg-moss/80 border border-moss-light text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider flex items-center gap-1.5 shadow-sm">
                <Sparkles size={12} /> {termDetail.level}
              </span>
              <span className="bg-white/10 text-linden text-xs font-medium px-3 py-1 rounded-full border border-white/20">
                {termDetail.courseTopic}
              </span>
              {termDetail.moduleTitle && (
                <span className="text-white/70 text-xs font-medium">
                  • {termDetail.moduleTitle}
                </span>
              )}
            </div>

            <h2 className="font-caveat text-4xl md:text-5xl font-bold text-white tracking-wide flex items-center gap-3">
              <span className="text-wheat text-3xl">🔑</span>
              {termDetail.term}
            </h2>
          </div>

          {/* Modal Scrollable Content Body */}
          <div className="p-6 md:p-8 overflow-y-auto space-y-6 flex-1 bg-parchment/30">
            {/* 1. Short Definition */}
            <div className="bg-white p-5 rounded-2xl border border-linden shadow-sm space-y-2">
              <div className="flex items-center gap-2 text-moss font-bold text-sm uppercase tracking-wider">
                <BookOpen size={18} className="text-moss" />
                <span>Short Definition</span>
              </div>
              <p className="text-pine font-medium text-lg leading-relaxed">
                {termDetail.shortDefinition}
              </p>
            </div>

            {/* 2. Real-World Example */}
            <div className="bg-white p-5 rounded-2xl border border-linden shadow-sm space-y-2">
              <div className="flex items-center gap-2 text-pine font-bold text-sm uppercase tracking-wider">
                <Briefcase size={18} className="text-pine" />
                <span>Real-World Example</span>
              </div>
              <p className="text-depth font-normal text-base leading-relaxed bg-parchment/60 p-3 rounded-xl border border-linden/50">
                "{termDetail.realWorldExample}"
              </p>
            </div>

            {/* 3. Related Analogy */}
            <div className="bg-amber-50/60 p-5 rounded-2xl border border-amber-200 shadow-sm space-y-2">
              <div className="flex items-center gap-2 text-ember font-bold text-sm uppercase tracking-wider">
                <Lightbulb size={18} className="text-ember" />
                <span>Related Analogy ({termDetail.hobby || 'Theme'})</span>
              </div>
              <p className="text-pine font-medium text-base italic leading-relaxed">
                {termDetail.relatedAnalogy}
              </p>
            </div>

            {/* 4. Practical Takeaway */}
            <div className="bg-moss/10 p-5 rounded-2xl border border-moss/30 shadow-sm space-y-2">
              <div className="flex items-center gap-2 text-moss font-bold text-sm uppercase tracking-wider">
                <CheckCircle2 size={18} className="text-moss" />
                <span>Practical Takeaway</span>
              </div>
              <p className="text-pine font-semibold text-base leading-relaxed">
                💡 {termDetail.practicalTakeaway}
              </p>
            </div>
          </div>

          {/* Modal Footer Controls */}
          <div className="p-4 md:p-6 bg-white border-t border-linden flex flex-wrap items-center justify-between gap-3">
            <button
              onClick={handleCopySummary}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-parchment hover:bg-linden text-pine font-bold text-sm transition-colors cursor-pointer border border-linden"
            >
              {copied ? (
                <>
                  <Check size={16} className="text-moss" />
                  <span className="text-moss">Copied to Clipboard!</span>
                </>
              ) : (
                <>
                  <Copy size={16} />
                  <span>Copy Summary</span>
                </>
              )}
            </button>

            <div className="flex items-center gap-3">
              {onAskTutor && (
                <button
                  onClick={() => {
                    onAskTutor(termDetail.term);
                    onClose();
                  }}
                  className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-wheat/40 hover:bg-wheat text-pine font-bold text-sm transition-colors cursor-pointer"
                >
                  <MessageSquare size={16} />
                  <span>Ask AI Tutor</span>
                </button>
              )}

              <button
                onClick={onClose}
                className="px-6 py-2.5 rounded-xl bg-moss hover:bg-pine text-white font-bold text-sm transition-all shadow-md cursor-pointer hover:scale-105"
              >
                Got It
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
