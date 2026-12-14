import { useLayoutEffect, useRef, useState } from "react";

const easing = "cubic-bezier(0.22, 1, 0.36, 1)";

/** Animate the original card, keeping its grid slot and DOM identity intact. */
export function useCardExpansion(expanded: boolean, onClose: () => void) {
  const slot = useRef<HTMLElement>(null);
  const card = useRef<HTMLDivElement>(null);
  const [present, setPresent] = useState(false);
  const animations = useRef<Animation[]>([]);
  const release = useRef<() => void>(() => {});
  const stopResize = useRef<() => void>(() => {});
  const close = useRef(onClose);
  close.current = onClose;

  useLayoutEffect(() => {
    const element = card.current;
    const placeholder = slot.current;
    if (!element || !placeholder) return;
    const visual = element.querySelector<HTMLElement>(".project-card-visual")!;
    const panel = element.querySelector<HTMLElement>(".project-card-description")!;
    const image = element.querySelector<HTMLImageElement>(".project-card-image img");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const cancelAnimations = () => {
      animations.current.forEach((animation) => animation.cancel());
      animations.current = [];
    };
    const rectangle = (box: DOMRect) => ({
      left: `${box.left}px`, top: `${box.top}px`,
      width: `${box.width}px`, height: `${box.height}px`,
    });

    if (expanded) {
      const origin = element.getBoundingClientRect();
      const visualOrigin = visual.getBoundingClientRect().height;
      const imageTransform = image ? getComputedStyle(image).transform : "none";
      cancelAnimations();
      release.current();
      const previousFocus = document.activeElement as HTMLElement | null;
      const previousPadding = document.body.style.paddingRight;
      const scrollbar = window.innerWidth - document.documentElement.clientWidth;
      document.body.style.paddingRight = `${scrollbar}px`;
      document.body.classList.add("project-expanded");
      placeholder.classList.add("is-expanded", "has-settled");
      element.classList.add("is-expanded");
      setPresent(true);

      const background = [...document.querySelectorAll<HTMLElement>(
        ".header, main > section:not(.projects-section), .footer, .skip-link, .projects-section > :not(.project-grid), .project-card-slot",
      )].filter((node) => node !== placeholder && !node.contains(element));
      const inert = background.map((node) => node.inert);
      background.forEach((node) => { node.inert = true; });
      const keydown = (event: KeyboardEvent) => {
        if (document.activeElement === panel) {
          const steps: Record<string, number> = {
            ArrowDown: 40, ArrowUp: -40,
            PageDown: panel.clientHeight * 0.8, PageUp: -panel.clientHeight * 0.8,
            " ": panel.clientHeight * (event.shiftKey ? -0.8 : 0.8),
            Home: -panel.scrollHeight, End: panel.scrollHeight,
          };
          if (event.key in steps) {
            event.preventDefault();
            panel.scrollTop += steps[event.key];
          }
        }
        if (event.key === "Escape") {
          event.preventDefault(); close.current();
        }
        if (event.key === "Tab") {
          const controls = [...element.querySelectorAll<HTMLElement>(
            'button:not([disabled]), a[href], [tabindex="0"]',
          )].filter((node) => node.getClientRects().length > 0);
          const first = controls[0];
          const last = controls.at(-1);
          if (event.shiftKey && document.activeElement === first) {
            event.preventDefault(); last?.focus();
          } else if (!event.shiftKey && document.activeElement === last) {
            event.preventDefault(); first?.focus();
          }
        }
      };
      document.addEventListener("keydown", keydown);

      const layout = () => {
        const width = Math.min(860, window.innerWidth - 24);
        element.style.width = `${width}px`;
        const panelHeight = panel.getBoundingClientRect().height;
        const height = Math.max(100, Math.min(
          width * placeholder.clientHeight / placeholder.clientWidth,
          500, window.innerHeight - panelHeight - 48,
        ));
        visual.style.height = `${height}px`;
        Object.assign(element.style, {
          left: `${(window.innerWidth - width) / 2}px`,
          top: `${Math.max(16, Math.min(origin.top, window.innerHeight - height - panelHeight - 24))}px`,
          height: `${height + panelHeight}px`,
        });
        panel.tabIndex = panel.scrollHeight > panel.clientHeight + 1 ? 0 : -1;
      };
      layout();
      if (!reduced) {
        const target = element.getBoundingClientRect();
        animations.current = [
          element.animate([rectangle(origin), rectangle(target)], { duration: 560, easing }),
          visual.animate([{ height: `${visualOrigin}px` }, { height: visual.style.height }], { duration: 560, easing }),
          ...[...panel.querySelectorAll<HTMLElement>(".project-card-copy > p, .project-card-details, .project-card-meta")].map((content, index) =>
            content.animate(
              [{ opacity: 0, transform: "translateY(8px)" }, { opacity: 1, transform: "translateY(0)" }],
              { duration: 300, delay: 140 + index * 65, fill: "backwards", easing },
            ),
          ),
          ...(image ? [image.animate(
            [{ transform: imageTransform }, { transform: "none" }],
            { duration: 360, easing },
          )] : []),
        ];
      }
      element.querySelector<HTMLButtonElement>(".project-card-close")?.focus({ preventScroll: true });
      const resize = () => { cancelAnimations(); layout(); };
      window.addEventListener("resize", resize);
      stopResize.current = () => window.removeEventListener("resize", resize);
      release.current = () => {
        document.removeEventListener("keydown", keydown);
        stopResize.current();
        background.forEach((node, index) => { node.inert = inert[index]; });
        document.body.classList.remove("project-expanded");
        document.body.style.paddingRight = previousPadding;
        previousFocus?.focus({ preventScroll: true });
        release.current = () => {};
      };
    } else if (element.classList.contains("is-expanded")) {
      stopResize.current();
      const origin = element.getBoundingClientRect();
      const visualHeight = visual.getBoundingClientRect().height;
      cancelAnimations();
      const target = placeholder.getBoundingClientRect();
      element.classList.add("is-closing");
      const finish = () => {
        cancelAnimations();
        element.classList.remove("is-expanded", "is-closing");
        placeholder.classList.remove("is-expanded");
        element.removeAttribute("style");
        visual.removeAttribute("style");
        panel.tabIndex = -1;
        panel.scrollTop = 0;
        setPresent(false);
        release.current();
      };
      if (reduced) finish();
      else {
        const animation = element.animate([rectangle(origin), rectangle(target)], { duration: 420, easing, fill: "forwards" });
        animations.current = [
          animation,
          visual.animate([{ height: `${visualHeight}px` }, { height: `${target.height}px` }], { duration: 420, easing, fill: "forwards" }),
          panel.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 140, fill: "forwards" }),
        ];
        animation.onfinish = finish;
      }
    }
  }, [expanded]);

  useLayoutEffect(() => () => {
    animations.current.forEach((animation) => animation.cancel());
    release.current();
  }, []);

  return { slot, card, present };
}
