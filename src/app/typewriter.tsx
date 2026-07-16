"use client";

import { useEffect, useState } from "react";

const words = ["DREAM", "INSPIRE", "DESIGN"];
const typingDelay = 140;
const deletingDelay = 85;
const wordPause = 900;

export default function Typewriter() {
  const [wordIndex, setWordIndex] = useState(0);
  const [characterCount, setCharacterCount] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  const currentWord = words[wordIndex];
  const isFinalWord = wordIndex === words.length - 1;
  const isComplete = isFinalWord && characterCount === currentWord.length;

  useEffect(() => {
    if (isComplete) {
      return;
    }

    let delay = isDeleting ? deletingDelay : typingDelay;

    if (!isDeleting && characterCount === currentWord.length) {
      delay = wordPause;
    }

    const timeout = window.setTimeout(() => {
      if (!isDeleting && characterCount < currentWord.length) {
        setCharacterCount((count) => count + 1);
        return;
      }

      if (!isDeleting) {
        setIsDeleting(true);
        return;
      }

      if (characterCount > 0) {
        setCharacterCount((count) => count - 1);
        return;
      }

      setIsDeleting(false);
      setWordIndex((index) => index + 1);
    }, delay);

    return () => window.clearTimeout(timeout);
  }, [characterCount, currentWord, isComplete, isDeleting]);

  return (
    <>
      <div
        className="mt-[clamp(1rem,2.5vw,1.625rem)] flex min-h-[1.25em] w-[8.5ch] items-center justify-start font-mono text-[clamp(1.125rem,4.25vw,3.25rem)] leading-tight font-[450] tracking-[0.18em]"
        aria-hidden="true"
      >
        <span className="motion-reduce:hidden">
          {currentWord.slice(0, characterCount)}
        </span>
        <span
          className={`ml-[0.18em] h-[0.9em] w-[0.08em] bg-current motion-reduce:hidden ${
            isComplete ? "invisible" : "animate-pulse"
          }`}
        />
        <span className="hidden motion-reduce:inline">DESIGN</span>
      </div>
      <p className="sr-only">Dream. Inspire. Design.</p>
    </>
  );
}
