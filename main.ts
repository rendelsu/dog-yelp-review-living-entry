import fs from "node:fs";
import path from "node:path";

// A dog reviews living with its human the way a diner reviews a
// restaurant: stars, one complaint, and the dish that keeps it coming back.
const review =
  "★★☆☆☆ My human leaves for 'five minutes' (four hours), steals my sunny spot, and sings off-key in the shower — but the 6 p.m. chicken and the warm laundry pile keep me renewing. Would stay.";

process.umask(0o022);
const outDir = process.env.OUTPUT_DIR || "/output";
fs.mkdirSync(outDir, { recursive: true, mode: 0o755 });
const outFile = path.join(outDir, "entry.txt");
fs.writeFileSync(outFile, review + "\n", "utf8");
fs.chmodSync(outFile, 0o644);
