"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";

type HeroStage = "hero" | "diving" | "inside" | "returning";

const bootLines = [
  "> INITIALISING ANDRE LLMS...",
  "> LOADING INTELLIGENCE SYSTEMS...",
  "> CONNECTING CREATIVE TOOLS...",
  "> SYSTEM READY.",
];

const DIVE_DURATION = 1800;

export function CrtHero() {
  // Render the real hero immediately on the server. The previous "loading"
  // initial state hid all useful content until client hydration completed.
  const [stage, setStage] = useState<HeroStage>("hero");
  const [bootText, setBootText] = useState("");
  const transitionTimerRef = useRef<ReturnType<typeof window.setTimeout> | null>(null);

  const clearTransition = useCallback(() => {
    if (transitionTimerRef.current) {
      window.clearTimeout(transitionTimerRef.current);
      transitionTimerRef.current = null;
    }
  }, []);

  const enterCrt = useCallback(() => {
    if (stage !== "hero") return;

    setStage("diving");
    document.body.classList.add("crt-dive-active");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    transitionTimerRef.current = window.setTimeout(() => {
      setStage("inside");
      document.body.classList.remove("crt-dive-active");
      document.getElementById("home-content")?.scrollIntoView({
        behavior: reducedMotion ? "auto" : "smooth",
        block: "start",
      });
      transitionTimerRef.current = null;
    }, reducedMotion ? 0 : DIVE_DURATION);
  }, [stage]);

  const returnToHero = useCallback(() => {
    if (stage !== "inside") return;

    setStage("returning");
    document.body.classList.add("crt-return-active");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    transitionTimerRef.current = window.setTimeout(() => {
      setStage("hero");
      document.body.classList.remove("crt-return-active");
      window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" });
      transitionTimerRef.current = null;
    }, reducedMotion ? 0 : DIVE_DURATION);
  }, [stage]);

  useEffect(() => {
    const fullText = bootLines.join("\n");
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setBootText(fullText);
      return;
    }

    let cursor = 0;
    const interval = window.setInterval(() => {
      cursor += 1;
      setBootText(fullText.slice(0, cursor));
      if (cursor >= fullText.length) window.clearInterval(interval);
    }, 28);

    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.key === "Enter" || event.key === " ") && stage === "hero") {
        event.preventDefault();
        enterCrt();
      }
      if (event.key === "Escape" && stage === "diving") {
        clearTransition();
        setStage("hero");
        document.body.classList.remove("crt-dive-active");
      }
    };

    const onWheel = (event: WheelEvent) => {
      if (stage === "hero" && event.deltaY > 18) enterCrt();
      if (stage === "inside" && event.deltaY < -18 && window.scrollY <= 12) returnToHero();
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("wheel", onWheel, { passive: true });
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("wheel", onWheel);
    };
  }, [clearTransition, enterCrt, returnToHero, stage]);

  useEffect(() => () => {
    clearTransition();
    document.body.classList.remove("crt-dive-active", "crt-return-active");
  }, [clearTransition]);

  return (
    <section
      id="top"
      className={`crt-hero crt-stage-${stage}`}
      aria-labelledby="hero-title"
      onClick={() => stage === "hero" && enterCrt()}
    >
      <div className="crt-poster" aria-hidden="true" />
      <div className="crt-ambient" aria-hidden="true" />
      <div className="crt-scanlines" aria-hidden="true" />

      <div className="crt-hero-chrome">
        <div className="crt-meta"><span>EST. 2026</span><span>INDEPENDENT BY DESIGN</span></div>
        <div className="crt-hero-main">
          <div className="crt-copy">
            <p className="crt-eyebrow">INTELLIGENT DIGITAL SOLUTIONS &amp; BUSINESS SYSTEMS</p>
            <h1 id="hero-title">Intelligence,<br /><em>given form.</em></h1>
            <p className="crt-description">Andre LLMS helps businesses improve websites, connect software and automate repeatable work through practical digital solutions.</p>
            <div className="crt-actions">
              <button className="crt-enter" type="button" onClick={(event) => { event.stopPropagation(); enterCrt(); }} disabled={stage !== "hero"}>ENTER THE SYSTEM <span aria-hidden="true">↗</span></button>
              <Link href="/services" className="crt-secondary" onClick={(event) => event.stopPropagation()}>EXPLORE SERVICES ↗</Link>
            </div>
          </div>
          <div className="crt-monitor" aria-label="Andre LLMS CRT boot sequence">
            <div className="crt-monitor-frame"><div className="crt-screen"><pre>{bootText}<span className="crt-cursor" aria-hidden="true">▮</span></pre></div></div>
            <span className="crt-monitor-label">ANDRE LLMS / INTELLIGENCE UNIT 01</span>
          </div>
        </div>
        <div className="crt-bottom"><span>DESIGN × TECHNOLOGY × INTELLIGENCE</span><span>01 — 07</span></div>
      </div>

      <div className="crt-dive-label" aria-hidden="true">ENTERING / ANDRE LLMS</div>
      {stage === "inside" && <button type="button" className="crt-return" onClick={returnToHero}>RETURN TO STUDIO ↑</button>}
    </section>
  );
}
