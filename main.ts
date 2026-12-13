import { mkdirSync, writeFileSync } from "node:fs";

const entry = `Two-Bottle Coco-Inspired Weekend Perfume: layer warmth, then sparkle.
You need: 5ml roller, 10ml spray, small funnel, spoon.
1) Warm base: put 4ml jojoba in roller; add 6 drops patchouli, 2 vetiver, 4 vanilla, 3 white musk fragrance oil. Cap, roll between palms.
2) Bright top: put 7ml perfumer's alcohol (or vodka) + 1ml distilled water in spray; add 10 drops Sicilian orange, 8 bergapten-free bergamot, 6 May rose, 5 jasmine, 10 drops lychee syrup for the fruity heart. Cap, shake 1 minute.
3) Label/date both; rest 24-48h in a dark cupboard, shaking daily, no long maceration.
4) Wear: roll base on wrists/neck, then 2 top sprays. Extra top = fresher; extra base = warmer.
Patch test first; avoid eyes; bergamot can sensitize skin in sun.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
