import { useEffect, useRef, useState } from 'react';
import ReactMarkdown from 'react-markdown';
import {
  Sparkles,
  X,
  Send,
  ArrowUpRight,
  Phone,
  RotateCcw,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  PHONE_DISPLAY,
  PHONE_TEL_HREF,
  SalonCmsData,
  buildWhatsAppUrl,
} from '../data/salonData';
import { useSalonCms } from '../context/SalonCmsContext';

interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  followUps?: string[];
  retryPrompt?: string;
}

interface FoxConciergeChatProps {
  externalPrompt: string | null;
  onConsumeExternalPrompt: () => void;
}

const STARTER_PROMPTS = [
  'Recommend a stylist for balayage & layers',
  'Tell me about hijabi-friendly bridal suites',
  'Best Skeyndor facial for Kashmir weather?',
  'Branch locations & hours in Srinagar',
];

const INITIAL_MESSAGE: ChatMessage = {
  id: 'welcome',
  role: 'model',
  text: 'Welcome to **FOX — The Luxury Salon**. I am your **FOX AI** beauty & bridal concierge across Sanat Nagar, Lal Bazar, and Sonwar Bagh.\n\nAsk me about hair artistry, Kashmiri bridal couture, Skeyndor skincare, or booking a private hijabi-friendly suite.',
};

/**
 * Smart Built-In Salon Concierge Fallback Engine:
 * Guarantees the chat NEVER breaks or hits a dead end if the live Gemini API key
 * is unavailable or offline—answers using the salon's live editable CMS catalog.
 */
function buildSmartOfflineReply(
  query: string,
  cmsData: SalonCmsData
): { text: string; followUps: string[] } {
  const q = query.toLowerCase();

  if (q.includes('hijab') || q.includes('private') || q.includes('female') || q.includes('suite')) {
    return {
      text: `Yes — **FOX — The Luxury Salon** is known across Srinagar for our **private hijabi-friendly suites** managed by **Saiqa**.\n\n- Completely enclosed private styling & bridal rooms\n- Exclusively female specialist team available on request\n- Available at **${cmsData.branches[0]?.name || 'Sanat Nagar Flagship'}** and sister studios\n\nTap **Book on WhatsApp** below to reserve your private suite at **${PHONE_DISPLAY}**.`,
      followUps: ['Bridal couture with Leeza & Palavi', 'Sanat Nagar branch directions'],
    };
  }

  if (q.includes('bridal') || q.includes('nikah') || q.includes('walima') || q.includes('makeup') || q.includes('mehndi')) {
    const bridalItems = cmsData.services
      .filter((s) => s.category === 'Bridal & Makeup')
      .slice(0, 3)
      .map((s) => `- **${s.name}** (${s.duration} · Lead: ${s.specialist})`)
      .join('\n');
    return {
      text: `Our Kashmiri Bridal Couture team is led by **Leeza** (Airbrush & HD Bridal Makeup) and **Palavi** (Bridal Hair & Dupatta Draping), with dedicated private suites:\n\n${bridalItems}\n\nAll bridal quotes are customized during a complimentary consultation with **Saiqa** on WhatsApp (**${PHONE_DISPLAY}**).`,
      followUps: ['Tell me about hijabi-friendly bridal suites', 'Pre-bridal Skeyndor facials'],
    };
  }

  if (q.includes('hair') || q.includes('balayage') || q.includes('keratin') || q.includes('cut') || q.includes('color') || q.includes('layer')) {
    const hairItems = cmsData.services
      .filter((s) => s.category === 'Hair Artistry')
      .slice(0, 3)
      .map((s) => `- **${s.name}** (${s.duration} · Lead: ${s.specialist})`)
      .join('\n');
    return {
      text: `For luxury hair artistry in Srinagar, our senior specialists are **Mehak** (Global Color, Balayage & Keratin) and **Shubham & Ibrahim** (Architectural Cuts & Long Layers):\n\n${hairItems}\n\nShare your hair length or inspiration photo on WhatsApp (**${PHONE_DISPLAY}**) for a personalized consultation quote.`,
      followUps: ['Book with Mehak for balayage', 'Branch locations & hours in Srinagar'],
    };
  }

  if (q.includes('skin') || q.includes('facial') || q.includes('skeyndor') || q.includes('spa') || q.includes('dry')) {
    const skinItems = cmsData.services
      .filter((s) => s.category === 'Skin & Anti-Aging Spa')
      .map((s) => `- **${s.name}** (${s.duration} · ${s.specialist})`)
      .join('\n');
    return {
      text: `For Kashmir’s dry mountain air, we specialize in Spanish clinical **Skeyndor** barrier-repair & glow facials:\n\n${skinItems}\n\nOur skin specialists customize every protocol to your skin barrier during your visit.`,
      followUps: ['Book a Skeyndor facial consultation', 'Explore nail & hand spa rituals'],
    };
  }

  if (q.includes('branch') || q.includes('location') || q.includes('where') || q.includes('hour') || q.includes('open') || q.includes('address')) {
    const branchList = cmsData.branches
      .map((b) => `- **${b.name}:** ${b.shortAddress} (*${b.hours}*)`)
      .join('\n');
    return {
      text: `**FOX — The Luxury Salon** welcomes guests daily from **10:00 AM – 9:00 PM** across **${cmsData.branches.length} Srinagar studios**:\n\n${branchList}\n\nCall or WhatsApp **${PHONE_DISPLAY}** for instant slot confirmation.`,
      followUps: ['Tell me about hijabi-friendly bridal suites', 'Recommend a hair stylist'],
    };
  }

  if (q.includes('men') || q.includes('groom') || q.includes('beard') || q.includes('malkit')) {
    return {
      text: `Our **Men’s Luxury Grooming** lounge is led by **Malkit** & **Shubham**, offering Executive Precision Haircuts, Hot Towel Beard Sculpting, and the **Kashmiri Groom Pre-Wedding Ritual**.\n\nVisit Sanat Nagar, Lal Bazar, or Sonwar Bagh daily between **10:00 AM – 9:00 PM**.`,
      followUps: ['Branch locations & hours in Srinagar', 'Book with Malkit'],
    };
  }

  return {
    text: `At **FOX — The Luxury Salon** (Srinagar), we specialize in **Hair Artistry** (*Mehak, Shubham & Ibrahim*), **Kashmiri Bridal Couture** (*Leeza & Palavi*), **Skeyndor Clinical Skincare**, **Nail Artistry**, and **Men’s Grooming** (*Malkit*) — with private hijabi-friendly suites managed by **Saiqa**.\n\nAll services are **consultation-quoted** via WhatsApp at **${PHONE_DISPLAY}** (Open Daily, 10:00 AM – 9:00 PM).`,
    followUps: [
      'Recommend a stylist for balayage & layers',
      'Tell me about hijabi-friendly bridal suites',
      'Branch locations & hours in Srinagar',
    ],
  };
}

