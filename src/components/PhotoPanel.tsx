"use client";

import { useState } from "react";
import { OWN_PHOTO_LICENSE } from "@/lib/i18n";
import { useLanguage } from "@/lib/useLanguage";

interface PhotoPanelProps {
  /** Direct image URL (Wikimedia Commons thumbnail). */
  photoUrl: string;
  /** Alt text — must be NEUTRAL before submission (no place names). */
  alt: string;
  /** True only AFTER the round has been submitted. */
  revealed: boolean;
  /** License line (never reveals the location; safe pre-submit). */
  license?: string;
  /** Author + source page — only passed after submission. */
  author?: string;
  sourceUrl?: string;
}

/**
 * Large location photo with attribution. Before submission the component
 * receives ONLY the image URL, a neutral alt text and the license — the
 * location name, coordinates, description and source page are not passed
 * in at all, so nothing can leak through the DOM.
 */
export default function PhotoPanel({
  photoUrl,
  alt,
  revealed,
  license,
  author,
  sourceUrl,
}: PhotoPanelProps) {
  const { t } = useLanguage();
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
              src={photoUrl}
              alt={alt}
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
              {t.photo.failed}
            </p>
            {/* The Commons file page is linked only after submission — the
                file name itself would reveal the location. */}
            {revealed && sourceUrl && (
              <a
                href={sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-accent underline underline-offset-2"
              >
                {t.photo.openOnCommons}
              </a>
            )}
          </div>
        )}
      </div>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent px-4 pb-2 pt-8">
        <p className="text-right text-[10px] text-white/70">
          {revealed && author ? (
            sourceUrl ? (
              <>
                📷 {author} · {license}
              </>
            ) : (
              // Author's own photo (no Commons page): credit, but no link.
              <>{t.photo.creditPrefix} {author}</>
            )
          ) : license === OWN_PHOTO_LICENSE ? (
            // Own photo pre-submit: never claim Wikimedia Commons.
            <>📷 {t.photo.ownPhoto}</>
          ) : (
            <>📷 {license ?? t.photo.commons} · {t.photo.commons}</>
          )}
        </p>
      </div>
    </div>
  );
}
