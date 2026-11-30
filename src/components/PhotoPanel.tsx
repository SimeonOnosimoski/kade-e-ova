"use client";

import { useState } from "react";
import type { Challenge } from "@/lib/types";

interface PhotoPanelProps {
  challenge: Challenge;
  revealed: boolean;
}

/** Large location photo with attribution and graceful error state. */
export default function PhotoPanel({ challenge, revealed }: PhotoPanelProps) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  return (
    <div className="relative overflow-hidden rounded-2xl bg-surface2 ring-1 ring-border">
      <div className="aspect-[16/10] w-full">
        {!failed ? (
          <>
            {!loaded && (
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="h-8 w-8 animate-spin rounded-full border-2 border-border border-t-accent" />
              </div>
            )}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={challenge.image.url}
              alt={challenge.image.alt}
              onLoad={() => setLoaded(true)}
              onError={() => setFailed(true)}
              className={`h-full w-full object-cover transition-opacity duration-700 ${
                loaded ? "opacity-100" : "opacity-0"
              }`}
            />
          </>
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 px-6 text-center">
            <span className="text-3xl">🖼️</span>
            <p className="text-sm text-fg-muted">
              Сликата не може да се вчита.
            </p>
            <a
              href={challenge.image.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-accent underline underline-offset-2"
            >
              Отвори на Wikimedia Commons
            </a>
          </div>
        )}
      </div>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent px-4 pb-2 pt-8">
        <p className="text-right text-[10px] text-white/70">
          {revealed ? (
            <>
              📷 {challenge.image.author} · {challenge.image.license}
            </>
          ) : (
            <>📷 {challenge.image.license} · Wikimedia Commons</>
          )}
        </p>
      </div>
    </div>
  );
}
