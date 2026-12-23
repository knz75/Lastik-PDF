import * as k from "./core.js";
import { fold } from "./find.js";
import { t as T, kind, label, LANGS, setLang, lang, guess } from "./i18n.js";
const $ = i => document.getElementById(i), wait = (ms = 0) => new Promise(r => setTimeout(r, ms));
const el = (t, p = {}, ...c) => { const e = Object.assign(document.createElement(t), p); e.append(...c); return e; };
const errText = e => e.code === "password" ? T("needPw") : T("noOpen") + ": " + e.message;
let rules = [], skip = new Set(), dirty = false, files = [], cur = null, view = "src", mode = "text", res = null, resDoc = null, seq = 0, chk = 0, uid = 1, srcDir = null, lastPass = "", busy = false, savedAt = null, ver = 0;
let groups = [], orgs = [], frees = [];
const PHONE = matchMedia("(pointer: coarse)").matches && Math.min(screen.width, screen.height) < 600, LIMIT = 5; // на маленьком экране легко пропустить важное
const jumps = new Map(), say = (t, cls = "") => { $("msg").textContent = t; $("msg").className = cls; };
const big = s => s[0].toUpperCase() + s.slice(1);
const live = () => rules.filter(r => r.kind === "area" || r.find.trim());
const isPdf = f => /\.pdf$/i.test(f.name);
// один и тот же человек или номер в разных файлах
const keyOf = (kind, s) => { const d = s.replace(/\D/g, ""); return kind + "|" + (d.length >= 6 ? d : (fold(s).match(/[\p{L}\p{N}]+/gu) || []).sort().join(" ")); };

