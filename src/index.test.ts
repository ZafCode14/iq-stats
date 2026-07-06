import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  IQ_MEAN,
  IQ_SD,
  iqClassification,
  iqRarity,
  iqToPercentile,
  iqToPercentileFraction,
  indexableScoreValues,
  isScoreIndexable,
} from "./index.ts";

describe("iq-stats", () => {
  it("uses standard psychometric constants", () => {
    assert.equal(IQ_MEAN, 100);
    assert.equal(IQ_SD, 15);
  });

  it("maps the mean to the 50th percentile", () => {
    assert.equal(iqToPercentile(100), 50);
    assert.ok(Math.abs(iqToPercentileFraction(100) - 0.5) < 1e-6);
  });

  it("maps Mensa threshold (~130) to ~98th percentile", () => {
    const pct = iqToPercentile(130);
    assert.ok(pct >= 97 && pct <= 99);
  });

  it("classifies scores into standard bands", () => {
    assert.equal(iqClassification(100).label, "Average");
    assert.equal(iqClassification(130).label, "Gifted");
    assert.equal(iqClassification(145).label, "Highly gifted");
  });

  it("describes rarity in human-readable form", () => {
    const rarity = iqRarity(130);
    assert.ok(rarity.oneIn >= 30);
    assert.match(rarity.text, /1 in/);
  });

  it("indexes only multiples of 5", () => {
    assert.equal(isScoreIndexable(100), true);
    assert.equal(isScoreIndexable(101), false);
    assert.ok(indexableScoreValues().every((s) => s % 5 === 0));
  });
});
