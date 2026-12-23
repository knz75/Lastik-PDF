// Checks the invented statement: nothing from the mask may remain in the finished file.
import fs from "fs";
globalThis.$font = fs.readFileSync("src/font.ttf");
const k = await import("../src/core.js");
const src = fs.readFileSync("example/statement.pdf"), { rules } = JSON.parse(fs.readFileSync("example/mask.json", "utf8"));
const fail = m => { console.error("FAIL: " + m); process.exitCode = 1; };
const found = k.process(src, "", []).hints.length; if (found < 10) fail("hints: " + found);
const r = k.process(src, "", rules); if (r.left.length) fail("left: " + r.left.join(", "));
const text = k.readPages(k.openDoc(r.out)).map(p => p.text).join("\n").toLowerCase();
for (const x of rules) if (text.includes(x.find.toLowerCase())) fail("still readable: " + x.find);
if (!text.includes("northside pharmacy") || !text.includes("3,122.47")) fail("neighbouring text was damaged");
if (!process.exitCode) console.log(`OK: ${found} hints, ${r.count} replacements, nothing left`);