// ---------- маска ----------
const addRule = (r, focus) => {
  if (r.kind === "text" && r.find) { const old = rules.find(q => q.kind === "text" && q.find.toLowerCase() === r.find.toLowerCase()); if (old) { drawRules(); focusRule(old, ".to"); return; } }
  const n = { id: uid++, to: "", ...r }; rules.push(n); drawRules(); if (focus) focusRule(n, r.kind === "text" && !r.find ? ".find" : ".to"); changed();
};
const focusRule = (r, s) => { const e = $("rules").querySelector(`[data-id="${r.id}"]`); e?.scrollIntoView({ block: "nearest" }); e?.querySelector(s)?.focus({ preventScroll: true }); };
function dropResult() { res = null; resDoc?.destroy(); resDoc = null; }
function changed() { dirty = true; ver++; dropResult(); if (view === "res") { setView("src"); if (cur) say(T("changed")); } return recheck(); }
let lt; const later = () => { dirty = true; ver++; clearTimeout(lt); lt = setTimeout(changed, 300); };
// маска поменялась - проверить сразу все файлы
function compute(f) {
  if (!f.pages) return; const L = live(); f.hits = k.match(f.pages, L);
  const inDoc = k.suggest(f.pages, L), nm = k.maskName(f.file.name, L).hints.filter(h => !inDoc.some(d => h.samples.every(s => d.samples.some(t => k.sameRule(t, s)))));
  const all = [...inDoc, ...nm].filter(h => !h.samples.every(s => skip.has(keyOf(h.kind, s))));
  f.hints = all.filter(h => !h.org && !h.free); f.frees = all.filter(h => h.free); f.orgs = all.filter(h => h.org);
  f.areas = f.pages.reduce((a, _, i) => a + k.areasOn(L, i).length, 0); f.count = f.hits.filter(h => !h.rest).length + f.areas;
  f.open = f.pages.map((p, i) => k.isScan(p) && !k.areasOn(L, i).length ? i + 1 : 0).filter(Boolean); f.off = k.offSize(L, f.pages); f.scan = f.pages.some(p => k.isScan(p) || k.isOcr(p));
}
function group(prop) {
  const out = [], idx = new Map();
  for (const f of files) for (const h of f[prop] || []) {
    const ks = h.samples.map(s => keyOf(h.kind, s)); let g = ks.map(x => idx.get(x)).find(Boolean);
    if (!g) out.push(g = { kind: h.kind, hot: h.hot, file: true, samples: [], occ: [], docs: new Set(), key: ks[0] });
    for (const x of ks) idx.set(x, g); for (const s of h.samples) if (!g.samples.includes(s)) g.samples.push(s);
    if (!h.file) g.file = false; g.docs.add(f); for (const t of h.hits) g.occ.push({ f, pi: t.pi, s: t.s, e: t.e });
  }
  return out.sort((a, b) => !!b.hot - !!a.hot);
}
let hist = [], last = "";
const snap = () => JSON.stringify({ rules, skip: [...skip] });
function track() { const n = snap(); if (n === last) return; if (last) hist.push(last); if (hist.length > 50) hist.shift(); last = n; $("undo").disabled = !hist.length; }
function undo() { if (lt) { clearTimeout(lt); lt = 0; track(); } if (!hist.length) return; last = hist.pop(); const o = JSON.parse(last); rules = o.rules; skip = new Set(o.skip); $("undo").disabled = !hist.length; drawRules(); changed(); }
async function recheck() {
  track();
  const my = ++chk; let t = performance.now();
  if (cur) { compute(cur); cur.pages.forEach((_, i) => overlay(i)); }
  for (const f of files) { if (f === cur) continue; compute(f); if (performance.now() - t > 40) { await wait(); if (my !== chk) return; t = performance.now(); } }
  if (my !== chk) return; groups = group("hints"); const keys = new Set(groups.map(g => g.key)); frees = group("frees"); orgs = group("orgs").filter(g => !keys.has(g.key));
  drawFiles(); drawHints(); for (const row of $("rules").children) { const r = rules.find(x => x.id == row.dataset.id); if (r) count(row, r); }
  const bad = k.badChars(rules.map(r => r.to).join("")); $("glyph").hidden = !bad; $("glyph").textContent = T("glyph", bad);
  $("empty").hidden = rules.length > 0; $("apply").disabled = !cur || !live().length; $("saveMask").disabled = !rules.length; buttons();
}
const occOf = r => files.flatMap(f => !f.pages ? [] : r.kind === "text" ? f.hits.filter(h => h.rule === r).map(h => ({ f, pi: h.pi, s: h.s, e: h.e })) : f.pages.flatMap((p, i) => r.all || r.page === i ? [{ f, pi: i, R: k.areaRect(r, p) }] : []));
function count(row, r) {
  const b = row.querySelector(".cnt"); if (!files.length) { b.hidden = true; return; } const n = occOf(r).length;
  b.hidden = false; b.textContent = n; b.classList.toggle("zero", !n); b.title = T("found"); b.setAttribute("aria-label", T("found") + ": " + n);
}
function drawRules() {
  $("rules").replaceChildren(...rules.map(r => {
    const inp = (cls, ph, key) => { const e = el("input", { type: "text", className: cls, value: r[key], placeholder: ph, spellcheck: false, autocomplete: "off", oninput: () => { r[key] = e.value; later(); } }); e.setAttribute("aria-label", ph); return e; };
    const what = r.kind === "text" ? inp("find", T("find"), "find") : el("label", { className: "area", title: T("allPT") }, T("frame", r.page + 1) + " ", el("input", { type: "checkbox", checked: r.all, onchange: e => { r.all = e.target.checked; changed(); } }), T("allP"));
    const cnt = el("button", { className: "cnt", hidden: true, onclick: () => { if (view === "res") setView("src"); jump("r" + r.id, occOf(r)); } });
    const del = el("button", { className: "x", textContent: "✕", onclick: () => { rules = rules.filter(q => q !== r); drawRules(); changed(); } }); del.setAttribute("aria-label", T("del"));
    const row = el("div", { className: "rule" }, what, inp("to", T("to"), "to"), cnt, del); row.dataset.id = r.id; if (files.length) count(row, r); return row;
  }));
  $("empty").hidden = rules.length > 0;
}
// по очереди показывать все места, при надобности открывая другой файл
async function jump(key, occ) {
  if (!occ.length) return; let j = jumps.get(key); j = j === undefined ? Math.max(0, occ.findIndex(o => o.f === cur)) : (j + 1) % occ.length; jumps.set(key, j);
  const o = occ[j]; if (o.f !== cur && !await openFile(o.f)) return;
  const p = cur.pages[o.pi], ov = $("pages").children[o.pi].lastChild, bs = (o.R ? [o.R] : lines(p, o.s, o.e)).map(R => boxOf(p, R, "flash")); if (!bs.length) return;
  ov.append(...bs); bs[0].scrollIntoView({ block: "center" }); setTimeout(() => bs.forEach(b => b.remove()), 2000);
}
function addHint(h) {
  const same = rules.find(r => r.kind === "text" && h.samples.some(s => k.sameRule(r.find, s)));
  const name = label(h.kind); const n = 1 + Math.max(0, ...rules.map(r => +(r.to.match(new RegExp("^" + name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + " (\\d+)$")) || [])[1] || 0)), to = same ? same.to : name + " " + n;
  for (const s of h.samples) if (!rules.some(r => r.kind === "text" && k.sameRule(r.find, s))) rules.push({ id: uid++, kind: "text", find: s, to });
}
const hintRow = h => {
  const text = h.samples.join(" / "), info = kind(h.kind) + (h.kind === "Налоговый счёт" ? ", " + T("inTax") : "") + (h.file ? ", " + T("inName") : "") + (h.docs.size > 1 ? ", " + T("nf", h.docs.size) : "");
  const show = el("button", { className: "go", title: `${info}\n${text}` + (h.occ.length ? "" : ""), disabled: !h.occ.length, onclick: () => jump("h" + h.key, h.occ) }, el("i", { textContent: h.hot || h.file || h.kind === "Похоже на маску" ? (h.file ? T("inName") : kind(h.kind)) + ": " : "" }), text);
  const add = el("button", { className: "sm", textContent: "+ " + T("mask").toLowerCase(), title: T("addMT"), onclick: () => { addHint(h); drawRules(); changed(); } });
  const no = el("button", { className: "x", textContent: "✕", title: T("notP"), onclick: () => { for (const s of h.samples) skip.add(keyOf(h.kind, s)); dirty = true; recheck(); } }); no.setAttribute("aria-label", T("notP"));
  return el("div", { className: "hint" + (h.hot ? " hot" : "") }, show, add, h.org ? "" : no);
};
function drawHints() {
  $("hintBox").hidden = !groups.length && !skip.size; $("hintN").textContent = groups.length; $("allHints").hidden = !groups.length; $("hints").replaceChildren(...groups.map(hintRow));
  $("allHints").onclick = () => { groups.forEach(addHint); drawRules(); changed(); }; $("unskip").hidden = !skip.size; $("unskip").textContent = T("unskip", skip.size);
  const was = $("freeBox").hidden; $("freeBox").hidden = !frees.length; $("freeN").textContent = frees.length; $("frees").replaceChildren(...frees.map(hintRow)); if (was && frees.length) $("freeBox").open = frees.length <= 15;
  $("orgBox").hidden = !orgs.length; $("orgN").textContent = orgs.length; $("orgs").replaceChildren(...orgs.map(h => hintRow({ ...h, org: true })));
}
$("unskip").onclick = () => { skip.clear(); recheck(); };
$("undo").onclick = undo; addEventListener("keydown", e => { if ((e.ctrlKey || e.metaKey) && !e.shiftKey && e.code === "KeyZ" && !/^(?:text|password)$/.test(e.target.type || "")) { e.preventDefault(); undo(); } });
$("addRow").onclick = () => addRule({ kind: "text", find: "" }, true);
const download = (data, type, name) => { const a = el("a", { href: URL.createObjectURL(new Blob([data], { type })), download: name }); a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2e4); };
async function saveAs(data, type, name) { // true, если записано или отдано в загрузки
  if (window.showSaveFilePicker) try {
    const h = await showSaveFilePicker({ suggestedName: name, types: [{ accept: { [type]: [name.slice(name.lastIndexOf("."))] } }] }), w = await h.createWritable(); await w.write(data); await w.close(); return true;
  } catch (e) { if (e.name === "AbortError") return false; }
  download(data, type, name); return true;
}
$("saveMask").onclick = async () => { if (await saveAs(JSON.stringify({ app: "lastik", v: 1, rules: live().map(({ id, ...r }) => r), skip: [...skip] }, null, 1), "application/json", T("mask").toLowerCase() + ".json")) dirty = false; };
$("maskFile").onchange = async e => {
  const f = e.target.files[0]; e.target.value = ""; if (!f) return;
  try {
    const m = JSON.parse(await f.text()); if (m.app !== "lastik" || !Array.isArray(m.rules)) throw 0;
    const ok = m.rules.flatMap(r => r.kind === "text" && typeof r.find === "string" ? [{ id: uid++, kind: "text", find: r.find, to: String(r.to ?? "") }] : r.kind === "area" && Array.isArray(r.rect) && r.rect.length === 4 && r.rect.every(Number.isFinite) ? [{ id: uid++, kind: "area", rect: r.rect, page: r.page | 0, all: !!r.all, w: +r.w || 0, h: +r.h || 0, to: String(r.to ?? "") }] : []);
    if (dirty && rules.length && !confirm(T("replace"))) return;
    rules = ok; skip = new Set(Array.isArray(m.skip) ? m.skip.map(String) : []); drawRules(); await changed(); dirty = false; say(T("opened", ok.length));
  } catch { say(T("notMask"), "bad"); }
};
addEventListener("beforeunload", e => { if (dirty && rules.length) { e.preventDefault(); e.returnValue = ""; } });

