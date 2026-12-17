import { apiFetch, isApiConfigured, API_UNAVAILABLE_MESSAGE } from '../../lib/api';
import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User } from 'lucide-react';
import { motion } from 'motion/react';
import type { TutorContext } from '../../types/curriculum';
import { showToast } from '../ui/ToastProvider';

interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

export default function ChatTutor({
  compact,
  context,
  prefillPrompt,
  onPrefillConsumed,
}: {
  compact?: boolean;
  context?: TutorContext;
  prefillPrompt?: string;
  onPrefillConsumed?: () => void;
}) {
  const [messages, setMessages] = useState<ChatMessage[]>(() => [
    {
      role: 'model',
      text: context?.courseTitle
        ? `Hi! I'm your Verdara AI Tutor 🌱. Ask me anything about "${context.courseTitle}" or test your understanding of the current lesson!`
        : "Hi! I'm Verdara AI Tutor 🌱. What would you like to learn or ask about your notebook sources?",
    },
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  useEffect(() => {
    if (prefillPrompt && prefillPrompt.trim()) {
      setInput(`Explain "${prefillPrompt.trim()}" in the context of this lesson with a practical example.`);
      onPrefillConsumed?.();
    }
  }, [prefillPrompt, onPrefillConsumed]);

  const sendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    const userMsg = input.trim();
    if (!userMsg || isLoading) return;

    const historySnapshot = messages;
    setInput('');
    setMessages((prev) => [...prev, { role: 'user', text: userMsg }]);
    setIsLoading(true);

    try {
      const res = await apiFetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: userMsg,
          history: historySnapshot,
          context,
        }),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data?.text) {
        throw new Error(data?.error || `Tutor request failed (${res.status})`);
      }

      setMessages((prev) => [...prev, { role: 'model', text: data.text }]);
    } catch (err) {
      const errMsg = err instanceof Error ? err.message : 'Unable to reach the tutor service.';
      showToast(errMsg, 'error');
      setMessages((prev) => [
        ...prev,
        {
          role: 'model',
          text: `I couldn't process that right now (${errMsg}). Please try again.`,
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div
      className={`flex flex-col ${
        compact
          ? 'h-full border-none shadow-none rounded-none'
          : 'h-[600px] max-w-4xl mx-auto bg-white rounded-2xl shadow-sm border-2 border-linden'
      } overflow-hidden bg-white`}
    >
      <div className={`bg-pine ${compact ? 'px-3 py-2 gap-2' : 'p-4 gap-3'} flex items-center justify-between`}>
        <div className="flex items-center gap-2 min-w-0">
          <span className={compact ? 'text-lg' : 'text-3xl'}>🌱</span>
          <div className="min-w-0">
            <h3 className={`font-caveat ${compact ? 'text-xl' : 'text-3xl'} text-white font-bold leading-none`}>
              Verdara AI Tutor
            </h3>
            {context?.courseTitle && !compact && (
              <p className="text-[11px] text-linden/90 truncate font-semibold mt-0.5">
                Grounded in: {context.courseTitle}
              </p>
            )}
          </div>
        </div>
      </div>

      {!isApiConfigured() && (
        <div role="status" className="border-b border-amber-300 bg-amber-50 px-3 py-2 text-xs leading-5 text-amber-950">
          {API_UNAVAILABLE_MESSAGE}
        </div>
      )}

      <div
        className={`flex-1 overflow-y-auto ${
          compact ? 'p-2.5 space-y-2.5 text-xs' : 'p-6 space-y-6 text-sm'
        } bg-parchment/40`}
      >
        {messages.map((msg, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            className={`flex gap-2 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}
          >
            <div
              className={`${
                compact ? 'w-6 h-6 text-xs' : 'w-10 h-10'
              } rounded-full flex items-center justify-center shrink-0 ${
                msg.role === 'user' ? 'bg-ember text-white' : 'bg-moss text-white'
              }`}
            >
              {msg.role === 'user' ? <User size={compact ? 12 : 20} /> : <Bot size={compact ? 12 : 20} />}
            </div>
            <div
              className={`max-w-[85%] ${compact ? 'p-2 rounded-xl text-xs' : 'p-4 rounded-2xl'} ${
                msg.role === 'user'
                  ? 'bg-white border border-linden rounded-tr-none text-pine'
                  : 'bg-linden/40 border border-moss/30 rounded-tl-none text-pine'
              }`}
            >
              <p className="whitespace-pre-wrap leading-relaxed">{msg.text}</p>
            </div>
          </motion.div>
        ))}
        {isLoading && (
          <div className="flex gap-2">
            <div
              className={`${
                compact ? 'w-6 h-6 text-xs' : 'w-10 h-10'
              } rounded-full bg-moss text-white flex items-center justify-center shrink-0`}
            >
              <Bot size={compact ? 12 : 20} />
            </div>
            <div
              className={`bg-linden/40 border border-moss/30 ${
                compact ? 'p-2 rounded-xl' : 'p-4 rounded-2xl'
              } rounded-tl-none flex gap-1.5 items-center`}
            >
              <div className="w-1.5 h-1.5 bg-moss rounded-full animate-bounce" />
              <div className="w-1.5 h-1.5 bg-moss rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
              <div className="w-1.5 h-1.5 bg-moss rounded-full animate-bounce" style={{ animationDelay: '0.4s' }} />
            </div>
          </div>
        )}
        <div ref={endRef} />
      </div>

      <form
        onSubmit={sendMessage}
        className={`${compact ? 'p-2 gap-2' : 'p-4 gap-4'} bg-white border-t border-linden flex items-center`}
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask a question about this lesson..."
          className={`flex-1 bg-parchment/60 border border-linden rounded-full ${
            compact ? 'px-3 py-1.5 text-xs' : 'px-6 py-3 text-sm'
          } text-pine focus:outline-none focus:border-moss`}
        />
        <button
          type="submit"
          disabled={!isApiConfigured() || isLoading || !input.trim()}
          aria-label="Send message"
          className={`bg-moss text-white ${
            compact ? 'w-7 h-7' : 'w-12 h-12'
          } rounded-full flex items-center justify-center disabled:opacity-50 hover:bg-pine transition-colors cursor-pointer shrink-0`}
        >
          <Send size={compact ? 12 : 18} />
        </button>
      </form>
    </div>
  );
}
