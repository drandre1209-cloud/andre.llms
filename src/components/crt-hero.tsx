"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";

type HeroStage = "loading" | "hero" | "diving" | "inside" | "returning";

const bootLines = [
  "> INITIALISING ANDRE LLMS...",
  "> LOADING INTELLIGENCE SYSTEMS...",
  "> CONNECTING CREATIVE TOOLS...",
  "> SYSTEM READY.",
];

const DIVE_DURATION = 5200;

export function CrtHero() {
  const [stage, setStage] = useState<HeroStage>("loading");
  const [progress, setProgress] = useState(0);
  const [bootText, setBootText] = useState("");
  const [skipIntro, setSkipIntro] = useState(false);
  const reverseVideoRef = useRef<HTMLVideoElement>(null);
  const reverseFrameRef = useRef<number | null>(null);
  const transitionTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearTransition = useCallback(() => {
    if (transitionTimerRef.current) clearTimeout(transitionTimerRef.current);
    if (reverseFrameRef.current) cancelAnimationFrame(reverseFrameRef.current);
  }, []);

  const enterCrt = useCallback(() => {
    if (stage !== "hero" || skipIntro) return;
    const video = reverseVideoRef.current;
    setStage("diving");
    document.body.classList.add("crt-dive-active");
    if (!video) {
      transitionTimerRef.current = setTimeout(() => setStage("inside"), DIVE_DURATION);
      return;
    }

    const startReverse = () => {
      video.pause();
      video.currentTime = Math.max(0, video.duration || 6);
      const start = performance.now();
      const tick = (now: number) => {
        const elapsed = now - start;
        const ratio = Math.min(1, elapsed / DIVE_DURATION);
        video.currentTime = Math.max(0, (video.duration || 6) * (1 - ratio));
        if (ratio < 1) reverseFrameRef.current = requestAnimationFrame(tick);
      };
      reverseFrameRef.current = requestAnimationFrame(tick);
    };

    if (video.readyState >= 1) startReverse();
    else video.addEventListener("loadedmetadata", startReverse, { once: true });
    transitionTimerRef.current = setTimeout(() => {
      setStage("inside");
      document.body.classList.remove("crt-dive-active");
      document.getElementById("home-content")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, DIVE_DURATION);
  }, [skipIntro, stage]);

  const returnToHero = useCallback(() => {
    if (stage !== "inside") return;
    const video = reverseVideoRef.current;
    setStage("returning");
    document.body.classList.add("crt-return-active");
    if (video) {
      video.currentTime = 0;
      void video.play().catch(() => undefined);
    }
    transitionTimerRef.current = setTimeout(() => {
      setStage("hero");
      document.body.classList.remove("crt-return-active");
      window.scrollTo({ top: 0, behavior: "smooth" });
    }, DIVE_DURATION);
  }, [stage]);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      const reducedTimer = window.setTimeout(() => {
        setSkipIntro(true);
        setProgress(100);
        setStage("hero");
      }, 0);
      return () => window.clearTimeout(reducedTimer);
    }
    const started = performance.now();
    const interval = window.setInterval(() => {
      const value = Math.min(100, ((performance.now() - started) / 1800) * 100);
      setProgress(value);
      if (value >= 100) {
        window.clearInterval(interval);
        setTimeout(() => setStage("hero"), 220);
      }
    }, 45);
    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    if (stage !== "hero" && stage !== "loading") return;
    let cursor = 0;
    const fullText = bootLines.join("\n");
    const interval = window.setInterval(() => {
      cursor += 1;
      setBootText(fullText.slice(0, cursor));
      if (cursor >= fullText.length) window.clearInterval(interval);
    }, 28);
    return () => window.clearInterval(interval);
  }, [stage]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Enter" || event.key === " ") {
        if (stage === "hero") {
          event.preventDefault();
          enterCrt();
        }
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

  useEffect(() => () => clearTransition(), [clearTransition]);

  return (
    <section
      id="top"
      className={`crt-hero crt-stage-${stage}`}
      aria-labelledby="hero-title"
      onClick={() => stage === "hero" && enterCrt()}
    >
      <div className="crt-ambient" aria-hidden="true" />
      <video className="crt-workshop-video" autoPlay muted loop playsInline preload="metadata" poster="/media/9b083fe0-f1c0-11f1-a8d3-098ee842a7ba-poster.jpg">
        <source src="/media/6b114ee0-f1bf-11f1-bb5b-8328fabc7daf.mp4" type="video/mp4" />
      </video>
      <video ref={reverseVideoRef} className="crt-dive-video" muted playsInline preload="auto" aria-hidden="true">
        <source src="/media/2dfd20c0-f1be-11f1-bb5b-8328fabc7daf.mp4" type="video/mp4" />
      </video>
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

      <div className="crt-loader" aria-live="polite">
        <div className="crt-loader-mark">A<span>.L</span></div>
        <p>ANDRE LLMS / SYSTEM BOOT</p>
        <div className="crt-progress"><span style={{ width: `${progress}%` }} /></div>
        <div className="crt-loader-row"><span>{Math.round(progress).toString().padStart(3, "0")}%</span><span>PREPARING INTELLIGENCE</span></div>
      </div>

      <div className="crt-dive-label" aria-hidden="true">ENTERING / ANDRE LLMS</div>
      <div className="crt-skip-wrap"><button type="button" className="crt-skip" onClick={(event) => { event.stopPropagation(); setSkipIntro(true); setStage("hero"); }}>SKIP INTRO <span aria-hidden="true">↗</span></button></div>
      {stage === "inside" && <button type="button" className="crt-return" onClick={returnToHero}>RETURN TO STUDIO ↑</button>}
    </section>
  );
}
