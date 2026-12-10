

// import { useState, useRef, useEffect, useId } from "react";



"use client";

import {
  useState,
  useRef,
  useEffect,
  useId,
} from "react";

// One stop per year. Ages assume a 2003 birth year.
const milestones = [
  {
    age: 17,
    year: 2020,
    title: "Writing code for real clients.",
    description:
      "In November 2020 I started freelancing as a developer contractor with Era Solutions LLC, building web platforms with React and Next.js.",
    milestone: "Developer Contractor",
    details: "Joined Era Solutions LLC as a remote freelance developer.",
    skills: ["JavaScript", "React", "Next.js"],
  },
  {
    age: 18,
    year: 2021,
    title: "Graduation, then a new direction.",
    description:
      "I graduated from Strongsville High School and did one semester at Cuyahoga Community College before deciding to join the Marine Corps.",
    milestone: "Class of 2021",
    details: "Strongsville High School, then Cuyahoga Community College.",
    skills: ["Strongsville HS", "Tri-C"],
  },
  {
    age: 19,
    year: 2022,
    title: "Earning the title of Marine.",
    description:
      "I shipped out to boot camp at Parris Island in January, then went through Marine combat training at Camp Geiger and air traffic control school in Pensacola before arriving at MCAS Yuma.",
    milestone: "U.S. Marine Corps",
    details: "Parris Island, Camp Geiger, Pensacola, then my first duty station in Yuma, Arizona.",
    skills: ["Boot Camp", "ATC School", "MCAS Yuma"],
  },
  {
    age: 20,
    year: 2023,
    title: "Training the next controllers.",
    description:
      "I became an on-the-job training instructor (OJTI) at the air traffic control facility at MCAS Yuma, teaching new controllers on live traffic.",
    milestone: "OJTI",
    details: "Became an on-the-job training instructor at the ATC facility.",
    skills: ["OJTI", "Instruction", "Live Traffic"],
  },
  {
    age: 21,
    year: 2024,
    title: "Promoted to Corporal.",
    description:
      "In May 2024 I picked up Corporal, becoming a non-commissioned officer responsible for leading and mentoring junior Marines.",
    milestone: "Corporal (E-4)",
    details: "Picked up Corporal in May 2024.",
    skills: ["Corporal", "NCO", "Leadership"],
  },
  {
    age: 22,
    year: 2025,
    title: "Back in the classroom.",
    description:
      "In fall 2025 I started classes at Arizona Western College while serving, completing 9 credit hours across the fall 2025 and spring 2026 semesters.",
    milestone: "Arizona Western College",
    details: "9 credit hours across fall 2025 and spring 2026.",
    skills: ["College", "9 Credit Hours"],
  },
  {
    age: 23,
    year: 2026,
    title: "From the tower to full-time development.",
    description:
      "I picked up Sergeant in March, earned COITB certifications in HTML & CSS, JavaScript, MySQL and React, built my wedding website and an interactive 3D portfolio, and was honorably discharged in December.",
    milestone: "Software Developer",
    details: "Promoted to Sergeant, four COITB certifications, two new full-stack projects, and an honorable discharge.",
    skills: ["React", "Next.js", "TypeScript"],
  },
];

