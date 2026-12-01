"use client";

import { useEffect, useRef } from "react";

const VIDEO_SRC = "/videos/pista8-runway-takeoff.mp4";
const POSTER_SRC = "/media/pista8-runway-poster.webp";

export default function HeroTakeoffVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");

    const syncMotionPreference = () => {
      if (motionPreference.matches) {
        // Con movimiento reducido se mantiene el póster estático (sin reproducción).
        video.pause();
        video.currentTime = 0;
      } else if (!document.hidden) {
        video.play().catch(() => {
          // Autoplay bloqueado: el póster permanece visible.
        });
      }
    };

    const syncVisibility = () => {
      if (document.hidden) {
        // Se suspende la reproducción cuando la pestaña deja de estar visible.
        video.pause();
      } else if (!motionPreference.matches) {
        video.play().catch(() => {
          // Sin acción adicional.
        });
      }
    };

    syncMotionPreference();

    motionPreference.addEventListener("change", syncMotionPreference);
    document.addEventListener("visibilitychange", syncVisibility);

    return () => {
      motionPreference.removeEventListener("change", syncMotionPreference);
      document.removeEventListener("visibilitychange", syncVisibility);
      video.pause();
    };
  }, []);

  // Sin atributo `controls`: no se muestra ningún control audiovisual.
  return (
    <video
      ref={videoRef}
      className="pista8-hero-video"
      src={VIDEO_SRC}
      poster={POSTER_SRC}
      autoPlay
      loop
      muted
      playsInline
      preload="auto"
      disablePictureInPicture
      aria-hidden="true"
      tabIndex={-1}
    />
  );
}
