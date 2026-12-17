import { apiFetch, isApiConfigured, API_UNAVAILABLE_MESSAGE } from '../../lib/api';
import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { UploadCloud, CheckCircle2, Loader2, ArrowRight, AlertTriangle, RefreshCw, ArrowLeft } from 'lucide-react';
import MaterialsViewer from '../learn/MaterialsViewer';
import type { LearningMaterials } from '../../types/curriculum';
import { showToast } from '../ui/ToastProvider';

const MAX_FILE_SIZE_BYTES = 25 * 1024 * 1024; // 25 MB

const Levels = [
  { id: 1, icon: '🌰', name: 'Seed', desc: 'Beginner' },
  { id: 2, icon: '🌱', name: 'Sprout', desc: 'Intermediate' },
  { id: 3, icon: '🌸', name: 'Bloom', desc: 'Advanced' },
];

function SeedToBloomAnimation({
  stage,
  progress,
  status,
  errorMsg,
  onRetry,
  onBack,
}: {
  stage: 1 | 2 | 3;
  progress: number;
  status: string;
  errorMsg: string | null;
  onRetry: () => void;
  onBack: () => void;
}) {
  if (errorMsg) {
    return (
      <div className="flex flex-col items-center justify-center py-6 px-4 max-w-md mx-auto text-center space-y-4">
        <div className="w-16 h-16 rounded-full bg-red-50 border border-red-200 flex items-center justify-center text-red-600">
          <AlertTriangle size={28} />
        </div>
        <h3 className="font-caveat text-2xl font-bold text-pine">Processing Interrupted</h3>
        <p className="text-xs sm:text-sm text-pine/80 font-medium bg-red-50/70 border border-red-200 rounded-xl p-3 w-full">
          {errorMsg}
        </p>
        <div className="flex items-center gap-2 pt-1">
          <button
            type="button"
            onClick={onBack}
            className="px-4 py-2 rounded-xl border border-linden bg-parchment hover:bg-linden/50 text-pine text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
          >
            <ArrowLeft size={14} /> Edit Source
          </button>
          <button
            type="button"
            onClick={onRetry}
            className="px-4 py-2 rounded-xl bg-moss hover:bg-pine text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
          >
            <RefreshCw size={14} /> Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center py-2 sm:py-3 px-2 w-full max-w-sm mx-auto">
      <div className="relative w-24 h-24 sm:w-28 sm:h-28 mb-3 flex items-center justify-center bg-parchment/70 rounded-full border border-linden/80 shadow-inner overflow-hidden">
        <motion.div
          animate={{
            scale: stage === 3 ? [1, 1.2, 1] : [1, 1.08, 1],
            opacity: stage === 3 ? [0.25, 0.5, 0.25] : [0.1, 0.25, 0.1],
          }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute inset-2 bg-moss/20 rounded-full blur-md"
        />

        <AnimatePresence mode="wait">
          {stage === 1 && (
            <motion.div
              key="stage1"
              initial={{ scale: 0.6, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0, y: 8 }}
              transition={{ duration: 0.4 }}
              className="flex flex-col items-center justify-center"
            >
              <motion.div
                animate={{ rotate: [-5, 5, -5], scale: [0.95, 1.05, 0.95] }}
                transition={{ repeat: Infinity, duration: 1.4, ease: 'easeInOut' }}
                className="text-3xl sm:text-4xl select-none"
              >
                🌰
              </motion.div>
              <div className="mt-1 flex gap-1">
                <motion.span animate={{ opacity: [0.2, 1, 0.2] }} transition={{ repeat: Infinity, duration: 0.8, delay: 0 }} className="w-1.5 h-1.5 rounded-full bg-moss" />
                <motion.span animate={{ opacity: [0.2, 1, 0.2] }} transition={{ repeat: Infinity, duration: 0.8, delay: 0.25 }} className="w-1.5 h-1.5 rounded-full bg-moss" />
                <motion.span animate={{ opacity: [0.2, 1, 0.2] }} transition={{ repeat: Infinity, duration: 0.8, delay: 0.5 }} className="w-1.5 h-1.5 rounded-full bg-moss" />
              </div>
            </motion.div>
          )}

          {stage === 2 && (
            <motion.div
              key="stage2"
              initial={{ scale: 0.5, y: 12, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ duration: 0.5, type: 'spring', stiffness: 140 }}
              className="flex flex-col items-center justify-center"
            >
              <motion.div
                animate={{ y: [0, -3, 0], rotate: [-2, 2, -2] }}
                transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
                className="text-4xl sm:text-5xl select-none"
              >
                🌱
              </motion.div>
            </motion.div>
          )}

          {stage === 3 && (
            <motion.div
              key="stage3"
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: [0.8, 1.15, 1], opacity: 1 }}
              transition={{ duration: 0.6, ease: 'backOut' }}
              className="flex flex-col items-center justify-center relative"
            >
              <motion.div
                animate={{ rotate: [0, 4, -4, 0], scale: [1, 1.06, 1] }}
                transition={{ repeat: Infinity, duration: 2.5, ease: 'easeInOut' }}
                className="text-4xl sm:text-5xl select-none filter drop-shadow-xs"
              >
                🌸
              </motion.div>
              <motion.span
                initial={{ opacity: 0, x: 0, y: 5 }}
                animate={{ opacity: 1, x: -16, y: -6, rotate: -20 }}
                transition={{ duration: 0.4, delay: 0.15 }}
                className="absolute text-sm select-none"
              >
                🍃
              </motion.span>
              <motion.span
                initial={{ opacity: 0, x: 0, y: 5 }}
                animate={{ opacity: 1, x: 16, y: -6, rotate: 20 }}
                transition={{ duration: 0.4, delay: 0.25 }}
                className="absolute text-sm select-none"
              >
                🍃
              </motion.span>
            </motion.div>
          )}
        </AnimatePresence>

        <svg className="absolute inset-0 w-full h-full -rotate-90 pointer-events-none">
          <circle cx="50%" cy="50%" r="44%" className="stroke-linden" strokeWidth="3.5" fill="transparent" />
          <motion.circle
            cx="50%"
            cy="50%"
            r="44%"
            className="stroke-moss"
            strokeWidth="3.5"
            fill="transparent"
            strokeDasharray="264"
            animate={{ strokeDashoffset: 264 - (264 * progress) / 100 }}
            transition={{ duration: 0.5, ease: 'easeInOut' }}
            strokeLinecap="round"
          />
        </svg>
      </div>

      <h3 className="font-caveat text-xl sm:text-2xl text-pine mb-1 font-bold text-center">
        {stage === 1 && 'Planting Knowledge Seed...'}
        {stage === 2 && 'Sprouting Core Concepts...'}
        {stage === 3 && 'Blooming Learning Materials!'}
      </h3>

      <p className="text-xs sm:text-sm text-depth font-semibold flex items-center justify-center gap-1.5 mb-3 text-center">
        <Loader2 className="animate-spin text-moss" size={14} /> {status}
      </p>

      <div className="w-full bg-parchment/80 rounded-xl p-2 border border-linden shadow-2xs">
        <div className="w-full bg-linden/60 h-2 rounded-full overflow-hidden mb-2">
          <motion.div
            className="h-full bg-moss rounded-full"
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.5, ease: 'easeInOut' }}
          />
        </div>

        <div className="grid grid-cols-3 gap-1 text-[10px] sm:text-xs font-extrabold text-center">
          <div className={`py-1 rounded-md transition-colors ${stage >= 1 ? 'bg-moss/15 text-moss' : 'text-gray-400'}`}>
            1. Seed 🌰
          </div>
          <div className={`py-1 rounded-md transition-colors ${stage >= 2 ? 'bg-moss/15 text-moss' : 'text-gray-400'}`}>
            2. Sprout 🌱
          </div>
          <div className={`py-1 rounded-md transition-colors ${stage >= 3 ? 'bg-moss/15 text-moss' : 'text-gray-400'}`}>
            3. Bloom 🌸
          </div>
        </div>
      </div>
    </div>
  );
}

