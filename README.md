# iq-stats

IQ percentile, classification, rarity, and score-band utilities for the standard normal distribution (mean **100**, SD **15**). Zero runtime dependencies — works in Node.js, browsers, and any TypeScript/JavaScript project.

**Live production example:** [The IQ Town](https://www.theiqtown.com) uses this library to power its [IQ score explorer](https://www.theiqtown.com/iq-score), [individual score pages](https://www.theiqtown.com/iq-score/130), and percentile explanations across the site.

## Install

```bash
npm install iq-stats
```

## Quick start

```ts
import {
  iqToPercentile,
  iqClassification,
  iqRarity,
  SCORE_BANDS,
} from "iq-stats";

iqToPercentile(100); // → 50
iqToPercentile(130); // → ~98

iqClassification(130);
// → { label: "Gifted", blurb: "...", tone: "text-violet-600" }

iqRarity(130);
// → { oneIn: 44, text: "About 1 in 44 people score this high or higher." }
```

## API

| Export | Description |
|--------|-------------|
| `IQ_MEAN`, `IQ_SD` | Distribution constants (100 and 15) |
| `iqToPercentileFraction(iq)` | Population fraction at or below this IQ (0–1) |
| `iqToPercentile(iq)` | Display percentile (rounded, never 0 or 100) |
| `iqClassification(iq)` | Label, description, and Tailwind tone for a score |
| `iqRarity(iq)` | "1 in N" rarity text for above/below average scores |
| `SCORE_BANDS` | Pre-built bands for hub/index UIs |
| `FEATURED_SCORES` | Curated popular scores for navigation |
| `allScorePageValues()` | Every score in the indexable page range (55–220) |
| `indexableScoreValues()` | Multiples of 5 only (SEO-friendly subset) |
| `isScoreIndexable(score)` | Whether a score is a "round" multiple of 5 |

## See it in action

Built by [The IQ Town](https://www.theiqtown.com) — free IQ tests with detailed intelligence reports.

- [IQ Score Explorer](https://www.theiqtown.com/iq-score) — browse scores by classification band
- [What does an IQ of 130 mean?](https://www.theiqtown.com/iq-score/130) — percentile, rarity, and context
- [Take the free IQ test](https://www.theiqtown.com/test/iqtown) — see your own score on the curve

## Use cases

- **Educational apps** — show percentile and classification next to a score
- **Blog / content sites** — generate IQ reference pages programmatically
- **Next.js pSEO** — use `indexableScoreValues()` and `SCORE_BANDS` to build score landing pages
- **Data viz** — pair with an SVG bell curve component for score context

## Development

```bash
git clone https://github.com/theiqtown/iq-stats.git
cd iq-stats
npm install
npm test
npm run build
```

## License

[MIT](LICENSE) © [The IQ Town](https://www.theiqtown.com)
