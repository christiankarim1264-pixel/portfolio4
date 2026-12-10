
"use client";

import { useEffect, useRef, useState } from "react";
import type { CSSProperties, MouseEvent } from "react";

/* ========================================
   PROJECT DATA
======================================== */

// video is optional: add a short muted .mp4 (e.g. /videos/projects/wedding.mp4) to play it on hover
type Project = {
  id: number;
  title: string;
  description: string;
  image: string;
  href: string;
  video?: string;
  technologies: string[];
};

// Keep titles to one line and descriptions short (about 45 characters): the cards are small.
const projects: Project[] = [
  {
    id: 1,
    title: "3D Portfolio",
    description: "A 3D office with a chess bot that plays like me.",
    image: "/images/projects/3d-portfolio.webp",
    href: "https://christiankarim.dev",
    technologies: ["Next.js", "Spline"],
  },
  {
    id: 2,
    title: "Wedding Website",
    description: "Live on Vercel, with RSVPs saved in Neon.",
    image: "/images/projects/wedding.webp",
    href: "https://christianandraakel.com",
    technologies: ["Next.js", "Neon", "Vercel"],
  },
  {
    id: 3,
    title: "The Beans Place",
    description: "A coffee shop site with a working cart.",
    image: "/images/projects/beans-place.webp",
    href: "https://the-beans-place-two.vercel.app/",
    technologies: ["React", "Tailwind CSS"],
  },
  {
    id: 4,
    title: "Vintage Barbershop",
    description: "A website for a vintage-style barbershop.",
    image: "/images/projects/barbershop.webp",
    href: "https://barbershop-website-three-inky.vercel.app/",
    technologies: ["HTML", "JavaScript"],
  },
  {
    id: 5,
    title: "Furniture Website",
    description: "A furniture and landscape services site.",
    image: "/images/projects/furniture.webp",
    href: "https://furniture-website-plum-psi.vercel.app/",
    technologies: ["HTML", "CSS"],
  },
];

/* ========================================
   INDIVIDUAL PROJECT CARD
======================================== */

function ProjectCard({
  project,
  active,
}: {
  project: Project;
  active: boolean;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);

  const [videoPlaying, setVideoPlaying] = useState(false);

  useEffect(() => {
    const video = videoRef.current;

    if (!video) return;

    if (active) {
      video.play().catch(() => {
        setVideoPlaying(false);
      });
    } else {
      video.pause();
      video.currentTime = 0;
    }
  }, [active]);

  return (
    <article className="project-card">

      {/* PROJECT NUMBER */}
      <div className="project-card-number">
        {String(project.id).padStart(2, "0")}
      </div>

      {/* THUMBNAIL */}
      <div
        className="project-thumbnail"
        style={{
          backgroundImage: `url("${project.image}"), linear-gradient(135deg, #00171F, #003459)`,
        }}
      >

        <span className="project-placeholder">
          {"</>"}
        </span>

        {active && (
          <span className="project-visit" aria-hidden="true">
            Visit ↗
          </span>
        )}

        {active && project.video && (
          <video
            ref={videoRef}
            className={`project-video ${
              videoPlaying ? "video-playing" : ""
            }`}
            src={project.video}
            muted
            loop
            playsInline
            preload="none"
            onPlaying={() => setVideoPlaying(true)}
            onError={() => setVideoPlaying(false)}
          />
        )}

      </div>

      {/* PROJECT INFORMATION */}
      <div className="project-card-content">

        <h3>{project.title}</h3>

        <p>{project.description}</p>

        <div className="project-technologies">
          {project.technologies.map((technology) => (
            <span key={technology}>
              {technology}
            </span>
          ))}
        </div>

      </div>

    </article>
  );
}

/* ========================================
   ROTARY PROJECT DECK
======================================== */

