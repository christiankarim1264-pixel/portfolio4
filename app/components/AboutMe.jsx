"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

const chapters = [
  {
    number: "01",
    label: "MY INTRODUCTION",
    title: "Building with",
    accent: "purpose.",
    description:
      "I'm Christian Karim, a software developer and U.S. Marine Corps veteran from Cleveland, Ohio, now living in Arizona. I build modern web applications with React, Next.js and TypeScript, from the first sketch to a live site.",
  },
  {
    number: "02",
    label: "MY APPROACH",
    title: "No room for",
    accent: "mistakes.",
    description:
      "As an air traffic controller, there was no room for mistakes, and every action I took had to be backed by the rules and publications. I bring that same attention to detail to code: debugging, testing and following best practices until it works for real users.",
  },
  {
    number: "03",
    label: "MY SERVICE",
    title: "Five years",
    accent: "in uniform.",
    description:
      "I shipped out to boot camp at Parris Island in January 2022 and served as an air traffic controller at MCAS Yuma, Arizona. As a Sergeant, I trained 18 controllers to full qualification and mentored more than 25 Marines. I was honorably discharged in December 2026.",
  },
  {
    number: "04",
    label: "MY INTERESTS",
    title: "Beyond the",
    accent: "keyboard.",
    description:
      "My favorite hobbies are chess, basketball, video games, and hiking. I even built a chess bot that mimics my own playing style for my 3D portfolio, so see if you can beat me at christiankarim.dev.",
  },
  {
    number: "05",
    label: "MY FUTURE",
    title: "What's",
    accent: "next?",
    description:
      "With my service complete, I'm focused on software development full time: building projects, earning certifications (COITB HTML & CSS, JavaScript, MySQL and React in 2026), and finding a team to build with. I also plan on pursuing a college degree, taking classes in my free time.",
  },
];

const portraits = [
  {
    src: "/images/about/about-1.jpg",
    alt: "Christian holding his Marine Corps shadow box",
    offset: 55,
    speed: -120,
    position: 20,
  },
  {
    src: "/images/about/about-2.jpg",
    alt: "Christian playing chess at a chess club",
    offset: -35,
    speed: 100,
    position: 80,
  },
  {
    src: "/images/about/about-3-v2.jpg",
    alt: "Christian in Marine Corps dress blues at a formal event",
    offset: 0,
    speed: -55,
    position: 30,
    // Keep the photo's right edge (just past my ear) in view, so the box shows as much of my date as fits.
    alignX: "100%",
  },
  {
    src: "/images/about/about-4.jpg",
    alt: "Christian wading through a river in a slot canyon",
    offset: -35,
    speed: 110,
    position: 80,
  },
  {
    src: "/images/about/about-5.jpg",
    alt: "Christian and a teammate holding a trophy on a field at night",
    offset: 65,
    speed: -140,
    position: 20,
  },
];

