import React, { useState, forwardRef, useImperativeHandle } from 'react';
import { Mail, Send, ShieldCheck, CheckCircle2, AlertCircle, Lock, Copy, Check } from 'lucide-react';
import { SOCIAL_LINKS } from '../data/portfolioData';

export interface ContactSectionHandle {
  setTopicAndFocus: (topic: string) => void;
}

export const ContactSection = forwardRef<ContactSectionHandle>((_, ref) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('general');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; message: string } | null>(null);
  const [copiedHandle, setCopiedHandle] = useState<string | null>(null);

  // Honeypot field for bot mitigation without trackers
  const [honeypot, setHoneypot] = useState('');

  useImperativeHandle(ref, () => ({
    setTopicAndFocus: (newTopic: string) => {
      setTopic(newTopic);
      const element = document.getElementById('contact');
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
        setTimeout(() => {
          const input = document.getElementById('contactName');
          if (input) input.focus();
        }, 500);
      }
    }
  }));

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedHandle(text);
    setTimeout(() => setCopiedHandle(null), 2000);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (honeypot) return; // Silent bot block

    if (!name.trim() || !email.trim() || !message.trim()) {
      setFeedback({ type: 'error', message: 'Please complete all required fields.' });
      return;
    }

    setIsSubmitting(true);
    setFeedback(null);

    try {
      const WEB3FORMS_ACCESS_KEY = (import.meta as any).env?.VITE_WEB3FORMS_ACCESS_KEY || '8a17518a-9549-4465-b787-48052e6e7e7c';

      if (WEB3FORMS_ACCESS_KEY && WEB3FORMS_ACCESS_KEY !== 'YOUR_ACCESS_KEY_HERE') {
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
            subject: `[Krish Portfolio / Sanskriti NGO] ${topic.toUpperCase()} from ${name}`
          })
        });

        const data = await res.json();
        if (data.success) {
          setFeedback({
            type: 'success',
            message: 'Your message has been delivered directly to Krish Patel (getlifelog@proton.me).'
          });
          setName('');
          setEmail('');
          setMessage('');
        } else {
          throw new Error(data.message || 'Submission failed');
        }
      } else {
        // Fallback: direct mailto
        const mailtoUrl = `mailto:getlifelog@proton.me?subject=${encodeURIComponent(`[Portfolio] ${topic.toUpperCase()} from ${name}`)}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\nTopic: ${topic}\n\nMessage:\n${message}`)}`;
        window.open(mailtoUrl, '_blank');
        
        setFeedback({
          type: 'success',
          message: 'Thank you! Your mail application was opened to send this note directly to Krish. You can also connect via Telegram (@Krrish_1411)!'
        });
        setName('');
        setEmail('');
        setMessage('');
      }
    } catch {
      setFeedback({
        type: 'error',
        message: 'Could not send message automatically. Please connect directly via Telegram (@Krrish_1411) or LinkedIn.'
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const renderSocialIcon = (name: string) => {
    switch (name.toLowerCase()) {
      case 'linkedin':
        return (
          <svg className="w-5 h-5 text-blue-600 dark:text-cyan-400 fill-current flex-shrink-0" viewBox="0 0 24 24">
            <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
          </svg>
        );
      case 'github':
        return (
          <svg className="w-5 h-5 text-slate-800 dark:text-slate-200 fill-current flex-shrink-0" viewBox="0 0 24 24">
            <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
          </svg>
        );
      case 'instagram':
        return (
          <svg className="w-5 h-5 text-rose-500 fill-current flex-shrink-0" viewBox="0 0 24 24">
            <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
          </svg>
        );
      case 'telegram':
        return (
          <svg className="w-5 h-5 text-sky-500 fill-current flex-shrink-0" viewBox="0 0 24 24">
            <path d="M12 0c-6.627 0-12 5.373-12 12s5.373 12 12 12 12-5.373 12-12-5.373-12-12-12zm5.894 8.221l-1.97 9.28c-.145.658-.537.818-1.084.508l-3-2.21-1.446 1.394c-.14.18-.357.295-.6.295-.002 0-.003 0-.005 0l.213-3.054 5.56-5.022c.24-.213-.054-.334-.373-.121l-6.869 4.326-2.96-.924c-.643-.204-.657-.643.136-.953l11.57-4.461c.537-.197 1.006.128.828.942z" />
          </svg>
        );
      case 'snapchat':
        return (
          <svg className="w-5 h-5 text-amber-500 fill-current flex-shrink-0" viewBox="0 0 24 24">
            <path d="M12 0c-4.97 0-9 4.03-9 9 0 2.12.74 4.07 1.97 5.61-.13.55-.47 1.4-.97 1.89-.5.5-.95.73-1.04.77-.28.14-.38.48-.22.75.12.21.35.33.59.33.1 0 .21-.02.31-.07.41-.21 1.25-.76 2.05-1.51.93.53 2.01.83 3.16.83 1.15 0 2.23-.3 3.16-.83.8.75 1.64 1.3 2.05 1.51.1.05.21.07.31.07.24 0 .47-.12.59-.33.16-.27.06-.61-.22-.75-.09-.04-.54-.27-1.04-.77-.5-.49-.84-1.34-.97-1.89 1.23-1.54 1.97-3.49 1.97-5.61 0-4.97-4.03-9-9-9z" />
          </svg>
        );
      case 'whatsapp':
        return (
          <svg className="w-5 h-5 text-emerald-600 dark:text-emerald-400 fill-current flex-shrink-0" viewBox="0 0 24 24">
            <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
          </svg>
        );
      default:
        return <Mail className="w-5 h-5 text-slate-700 dark:text-slate-300" />;
    }
  };

  return (
    <section id="contact" className="slide-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-100 dark:bg-white/5 border border-slate-300 dark:border-white/10 text-slate-800 dark:text-slate-200 text-xs font-bold mb-4">
            <Lock className="w-3.5 h-3.5 text-pine-600 dark:text-emerald-400" />
            <span>Direct Communication</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-5">
            Let's Speak Directly.
          </h2>
          <p className="text-slate-700 dark:text-slate-300 text-base sm:text-lg leading-relaxed font-medium">
            Whether you want to discuss taxation &amp; financial management, Indian and global macroeconomic analysis, contribute to <strong>Sanskriti NGO</strong>, or just say hello.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Column: Direct Channels */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            
            {/* Direct Social Grid with correct handles */}
            <div>
              <h3 className="text-xs font-display font-extrabold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-3">
                Direct Channels &amp; Handles
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {SOCIAL_LINKS.map((soc, idx) => {
                  const isWhatsApp = soc.name.toLowerCase() === 'whatsapp';

                  if (isWhatsApp) {
                    return (
                      <div
                        key={idx}
                        onClick={() => handleCopy(soc.handle)}
                        className="editorial-card p-3.5 flex items-center justify-between border-slate-300 dark:border-white/10 group cursor-pointer hover:border-emerald-500 transition-all shadow-xs"
                        title="Click to copy username"
                      >
                        <div className="flex items-center gap-3">
                          {renderSocialIcon(soc.name)}
                          <div>
                            <div className="text-xs font-extrabold text-slate-900 dark:text-white">
                              {soc.name}
                            </div>
                            <div className="text-[11px] text-slate-600 dark:text-slate-300 font-mono font-semibold">
                              {soc.handle}
                            </div>
                          </div>
                        </div>
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-700/50 flex items-center gap-1">
                          {copiedHandle === soc.handle ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                          <span>{copiedHandle === soc.handle ? 'Copied' : 'Username'}</span>
                        </span>
                      </div>
                    );
                  }

                  return (
                    <a
                      key={idx}
                      href={soc.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="editorial-card p-3.5 flex items-center justify-between hover:border-pine-600 dark:hover:border-emerald-500 hover:-translate-y-0.5 transition-all group shadow-xs"
                    >
                      <div className="flex items-center gap-3">
                        {renderSocialIcon(soc.name)}
                        <div>
                          <div className="text-xs font-extrabold text-slate-900 dark:text-white group-hover:text-pine-600 dark:group-hover:text-emerald-400 transition-colors">
                            {soc.name}
                          </div>
                          <div className="text-[11px] text-slate-600 dark:text-slate-300 font-mono font-semibold">
                            {soc.handle}
                          </div>
                        </div>
                      </div>
                    </a>
                  );
                })}
              </div>
            </div>

            {/* Privacy Reassurance */}
            <div className="p-5 rounded-2xl bg-slate-100 dark:bg-white/5 border border-slate-300 dark:border-white/10 shadow-xs">
              <div className="flex items-center gap-2 text-slate-900 dark:text-white font-extrabold text-sm mb-1.5 font-display">
                <ShieldCheck className="w-4 h-4 text-emerald-700 dark:text-emerald-400" />
                <span>Confidential &amp; Direct</span>
              </div>
              <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed font-medium">
                Your transmission is received directly by Krish over encrypted HTTPS. Your email, notes, and inquiries are never monetized or shared.
              </p>
            </div>
          </div>

          {/* Right Column: Clean High-Contrast Form */}
          <div className="lg:col-span-7">
            <div className="editorial-card p-6 sm:p-8 shadow-sm">
              <form onSubmit={handleSubmit} className="space-y-4">
                
                {/* Honeypot hidden input */}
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
                    <label htmlFor="contactName" className="block text-xs font-bold text-slate-900 dark:text-slate-200 mb-1.5 font-sans">
                      Your Name *
                    </label>
                    <input
                      id="contactName"
                      type="text"
                      required
                      placeholder="e.g. Rahul Mehta"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-black/40 border border-slate-300 dark:border-white/15 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 text-sm transition-colors font-medium"
                    />
                  </div>

                  <div>
                    <label htmlFor="contactEmail" className="block text-xs font-bold text-slate-900 dark:text-slate-200 mb-1.5 font-sans">
                      Email or Social Handle *
                    </label>
                    <input
                      id="contactEmail"
                      type="text"
                      required
                      placeholder="e.g. rahul@domain.com or @handle"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-black/40 border border-slate-300 dark:border-white/15 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 text-sm transition-colors font-medium"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="contactTopic" className="block text-xs font-bold text-slate-900 dark:text-slate-200 mb-1.5 font-sans">
                    Topic
                  </label>
                  <select
                    id="contactTopic"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-black/40 border border-slate-300 dark:border-white/15 text-slate-900 dark:text-white focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 text-sm transition-colors font-medium"
                  >
                    <option value="general">General Inquiries &amp; Hello</option>
                    <option value="ngo">Sanskriti NGO — Support, Volunteering &amp; Pledges</option>
                    <option value="tax_finance">Taxation, Accounts, GST &amp; Wealth Management</option>
                    <option value="apps">Sovereign Apps (LifeLog, KhataGHAR, AegisVault)</option>
                    <option value="macro">Indian (RBI) &amp; Global Macro / Forex Discussions</option>
                    <option value="collaboration">Collaborations &amp; Ideas</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="contactMessage" className="block text-xs font-bold text-slate-900 dark:text-slate-200 mb-1.5 font-sans">
                    Message *
                  </label>
                  <textarea
                    id="contactMessage"
                    required
                    rows={4}
                    placeholder="Share your thoughts, questions, or interest in Sanskriti NGO..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-black/40 border border-slate-300 dark:border-white/15 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 text-sm transition-colors resize-y font-medium"
                  />
                </div>

                {feedback && (
                  <div
                    className={`p-3.5 rounded-xl text-xs font-bold flex items-center gap-2 ${
                      feedback.type === 'success'
                        ? 'bg-emerald-100 dark:bg-emerald-950/60 border border-emerald-300 dark:border-emerald-700/50 text-emerald-900 dark:text-emerald-200'
                        : 'bg-rose-100 dark:bg-rose-950/60 border border-rose-300 dark:border-rose-700/50 text-rose-900 dark:text-rose-200'
                    }`}
                  >
                    {feedback.type === 'success' ? (
                      <CheckCircle2 className="w-4 h-4 flex-shrink-0 text-emerald-700 dark:text-emerald-400" />
                    ) : (
                      <AlertCircle className="w-4 h-4 flex-shrink-0 text-rose-700 dark:text-rose-400" />
                    )}
                    <span>{feedback.message}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  style={{ backgroundColor: '#12855a', color: '#ffffff' }}
                  className="w-full py-4 px-6 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-sm flex items-center justify-center gap-2 shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all disabled:opacity-50 cursor-pointer"
                >
                  {isSubmitting ? (
                    <>
                      <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      <span>Transmitting Note to Krish...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4 text-white" />
                      <span className="text-white">Send Note Directly to Krish</span>
                    </>
                  )}
                </button>

              </form>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
});
