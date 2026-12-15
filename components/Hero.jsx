
"use client";

import { useEffect, useState } from "react";

const HERO_ROLES = [
  "React.js Developer",
  "Next.js Developer",
  "Frontend UI Developer",
  "REST API Integration",
  "Reusable Component Development",
];

export default function Hero() {
  const [typedText, setTypedText] = useState("");
  const [roleIndex, setRoleIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const currentRole = HERO_ROLES[roleIndex];
    const isComplete = typedText === currentRole;
    const isEmpty = typedText.length === 0;

    const delay = isComplete ? 1500 : deleting ? 35 : 65;

    const timeout = window.setTimeout(() => {
      if (!deleting && !isComplete) {
        setTypedText(currentRole.slice(0, typedText.length + 1));
      } else if (deleting && !isEmpty) {
        setTypedText(currentRole.slice(0, typedText.length - 1));
      } else if (isComplete) {
        setDeleting(true);
      } else if (isEmpty && deleting) {
        setDeleting(false);
        setRoleIndex((previous) => (previous + 1) % HERO_ROLES.length);
      }
    }, delay);

    return () => window.clearTimeout(timeout);
  }, [typedText, deleting, roleIndex]);

  return (
    <section className="hero" id="home">
      <div className="container hero-grid">
        {/* Hero Content */}
        <div className="hero-content reveal">
          <div className="availability">
            <span className="status-dot" />
            Open to Frontend Opportunities
          </div>

          <p className="eyebrow">
            FRONTEND DEVELOPER <span>·</span> KARACHI, PAKISTAN
          </p>

          <h1>
            Building modern web applications with{" "}
            <span className="gradient-text">
              React &amp; Next.js.
            </span>
          </h1>

          <p className="hero-description">
            I'm Hasnain Iqbal, a Frontend Developer with 2.5+ years of
            professional experience building responsive web applications,
            reusable UI components, dashboards, and API-driven interfaces.
            I focus on writing maintainable code and creating practical
            user experiences.
          </p>

          <div className="typed-line" aria-live="polite">
            <span>{typedText}</span>
            <span className="cursor">|</span>
          </div>

          <div className="hero-actions">
            <a className="btn primary" href="#projects">
              Explore My Work <span>↗</span>
            </a>

            <a
              className="btn secondary"
              href="/download/Hasnain_iqbal_React_Developer_CV.pdf"
              download="Hasnain-Iqbal-React-Developer-CV.pdf"
            >
              Download CV <span>↓</span>
            </a>
          </div>

          <div className="hero-links">
            <a
              href="https://github.com/Hasnainpali"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>

            <span>•</span>

            <a
              href="https://www.linkedin.com/in/hasnain-frontend-developer/"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>

            <span>•</span>

            <a href="mailto:hasnainpali321@gmail.com">
              Email
            </a>
          </div>

          {/* Professional Highlights */}
          <div className="hero-stats">
            <div className="hero-stat">
              <strong>2.5+</strong>
              <span>Years Experience</span>
            </div>

            <div className="hero-stat">
              <strong>React</strong>
              <span>Core Expertise</span>
            </div>

            <div className="hero-stat">
              <strong>Next.js</strong>
              <span>Modern Web Development</span>
            </div>
          </div>
        </div>

        {/* Hero Visual */}
        <div className="hero-visual reveal reveal-delay">
          <div className="code-card">
            <div className="code-header">
              <div className="window-dots">
                <i />
                <i />
                <i />
              </div>

              <span>hasnain.dev</span>
              <b>●</b>
            </div>

            <div
              className="code-content"
              aria-label="Developer profile code"
            >
              <div>
                <span className="code-purple">const </span>
                <span className="code-blue">developer</span> = {"{"}
              </div>

              <div className="indent-2">
                <span className="code-blue">name</span>:{" "}
                <span className="code-green">"Hasnain Iqbal"</span>,
              </div>

              <div className="indent-2">
                <span className="code-blue">role</span>:{" "}
                <span className="code-green">"Frontend Developer"</span>,
              </div>

              <div className="indent-2">
                <span className="code-blue">experience</span>:{" "}
                <span className="code-orange">"2.5+ Years"</span>,
              </div>

              <div className="indent-2">
                <span className="code-blue">company</span>:{" "}
                <span className="code-green">"P3 Financial Group"</span>,
              </div>

              <div className="indent-2">
                <span className="code-blue">stack</span>: [
                <span className="code-green">"React"</span>,{" "}
                <span className="code-green">"Next.js"</span>,{" "}
                <span className="code-green">"Redux"</span>],
              </div>

              <div className="indent-2">
                <span className="code-blue">focus</span>:{" "}
                <span className="code-green">"Web Applications"</span>
              </div>

              <div>{"};"}</div>

              <div className="code-cursor">_</div>
            </div>

            <div className="floating-tech tech-react">
              React.js
            </div>

            <div className="floating-tech tech-js">
              Next.js
            </div>

            <div className="floating-tech tech-ui">
              Redux Toolkit
            </div>
          </div>

          <div className="hero-mini-card">
            <span className="mini-icon">↗</span>

            <div>
              <small>Personal Product</small>
              <strong>Building ShopHisaab</strong>
            </div>

            <span className="live-dot" />
          </div>
        </div>
      </div>
    </section>
  );
}
