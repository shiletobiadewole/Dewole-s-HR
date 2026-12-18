import React, {useEffect, useRef, useState} from 'react';
import {AlertCircle, MessageSquare, Send, X} from 'lucide-react';
import {APP_CONFIG} from '../config';

interface ChatMessage {
  id: string;
  role: 'assistant' | 'user' | 'error';
  text: string;
}

/**
 * Fixed bottom-right n8n AI Chatbot widget.
 * Uses APP_CONFIG.N8N_CHAT_ENDPOINT — clearly indicates placeholder mode until configured.
 */
export const ChatWidget: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'assistant',
      text: "Welcome to Dewole's. Send a message with any questions about our open roles or collection, or email hello@dewolehr.com.",
    },
  ]);

  const inputRef = useRef<HTMLInputElement | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!open) return;
    inputRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed || loading) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: trimmed,
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');

    if (!APP_CONFIG.N8N_CHAT_ENDPOINT) {
      setMessages((prev) => [
        ...prev,
        {
          id: `e-${Date.now()}`,
          role: 'error',
          text: 'Direct chat is temporarily offline. Please reach our team at hello@dewolehr.com or via the Contact page.',
        },
      ]);
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(APP_CONFIG.N8N_CHAT_ENDPOINT, {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({message: trimmed}),
      });
      if (!res.ok) {
        throw new Error(`Chat endpoint responded with HTTP ${res.status}`);
      }
      const data = await res.json();
      const reply =
        typeof data?.message === 'string'
          ? data.message
          : typeof data?.output === 'string'
            ? data.output
            : JSON.stringify(data);
      setMessages((prev) => [
        ...prev,
        {id: `a-${Date.now()}`, role: 'assistant', text: reply},
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `err-${Date.now()}`,
          role: 'error',
          text: 'Unable to reach the chat endpoint right now. Please try again shortly or use the Contact page.',
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40">
      {open && (
        <section
          role="dialog"
          aria-modal="false"
          aria-label="Dewole's Assistant Chat"
          className="mb-3 w-[calc(100vw-2rem)] max-w-[360px] bg-[#FBF4E7] text-[#171315] border border-[rgba(23,19,21,0.28)] shadow-2xl flex flex-col overflow-hidden"
        >
          <div className="px-4 py-3.5 bg-[#202020] text-[#F3E4C9] flex items-center justify-between gap-3 border-b border-[rgba(252,54,54,0.35)]">
            <div>
              <h2 className="font-display font-bold text-base leading-tight">
                Dewole&apos;s Chat
              </h2>
              <p className="text-[11px] text-[#E7D6B9]">
                Lagos · London · International
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                triggerRef.current?.focus();
              }}
              aria-label="Close chat panel"
              className="w-9 h-9 flex items-center justify-center border border-[rgba(243,228,201,0.28)] text-[#F3E4C9] hover:bg-[#E56B6F] hover:text-[#171315] transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div
            aria-live="polite"
            className="p-4 space-y-3 max-h-[280px] overflow-y-auto text-sm bg-[#FBF4E7]"
          >
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`p-3 leading-relaxed ${
                  msg.role === 'user'
                    ? 'bg-[#202020] text-[#F3E4C9] ml-6'
                    : msg.role === 'error'
                      ? 'bg-[#FEE2E2] text-[#7F1D1D] border border-[#7F1D1D]/40 flex items-start gap-2'
                      : 'bg-[#F3E4C9] text-[#171315] mr-4 border border-[rgba(23,19,21,0.12)]'
                }`}
              >
                {msg.role === 'error' && (
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                )}
                <span>{msg.text}</span>
              </div>
            ))}
            {loading && (
              <p className="text-xs text-[#4E4548] italic">Waiting for response…</p>
            )}
          </div>

          <form
            onSubmit={handleSend}
            className="p-3 border-t border-[rgba(23,19,21,0.16)] bg-white flex items-center gap-2"
          >
            <label htmlFor="dewoles-chat-input" className="sr-only">
              Type a message
            </label>
            <input
              ref={inputRef}
              id="dewoles-chat-input"
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Write a message..."
              className="flex-1 min-h-[42px] px-3 text-sm text-[#171315] placeholder:text-[#4E4548] bg-white border border-[rgba(23,19,21,0.28)] focus:border-[#202020] focus:outline-none"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              aria-label="Send chat message"
              className="min-w-[42px] min-h-[42px] bg-[#E56B6F] text-[#171315] flex items-center justify-center hover:bg-[#ec8185] disabled:opacity-50 transition-colors"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </section>
      )}

      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label={open ? 'Close chat assistant' : 'Open chat assistant'}
        className="ml-auto min-h-[52px] min-w-[52px] px-4 rounded-full bg-[#202020] text-[#F3E4C9] border-2 border-[#FC3636] shadow-xl flex items-center justify-center gap-2 hover:bg-[#171315] transition-colors"
      >
        {open ? (
          <X className="w-5 h-5" aria-hidden="true" />
        ) : (
          <>
            <MessageSquare className="w-5 h-5 text-[#FC3636]" aria-hidden="true" />
            <span className="text-xs font-semibold uppercase tracking-[0.08em] hidden sm:inline">
              Chat
            </span>
          </>
        )}
      </button>
    </div>
  );
};
