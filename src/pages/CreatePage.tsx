import { useState } from 'react';
import { PanelLeftClose, PanelLeftOpen, PanelRightClose, PanelRightOpen, Maximize2, Minimize2, BookOpen, FileText, Sparkles, Layers, CheckCircle2, Bot } from 'lucide-react';
import DocConverter from '../components/convert/DocConverter';
import ChatTutor from '../components/learn/ChatTutor';

export default function CreatePage() {
  const [isLeftOpen, setIsLeftOpen] = useState(() => typeof window !== 'undefined' && window.matchMedia('(min-width: 768px)').matches);
  const [isRightOpen, setIsRightOpen] = useState(false);
  const [activeSourceIndex, setActiveSourceIndex] = useState(0);

  // The current source is kept by DocConverter; do not show demo rows as real files.
  const sources: { title: string; type: string; status: string; icon: string }[] = [];

  const isDistractionFree = !isLeftOpen && !isRightOpen;

  const toggleDistractionFree = () => {
    if (isDistractionFree) {
      setIsLeftOpen(true);
      setIsRightOpen(false);
    } else {
      setIsLeftOpen(false);
      setIsRightOpen(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-46px)] bg-[#F7F5F0] flex flex-col font-nunito">
      
      {/* Notebook Header Toolbar */}
      <div className="h-10 bg-white border-b border-linden/80 px-3 flex items-center justify-between shrink-0 shadow-2xs z-10">
        
        {/* Left Title & Status */}
        <div className="flex items-center gap-2">
          <button
            aria-expanded={isLeftOpen}
            aria-controls="notebook-sources-panel"
            onClick={() => {
              const nextOpen = !isLeftOpen;
              setIsLeftOpen(nextOpen);
              if (nextOpen && window.matchMedia('(max-width: 767px)').matches) setIsRightOpen(false);
            }}
            className={`p-1 rounded-lg text-xs font-bold flex items-center gap-1 transition-colors cursor-pointer ${
              isLeftOpen ? 'bg-moss/15 text-moss border border-moss/30' : 'bg-parchment text-pine hover:bg-linden/50'
            }`}
            title={isLeftOpen ? 'Collapse Sources Sidebar' : 'Expand Sources Sidebar'}
          >
            {isLeftOpen ? <PanelLeftClose size={15} /> : <PanelLeftOpen size={15} />}
            <span className="hidden sm:inline">Sources</span>
          </button>

          <div className="h-4 w-px bg-linden/60 mx-0.5"></div>

          <div className="flex items-center gap-1.5">
            <BookOpen size={15} className="text-moss" />
            <span className="font-caveat text-lg font-bold text-pine leading-none">
              Notebook Workspace
            </span>
            <span className="hidden md:inline-block text-[10px] font-extrabold text-moss bg-moss/10 px-2 py-0.5 rounded-full uppercase tracking-wider">
              Notebook
            </span>
          </div>
        </div>

        {/* Right Toolbar Controls: Panel Toggles & Focus View Mode */}
        <div className="flex items-center gap-1.5">
          
          {/* Distraction-Free Fullscreen View Toggle */}
          <button
            onClick={toggleDistractionFree}
            className={`px-2.5 py-1 rounded-lg text-xs font-bold flex items-center gap-1 transition-all cursor-pointer ${
              isDistractionFree 
                ? 'bg-pine text-white shadow-xs' 
                : 'bg-parchment hover:bg-linden/50 text-pine border border-linden'
            }`}
            title="Toggle Distraction-Free Full Screen View"
          >
            {isDistractionFree ? <Minimize2 size={13} /> : <Maximize2 size={13} />}
            <span className="hidden sm:inline">
              {isDistractionFree ? 'Exit Focus View' : 'Focus View'}
            </span>
          </button>

          <div className="h-4 w-px bg-linden/60 mx-0.5"></div>

          {/* Right AI Assistant Toggle */}
          <button
            aria-expanded={isRightOpen}
            aria-controls="ai-tutor-panel"
            onClick={() => {
              const nextOpen = !isRightOpen;
              setIsRightOpen(nextOpen);
              if (nextOpen && window.matchMedia('(max-width: 767px)').matches) setIsLeftOpen(false);
            }}
            className={`p-1 px-2.5 rounded-lg text-xs font-bold flex items-center gap-1 transition-colors cursor-pointer ${
              isRightOpen ? 'bg-moss/15 text-moss border border-moss/30' : 'bg-parchment text-pine hover:bg-linden/50'
            }`}
            title={isRightOpen ? 'Collapse AI Tutor Panel' : 'Expand AI Tutor Panel'}
          >
            <Bot size={15} className="text-moss" />
            <span className="hidden sm:inline">AI Tutor</span>
            {isRightOpen ? <PanelRightClose size={14} /> : <PanelRightOpen size={14} />}
          </button>
        </div>
      </div>

      {/* Main 3-Column Workspace Canvas */}
      <div className="flex-1 flex overflow-hidden p-2 gap-2 relative">
        {(isLeftOpen || isRightOpen) && (
          <button type="button" aria-label="Close side panel" onClick={() => { setIsLeftOpen(false); setIsRightOpen(false); }} className="fixed inset-0 z-20 bg-pine/25 md:hidden" />
        )}
        
        {/* Left Column: Collapsible Notebook Sources Panel */}
        <aside
          id="notebook-sources-panel"
          aria-label="Notebook sources"
          className={`bg-white rounded-xl border border-linden/80 flex flex-col transition-all duration-300 overflow-hidden shadow-2xs ${
            isLeftOpen ? 'absolute inset-y-2 left-2 z-30 w-[min(18rem,calc(100vw-1rem))] md:relative md:inset-auto md:z-auto md:w-64 lg:w-72 opacity-100' : 'w-0 opacity-0 pointer-events-none p-0 border-none'
          }`}
        >
          {/* Panel Header */}
          <div className="p-2.5 bg-parchment/40 border-b border-linden/80 flex items-center justify-between">
            <span className="text-xs font-extrabold uppercase tracking-wider text-pine flex items-center gap-1">
              <Layers size={14} className="text-moss" /> Notebook Sources
            </span>
            <span className="text-[10px] font-bold bg-moss/10 text-moss px-1.5 py-0.5 rounded">
              {sources.length} Items
            </span>
          </div>

          {/* Sources List */}
          <div className="p-2 space-y-1.5 flex-1 overflow-y-auto">
            {sources.length === 0 ? (
              <div role="status" className="rounded-xl border border-dashed border-linden bg-parchment/40 px-3 py-6 text-center">
                <FileText size={21} className="mx-auto text-moss" />
                <p className="mt-2 text-xs font-extrabold text-pine">No source files yet</p>
                <p className="mt-1 text-[11px] leading-5 text-pine/65">Add a file in the workspace to create your first notebook.</p>
              </div>
            ) : sources.map((src, i) => (
              <button
                key={i}
                onClick={() => setActiveSourceIndex(i)}
                className={`w-full p-2 rounded-lg text-left transition-all flex items-start gap-2 cursor-pointer border ${
                  activeSourceIndex === i ? 'bg-moss/10 border-moss/40 shadow-2xs' : 'bg-parchment/30 border-linden/60 hover:bg-linden/30'
                }`}
              >
                <span className="text-base">{src.icon}</span>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <h4 className="font-bold text-xs text-pine truncate">{src.title}</h4>
                    {activeSourceIndex === i && <CheckCircle2 size={12} className="text-moss shrink-0" />}
                  </div>
                  <p className="text-[10px] text-pine/60 flex items-center gap-1 mt-0.5"><span>{src.type}</span> • <span className="text-moss font-semibold">{src.status}</span></p>
                </div>
              </button>
            ))}

            {/* Source Guide Box */}
            <div className="mt-3 p-2.5 rounded-lg bg-wheat/30 border border-wheat/60 text-[11px] text-pine space-y-1">
              <span className="font-bold flex items-center gap-1 text-moss">
                <Sparkles size={13} /> Notebook Tip
              </span>
              <p className="text-pine/80 leading-snug">
                Add a file or paste text in the workspace to build a notebook. Your source stays in the current session while you create materials.
              </p>
            </div>
          </div>

          {/* Bottom Action */}
          <div className="p-2 border-t border-linden/80 bg-parchment/20">
            <button 
              onClick={() => {
                // Focus on uploading file in main viewer
                const input = document.getElementById('file-upload');
                if (input) input.click();
              }}
              className="w-full py-1.5 px-3 bg-ember hover:bg-ember/90 text-white font-bold rounded-lg text-xs flex items-center justify-center gap-1 transition-colors cursor-pointer shadow-2xs"
            >
              <FileText size={13} />
              <span>+ Add Source File</span>
            </button>
          </div>
        </aside>

        {/* Center Column: Maximized Primary Notebook Canvas */}
        <main className="flex-1 min-w-0 h-full overflow-hidden flex flex-col">
          <DocConverter />
        </main>

        {/* Right Column: Collapsible AI Studio Tutor & Notes Assistant Panel */}
        <aside
          id="ai-tutor-panel"
          aria-label="AI tutor"
          className={`bg-white rounded-xl border border-linden/80 flex flex-col transition-all duration-300 overflow-hidden shadow-2xs ${
            isRightOpen ? 'absolute inset-y-2 right-2 z-30 w-[min(20rem,calc(100vw-1rem))] md:relative md:inset-auto md:z-auto md:w-72 lg:w-80 opacity-100' : 'w-0 opacity-0 pointer-events-none p-0 border-none'
          }`}
        >
          <ChatTutor compact={true} />
        </aside>

      </div>

    </div>
  );
}


