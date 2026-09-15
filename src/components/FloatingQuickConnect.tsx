import React, { useState } from 'react';
import { MessageCircle, X, Send, Coffee, Check, Copy, ExternalLink } from 'lucide-react';

interface FloatingQuickConnectProps {
  onNavigateToSection: (sectionId: string) => void;
}

export const FloatingQuickConnect: React.FC<FloatingQuickConnectProps> = ({ onNavigateToSection }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [copiedHandle, setCopiedHandle] = useState<string | null>(null);

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedHandle(text);
    setTimeout(() => setCopiedHandle(null), 2000);
  };

  return (
    <div className="fixed bottom-20 sm:bottom-6 right-4 sm:right-8 z-40">
      {/* Expanded Quick Action Popover */}
      {isOpen && (
        <div className="mb-3 w-80 sm:w-88 rounded-2xl bg-white dark:bg-[#0c100e] border border-slate-300 dark:border-white/15 shadow-2xl p-5 animate-fade-in">
          
          {/* Header */}
          <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-white/10 mb-4">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full overflow-hidden border border-emerald-600 flex-shrink-0">
                <img
                  src="./assets/krish-avatar.jpg"
                  alt="Krish Patel"
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <div className="text-xs font-display font-black text-slate-900 dark:text-white">
                  Connect with Krish
                </div>
                <div className="text-[10px] text-emerald-700 dark:text-emerald-400 font-semibold flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
                  <span>Open for Opportunities &amp; Seva</span>
                </div>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-white"
              aria-label="Close connect dock"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Dual Impact Callout */}
          <a
            href="https://buymeacoffee.com/Krrish1411"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between p-3 rounded-xl bg-gradient-to-r from-[#FFDD00]/20 to-amber-100/30 dark:from-[#FFDD00]/10 dark:to-amber-500/10 border border-[#FFDD00]/50 mb-3 group hover:border-[#FFDD00] transition-all"
          >
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-[#FFDD00] flex items-center justify-center text-black shadow-xs">
                <Coffee className="w-4 h-4 fill-black" />
              </div>
              <div className="text-left">
                <div className="text-xs font-extrabold text-slate-900 dark:text-white">
                  Fuel Releases &amp; NGO
                </div>
                <div className="text-[10px] text-slate-600 dark:text-slate-400 font-medium">
                  Support LifeLog, KhataGHAR &amp; Sanskriti
                </div>
              </div>
            </div>
            <ExternalLink className="w-3.5 h-3.5 text-slate-600 dark:text-slate-400 group-hover:text-slate-900 dark:group-hover:text-white" />
          </a>

          {/* Quick Channels */}
          <div className="space-y-2 mb-3">
            {/* Instant Telegram */}
            <a
              href="https://t.me/Krrish_1411"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between p-2.5 rounded-xl bg-slate-100/80 hover:bg-slate-200/80 dark:bg-white/5 dark:hover:bg-white/10 border border-slate-200 dark:border-white/10 transition-all text-xs font-bold text-slate-900 dark:text-white"
            >
              <div className="flex items-center gap-2">
                <Send className="w-3.5 h-3.5 text-sky-500" />
                <span>Telegram (@Krrish_1411)</span>
              </div>
              <span className="text-[10px] font-mono text-sky-600 dark:text-sky-400">Fastest</span>
            </a>

            {/* Reserved WhatsApp Handle */}
            <div
              onClick={() => handleCopy('Krrish_1411')}
              className="flex items-center justify-between p-2.5 rounded-xl bg-slate-100/80 hover:bg-slate-200/80 dark:bg-white/5 dark:hover:bg-white/10 border border-slate-200 dark:border-white/10 transition-all text-xs font-bold text-slate-900 dark:text-white cursor-pointer"
            >
              <div className="flex items-center gap-2">
                <span className="text-emerald-600 text-sm font-bold">W</span>
                <span>WhatsApp (@Krrish_1411)</span>
              </div>
              <span className="text-[10px] font-mono text-emerald-700 dark:text-emerald-400 flex items-center gap-1">
                {copiedHandle === 'Krrish_1411' ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                <span>{copiedHandle === 'Krrish_1411' ? 'Copied' : 'Copy'}</span>
              </span>
            </div>

            {/* LinkedIn */}
            <a
              href="https://linkedin.com/in/krishpatel14"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between p-2.5 rounded-xl bg-slate-100/80 hover:bg-slate-200/80 dark:bg-white/5 dark:hover:bg-white/10 border border-slate-200 dark:border-white/10 transition-all text-xs font-bold text-slate-900 dark:text-white"
            >
              <div className="flex items-center gap-2">
                <span className="text-blue-600 text-sm font-bold">in</span>
                <span>LinkedIn Profile</span>
              </div>
              <ExternalLink className="w-3 h-3 text-slate-400" />
            </a>
          </div>

          {/* Bottom Direct Message Form trigger */}
          <button
            onClick={() => {
              setIsOpen(false);
              onNavigateToSection('contact');
            }}
            className="w-full py-2 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs text-center transition-colors shadow-sm"
            style={{ backgroundColor: '#12855a', color: '#ffffff' }}
          >
            Send Confidential Message &rarr;
          </button>
        </div>
      )}

      {/* Floating Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="group flex items-center gap-2.5 px-4 py-3 rounded-full bg-slate-900 dark:bg-white text-white dark:text-black font-extrabold text-xs shadow-2xl hover:scale-105 transition-all cursor-pointer border border-slate-700/40 dark:border-slate-300"
        aria-label="Quick Connect Dock"
      >
        <span className="relative flex h-2.5 w-2.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
        </span>
        <MessageCircle className="w-4 h-4" />
        <span className="hidden sm:inline">Connect &amp; Fuel</span>
      </button>
    </div>
  );
};