function getContextFollowUps(userPrompt: string): string[] {
  const q = userPrompt.toLowerCase();
  if (q.includes('bridal') || q.includes('makeup')) {
    return ['Private hijabi bridal suite details', 'Pre-bridal Skeyndor facials'];
  }
  if (q.includes('hair') || q.includes('balayage') || q.includes('keratin')) {
    return ['How long does balayage take?', 'Sanat Nagar studio hours'];
  }
  if (q.includes('branch') || q.includes('hour')) {
    return ['Book a private hijabi suite', 'Meet our senior artists'];
  }
  return ['Bridal couture consultation', 'Branch locations in Srinagar'];
}

export function FoxConciergeChat({
  externalPrompt,
  onConsumeExternalPrompt,
}: FoxConciergeChatProps) {
  const { cmsData } = useSalonCms();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([INITIAL_MESSAGE]);
  const [input, setInput] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [sendPulse, setSendPulse] = useState(false);
  const threadEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (isOpen) {
      threadEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen, isSending]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen]);

  const sendMessage = async (rawText: string) => {
    const trimmed = rawText.trim();
    if (!trimmed || isSending) return;

    setSendPulse(true);
    window.setTimeout(() => setSendPulse(false), 260);

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      text: trimmed,
    };

    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setInput('');
    setIsSending(true);

    try {
      const payloadMessages = nextHistory.map((m) => ({
        role: m.role,
        text: m.text,
      }));

      const siteContext = {
        services: cmsData.services.map((s) => ({
          name: s.name,
          category: s.category,
          specialist: s.specialist,
          duration: s.duration,
        })),
        artisans: cmsData.artisans.map((a) => ({
          name: a.name,
          role: a.role,
        })),
        branches: cmsData.branches.map((b) => ({
          name: b.name,
          address: b.fullAddress,
          hours: b.hours,
          phone: b.phone,
        })),
      };

      const res = await fetch('/api/concierge', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: payloadMessages,
          siteContext,
        }),
      });

      const data = (await res.json()) as {
        text?: string;
        error?: string;
      };

      if (!res.ok || !data.text) {
        const fallback = buildSmartOfflineReply(trimmed, cmsData);
        setMessages((prev) => [
          ...prev,
          {
            id: `fallback-${Date.now()}`,
            role: 'model',
            text: fallback.text,
            followUps: fallback.followUps,
            retryPrompt: trimmed,
          },
        ]);
        return;
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `model-${Date.now()}`,
          role: 'model',
          text: data.text!,
          followUps: getContextFollowUps(trimmed),
        },
      ]);
    } catch {
      const fallback = buildSmartOfflineReply(trimmed, cmsData);
      setMessages((prev) => [
        ...prev,
        {
          id: `fallback-${Date.now()}`,
          role: 'model',
          text: fallback.text,
          followUps: fallback.followUps,
          retryPrompt: trimmed,
        },
      ]);
    } finally {
      setIsSending(false);
    }
  };

  useEffect(() => {
    if (!externalPrompt) return;
    setIsOpen(true);
    void sendMessage(externalPrompt);
    onConsumeExternalPrompt();
  }, [externalPrompt, onConsumeExternalPrompt]);

  const latestContextForWhatsApp = (() => {
    const lastUser = [...messages].reverse().find((m) => m.role === 'user');
    if (lastUser) {
      return `Hello FOX — The Luxury Salon! I was speaking with FOX AI regarding: "${lastUser.text}". I would like to book an appointment & consultation quote.`;
    }
    return 'Hello FOX — The Luxury Salon! I would like to book an appointment in Srinagar.';
  })();

  return (
    <>
      {/* Floating FOX AI Orb:
          - Mobile (<768px): Compact circular w-12 h-12 orb strictly at fixed bottom-[86px] right-4 z-40
          - Desktop (>=768px): Sleek luminous liquid-glass pill at bottom-6 right-6 */}
      <AnimatePresence>
        {!isOpen && (
          <div className="fixed bottom-[86px] right-4 md:bottom-6 md:right-6 z-40">
            <motion.button
              key="concierge-fab"
              initial={{ opacity: 0, scale: 0.8, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8, y: 12 }}
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.92 }}
              transition={{ type: 'spring', stiffness: 400, damping: 26 }}
              type="button"
              onClick={() => setIsOpen(true)}
              aria-label="Open FOX AI Concierge"
              className="ai-orb-glow btn-sheen relative w-12 h-12 md:w-auto md:h-12 md:px-5 rounded-full flex items-center justify-center gap-2 bg-gradient-to-br from-[#F5D376] via-[#D4AF37] to-[#9E7B2F] text-[#070709] border border-white/45 cursor-pointer whitespace-nowrap"
            >
              <Sparkles className="w-5 h-5 shrink-0" strokeWidth={2.2} aria-hidden="true" />
              <span className="hidden md:inline text-sm font-semibold tracking-wide">
                FOX AI
              </span>
            </motion.button>
          </div>
        )}
      </AnimatePresence>

      {/* Fluid Spring Opening Liquid-Glass Chat Sheet */}
      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 md:inset-auto md:bottom-6 md:right-6 z-50 flex items-end md:block">
            {/* Mobile Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.24 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-[#070709]/75 backdrop-blur-md md:hidden"
              aria-hidden="true"
            />

            <motion.div
              key="concierge-panel"
              initial={{
                opacity: 0,
                scale: 0.8,
                y: 20,
                filter: 'blur(8px)',
              }}
              animate={{
                opacity: 1,
                scale: 1,
                y: 0,
                filter: 'blur(0px)',
              }}
              exit={{
                opacity: 0,
                scale: 0.85,
                y: 20,
                filter: 'blur(6px)',
              }}
              transition={{
                duration: 0.34,
                ease: [0.22, 1, 0.36, 1],
              }}
              style={{ transformOrigin: 'bottom right' }}
              role="dialog"
              aria-label="FOX AI Concierge"
              className="relative z-10 w-full md:w-[412px] h-[84svh] md:h-[560px] max-h-[88svh] rounded-t-[32px] md:rounded-[28px] liquid-glass-sheet border-t md:border border-white/[0.24] text-white flex flex-col overflow-hidden"
            >
              {/* Mobile Top Drag Handle Bar */}
              <div
                aria-hidden="true"
                className="w-10 h-1.5 rounded-full bg-white/25 mx-auto mt-2.5 mb-0.5 md:hidden shrink-0"
              />

              {/* Sleek Compact Header (h-14) */}
              <div className="h-14 px-4 sm:px-5 border-b border-white/12 bg-white/[0.03] flex items-center justify-between gap-3 shrink-0">
                <div className="flex items-center gap-3 min-w-0">
                  <motion.div
                    animate={{
                      scale: [1, 1.08, 1],
                      boxShadow: [
                        '0 0 10px rgba(229,193,88,0.35)',
                        '0 0 20px rgba(229,193,88,0.65)',
                        '0 0 10px rgba(229,193,88,0.35)',
                      ],
                    }}
                    transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
                    className="w-9 h-9 rounded-full bg-gradient-to-br from-[#E5C158] via-[#D4AF37] to-[#8A6D2F] flex items-center justify-center text-[#060608] border border-white/40 shrink-0"
                  >
                    <Sparkles className="w-4 h-4" strokeWidth={2.2} aria-hidden="true" />
                  </motion.div>
                  <div className="min-w-0">
                    <div className="font-editorial text-lg font-semibold text-[#F8F6F2] leading-none tracking-wide">
                      FOX AI
                    </div>
                    <p className="text-[11px] text-[#E5C158] truncate mt-0.5">
                      Sample Salon Concierge
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  aria-label="Close FOX AI Concierge"
                  className="w-9 h-9 rounded-full flex items-center justify-center liquid-glass-tile text-[#DDD7CE] hover:text-[#E5C158] hover:border-[#E5C158]/60 transition-colors cursor-pointer shrink-0"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Scrollable Message Thread */}
              <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3.5">
                {messages.map((msg, idx) => {
                  const isLatestModel =
                    msg.role === 'model' && idx === messages.length - 1 && !isSending;

                  return (
                    <motion.div
                      key={msg.id}
                      initial={{
                        opacity: 0,
                        y: msg.role === 'user' ? 14 : 10,
                        scale: 0.96,
                      }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      transition={{
                        duration: 0.28,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className={`flex flex-col ${
                        msg.role === 'user' ? 'items-end' : 'items-start'
                      }`}
                    >
                      <div
                        className={`max-w-[88%] px-4 py-3 rounded-[22px] text-xs sm:text-[13px] leading-relaxed ${
                          msg.role === 'user'
                            ? 'bg-gradient-to-br from-[#E5C158] via-[#D4AF37] to-[#C29B28] text-[#060608] font-medium rounded-br-md shadow-[0_8px_24px_rgba(212,175,55,0.28),inset_0_1px_1px_rgba(255,255,255,0.45)]'
                            : 'liquid-glass-tile text-[#F8F6F2] rounded-bl-md'
                        }`}
                      >
                        {msg.role === 'model' ? (
                          <div className="prose prose-invert prose-xs max-w-none [&_p]:my-1.5 [&_ul]:my-1.5 [&_ul]:pl-4 [&_li]:my-0.5 [&_strong]:text-[#E5C158] [&_p]:text-[#F8F6F2] [&_li]:text-[#DDD7CE]">
                            <ReactMarkdown>{msg.text}</ReactMarkdown>
                          </div>
                        ) : (
                          <span>{msg.text}</span>
                        )}

                        {msg.retryPrompt && (
                          <div className="mt-2.5 pt-2 border-t border-white/10 flex flex-wrap items-center gap-2">
                            <button
                              type="button"
                              onClick={() => void sendMessage(msg.retryPrompt!)}
                              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/[0.08] border border-white/15 text-[10px] font-medium text-[#DDD7CE] hover:border-[#E5C158] hover:text-[#E5C158] cursor-pointer"
                            >
                              <RotateCcw className="w-3 h-3" />
                              <span>Ask Live AI</span>
                            </button>
                            <a
                              href={PHONE_TEL_HREF}
                              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/[0.08] border border-white/15 text-[10px] font-medium text-[#DDD7CE] hover:border-[#E5C158] hover:text-[#E5C158]"
                            >
                              <Phone className="w-3 h-3 text-[#E5C158]" />
                              <span>Call {PHONE_DISPLAY}</span>
                            </a>
                          </div>
                        )}
                      </div>

                      {/* Quick-Tap Follow-Up Suggestion Chips */}
                      {isLatestModel && msg.followUps && msg.followUps.length > 0 && (
                        <motion.div
                          initial={{ opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.12, duration: 0.24 }}
                          className="mt-2 flex flex-wrap gap-1.5 max-w-[95%]"
                        >
                          {msg.followUps.map((chip) => (
                            <button
                              key={chip}
                              type="button"
                              onClick={() => void sendMessage(chip)}
                              className="min-h-[34px] px-3 py-1.5 rounded-full liquid-glass-tile text-[11px] text-[#E5C158] hover:border-[#E5C158]/65 hover:bg-white/[0.1] transition-colors cursor-pointer"
                            >
                              {chip}
                            </button>
                          ))}
                        </motion.div>
                      )}
                    </motion.div>
                  );
                })}

                {/* Animated 3-Dot Liquid-Gold Breathing Typing Indicator */}
                {isSending && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    className="inline-flex items-center gap-2 px-4 py-3 rounded-[20px] rounded-bl-md liquid-glass-tile"
                  >
                    {[0, 1, 2].map((dot) => (
                      <motion.span
                        key={dot}
                        className="w-2 h-2 rounded-full bg-gradient-to-br from-[#F4DC8B] to-[#D4AF37]"
                        animate={{
                          opacity: [0.35, 1, 0.35],
                          scale: [0.82, 1.18, 0.82],
                          y: [0, -3, 0],
                        }}
                        transition={{
                          duration: 0.95,
                          repeat: Infinity,
                          delay: dot * 0.16,
                          ease: 'easeInOut',
                        }}
                      />
                    ))}
                    <span className="text-[11px] text-[#DDD7CE] ml-1">
                      FOX AI is composing...
                    </span>
                  </motion.div>
                )}

                {messages.length === 1 && !isSending && (
                  <div className="pt-1 space-y-2">
                    <p className="text-[11px] text-[#DDD7CE]/75 px-1">
                      Quick concierge prompts
                    </p>
                    <div className="flex flex-col gap-2">
                      {STARTER_PROMPTS.map((q) => (
                        <button
                          key={q}
                          type="button"
                          onClick={() => void sendMessage(q)}
                          className="min-h-[44px] text-left text-xs px-4 py-2.5 rounded-[20px] liquid-glass-tile text-[#F8F6F2] hover:border-[#E5C158]/60 hover:text-[#E5C158] transition-all cursor-pointer"
                        >
                          {q}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                <div ref={threadEndRef} />
              </div>

              {/* WhatsApp Quick Booking Strip */}
              <div className="px-4 py-2.5 bg-white/[0.03] border-t border-white/10 flex items-center justify-between gap-2 shrink-0">
                <span className="text-[11px] text-[#DDD7CE]/80 truncate">
                  Need a custom quote now?
                </span>
                <a
                  href={buildWhatsAppUrl(latestContextForWhatsApp)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#E5C158]/18 border border-[#E5C158]/45 text-[11px] font-semibold text-[#E5C158] hover:bg-[#E5C158] hover:text-[#060608] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Book on WhatsApp</span>
                  <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                </a>
              </div>

              {/* Liquid-Glass Pill Input Bar with Press-Pulse Send Button */}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  void sendMessage(input);
                }}
                className="p-3 pb-safe border-t border-white/12 bg-white/[0.02] flex items-center gap-2 shrink-0"
              >
                <label htmlFor="concierge-input" className="sr-only">
                  Ask FOX AI Concierge
                </label>
                <input
                  id="concierge-input"
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  disabled={isSending}
                  placeholder="Ask about services, bridal, stylists..."
                  className="flex-1 min-h-[44px] rounded-full liquid-glass-tile px-4 py-2.5 text-xs sm:text-sm text-[#F8F6F2] placeholder:text-[#DDD7CE]/55 focus:outline-none focus:border-[#E5C158]/65"
                />
                <motion.button
                  type="submit"
                  disabled={isSending || !input.trim()}
                  aria-label="Send message"
                  animate={sendPulse ? { scale: [1, 0.86, 1.08, 1] } : { scale: 1 }}
                  whileTap={{ scale: 0.9 }}
                  transition={{ duration: 0.24 }}
                  className="w-11 h-11 rounded-full flex items-center justify-center bg-gradient-to-r from-[#D4AF37] via-[#E5C158] to-[#C8A22B] text-[#060608] hover:shadow-[0_0_20px_rgba(229,193,88,0.5)] disabled:opacity-40 transition-all shrink-0 cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                </motion.button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
