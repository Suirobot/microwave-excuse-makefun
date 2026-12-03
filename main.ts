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
// stopped, the spinning did not), then the consequences, then the
// payoff in the microwave's own voice. Naming the beats keeps each
// edit local: change one beat without re-reading the whole line.
const BEATS = {
  confession: "I quit heating to focus on my one real job, spinning,",
  consequences:
    "so the bowl could get lava-hot, the soup's center could stay frozen,",
  payoff:
    "and I could save my voice for screaming at 3 a.m. over the 11 seconds you abandoned.",
} as const;
const LINE = [BEATS.confession, BEATS.consequences, BEATS.payoff].join(" ");

// The cap from the competition brief, enforced before anything is
// written, so an over-long edit fails loudly here instead of at
// the judge. The gate counts characters of UTF-8 text, so the byte
// length is checked too: a line of multibyte characters could pass
// on chars and still be the wrong size on the wire. Both checks live
// in one guard so no caller can enforce one and forget the other.
const CAP = 280;
function assertWithinCap(line: string): void {
  if (line.length < 1 || line.length > CAP) {
    throw new Error(`entry is ${line.length} chars; cap is ${CAP}`);
  }
  const bytes = Buffer.byteLength(line, "utf8");
  if (bytes > CAP) {
    throw new Error(`entry is ${bytes} bytes; cap is ${CAP}`);
  }
}
assertWithinCap(LINE);

function main(): void {
  mkdirSync(dirname(OUT), { recursive: true });
  writeFileSync(OUT, LINE, "utf8");
  console.log(`wrote ${LINE.length} chars to ${OUT}`);
}

main();