// ---------- файлы ----------
function status(f) { // [цвет, текст]
  if (f.err) return ["no", f.err]; if (!f.pages) return ["", "..."];
  const w = [T("repl", f.count)], hot = [...new Set(f.hints.filter(h => h.hot).map(h => h.kind))]; if (hot.length) w.push(T("notHid", hot.map(kind).join(", "))); if (f.hints.length) w.push(T("like", f.hints.length));
  if (f.open.length) w.push(T("scanP", f.open.join(", "))); else if (f.scan) w.push(T("scan")); if (f.layers) w.push(T("layers")); if (f.off?.length) w.push(T("sizes", f.off.join(", "))); if (f.note) w.push(f.note);
  return [hot.length || f.open.length || f.note ? "no" : f.hints.length || f.scan || f.off?.length || f.layers || !f.count ? "warn" : "ok", w.join(" · ")];
}
function drawFiles() {
  const st = files.map(status), n = c => st.filter(s => s[0] === c).length; $("filesP").hidden = $("go").hidden = !files.length; $("fN").textContent = files.length;
  $("fSum").textContent = T("legOk") + ": " + n("ok");
  const top = $("list").scrollTop;
  const tail = f => f.needPass ? T("pwS") : f.err ? T("err") : !f.pages ? "..." : f.note ? T("notSaved") : f.hints.some(h => h.hot) ? "! " + kind(f.hints.find(h => h.hot).kind) : f.open.length ? T("scanS") : f.hints.length ? T("more", f.hints.length) : f.scan || f.off?.length || f.layers ? "!" : T("legOk");
  $("list").replaceChildren(...files.map((f, i) => {
    const b = el("button", { className: "f", title: f.file.name + "\n" + st[i][1], onclick: () => openFile(f) }, el("span", { textContent: f.file.name.replace(/\.pdf$/i, "") }), el("em", { textContent: tail(f) })); if (f === cur) b.setAttribute("aria-current", "true");
    const x = el("button", { className: "x", textContent: "✕", title: T("del"), onclick: () => remove(f) }); x.setAttribute("aria-label", T("del") + " " + f.file.name); return el("div", { className: "fr " + st[i][0] }, b, x);
  })); $("list").scrollTop = top;
}
function buttons() {
  const n = files.length; for (const b of ["go", "save"]) { $(b).disabled = busy || !files.some(f => f.pages) || !live().length; $(b).textContent = (n > 1 ? T("saveAll", n) : T("save2")) + "..."; }
  if (savedAt !== null && savedAt !== ver && !busy) $("sum").textContent = T("savedOld");
}
function remove(f) { files = files.filter(q => q !== f); if (cur === f) { cur.doc?.destroy(); cur.doc = null; cur = null; dropResult(); $("pages").replaceChildren(); $("bar").hidden = true; if (files.length) openFile(files[0]); } if (!files.length) { srcDir = null; $("drop").hidden = false; say(""); } recheck(); }
async function read(f, pass) {
  try { const doc = k.openDoc(new Uint8Array(await f.file.arrayBuffer()), pass); try { f.n = doc.countPages(); f.enc = doc.enc; f.layers = doc.layers; if (PHONE && f.n + files.reduce((a, q) => a + (q !== f && q.pages ? q.pages.length : 0), 0) > LIMIT) { f.big = true; return; } f.pages = k.readPages(doc, true); } finally { doc.destroy(); } f.pass = pass; f.err = ""; f.needPass = false; compute(f); }
  catch (e) { if (e.code !== "password") console.error(e); f.err = errText(e); f.needPass = e.code === "password"; }
}
async function add(list, dir) {
  const fresh = list.filter(isPdf).filter(a => !files.some(f => f.file.name === a.name && f.file.size === a.size)).sort((a, b) => a.name.localeCompare(b.name)).map(file => ({ file, pages: null, hits: [], hints: [], orgs: [] }));
  if (dir) srcDir = dir; if (!fresh.length) return say(T("noNew"), "warn");
  files.push(...fresh); $("drop").hidden = true; drawFiles(); let first = !cur; const big5 = [];
  for (const [i, f] of fresh.entries()) { if (fresh.length > 1) say(T("read", i + 1, fresh.length)); await wait(); if (!files.includes(f)) continue; await read(f, lastPass); if (f.big) { big5.push(f.file.name); files = files.filter(q => q !== f); drawFiles(); continue; } drawFiles(); if (first && f.pages) { first = false; await openFile(f); } }
  await recheck(); if (!cur && files.length) await openFile(files[0]); else hello(); if (!files.length) { $("drop").hidden = false; srcDir = null; } if (big5.length) say(big5.join(", ") + ": " + T("phone", LIMIT), "bad");
}
const hello = () => cur && say(cur.pages.some(p => k.isScan(p)) ? T("isScan") : cur.hints.length ? T("hello") : T("hello2"), cur.pages.some(p => k.isScan(p)) ? "warn" : "");
async function openFile(f) {
  const my = ++seq, keep = view === "res"; $("pw").hidden = true;
  if (!f.pages) { if (f.needPass) { cur?.doc?.destroy(); if (cur) cur.doc = null; cur = null; dropResult(); $("pages").replaceChildren(); $("bar").hidden = true; $("pw").hidden = false; $("pass").focus(); say(T("enterPw", f.file.name), "warn"); drawFiles(); $("pw").onsubmit = async ev => { ev.preventDefault(); lastPass = $("pass").value; $("pass").value = ""; say("..."); for (const q of files) if (q.needPass) { await wait(); await read(q, lastPass); if (q.big) { files = files.filter(z => z !== q); await recheck(); return say(q.file.name + ": " + T("phone", LIMIT), "bad"); } } await recheck(); if (f.pages) openFile(f); else say(T("badPw"), "bad"); }; } else say(f.err || "...", "bad"); return false; }
  if (f === cur) return true;
  try {
    const bytes = new Uint8Array(await f.file.arrayBuffer()); if (my !== seq) return false; const doc = k.openDoc(bytes, f.pass);
    cur?.doc?.destroy(); if (cur) cur.doc = cur.bytes = null; dropResult(); cur = f; f.doc = doc; f.bytes = bytes; $("bar").hidden = false; view = "src"; build(); setView("src"); compute(f); f.pages.forEach((_, i) => overlay(i)); drawFiles(); $("apply").disabled = !live().length;
    if ($("docTop").getBoundingClientRect().top < 0) $("docTop").scrollIntoView(); hello(); if (keep && live().length) await apply(); return true;
  } catch (e) { console.error(e); say(errText(e), "bad"); return false; }
}
$("file").onchange = e => { const l = [...e.target.files]; e.target.value = ""; add(l); }; $("more").onchange = $("file").onchange;
const pickDir = async () => {
  if (!window.showDirectoryPicker) return $("dirFile").click();
  try { const d = await showDirectoryPicker({ mode: "readwrite" }), fs = []; for await (const h of d.values()) if (h.kind === "file" && isPdf(h)) fs.push(await h.getFile()); await add(fs, d); } catch (e) { if (e.name !== "AbortError") { console.error(e); $("dirFile").click(); } }
};
$("pickDir").onclick = $("pickDir2").onclick = pickDir;
$("dirFile").onchange = e => { const l = [...e.target.files].filter(f => (f.webkitRelativePath || "").split("/").length <= 2); e.target.value = ""; add(l); };
const dlg = $("dlg"), picked = () => $("wOne").checked && cur ? [cur] : files;
function dlgInfo() {
  const fs = picked(), st = fs.map(status), by = c => fs.filter((_, i) => st[i][0] === c), bad = fs.filter(f => !f.pages || f.open.length), warn = by("warn"), hot = fs.filter(f => f.hints?.some(h => h.hot)), good = fs.length - bad.length, p = $("bPdf").checked, x = $("bTxt").checked;
  const li = (cls, text) => el("p", { className: cls, textContent: text }), names = a => a.map(f => f.file.name).slice(0, 6).join(", ") + (a.length > 6 ? ", " + T("more", a.length - 6) : ""), out = [];
  out.push(li("", big(T("repl", fs.reduce((a, f) => a + (f.count || 0), 0))) + ". " + (p || x ? T("willSave", [p && "PDF: " + good, x && T("ai") + ": " + good].filter(Boolean).join(", ")) : T("nothing"))));
  if (fs.length < files.length) out.push(li("warn", T("restNo", files.length - fs.length)));
  if (hot.length) out.push(li("bad", T("notHid", names(hot)))); if (bad.length) out.push(li("bad", T("wontSave", names(bad))));
  const off = fs.filter(f => f.off?.length); if (off.length) out.push(li("warn", off.map(f => f.file.name + ": " + T("sizes", f.off.join(", "))).slice(0, 4).join("; "))); const lay = fs.filter(f => f.layers); if (lay.length) out.push(li("warn", lay.map(f => f.file.name).slice(0, 4).join(", ") + ": " + T("layers"))); if (fs.some(f => f.enc)) out.push(li("warn", T("pwOff")));
  if (warn.length) out.push(li("warn", T("unseen", warn.length)));
  out.push(li("", asOne() ? T("where1") : srcDir ? T("where2", srcDir.name) : window.showDirectoryPicker ? T("where3") : T("dl")));
  $("dInfo").replaceChildren(...out); $("dGo").disabled = !good || !(p || x); $("dGo").textContent = T("save2") + ": " + good;
}
const asOne = () => picked().length === 1 && $("bPdf").checked !== $("bTxt").checked && !!window.showSaveFilePicker;
async function openSave() {
  if (busy) return; if (lt) { clearTimeout(lt); lt = 0; await changed(); } else await recheck();
  $("wAll").checked = true; $("dWho").hidden = files.length < 2 || !cur; $("wAllT").textContent = T("wAll", files.length); $("wOneT").textContent = T("wOne", cur?.file.name || ""); $("dSet").hidden = false; $("dGo").hidden = false; $("dNo").textContent = T("cancel"); dlgInfo(); dlg.showModal();
}
// сначала показать результат, потом сохранять; если он уже открыт - сразу к сохранению
async function review() {
  if (busy) return; if (!cur || (view === "res" && resDoc && !lt)) return openSave();
  await apply(); if (view === "res") scrollTo({ top: 0 });
}
$("go").onclick = $("save").onclick = review; $("nGo").onclick = openSave; $("nNo").onclick = () => setView("src"); for (const i of ["wAll", "wOne", "bPdf", "bTxt"]) $(i).onchange = dlgInfo;
$("dNo").onclick = () => { if (!busy) dlg.close(); }; dlg.addEventListener("cancel", e => { if (busy) e.preventDefault(); });
$("dGo").onclick = async () => {
  const todo = [...picked()], rs = structuredClone(live()), pdf = $("bPdf").checked, txt = $("bTxt").checked, one = asOne(), v = ver, info = (t, cls = "") => $("dInfo").replaceChildren(el("p", { className: cls, textContent: t })); let out = null, where = T("dl");
  if (!one) try {
    let base = srcDir; if (!base && window.showDirectoryPicker) base = await showDirectoryPicker({ mode: "readwrite" });
    if (base) { const d = new Date(), z = n => String(n).padStart(2, "0"), nm = `${T("mask")} ${d.getFullYear()}-${z(d.getMonth() + 1)}-${z(d.getDate())} ${z(d.getHours())}-${z(d.getMinutes())}-${z(d.getSeconds())}`; out = await base.getDirectoryHandle(nm, { create: true }); where = `${base.name} / ${nm}`; }
  } catch (e) { if (e.name !== "AbortError") info(T("noDir", e.message), "bad"); return; }
  busy = true; buttons(); $("dSet").hidden = true; $("dGo").hidden = true; $("dNo").disabled = true; const used = new Set(), no = []; let ok = 0, total = 0, stop = false;
  const put = async (name, data, type) => { if (one) { if (await saveAs(data, type, name)) where = name; else stop = true; return; } if (!out) { download(data, type, name); await wait(250); return; } const w = await (await out.getFileHandle(name, { create: true })).createWritable(); await w.write(data); await w.close(); };
  for (const [i, f] of todo.entries()) {
    info(T("saving", i + 1, todo.length) + ": " + f.file.name); await wait(); f.note = ""; if (!f.pages) { no.push(f); continue; }
    try {
      const r = res && res.of === f && res.ver === v && ver === v && res.lang === lang() ? res : k.process(new Uint8Array(await f.file.arrayBuffer()), f.pass, rs), nm = k.maskName(f.file.name, rs).name;
      if (r.open.length) { no.push(f); continue; } if (r.left.length) { f.note = T("notSaved") + ", " + T("left", r.left.join("; ")); no.push(f); continue; }
      let n = nm, j = 2; while (used.has(n.toLowerCase())) n = `${nm} (${j++})`; used.add(n.toLowerCase());
      if (pdf) await put(n + ".pdf", r.out, "application/pdf"); if (txt) await put(n + ".txt", "\ufeff" + r.text, "text/plain"); if (stop) break; ok++; total += r.count;
    } catch (e) { console.error(e); f.note = T("notSaved") + ", " + errText(e); no.push(f); }
  }
  busy = false; $("dNo").disabled = false; $("dNo").textContent = T("close"); if (stop) { dlg.close(); buttons(); return; }
  const rest = files.length - todo.length, res1 = T("saved", ok, where) + ". " + big(T("repl", total)) + ".";
  if (!rest) savedAt = v; info(res1); if (no.length) $("dInfo").append(el("p", { className: "bad", textContent: T("notSavedN", no.map(f => f.file.name).join(", ")) })); if (rest) $("dInfo").append(el("p", { className: "warn", textContent: T("onlyOne", rest) }));
  drawFiles(); buttons(); $("sum").textContent = res1 + (no.length ? " " + T("notSavedN", no.length) + "." : "") + (rest ? " " + T("onlyOne", rest) : "");
};

