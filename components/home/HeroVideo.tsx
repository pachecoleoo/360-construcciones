"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
export default function HeroVideo() {
  const scrollNext = () => {
    document
      .getElementById("primera-seccion")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;

    if (video) {
      video.onloadedmetadata = () => {
        // video.currentTime = 3; // empieza en segundo 3
        video.playbackRate = 1.3; // 👈 velocidad 1.2x
        video.play().catch((error) => {
          if (error.name !== "AbortError") {
            console.warn("Video play error:", error);
          }
        });
      };
    }
  }, []);
  return (
    <section
      id="home-hero"
      className="relative h-screen w-full overflow-hidden"
    >
      <video
        ref={videoRef}
        className="
    absolute inset-0
    h-full w-full
    object-cover
    object-center
  "
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        poster="/images/home3-poster.webp"
        onLoadedMetadata={(e) => {
          e.currentTarget.playbackRate = 1.5;
        }}
        onPlay={(e) => {
          e.currentTarget.playbackRate = 1.5;
        }}
      >
        <source
          src="/images/video_hero_mobile_equilibrada.mp4"
          media="(max-width: 767px)"
          type="video/mp4"
        />

        <source src="/images/home3-desktop.mp4" type="video/mp4" />
      </video>

      <div className="absolute inset-0 bg-black/40" />

      {/* Logo original fijo dentro del hero: se desplaza con la sección. */}
      <div className="pointer-events-none absolute left-4 top-4 z-20 w-14 sm:left-6 md:left-8 md:top-6 md:w-20">
        <Image
          src="/brand/360blanco2.png"
          alt="360 Construcciones"
          width={80}
          height={80}
          priority
          className="h-auto w-full object-contain"
        />
      </div>
      <button
        onClick={scrollNext}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center text-white/70 hover:text-white transition animate-bounce z-20"
      >
        <svg
          width="56"
          height="36"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        >
          <path d="M6 9l6 6 6-6" />
        </svg>
      </button>
    </section>
  );
}
