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

// Every way a name can stay in a PDF without being visible on the page. All files are invented.
const mupdf = await import("mupdf"), rule = [{ kind: "text", find: "Jan Testowy", to: "A1" }];
const everything = bytes => { // raw contents of the whole file: every object and every unpacked stream
  const d = mupdf.PDFDocument.openDocument(bytes, "application/pdf"); let s = "";
  for (let i = 1; i < d.countObjects(); i++) { const o = d.newIndirect(i); s += o.resolve().toString() + "\n"; if (o.isStream()) s += Buffer.from(o.readStream().asUint8Array()).toString("latin1") + "\n"; }
  return (s + d.getTrailer().toString() + bytesText(bytes)).toLowerCase();
};
const bytesText = b => Buffer.from(b).toString("latin1"), marks = ["testowy", Buffer.from("Testowy").toString("hex"), Buffer.from("\0T\0e\0s\0t\0o\0w\0y", "latin1").toString("hex")];
let n = 0;
for (const f of fs.readdirSync("test/files").filter(f => f.startsWith("hidden-"))) {
  const b = fs.readFileSync("test/files/" + f), was = everything(b), q = k.process(b, "", rule), now = everything(q.out); n++;
  if (!marks.some(m => was.includes(m))) fail(f + ": the test file itself has no secret");
  if (marks.some(m => now.includes(m))) fail(f + ": the name is still in the file"); if (q.left.length) fail(f + ": left " + q.left);
  if (!k.readPages(k.openDoc(q.out)).some(p => p.text.includes("PLAIN"))) fail(f + ": visible text was damaged");
}
// a neighbouring column between two words of one phrase must survive
const col = k.readPages(k.openDoc(k.process(fs.readFileSync("test/files/columns.pdf"), "", rule).out)).map(p => p.text).join("\n");
for (const w of ["KEEPME 100", "ZOSTAW 200", "MID"]) if (!col.includes(w)) fail("column erased: " + w);
if (!process.exitCode) console.log(`OK: ${n} hidden places, columns are intact`);
