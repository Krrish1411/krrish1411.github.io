import React, { useState, forwardRef, useImperativeHandle } from 'react';
import {
  Send,
  CheckCircle2,
  AlertCircle,
  Copy,
  Check,
  ArrowUpRight,
  Coffee,
  Mail,
} from 'lucide-react';
import { PROFILE, SOCIAL_LINKS } from '../data/portfolioData';
import { MotionReveal } from './MotionReveal';
import { TiltCard } from './TiltCard';

export interface ContactSectionHandle {
  setTopicAndFocus: (topic: string) => void;
}

export const ContactSection = forwardRef<ContactSectionHandle>((_, ref) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('general');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; message: string } | null>(
    null
  );
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [honeypot, setHoneypot] = useState('');

  useImperativeHandle(ref, () => ({
    setTopicAndFocus: (newTopic: string) => {
      setTopic(newTopic);
      const element = document.getElementById('connect');
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
        setTimeout(() => {
          const input = document.getElementById('contactName');
          if (input) input.focus();
        }, 450);
      }
    },
  }));

  const handleCopy = (value: string, key: string) => {
    navigator.clipboard.writeText(value);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const renderSocialIcon = (platform: string) => {
    switch (platform.toLowerCase()) {
      case 'linkedin':
        return (
          <svg className="w-4 h-4 fill-current text-[#0A66C2] dark:text-[#60A5FA] shrink-0" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
          </svg>
        );
      case 'github':
        return (
          <svg className="w-4 h-4 fill-current text-ink shrink-0" viewBox="0 0 24 24" aria-hidden="true">
            <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
          </svg>
        );
      case 'telegram':
        return (
          <svg className="w-4 h-4 fill-current text-[#229ED9] shrink-0" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 0c-6.627 0-12 5.373-12 12s5.373 12 12 12 12-5.373 12-12-5.373-12-12-12zm5.894 8.221l-1.97 9.28c-.145.658-.537.818-1.084.508l-3-2.21-1.446 1.394c-.14.18-.357.295-.6.295-.002 0-.003 0-.005 0l.213-3.054 5.56-5.022c.24-.213-.054-.334-.373-.121l-6.869 4.326-2.96-.924c-.643-.204-.657-.643.136-.953l11.57-4.461c.537-.197 1.006.128.828.942z" />
          </svg>
        );
      case 'instagram':
        return (
          <svg className="w-4 h-4 fill-current text-[#E1306C] shrink-0" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
          </svg>
        );
      case 'snapchat':
        return (
          <svg
            className="w-[18px] h-[18px] shrink-0"
            viewBox="-1.2 -1.2 26.4 26.4"
            aria-hidden="true"
          >
            <path
              fill="#FFFC00"
              stroke="#1C1917"
              strokeWidth="1.6"
              strokeLinejoin="round"
              d="M12.206.793c.99 0 4.347.276 5.93 3.821.529 1.193.403 3.219.299 4.847l-.003.06c-.012.18-.022.345-.03.51.075.045.203.09.401.09.3-.016.659-.12 1.033-.301.165-.088.344-.104.464-.104.182 0 .359.029.509.09.45.149.734.479.734.838.015.449-.39.839-1.213 1.168-.089.029-.209.075-.344.119-.45.135-1.139.36-1.333.81-.09.224-.061.524.12.868l.015.015c.06.136 1.526 3.475 4.791 4.014.255.044.435.27.42.509 0 .075-.015.149-.045.225-.24.569-1.273.988-3.146 1.271-.059.091-.12.375-.164.57-.029.179-.074.36-.134.553-.076.271-.27.405-.555.405h-.03c-.135 0-.313-.031-.538-.074-.36-.075-.765-.135-1.273-.135-.3 0-.599.015-.913.074-.6.104-1.123.464-1.723.884-.853.599-1.826 1.288-3.294 1.288-.06 0-.119-.015-.18-.015h-.149c-1.468 0-2.427-.675-3.279-1.288-.599-.42-1.107-.779-1.707-.884-.314-.045-.629-.074-.928-.074-.54 0-.958.089-1.272.149-.211.043-.391.074-.54.074-.374 0-.523-.224-.583-.42-.061-.192-.09-.389-.135-.567-.046-.181-.105-.494-.166-.57-1.918-.222-2.95-.642-3.189-1.226-.031-.063-.052-.15-.055-.225-.015-.243.165-.465.42-.509 3.264-.54 4.73-3.879 4.791-4.02l.016-.029c.18-.345.224-.645.119-.869-.195-.434-.884-.658-1.332-.809-.121-.029-.24-.074-.346-.119-1.107-.435-1.257-.93-1.197-1.273.09-.479.674-.793 1.168-.793.146 0 .27.029.383.074.42.194.789.3 1.104.3.234 0 .384-.06.465-.105l-.046-.569c-.098-1.626-.225-3.651.307-4.837C7.392 1.077 10.739.807 11.727.807l.419-.015h.06z"
            />
          </svg>
        );
      case 'whatsapp':
        return (
          <svg className="w-4 h-4 fill-current text-[#16A34A] dark:text-[#4ADE80] shrink-0" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
          </svg>
        );
      default:
        return <Mail className="w-4 h-4 text-accent shrink-0" />;
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (honeypot) return;

    if (!name.trim() || !email.trim() || !message.trim()) {
      setFeedback({ type: 'error', message: 'Please fill in your name, contact, and message.' });
      return;
    }

    setIsSubmitting(true);
    setFeedback(null);

    try {
      const WEB3FORMS_ACCESS_KEY =
        (import.meta as unknown as { env?: Record<string, string> }).env
          ?.VITE_WEB3FORMS_ACCESS_KEY || '8a17518a-9549-4465-b787-48052e6e7e7c';

      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          name,
          email,
          topic,
          message,
          from_name: name,
          replyto: email,
          subject: `[Krish Patel Portfolio] ${topic.toUpperCase()} from ${name}`,
        }),
      });

      const data = await res.json();
      if (data.success) {
        setFeedback({
          type: 'success',
          message: 'Message sent directly to Krish. I usually reply within a day or two.',
        });
        setName('');
        setEmail('');
        setMessage('');
      } else {
        throw new Error(data.message || 'Submission failed');
      }
    } catch {
      setFeedback({
        type: 'error',
        message:
          'Could not send automatically right now. Feel free to email getlifelog@proton.me or message me on Telegram (@Krrish_1411).',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="connect" className="scroll-mt-20 py-20 sm:py-24">
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
        <MotionReveal>
          <div className="max-w-2xl mb-12">
            <div className="flex items-center gap-2 text-sm font-semibold text-ink-muted mb-3">
              <Send className="w-4 h-4 text-accent" />
              <span>06. Say Hi · No Awkward Forms</span>
            </div>
            <h2 className="font-display balance-text text-3xl sm:text-4xl font-bold tracking-tight text-ink mb-3">
              Let's <span className="highlight-sage italic font-serif">Actually Talk</span>
            </h2>
            <p className="text-base sm:text-[17px] text-ink-muted leading-relaxed">
              Whether it's a CA or finance chat, bug feedback on my apps, running tips for 2027,
              teaming up for SK (Sanskriti) NGO, or just dropping a friendly hi — my inbox is open.
            </p>
          </div>
        </MotionReveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left: Branded Social List + Warm Chai / Fund SK NGO Card */}
          <MotionReveal delay={0.05} className="lg:col-span-5 space-y-5">
            <div className="theme-surface divide-y divide-line overflow-hidden">
              {/* Direct Email Copy Row */}
              <button
                type="button"
                onClick={() => handleCopy(PROFILE.email, 'email')}
                className="w-full px-5 py-4 flex items-center justify-between gap-3 text-left hover:bg-surface-subtle/70 transition-colors"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="w-9 h-9 rounded-btn bg-surface-subtle border border-line flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4 text-accent" />
                  </span>
                  <div className="min-w-0">
                    <div className="text-[13px] font-medium text-ink-subtle">Email</div>
                    <div className="text-[15px] font-mono font-medium text-ink truncate">
                      {PROFILE.email}
                    </div>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1 text-[13px] font-semibold text-accent shrink-0">
                  {copiedKey === 'email' ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </span>
              </button>

              {SOCIAL_LINKS.map((soc) => {
                const isWhatsApp = soc.name.toLowerCase() === 'whatsapp';
                if (isWhatsApp) {
                  return (
                    <button
                      key={soc.name}
                      type="button"
                      onClick={() => handleCopy(soc.handle, 'whatsapp')}
                      className="w-full px-5 py-3.5 flex items-center justify-between gap-3 text-left hover:bg-surface-subtle/70 transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <span className="w-9 h-9 rounded-btn bg-surface-subtle border border-line flex items-center justify-center shrink-0">
                          {renderSocialIcon(soc.name)}
                        </span>
                        <div className="flex items-baseline gap-2.5">
                          <span className="text-[15px] font-semibold text-ink">{soc.name}</span>
                          <span className="text-[13px] font-mono text-ink-subtle">{soc.handle}</span>
                        </div>
                      </div>
                      <span className="text-[13px] font-semibold text-accent">
                        {copiedKey === 'whatsapp' ? 'Copied' : 'Copy'}
                      </span>
                    </button>
                  );
                }

                return (
                  <a
                    key={soc.name}
                    href={soc.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-3.5 flex items-center justify-between gap-3 hover:bg-surface-subtle/70 transition-colors group"
                  >
                    <div className="flex items-center gap-3">
                      <span className="w-9 h-9 rounded-btn bg-surface-subtle border border-line flex items-center justify-center shrink-0 group-hover:border-line-strong transition-colors">
                        {renderSocialIcon(soc.name)}
                      </span>
                      <div className="flex items-baseline gap-2.5">
                        <span className="text-[15px] font-semibold text-ink group-hover:text-accent transition-colors">
                          {soc.name}
                        </span>
                        <span className="text-[13px] font-mono text-ink-subtle">{soc.handle}</span>
                      </div>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-ink-muted group-hover:text-accent transition-colors shrink-0" />
                  </a>
                );
              })}
            </div>

            {/* Warm Sticky Card: Buy a Chai / Fund SK NGO */}
            <TiltCard liftY={-4}>
              <div className="sticky-yellow p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="text-base sm:text-lg font-bold font-display">
                    Liked my free apps or want to fund SK NGO?
                  </div>
                  <div className="text-[14.5px] opacity-95 mt-1 leading-snug">
                    Buy a chai for late-night coding or chip in toward our first SK NGO drives.
                  </div>
                </div>
                <a
                  href={PROFILE.buyMeCoffeeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-btn bg-accent hover:bg-accent-hover text-accent-fg text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
                >
                  <Coffee className="w-4 h-4" />
                  <span>Buy a Chai / Fund SK NGO</span>
                </a>
              </div>
            </TiltCard>
          </MotionReveal>

          {/* Right: Clean Direct Message Form */}
          <MotionReveal delay={0.1} className="lg:col-span-7">
            <div className="theme-surface p-6 sm:p-8">
              <form onSubmit={handleSubmit} className="space-y-5">
                <input
                  type="text"
                  name="bot_field"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                  className="hidden"
                  tabIndex={-1}
                  autoComplete="off"
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contactName"
                      className="block text-sm font-semibold text-ink mb-1.5"
                    >
                      Your Name
                    </label>
                    <input
                      id="contactName"
                      type="text"
                      required
                      placeholder="e.g. Rohan Shah"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-btn bg-canvas border-[1.5px] border-line focus:border-accent focus:outline-none text-sm text-ink placeholder:text-ink-subtle transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contactEmail"
                      className="block text-sm font-semibold text-ink mb-1.5"
                    >
                      Email or Handle
                    </label>
                    <input
                      id="contactEmail"
                      type="text"
                      required
                      placeholder="you@example.com or @handle"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-btn bg-canvas border-[1.5px] border-line focus:border-accent focus:outline-none text-sm text-ink placeholder:text-ink-subtle transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contactTopic"
                    className="block text-sm font-semibold text-ink mb-1.5"
                  >
                    What's this about?
                  </label>
                  <select
                    id="contactTopic"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-btn bg-canvas border-[1.5px] border-line focus:border-accent focus:outline-none text-sm text-ink transition-colors"
                  >
                    <option value="general">General Hello / Conversation</option>
                    <option value="ca_career">CA, Finance, Tax or Career Opportunity</option>
                    <option value="ngo">SK (Sanskriti) NGO — Joining the Core Team</option>
                    <option value="apps">Feedback on PaperDesk, LifeLog, KhataGHAR or AegisVault</option>
                    <option value="running">Half Marathon 2027 / Running Chat</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contactMessage"
                    className="block text-sm font-semibold text-ink mb-1.5"
                  >
                    Message
                  </label>
                  <textarea
                    id="contactMessage"
                    required
                    rows={4}
                    placeholder="Write a short note..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-btn bg-canvas border-[1.5px] border-line focus:border-accent focus:outline-none text-sm text-ink placeholder:text-ink-subtle transition-colors resize-y"
                  />
                </div>

                {feedback && (
                  <div
                    role="status"
                    className={`p-3.5 rounded-btn border text-sm font-medium flex items-start gap-2 ${
                      feedback.type === 'success'
                        ? 'bg-accent-soft border-accent/40 text-ink'
                        : 'bg-surface-subtle border-line-strong text-ink'
                    }`}
                  >
                    {feedback.type === 'success' ? (
                      <CheckCircle2 className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                    ) : (
                      <AlertCircle className="w-4 h-4 text-ink shrink-0 mt-0.5" />
                    )}
                    <span>{feedback.message}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-btn bg-accent hover:bg-accent-hover text-accent-fg text-sm font-semibold transition-all duration-150 hover:-translate-y-0.5 disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <>
                      <span className="w-4 h-4 border-2 border-accent-fg border-t-transparent rounded-full animate-spin" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Send Message</span>
                    </>
                  )}
                </button>
              </form>
            </div>
          </MotionReveal>
        </div>
      </div>
    </section>
  );
});

ContactSection.displayName = 'ContactSection';
