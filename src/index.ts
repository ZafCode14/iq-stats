export const IQ_MEAN = 100;
export const IQ_SD = 15;

/** Range of scores we generate dedicated pages for. */
export const MIN_SCORE_PAGE = 55;
export const MAX_SCORE_PAGE = 220;

/** Abramowitz & Stegun 7.1.26 approximation of the error function. */
function erf(x: number): number {
  const sign = x < 0 ? -1 : 1;
  const ax = Math.abs(x);
  const t = 1 / (1 + 0.3275911 * ax);
  const y =
    1 -
    ((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) *
      t +
      0.254829592) *
      t *
      Math.exp(-ax * ax);
  return sign * y;
}

/** Standard normal CDF. */
function normalCdf(z: number): number {
  return 0.5 * (1 + erf(z / Math.SQRT2));
}

/** Fraction (0–1) of the population scoring at or below this IQ. */
export function iqToPercentileFraction(iq: number): number {
  return normalCdf((iq - IQ_MEAN) / IQ_SD);
}

/** Percentile rounded for display (1–99, never 0 or 100). */
export function iqToPercentile(iq: number): number {
  const pct = iqToPercentileFraction(iq) * 100;
  if (pct < 0.1) return 0.1;
  if (pct > 99.9) return 99.9;
  // One decimal for the extremes, whole numbers in the middle.
  if (pct < 5 || pct > 95) return Math.round(pct * 10) / 10;
  return Math.round(pct);
}

export type IqClassification = {
  label: string;
  blurb: string;
  /** Tailwind text color for accents. */
  tone: string;
};

export function iqClassification(iq: number): IqClassification {
  if (iq >= 160)
    return {
      label: "Exceptionally gifted",
      blurb: "a genius-level score at the extreme tail of the distribution",
      tone: "text-purple-700",
    };
  if (iq >= 145)
    return {
      label: "Highly gifted",
      blurb: "an exceptionally rare score near the far edge of the distribution",
      tone: "text-violet-600",
    };
  if (iq >= 130)
    return {
      label: "Gifted",
      blurb: "the top tier of scores, used as the threshold for high-IQ societies",
      tone: "text-violet-600",
    };
  if (iq >= 120)
    return {
      label: "Superior",
      blurb: "well above average, indicating strong reasoning ability",
      tone: "text-indigo-600",
    };
  if (iq >= 110)
    return {
      label: "High average",
      blurb: "noticeably above the typical range",
      tone: "text-blue-600",
    };
  if (iq >= 90)
    return {
      label: "Average",
      blurb: "within the range where most people score",
      tone: "text-sky-600",
    };
  if (iq >= 80)
    return {
      label: "Low average",
      blurb: "slightly below the typical range",
      tone: "text-amber-600",
    };
  if (iq >= 70)
    return {
      label: "Borderline",
      blurb: "below the average range",
      tone: "text-orange-600",
    };
  return {
    label: "Well below average",
    blurb: "at the lower edge of the scale, well below the average range",
    tone: "text-rose-600",
  };
}

/**
 * Human-readable rarity: how many people, out of a round number, score at
 * least this high (for above-average) or this low (for below-average).
 */
export function iqRarity(iq: number): { text: string; oneIn: number } {
  const fractionBelow = iqToPercentileFraction(iq);
  const isHigh = iq >= IQ_MEAN;
  const tail = isHigh ? 1 - fractionBelow : fractionBelow;
  const oneIn = Math.max(2, Math.round(1 / tail));
  const direction = isHigh ? "this high or higher" : "this low or lower";
  return {
    oneIn,
    text: `About 1 in ${oneIn.toLocaleString("en-US")} people score ${direction}.`,
  };
}

/** All scores that get a dedicated page. */
export function allScorePageValues(): number[] {
  const values: number[] = [];
  for (let s = MIN_SCORE_PAGE; s <= MAX_SCORE_PAGE; s++) values.push(s);
  return values;
}

/** A curated set of "popular" scores to surface on the index page. */
export const FEATURED_SCORES = [
  85, 90, 100, 105, 110, 115, 120, 125, 130, 135, 140, 145,
];

