"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

export function HomeHero() {
  const video = useRef<HTMLVideoElement>(null);
  const [showControls, setShowControls] = useState(false);
  const [playing, setPlaying] = useState(false);
  const pausedByUser = useRef(false);

  useEffect(() => {
    const player = video.current;
    if (!player) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    function update() {
      setShowControls(reducedMotion.matches);
      if (reducedMotion.matches || pausedByUser.current) player?.pause();
      else player?.play().catch(() => {});
    }
    update();
    reducedMotion.addEventListener("change", update);
    return () => {
      reducedMotion.removeEventListener("change", update);
      player.pause();
    };
  }, []);

  return (
    <section className="editorial-hero" aria-labelledby="home-title">
      <div className="editorial-hero__heading">
        <h1 id="home-title">
          <span>Research and Infrastructure</span>{" "}
          <span>for the Future of <span className="editorial-hero__highlight">Intelligent Computing</span></span>
        </h1>
      </div>
      <div className="editorial-hero__frame">
        <video ref={video} className="editorial-hero__video" src="/videos/hero.mp4"
          aria-label="Olyxee research introduction" muted loop playsInline preload="metadata" controls={showControls}
          onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} />
        {!showControls && <button className="editorial-video-toggle" type="button"
          aria-label={playing ? "Pause hero video" : "Play hero video"}
          onClick={() => {
            const player = video.current;
            if (!player) return;
            pausedByUser.current = !player.paused;
            if (player.paused) player.play().catch(() => {});
            else player.pause();
          }} />}
      </div>
    </section>
  );
}

export function HomeCookieNotice() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    try {
      if (localStorage.getItem("cookie-consent")) return;
    } catch {
      return;
    }
    const timer = setTimeout(() => setVisible(true), 2000);
    function syncPreference() {
      clearTimeout(timer);
      setVisible(false);
    }
    window.addEventListener("olyxee-cookie-preference", syncPreference);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("olyxee-cookie-preference", syncPreference);
    };
  }, []);
  if (!visible) return null;

  function choose(choice: string) {
    try {
      localStorage.setItem("cookie-consent", choice);
    } finally {
      setVisible(false);
    }
  }

  return (
    <aside className="editorial-cookie" aria-label="Cookie preferences">
      <p>Choose whether to allow optional cookies. <Link href="/cookie-policy">Cookie policy</Link></p>
      <div>
        <button type="button" className="editorial-button editorial-button--quiet" onClick={() => choose("declined")}>Decline</button>
        <button type="button" className="editorial-button" onClick={() => choose("accepted")}>Accept</button>
      </div>
    </aside>
  );
}
