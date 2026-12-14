import { LayoutGroup, motion, MotionConfig, useReducedMotion } from "motion/react";
import { useEffect, useId, useState, type PropsWithChildren, type ReactNode } from "react";

export function AboutAccordion({ children, className = "about-extra" }: PropsWithChildren<{ className?: string }>) {
  const groupId = useId();
  const reduceMotion = useReducedMotion();

  return (
    <MotionConfig reducedMotion="user" transition={{ duration: reduceMotion ? 0 : 0.3 }}>
      <LayoutGroup id={groupId}>
        <div className={className}>{children}</div>
      </LayoutGroup>
    </MotionConfig>
  );
}

export function AboutAccordionItem({
  id,
  title,
  status,
  open,
  onOpenChange,
  onMouseEnter,
  leading,
  headingLevel = 3,
  children,
}: {
  id: string;
  title: string;
  status?: string;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  onMouseEnter?: () => void;
  leading?: ReactNode;
  headingLevel?: 3 | 4;
  children: ReactNode | ((isOpen: boolean) => ReactNode);
}) {
  const [localOpen, setLocalOpen] = useState(false);
  const isOpen = open ?? localOpen;
  const [hasKeyboardFocus, setHasKeyboardFocus] = useState(false);
  const Heading = headingLevel === 4 ? "h4" : "h3";
  const contentId = `${id}-content`;
  const buttonId = `${id}-button`;

  useEffect(() => {
    if (open !== undefined) return;
    const revealHash = () => {
      if (window.location.hash === `#${id}`) setLocalOpen(true);
    };
    revealHash();
    window.addEventListener("hashchange", revealHash);
    return () => window.removeEventListener("hashchange", revealHash);
  }, [id, open]);

  return (
    <motion.section
      id={id}
      className="about-accordion-item"
      initial={false}
      animate={isOpen ? "open" : "closed"}
    >
      <Heading>
        <motion.button
          id={buttonId}
          className="about-accordion-trigger"
          aria-expanded={isOpen}
          aria-controls={contentId}
          onClick={() => {
            if (open === undefined) setLocalOpen(!isOpen);
            onOpenChange?.(!isOpen);
          }}
          onMouseEnter={onMouseEnter}
          onFocus={(event) => setHasKeyboardFocus(event.currentTarget.matches(":focus-visible"))}
          onBlur={() => setHasKeyboardFocus(false)}
        >
          {leading}
          <span className="about-accordion-title">{title}</span>
          <span className="about-accordion-meta">
            {status && <span>{status}</span>}
            <motion.svg
              width="20" height="20" viewBox="0 0 24 24"
              fill="none" stroke="currentColor" strokeWidth="1.8"
              strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"
              variants={{ open: { rotate: 180 }, closed: { rotate: 0 } }}
            >
              <path d="m6 9 6 6 6-6" />
            </motion.svg>
          </span>
          {hasKeyboardFocus && (
            <motion.span layoutId="focus-ring" className="about-accordion-focus" aria-hidden="true" />
          )}
        </motion.button>
      </Heading>
      <motion.div
        id={contentId}
        role="region"
        aria-labelledby={buttonId}
        aria-hidden={!isOpen}
        inert={!isOpen}
        className="about-accordion-content"
        variants={{
          open: {
            height: "auto",
            maskImage: "linear-gradient(to bottom, black 100%, transparent 100%)",
          },
          closed: {
            height: 0,
            maskImage: "linear-gradient(to bottom, black 50%, transparent 100%)",
          },
        }}
      >
        <motion.div
          variants={{
            open: { filter: "blur(0px)", opacity: 1 },
            closed: { filter: "blur(2px)", opacity: 0 },
          }}
        >
          {typeof children === "function" ? children(isOpen) : children}
        </motion.div>
      </motion.div>
    </motion.section>
  );
}
