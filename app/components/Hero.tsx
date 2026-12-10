"use client";

import type { MouseEvent, FocusEvent } from "react";
import Link from "next/link";

/* ========================================
   CURSOR-ORIGIN BUTTON FILL
======================================== */

function handleButtonHover(
  event: MouseEvent<HTMLAnchorElement>
): void {
  const button = event.currentTarget;
  const rect = button.getBoundingClientRect();

  const x = event.clientX - rect.left;
  const y = event.clientY - rect.top;

  // Calculate the distance to the farthest corner.
  const radius = Math.hypot(
    Math.max(x, rect.width - x),
    Math.max(y, rect.height - y)
  );

  // Set the origin of the expanding color.
  button.style.setProperty("--mouse-x", `${x}px`);
  button.style.setProperty("--mouse-y", `${y}px`);

  // Ensure the solid color covers the entire button.
  button.style.setProperty(
    "--fill-radius",
    `${radius + 2}px`
  );
}

/* ========================================
   KEYBOARD ACCESSIBILITY
======================================== */

function handleButtonFocus(
  event: FocusEvent<HTMLAnchorElement>
): void {
  const button = event.currentTarget;
  const rect = button.getBoundingClientRect();

  if (!button.matches(":focus-visible")) return;

  const x = rect.width / 2;
  const y = rect.height / 2;

  const radius = Math.hypot(x, y);

  button.style.setProperty("--mouse-x", `${x}px`);
  button.style.setProperty("--mouse-y", `${y}px`);

  button.style.setProperty(
    "--fill-radius",
    `${radius + 2}px`
  );
}

/* ========================================
   HERO COMPONENT
======================================== */

export default function Hero() {
  return (
    <section className="hero" id="home">

      <div className="hero-container">

        {/* ========================================
            LEFT SIDE - INTRODUCTION
        ======================================== */}

        <div className="hero-content">

          <div className="hero-label">
            <span className="hero-line" />
            CHRISTIAN KARIM · SOFTWARE DEVELOPER
          </div>

          <h1>
            Building modern
            <br />
            web apps with
            <br />
            React, Next.js, and
            <br />
            <span>Marine precision.</span>
          </h1>

          <p>
            I&apos;m Christian, a software developer and
            U.S. Marine Corps veteran. I build responsive,
            full-stack web applications, and bring the
            attention to detail I learned as an air traffic
            controller to every line of code.
          </p>

          {/* ========================================
              INTERACTIVE HERO BUTTONS
          ======================================== */}

          <div className="hero-buttons">

            {/* VIEW PROJECTS */}

            <Link
              href="#projects"
              className="btn-primary"
              onMouseEnter={handleButtonHover}
              onFocus={handleButtonFocus}
            >
              <span className="button-text">
                View Projects
              </span>

              <span
                className="button-arrow"
                aria-hidden="true"
              >
                →
              </span>
            </Link>

            {/* ABOUT ME */}

            <Link
              href="/about"
              className="btn-secondary"
              onMouseEnter={handleButtonHover}
              onFocus={handleButtonFocus}
            >
              <span className="button-text">
                About Me
              </span>
            </Link>

          </div>

        </div>

        {/* ========================================
            RIGHT SIDE - INTERACTIVE LAPTOP
        ======================================== */}

        {/* Decoration only: not focusable, and hidden from screen readers. */}
        <div
          className="hero-visual"
          aria-hidden="true"
        >

          {/* AMBIENT LIGHT */}

          <div className="ambient-light" />

          {/* ========================================
              LAPTOP
          ======================================== */}

          <div className="laptop">

            <div className="laptop-frame">

              {/* LAPTOP CAMERA */}

              <div className="laptop-camera" />

              {/* LAPTOP SCREEN */}

              <div className="laptop-screen">

                {/* ========================================
                    CODE EDITOR
                ======================================== */}

                <div className="code-editor">

                  <div className="editor-toolbar">
                    <span />
                    <span />
                    <span />
                  </div>

                  <div className="code-content">

                    <div>
                      <span className="code-purple">
                        import
                      </span>

                      {" React "}

                      <span className="code-purple">
                        from
                      </span>

                      <span className="code-green">
                        {" 'react';"}
                      </span>
                    </div>

                    <br />

                    <div className="code-comment">
                      {"// Building the future"}
                    </div>

                    <div>
                      <span className="code-purple">
                        export default{" "}
                      </span>

                      <span className="code-blue">
                        function
                      </span>
                    </div>

                    <div>
                      <span className="code-gold">
                        Portfolio
                      </span>

                      {"() {"}
                    </div>

                    <div className="code-indent">
                      <span className="code-purple">
                        return
                      </span>

                      {" ("}
                    </div>

                    <div className="code-indent">
                      <span className="code-blue">
                        {"<main>"}
                      </span>
                    </div>

                    <div className="code-indent">
                      <span className="code-green">
                        {"  Innovation"}
                      </span>
                    </div>

                    <div className="code-indent">
                      <span className="code-blue">
                        {"</main>"}
                      </span>
                    </div>

                    <div>
                      {"  );"}
                    </div>

                    <div>
                      {"}"}
                    </div>

                  </div>

                </div>

                {/* ========================================
                    NEXT.JS SCREEN BRANDING
                ======================================== */}

                <div className="screen-brand">

                  <div className="next-logo">
                    NEXT<span>.js</span>
                  </div>

                  <div className="version">
                    v16
                  </div>

                  <div className="screen-wave" />

                </div>

              </div>

            </div>

            {/* LAPTOP BASE */}

            <div className="laptop-base">
              <div className="laptop-notch" />
            </div>

            <div className="laptop-bottom" />

          </div>

          {/* ========================================
              COFFEE CUP
          ======================================== */}

          <div className="coffee">

            {/* ANIMATED COFFEE STEAM */}

            <div className="steam">
              <span />
              <span />
              <span />
            </div>

            {/* COFFEE HANDLE */}

            <div className="coffee-handle" />

            {/* COFFEE CUP BODY */}

            <div className="coffee-cup">

              <div className="coffee-surface" />

              <span className="cup-logo">
                CK
              </span>

            </div>

            {/* COFFEE SAUCER */}

            <div className="coffee-saucer" />

          </div>

          {/* DESK SHADOW */}

          <div className="desk-shadow" />

        </div>

      </div>

      {/* ========================================
          SCROLL INDICATOR
      ======================================== */}

      <div className="hero-scroll">

        <span>
          SCROLL TO EXPLORE
        </span>

        <div className="scroll-track">
          <div className="scroll-dot" />
        </div>

      </div>

    </section>
  );
}