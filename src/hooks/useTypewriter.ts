"use client";

import { useEffect, useRef, useState } from "react";

export function useTypewriter(words: string[], enabled = true) {
  const [text, setText] = useState(words[0] ?? "");
  const index = useRef(0);
  const chars = useRef(words[0]?.length ?? 0);
  const deleting = useRef(false);

  useEffect(() => {
    if (!enabled || words.length === 0) return;

    let timer: number;

    const tick = () => {
      const word = words[index.current] ?? "";

      if (!deleting.current) {
        if (chars.current < word.length) {
          chars.current += 1;
          setText(word.slice(0, chars.current));
          timer = window.setTimeout(tick, 70);
        } else {
          deleting.current = true;
          timer = window.setTimeout(tick, 1500);
        }
        return;
      }

      if (chars.current > 0) {
        chars.current -= 1;
        setText(word.slice(0, chars.current));
        timer = window.setTimeout(tick, 35);
        return;
      }

      deleting.current = false;
      index.current = (index.current + 1) % words.length;
      chars.current = 0;
      timer = window.setTimeout(tick, 250);
    };

    timer = window.setTimeout(tick, 1200);
    return () => window.clearTimeout(timer);
  }, [enabled, words]);

  return text;
}
