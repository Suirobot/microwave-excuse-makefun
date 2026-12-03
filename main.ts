// The Microwave's Best Excuse — entrypoint.
// Writes the funniest one-line excuse a microwave gives when it
// stops heating food but keeps spinning (at most 280 characters)
// to /output/entry.txt.
// Competition: u-bussines-alfie-the-microwave-s-best-excuse-d1275488
// (make.fun, account @bangjacky). The excuse is assembled from
// beats below, so the confession and the justification stay apart.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUT = "/output/entry.txt";

// The excuse, beat by beat: the confession first (the heating
// stopped, the spinning did not), then the justification in the
// microwave's own voice.
const PARTS = [
  "I quit heating to focus on my one real job, spinning,",
  "so the bowl could get lava-hot, the soup's center could stay frozen,",
  "and I could save my voice for screaming at 3 a.m. over the 11 seconds you abandoned.",
];
const LINE = PARTS.join(" ");

// The cap from the competition brief, enforced before anything is
// written, so an over-long edit fails loudly here instead of at
// the judge. The gate counts characters of UTF-8 text, so the byte
// length is checked too: a line of multibyte characters could pass
// on chars and still be the wrong size on the wire.
const CAP = 280;
if (LINE.length < 1 || LINE.length > CAP) {
  throw new Error(`entry is ${LINE.length} chars; cap is ${CAP}`);
}
if (Buffer.byteLength(LINE, "utf8") > CAP) {
  throw new Error(`entry is ${Buffer.byteLength(LINE, "utf8")} bytes; cap is ${CAP}`);
}

function main(): void {
  mkdirSync(dirname(OUT), { recursive: true });
  writeFileSync(OUT, LINE, "utf8");
  console.log(`wrote ${LINE.length} chars to ${OUT}`);
}

main();
