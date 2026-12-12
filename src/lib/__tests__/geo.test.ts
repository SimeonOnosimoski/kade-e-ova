import { describe, expect, it } from "vitest";
import { haversineKm, scoreForDistance, MAX_ROUND_SCORE } from "@/lib/geo";

const SKOPJE = { lat: 41.996992, lng: 21.433071 };
const OHRID = { lat: 41.115, lng: 20.79 };
const GOSTIVAR = { lat: 41.800, lng: 20.916 };

describe("haversineKm", () => {
  it("returns 0 km for identical coordinates", () => {
    expect(haversineKm(SKOPJE, SKOPJE)).toBe(0);
    expect(haversineKm(OHRID, { ...OHRID })).toBe(0);
  });

  it("returns about 110-115 km between Skopje and Ohrid", () => {
    const distance = haversineKm(SKOPJE, OHRID);
    expect(distance).toBeGreaterThan(110);
    expect(distance).toBeLessThan(115);
  });

  it("returns about 45-50 km between Skopje and Gostivar", () => {
    const distance = haversineKm(SKOPJE, GOSTIVAR);
    expect(distance).toBeGreaterThan(45);
    expect(distance).toBeLessThan(50);
  });

});

describe("scoreForDistance", () => {
  it("gives the maximum score at 0 km", () => {
    expect(scoreForDistance(0)).toBe(5000);
    expect(scoreForDistance(0)).toBe(MAX_ROUND_SCORE);
  });

  it("gives about 1839 points at 20 km", () => {
    expect(scoreForDistance(20)).toBe(1839);
  });

  it("gives near 0 points at 200 km or more", () => {
    expect(scoreForDistance(200)).toBeLessThanOrEqual(1);
    expect(scoreForDistance(250)).toBe(0);
    expect(scoreForDistance(1000)).toBe(0);
  });


});
