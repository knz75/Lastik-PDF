import * as mupdf from "mupdf";
import { fold, findAll, STOP } from "./find.js";
export const cfg = { hidden: "hidden", doc: "document", mask: "mask", page: n => "p. " + n };
const NOSPACE = /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Thai}\p{Script=Lao}\p{Script=Khmer}\p{Script=Myanmar}]/u;
export const isWord = c => !!c && /[\p{L}\p{M}\p{N}]/u.test(c) && !NOSPACE.test(c);
const esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

export function openDoc(bytes, password) {
  const doc = mupdf.PDFDocument.openDocument(bytes, "application/pdf");
  const enc = doc.needsPassword(); if (enc && !(password && doc.authenticatePassword(password))) { doc.destroy(); const e = new Error("password"); e.code = "password"; throw e; }
  doc.enc = !!enc;
  // слои: без списка слоёв всё видно, и человеку, и поиску
  const root = doc.getTrailer().get("Root"), oc = root.get("OCProperties");
  if (!oc.isNull()) { const D = oc.get("D"), off = D.get("OFF"); doc.layers = (off.isArray() && off.length > 0) || D.get("BaseState").toString() === "/OFF"; root.delete("OCProperties"); }
  doc.bake(true, true); unmark(doc); return doc;
}
const bin = u => { let s = ""; for (let i = 0; i < u.length; i += 32768) s += String.fromCharCode.apply(null, u.subarray(i, i + 32768)); return s; };
const unbin = s => { const u = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) u[i] = s.charCodeAt(i); return u; };
// разобрать поток страницы на команды и заменить некоторые; fn(команда, операнды) возвращает замену или null
export function ops(s, fn) {
  let i = 0, st = -1, done = 0, out = ""; const n = s.length, ws = /[\x00\t\n\f\r ]/, del = /[\x00\t\n\f\r ()<>\[\]{}\/%]/;
  while (i < n) {
    const c = s[i]; if (ws.test(c)) { i++; continue; }
    if (c === "%") { while (i < n && s[i] !== "\n" && s[i] !== "\r") i++; continue; }
    const a = i; let word = false;
    if (c === "(") { let d = 0; for (; i < n; i++) { if (s[i] === "\\") i++; else if (s[i] === "(") d++; else if (s[i] === ")" && !--d) { i++; break; } } }
    else if (c === "<" && s[i + 1] !== "<") { i = s.indexOf(">", i) + 1 || n; }
    else if (c === "<" || c === ">") i += 2;
    else if (/[\[\]{})]/.test(c)) i++;
    else { i++; while (i < n && !del.test(s[i])) i++; word = c !== "/" && !/^(?:[-+.\d]|true$|false$|null$)/.test(s.slice(a, i)); }
    if (st < 0) st = a; if (!word) continue;
    const w = s.slice(a, i);
    if (w === "ID") { const m = /[\x00\t\n\f\r ]EI(?=[\x00\t\n\f\r ]+(?:[A-Za-z]{1,3}[\x00\t\n\f\r ]|[-+.\d\/\[(<])|[\x00\t\n\f\r ]*$)/g; m.lastIndex = i; const e = m.exec(s); i = e ? e.index + 3 : n; st = -1; continue; }
    if (w === "BI") continue;
    const v = fn(w, s.slice(st, a)); if (v !== null) { out += s.slice(done, st) + v; done = i; } st = -1;
  }
  return done ? out + s.slice(done) : s;
}
// пометки внутри страницы (ActualText и прочие) могут дублировать текст словами
const noMarks = (w, a) => w === "BDC" ? (/^\s*\/[^\s<\/]+\s*<<\s*\/MCID\s+\d+\s*>>\s*$/.test(a) ? null : (/^\s*\/[A-Za-z0-9]+/.exec(a)?.[0] || "/X") + " BMC") : w === "DP" ? "" : null;
const noText = w => /^(?:Tj|TJ|'|")$/.test(w) ? "" : null;
const isForm = o => o.isStream() && (o.get("Subtype").toString() === "/Form" || o.get("PatternType").toString() === "1");
function objects(doc, fn) { for (let i = 1, n = doc.countObjects(); i < n; i++) { let o; try { o = doc.newIndirect(i); if (o.isDictionary() || o.isArray() || o.isStream()) fn(o, i); } catch (e) { console.warn(e); } } }
function unmark(doc) {
  const fix = s => /\b(?:BDC|DP)\b/.test(s) ? ops(s, noMarks) : s;
  for (let i = 0; i < doc.countPages(); i++) {
    const o = doc.findPage(i), t = o.get("Contents"); if (t.isNull()) continue; const a = []; let s = "";
    if (t.isArray()) for (let j = 0; j < t.length; j++) a.push(t.get(j)); else a.push(t);
    try { s = a.map(x => bin(x.readStream().asUint8Array())).join("\n"); } catch { continue; }
    const z = fix(s); if (z !== s) o.put("Contents", doc.addStream(unbin(z), {}));
  }
  objects(doc, o => { if (isForm(o)) try { const s = bin(o.readStream().asUint8Array()), z = fix(s); if (z !== s) o.writeStream(unbin(z)); } catch {} });
}
const real = rules => { const tos = rules.map(r => fold(r.to)); return byLen(rules).filter(r => !tos.some(t => ruleRe(r.find).test(t))); };
// то, чего на странице не видно: узоры, прозрачные маски, неиспользуемые куски, строки в служебных полях
function deep(doc, rules) {
  const res = real(rules).map(r => ruleRe(r.find)), has = s => { const f = fold(s); return res.some(x => { x.lastIndex = 0; return x.test(f); }); }, forms = [];
  const walk = o => {
    if (o.isArray()) { if (o.length && o.get(0).toString() === "/Indexed") return; for (let i = 0; i < o.length; i++) { const v = o.get(i); if (v.isIndirect()) continue; if (v.isString()) { if (has(v.asString())) o.put(i, doc.newString("")); } else if (v.isArray() || v.isDictionary()) walk(v); } return; }
    const keys = []; o.forEach((v, k) => keys.push(k));
    for (const k of keys) { if (/^(?:Metadata|PieceInfo|Properties|OC|Alternates|OPI|LastModified)$/.test(k)) { o.delete(k); continue; } const v = o.get(k); if (v.isIndirect()) continue; if (v.isString()) { if (has(v.asString())) o.put(k, doc.newString("")); } else if (v.isArray() || v.isDictionary()) walk(v); }
  };
  objects(doc, o => { walk(o); if (isForm(o)) forms.push(o); });
  for (const o of forms) try {
    const s = bin(o.readStream().asUint8Array()); if (!/T[jJ]|['"]/.test(s)) continue;
    const bb = o.get("BBox"), q = [0, 1, 2, 3].map(j => bb.get(j).asNumber()), R = o.get("Resources"), n = doc.countPages();
    doc.insertPage(n, doc.addPage(q, 0, R.isNull() ? doc.newDictionary() : R, unbin(s))); let t = "";
    try { const pg = doc.loadPage(n), st = pg.toStructuredText(TEXT); t = st.asText(); st.destroy(); pg.destroy(); } finally { doc.deletePage(n); }
    if (has(t)) o.writeStream(unbin(ops(s, noText)));
  } catch (e) { console.warn(e); }
}
const TEXT = "preserve-whitespace,preserve-images,clip=no";
// место буквы на странице; у открытых файлов места лежат плотным массивом чисел
export const box = (p, i) => { if (!p.box) return p.chars[i]?.b; const o = i * 4; return p.box[o + 2] > -1e8 ? [p.box[o], p.box[o + 1], p.box[o + 2], p.box[o + 3]] : null; };
export function readPages(doc, small, all) {
  const out = [];
  for (let i = 0; i < doc.countPages(); i++) {
    const chars = [], images = [], page = doc.loadPage(i), nl = () => { if (chars.length && chars.at(-1).c !== "\n") chars.push({ c: "\n" }); };
    const st = page.toStructuredText(TEXT), pb = page.getBounds();
    st.walk({
      endLine: nl, endTextBlock: nl, onImageBlock(b) { images.push([...b]); },
      onChar(c, o, font, size, q, color) {
        const X = [q[0], q[2], q[4], q[6]], Y = [q[1], q[3], q[5], q[7]];
        if (!all && (Math.max(...X) < pb[0] || Math.min(...X) > pb[2] || Math.max(...Y) < pb[1] || Math.min(...Y) > pb[3])) return; // за краем листа: сотрётся целиком
        chars.push({ c: /\s/.test(c) ? " " : c.length === 1 ? c : "?", o, size, q, color, bold: font.isBold(), serif: /times|roman|georgia|garamond|(?<!sans)serif/i.test(font.getName()), b: [Math.min(...X), Math.min(...Y), Math.max(...X), Math.max(...Y)] });
      }
    });
    const b = page.getBounds(), text = chars.map(x => x.c).join("");
    let p = { chars, text, f: fold(text), images, x: b[0], y: b[1], w: b[2] - b[0], h: b[3] - b[1] };
    if (small) { const a = new Float32Array(chars.length * 4); chars.forEach((c, i) => c.b ? a.set(c.b, i * 4) : a.fill(-1e9, i * 4, i * 4 + 4)); p = { ...p, ocr: isOcr(p), box: a }; delete p.chars; }
    out.push(p);
    st.destroy(); page.destroy();
  }
  return out;
}
export const isScan = p => p.images.length > 0 && p.text.replace(/\s/g, "").length < 20;
export const isOcr = p => { if (p.box) return p.ocr; const t = p.chars.filter(c => c.b && c.c !== " "); return !isScan(p) && t.length > 0 && t.filter(c => p.images.some(m => inside(c, m))).length > t.length / 2; };

// слово не должно быть куском другого слова, а число - другого числа; слипшиеся "25NOWA" разделяем
const edge = (c, look) => !isWord(c) ? "" : `(${look}${/\p{N}/u.test(c) ? "\\p{N}" : "[\\p{L}\\p{M}]"})`;
// строка маски -> регулярка по «сложенному» тексту
export function ruleRe(find, file) {
  let f = fold(find); if (file) f = f.replace(/[_.\-+,]/g, " ");
  f = f.trim().replace(/\s+/g, " "); if (!f) return null;
  const d = f.replace(/\D/g, "");
  // длинный номер: с пробелами и без - одно и то же
  if (d.length >= 6 && /^(\+|[a-z]{2} ?)?[\d -]+$/.test(f)) {
    const pre = f.match(/^[a-z]{2} ?/);
    return new RegExp(`(?:(?<![\\p{L}])${pre ? esc(pre[0].trim()) + " ?" : "[a-z]{2}"}|\\+)?(?<!\\d)${[...d].join("[ \\n-]?")}(?!\\d)`, "gu");
  }
  const c = [...f];
  return new RegExp(edge(c[0], "?<!") + f.split(" ").map(esc).join("[ \\n]+") + edge(c.at(-1), "?!"), "gu");
}
const byLen = rules => rules.filter(r => r.kind === "text" && r.find.trim()).sort((a, b) => b.find.trim().length - a.find.trim().length);
export const areasOn = (rules, pi) => rules.filter(r => r.kind === "area" && (r.all || r.page === pi));
export const areaRect = (r, p) => [p.x + r.rect[0] * p.w, p.y + r.rect[1] * p.h, p.x + r.rect[2] * p.w, p.y + r.rect[3] * p.h];
const inside = (c, R) => { const x = (c.b[0] + c.b[2]) / 2, y = (c.b[1] + c.b[3]) / 2; return x > R[0] && x < R[2] && y > R[1] && y < R[3]; };

export function match(pages, rules) {
  const hits = [], sorted = byLen(rules).map(r => [r, ruleRe(r.find)]);
  pages.forEach((p, pi) => {
    const used = p.used = new Uint8Array(p.text.length); p.inArea = new Map();
    for (const r of areasOn(rules, pi)) { const R = areaRect(r, p); for (let i = 0; i < p.text.length; i++) { const b = box(p, i); if (b && !p.inArea.has(i) && inside({ b }, R)) p.inArea.set(i, r); } }
    for (const [r, re] of sorted) for (const m of p.f.matchAll(re)) {
      const s = m.index, e = s + m[0].length; let busy = false;
      for (let i = s; i < e; i++) if (used[i]) busy = true;
      if (busy) { // частичное наложение: добрать то, что ещё не закрыто
        let a = -1; for (let i = s; i <= e; i++) { const free = i < e && !used[i]; if (free && a < 0) a = i; if (!free && a >= 0) { if (/\S/.test(p.text.slice(a, i))) hits.push({ pi, s: a, e: i, rule: r, rest: true }); a = -1; } }
      } else hits.push({ pi, s, e, rule: r });
      used.fill(1, s, e);
    }
  });
  return hits;
}
const KIND = { "E-mail": "E-mail", "Номер счёта": "Счёт", "Счёт или карта": "Счёт", "Номер карты": "Карта", "NIP": "NIP", "Телефон": "Телефон", "Длинный номер (PESEL, референс...)": "Номер", "Адрес": "Адрес", "Индекс и город": "Город", "Человек": "Человек", "Документ": "Документ", "Дата рождения": "Дата рождения" };
const HOT = new Set(["PESEL", "Налоговый счёт", "Документ"]);
const FIRM = /(?<!\p{L})(?:sp\.? ?z\.? ?o\.? ?o|s\.a\.|sp\. ?[jk]\.|gmbh|ltd|llc|inc\.|ооо|тов|sklep|apteka|restauracja|supermarket)|(?<![@\p{L}\d.-])(?:[a-z\d-]+\.)+(?:pl|com|eu|net|org|de|ua|ru|io|shop)(?![\p{L}\d@])/u;
const PAY = /platnosc (?:karta|blik)|bankomat|biletomat|wplatomat|cash withdrawal|atm(?!\p{L})|снятие наличных|банкомат/u;
const CARD = /platnosc karta|zakup karta|transakcja karta|card payment|kartenzahlung|оплата картой|оплата карткою/;
// похоже на организацию: инфолиния, счёт налоговой, адрес или вывеска магазина
function org(p, kind, h) {
  const a = p.f.lastIndexOf("\n", h.s - 1) + 1, z = p.f.indexOf("\n", h.e), line = p.f.slice(a, z < 0 ? undefined : z), prev = p.f.slice(0, Math.max(0, a - 1)).split("\n").reverse().find(x => /\p{L}{2}/u.test(x)) || "";
  const d = p.f.slice(h.s, h.e).replace(/\D/g, "");
  if (kind === "Телефон") return /^(?:48|0)?80[01]\d{6}$/.test(d) || /^1?8(?:00|33|44|55|66|77|88)\d{7}$/.test(d) || /^(?:49)?0?800\d{5,8}$/.test(d);
  if (kind === "Счёт") return d.length === 26 && d.slice(2, 6) === "1010";
  if (kind === "Адрес" || kind === "Город") {
    if (FIRM.test(line) || FIRM.test(prev)) return true;
    // адрес магазина или банкомата: рядом оплата картой, BLIK или наличные
    const before = p.f.slice(0, Math.max(0, a - 1)).split("\n").filter(x => /\p{L}{2}/u.test(x)).slice(-2).join("\n"), after = p.f.slice(z < 0 ? p.f.length : z).split("\n").filter(x => x.trim()).slice(0, 3).join("\n");
    return PAY.test(before) || /gotowk|bankomat|wplatomat/.test(after);
  }
  if (kind === "Человек") return FIRM.test(line) || CARD.test(prev);
  return false;
}
const hint = pages => { const f = findAll(pages, {}); return f.items.map(i => { const kind = KIND[i.type] || i.type, hits = f.hits.filter(h => h.id === i.id); return { kind, samples: i.samples, count: i.count, hits, hot: HOT.has(kind), org: hits.every(h => org(pages[h.pi], kind, h)) }; }).sort((a, b) => b.hot - a.hot); };
export function suggest(pages, rules = []) { // после match()
  const ps = pages.map(p => { let t = ""; for (let i = 0; i < p.text.length; i++) t += p.used[i] || p.inArea.has(i) ? "\u0001" : p.text[i]; return { text: t, f: fold(t) }; });
  const out = hint(ps), busy = ps.map(p => new Uint8Array(p.f.length)); for (const h of out) for (const t of h.hits) busy[t.pi].fill(1, t.s, t.e);
  const extra = new Map(), put = (kind, pi, s, e, o) => { const text = ps[pi].text.slice(s, e).replace(/\s+/g, " ").trim(), k = kind + fold(text); if (!extra.has(k)) extra.set(k, { kind, samples: [text], count: 0, hits: [], hot: false, org: false, ...o }); const x = extra.get(k); x.count++; x.hits.push({ pi, s, e }); };
  // 0. строка над адресом на первой странице - скорее всего, владелец
  if (ps[0]) {
    const p = ps[0], L = []; let at = 0; for (const t of p.text.split("\n")) { L.push({ s: at, e: at + t.length, t: t.trim(), f: fold(t).trim() }); at += t.length + 1; }
    const isAdr = l => out.some(h => !h.org && (h.kind === "Адрес" || h.kind === "Город") && h.hits.some(t => t.pi === 0 && t.s < l.e && t.e > l.s));
    L.forEach((l, i) => { if (!isAdr(l) || isAdr(L[i - 1] || l) && i) return;
      for (let j = i - 1; j >= Math.max(0, i - 3); j--) { const x = L[j], w = x.f.split(/[^\p{L}]+/u).filter(Boolean); if (w.length < 2 || w.length > 5 || !/^(?:[\p{Lu}][\p{L}'’.-]*[ ]*)+$/u.test(x.t) || w.some(q => STOP.has(q)) || FIRM.test(x.f) || /bank|n\.a\.|gmbh|(?<!\p{L})ag(?!\p{L})/u.test(x.f)) break; if (busy[0].slice(x.s, x.e).some(Boolean)) continue; busy[0].fill(1, x.s, x.e); put("Человек", 0, x.s, x.e); } });
  }
  // 1. родственники маски: другие формы слов, которые человек уже спрятал (Kowalski - Kowalska, Иванов - Ивановым)
  const seeds = [...new Set(byLen(rules).filter(r => !/^\s*\d{2}-\d{3}/.test(r.find) && !r.find.includes("@")).flatMap(r => fold(r.find).match(/\p{L}{5,}/gu) || []))].filter(w => !STOP.has(w));
  const kin = (a, b) => { const m = Math.min(a.length, b.length); let n = 0; while (n < m && a[n] === b[n]) n++; return n >= 5 && Math.abs(a.length - b.length) <= 4 && m - n <= (m <= 6 ? 0 : m === 7 ? 1 : 2); };
  if (seeds.length) ps.forEach((p, pi) => {
    const ws = [...p.text.matchAll(/\p{L}+/gu)].map(m => ({ t: m[0], f: p.f.slice(m.index, m.index + m[0].length), s: m.index, e: m.index + m[0].length }));
    ws.forEach((w, i) => {
      if (w.f.length < 5 || busy[pi][w.s] || STOP.has(w.f) || !seeds.some(x => kin(x, w.f))) return; let s = w.s, e = w.e;
      const near = q => q && /^\p{Lu}/u.test(q.t) && q.t.length > 1 && !STOP.has(q.f) && !busy[pi][q.s], a = ws[i - 1], b = ws[i + 1];
      if (near(a) && /^ {1,2}$/.test(p.text.slice(a.e, s))) s = a.s; else if (near(b) && /^ {1,2}$/.test(p.text.slice(e, b.s))) e = b.e;
      busy[pi].fill(1, s, e); put("Похоже на маску", pi, s, e);
    });
  });
  // 2. то, что люди пишут от руки: получатель, назначение
  ps.forEach((p, pi) => {
    const L = [...p.f.matchAll(LABEL)];
    L.forEach((m, i) => {
      let s = m.index + m[0].length, e = p.f.indexOf("\n", s); if (e < 0) e = p.f.length;
      if (!/\p{L}/u.test(p.f.slice(s, e))) { s = e + 1; e = p.f.indexOf("\n", s); if (e < 0) e = p.f.length; if (s >= e) return; }
      if (L[i + 1] && L[i + 1].index < e) e = L[i + 1].index; while (s < e && /[\s\u0001:]/.test(p.text[s])) s++; while (e > s && /[\s\u0001]/.test(p.text[e - 1])) e--;
      const t = p.f.slice(s, e); if (!/\p{L}{3}/u.test(t) || FIRM.test(t)) return; put("Вписано", pi, s, e, { free: true });
    });
  });
  // если внутри вписанного есть кусок маски, показываем только оставшийся текст
  return [...out, ...[...extra.values()].map(h => ({ ...h, samples: h.samples.map(s => s.replace(/\u0001+/g, "...")) }))];
}
const LABEL = /(?<!\p{L})(?:tytulem|tytul(?: przelewu| operacji)?|odbiorca|nadawca|title|reference|beneficiary|recipient|sender|payee|payer|назначение(?: платежа)?|получатель|отправитель|плательщик|призначення(?: платежу)?|отримувач|одержувач|платник|verwendungszweck|empfanger|auftraggeber)[ ]*:/gu;
export function maskName(name, rules) {
  const base = name.replace(/\.pdf$/i, ""); let s = base, f = fold(s).replace(/[_.\-+,]/g, " "); const cut = [];
  for (const r of byLen(rules)) { const re = ruleRe(r.find, true); if (re) for (const m of f.matchAll(re)) { const a = m.index, b = a + m[0].length; if (!cut.some(c => a < c[1] && b > c[0])) cut.push([a, b, r.to]); } }
  for (const [a, b, to] of cut.sort((x, y) => y[0] - x[0])) s = s.slice(0, a) + to.replace(/[\\/:*?"<>|\u0000-\u001f]/g, " ") + s.slice(b);
  s = s.replace(/\s{2,}/g, " ").replace(/^[\s_.+-]+|[\s_.+-]+$/g, "") || cfg.doc;
  const t = s.replace(/_/g, " "); return { name: s + "+" + cfg.mask, hints: hint([{ text: t, f: fold(t) }]).map(h => ({ ...h, file: true, hits: [] })) };
}
export const badChars = s => { const f = uni(); return [...s].filter(c => c !== " " && !f.encodeCharacter(c.codePointAt(0))).join(""); };
let _uni; const uni = () => _uni ||= new mupdf.Font("DejaVuSansCondensed", globalThis.$font);

export function apply(doc, pages, rules, hits) {
  const uniChars = new Set(), fonts = {}, font = (txt, serif, bold) => {
    const asc = /^[\x20-\x7e]*$/.test(txt), n = !asc ? "Uni" : serif ? (bold ? "Times-Bold" : "Times-Roman") : bold ? "Helvetica-Bold" : "Helvetica";
    if (!fonts[n]) { const f = asc ? new mupdf.Font(n) : uni(); fonts[n] = { n: "Las" + n.replace("-", ""), f, asc, ref: asc ? doc.addSimpleFont(f, "Latin") : doc.addFont(f) }; }
    return fonts[n];
  };
  const wid = (F, txt) => { let w = 0; for (const ch of txt) w += F.f.advanceGlyph(F.f.encodeCharacter(ch.codePointAt(0)), 0); return w; };
  const enc = (F, txt) => F.asc ? `(${txt.replace(/[\\()]/g, "\\$&")})` : "<" + [...txt].map(ch => F.f.encodeCharacter(ch.codePointAt(0)).toString(16).padStart(4, "0")).join("") + ">";
  pages.forEach((p, pi) => {
    const hs = hits.filter(h => h.pi === pi), areas = areasOn(rules, pi);
    const page = doc.loadPage(pi), inv = mupdf.Matrix.invert(page.getTransform());
    const pt = (x, y) => [x * inv[0] + y * inv[2] + inv[4], x * inv[1] + y * inv[3] + inv[5]];
    const usedFonts = new Set(), mark = r => page.createAnnotation("Redact").setRect(r); let cs = ""; const overImg = [];
    // текст за краем листа не виден, но в файле лежит - убрать
    const X = p.x, Y = p.y, B = 9000;
    for (const r of [[X - B, Y - B, X - 1, Y + B], [X + p.w + 1, Y - B, X + B, Y + B], [X - B, Y - B, X + B, Y - 1], [X - B, Y + p.h + 1, X + B, Y + B]]) mark(r);
    const put = (txt, F, size, ox, oy, ux, uy, width, col) => { // ux,uy - направление строки на странице
      const tw = wid(F, txt) * size, sc = tw > width ? width / tw : 1, sz = size * Math.max(sc, .6), hz = sc < .6 ? sc / .6 * 100 : 100;
      const P = pt(ox, oy), Q = pt(ox + ux, oy + uy), a = Q[0] - P[0], b = Q[1] - P[1]; usedFonts.add(F); if (!F.asc) for (const ch of txt) uniChars.add(ch);
      cs += `BT ${col} 0 Tr 0 Tc 0 Tw 0 Ts ${hz.toFixed(2)} Tz /${F.n} ${sz.toFixed(3)} Tf ${[a, b, -b, a, P[0], P[1]].map(v => v.toFixed(4)).join(" ")} Tm ${enc(F, txt)} Tj ET\n`;
    };
    for (const h of hs) {
      const runs = []; let r = null;
      for (let i = h.s; i < h.e; i++) { const c = p.chars[i]; if (c.c === "\n") { r = null; continue; } if (!r) runs.push(r = []); r.push(c); }
      runs.forEach((run, k) => {
        const real = run.filter(c => c.c !== " "); if (!real.length) return;
        // стираем полосой, а не по букве: в разы быстрее; если между словами стоит чужой текст, полоса прерывается
        const flat = Math.abs(run[0].q[2] - run[0].q[0]) > Math.abs(run[0].q[3] - run[0].q[1]) * 20; let u = null, cw = 0;
        const clear = (u, b) => { const g = b[0] - u[2], s = run[0].size, m = (u[1] + u[3]) / 2, h = (u[3] - u[1]) * .3; return g < s * .15 || (g < s * 1.5 && !p.chars.some(c => c.b && c.c !== " " && c.b[2] > u[2] + .1 && c.b[0] < b[0] - .1 && c.b[3] > m - h && c.b[1] < m + h)); };
        const bar = () => { const [x0, y0, x1, y1] = u, ix = cw * .2, iy = (y1 - y0) * .35; mark([x0 + ix, y0 + iy, x1 - ix, y1 - iy]); };
        for (const c of real) { const b = c.b, w = b[2] - b[0]; if (u && flat && Math.abs(b[1] - u[1]) < .5 && b[0] >= u[0] && clear(u, b)) { u[2] = Math.max(u[2], b[2]); u[3] = Math.max(u[3], b[3]); cw = Math.min(cw, w); } else { if (u) bar(); u = [...b]; cw = w; } }
        if (u) bar();
        // под текстом картинка (скан с распознанным слоем): слой часто сдвинут, поэтому стираем с запасом
        const im = real.filter(c => p.images.some(m => inside(c, m)));
        if (im.length) { const R = [0, 1, 2, 3].map(j => Math[j < 2 ? "min" : "max"](...im.map(c => c.b[j]))), g = Math.min(R[3] - R[1], R[2] - R[0]) * .2; overImg.push([R[0] - g, R[1] - g, R[2] + g, R[3] + g]); }
        const txt = h.rule.to.trim(); if (k || h.rest || !txt || p.inArea.has(h.s)) return;
        const a = run[0], z = run.at(-1), dx = a.q[2] - a.q[0], dy = a.q[3] - a.q[1], L = Math.hypot(dx, dy) || 1;
        // после невидимого текста на скане цвет может быть любым - пишем чёрным
        const img = p.images.some(m => inside(a, m)), col = img ? "0 g" : a.color.length === 1 ? a.color[0] + " g" : a.color.length === 3 ? a.color.join(" ") + " rg" : a.color.join(" ") + " k";
        put(txt, font(txt, a.serif, a.bold), a.size, a.o[0], a.o[1], dx / L, dy / L, Math.hypot(z.q[2] - a.q[0], z.q[3] - a.q[1]), col);
      });
    }
    page.applyRedactions(false, 0, 0, 0);
    if (overImg.length) { overImg.forEach(mark); page.applyRedactions(false, 2, 0, 1); }
    for (const r of areas) mark(areaRect(r, p));
    if (areas.length) page.applyRedactions(false, 2, 1, 0);
    let box = "";
    for (const r of areas) {
      const R = areaRect(r, p), c = [pt(R[0], R[1]), pt(R[2], R[1]), pt(R[2], R[3]), pt(R[0], R[3])];
      cs += `0.85 g ${c.map((q, i) => q.map(v => v.toFixed(2)).join(" ") + (i ? " l" : " m")).join(" ")} h f\n`;
      const t = r.to.trim(), h = R[3] - R[1]; if (t) { const s = Math.min(11, h * .7), F = font(t); put(t, F, s, R[0] + 2, (R[1] + R[3]) / 2 + s * .35, 1, 0, R[2] - R[0] - 4, "0 g"); }
    }
    const o = page.getObject(); let res = o.getInheritable("Resources"); if (res.isNull()) res = doc.newDictionary(); o.put("Resources", res); res = o.get("Resources");
    if (res.get("Font").isNull()) res.put("Font", doc.newDictionary());
    const fd = res.get("Font"); for (const F of usedFonts) fd.put(F.n, F.ref);
    const old = o.get("Contents"), arr = doc.newArray(); arr.push(doc.addStream("q\n", {}));
    if (old.isArray()) for (let i = 0; i < old.length; i++) arr.push(old.get(i)); else if (!old.isNull()) arr.push(old);
    arr.push(doc.addStream("\nQ\n" + cs, {})); o.put("Contents", arr); page.destroy();
  });
  const root = doc.getTrailer().get("Root"); doc.getTrailer().delete("Info");
  const only = (o, ok) => { const ks = []; o.forEach((v, k) => ks.push(k)); for (const k of ks) if (!ok.includes(k)) o.delete(k); };
  only(root, ["Type", "Pages", "ViewerPreferences"]);
  const up = new Set();
  for (let i = 0; i < doc.countPages(); i++) {
    const o = doc.findPage(i); for (const k of ["MediaBox", "CropBox", "Rotate"]) { const v = o.getInheritable(k); if (!v.isNull()) o.put(k, v); }
    for (let q = o.get("Parent"), n = 0; !q.isNull() && n < 50; q = q.get("Parent"), n++) { if (q.isIndirect()) { if (up.has(q.asIndirect())) break; up.add(q.asIndirect()); } only(q, ["Type", "Kids", "Count", "Parent", "MediaBox", "CropBox", "Rotate"]); }
    only(o, ["Type", "Parent", "MediaBox", "CropBox", "BleedBox", "TrimBox", "ArtBox", "Rotate", "Contents", "Resources", "Group", "UserUnit"]);
  }
  deep(doc, rules);
  if (fonts.Uni) {
    doc.subsetFonts();
    const hx = n => n.toString(16).padStart(4, "0"), u = [...uniChars].map(c => `<${hx(uni().encodeCharacter(c.codePointAt(0)))}> <${[...Array(c.length).keys()].map(i => hx(c.charCodeAt(i))).join("")}>`);
    let t = "/CIDInit /ProcSet findresource begin\n12 dict begin\nbegincmap\n/CMapName /Las def\n/CMapType 2 def\n1 begincodespacerange\n<0000> <ffff>\nendcodespacerange\n";
    for (let i = 0; i < u.length; i += 100) { const k = u.slice(i, i + 100); t += k.length + " beginbfchar\n" + k.join("\n") + "\nendbfchar\n"; }
    fonts.Uni.ref.put("ToUnicode", doc.addStream(t + "endcmap\nend\nend\n", {}));
  }
  return doc.saveToBuffer("garbage=4,compress,encrypt=none").asUint8Array().slice();
}
// открыть готовый файл заново и поискать остатки
export function verify(bytes, rules) {
  const doc = openDoc(bytes), pages = readPages(doc, false, true); doc.destroy();
  const sq = s => s.replace(/\s/g, ""), left = [];
  const check = real(rules);
  for (const h of match(pages, check)) left.push(h.rule.find);
  pages.forEach((p, pi) => { for (const r of areasOn(rules, pi)) { const R = areaRect(r, p), t = p.chars.filter(c => c.b && inside(c, R)).map(c => c.c).join(""); if (!rules.some(q => sq(q.to).includes(sq(t)))) left.push(cfg.page(pi + 1)); } });
  return [...new Set(left)];
}
export function toText(pages, hits) {
  return pages.map((p, pi) => {
    const start = new Map(), skip = new Uint8Array(p.text.length), seen = new Set();
    for (const h of hits) if (h.pi === pi) { if (!h.rest && !p.inArea.has(h.s)) start.set(h.s, h.rule.to.trim() || `[${cfg.hidden}]`); skip.fill(1, h.s, h.e); }
    for (const [i, r] of p.inArea) { skip[i] = 1; if (!seen.has(r)) { seen.add(r); start.set(i, r.to.trim() || `[${cfg.hidden}]`); } }
    const segs = []; let g = null;
    p.chars.forEach((c, i) => { if (c.c === "\n") { g = null; return; } if (!g || (Math.abs(g.y - c.o[1]) > 2 && Math.abs(c.q[2] - c.q[0]) > Math.abs(c.q[3] - c.q[1]))) segs.push(g = { x: c.o[0], y: c.o[1], t: "" }); if (start.has(i)) g.t += start.get(i); if (!skip[i]) g.t += c.c; });
    const rows = [];
    for (const g of segs.filter(g => g.t.trim()).sort((a, b) => a.y - b.y)) { const r = rows.at(-1); if (r && Math.abs(r.y - g.y) < 3) r.s.push(g); else rows.push({ y: g.y, s: [g] }); }
    return `--- ${pi + 1} ---\n` + rows.map(r => r.s.sort((a, b) => a.x - b.x).map(g => g.t.trim()).join(" | ")).join("\n");
  }).join("\n\n");
}
export function process(bytes, password, rules) {
  const doc = openDoc(bytes, password);
  try {
    const pages = readPages(doc), hits = match(pages, rules), hints = suggest(pages, rules), text = toText(pages, hits);
    const scans = pages.map((p, i) => isScan(p) ? i : -1).filter(i => i >= 0), open = scans.filter(i => !areasOn(rules, i).length);
    const areas = pages.reduce((a, p, i) => a + areasOn(rules, i).length, 0);
    const out = apply(doc, pages, rules, hits); return { out, text, count: hits.filter(h => !h.rest).length + areas, hints, scans, open, ocr: pages.map((p, i) => isOcr(p) ? i : -1).filter(i => i >= 0), left: verify(out, rules) };
  } finally { doc.destroy(); }
}
export function draw(doc, i, canvas, width) {
  const page = doc.loadPage(i), b = page.getBounds(), s = width / (b[2] - b[0]), px = page.toPixmap(mupdf.Matrix.scale(s, s), mupdf.ColorSpace.DeviceRGB, false);
  const w = px.getWidth(), h = px.getHeight(), st = px.getStride(), src = px.getPixels(), im = new ImageData(w, h), d = new Uint32Array(im.data.buffer);
  for (let y = 0, o = 0; y < h; y++) for (let x = 0, a = y * st; x < w; x++, a += 3) d[o++] = 0xff000000 | src[a + 2] << 16 | src[a + 1] << 8 | src[a];
  canvas.width = w; canvas.height = h; canvas.getContext("2d").putImageData(im, 0, 0); px.destroy(); page.destroy();
}
export function png(doc, i) { return doc.loadPage(i).toPixmap(mupdf.Matrix.scale(1.5, 1.5), mupdf.ColorSpace.DeviceRGB, false).asPNG().slice(); }

// строка маски целиком покрывает найденное (тот же номер с пробелами и без)
export const sameRule = (find, s) => { const f = fold(s), re = ruleRe(find); return !!re && [...f.matchAll(re)].some(m => m[0].length === f.length); };
export const offSize = (rules, pages) => pages.map((p, i) => areasOn(rules, i).some(r => r.w && (Math.abs(r.w - p.w) > r.w * .02 || Math.abs(r.h - p.h) > r.h * .02)) ? i + 1 : 0).filter(Boolean);