export default function Timeline() {
  const lastIndex = milestones.length - 1;

  const [activeIndex, setActiveIndex] = useState(lastIndex);
  const [hoverIndex, setHoverIndex] = useState(null);
  const [direction, setDirection] = useState("up");
  const [showDetails, setShowDetails] = useState(false);

  const numberRef = useRef(null);
  const waveRef = useRef(null);
  const dragRef = useRef(false);
  const activeRef = useRef(lastIndex);
  const wheelTime = useRef(0);

  const svgId = useId().replace(/:/g, "");

  const active = milestones[activeIndex];

  const preview =
    hoverIndex !== null ? milestones[hoverIndex] : null;

  const progress =
    (activeIndex / lastIndex) * 100;

  /* ========================================
     CHANGE ACTIVE MILESTONE
  ======================================== */

  function selectMilestone(index) {
    const next = Math.max(
      0,
      Math.min(lastIndex, index)
    );

    if (next === activeRef.current) return;

    setDirection(
      next > activeRef.current ? "up" : "down"
    );

    activeRef.current = next;

    setActiveIndex(next);
    setShowDetails(false);
  }

  /* ========================================
     MOUSE WHEEL NAVIGATION
  ======================================== */

  useEffect(() => {
    const element = numberRef.current;

    if (!element) return;

    function handleWheel(event) {
      if (Math.abs(event.deltaY) < 4) return;

      const change = event.deltaY > 0 ? 1 : -1;
      const next = activeRef.current + change;

      // Allow normal page scrolling at timeline limits.
      if (next < 0 || next > lastIndex) return;

      event.preventDefault();

      const now = Date.now();

      if (now - wheelTime.current < 350) return;

      wheelTime.current = now;

      selectMilestone(next);
    }

    element.addEventListener(
      "wheel",
      handleWheel,
      { passive: false }
    );

    return () => {
      element.removeEventListener(
        "wheel",
        handleWheel
      );
    };
  }, [lastIndex]);

  /* ========================================
     DRAG THROUGH TIMELINE
  ======================================== */

  function updateFromPointer(event) {
    const bounds =
      waveRef.current.getBoundingClientRect();

    const position =
      (event.clientX - bounds.left) /
      bounds.width;

    const index = Math.round(
      position * lastIndex
    );

    selectMilestone(index);
  }

  function handlePointerDown(event) {
    if (event.button !== 0) return;

    dragRef.current = true;

    event.currentTarget.setPointerCapture(
      event.pointerId
    );

    updateFromPointer(event);
  }

  function handlePointerMove(event) {
    if (!dragRef.current) return;

    updateFromPointer(event);
  }

  function handlePointerUp() {
    dragRef.current = false;
  }

  /* ========================================
     KEYBOARD NAVIGATION
  ======================================== */

  function handleKeyDown(event) {
    switch (event.key) {
      case "ArrowRight":
      case "ArrowUp":
        event.preventDefault();
        selectMilestone(activeIndex + 1);
        break;

      case "ArrowLeft":
      case "ArrowDown":
        event.preventDefault();
        selectMilestone(activeIndex - 1);
        break;

      case "Home":
        event.preventDefault();
        selectMilestone(0);
        break;

      case "End":
        event.preventDefault();
        selectMilestone(lastIndex);
        break;

      default:
        break;
    }
  }

  /* ========================================
     GENERATE WAVY TIMELINE
  ======================================== */

 const centerY = 50;
const amplitude = 18;

const wavePath = Array.from(
  { length: lastIndex },
  (_, index) => {
    const start = (index / lastIndex) * 1000;
    const end = ((index + 1) / lastIndex) * 1000;
    const width = end - start;

    const isRise = index % 2 === 0;

    const controlY1 = isRise
      ? centerY - amplitude
      : centerY + amplitude;

    const controlY2 = isRise
      ? centerY - amplitude
      : centerY + amplitude;

    return `
      C ${start + width * 0.25} ${controlY1},
        ${start + width * 0.75} ${controlY2},
        ${end} ${centerY}
    `;
  }
).join("");

const path = `M 0 ${centerY} ${wavePath}`;

  // const path = `M 0 50 ${wavePath}`;

  return (
    <section
      id="timeline"
      className="career-timeline"
    >
      <div className="timeline-container">

        {/* HEADER */}

        <header className="timeline-header">
          <span>CAREER JOURNEY</span>

          <span>
            SOFTWARE DEVELOPMENT · U.S. MARINE CORPS
          </span>

          <span className="timeline-status">
            <i />
            ACTIVE
          </span>
        </header>

        {/* MAIN TIMELINE CONTENT */}

        <div className="timeline-main">

          {/* ANIMATED AGE SELECTOR */}

          <div
            className="timeline-number-selector"
            ref={numberRef}
            tabIndex={0}
            role="slider"
            aria-label="Career age"
            aria-valuemin={milestones[0].age}
            aria-valuemax={milestones[lastIndex].age}
            aria-valuenow={active.age}
            onKeyDown={handleKeyDown}
          >
            <button
              type="button"
              className="timeline-number-arrow arrow-up"
              disabled={activeIndex === 0}
              onClick={() =>
                selectMilestone(activeIndex - 1)
              }
              aria-label="Previous age"
            >
              ⌃
            </button>

            <span className="timeline-ghost-number previous">
              {milestones[activeIndex - 1]?.age ?? ""}
            </span>

            <div className="timeline-number-window">
              <div
                key={active.age}
                className={`timeline-age roll-${direction}`}
                onClick={() =>
                  selectMilestone(activeIndex + 1)
                }
                aria-hidden="true"
              >
                {active.age}
              </div>
            </div>

            <span className="timeline-ghost-number next">
              {milestones[activeIndex + 1]?.age ?? ""}
            </span>

            <button
              type="button"
              className="timeline-number-arrow arrow-down"
              disabled={activeIndex === lastIndex}
              onClick={() =>
                selectMilestone(activeIndex + 1)
              }
              aria-label="Next age"
            >
              ⌄
            </button>

            <span className="timeline-number-hint">
              SCROLL TO EXPLORE
            </span>
          </div>

          {/* CAREER DESCRIPTION */}

          <div
            className="timeline-description"
            key={`description-${activeIndex}`}
            aria-live="polite"
          >
            <div className="timeline-year">
              AGE {active.age} · {active.year}

              {activeIndex === lastIndex && " · NOW"}
            </div>

            <h2>{active.title}</h2>

            <p>{active.description}</p>

            <div className="timeline-actions">
              <button
                type="button"
                className="timeline-primary"
                onClick={() => {
                  waveRef.current?.scrollIntoView({
                    behavior: "smooth",
                    block: "center",
                  });

                  waveRef.current?.focus({
                    preventScroll: true,
                  });
                }}
              >
                EXPLORE TIMELINE
              </button>

              <button
                type="button"
                className="timeline-secondary"
                aria-expanded={showDetails}
                onClick={() =>
                  setShowDetails(!showDetails)
                }
              >
                {showDetails
                  ? "HIDE DETAILS −"
                  : "VIEW DETAILS →"}
              </button>
            </div>

            {showDetails && (
              <div className="timeline-expanded-details">
                <h3>{active.milestone}</h3>
                <p>{active.details}</p>
              </div>
            )}
          </div>

          {/* FEATURED MILESTONE CARD */}

          <aside
            className="timeline-featured"
            key={`milestone-${activeIndex}`}
          >
            <div className="timeline-featured-image">
              <div className="timeline-art-wave" />

              <span>{"</>"}</span>

              <small>{active.year}</small>
            </div>

            <div className="timeline-featured-label">
              FEATURED MILESTONE
            </div>

            <h3>{active.milestone}</h3>

            <p>{active.details}</p>

            <div className="timeline-technologies">
              {active.skills.map((skill) => (
                <span key={skill}>{skill}</span>
              ))}
            </div>
          </aside>
        </div>

        {/* WAVEFORM TIMELINE */}

        <div className="timeline-navigation">

          <div className="timeline-navigation-heading">
            <span>DRAG THROUGH THE YEARS</span>

            <span>
              {milestones[0].age} →{" "}
              {milestones[lastIndex].age}
            </span>
          </div>

          <div className="timeline-wave-controls">

            <button
              type="button"
              className="timeline-step-button"
              disabled={activeIndex === 0}
              onClick={() =>
                selectMilestone(activeIndex - 1)
              }
              aria-label="Previous milestone"
            >
              ←
            </button>

            <div
              className="timeline-wave-area"
              ref={waveRef}
              tabIndex={0}
              role="slider"
              aria-label="Career timeline"
              aria-valuemin={milestones[0].age}
              aria-valuemax={milestones[lastIndex].age}
              aria-valuenow={active.age}
              onKeyDown={handleKeyDown}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              onLostPointerCapture={handlePointerUp}
            >

              {/* HOVER PREVIEW */}

              {preview && (
                <div
                  className="timeline-preview"
                  style={{
                    "--preview-position":
                      `${(hoverIndex / lastIndex) * 100}%`,
                  }}
                >
                  <div className="timeline-preview-icon">
                    {"</>"}
                  </div>

                  <div>
                    <small>
                      AGE {preview.age} · {preview.year}
                    </small>

                    <strong>{preview.milestone}</strong>

                    <p>{preview.details}</p>
                  </div>
                </div>
              )}

              {/* SVG WAVE */}

              <svg
                className="timeline-wave"
                viewBox="0 0 1000 100"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient
                    id={`${svgId}-gold`}
                    x1="0%"
                    y1="0%"
                    x2="100%"
                    y2="0%"
                  >
                    <stop
                      offset="0%"
                      stopColor="#b58b65"
                    />

                    <stop
                      offset="60%"
                      stopColor="#e5b98d"
                    />

                    <stop
                      offset="100%"
                      stopColor="#fff0d8"
                    />
                  </linearGradient>

                  <filter
                    id={`${svgId}-glow`}
                    x="-20%"
                    y="-100%"
                    width="140%"
                    height="300%"
                  >
                    <feGaussianBlur
                      stdDeviation="5"
                      result="blur"
                    />

                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>

                  <clipPath id={`${svgId}-progress`}>
                    <rect
                      className="timeline-progress-clip"
                      x="0"
                      y="-30"
                      width={`${progress}%`}
                      height="160"
                    />
                  </clipPath>
                </defs>

                {/* UNLIT WAVE */}

                <path
                  d={path}
                  className="timeline-wave-base"
                  vectorEffect="non-scaling-stroke"
                />

                {/* ILLUMINATED WAVE */}

                <path
                  d={path}
                  className="timeline-wave-active"
                  stroke={`url(#${svgId}-gold)`}
                  filter={`url(#${svgId}-glow)`}
                  clipPath={`url(#${svgId}-progress)`}
                  vectorEffect="non-scaling-stroke"
                />
              </svg>

              {/* INDIVIDUAL AGE MARKERS */}

              {milestones.map((item, index) => (
                <button
                  type="button"
                  key={item.age}
                  className={[
                    "timeline-marker",
                    index <= activeIndex
                      ? "marker-completed"
                      : "",
                    index === activeIndex
                      ? "marker-active"
                      : "",
                  ].join(" ")}
                  style={{
                    left: `${(index / lastIndex) * 100}%`,
                  }}
                  onPointerDown={(event) =>
                    event.stopPropagation()
                  }
                  onClick={() =>
                    selectMilestone(index)
                  }
                  onMouseEnter={() =>
                    setHoverIndex(index)
                  }
                  onMouseLeave={() =>
                    setHoverIndex(null)
                  }
                  onFocus={() =>
                    setHoverIndex(index)
                  }
                  onBlur={() =>
                    setHoverIndex(null)
                  }
                  aria-label={`Age ${item.age}, ${item.year}`}
                  aria-current={
                    index === activeIndex
                      ? "step"
                      : undefined
                  }
                >
                  <span className="timeline-marker-dot" />

                  <span className="timeline-marker-age">
                    {item.age}
                  </span>
                </button>
              ))}
            </div>

            <button
              type="button"
              className="timeline-step-button"
              disabled={activeIndex === lastIndex}
              onClick={() =>
                selectMilestone(activeIndex + 1)
              }
              aria-label="Next milestone"
            >
              →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}