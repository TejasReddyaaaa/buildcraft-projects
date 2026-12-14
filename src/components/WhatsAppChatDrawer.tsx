import { useEffect, useState } from 'react';
import { Mail, MessageCircle, Send, X } from 'lucide-react';
import {
  CONTACT_EMAIL,
  MAJOR_PRICE_RANGE,
  MINOR_PRICE_RANGE,
  buildMailtoUrl,
  buildWhatsAppUrl,
} from '../data/projects';

interface WhatsAppChatDrawerProps {
  isOpen: boolean;
  onOpen: () => void;
  onClose: () => void;
  whatsappNumber: string;
}

const QUICK_PROMPTS = [
  {
    label: `Minor (${MINOR_PRICE_RANGE})`,
    message: `Hi BuildCraft! I want to book a slot for a Basic / Minor Project (${MINOR_PRICE_RANGE}, negotiable by domain). Could you share ready topics?`,
  },
  {
    label: `Major (${MAJOR_PRICE_RANGE})`,
    message: `Hi BuildCraft! I want to book a slot for a Final-Year Major Project (${MAJOR_PRICE_RANGE}, negotiable by domain) with full guide and viva support.`,
  },
  {
    label: 'Negotiate Domain Rate',
    message:
      'Hi! I have a specific college project domain and syllabus. Can we discuss a negotiable student price and slot timing?',
  },
  {
    label: 'Book Consultation Slot',
    message:
      'Hi! I would like to reserve a quick consultation slot today to finalize my Minor/Major project topic.',
  },
];

export function WhatsAppChatDrawer({
  isOpen,
  onOpen,
  onClose,
  whatsappNumber,
}: WhatsAppChatDrawerProps) {
  const [message, setMessage] = useState(QUICK_PROMPTS[0].message);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const waHref = buildWhatsAppUrl(
    whatsappNumber,
    message.trim() || 'Hi BuildCraft! I want to book a Minor or Major project slot.'
  );

  const mailHref = buildMailtoUrl(
    'Project Inquiry — BuildCraft',
    message.trim() ||
      `Hi BuildCraft Team,\n\nI would like further details on Basic/Minor (${MINOR_PRICE_RANGE}) and Major (${MAJOR_PRICE_RANGE}) projects.`
  );

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 flex flex-col items-end">
      {isOpen && (
        <div
          role="dialog"
          aria-label="WhatsApp quick chat"
          className="mb-3 w-[calc(100vw-2rem)] sm:w-[360px] bg-[#0B101A] border border-white/15 rounded-xl shadow-2xl overflow-hidden text-white"
        >
          <div className="bg-[#070B12] border-b border-white/10 px-5 py-4 flex items-center justify-between gap-4">
            <div>
              <p className="text-sm font-semibold text-white">Direct WhatsApp Desk</p>
              <p className="text-xs text-emerald-400 font-mono tabular-nums mt-0.5">
                Minor {MINOR_PRICE_RANGE} · Major {MAJOR_PRICE_RANGE}
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close WhatsApp chat panel"
              className="p-1.5 rounded-md text-zinc-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="p-4 space-y-4">
            <div>
              <p className="text-xs font-medium text-zinc-400 mb-2">Choose a quick intent</p>
              <div className="grid grid-cols-2 gap-2">
                {QUICK_PROMPTS.map((item) => {
                  const selected = message === item.message;
                  return (
                    <button
                      key={item.label}
                      type="button"
                      onClick={() => setMessage(item.message)}
                      className={`px-2.5 py-2 text-xs font-medium rounded-lg border text-left transition-colors duration-150 cursor-pointer truncate ${
                        selected
                          ? 'bg-emerald-400/15 border-emerald-400 text-emerald-300'
                          : 'bg-[#070B12] border-white/10 text-zinc-300 hover:border-white/25'
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label
                htmlFor="wa-quick-message"
                className="block text-xs font-medium text-zinc-400 mb-1.5"
              >
                Your message
              </label>
              <textarea
                id="wa-quick-message"
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full px-3 py-2 text-sm bg-[#070B12] border border-white/15 rounded-lg text-white focus:border-emerald-400 transition-colors resize-none"
              />
            </div>

            <div className="space-y-2">
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 text-sm font-semibold text-[#05070B] bg-emerald-400 hover:bg-emerald-300 rounded-lg transition-colors duration-150 whitespace-nowrap"
              >
                <Send className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Start WhatsApp Chat</span>
              </a>

              <a
                href={mailHref}
                className="w-full inline-flex items-center justify-center gap-1.5 min-h-[36px] px-3 py-1.5 text-xs font-medium text-zinc-400 hover:text-white transition-colors"
              >
                <Mail className="w-3.5 h-3.5 shrink-0 text-cyan-400" aria-hidden="true" />
                <span>Or mail {CONTACT_EMAIL}</span>
              </a>
            </div>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={isOpen ? onClose : onOpen}
        aria-expanded={isOpen}
        aria-label={isOpen ? 'Close WhatsApp chat' : 'Open WhatsApp chat'}
        className="inline-flex items-center gap-2 h-11 px-4 rounded-lg bg-emerald-400 hover:bg-emerald-300 text-[#05070B] text-sm font-semibold shadow-lg transition-colors duration-150 whitespace-nowrap cursor-pointer"
      >
        {isOpen ? (
          <>
            <X className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Close</span>
          </>
        ) : (
          <>
            <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>WhatsApp Chat</span>
          </>
        )}
      </button>
    </div>
  );
}
