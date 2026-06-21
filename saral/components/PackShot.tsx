"use client";

import Image from "next/image";
import { useState } from "react";

export function PackShot({
  src,
  alt,
  title,
  className = "",
  priority = false,
}: {
  src: string;
  alt: string;
  title: string;
  className?: string;
  priority?: boolean;
}) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  return (
    <div
      className={`relative aspect-[4/5] overflow-hidden rounded-md border border-navy/10 bg-gradient-to-br from-wheat via-cream to-saffron/20 ${className}`}
      aria-label={alt}
    >
      {!failed ? (
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes="(min-width: 1024px) 360px, 80vw"
          unoptimized
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
          className={`absolute inset-0 h-full w-full object-contain p-5 transition-opacity ${loaded ? "opacity-100" : "opacity-0"}`}
        />
      ) : null}
      {!loaded || failed ? (
        <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
          <div className="grid size-20 place-items-center rounded-md bg-saffron text-2xl font-black text-navy-deep">
            SS
          </div>
          <p className="display-text mt-5 text-xl font-black text-navy">{title}</p>
          <p className="mt-2 text-xs font-semibold text-ink/60">
            Placeholder for {src}
          </p>
        </div>
      ) : null}
    </div>
  );
}
