"use client";

import { useEffect, useRef, useState } from "react";
import "leaflet/dist/leaflet.css";
import type * as LeafletNS from "leaflet";
import type { Guess } from "@/lib/types";
import { useLanguage } from "@/lib/useLanguage";

interface GameMapProps {
  /** The player's current marker position (null until placed). */
  guess: Guess | null;
  /** The actual location, only set after submission (reveal mode). */
  actual: Guess | null;
  /** Whether the player may place / move the marker. */
  interactive: boolean;
  onGuessChange?: (guess: Guess) => void;
  className?: string;
}

/** Rough bounds of North Macedonia with a small margin. */
const MK_BOUNDS: LeafletNS.LatLngBoundsExpression = [
  [40.35, 20.2],
  [42.55, 23.15],
];
const MK_CENTER: LeafletNS.LatLngExpression = [41.62, 21.75];

function guessIcon(kind: "guess" | "actual") {
  return {
    divIcon: true,
    className: `kade-marker kade-marker-${kind}`,
    iconSize: [26, 26] as [number, number],
    iconAnchor: [13, 13] as [number, number],
  };
}

export default function GameMap({
  guess,
  actual,
  interactive,
  onGuessChange,
  className,
}: GameMapProps) {
  const { t } = useLanguage();
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<LeafletNS.Map | null>(null);
  const leafletRef = useRef<typeof LeafletNS | null>(null);
  const guessMarkerRef = useRef<LeafletNS.Marker | null>(null);
  const actualMarkerRef = useRef<LeafletNS.Marker | null>(null);
  const lineRef = useRef<LeafletNS.Polyline | null>(null);
  const changeRef = useRef(onGuessChange);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    changeRef.current = onGuessChange;
  }, [onGuessChange]);

  // Create the map once (Leaflet is loaded client-side only).
  useEffect(() => {
    let cancelled = false;
    (async () => {
      const L = (await import("leaflet")).default ?? (await import("leaflet"));
      if (cancelled || !containerRef.current || mapRef.current) return;
      leafletRef.current = L;
      const map = L.map(containerRef.current, {
        center: MK_CENTER,
        zoom: 9,
        minZoom: 8,
        maxZoom: 17,
        maxBounds: MK_BOUNDS,
        maxBoundsViscosity: 0.7,
        zoomControl: true,
        attributionControl: true,
      });
      L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 19,
        attribution:
          '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</> contributors',
      }).addTo(map);
      map.fitBounds(MK_BOUNDS, { padding: [8, 8] });
      map.on("click", (e: LeafletNS.LeafletMouseEvent) => {
        if (changeRef.current) {
          changeRef.current({ lat: e.latlng.lat, lng: e.latlng.lng });
        }
      });
      mapRef.current = map;
      setReady(true);
    })();
    return () => {
      cancelled = true;
      mapRef.current?.remove();
      mapRef.current = null;
    };
  }, []);

  // Sync the guess marker.
  useEffect(() => {
    const L = leafletRef.current;
    const map = mapRef.current;
    if (!L || !map || !ready) return;
    if (!guess) {
      guessMarkerRef.current?.remove();
      guessMarkerRef.current = null;
      return;
    }
    const latlng: LeafletNS.LatLngExpression = [guess.lat, guess.lng];
    if (!guessMarkerRef.current) {
      guessMarkerRef.current = L.marker(latlng, {
        draggable: interactive,
        icon: L.divIcon(guessIcon("guess")),
        keyboard: false,
      }).addTo(map);
      guessMarkerRef.current.on("dragend", () => {
        const pos = guessMarkerRef.current?.getLatLng();
        if (pos && changeRef.current) {
          changeRef.current({ lat: pos.lat, lng: pos.lng });
        }
      });
    } else {
      guessMarkerRef.current.setLatLng(latlng);
      guessMarkerRef.current.dragging?.[interactive ? "enable" : "disable"]();
    }
  }, [guess, interactive, ready]);

  // Reveal mode: actual marker + connecting line + fit both.
  useEffect(() => {
    const L = leafletRef.current;
    const map = mapRef.current;
    if (!L || !map || !ready) return;
    if (!actual) {
      actualMarkerRef.current?.remove();
      actualMarkerRef.current = null;
      lineRef.current?.remove();
      lineRef.current = null;
      return;
    }
    const latlng: LeafletNS.LatLngExpression = [actual.lat, actual.lng];
    if (!actualMarkerRef.current) {
      actualMarkerRef.current = L.marker(latlng, {
        icon: L.divIcon(guessIcon("actual")),
        interactive: false,
      }).addTo(map);
    } else {
      actualMarkerRef.current.setLatLng(latlng);
    }
    if (guess) {
      const points: LeafletNS.LatLngExpression[] = [
        [guess.lat, guess.lng],
        [actual.lat, actual.lng],
      ];
      if (!lineRef.current) {
        lineRef.current = L.polyline(points, {
          color: "#f2c14e",
          weight: 2.5,
          dashArray: "6 8",
          opacity: 0.9,
        }).addTo(map);
      } else {
        lineRef.current.setLatLngs(points);
      }
      map.fitBounds(L.latLngBounds(points), {
        padding: [60, 60],
        maxZoom: 12,
      });
    } else {
      map.setView(latlng, 13);
    }
  }, [actual, guess, ready]);

  return (
    <div className={`relative isolate h-full w-full ${className ?? ""}`}>
      <div ref={containerRef} className="h-full w-full rounded-2xl" />
      {!ready && (
        <div className="absolute inset-0 flex items-center justify-center rounded-2xl bg-surface/80 text-sm text-fg-muted">
          {t.map.loading}
        </div>
      )}
      {ready && interactive && !guess && (
        <div className="pointer-events-none absolute inset-x-0 bottom-4 z-[500] flex justify-center">
          <div className="rounded-full bg-bg/85 px-4 py-2 text-xs font-medium text-fg-muted shadow-lg ring-1 ring-border backdrop-blur">
            {t.map.hint}
          </div>
        </div>
      )}
    </div>
  );
}
