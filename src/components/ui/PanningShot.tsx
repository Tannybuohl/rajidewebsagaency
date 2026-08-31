"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

type ShotAspect = "web" | "wide" | "app";

const aspectClass: Record<ShotAspect, string> = {
  web: "aspect-[16/10]",
  wide: "aspect-[16/10] md:aspect-[16/8]",
  app: "aspect-[4/5]",
};

export function PanningShot({
  src,
  alt,
  aspect = "web",
  delay = 0,
  className,
}: {
  src: string;
  alt: string;
  aspect?: ShotAspect;
  delay?: number;
  className?: string;
}) {
  const frameRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const [playing, setPlaying] = useState(false);
  const [seconds, setSeconds] = useState(16);

  useEffect(() => {
    const frame = frameRef.current;
    if (!frame) return;

    const observer = new IntersectionObserver(
      ([entry]) => setPlaying(entry.isIntersecting),
      { threshold: 0.35 }
    );
    observer.observe(frame);
    return () => observer.disconnect();
  }, []);

  const measure = () => {
    const frame = frameRef.current;
    const image = imageRef.current;
    if (!frame || !image || !image.naturalWidth) return;
    const imageRatio = image.naturalHeight / image.naturalWidth;
    const frameRatio = frame.clientHeight / frame.clientWidth;
    const extra = Math.max(0, imageRatio / frameRatio - 1);
    setSeconds(Math.min(42, Math.max(12, 10 + extra * 16)));
  };

  return (
    <div
      ref={frameRef}
      className={cn(
        "panning-shot overflow-hidden bg-black",
        aspectClass[aspect],
        className
      )}
    >
      <img
        ref={imageRef}
        src={src}
        alt={alt}
        onLoad={measure}
        className={cn("panning-shot-image", playing && "is-panning")}
        style={{
          animationDuration: `${seconds}s`,
          animationDelay: `${delay}s`,
        }}
      />
    </div>
  );
}
