import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Info, ChevronDown, ChevronUp, CheckCircle2, ShieldCheck, TrendingUp, BookOpen, Layers } from 'lucide-react';
import KeyTermModal from './KeyTermModal';
import { getKeyTermDetail, KeyTermDetail } from '../../utils/termDictionary';

interface NotesViewProps {
  notes: any[];
  courseInfo?: any;
  onAskTutor?: (term: string) => void;
}

export default function NotesView({ notes, courseInfo, onAskTutor }: NotesViewProps) {
  const [selectedTermDetail, setSelectedTermDetail] = useState<KeyTermDetail | null>(null);
  const [collapsedSections, setCollapsedSections] = useState<Record<number, boolean>>({});
  const [checkedAuditItems, setCheckedAuditItems] = useState<Record<string, boolean>>({});

  if (!notes || notes.length === 0) return <div>No notes generated.</div>;

  const toggleSection = (idx: number) => {
    setCollapsedSections(prev => ({ ...prev, [idx]: !prev[idx] }));
  };

  const toggleAuditItem = (key: string) => {
    setCheckedAuditItems(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const expandAll = () => setCollapsedSections({});
  const collapseAll = () => {
    const all: Record<number, boolean> = {};
    notes.forEach((_, i) => { all[i] = true; });
    setCollapsedSections(all);
  };

  const handleTermClick = (term: string, moduleTitle: string) => {
    const detail = getKeyTermDetail(
      term,
      courseInfo?.title || "Soft Skills Course",
      moduleTitle,
      courseInfo?.level || "Sprout",
      courseInfo?.hobby || "General"
    );
    setSelectedTermDetail(detail);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-4 sm:space-y-6 font-nunito">
      {/* Sleek Sub-Header Bar with Collapsible All Toggle */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-white p-3 sm:p-4 rounded-xl border border-linden/80 shadow-2xs">
        <div className="flex items-center gap-2">
          <h2 className="font-caveat text-xl sm:text-2xl text-pine font-bold flex items-center gap-1.5 leading-none">
            <span className="text-moss">📚</span> 100X Deep Course Book & Master Notes
          </h2>
          <span className="text-[11px] font-bold bg-moss/10 text-moss px-2.5 py-0.5 rounded-full">
            {notes.length} Modules
          </span>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={expandAll}
              className="text-xs font-bold text-pine hover:text-moss bg-parchment hover:bg-linden/40 px-3 py-1.5 rounded-lg border border-linden transition-all cursor-pointer"
            >
              Expand All
            </button>
            <button
              type="button"
              onClick={collapseAll}
              className="text-xs font-bold text-pine hover:text-moss bg-parchment hover:bg-linden/40 px-3 py-1.5 rounded-lg border border-linden transition-all cursor-pointer"
            >
              Collapse All
            </button>
          </div>

          <p className="hidden md:flex text-xs font-bold text-moss uppercase tracking-wider items-center gap-1 border-l border-linden/60 pl-3">
            <Sparkles size={14} /> Interactive Lexicon & Case Studies
          </p>
        </div>
      </div>

      {notes.map((section, idx) => {
        const isCollapsed = !!collapsedSections[idx];

        return (
          <motion.div 
            key={idx}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.03 }}
            className={`relative bg-white rounded-xl shadow-2xs border transition-all ${
              isCollapsed ? 'border-linden/80 hover:border-moss/40' : 'border-linden/80'
            }`}
          >
            {/* Collapsible Module Title Header */}
            <button
              type="button"
              aria-expanded={!isCollapsed}
              aria-controls={`note-section-${idx}`}
              onClick={() => toggleSection(idx)}
              className="w-full p-3.5 sm:p-4 flex items-center justify-between text-left cursor-pointer select-none hover:bg-parchment/30 rounded-t-xl transition-colors border-b border-linden/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-moss"
            >
              <div className="flex items-center gap-2.5">
                <span className="w-7 h-7 rounded-lg bg-moss/15 text-pine flex items-center justify-center font-bold text-xs">
                  {idx + 1}
                </span>
                <h3 className="font-caveat text-2xl sm:text-3xl text-pine font-bold flex items-center gap-2">
                  {section.title}
                </h3>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <span className="text-xs font-bold text-pine/60 hidden sm:inline">
                  {isCollapsed ? 'Expand Chapter' : 'Collapse Chapter'}
                </span>
                <span aria-hidden="true" className="p-1.5 rounded-lg bg-parchment border border-linden text-pine">
                  {isCollapsed ? <ChevronDown size={16} /> : <ChevronUp size={16} />}
                </span>
              </div>
            </button>

            {/* Collapsible Content Body */}
            <AnimatePresence initial={false}>
              {!isCollapsed && (
                <motion.div
                  id={`note-section-${idx}`}
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.2 }}
                  className="overflow-hidden"
                >
                  <div className="p-4 sm:p-6 space-y-4 text-pine">
                    
                    {/* Deep Theory Breakdown */}
                    <div className="bg-parchment/40 p-4 rounded-xl border border-linden/70 space-y-3">
                      <h4 className="text-xs uppercase tracking-wider font-bold text-pine/80 flex items-center gap-1.5">
                        <BookOpen size={14} className="text-moss" /> Chapter Theory & Foundational Principles
                      </h4>
                      {section.deepTheory && section.deepTheory.length > 0 ? (
                        section.deepTheory.map((para: string, pIdx: number) => (
                          <p key={pIdx} className="text-xs sm:text-sm text-pine/90 leading-relaxed">
                            {para}
                          </p>
                        ))
                      ) : (
                        <p className="text-xs sm:text-sm text-pine/90 leading-relaxed">
                          {section.definition}
                        </p>
                      )}
                    </div>

                    {/* Proprietary Verdara Framework */}
                    {section.framework && (
                      <div className="bg-pine/5 p-4 rounded-xl border border-pine/15 space-y-2.5">
                        <div className="flex items-center justify-between">
                          <h4 className="text-xs uppercase tracking-wider font-bold text-pine flex items-center gap-1.5">
                            <Layers size={14} className="text-pine" /> {section.framework.name}
                          </h4>
                          <span className="text-[10px] font-bold bg-pine text-white px-2 py-0.5 rounded">
                            Execution Protocol
                          </span>
                        </div>
                        
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                          {section.framework.steps?.map((step: string, sIdx: number) => (
                            <div key={sIdx} className="bg-white p-2.5 rounded-lg border border-linden/80 text-xs font-semibold text-pine shadow-2xs">
                              {step}
                            </div>
                          ))}
                        </div>

                        {section.framework.matrix && (
                          <div className="mt-2 text-xs bg-white/90 p-2.5 rounded-lg border border-pine/10 text-pine/90 italic">
                            <span className="font-bold not-italic text-pine">Decision Matrix: </span> {section.framework.matrix}
                          </div>
                        )}
                      </div>
                    )}

                    {/* Enterprise Case Study */}
                    {section.caseStudy && (
                      <div className="bg-amber-50/60 p-4 rounded-xl border border-amber-200/80 space-y-2">
                        <div className="flex items-center justify-between">
                          <h4 className="text-xs uppercase tracking-wider font-bold text-amber-900 flex items-center gap-1.5">
                            <TrendingUp size={14} className="text-amber-700" /> Enterprise Case Study: {section.caseStudy.company}
                          </h4>
                          <span className="text-[10px] font-bold bg-amber-200 text-amber-900 px-2 py-0.5 rounded">
                            ROI Verified
                          </span>
                        </div>
                        <p className="text-xs text-amber-950/80 leading-relaxed">
                          <strong className="text-amber-900">Challenge: </strong> {section.caseStudy.challenge}
                        </p>
                        <p className="text-xs text-amber-950/80 leading-relaxed">
                          <strong className="text-amber-900">Strategic Intervention: </strong> {section.caseStudy.intervention}
                        </p>
                        <div className="bg-white/80 p-2 rounded-lg border border-amber-200 text-xs text-amber-950 font-semibold">
                          <strong className="text-amber-900">Quantifiable Outcome: </strong> {section.caseStudy.outcome}
                        </div>
                      </div>
                    )}

                    {/* Quantitative Benchmark / Formula */}
                    {section.formulaOrMetric && (
                      <div className="bg-emerald-50/60 p-3.5 rounded-xl border border-emerald-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span className="text-emerald-700 font-bold text-xs uppercase tracking-wider">📐 Key Metric / Formula:</span>
                          <code className="text-xs font-mono font-bold text-emerald-950 bg-white px-2 py-1 rounded border border-emerald-200">
                            {section.formulaOrMetric}
                          </code>
                        </div>
                      </div>
                    )}
                    
                    {/* Key Terms Interactive Lexicon */}
                    {section.terms && section.terms.length > 0 && (
                      <div className="flex flex-wrap items-center gap-2 my-2 bg-white/90 p-3 rounded-xl border border-moss/30 shadow-2xs">
                        <span className="font-bold text-pine flex items-center gap-1 text-xs pr-1">
                          <Info size={14} className="text-moss" /> Interactive Lexicon:
                        </span>
                        {section.terms.map((term: string, i: number) => {
                          const displayTerm = term.replace(/\[|\]|\s*VIEW/gi, '').trim();
                          return (
                            <button
                              key={i}
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                handleTermClick(displayTerm, section.title);
                              }}
                              className="bg-moss/15 hover:bg-moss text-pine hover:text-white px-2.5 py-1 rounded-lg border border-moss/40 hover:border-moss shadow-2xs transition-all font-semibold cursor-pointer flex items-center gap-1.5 text-xs group"
                              title={`Click to view interactive definition for "${displayTerm}"`}
                            >
                              <span>{displayTerm}</span>
                              <span className="text-[9px] bg-white/70 group-hover:bg-white/20 text-pine group-hover:text-white px-1 py-0.2 rounded font-bold uppercase tracking-wider">
                                View
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    )}

                    {/* Analogy & Takeaway Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {/* Analogy Box */}
                      <div className="p-3 border-l-3 border-wheat bg-wheat/10 rounded-r-xl shadow-2xs">
                        <p className="text-ember font-bold mb-1 flex items-center gap-1.5 text-xs uppercase tracking-wider">
                          <span>💡</span> Mental Model Analogy
                        </p>
                        <p className="text-pine text-xs font-medium bg-white/70 p-2 rounded-lg leading-relaxed">
                          {section.analogy}
                        </p>
                      </div>

                      {/* Key Takeaway Box */}
                      {section.takeaway && (
                        <div className="p-3 border-l-3 border-moss bg-moss/10 rounded-r-xl shadow-2xs">
                          <p className="text-pine font-bold mb-1 flex items-center gap-1.5 text-xs uppercase tracking-wider">
                            <span>🎯</span> Executive Takeaway
                          </p>
                          <p className="text-pine text-xs font-semibold bg-white/80 p-2 rounded-lg leading-relaxed">
                            {section.takeaway}
                          </p>
                        </div>
                      )}
                    </div>

                    {/* Common Mistakes */}
                    {section.commonMistakes && section.commonMistakes.length > 0 && (
                      <div className="bg-rose-50/60 p-3.5 rounded-xl border border-rose-200/80 space-y-2">
                        <h4 className="text-xs uppercase tracking-wider font-bold text-rose-900 flex items-center gap-1.5">
                          <span>⚠️</span> Common Mistakes to Avoid
                        </h4>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                          {section.commonMistakes.map((m: string, i: number) => (
                            <div key={i} className="bg-white/90 p-2 rounded-lg border border-rose-100 text-xs text-rose-950/90 font-medium">
                              • {m}
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Practice Drill */}
                    {section.practiceDrill && section.practiceDrill.steps?.length > 0 && (
                      <div className="bg-sky-50/60 p-3.5 rounded-xl border border-sky-200/80 space-y-2">
                        <h4 className="text-xs uppercase tracking-wider font-bold text-sky-900 flex items-center gap-1.5">
                          <span>🛠️</span> {section.practiceDrill.title || 'Practice Drill (Do This Now)'}
                        </h4>
                        <div className="space-y-1.5">
                          {section.practiceDrill.steps.map((s: string, i: number) => (
                            <div key={i} className="bg-white/90 p-2 rounded-lg border border-sky-100 text-xs text-sky-950/90 font-medium">
                              {s}
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Quick Template */}
                    {section.quickTemplate?.content && (
                      <div className="bg-pine/5 p-3.5 rounded-xl border border-pine/15 space-y-2">
                        <h4 className="text-xs uppercase tracking-wider font-bold text-pine flex items-center gap-1.5">
                          <span>📋</span> {section.quickTemplate.title || 'Quick Template / Script'}
                        </h4>
                        <pre className="bg-white p-3 rounded-lg border border-linden/80 text-xs text-pine whitespace-pre-wrap font-mono leading-relaxed">
                          {section.quickTemplate.content}
                        </pre>
                      </div>
                    )}

                    {/* Reflective Self-Audit Checklist */}
                    {section.selfAudit && section.selfAudit.checklist && (
                      <div className="bg-parchment p-3.5 rounded-xl border border-linden/80 space-y-2">
                        <div className="flex items-center justify-between">
                          <h4 className="text-xs uppercase tracking-wider font-bold text-pine flex items-center gap-1.5">
                            <ShieldCheck size={14} className="text-moss" /> Self-Audit Diagnostic: {section.selfAudit.prompt}
                          </h4>
                          <span className="text-[10px] font-bold text-pine/70">
                            Practical Verification
                          </span>
                        </div>
                        <div className="space-y-1.5 pt-1">
                          {section.selfAudit.checklist.map((item: string, cIdx: number) => {
                            const itemKey = `audit-${idx}-${cIdx}`;
                            const isChecked = !!checkedAuditItems[itemKey];

                            return (
                              <div
                                key={cIdx}
                                onClick={() => toggleAuditItem(itemKey)}
                                className={`flex items-start gap-2.5 p-2 rounded-lg text-xs cursor-pointer select-none transition-all ${
                                  isChecked ? 'bg-moss/15 text-pine font-bold line-through opacity-80' : 'bg-white text-pine hover:bg-linden/30 font-medium'
                                } border border-linden/60`}
                              >
                                <CheckCircle2 size={15} className={`shrink-0 mt-0.5 ${isChecked ? 'text-moss' : 'text-pine/30'}`} />
                                <span>{item}</span>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    )}

                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        );
      })}

      {/* Interactive Definition Modal */}
      {selectedTermDetail && (
        <KeyTermModal
          termDetail={selectedTermDetail}
          onClose={() => setSelectedTermDetail(null)}
          onAskTutor={onAskTutor}
        />
      )}
    </div>
  );
}
