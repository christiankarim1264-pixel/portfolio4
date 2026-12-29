"use client";

import { useState, type FormEvent } from "react";

// Messages are sent through Formspree (formspree.io), which emails them to me.
// This is the same form as my 3D portfolio, so both sites go to one inbox.
const FORMSPREE_ID = "xrpqpozj";

const links = [
  { label: "GitHub", href: "https://github.com/christiankarim1264-pixel" },
  { label: "LinkedIn", href: "https://linkedin.com/in/christian-karim-8a0b8a3b8" },
];

type Status = "idle" | "sending" | "sent" | "error";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    // Stop the browser from leaving the page; the message is sent here instead.
    event.preventDefault();

    const form = event.currentTarget;
    setStatus("sending");

    try {
      const response = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });

      if (!response.ok) throw new Error(`Formspree: HTTP ${response.status}`);

      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  return (
    <section className="contact-page">
      <div className="contact-layout">

        {/* LEFT SIDE - INTRODUCTION */}
        <div className="contact-intro">
          <div className="about-label">
            <span />
            GET IN TOUCH
          </div>

          <h1>
            Let&apos;s build
            <br />
            <span>something.</span>
          </h1>

          <p>
            I&apos;m looking for a team to build with. Whether you have a role,
            a project or just a question, send me a message and I&apos;ll get
            back to you.
          </p>

          <ul className="contact-links">
            {links.map((link) => (
              <li key={link.href}>
                <a href={link.href} target="_blank" rel="noopener noreferrer">
                  {link.label}
                  <span aria-hidden="true"> ↗</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* RIGHT SIDE - FORM */}
        <div className="contact-card">
          {status === "sent" ? (
            <div aria-live="polite">
              <h2>Message sent.</h2>
              <p className="contact-note">
                Thanks for reaching out. I&apos;ll get back to you soon.
              </p>
              <button
                type="button"
                className="contact-text-button"
                onClick={() => setStatus("idle")}
              >
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="contact-form">
              <label>
                <span>Name</span>
                <input name="name" required autoComplete="name" />
              </label>

              <label>
                <span>Email</span>
                <input name="email" type="email" required autoComplete="email" />
              </label>

              <label>
                <span>Message</span>
                <textarea name="message" required rows={6} />
              </label>

              {/* Spam trap: hidden from people, but bots fill it in and Formspree throws those away. */}
              <input
                type="text"
                name="_gotcha"
                tabIndex={-1}
                autoComplete="off"
                className="contact-gotcha"
                aria-hidden="true"
              />

              {status === "error" && (
                <p className="contact-error" aria-live="polite">
                  Something went wrong and the message wasn&apos;t sent.
                  Please try again.
                </p>
              )}

              <button
                type="submit"
                className="contact-submit"
                disabled={status === "sending"}
              >
                {status === "sending" ? "Sending…" : "Send message"}
              </button>
            </form>
          )}
        </div>

      </div>
    </section>
  );
}
