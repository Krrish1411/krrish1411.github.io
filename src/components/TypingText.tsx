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
