import { useCallback, useEffect, useRef } from "react";

const WORDS = ["Guilherme", "Santos."];
const SYMBOLS = "<>/\\[]{}#+*=_?01";
const STAGGER = 42;
const CHARACTER_DURATION = 380;

export default function ScrambleName() {
  const button = useRef<HTMLButtonElement>(null);
  const frame = useRef(0);
  const running = useRef(false);

  const restore = useCallback(() => {
    cancelAnimationFrame(frame.current);
    running.current = false;
    if (!button.current) return;
    button.current.dataset.scrambling = "false";
    button.current
      .querySelectorAll<HTMLElement>("[data-scramble-char]")
      .forEach((glyph) => {
        glyph.textContent = glyph.dataset.scrambleChar!;
      });
  }, []);

  const play = useCallback(
    (delay = 0) => {
      if (
        !button.current ||
        running.current ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches
      )
        return;
      const glyphs = [
        ...button.current.querySelectorAll<HTMLElement>("[data-scramble-char]"),
      ];
      const center = (glyphs.length - 1) / 2;
      const duration = center * STAGGER + CHARACTER_DURATION;
      const start = performance.now() + delay;
      let lastUpdate = -Infinity;
      running.current = true;
      button.current.dataset.scrambling = "true";

      const update = (now: number) => {
        const elapsed = now - start;
        if (elapsed >= duration) {
          restore();
          return;
        }
        // Limit symbol changes to 30fps; the rest of the page does not rerender.
        if (elapsed >= 0 && now - lastUpdate >= 1000 / 30) {
          lastUpdate = now;
          glyphs.forEach((glyph, index) => {
            const localTime = elapsed - Math.abs(index - center) * STAGGER;
            glyph.textContent =
              localTime >= 0 && localTime < CHARACTER_DURATION
                ? SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)]
                : glyph.dataset.scrambleChar!;
          });
        }
        frame.current = requestAnimationFrame(update);
      };
      frame.current = requestAnimationFrame(update);
    },
    [restore],
  );

  useEffect(() => {
    play(120);
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onPreference = () => {
      if (preference.matches) restore();
    };
    const onVisibility = () => {
      if (document.hidden) restore();
    };
    preference.addEventListener("change", onPreference);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      restore();
      preference.removeEventListener("change", onPreference);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [play, restore]);

  return (
    <button
      ref={button}
      type="button"
      className="scramble-name"
      aria-label="Reproduzir animação do nome Guilherme Santos"
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") play();
      }}
      onClick={() => play()}
    >
      {WORDS.map((word, wordIndex) => (
        <span key={word} aria-hidden="true">
          {wordIndex > 0 && " "}
          <span className={`name-word${wordIndex ? " name-word-accent" : ""}`}>
            {[...word].map((letter, index) => (
              <span className="scramble-cell" key={index}>
                <span className="scramble-placeholder">{letter}</span>
                <span className="scramble-glyph" data-scramble-char={letter}>
                  {letter}
                </span>
              </span>
            ))}
          </span>
        </span>
      ))}
    </button>
  );
}
