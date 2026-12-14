import { useEffect, useRef, useState } from "react";
import { featuredProjects, type Project } from "../data/portfolio";
import { CarouselControls } from "./CarouselControls";
import ProjectCard from "./ProjectCard";

export default function ProjectGrid({
  onDetails,
  expandedId,
  onClose,
}: {
  onDetails: (project: Project) => void;
  expandedId: string | null;
  onClose: () => void;
}) {
  const grid = useRef<HTMLDivElement>(null);
  const [entered, setEntered] = useState(false);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setEntered(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setEntered(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 },
    );
    if (grid.current)
      observer.observe(
        grid.current.closest(".projects-section") || grid.current,
      );
    return () => observer.disconnect();
  }, []);
  return (
    <>
      <div
        ref={grid}
        onFocusCapture={() => setEntered(true)}
        onAnimationEnd={(event) => {
          if (event.animationName === "project-card-enter" && event.target instanceof HTMLElement)
            event.target.classList.add("has-settled");
        }}
        className={`project-grid mobile-carousel ${entered ? "has-entered" : "is-pending"}`}
      >
        {featuredProjects.map((project, index) => (
          <ProjectCard
            key={project.id}
            project={project}
            index={index}
            onDetails={onDetails}
            expanded={expandedId === project.id}
            onClose={onClose}
          />
        ))}
      </div>
      <CarouselControls track={grid} count={featuredProjects.length} label="Navegar pelos projetos" />
    </>
  );
}