// ---------- документ ----------
let io;
function build() {
  io?.disconnect(); io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) paint(e.target); }), { rootMargin: "800px" });
  $("pages").replaceChildren(...cur.pages.map((p, i) => { const d = el("div", { className: "page" }, el("canvas"), el("div", { className: "ov" })); d.style.aspectRatio = p.w + "/" + p.h; d.dataset.i = i; d.setAttribute("role", "img"); d.setAttribute("aria-label", T("page", i + 1)); io.observe(d); return d; }));
}
function paint(d) {
  const doc = view === "res" ? resDoc : cur?.doc; if (!doc || d._for === doc) return; d._for = doc;
  try { k.draw(doc, +d.dataset.i, d.firstChild, Math.min(2000, Math.round(d.clientWidth * Math.max(1.5, devicePixelRatio)))); } catch (e) { console.error(e); say(T("page", +d.dataset.i + 1) + ": " + T("err"), "bad"); }
}
function setView(v) {
  if (v === "res" && !resDoc) return; view = v; document.body.dataset.view = v; $("note").hidden = v !== "res"; $("noteT").textContent = files.length > 1 ? T("oneMask", files.length) : ""; $("vSrc").setAttribute("aria-pressed", v === "src"); $("vRes").setAttribute("aria-pressed", v === "res");
  if (cur) for (const d of $("pages").children) { const b = d.getBoundingClientRect(); if (b.bottom > -800 && b.top < innerHeight + 800) paint(d); else { d._for = null; io.unobserve(d); io.observe(d); } }
}
const boxOf = (p, R, cls) => { const e = el("div", { className: cls }); e.style.left = (R[0] - p.x) / p.w * 100 + "%"; e.style.top = (R[1] - p.y) / p.h * 100 + "%"; e.style.width = (R[2] - R[0]) / p.w * 100 + "%"; e.style.height = (R[3] - R[1]) / p.h * 100 + "%"; return e; };
function lines(p, s, e) { const out = []; let r = null; for (let i = s; i < e; i++) { const b = k.box(p, i); if (!b) { r = null; continue; } if (!r) out.push(r = [...b]); else { r[0] = Math.min(r[0], b[0]); r[1] = Math.min(r[1], b[1]); r[2] = Math.max(r[2], b[2]); r[3] = Math.max(r[3], b[3]); } } return out; }
function overlay(i, sel) {
  const p = cur.pages[i], ov = $("pages").children[i]?.lastChild; if (!ov) return; const f = document.createDocumentFragment();
  for (const h of cur.hits) if (h.pi === i) for (const R of lines(p, h.s, h.e)) f.append(boxOf(p, R, "hl"));
  for (const r of k.areasOn(rules, i)) f.append(boxOf(p, k.areaRect(r, p), "hl ar"));
  for (const h of cur.hints) for (const t of h.hits) if (t.pi === i) lines(p, t.s, t.e).forEach((R, n) => { const e = boxOf(p, R, h.hot ? "hl hn hot" : "hl hn"); if (!n) { const b = el("b", { textContent: h.hot ? "!" : "?", title: T("clickH") }); b.dataset.s = t.s; e.append(b); } f.append(e); });
  if (sel) for (const R of sel) f.append(boxOf(p, R, "sel")); ov.replaceChildren(f);
}
// выделение
let drag = null;
const pos = (d, e) => { const b = d.getBoundingClientRect(), p = cur.pages[+d.dataset.i], c = (v, m) => Math.min(m, Math.max(0, v)); return [p.x + c((e.clientX - b.left) / b.width, 1) * p.w, p.y + c((e.clientY - b.top) / b.height, 1) * p.h]; };
function near(p, x, y) { let best = -1, bd = 1e9; for (let i = 0; i < p.text.length; i++) { const b = k.box(p, i); if (!b || p.text[i] === " ") continue; const dx = Math.max(b[0] - x, 0, x - b[2]), dy = Math.max(b[1] - y, 0, y - b[3]), d = dx + dy * 4; if (d < bd) { bd = d; best = i; } } return [best, bd]; }
function range(p, a, b) { let s = Math.min(a, b), e = Math.max(a, b) + 1; const w = i => k.isWord(p.text[i]); while (s > 0 && w(s) && w(s - 1)) s--; while (e < p.text.length && w(e - 1) && w(e)) e++; return [s, e]; }
// щелчок по пунктиру прячет находку целиком, по жёлтому - показывает строку маски
const hintAt = (i, n) => groups.find(g => g.occ.some(o => o.f === cur && o.pi === i && n >= o.s && n < o.e)), ruleAt = (i, n) => cur.hits.find(h => h.pi === i && n >= h.s && n < h.e)?.rule;
function takeHint(g) { addHint(g); const to = rules.find(r => r.kind === "text" && k.sameRule(r.find, g.samples[0]))?.to; drawRules(); changed(); say(T("hid", g.samples[0], to || "[ ]")); }
$("pages").addEventListener("pointermove", e => { if (drag || !cur || e.pointerType !== "mouse" || (mode === "area" && view !== "res")) return; const d = e.target.closest(".page"); if (!d) return; const [n, dist] = near(cur.pages[+d.dataset.i], ...pos(d, e)), g = n >= 0 && dist < 6 && hintAt(+d.dataset.i, n); d.style.cursor = g ? "pointer" : ""; d.title = g ? T("clickH") : ""; });
$("pages").addEventListener("pointerdown", e => {
  const d = e.target.closest(".page"); if (!d || e.button || !cur) return; if (e.target.dataset.s) { const g = hintAt(+d.dataset.i, +e.target.dataset.s); if (g) { e.preventDefault(); return takeHint(g); } } if (view === "res") { const [n, dist] = near(cur.pages[+d.dataset.i], ...pos(d, e)), g = n >= 0 && dist < 6 && hintAt(+d.dataset.i, n); if (g) return takeHint(g); say(T("isRes")); return; }
  const i = +d.dataset.i, p = cur.pages[i], q = pos(d, e);
  if (mode === "text") { const [n, dist] = near(p, ...q); if (n < 0 || dist > 25) { if (k.isScan(p)) say(T("isScan"), "warn"); return; } drag = { d, i, p, a: n, b: n, touch: e.pointerType !== "mouse", y: e.clientY }; }
  else drag = { d, i, p, q, r: null };
  if (e.pointerType === "mouse" || mode === "area") { e.preventDefault(); document.activeElement?.blur?.(); $("pages").setPointerCapture(e.pointerId); }
});
$("pages").addEventListener("pointermove", e => {
  if (!drag) return; const { d, p, i } = drag, q = pos(d, e);
  if (mode === "text") { if (drag.touch) return; const [n] = near(p, ...q); drag.b = n; overlay(i, lines(p, ...range(p, drag.a, n))); }
  else { drag.r = [Math.min(q[0], drag.q[0]), Math.min(q[1], drag.q[1]), Math.max(q[0], drag.q[0]), Math.max(q[1], drag.q[1])]; overlay(i, [drag.r]); }
});
$("pages").addEventListener("pointerup", e => {
  const g = drag; drag = null; if (!g) return;
  if (mode === "text") { if (g.touch && Math.abs(e.clientY - g.y) > 8) return; if (g.a === g.b) { const h = hintAt(g.i, g.a), q = ruleAt(g.i, g.a); if (h) return takeHint(h); if (q) { overlay(g.i); return focusRule(q, ".to"); } } const [s, t] = range(g.p, g.a, g.b), find = g.p.text.slice(s, t).replace(/\s+/g, " ").trim(); if (find) addRule({ kind: "text", find }, !g.touch); }
  else if (g.r && g.r[2] - g.r[0] > 4 && g.r[3] - g.r[1] > 4) { const p = g.p; addRule({ kind: "area", w: p.w, h: p.h, page: g.i, all: false, rect: [(g.r[0] - p.x) / p.w, (g.r[1] - p.y) / p.h, (g.r[2] - p.x) / p.w, (g.r[3] - p.y) / p.h].map(v => +v.toFixed(5)) }, !matchMedia("(pointer:coarse)").matches); } else overlay(g.i);
});
$("pages").addEventListener("pointercancel", () => { if (drag) { const i = drag.i; drag = null; overlay(i); } });
const setMode = m => { mode = m; document.body.dataset.mode = m; $("mText").setAttribute("aria-pressed", m === "text"); $("mArea").setAttribute("aria-pressed", m === "area"); };
async function apply() {
  if (lt) { clearTimeout(lt); lt = 0; await recheck(); } if (!cur || !live().length) return; say(T("working")); await wait(20); const c = cur, v = ver;
  try {
    const r = k.process(c.bytes, c.pass, live()); if (c !== cur || v !== ver) return; dropResult(); res = r; r.of = c; r.ver = v; r.lang = lang(); resDoc = k.openDoc(r.out); setView("res");
    $("nGo").disabled = r.left.length > 0; if (r.left.length) return say(T("cant", r.left.join("; ")), "bad");
    const w = [], hot = [...new Set(c.hints.filter(h => h.hot).map(h => h.kind))];
    if (hot.length) w.push(T("notHid", hot.map(kind).join(", "))); if (r.open.length) w.push(T("scanP", r.open.map(i => i + 1).join(", "))); if (r.ocr.length) w.push(T("ocr", r.ocr.map(i => i + 1).join(", ")));
    const all = files.filter(f => f.pages), sumAll = all.reduce((a, f) => a + f.count, 0);
    say(T("done", all.length, sumAll, c.file.name, r.count) + (w.length ? " " + w.join("; ") + "." : c.hints.length ? " " + T("like", c.hints.length) + "." : ""), w.length ? "bad" : c.hints.length ? "warn" : "");
  } catch (e) { console.error(e); say(errText(e), "bad"); }
}
$("apply").onclick = apply; $("mText").onclick = () => setMode("text"); $("mArea").onclick = () => setMode("area"); $("vSrc").onclick = () => setView("src"); $("vRes").onclick = () => resDoc ? setView("res") : apply();
addEventListener("dragover", e => { e.preventDefault(); document.body.classList.add("over"); }); addEventListener("dragleave", e => { if (!e.relatedTarget) document.body.classList.remove("over"); });
addEventListener("drop", e => { e.preventDefault(); document.body.classList.remove("over"); add([...e.dataTransfer.files]); });
for (const i of ["help", "help2"]) $(i).onclick = () => $("hlp").showModal(); $("hNo").onclick = () => $("hlp").close(); $("hlp").onclick = e => { if (e.target === $("hlp")) $("hlp").close(); };
function texts() {
  document.documentElement.lang = lang(); document.title = T("app") + " PDF"; Object.assign(k.cfg, { hidden: T("hidden"), doc: T("doc"), mask: T("mask").toLowerCase(), page: n => T("page", n) });
  for (const e of document.querySelectorAll("[data-t]")) e.textContent = T(e.dataset.t); for (const e of document.querySelectorAll("[data-tt]")) { e.title = T(e.dataset.tt); if (e.id === "help") e.setAttribute("aria-label", e.title); } $("pass").placeholder = T("pass"); $("pass").setAttribute("aria-label", T("pass"));
}
let saved = ""; try { saved = localStorage.getItem("lastik_lang") || ""; } catch {}
setLang(guess([saved, ...(navigator.languages || [navigator.language || "en"])].filter(Boolean)));
$("lang").replaceChildren(...LANGS.map(([v, n]) => el("option", { value: v, textContent: n }))); $("lang").value = lang(); texts();
$("lang").onchange = e => { setLang(e.target.value); try { localStorage.setItem("lastik_lang", lang()); } catch {} texts(); drawRules(); setView(view); recheck(); $("sum").textContent = ""; if (view === "res") say(""); else hello() || cur || say(""); };
setMode("text"); setView("src"); $("file").disabled = false; window.lastikReady = true; say(PHONE ? T("phone", LIMIT) : ""); recheck();
