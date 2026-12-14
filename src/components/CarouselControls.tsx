import { useEffect, useState, type RefObject } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

type Props = {
  track: RefObject<HTMLElement | null>;
  count: number;
  label: string;
};

export function CarouselControls({ track, count, label }: Props) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const row = track.current;
    if (!row || count < 2) return;
    const sync = () => {
      const distance = row.scrollWidth - row.clientWidth;
      const fraction = distance > 0 ? Math.max(0, Math.min(1, row.scrollLeft / distance)) : 0;
      setActive(Math.round(fraction * (count - 1)));
    };
    const resize = new ResizeObserver(sync);
    resize.observe(row);
    row.addEventListener("scroll", sync, { passive: true });
    sync();
    return () => {
      row.removeEventListener("scroll", sync);
      resize.disconnect();
    };
  }, [track, count]);

  if (count < 2) return null;

  function goTo(index: number) {
    const row = track.current;
    if (!row) return;
    row.scrollTo({ left: (row.scrollWidth - row.clientWidth) * index / (count - 1) });
  }

  return (
    <div className="carousel-controls" role="group" aria-label={label}>
      <button type="button" aria-label="Anterior" disabled={active === 0} onClick={() => goTo(active - 1)}>
        <ChevronLeft size={18} aria-hidden="true" />
      </button>
      <div className="carousel-dots" aria-hidden="true">
        {Array.from({ length: count }, (_, i) => <span key={i} className={active === i ? "current" : ""} />)}
      </div>
      <span className="sr-only" aria-live="polite" aria-atomic="true">{active + 1} de {count}</span>
      <button type="button" aria-label="Próximo" disabled={active === count - 1} onClick={() => goTo(active + 1)}>
        <ChevronRight size={18} aria-hidden="true" />
      </button>
    </div>
  );
}