export default function DocConverter() {
  const [step, setStep] = useState(1);
  const [file, setFile] = useState<File | null>(null);
  const [textInput, setTextInput] = useState('');
  const [level, setLevel] = useState(1);
  const [isDragging, setIsDragging] = useState(false);
  const [processingStatus, setProcessingStatus] = useState('');
  const [processingStage, setProcessingStage] = useState<1 | 2 | 3>(1);
  const [progressPercent, setProgressPercent] = useState(20);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [materials, setMaterials] = useState<LearningMaterials | null>(null);

  const abortRef = useRef<AbortController | null>(null);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      abortRef.current?.abort();
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const validateAndSelectFile = (candidate: File | null) => {
    if (!candidate) return;
    if (candidate.size > MAX_FILE_SIZE_BYTES) {
      showToast('File exceeds the 25 MB upload limit. Please select a smaller file.', 'error');
      return;
    }
    setFile(candidate);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      validateAndSelectFile(e.dataTransfer.files[0]);
    }
  };

  const processFile = async () => {
    if (!file && !textInput.trim()) return;

    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    setStep(3);
    setErrorMsg(null);
    setProcessingStage(1);
    setProgressPercent(20);
    setProcessingStatus('Analyzing content & extracting structure...');

    try {
      const trimmedInput = textInput.trim();
      const isUrl = /^https?:\/\/[^\s]+$/i.test(trimmedInput);

      let extractRes: Response;
      if (file) {
        const formData = new FormData();
        formData.append('file', file);
        extractRes = await apiFetch('/api/extract', {
          method: 'POST',
          body: formData,
          signal: controller.signal,
        });
      } else {
        extractRes = await apiFetch('/api/extract', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(isUrl ? { url: trimmedInput } : { text: trimmedInput }),
          signal: controller.signal,
        });
      }

      const extractData = await extractRes.json().catch(() => ({}));
      if (!extractRes.ok || !extractData?.text) {
        throw new Error(extractData?.error || `Failed to extract content (${extractRes.status}).`);
      }

      const summary: string = extractData.text;

      setProcessingStage(2);
      setProgressPercent(60);
      setProcessingStatus('Synthesizing chapters, frameworks, flashcards, and quiz...');

      const generateRes = await apiFetch('/api/generate-materials', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ summary, level }),
        signal: controller.signal,
      });

      const generateJson = await generateRes.json().catch(() => ({}));
      if (!generateRes.ok || !generateJson?.data) {
        throw new Error(generateJson?.error || `Failed to generate study materials (${generateRes.status}).`);
      }

      setMaterials(generateJson.data);
      setProcessingStage(3);
      setProgressPercent(100);
      setProcessingStatus('Blooming learning materials!');
      showToast('Verdara notebook generated successfully!', 'success');

      timerRef.current = window.setTimeout(() => setStep(4), 900);
    } catch (error) {
      if (error instanceof DOMException && error.name === 'AbortError') return;
      const message = error instanceof Error ? error.message : 'Error processing document.';
      console.error(error);
      setErrorMsg(message);
      setProcessingStatus('Processing failed.');
      showToast(message, 'error');
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-xs overflow-hidden border border-linden/80 flex flex-col h-full">
      <div className="flex border-b border-linden bg-parchment/40 px-2 py-1 items-center justify-between">
        <div className="flex items-center gap-1">
          {[
            { id: 1, label: '1. Source' },
            { id: 2, label: '2. Level' },
            { id: 3, label: '3. Plant' },
            { id: 4, label: '4. Notebook' },
          ].map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => {
                if (s.id < step || (s.id === 4 && materials)) setStep(s.id);
              }}
              className={`px-3 py-1 text-xs font-bold rounded-lg transition-all ${
                step === s.id
                  ? 'bg-moss text-white shadow-2xs'
                  : s.id < step || (s.id === 4 && materials)
                  ? 'text-pine hover:bg-linden/50 cursor-pointer'
                  : 'text-gray-400 cursor-not-allowed'
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>

        {materials && (
          <span className="text-[11px] font-bold text-moss bg-moss/10 px-2 py-0.5 rounded-full border border-moss/20">
            🌱 Notebook Ready
          </span>
        )}
      </div>

      <div className="p-2.5 sm:p-4 flex-1 overflow-y-auto">
        {!isApiConfigured() && (
          <div role="status" className="mb-3 rounded-xl border border-amber-300 bg-amber-50 px-3 py-2 text-xs font-semibold leading-5 text-amber-950">
            {API_UNAVAILABLE_MESSAGE}
          </div>
        )}
        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div
              key="step-1"
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              className="flex flex-col items-center justify-center max-w-2xl mx-auto py-2"
            >
              <div
                onDragOver={(e) => {
                  e.preventDefault();
                  setIsDragging(true);
                }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={handleDrop}
                className={`w-full border-2 border-dashed rounded-xl flex flex-col items-center justify-center transition-all cursor-pointer ${
                  isDragging
                    ? 'border-moss bg-linden/30'
                    : 'border-moss/40 bg-parchment/40 hover:border-moss hover:bg-linden/10'
                } p-3 sm:p-4 mb-2 min-h-[110px] sm:min-h-[125px]`}
                onClick={() => document.getElementById('file-upload')?.click()}
              >
                <input
                  id="file-upload"
                  type="file"
                  className="hidden"
                  onChange={(e) => e.target.files && validateAndSelectFile(e.target.files[0])}
                  accept=".pdf,.docx,.txt,.md,image/*,video/*,audio/*"
                />
                <UploadCloud className={`w-7 h-7 sm:w-8 sm:h-8 mb-1 ${isDragging ? 'text-moss' : 'text-moss/70'}`} />
                <h3 className="font-caveat text-xl sm:text-2xl text-pine mb-0.5 font-bold">Add Source Document</h3>
                <p className="text-depth font-semibold text-xs">Drop your file here or click to browse (max 25 MB)</p>
                <p className="text-[10px] text-gray-500 mt-0.5 text-center">PDF, DOCX, TXT, MD, Images, Audio, Video</p>

                {file && (
                  <div className="mt-2 flex items-center bg-white px-3 py-0.5 rounded-full shadow-2xs border border-linden text-pine font-bold text-xs">
                    <CheckCircle2 className="text-moss mr-1.5" size={13} />
                    {file.name}
                  </div>
                )}
              </div>

              <div className="w-full flex flex-col gap-1.5 relative z-20 mb-2">
                <div className="flex items-center gap-3 my-0.5">
                  <div className="h-px bg-linden flex-1" />
                  <p className="text-pine font-extrabold uppercase text-[10px] tracking-widest">or paste text / URL</p>
                  <div className="h-px bg-linden flex-1" />
                </div>
                <textarea
                  value={textInput}
                  onChange={(e) => setTextInput(e.target.value)}
                  placeholder="Paste text notes, article URL, or public documentation link here..."
                  className="w-full h-18 sm:h-20 p-2.5 rounded-xl border border-linden bg-parchment/40 focus:border-moss focus:outline-none focus:ring-2 focus:ring-moss/20 resize-none font-nunito text-xs text-pine"
                />
              </div>

              <button
                type="button"
                disabled={!file && !textInput.trim()}
                onClick={() => setStep(2)}
                className="bg-ember disabled:bg-gray-300 disabled:cursor-not-allowed text-white px-6 py-2 rounded-full text-xs sm:text-sm font-bold shadow-xs flex items-center gap-1.5 hover:bg-ember/90 transition-all cursor-pointer"
              >
                <span>Continue to Difficulty</span>
                <ArrowRight size={14} />
              </button>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              key="step-2"
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              className="flex flex-col gap-3 max-w-2xl mx-auto py-2"
            >
              <div>
                <h3 className="font-caveat text-xl text-pine mb-2 border-b border-linden pb-1 font-bold">
                  Choose Depth Level
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
                  {Levels.map((l) => (
                    <button
                      key={l.id}
                      type="button"
                      onClick={() => setLevel(l.id)}
                      className={`p-2.5 rounded-xl border flex items-center gap-2.5 transition-all cursor-pointer ${
                        level === l.id
                          ? 'border-amber-500 bg-amber-50/80 shadow-xs scale-101'
                          : 'border-linden hover:border-amber-300 bg-parchment/30'
                      }`}
                    >
                      <span className="text-2xl sm:text-3xl">{l.icon}</span>
                      <div className="text-left">
                        <div className="font-bold text-xs sm:text-sm text-pine">{l.name}</div>
                        <div className="text-[10px] text-depth">{l.desc}</div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex justify-between items-center mt-3 pt-2 border-t border-linden/50">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="px-4 py-1.5 rounded-full text-xs text-depth font-bold border border-linden hover:bg-parchment cursor-pointer"
                >
                  Back
                </button>
                <button
                  type="button"
                  onClick={processFile}
                  disabled={!isApiConfigured()}
                  title={!isApiConfigured() ? API_UNAVAILABLE_MESSAGE : undefined}
                  className="bg-moss text-white px-6 py-1.5 rounded-full text-xs sm:text-sm font-bold shadow-xs flex items-center gap-1.5 hover:bg-pine transition-all cursor-pointer disabled:cursor-not-allowed disabled:opacity-50"
                >
                  ✨ Generate Materials
                </button>
              </div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div
              key="step-3"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
            >
              <SeedToBloomAnimation
                stage={processingStage}
                progress={progressPercent}
                status={processingStatus}
                errorMsg={errorMsg}
                onRetry={processFile}
                onBack={() => {
                  setErrorMsg(null);
                  setStep(1);
                }}
              />
            </motion.div>
          )}

          {step === 4 && materials && (
            <motion.div
              key="step-4"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="h-full"
            >
              <MaterialsViewer
                materials={materials}
                file={file}
                courseInfo={{
                  title: file ? file.name : 'Custom Document Notebook',
                  level: level === 1 ? 'Seed' : level === 2 ? 'Sprout' : 'Bloom',
                  hobby: 'General',
                }}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
