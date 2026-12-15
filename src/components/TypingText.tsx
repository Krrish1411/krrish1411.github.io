import React, { useState, useEffect } from 'react';
import { useReducedMotion } from 'framer-motion';

interface TypingTextProps {
  phrases: string[];
  typingSpeed?: number;
  deletingSpeed?: number;
  pauseMs?: number;
  className?: string;
}

export const TypingText: React.FC<TypingTextProps> = ({
  phrases,
  typingSpeed = 48,
  deletingSpeed = 26,
  pauseMs = 1900,
  className = '',
}) => {
  const shouldReduceMotion = useReducedMotion();
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (shouldReduceMotion || phrases.length === 0) {
      setDisplayed(phrases[0] ?? '');
      return;
    }

    const currentPhrase = phrases[phraseIndex % phrases.length];

    if (!isDeleting && displayed === currentPhrase) {
      const pauseTimer = window.setTimeout(() => setIsDeleting(true), pauseMs);
      return () => window.clearTimeout(pauseTimer);
    }

    if (isDeleting && displayed === '') {
      setIsDeleting(false);
      setPhraseIndex((prev) => (prev + 1) % phrases.length);
      return;
    }

    const timeout = window.setTimeout(
      () => {
        if (isDeleting) {
          setDisplayed(currentPhrase.slice(0, displayed.length - 1));
        } else {
          setDisplayed(currentPhrase.slice(0, displayed.length + 1));
        }
      },
      isDeleting ? deletingSpeed : typingSpeed
    );

    return () => window.clearTimeout(timeout);
  }, [displayed, isDeleting, phraseIndex, phrases, typingSpeed, deletingSpeed, pauseMs, shouldReduceMotion]);

  return (
    <span className={className}>
      <span>{displayed}</span>
      {!shouldReduceMotion && (
        <span
          aria-hidden="true"
          className="inline-block w-[2px] h-[1.05em] bg-accent align-middle ml-0.5 animate-cursor-blink"
        />
      )}
    </span>
  );
};

interface SingleReplyTyperProps {
  text: string;
  speed?: number;
}

export const SingleReplyTyper: React.FC<SingleReplyTyperProps> = ({ text, speed = 14 }) => {
  const shouldReduceMotion = useReducedMotion();
  const [count, setCount] = useState(shouldReduceMotion ? text.length : 0);

  useEffect(() => {
    if (shouldReduceMotion) {
      setCount(text.length);
      return;
    }
    setCount(0);
    const interval = window.setInterval(() => {
      setCount((prev) => {
        if (prev >= text.length) {
          window.clearInterval(interval);
          return prev;
        }
        return prev + 2;
      });
    }, speed);

    return () => window.clearInterval(interval);
  }, [text, speed, shouldReduceMotion]);

  const isTyping = !shouldReduceMotion && count < text.length;

  return (
    <span>
      {text.slice(0, count)}
      {isTyping && (
        <span
          aria-hidden="true"
          className="inline-block w-[2px] h-[1em] bg-current align-middle ml-0.5 animate-cursor-blink"
        />
      )}
    </span>
  );
};

export interface DynamicHighlightPhrase {
  prefix: string;
  highlight: string;
  suffix?: string;
  highlightClass: string;
}

interface DynamicHighlightTyperProps {
  phrases: DynamicHighlightPhrase[];
  typingSpeed?: number;
  deletingSpeed?: number;
  pauseMs?: number;
}

export const DynamicHighlightTyper: React.FC<DynamicHighlightTyperProps> = ({
  phrases,
  typingSpeed = 52,
  deletingSpeed = 28,
  pauseMs = 2100,
}) => {
  const shouldReduceMotion = useReducedMotion();
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [charCount, setCharCount] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  const current = phrases[phraseIndex % phrases.length];
  const fullLength =
    (current?.prefix.length ?? 0) +
    (current?.highlight.length ?? 0) +
    (current?.suffix?.length ?? 0);

  useEffect(() => {
    if (shouldReduceMotion || !current) return;

    if (!isDeleting && charCount >= fullLength) {
      const pauseTimer = window.setTimeout(() => setIsDeleting(true), pauseMs);
      return () => window.clearTimeout(pauseTimer);
    }

    if (isDeleting && charCount <= 0) {
      const nextTimer = window.setTimeout(() => {
        setIsDeleting(false);
        setPhraseIndex((prev) => (prev + 1) % phrases.length);
      }, 220);
      return () => window.clearTimeout(nextTimer);
    }

    const timer = window.setTimeout(
      () => {
        setCharCount((prev) => (isDeleting ? Math.max(0, prev - 1) : Math.min(fullLength, prev + 1)));
      },
      isDeleting ? deletingSpeed : typingSpeed
    );

    return () => window.clearTimeout(timer);
  }, [
    charCount,
    isDeleting,
    phraseIndex,
    phrases.length,
    fullLength,
    typingSpeed,
    deletingSpeed,
    pauseMs,
    shouldReduceMotion,
    current,
  ]);

  if (!current) return null;

  const activeCount = shouldReduceMotion ? fullLength : charCount;
  const prefixLen = current.prefix.length;
  const highlightLen = current.highlight.length;

  const typedPrefix = current.prefix.slice(0, Math.min(activeCount, prefixLen));
  const typedHighlight =
    activeCount > prefixLen
      ? current.highlight.slice(0, Math.min(activeCount - prefixLen, highlightLen))
      : '';
  const typedSuffix =
    current.suffix && activeCount > prefixLen + highlightLen
      ? current.suffix.slice(0, activeCount - prefixLen - highlightLen)
      : '';

  return (
    <span className="inline">
      <span>{typedPrefix}</span>
      {typedHighlight.length > 0 && (
        <span className={`${current.highlightClass} italic font-serif font-bold`}>
          {typedHighlight}
        </span>
      )}
      {typedSuffix.length > 0 && <span>{typedSuffix}</span>}
      {!shouldReduceMotion && (
        <span
          aria-hidden="true"
          className="inline-block w-[3px] h-[0.92em] bg-accent align-middle ml-1 rounded-full animate-cursor-blink"
        />
      )}
    </span>
  );
};