export type ScoreBand = {
  /** Classification name for the band. */
  label: string;
  /** Inclusive lower bound (or null for "and below"). */
  min: number | null;
  /** Inclusive upper bound (or null for "and above"). */
  max: number | null;
  /** Human-readable score range, e.g. "Below 90" or "130 – 144". */
  range: string;
  /** Human-readable percentile range. */
  percentile: string;
  /** One-line description of what this band means. */
  blurb: string;
  /** Indexable scores to surface as quick links in this band. */
  scores: number[];
  /** Tailwind text color for the accent. */
  tone: string;
  /** Tailwind classes for the band's gradient chip. */
  chipTone: string;
};

/**
 * Score bands shown on the hub. Each groups a slice of the distribution into a
 * more digestible, higher-value card with quick links to the key score pages.
 */
export const SCORE_BANDS: ScoreBand[] = [
  {
    label: "Well below average",
    min: null,
    max: 69,
    range: "Below 70",
    percentile: "Bottom ~2%",
    blurb:
      "At the lower edge of the scale. A single online estimate is never a diagnosis — focus, fatigue, and test conditions all move a score on any given day.",
    scores: [55, 60, 65],
    tone: "text-rose-600",
    chipTone: "from-rose-50 to-red-50 border-rose-100",
  },
  {
    label: "Below average",
    min: 70,
    max: 89,
    range: "70 – 89",
    percentile: "~2nd – 25th",
    blurb:
      "Below the typical range. A single estimate says little about real-world ability — focus on the trend, not one number.",
    scores: [70, 75, 80, 85],
    tone: "text-amber-600",
    chipTone: "from-amber-50 to-orange-50 border-amber-100",
  },
  {
    label: "Average",
    min: 90,
    max: 109,
    range: "90 – 109",
    percentile: "~25th – 73rd",
    blurb:
      "Where roughly half of all people score. The average band is huge and includes plenty of highly accomplished minds.",
    scores: [90, 95, 100, 105],
    tone: "text-sky-600",
    chipTone: "from-sky-50 to-blue-50 border-sky-100",
  },
  {
    label: "High average",
    min: 110,
    max: 119,
    range: "110 – 119",
    percentile: "~75th – 90th",
    blurb:
      "Noticeably above the typical range. Strong reasoning that makes learning new material come a little easier.",
    scores: [110, 115],
    tone: "text-blue-600",
    chipTone: "from-blue-50 to-indigo-50 border-blue-100",
  },
  {
    label: "Superior",
    min: 120,
    max: 129,
    range: "120 – 129",
    percentile: "~91st – 97th",
    blurb:
      "Well above average — quick with abstract reasoning and complex problems, in the top few percent of scores.",
    scores: [120, 125],
    tone: "text-indigo-600",
    chipTone: "from-indigo-50 to-violet-50 border-indigo-100",
  },
  {
    label: "Gifted",
    min: 130,
    max: 144,
    range: "130 – 144",
    percentile: "~98th – 99.6th",
    blurb:
      "The threshold used by high-IQ societies like Mensa. A rare tier representing the top sliver of the population.",
    scores: [130, 135, 140],
    tone: "text-violet-600",
    chipTone: "from-violet-50 to-fuchsia-50 border-violet-100",
  },
  {
    label: "Highly gifted",
    min: 145,
    max: 159,
    range: "145 – 159",
    percentile: "Top ~0.1%",
    blurb:
      "An exceptionally rare tier near the far edge of the distribution — fewer than 1 in 700 people score this high.",
    scores: [145, 150, 155],
    tone: "text-fuchsia-600",
    chipTone: "from-fuchsia-50 to-purple-50 border-fuchsia-100",
  },
  {
    label: "Exceptionally gifted",
    min: 160,
    max: null,
    range: "160 and above",
    percentile: "Top ~0.003%",
    blurb:
      "Genius-level territory deep in the tail. This is where the estimated IQs of history's most celebrated minds sit.",
    scores: [160, 170, 180, 200],
    tone: "text-purple-700",
    chipTone: "from-purple-50 to-fuchsia-50 border-purple-100",
  },
];

/**
 * Whether a score page should be indexable by search engines. We only index
 * the "round" scores people actually search for (multiples of 5). The rest stay
 * reachable and crawlable (noindex, follow) so we don't flood Google with
 * hundreds of near-identical thin pages.
 */
export function isScoreIndexable(score: number): boolean {
  return score % 5 === 0;
}

/** Score pages we expose to search engines (subset of allScorePageValues). */
export function indexableScoreValues(): number[] {
  return allScorePageValues().filter(isScoreIndexable);
}
