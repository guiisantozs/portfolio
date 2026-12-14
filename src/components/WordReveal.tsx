import {
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import { Fragment, useEffect, useRef } from "react";

const START_OPACITY = 0.15;

function Word({
  text,
  index,
  count,
  progress,
  reducedMotion,
}: {
  text: string;
  index: number;
  count: number;
  progress: MotionValue<number>;
  reducedMotion: boolean;
}) {
  const start = count <= 1 ? 0 : (index / (count - 1)) * 0.8;
  const end = Math.min(1, start + 0.2);
  const opacity = useTransform(progress, (value) => {
    const fraction = Math.max(0, Math.min(1, (value - start) / (end - start)));
    return START_OPACITY + (1 - START_OPACITY) * fraction;
  });

  return (
    <motion.span className="reveal-word" style={reducedMotion ? undefined : { opacity }}>
      {text}
    </motion.span>
  );
}

function Words({ text, progress }: { text: string; progress: MotionValue<number> }) {
  const reducedMotion = useReducedMotion();
  const words = text.trim().split(/\s+/);

  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((word, index) => (
          <Fragment key={`${index}-${word}`}>
            <Word
              text={word}
              index={index}
              count={words.length}
              progress={progress}
              reducedMotion={Boolean(reducedMotion)}
            />
            {index < words.length - 1 ? " " : null}
          </Fragment>
        ))}
      </span>
    </>
  );
}

export function ScrollWordReveal({ text }: { text: string }) {
  const paragraphRef = useRef<HTMLParagraphElement>(null);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: paragraphRef,
    // Complete the reveal while the paragraph is still comfortably in view.
    offset: ["start 0.92", "end 0.68"],
  });
  const progress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    mass: 0.4,
    restDelta: 0.001,
    restSpeed: 0.001,
  });
  const y = useTransform(progress, [0, 1], [12, 0]);

  return (
    <p
      ref={paragraphRef}
      className="word-reveal word-reveal-scroll"
    >
      <motion.span className="word-reveal-body" style={{ display: "block", ...(reducedMotion ? {} : { y }) }}>
        <Words text={text} progress={progress} />
      </motion.span>
    </p>
  );
}

export function OpenWordReveal({ text, active }: { text: string; active: boolean }) {
  const progress = useMotionValue(0);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    // Restart on every opening, including quick close/reopen interactions.
    progress.set(0);
    if (!active) return;
    if (reducedMotion) {
      progress.set(1);
      return;
    }
    const playback = animate(progress, 1, { duration: 0.95, delay: 0.1, ease: "linear" });
    return () => playback.stop();
  }, [active, progress, reducedMotion]);

  return (
    <p className="word-reveal word-reveal-open">
      <Words text={text} progress={progress} />
    </p>
  );
}