export default function AboutMe() {
  const sectionRef = useRef(null);
  const chapterRefs = useRef([]);
  const galleryRef = useRef(null);

  const [activeChapter, setActiveChapter] = useState(0);
  const [progress, setProgress] = useState(0);

  /* ========================================
     SCROLL TRACKING
  ======================================== */

  useEffect(() => {
    let frameId = null;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    function updateScroll() {
      frameId = null;

      const section = sectionRef.current;
      const gallery = galleryRef.current;

      if (!section) return;

      const bounds = section.getBoundingClientRect();
      const viewportHeight = window.innerHeight;

      const scrollDistance = Math.max(
        bounds.height - viewportHeight,
        1
      );

      const currentProgress = Math.max(
        0,
        Math.min(1, -bounds.top / scrollDistance)
      );

      setProgress(currentProgress);

      /* Update the visible text chapter */

      let closestChapter = 0;
      let closestDistance = Infinity;

      chapterRefs.current.forEach((element, index) => {
        if (!element) return;

        const rect = element.getBoundingClientRect();

        const center = rect.top + rect.height / 2;

        const distance = Math.abs(
          center - viewportHeight / 2
        );

        if (distance < closestDistance) {
          closestDistance = distance;
          closestChapter = index;
        }
      });

      setActiveChapter(closestChapter);

      /* Animate image columns independently */

      if (gallery) {
        const elements = gallery.querySelectorAll(
          ".about-portrait"
        );

        elements.forEach((element, index) => {
          const portrait = portraits[index];

          const movement = reducedMotion.matches
            ? 0
            : portrait.speed * currentProgress;

          const imagePosition = reducedMotion.matches
            ? 50
            : portrait.speed < 0
              ? 20 + currentProgress * 60
              : 80 - currentProgress * 60;

          element.style.setProperty(
            "--portrait-movement",
            `${movement}px`
          );

          element.style.setProperty(
            "--portrait-position",
            `${imagePosition}%`
          );
        });
      }
    }

    function handleScroll() {
      if (frameId !== null) return;

      frameId = window.requestAnimationFrame(
        updateScroll
      );
    }

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    window.addEventListener("resize", handleScroll);

    updateScroll();

    return () => {
      window.removeEventListener(
        "scroll",
        handleScroll
      );

      window.removeEventListener(
        "resize",
        handleScroll
      );

      if (frameId !== null) {
        window.cancelAnimationFrame(frameId);
      }
    };
  }, []);

  /* ========================================
     NAVIGATE TO A SPECIFIC CHAPTER
  ======================================== */

  function navigateToChapter(index) {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    chapterRefs.current[index]?.scrollIntoView({
      behavior: reducedMotion ? "auto" : "smooth",
      block: "center",
    });
  }

  return (
    <section
      id="about-me"
      className="about-experience"
      ref={sectionRef}
    >
      <div className="about-layout">

        {/* ========================================
           VERTICAL PROGRESS INDICATOR
        ======================================== */}

        <aside className="about-progress">

          <div className="about-progress-count">
            {chapters[activeChapter].number}
            <span>/</span>
            05
          </div>

          <div className="about-progress-track">

            <div
              className="about-progress-fill"
              style={{
                height: `${progress * 100}%`,
              }}
            />

            {chapters.map((chapter, index) => (
              <button
                type="button"
                key={chapter.number}
                className={`about-progress-dot ${
                  index === activeChapter
                    ? "about-dot-active"
                    : ""
                } ${
                  index < activeChapter
                    ? "about-dot-completed"
                    : ""
                }`}
                onClick={() =>
                  navigateToChapter(index)
                }
                aria-label={`Navigate to ${chapter.label}`}
                aria-current={
                  index === activeChapter
                    ? "step"
                    : undefined
                }
              />
            ))}
          </div>

          <button
            type="button"
            className="about-progress-return"
            onClick={() => navigateToChapter(0)}
            aria-label="Return to first chapter"
          >
            ↑
          </button>
        </aside>

        {/* ========================================
           LEFT SIDE - SCROLLING TEXT
        ======================================== */}

        <div className="about-story">

          {chapters.map((chapter, index) => (
            <article
              key={chapter.number}
              ref={(element) => {
                chapterRefs.current[index] = element;
              }}
              className={`about-chapter ${
                activeChapter === index
                  ? "about-chapter-active"
                  : ""
              }`}
            >
              <div className="about-chapter-content">

                <div className="about-label">
                  <span />
                  {chapter.label}
                </div>

                <div className="about-chapter-number">
                  CHAPTER {chapter.number}
                </div>

                {index === 0 ? (
                  <h1>
                    {chapter.title}
                    <br />
                    <span>{chapter.accent}</span>
                  </h1>
                ) : (
                  <h2>
                    {chapter.title}
                    <br />
                    <span>{chapter.accent}</span>
                  </h2>
                )}

                <div className="about-text-container">
                  <p>{chapter.description}</p>
                </div>

                {index < chapters.length - 1 && (
                  <button
                    type="button"
                    className="about-next-chapter"
                    onClick={() =>
                      navigateToChapter(index + 1)
                    }
                  >
                    NEXT CHAPTER
                    <span>↓</span>
                  </button>
                )}

              </div>
            </article>
          ))}

        </div>

        {/* ========================================
           RIGHT SIDE - STICKY IMAGE GALLERY
        ======================================== */}

        <div className="about-gallery-column">

          <div
            className="about-gallery"
            ref={galleryRef}
          >

            <div className="about-gallery-glow" />

            <div className="about-portrait-grid">

              {portraits.map((portrait, index) => (
                <div
                  key={portrait.src}
                  className={`about-portrait portrait-${
                    index + 1
                  }`}
                  style={{
                    "--portrait-offset":
                      `${portrait.offset}px`,

                    "--portrait-movement": "0px",

                    "--portrait-position":
                      `${portrait.position}%`,
                  }}
                >
                  <div className="about-portrait-inner">

                    <Image
                      src={portrait.src}
                      alt={portrait.alt}
                      fill
                      sizes="
                        (max-width: 768px) 18vw,
                        (max-width: 1200px) 12vw,
                        10vw
                      "
                      className="about-portrait-image"
                      style={{
                        objectPosition: `${portrait.alignX ?? "50%"} var(--portrait-position, 50%)`,
                      }}
                    />

                    <div className="about-image-overlay" />

                    <span className="about-image-number">
                      0{index + 1}
                    </span>

                  </div>
                </div>
              ))}

            </div>

            <div className="about-gallery-caption">

              <span>THE JOURNEY BEHIND THE CODE</span>

              <div className="about-gallery-progress">
                <div
                  style={{
                    width: `${progress * 100}%`,
                  }}
                />
              </div>

              <span>
                {Math.round(progress * 100)}%
              </span>

            </div>
          </div>
        </div>

      </div>
    </section>
  );
}