"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties } from "react";

const bootLines = [
  "INITIALISING ANDRE.LLMS...",
  "CONNECTING DIGITAL SYSTEMS...",
  "PREPARING CREATIVE TOOLS...",
  "READY.",
];

export function CinematicHero() {
  const heroRef = useRef<HTMLElement>(null);
  const [entered, setEntered] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotion = () => setReducedMotion(mediaQuery.matches);
    updateMotion();
    mediaQuery.addEventListener("change", updateMotion);
    return () => mediaQuery.removeEventListener("change", updateMotion);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.key === "Enter" || event.key === " ") && document.activeElement === heroRef.current) {
        event.preventDefault();
        setEntered(true);
      }
    };
    const onScroll = () => {
      if (!entered && window.scrollY > 48) setEntered(true);
      if (entered && window.scrollY < 10) setEntered(false);
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("scroll", onScroll);
    };
  }, [entered]);

  useEffect(() => {
    if (!entered) return;
    const timer = window.setTimeout(() => {
      document.querySelector(".home-intro")?.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
    }, reducedMotion ? 0 : 1150);
    return () => window.clearTimeout(timer);
  }, [entered, reducedMotion]);

  const enterStudio = () => setEntered(true);

  return (
    <section
      ref={heroRef}
      className={`entrance${entered ? " is-entering" : ""}${reducedMotion ? " reduce-motion" : ""}`}
      id="top"
      aria-labelledby="hero-title"
      tabIndex={0}
    >
      <div className="workshop-scene" aria-hidden="true">
        <div className="workshop-shelf workshop-shelf-one" />
        <div className="workshop-shelf workshop-shelf-two" />
        <div className="workshop-lamp" />
        <div className="workshop-oscilloscope"><span /><i /><i /><i /></div>
        <div className="workshop-tower"><i /><i /><i /><b /></div>
        <div className="workshop-toolbox" />
        <div className="workshop-cable" />
        <div className="crt-object">
          <div className="crt-bezel">
            <div className="crt-screen">
              <div className="crt-boot" aria-live="polite">
                {bootLines.map((line, index) => <span key={line} style={{ "--line-index": index } as CSSProperties}>{line}</span>)}
                <b className="crt-cursor" aria-hidden="true">_</b>
              </div>
            </div>
            <div className="crt-controls"><i /><i /><i /><i /></div>
          </div>
          <div className="crt-foot crt-foot-left" />
          <div className="crt-foot crt-foot-right" />
        </div>
        <div className="workshop-desk" />
        <div className="screen-sweep" />
      </div>
      <div className="entrance-vignette" aria-hidden="true" />
      <div className="entrance-meta"><span>EST. 2026</span><span>INDEPENDENT BY DESIGN</span></div>
      <div className="entrance-content">
        <p className="eyebrow">INTELLIGENT DIGITAL SOLUTIONS &amp; BUSINESS SYSTEMS</p>
        <h1 id="hero-title">Intelligence,<br />given <em>form.</em></h1>
        <p className="entrance-description">Andre LLMS helps businesses improve websites, connect software and automate repeatable work through practical digital solutions.</p>
        <div className="hero-actions">
          <Link href="/services" className="primary-link">EXPLORE SERVICES <span aria-hidden="true">↗</span></Link>
          <button type="button" className="enter-studio" onClick={enterStudio} aria-label="Enter the Andre LLMS studio">
            <span className="enter-studio-icon" aria-hidden="true">↘</span> ENTER THE STUDIO
          </button>
          <Link href="/work" className="discover-link"><span className="discover-icon" aria-hidden="true">↓</span> VIEW SELECTED WORK</Link>
        </div>
      </div>
      <div className="entrance-bottom"><span>DESIGN × TECHNOLOGY × INTELLIGENCE</span><span>01 — 07</span></div>
      <p className="enter-hint">PRESS ENTER / SPACE TO ENTER</p>
    </section>
  );
}
