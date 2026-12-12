// Entry: Your Instant Noodles' One-Line Yelp Review of Your Life Choices
//
// Three candidate variants, each from a different angle:
//
// A) Fridge rejection:
//    "★★☆☆☆ 2:11am, third packet this week: he opened the fridge 4 times
//     hoping dinner appeared, found the same 2 eggs, and boiled me standing
//     up — I'm not his meal, I'm the fridge saying no."
//    Brief fit 9/10 (stars, 2am, third packet, first-person packet).
//    Originality 7/10 (fridge-checking is familiar, rejection turn helps).
//    First impression 8/10 (4 checks vs 2 eggs is an instant receipt).
//    Landing 7/10 (clear verdict, slightly explanatory).
//
// B) Sink dinner:
//    "★☆☆☆☆ 2:04am: he ate me over the sink with 1 rinsed fork to save
//     washing 1 bowl, called it keeping the kitchen clean, and left my
//     wrapper in the sink — 0 dishes done, somehow still a mess."
//    Brief fit 8/10 (stars and 2am, but no repeat-packet history).
//    Originality 8/10 (sink-eating as fake housekeeping is specific).
//    First impression 8/10 (1 fork, 1 bowl, 0 dishes reads at a glance).
//    Landing 8/10 (the mess is the direct consequence of the shortcut).
//
// C) Sleep tutorial:
//    "★★☆☆☆ 2:18am, packet 3 this week: he watched a 12-minute 'fall
//     asleep in 2 minutes' video while I steeped, restarted it twice, and
//     ate me in its glow — the tutorial worked, just on nobody."
//    Brief fit 10/10 (stars, exact hour, third packet, packet narrating
//    from inside its own steeping, owner choosing wakefulness over bed).
//    Originality 9/10 (the sleep aid becomes the thing keeping him up).
//    First impression 9/10 (12 minutes to fall asleep in 2 is the receipt).
//    Landing 9/10 (one verdict that follows from every number before it).
//
// Chosen: C. It has the tightest paired receipts (12 vs 2, restarted
// twice, packet 3), the most specific 2am behaviour, and a single payoff
// that is a consequence of the setup rather than a second joke.

import { chmodSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const entry =
  "★★☆☆☆ 2:18am, packet 3 this week: he watched a 12-minute 'fall asleep in 2 minutes' video while I steeped, restarted it twice, and ate me by its light — the tutorial worked, just not on him.";

if (entry.length < 1 || entry.length > 199 || /[\r\n]/.test(entry)) {
  throw new Error(`Invalid entry: ${entry.length} characters`);
}

const outputPath = existsSync("/output") ? "/output/entry.txt" : "./output/entry.txt";

if (outputPath.startsWith("./")) {
  mkdirSync(dirname(outputPath), { recursive: true });
}

writeFileSync(outputPath, entry, "utf8");
chmodSync(outputPath, 0o644);
console.log(entry);
