import { apiFetch, isApiConfigured, API_UNAVAILABLE_MESSAGE } from '../../lib/api';
import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Video, 
  Loader2, 
  Maximize2, 
  Minimize2, 
  Grid, 
  Palette, 
  Plus, 
  Edit3, 
  ChevronLeft, 
  ChevronRight, 
  MessageSquare, 
  Copy, 
  Check, 
  Presentation,
  Sparkles,
  Layers,
  Ratio,
  Image as ImageIcon,
  Wand2,
  RefreshCw
} from 'lucide-react';
import { exportPPTX } from '../../utils/downloadHelper';

export interface SlideItem {
  id?: string;
  type?: 'title' | 'bullet' | 'analogy' | 'columns' | 'stats' | 'process' | 'quote' | 'image-split' | 'image-banner' | 'image-card';
  title: string;
  content: string[];
  speakerNotes?: string;
  subtitle?: string;
  imageUrl?: string;
  imageCaption?: string;
  imageLayout?: 'split' | 'banner' | 'card' | 'overlay' | 'none';
  accentTag?: string;
}

// PPT Master Themes
const THEMES = [
  {
    id: 'sage',
    name: 'Sage & Pine',
    bg: 'bg-[#F9F6F1]',
    cardBg: 'bg-white',
    textPrimary: 'text-[#1B4332]',
    textSecondary: 'text-[#52B788]',
    border: 'border-[#D8E2DC]',
    accent: 'bg-[#1B4332] text-white',
    badge: 'bg-[#E8F5E9] text-[#1B4332]',
    highlight: 'bg-[#FEF9E7] border-[#E9C46A]'
  },
  {
    id: 'midnight',
    name: 'Midnight Executive',
    bg: 'bg-[#0F172A]',
    cardBg: 'bg-[#1E293B]',
    textPrimary: 'text-[#F8FAFC]',
    textSecondary: 'text-[#38BDF8]',
    border: 'border-[#334155]',
    accent: 'bg-[#0284C7] text-white',
    badge: 'bg-[#0369A1]/30 text-[#7DD3FC]',
    highlight: 'bg-[#1E293B] border-[#0284C7]'
  },
  {
    id: 'sunset',
    name: 'Terracotta Ember',
    bg: 'bg-[#FFFBEB]',
    cardBg: 'bg-white',
    textPrimary: 'text-[#7C2D12]',
    textSecondary: 'text-[#D97706]',
    border: 'border-[#FDE68A]',
    accent: 'bg-[#C2410C] text-white',
    badge: 'bg-[#FFEDD5] text-[#9A3412]',
    highlight: 'bg-[#FFF7ED] border-[#FB923C]'
  },
  {
    id: 'lavender',
    name: 'Indigo Modern',
    bg: 'bg-[#F5F3FF]',
    cardBg: 'bg-white',
    textPrimary: 'text-[#312E81]',
    textSecondary: 'text-[#6366F1]',
    border: 'border-[#DDD6FE]',
    accent: 'bg-[#4338CA] text-white',
    badge: 'bg-[#EDE9FE] text-[#3730A3]',
    highlight: 'bg-[#EEF2FF] border-[#818CF8]'
  }
];

// Contextual image generator helper for PPT slide topics
function getContextualSlideImage(title: string, content: string[] = [], index: number = 0): string {
  const seed = encodeURIComponent((title + ' ' + (content[0] || '') + ' slide ' + index).replace(/[^a-zA-Z0-9]/g, ''));
  return `https://picsum.photos/seed/${seed}/1200/800`;
}