export default function ProjectDeck() {

  const sectionRef = useRef<HTMLElement>(null);

  const activeRef = useRef<number | null>(null);

  const [activeCard, setActiveCard] =
    useState<number | null>(null);

  const [rotation, setRotation] = useState(0);

  const [isVisible, setIsVisible] = useState(false);

  // Degrees between each card
  const angleStep = 360 / projects.length;

  /* ========================================
     SELECT OR RELEASE A CARD
  ======================================== */

  // Was the card already pulled out when this press started? On a phone the first tap
  // pulls the card out and the second tap opens the site; with a mouse, hovering pulls
  // it out, so one click opens the site.
  const pressedSelectedRef = useRef(false);

  const openProject = (index: number, event: MouseEvent) => {
    // detail is 0 for keyboard presses (Enter / Space), which have no pointerdown.
    const ready =
      event.detail === 0
        ? activeRef.current === index
        : pressedSelectedRef.current;

    selectCard(index);

    if (ready) {
      window.open(projects[index].href, "_blank", "noopener,noreferrer");
    }
  };

  const selectCard = (index: number | null) => {
    activeRef.current = index;
    setActiveCard(index);
  };

  /* ========================================
     TAP OUTSIDE TO CLOSE (PHONE SPOTLIGHT)
  ======================================== */

  useEffect(() => {
    if (activeCard === null) return;

    const handlePointerDown = (event: PointerEvent) => {
      const target = event.target as HTMLElement | null;

      // Taps on the spotlight or on another card are handled by those elements.
      if (target?.closest(".deck-spotlight, .deck-card-hitbox")) return;

      activeRef.current = null;
      setActiveCard(null);
    };

    document.addEventListener("pointerdown", handlePointerDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [activeCard]);

  /* ========================================
     SCROLL ROTATION
  ======================================== */

  useEffect(() => {

    let previousScroll = window.scrollY;
    let currentRotation = 0;
    let animationFrame = 0;

    const handleScroll = () => {

      const currentScroll = window.scrollY;

      const difference =
        currentScroll - previousScroll;

      previousScroll = currentScroll;

      if (!sectionRef.current) return;

      const bounds =
        sectionRef.current.getBoundingClientRect();

      const sectionInView =
        bounds.top < window.innerHeight &&
        bounds.bottom > 0;

      // Pause when a card is selected
      if (
        activeRef.current !== null ||
        !sectionInView ||
        window.matchMedia(
          "(prefers-reduced-motion: reduce)"
        ).matches
      ) {
        return;
      }

      // Adjust this number to change rotation speed
      currentRotation += difference * 0.18;

      cancelAnimationFrame(animationFrame);

      animationFrame = requestAnimationFrame(() => {
        setRotation(currentRotation);
      });

    };

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      cancelAnimationFrame(animationFrame);
    };

  }, []);

  /* ========================================
     FADE SECTION INTO VIEW
  ======================================== */

  useEffect(() => {

    const section = sectionRef.current;

    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {

        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }

      },
      {
        threshold: 0.1,
      }
    );

    observer.observe(section);

    return () => observer.disconnect();

  }, []);

  return (
    <section
      id="projects"
      ref={sectionRef}
      className={`project-deck-section ${
        isVisible ? "project-section-visible" : ""
      }`}
    >

      <div className="project-deck-container">

        {/* LEFT SIDE - INTRODUCTION */}
        <div className="project-deck-intro">

          <div className="project-deck-label">
            <span></span>
            PORTFOLIO
          </div>

          <h2>
            Selected
            <br />
            <span>Projects.</span>
          </h2>

          <p>
            A collection of applications demonstrating
            modern software development, creative
            problem-solving, and real-world solutions.
          </p>

          <div className="project-scroll-indicator">
            <span>↕</span>
            Scroll to explore
          </div>

          <div className="deck-controls">

            <button
              type="button"
              aria-label="Rotate projects backward"
              onClick={() => {
                selectCard(null);
                setRotation((value) => value - angleStep);
              }}
            >
              ←
            </button>

            <button
              type="button"
              aria-label="Rotate projects forward"
              onClick={() => {
                selectCard(null);
                setRotation((value) => value + angleStep);
              }}
            >
              →
            </button>

          </div>

        </div>

        {/* RIGHT SIDE - 3D ROTARY DECK */}
        <div
          className={`project-deck-stage ${
            activeCard !== null ? "deck-has-selection" : ""
          }`}
          onMouseLeave={() => selectCard(null)}
          onKeyDown={(event) => {
            if (event.key === "Escape") {
              selectCard(null);
            }
          }}
        >

          {/* 45 DEGREE AXIS */}
          <div className="project-deck-axis">

            {projects.map((project, index) => {

              const angle =
                index * angleStep + rotation;

              const selected =
                activeCard === index;

              return (
                <div
                  key={project.id}
                  className={`deck-card-position ${
                    selected ? "deck-card-selected" : ""
                  }`}
                  style={{
                    "--card-angle": `${angle}deg`,
                  } as CSSProperties}
                >

                  {/* STABLE HOVER TARGET */}
                  <button
                    type="button"
                    className="deck-card-hitbox"
                    aria-label={`${project.title}: open the live site in a new tab`}
                    aria-pressed={selected}
                    onMouseEnter={() => selectCard(index)}
                    onFocus={(event) => {
                      if (
                        event.currentTarget.matches(
                          ":focus-visible"
                        )
                      ) {
                        selectCard(index);
                      }
                    }}
                    onBlur={(event) => {
                      // Moving to the phone spotlight card keeps the card selected.
                      const next = event.relatedTarget as HTMLElement | null;
                      if (next?.closest(".deck-spotlight")) return;
                      selectCard(null);
                    }}
                    onPointerDown={() => {
                      pressedSelectedRef.current =
                        activeRef.current === index;
                    }}
                    onClick={(event) => openProject(index, event)}
                  />

                  {/* VISIBLE CARD */}
                  <div className="deck-card-face">

                    <ProjectCard
                      key={`${project.id}-${selected}`}
                      project={project}
                      active={selected}
                    />

                  </div>

                </div>
              );

            })}

          </div>

          {/* PHONES ONLY: the tapped card, flat and full size above the
              deck so no other card can cover it. Tapping it opens the site. */}
          {activeCard !== null && (
            <a
              key={projects[activeCard].id}
              className="deck-spotlight"
              href={projects[activeCard].href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${projects[activeCard].title}: open the live site in a new tab`}
            >
              <ProjectCard
                project={projects[activeCard]}
                active={false}
              />
              <span className="deck-spotlight-visit" aria-hidden="true">
                Tap to visit ↗
              </span>
            </a>
          )}

        </div>

      </div>

    </section>
  );
}