export default function SlideViewer({ slides: initialSlides }: { slides: any[] }) {
  const [slides, setSlides] = useState<SlideItem[]>(() => {
    if (!initialSlides || initialSlides.length === 0) return [];
    return initialSlides.map((s, idx) => ({
      ...s,
      type: s.type || (idx === 0 ? 'title' : idx % 4 === 1 ? 'image-split' : idx % 3 === 1 ? 'analogy' : 'bullet'),
      imageUrl: s.imageUrl || getContextualSlideImage(s.title, s.content, idx),
      imageLayout: s.imageLayout || (idx === 0 ? 'overlay' : idx % 2 === 0 ? 'split' : 'card'),
      imageCaption: s.imageCaption || `Contextual visual representation for ${s.title}`,
      speakerNotes: s.speakerNotes || `Presenter Note: Key focus for Slide ${idx + 1} ("${s.title}"). Emphasize core takeaway and engage audience with practical workplace applications.`
    }));
  });

  const [currentSlide, setCurrentSlide] = useState(0);
  const [activeTheme, setActiveTheme] = useState(THEMES[0]);
  const [aspectRatio, setAspectRatio] = useState<'16:9' | '4:3'>('16:9');
  const [showGrid, setShowGrid] = useState(false);
  const [showNotes, setShowNotes] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  // Edit slide form states
  const [editTitle, setEditTitle] = useState('');
  const [editType, setEditType] = useState<SlideItem['type']>('bullet');
  const [editContent, setEditContent] = useState('');
  const [editNotes, setEditNotes] = useState('');
  const [editImageUrl, setEditImageUrl] = useState('');
  const [editImageLayout, setEditImageLayout] = useState<'split' | 'banner' | 'card' | 'overlay' | 'none'>('split');
  const [editImageCaption, setEditImageCaption] = useState('');

  // Video generation states
  const [videoState, setVideoState] = useState<'idle' | 'generating' | 'ready'>('idle');
  const [videoUrl, setVideoUrl] = useState('');

  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (initialSlides && initialSlides.length > 0) {
      setSlides(
        initialSlides.map((s, idx) => ({
          ...s,
          type: s.type || (idx === 0 ? 'title' : idx % 4 === 1 ? 'image-split' : idx % 3 === 1 ? 'analogy' : 'bullet'),
          imageUrl: s.imageUrl || getContextualSlideImage(s.title, s.content, idx),
          imageLayout: s.imageLayout || (idx === 0 ? 'overlay' : idx % 2 === 0 ? 'split' : 'card'),
          imageCaption: s.imageCaption || `Contextual visual representation for ${s.title}`,
          speakerNotes: s.speakerNotes || `Presenter Note: Key focus for Slide ${idx + 1} ("${s.title}"). Emphasize core takeaway and engage audience.`
        }))
      );
    }
  }, [initialSlides]);

  // Fullscreen keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (isEditing) return;
      if (e.key === 'ArrowRight' || e.key === 'Space') {
        setCurrentSlide(prev => Math.min(prev + 1, slides.length - 1));
      } else if (e.key === 'ArrowLeft') {
        setCurrentSlide(prev => Math.max(prev - 1, 0));
      } else if (e.key === 'Escape') {
        setIsFullscreen(false);
        setShowGrid(false);
      } else if (e.key.toLowerCase() === 'f') {
        setIsFullscreen(prev => !prev);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [slides.length, isEditing]);

  if (!slides || slides.length === 0) {
    return <div className="p-8 text-center font-bold text-pine">No slides generated for this topic yet.</div>;
  }

  const slide = slides[currentSlide];

  const handleOpenEdit = () => {
    setEditTitle(slide.title);
    setEditType(slide.type || 'bullet');
    setEditContent(slide.content ? slide.content.join('\n') : '');
    setEditNotes(slide.speakerNotes || '');
    setEditImageUrl(slide.imageUrl || getContextualSlideImage(slide.title, slide.content, currentSlide));
    setEditImageLayout(slide.imageLayout || 'split');
    setEditImageCaption(slide.imageCaption || '');
    setIsEditing(true);
  };

  const handleSaveEdit = () => {
    const updated = [...slides];
    updated[currentSlide] = {
      ...updated[currentSlide],
      title: editTitle,
      type: editType,
      content: editContent.split('\n').filter(line => line.trim().length > 0),
      speakerNotes: editNotes,
      imageUrl: editImageUrl,
      imageLayout: editImageLayout,
      imageCaption: editImageCaption
    };
    setSlides(updated);
    setIsEditing(false);
  };

  const handleRegenerateImage = () => {
    const newSeed = Math.floor(Math.random() * 10000);
    const newUrl = `https://picsum.photos/seed/${encodeURIComponent(editTitle.replace(/\s+/g, ''))}_${newSeed}/1200/800`;
    setEditImageUrl(newUrl);
  };

  const handleAddSlide = () => {
    const newSlide: SlideItem = {
      title: 'New Key Insight',
      type: 'image-split',
      content: ['Core concept definition', 'Key practical takeaway', 'Actionable takeaway point'],
      imageUrl: getContextualSlideImage('New Key Insight', [], slides.length),
      imageLayout: 'split',
      imageCaption: 'Illustration of strategy and key insights',
      speakerNotes: 'Presenter Note: Introduce this supplementary concept clearly to reinforce learning.'
    };
    setSlides([...slides, newSlide]);
    setCurrentSlide(slides.length);
  };

  const copyMarkdown = () => {
    const md = slides.map((s, idx) => `### Slide ${idx + 1}: ${s.title}\n` + s.content.map(c => `- ${c}`).join('\n') + `\n\n*Speaker Notes*: ${s.speakerNotes || ''}`).join('\n\n---\n\n');
    navigator.clipboard.writeText(md);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const generateVideo = async () => {
    setVideoState('generating');
    try {
      const summaryText = slides.map((s) => s.title + ' ' + s.content.join(' ')).join('. ');
      const res = await apiFetch('/api/generate-video', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: `Educational animated summary of: ${summaryText.substring(0, 500)}` }),
      });
      const initData = await res.json().catch(() => ({}));
      if (!res.ok || !initData?.operationName) {
        throw new Error(initData?.error || 'Unable to start video generation.');
      }

      const { operationName } = initData;
      let attempts = 0;
      const maxAttempts = 36; // up to 3 minutes

      const interval = window.setInterval(async () => {
        attempts += 1;
        try {
          const statusRes = await apiFetch('/api/video-status', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ operationName }),
          });
          const statusData = await statusRes.json().catch(() => ({}));

          if (!statusRes.ok) {
            window.clearInterval(interval);
            setVideoState('idle');
            return;
          }

          if (statusData.done) {
            window.clearInterval(interval);
            if (statusData.uri) {
              setVideoUrl(statusData.uri);
              setVideoState('ready');
            } else {
              setVideoState('idle');
            }
          } else if (attempts >= maxAttempts) {
            window.clearInterval(interval);
            setVideoState('idle');
          }
        } catch {
          window.clearInterval(interval);
          setVideoState('idle');
        }
      }, 5000);
    } catch (e) {
      console.error(e);
      setVideoState('idle');
    }
  };

  const currentLayout = slide.imageLayout || 'split';
  const slideImg = slide.imageUrl || getContextualSlideImage(slide.title, slide.content, currentSlide);

  return (
    <div className={`flex flex-col items-center w-full max-w-6xl mx-auto ${isFullscreen ? 'fixed inset-0 z-50 p-6 bg-slate-950 overflow-y-auto' : ''}`} ref={containerRef}>
      
      {/* Top Toolbar: PPT Master Controls */}
      <div className="w-full flex flex-wrap items-center justify-between gap-3 mb-6 p-4 bg-white/90 rounded-2xl border border-linden shadow-xs backdrop-blur-md">
        
        {/* Left: View Modes & Layouts */}
        <div className="flex items-center gap-2 flex-wrap">
          <button
            onClick={() => setShowGrid(!showGrid)}
            className={`px-3 py-1.5 rounded-xl font-bold text-xs flex items-center gap-1.5 transition-all cursor-pointer ${showGrid ? 'bg-moss text-white shadow-xs' : 'bg-parchment text-pine hover:bg-linden'}`}
            title="Grid Overview of all slides"
          >
            <Grid size={15} /> Slide Grid ({slides.length})
          </button>

          <button
            onClick={() => setShowNotes(!showNotes)}
            className={`px-3 py-1.5 rounded-xl font-bold text-xs flex items-center gap-1.5 transition-all cursor-pointer ${showNotes ? 'bg-ember text-white shadow-xs' : 'bg-parchment text-pine hover:bg-linden'}`}
            title="Toggle Speaker Notes Panel"
          >
            <MessageSquare size={15} /> Presenter Notes
          </button>

          <button
            onClick={() => setAspectRatio(aspectRatio === '16:9' ? '4:3' : '16:9')}
            className="px-3 py-1.5 rounded-xl font-bold text-xs flex items-center gap-1.5 bg-parchment text-pine hover:bg-linden transition-all cursor-pointer"
            title="Toggle Aspect Ratio"
          >
            <Ratio size={15} /> {aspectRatio}
          </button>

          <button
            onClick={() => setIsFullscreen(!isFullscreen)}
            className="px-3 py-1.5 rounded-xl font-bold text-xs flex items-center gap-1.5 bg-pine text-white hover:bg-depth transition-all shadow-xs cursor-pointer"
            title="Full Screen Presentation Mode (Press F)"
          >
            {isFullscreen ? <Minimize2 size={15} /> : <Maximize2 size={15} />} Presentation Mode
          </button>
        </div>

        {/* Right: Theme Selector, Edit & Exports */}
        <div className="flex items-center gap-2 flex-wrap">
          {/* Theme Switcher Pills */}
          <div className="flex items-center gap-1 bg-parchment p-1 rounded-xl border border-linden">
            <Palette size={14} className="text-moss ml-1 mr-0.5" />
            {THEMES.map(theme => (
              <button
                key={theme.id}
                onClick={() => setActiveTheme(theme)}
                className={`w-5 h-5 rounded-full transition-transform cursor-pointer border border-black/20 ${theme.id === 'sage' ? 'bg-[#1B4332]' : theme.id === 'midnight' ? 'bg-[#0284C7]' : theme.id === 'sunset' ? 'bg-[#C2410C]' : 'bg-[#6366F1]'} ${activeTheme.id === theme.id ? 'scale-125 ring-2 ring-moss' : 'hover:scale-110'}`}
                title={`Switch Theme: ${theme.name}`}
              />
            ))}
          </div>

          <button
            onClick={handleOpenEdit}
            className="px-3 py-1.5 rounded-xl font-bold text-xs flex items-center gap-1.5 bg-wheat/40 text-pine hover:bg-wheat transition-all cursor-pointer border border-wheat-light"
            title="Edit Slide Content & Visual Image"
          >
            <ImageIcon size={15} /> Visuals & Edit
          </button>

          <button
            onClick={handleAddSlide}
            className="px-3 py-1.5 rounded-xl font-bold text-xs flex items-center gap-1.5 bg-moss/20 text-moss hover:bg-moss/30 transition-all cursor-pointer"
            title="Add a new slide"
          >
            <Plus size={15} /> Add Slide
          </button>

          <button
            onClick={() => exportPPTX({ slides }, 'Presentation_Deck')}
            className="px-3 py-1.5 rounded-xl font-bold text-xs flex items-center gap-1.5 bg-ember/20 text-ember hover:bg-ember/30 transition-all cursor-pointer"
            title="Export as PowerPoint (.pptx)"
          >
            <Presentation size={15} /> PPTX
          </button>

          <button
            onClick={copyMarkdown}
            className="px-3 py-1.5 rounded-xl font-bold text-xs flex items-center gap-1.5 bg-parchment text-pine hover:bg-linden transition-all cursor-pointer"
            title="Copy presentation as Markdown"
          >
            {copied ? <Check size={15} className="text-moss" /> : <Copy size={15} />} {copied ? 'Copied!' : 'Copy MD'}
          </button>
        </div>

      </div>

      {/* Grid Thumbnail Modal / View */}
      {showGrid ? (
        <div className="w-full bg-white p-6 rounded-3xl border border-linden shadow-lg mb-6">
          <div className="flex items-center justify-between mb-4 pb-2 border-b border-linden">
            <h3 className="font-caveat text-2xl font-bold text-pine flex items-center gap-2">
              <Layers size={22} className="text-moss" /> Slide Deck Overview ({slides.length} Slides)
            </h3>
            <button
              onClick={() => setShowGrid(false)}
              className="px-3 py-1 rounded-xl text-xs font-bold bg-parchment text-pine hover:bg-linden"
            >
              Close Grid
            </button>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {slides.map((s, idx) => (
              <div
                key={idx}
                onClick={() => {
                  setCurrentSlide(idx);
                  setShowGrid(false);
                }}
                className={`p-3 rounded-2xl border-2 transition-all cursor-pointer text-left h-40 flex flex-col justify-between overflow-hidden relative ${
                  currentSlide === idx
                    ? 'border-moss bg-moss/10 shadow-md ring-2 ring-moss/30'
                    : 'border-linden bg-parchment/40 hover:border-moss/60 hover:bg-white'
                }`}
              >
                {s.imageUrl && (
                  <img
                    src={s.imageUrl}
                    alt={s.title}
                    referrerPolicy="no-referrer"
                    className="absolute inset-0 w-full h-full object-cover opacity-15 pointer-events-none"
                  />
                )}
                <div className="relative z-10">
                  <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-md bg-white/90 border border-linden text-pine mb-1.5 inline-block">
                    Slide {idx + 1} • {s.imageLayout || 'split'}
                  </span>
                  <h4 className="font-bold text-xs text-pine line-clamp-2 leading-tight">
                    {s.title}
                  </h4>
                </div>
                <p className="text-[11px] text-pine/70 line-clamp-1 italic relative z-10">
                  {s.content?.[0] || 'Slide takeaway content...'}
                </p>
              </div>
            ))}
          </div>
        </div>
      ) : (
        /* Primary Slide Canvas Container */
        <div className="w-full space-y-4">
          <div 
            className={`w-full ${aspectRatio === '16:9' ? 'aspect-video' : 'aspect-[4/3]'} ${activeTheme.bg} rounded-3xl shadow-2xl ${activeTheme.border} border-2 relative overflow-hidden flex flex-col justify-between transition-colors duration-300`}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={currentSlide}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.04 }}
                transition={{ duration: 0.25 }}
                className="w-full h-full flex flex-col justify-center relative z-10"
              >
                {/* 1. TITLE COVER SLIDE */}
                {slide.type === 'title' || currentLayout === 'overlay' ? (
                  <div className="relative w-full h-full flex items-center justify-center p-8 md:p-14 overflow-hidden">
                    <img 
                      src={slideImg} 
                      alt={slide.title}
                      referrerPolicy="no-referrer"
                      className="absolute inset-0 w-full h-full object-cover opacity-30 mix-blend-multiply" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent pointer-events-none" />
                    
                    <div className="relative z-10 text-center max-w-3xl space-y-6 p-8 md:p-12 rounded-3xl bg-white/10 backdrop-blur-md border border-white/20 shadow-2xl">
                      <span className="inline-block p-4 rounded-3xl bg-white/20 backdrop-blur-md shadow-sm text-5xl md:text-6xl">
                        🌱
                      </span>
                      <span className="inline-block text-xs font-black uppercase tracking-widest px-4 py-1.5 rounded-full bg-wheat text-pine">
                        PPT Executive Series
                      </span>
                      <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white leading-tight">
                        {slide.title}
                      </h1>
                      <p className="text-base md:text-xl font-semibold text-linden">
                        {slide.subtitle || 'Verdara • Master Curriculum Visual Deck'}
                      </p>
                    </div>
                  </div>
                ) : currentLayout === 'split' ? (
                  /* 2. SPLIT VIEW: RELEVANT TOPIC IMAGE (LEFT) + CONTENT (RIGHT) */
                  <div className="grid grid-cols-1 md:grid-cols-12 h-full w-full">
                    {/* Left Relevant Visual Image Column */}
                    <div className="md:col-span-5 h-48 md:h-full relative overflow-hidden group">
                      <img 
                        src={slideImg} 
                        alt={slide.title} 
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                      {slide.imageCaption && (
                        <div className="absolute bottom-4 left-4 right-4 text-white text-xs font-semibold bg-black/60 p-2.5 rounded-xl backdrop-blur-xs border border-white/10">
                          {slide.imageCaption}
                        </div>
                      )}
                    </div>

                    {/* Right Content Column */}
                    <div className="md:col-span-7 p-6 md:p-12 flex flex-col justify-center space-y-6">
                      <div className="border-b pb-4 border-black/10">
                        <span className={`text-[10px] font-extrabold uppercase tracking-widest px-3 py-1 rounded-full mb-2 inline-block ${activeTheme.badge}`}>
                          Slide 0{currentSlide + 1} • Visual Overview
                        </span>
                        <h2 className={`text-2xl md:text-4xl font-extrabold ${activeTheme.textPrimary}`}>
                          {slide.title}
                        </h2>
                      </div>

                      <ul className="space-y-3">
                        {slide.content?.map((c: string, i: number) => (
                          <li key={i} className={`text-sm md:text-lg font-medium ${activeTheme.textPrimary} flex items-start gap-3 bg-white/60 p-3.5 rounded-2xl border border-white/80 shadow-2xs`}>
                            <span className={`w-2.5 h-2.5 rounded-full mt-2 shrink-0 ${activeTheme.accent.split(' ')[0]}`} />
                            <span>{c}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ) : currentLayout === 'banner' ? (
                  /* 3. TOP BANNER IMAGE + CONTENT BELOW */
                  <div className="h-full flex flex-col">
                    <div className="h-44 md:h-56 relative overflow-hidden shrink-0">
                      <img 
                        src={slideImg} 
                        alt={slide.title} 
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex items-end p-6">
                        <h2 className="text-2xl md:text-4xl font-extrabold text-white">
                          {slide.title}
                        </h2>
                      </div>
                    </div>
                    <div className="p-6 md:p-10 flex-1 overflow-y-auto space-y-4">
                      <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {slide.content?.map((c: string, i: number) => (
                          <li key={i} className={`p-4 rounded-2xl ${activeTheme.cardBg} ${activeTheme.border} border shadow-xs flex items-start gap-3`}>
                            <span className={`text-xs font-bold px-2 py-0.5 rounded-md ${activeTheme.badge}`}>
                              0{i + 1}
                            </span>
                            <span className={`text-sm md:text-base font-bold ${activeTheme.textPrimary}`}>{c}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ) : (
                  /* 4. STANDARD CARD / BULLET LIST WITH GRAPHIC SIDE CARD */
                  <div className="h-full p-8 md:p-12 flex flex-col justify-between space-y-6">
                    <div className="flex items-center justify-between border-b pb-4 border-black/10">
                      <div>
                        <span className={`text-[10px] font-black uppercase tracking-wider px-3 py-1 rounded-full mb-1 inline-block ${activeTheme.badge}`}>
                          Topic {currentSlide + 1}
                        </span>
                        <h2 className={`text-2xl md:text-4xl font-extrabold ${activeTheme.textPrimary}`}>
                          {slide.title}
                        </h2>
                      </div>
                      
                      <div className="hidden sm:block w-32 h-20 rounded-2xl overflow-hidden border border-linden shadow-md shrink-0">
                        <img src={slideImg} alt={slide.title} referrerPolicy="no-referrer" className="w-full h-full object-cover" />
                      </div>
                    </div>

                    <ul className="space-y-3 md:space-y-4">
                      {slide.content?.map((c: string, i: number) => (
                        <li key={i} className={`text-base md:text-xl font-medium ${activeTheme.textPrimary} flex items-start gap-3 bg-white/50 p-4 rounded-2xl border border-white/60 shadow-2xs`}>
                          <span className={`w-3 h-3 rounded-full mt-2 shrink-0 ${activeTheme.accent.split(' ')[0]}`} />
                          <span>{c}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>

            {/* Slide Number Watermark */}
            <div className={`absolute bottom-6 right-8 font-extrabold text-sm md:text-lg opacity-70 ${activeTheme.textPrimary} z-20`}>
              {currentSlide + 1} / {slides.length}
            </div>
          </div>

          {/* Speaker Notes Drawer Panel */}
          {showNotes && (
            <div className="w-full bg-wheat/30 border border-wheat p-5 rounded-2xl text-pine animate-fadeIn">
              <div className="flex items-center justify-between mb-2 pb-2 border-b border-wheat/60">
                <span className="text-xs font-black uppercase tracking-wider text-ember flex items-center gap-1.5">
                  <MessageSquare size={14} /> Presenter Notes & Talking Points (Slide {currentSlide + 1})
                </span>
                <span className="text-[11px] font-semibold text-pine/60">For live delivery guidance</span>
              </div>
              <p className="text-sm font-medium leading-relaxed italic text-pine/90">
                "{slide.speakerNotes || 'Focus on explaining the key takeaways clearly, connecting the core concept to practical real-world workplace scenarios.'}"
              </p>
            </div>
          )}

          {/* Interactive Navigation Controls */}
          <div className="flex flex-wrap items-center justify-between gap-4 w-full pt-2">
            <div className="flex items-center gap-3">
              <button 
                disabled={currentSlide === 0}
                onClick={() => setCurrentSlide(s => s - 1)}
                className="px-5 py-2.5 rounded-2xl bg-white border border-linden text-pine font-bold hover:bg-parchment disabled:opacity-40 flex items-center gap-1 cursor-pointer shadow-2xs"
              >
                <ChevronLeft size={18} /> Previous
              </button>
              
              <span className="text-xs font-bold text-pine bg-white px-4 py-2.5 rounded-2xl border border-linden">
                {currentSlide + 1} of {slides.length}
              </span>

              <button 
                disabled={currentSlide === slides.length - 1}
                onClick={() => setCurrentSlide(s => s + 1)}
                className="px-5 py-2.5 rounded-2xl bg-pine text-white font-bold hover:bg-depth shadow-md disabled:opacity-40 flex items-center gap-1 cursor-pointer"
              >
                Next <ChevronRight size={18} />
              </button>
            </div>

            {/* AI Video Summary Button */}
            <div>
              {!isApiConfigured() && <p role="status" className="mb-2 max-w-xs text-xs leading-5 text-amber-900">{API_UNAVAILABLE_MESSAGE}</p>}
              {videoState === 'idle' ? (
                <button onClick={generateVideo} disabled={!isApiConfigured()} title={!isApiConfigured() ? API_UNAVAILABLE_MESSAGE : undefined} className="flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-ember text-white font-bold hover:bg-amber-700 transition-all shadow-md text-xs cursor-pointer disabled:cursor-not-allowed disabled:opacity-50">
                  <Video size={16} /> Generate Video Summary
                </button>
              ) : videoState === 'generating' ? (
                <div className="flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-amber-500 text-white font-bold text-xs cursor-wait">
                  <Loader2 className="animate-spin" size={16} /> Generating Video...
                </div>
              ) : (
                <a href={videoUrl} target="_blank" rel="noreferrer" className="flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-moss text-white font-bold hover:bg-pine text-xs shadow-md">
                  <Video size={16} /> Watch Video Summary
                </a>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Slide Editing & Visual Customizer Modal */}
      {isEditing && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 md:p-8 max-w-xl w-full space-y-4 border border-linden shadow-2xl max-h-[90vh] overflow-y-auto">
            <h3 className="font-caveat text-3xl font-bold text-pine flex items-center gap-2">
              <Sparkles className="text-moss" size={24} /> PPT Slide Visuals & Content
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-pine/70 block mb-1">Slide Title</label>
                <input
                  type="text"
                  value={editTitle}
                  onChange={e => setEditTitle(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-linden font-bold text-pine focus:outline-none focus:ring-2 focus:ring-moss text-sm"
                />
              </div>

              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-pine/70 block mb-1">Visual Layout Style</label>
                <select
                  value={editImageLayout}
                  onChange={e => setEditImageLayout(e.target.value as any)}
                  className="w-full px-4 py-2.5 rounded-xl border border-linden font-bold text-pine focus:outline-none focus:ring-2 focus:ring-moss bg-white text-sm"
                >
                  <option value="split">Split Image (Left) + Text (Right)</option>
                  <option value="banner">Top Banner Image + Content Below</option>
                  <option value="card">Text Card + Side Graphic Thumbnail</option>
                  <option value="overlay">Full Background Image with Glass Overlay</option>
                </select>
              </div>
            </div>

            {/* Slide Visual Image Section */}
            <div className="p-4 rounded-2xl bg-parchment/60 border border-linden space-y-3">
              <div className="flex items-center justify-between">
                <label className="text-xs font-extrabold uppercase tracking-wider text-pine flex items-center gap-1.5">
                  <ImageIcon size={15} className="text-moss" /> Slide Subject Image
                </label>
                <button
                  type="button"
                  onClick={handleRegenerateImage}
                  className="text-xs font-bold text-moss hover:text-pine flex items-center gap-1 bg-white px-2.5 py-1 rounded-lg border border-linden shadow-2xs"
                >
                  <RefreshCw size={12} /> Regenerate Subject Image
                </button>
              </div>

              <div className="flex items-center gap-3">
                <img
                  src={editImageUrl}
                  alt="Slide visual preview"
                  referrerPolicy="no-referrer"
                  className="w-24 h-16 object-cover rounded-xl border border-linden shrink-0 shadow-2xs"
                />
                <input
                  type="text"
                  value={editImageUrl}
                  onChange={e => setEditImageUrl(e.target.value)}
                  placeholder="Image URL..."
                  className="w-full px-3 py-2 rounded-xl border border-linden text-xs font-mono bg-white focus:outline-none focus:ring-2 focus:ring-moss"
                />
              </div>

              <div>
                <label className="text-[11px] font-bold text-pine/70 block mb-1">Image Caption / Context Badge</label>
                <input
                  type="text"
                  value={editImageCaption}
                  onChange={e => setEditImageCaption(e.target.value)}
                  placeholder="e.g. Visualizing strategic consensus..."
                  className="w-full px-3 py-1.5 rounded-xl border border-linden text-xs bg-white text-pine font-medium"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-pine/70 block mb-1">Slide Points (One per line)</label>
              <textarea
                rows={4}
                value={editContent}
                onChange={e => setEditContent(e.target.value)}
                className="w-full p-4 rounded-xl border border-linden font-medium text-xs text-pine focus:outline-none focus:ring-2 focus:ring-moss"
              />
            </div>

            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-pine/70 block mb-1">Presenter Speaker Notes</label>
              <textarea
                rows={2}
                value={editNotes}
                onChange={e => setEditNotes(e.target.value)}
                className="w-full p-3 rounded-xl border border-linden font-medium text-xs text-pine focus:outline-none focus:ring-2 focus:ring-moss italic"
              />
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                onClick={() => setIsEditing(false)}
                className="px-4 py-2 rounded-xl text-xs font-bold bg-parchment text-pine hover:bg-linden"
              >
                Cancel
              </button>
              <button
                onClick={handleSaveEdit}
                className="px-5 py-2 rounded-xl text-xs font-bold bg-moss text-white hover:bg-pine shadow-sm"
              >
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}

