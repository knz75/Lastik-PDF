export const fold = s => { let r = ""; for (const c of s) {
  if (c.length > 1) { r += "??"; continue; }
  if (/\s/.test(c)) { r += c === "\n" ? "\n" : " "; continue; }
  if (c === "ł" || c === "Ł") { r += "l"; continue; }
  if (/[\u2010-\u2015\u2212]/.test(c)) { r += "-"; continue; }
  if (c === "’") { r += "'"; continue; }
  const d = (/\p{Script=Latin}/u.test(c) ? c.normalize("NFD")[0] : c).toLowerCase(); r += d.length === 1 ? d : c;
} return r; };
const isPesel = d => { const w = [1, 3, 7, 9, 1, 3, 7, 9, 1, 3], m = +d.slice(2, 4) % 20, day = +d.slice(4, 6); return m >= 1 && m <= 12 && day >= 1 && day <= 31 && (10 - w.reduce((a, x, i) => a + x * d[i], 0) % 10) % 10 === +d[10]; };
const NAMES = new Set(fold(`adam adrian agata agnieszka albert aleksander aleksandra aleksy alicja alina amelia anastazja andrzej aneta angelika ania anita anna antoni antonina arkadiusz artur asia barbara bartek bartlomiej bartosz beata blazej bogdan boguslaw boguslawa bozena bronislaw cezary czeslaw czeslawa damian daniel danuta daria dariusz dawid diana dominik dominika dorota edward edyta elzbieta emil emilia eryk ewa ewelina fabian feliks filip franciszek gabriel gabriela genowefa grazyna grzegorz halina hanna helena henryk hubert igor ilona irena ireneusz iwona iza izabela jacek jadwiga jakub jan janina janusz jaroslaw jerzy joanna jolanta jozef julia julian justyna kacper kamil kamila karol karolina kasia katarzyna kazimierz kinga klaudia konrad krystian krystyna krzysztof laura lech leszek lidia liliana lucyna lucjan lukasz maciej magda magdalena maja malgorzata marcel marcin marek maria marian marianna mariola mariusz marlena marta martyna marzena mateusz michal mieczyslaw mikolaj milena miroslaw miroslawa monika natalia nikodem nina norbert olga oliwia oliwier oskar patrycja patryk paulina pawel piotr przemyslaw radoslaw rafal regina renata robert roman roza ryszard sandra sebastian slawomir stanislaw stanislawa stefan stefania sylwester sylwia szymon tadeusz teresa tomasz tymon tymoteusz urszula wanda waldemar weronika wieslaw wieslawa wiktor wiktoria wincenty witold wladyslaw wlodzimierz wojciech zbigniew zdzislaw zenon zofia zuzanna zygmunt
oleksandr oleksandra oleksii oleksiy olena olha olga andrii andriy andrey anatolii anatoliy anastasiia anastasia bohdan bogdan volodymyr vladimir viktor viktoriia victoria vitalii vitaliy vasyl valentyna valentyn valerii valeriia viacheslav vladyslav vladislav halyna hanna hryhorii dmytro dmitry denys denis yevhen yevhenii evgeny yevheniia yelyzaveta ivan ivanna ihor igor inna iryna irina kateryna kostiantyn larysa liudmyla lyudmyla lilia liliia maksym maxim mariia mariya marina maryna mykhailo mykola mykyta nadiia nataliia natalia nataliya oksana oleh oleg pavlo petro roman ruslan serhii serhiy sergii sergiy sergey sergei svitlana svetlana stanislav taras tetiana tetyana tatiana yulia yuliia yurii yuriy yaroslav yana zoya artem alina alla
john james michael david richard joseph charles christopher matthew mark paul steven andrew kenneth george kevin brian edward ronald timothy jason jeffrey ryan jacob nicholas eric jonathan stephen mary patricia jennifer linda elizabeth susan jessica sarah karen nancy lisa betty margaret ashley kimberly emily michelle carol amanda melissa deborah stephanie rebecca laura
hans peter klaus wolfgang jurgen dieter stefan andreas thomas markus frank uwe ursula petra sabine monika heike jean pierre michel philippe nicolas marie nathalie isabelle carlos jose juan luis javier carmen lucia giuseppe giovanni marco luca giulia francesca
александр александра алексей алена алина алла анастасия анатолий андрей анна антон артем борис вадим валентин валентина валерий валерия василий вера виктор виктория виталий владимир владислав вячеслав галина геннадий георгий григорий дарья денис дмитрий евгений евгения екатерина елена елизавета иван игорь ирина кирилл константин ксения лариса леонид людмила максим марина мария михаил надежда наталья наталия николай нина оксана олег ольга павел петр полина роман руслан светлана сергей станислав степан тамара татьяна юлия юрий яна ярослав
олександр олександра олексій олена андрій анатолій анастасія богдан володимир віктор вікторія віталій василь валентин галина дмитро євген іван ігор ірина катерина костянтин людмила марія микола михайло наталія надія оксана олег ольга павло петро руслан сергій світлана тарас тетяна юлія юрій ярослав`).split(/\s+/));
for (const n of fold(`max moritz felix leon lukas jonas finn paul emma mia lena lea hannah marie sophie lisa julia anna klara uta jurgen gunther helmut werner gerhard horst heinz karl friedrich ingrid renate brigitte helga erika gisela
oliver harry jack george noah charlie jacob alfie freddie oscar arthur henry leo archie joshua ethan logan mason liam aiden lucas benjamin samuel daniel gabriel anthony dylan nathan isaac owen caleb connor evan gavin ian sean kyle brandon justin tyler aaron jose adam zachary walter peter harold douglas carl roger lawrence gerald terry frances olivia amelia isla ava ivy freya grace lily ella evie charlotte abigail madison chloe victoria hannah natalie samantha brittany rachel megan lauren heather amber nicole danielle katherine catherine christine diane julie joyce virginia judith evelyn jean alice doris gloria theresa sara janice marie
laura maria ana lucia sofia valentina camila isabella martina paula elena sara marta cristina pilar rosa teresa pedro miguel antonio francisco manuel alejandro diego sergio pablo fernando rafael alberto jorge ricardo eduardo raul ramon enrique joao rui tiago nuno ines beatriz mariana paulo
giacomo matteo lorenzo alessandro andrea davide simone stefano paolo roberto antonio salvatore vincenzo chiara francesca elisa federica silvia valeria paola roberta alessia
pierre jacques francois alain bernard christophe laurent julien thomas hugo louis camille manon lea claire sylvie veronique brigitte celine aurelie emilie
jan pieter kees willem hendrik johannes sander bram daan sem lotte sanne femke anouk maaike joost jeroen
jiri petr pavel tomas jaroslav milan vaclav zdenek josef jana hana lenka lucie veronika tereza katerina
ion andrei mihai alexandru gheorghe vasile constantin stefan cristian ioana elena mihaela andreea
mehmet mustafa ahmet ali huseyin hasan ibrahim emre burak murat fatma ayse emine hatice zeynep elif merve`).split(/\s+/)) NAMES.add(n);
// разные написания одного имени: Vladyslava, Wladyslawa, Vladislava
const norm = s => s.replace(/w/g, "v").replace(/[yj]/g, "i").replace(/(.)\1/g, "$1");
for (const n of "vladyslava yaroslava stanislava myroslava bohdana solomiia sofiia sofia polina daryna milana eva alisa kira zlata veronika uliana maksym matvii nazar ostap danylo davyd tymofii ilya illia nikita egor".split(" ")) NAMES.add(n);
const NORM = new Set([...NAMES].map(norm)), isName = f => NAMES.has(f) || (f.length > 4 && NORM.has(norm(f)));
// подпись, после которой обычно стоит личное; порядок: от длинных к коротким
const LAB = new RegExp("(?<!\\p{L})(?:" + Object.entries({
  dob: "date of birth|birth ?date|d\\.?o\\.?b|geburtsdatum|geboren am|geb|data urodzenia|date de naissance|nee? le|fecha de nacimiento|data di nascita|nat[oa] il|data de nascimento|geboortedatum|datum narozeni|data nasterii|dogum tarihi|дата рождения|дата народження",
  doc: "social security(?: number| no)?|ssn|sin|national insurance(?: number| no)?|ni(?: number| no)|nino|passport(?: number| no)?|driver'?s? licen[cs]e(?: number| no)?|licen[cs]e no|identity card(?: number| no)?|id card(?: number| no)?|steuer-?id(?:entifikationsnummer|nr)?|sozialversicherungsnummer|personalausweis(?:nummer)?|reisepass(?:nummer)?|dowod(?: osobisty| os)?|paszport|carte d'identite|passeport|numero de securite sociale|dni|nie|nif|curp|pasaporte|cpf|rg|passaporte|codice fiscale|carta d'identita|bsn|paspoort(?:nummer)?|rodne cislo|obcansky prukaz|cnp|t\\.?c\\.? kimlik(?: no)?|паспорт(?: серия| серии)?|паспорт громадянина украины|паспорт громадянина україни|снилс|рнокпп|іпн|посвідчення|водительское удостоверение",
  tel: "telephone|telefono|telefone|telefon|telefoon|phone|mobile|cell|handy|tel|тел|телефон|моб",
  acc: "account(?: number| no| ending in)?|acct|a/c|routing(?: number)?|sort code|kontonummer|konto-?nr|konto|blz|compte|cuenta|conto|conta|rekening(?:nummer)?|cislo uctu|hesap no|card(?: number| no| ending in)?|kreditkarte|р/с|расчетный счет|лицевой счет",
  num: "mrn|patient id|member(?: id| number| no)|customer(?: id| number| no)|client(?: id| number| no)|policy(?: number| no)|kundennummer|kundennr|vertragsnummer|numero client|numero de cliente|codice cliente|инн|ein|tax id"
}).map(([k, v]) => `(?<${k}>${v})`).join("|") + ")(?!\\p{L})\\.?[ ]?(?:number|nr|no|n[º°]|№|#)?\\.?[ ]{0,2}[:#№-]?", "gu");
export const STOP = new Set(fold(`acct przelew przelewy przychodzacy wychodzacy wewnetrzny zewnetrzny natychmiastowy ekspresowy blik telefon na od do dla z za i w ze konto konta rachunek rachunku nr numer tytul tytulem nadawca odbiorca zleceniodawca beneficjent kwota saldo data opis operacji operacja platnosc karta karty zakup wyplata wplata bankomat bank pln eur usd uah prowizja oplata czynsz faktura ul al os pl ulica aleja plac adres dane posiadacz wlasciciel klient szczegoly transakcji transakcja transakcje typ strona wyciag okres zlecenie stale obciazenie uznanie data waluty ksiegowania imie nazwisko pan pani sp zoo o.o. sa s.a. from to transfer payment card account name balance date amount mr mrs ms mr. dear md mrn llc january february march april june july august september october november december januar februar maerz marz mai juni juli oktober dezember checking savings statement period number phone street avenue road drive deposit purchase online zelle venmo beginning ending total bill invoice customer page miete verwendungszweck empfanger иван-франко получатель отправитель плательщик перевод платеж оплата счет карта договор адрес телефон дата сумма заказчик исполнитель директор гражданин отримувач платник переказ рахунок`).split(/\s+/));
const cap = w => /^[\p{Lu}][\p{L}'’-]+$/u.test(w);

const esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const loose = s => esc(fold(s).trim()).replace(/\s+/g, "[ \\n]+");
const wb = p => `(?<![\\p{L}\\d])(?:${p})(?![\\p{L}\\d])`;

// own: {name:"", extra:["..."]}
export function findAll(pages, own) {
  const items = new Map(), counters = {}, hits = [];
  const next = k => (counters[k] = (counters[k] || 0) + 1);
  const alias = (type, key, mk) => {
    const id = type + "|" + key;
    if (!items.has(id)) items.set(id, { id, type, to: mk(), samples: new Set(), count: 0, on: true });
    return items.get(id);
  };
  pages.forEach((p, pi) => {
    const used = new Uint8Array(p.text.length);
    const add = (s, e, type, key, mk) => {
      while (e > s && /\s/.test(p.text[e - 1])) e--;
      while (s < e && /\s/.test(p.text[s])) s++;
      if (e <= s) return; for (let i = s; i < e; i++) if (used[i]) return;
      used.fill(1, s, e);
      const it = alias(type, key, mk); it.count++; it.samples.add(p.text.slice(s, e).replace(/\s+/g, " "));
      hits.push({ pi, s, e, id: it.id });
    };
    const run = (re, src, fn) => { for (const m of src.matchAll(re)) fn(m, m.index, m.index + m[0].length); };
    run(/[\p{L}\d._%+-]+@[\p{L}\d.-]+\.\p{L}{2,}/gu, p.f, (m, s, e) => add(s, e, "E-mail", m[0], () => `osoba${next("m")}@example.com`));
    // 1. своё имя, в любом порядке, потом по отдельности
    const w = fold(own.name || "").trim().split(/\s+/).filter(x => x.length > 1);
    if (w.length > 1) {
      const a = w.map(esc);
      run(new RegExp(wb(a.join("[ \\n]+") + "|" + [...a].reverse().join("[ \\n]+") + "|" + [...a.slice(1), a[0]].join("[ \\n]+")), "gu"), p.f, (m, s, e) => add(s, e, "Твоё имя", "full", () => "Jan Kowalski"));
    }
    w.forEach((x, i) => run(new RegExp(wb(esc(x)), "gu"), p.f, (m, s, e) => add(s, e, "Твоё имя", x, () => i === 0 && w.length > 1 ? "Jan" : "Kowalski")));
    // 2. свои слова
    for (const x of [...(own.extra || [])].filter(x => x.trim().length > 1).sort((a, b) => b.length - a.length))
      run(new RegExp(wb(loose(x)), "gu"), p.f, (m, s, e) => add(s, e, "Из твоего списка", fold(x).trim(), () => "Ukryte " + next("u")));
    // 3. автоматически
    const digits = m => m[0].replace(/\D/g, "");
    for (const m of p.f.matchAll(LAB)) {
      const type = Object.keys(m.groups).find(g => m.groups[g]); let pos = m.index + m[0].length, s = -1, e = -1, n = 0, nd = 0;
      // подпись отдельно, номер в соседней колонке или строкой ниже
      const sep = /^[ \t:.#]*\n/.exec(p.text.slice(pos, pos + 12)); if (sep) { const nx = p.text.slice(pos + sep[0].length).split("\n", 1)[0].trim(); if (nx.length > 34 || nx.replace(/\D/g, "").length < 6 || /\p{L}{4,}/u.test(nx) || (type !== "dob" && /^(?:\d{4}-\d\d-\d\d|\d\d?[./-]\d\d?[./-]\d{2,4})\b/.test(nx))) continue; pos += sep[0].length; }
      for (const tk of p.text.slice(pos, pos + 60).split("\n")[0].matchAll(/ {0,3}([^\s\u0001]+)/g)) {
        const w = tk[1], at = pos + tk.index + tk[0].length - w.length, clean = w.replace(/[,;.:]+$/, ""), d = clean.replace(/\D/g, "").length;
        if (n && tk[0].length - w.length > 1) break; if (/^[$€£₽₴zł]|^-?\d{1,3}(?:[ .,]\d{3})*[.,]\d{2}$/.test(clean) || (type !== "dob" && /^(?:\d{4}-\d\d-\d\d|\d\d[./]\d\d[./]\d{2,4})$/.test(clean))) break;
        if (!(d || /^[\p{Lu}*]{1,2}$/u.test(clean) || /^[*x.]{2,}$/i.test(clean) || (type === "dob" && n && /^\p{L}{3,10}$/u.test(clean)))) break;
        if (s < 0) s = at; e = at + clean.length; nd += d; if (++n > 7 || clean !== w) break;
      }
      if (s < 0 || nd < 4) continue; while (e > s && !/[\p{L}\d]/u.test(p.text[e - 1])) e--;
      if (type === "doc" && p.f.slice(s, e).replace(/\D/g, "").length === 11 && /pesel/.test(m[0])) continue;
      const key = p.f.slice(s, e).replace(/[^\p{L}\d]/gu, "");
      if (type === "acc" && /^[a-z]{0,2}\d{26}$/.test(key)) continue;
      add(s, e, { doc: "Документ", acc: "Номер счёта", num: "Длинный номер (PESEL, референс...)", tel: "Телефон", dob: "Дата рождения" }[type], key, () => type);
    }
    const acc = () => "Konto " + next("k");
    // личный налоговый счёт: внутри него записан PESEL или NIP
    run(/(?<!\d)(?:pl[ ]?)?\d{2}(?:[ \n-]?\d){24}(?!\d)/gu, p.f, (m, s, e) => { if (/^\d{2}10100071222/.test(digits(m))) add(s, e, "Налоговый счёт", digits(m), acc); });
    run(/(?<!\d)\d{11}(?!\d)/g, p.f, (m, s, e) => { if (/pesel\D{0,12}$/.test(p.f.slice(Math.max(0, s - 18), s)) || isPesel(m[0])) add(s, e, "PESEL", m[0], () => "PESEL"); });
    run(/(?<![\d\p{L}])(?:[a-z]{2}[ ]?)?\d{2}(?:[ \n-]?\d{4}){6}(?!\d)/gu, p.f, (m, s, e) => add(s, e, "Номер счёта", digits(m), acc));
    run(/(?<![\d\p{L}])[a-z]{2}\d{2} ?[a-z\d]{4}(?: ?\d{4}){2,6}(?: ?\d{1,3})?(?![\d\p{L}])/gu, p.f, (m, s, e) => add(s, e, "Номер счёта", m[0].replace(/\s/g, ""), acc));
    run(/(?<![\d\p{L}])(?:[a-z]{2})?\d{2}[ ]?(?:[\d]{4}[ ]?){0,3}(?:[*x.]{2,}[ ]?){1,6}\d{4}(?![\d,])/gu, p.f, (m, s, e) => add(s, e, "Счёт или карта", m[0].replace(/\s/g, ""), acc));
    run(/(?<![\d\p{L}])(?:\d{4}[ -]?\d{4}[ -]?\d{4}[ -]?\d{4}|\d{4}[ -]?\d{0,2}[*x]{2,6}[ -]?[*x]{0,4}[ -]?\d{4}|[*x]{4}[ -]?\d{4})(?!\d)/gu, p.f, (m, s, e) => add(s, e, "Номер карты", digits(m), () => "Karta " + next("c")));
    run(/(?<![\d\p{L}])\d{3}-\d{3}-\d{2}-\d{2}(?!\d)|(?<![\d\p{L}])\d{3}-\d{2}-\d{2}-\d{3}(?!\d)/gu, p.f, (m, s, e) => add(s, e, "NIP", digits(m), () => "000-000-00-00"));
    run(/(?<![\d\p{L}+])(?:(?:\+|00)\d{2,3}[ -]?\d{2,3}(?:[ -]?\d{2,3}){2,3}|\d{3}[ -]\d{3}[ -]\d{3})(?![\d]|[.,]\d)/gu, p.f, (m, s, e) => add(s, e, "Телефон", digits(m).slice(-9), () => "500 000 " + String(next("t")).padStart(3, "0")));
    run(/\d{9,}/g, p.f, (m, s, e) => add(s, e, "Длинный номер (PESEL, референс...)", m[0], () => "Nr " + next("n")));
    run(/(?<!\p{L})(?:ul|al|os|pl|ул|вул|просп)(?:\.[ ]?|[ ])\p{L}[\p{L}\d .'-]{1,40}?[ ]\d+(?:[a-z](?!\p{L}))?(?:[ ]?(?:\/|m\.?|lok\.?)[ ]?\d+(?:[a-z](?!\p{L}))?)?(?!\d)/gu, p.f, (m, s, e) => add(s, e, "Адрес", m[0].replace(/\s+/g, " "), () => "ul. Testowa " + next("a")));
    run(/(?<![\d-])\d{2}-\d{3}(?![\d-])(?:[ ]+\p{Lu}[\p{L}-]+(?:[ ]\p{Lu}[\p{L}-]+)?)?/gu, p.text, (m, s, e) => add(s, e, "Индекс и город", fold(m[0]), () => "00-000 Miasto"));
    run(/(?<![\d-])\d{2}-\d{3}(?![\d-])/g, p.text, (m, s, e) => add(s, e, "Индекс и город", m[0], () => "00-000"));
    run(/(?<![\d\p{L}])(?:\+?\d{1,3}[ .-]?)?\(\d{2,5}\)[ .-]?\d{2,4}(?:[ .-]?\d{2,4}){1,3}(?!\d)|(?<![\d\p{L}.-])(?:1[ .-])?\d{3}[-. ]\d{3}[-. ]\d{4}(?![\d-])|(?<![\d\p{L}])\+\d{1,3}(?:[ .-]?\d{1,4}){3,6}(?!\d)/gu, p.f, (m, s, e) => add(s, e, "Телефон", digits(m).slice(-9), () => "tel"));
    const adr = (re, src) => run(re, src || p.f, (m, s, e) => add(s, e, "Адрес", fold(m[0]).replace(/\s+/g, " "), () => "adr")), capd = /^\p{Lu}/u;
    adr(/(?<![\d\p{L}\/#-])\d{1,5}[a-z]?,? (?:[\p{L}.'-]+ ){1,4}(?:street|st|avenue|ave|road|rd|drive|dr|lane|ln|boulevard|blvd|court|ct|way|place|pl|circle|cir|terrace|ter|parkway|pkwy|highway|hwy|close|crescent|gardens|square|sq|mews)(?!\p{L})\.?(?:,? (?:apt|apartment|unit|suite|ste|flat|#)\.? ?[\p{L}\d]+)?/gu);
    adr(/(?<!\p{L})p\.? ?o\.? box \d+/gu);
    adr(/(?<![\p{L}\d])(?:[\p{L}.-]+[ -]?)?\p{L}*(?:strasse|straße|str\.|platz|allee|gasse|damm|ufer|straat|laan|plein|gracht|kade) ?\d{1,4}[a-z]?(?![\p{L}\d])/gu);
    run(/(?<!\p{L})(?:\d{1,4}(?: ?bis)?,? )?(?:rue|avenue|boulevard|chemin|impasse|quai|calle|avenida|plaza|paseo|via|viale|piazza|corso|rua|travessa|praca|strada|bulevardul|ulice|namesti) (?:[\p{L}.'-]+[ ,]{0,2}){1,6}(?:n[.ºo°]* ?)?(?:\d{1,4}[a-z]?)?(?![\p{L}\d])/gu, p.f, (m, s, e) => { const t = p.text.slice(s, e); if (/\d/.test(t) && /(?:[Rr]ue|[AaBbCcIiQqPpVvTtSsUuNn]\p{L}+) (?:\p{L}{1,3} ){0,2}\p{Lu}/u.test(t)) add(s, e, "Адрес", fold(t), () => "adr"); });
    adr(/(?<!\p{L})(?:ул|улица|вул|вулиця|просп|проспект|пр-т|пер|пров|бул|б-р|шоссе|наб)\.? ?[\p{L}\d .'-]{2,40}?,? ?(?:д|дом|буд|будинок)?\.? ?\d+[а-яa-z]?(?!\p{L})(?:,? ?(?:к|корп|стр)\.? ?\d+)?(?:,? ?(?:кв|квартира|оф)\.? ?\d+)?(?!\d)/gu);
    const city = re => run(re, p.text, (m, s, e) => add(s, e, "Индекс и город", fold(m[0]), () => "city"));
    city(/(?<![\p{L}\d])(?:\p{Lu}[\p{L}.'-]+ ?){1,3},? (?:A[KLRZ]|C[AOT]|D[CE]|FL|GA|HI|I[ADLN]|K[SY]|LA|M[ADEINOST]|N[CDEHJMVY]|O[HKR]|PA|RI|S[CD]|T[NX]|UT|V[AT]|W[AIVY]) \d{5}(?:-\d{4})?(?!\d)/gu);
    city(/(?<![\p{L}\d])(?:\p{Lu}[\p{L}'-]+,? )?[A-Z]{1,2}\d[A-Z\d]? \d[A-Z]{2}(?![\p{L}\d])/gu);
    city(/(?<=^|\n|, )(?:[A-Z]{1,2}-)?\d{5} \p{Lu}\p{L}+(?:[ -]\p{Lu}\p{L}+)?(?![\p{L}\d])/gu); city(/(?<![\p{L}\d])\d{4} [A-Z]{2} {1,2}\p{Lu}\p{L}+/gu);
    city(/(?<!\p{L})(?:г\.|м\.|город) ?\p{Lu}[\p{L}-]+/gu);
    // обращение: дальше почти всегда человек, даже если имени нет в списке
    run(/(?<!\p{L})(?:Mr|MR|Mrs|MRS|Ms|MS|Miss|Dr|DR|Herrn?|HERRN?|Frau|FRAU|Monsieur|Madame|Mme|Sra?|Señora?|Sig|Dhr|Mevr|Sayın|Pan|Pani|гражданин|гражданка|Гражданин|Гражданка|громадянин|громадянка)\.? ((?:\p{Lu}[\p{L}'’-]*\.? ?){1,4})/gu, p.text, (m, s, e) => { const t = m[1].trimEnd(), a = e - m[1].length; if (t.length > 2 && !STOP.has(fold(t.split(" ")[0]))) add(a, a + t.length, "Человек", fold(t).split(/[^\p{L}]+/u).filter(Boolean).sort().join(" "), () => "p"); });
    // имена людей
    const words = [...p.text.matchAll(/(?<![\p{L}\d])\p{L}[\p{L}'’-]*(?![\p{L}\d])/gu)].map(m => ({ t: m[0], f: fold(m[0]), s: m.index, e: m.index + m[0].length }));
    const okSur = x => x && cap(x.t) && !STOP.has(x.f) && !used[x.s] && x.f.length > 1;
    const gap = (a, b, nl) => (nl ? /^\s{1,3}$/ : /^ {1,2}$/).test(p.text.slice(a.e, b.s));
    words.forEach((x, i) => {
      if (!isName(x.f) || !cap(x.t) || used[x.s]) return;
      let a = i, b = i;
      const ini = j => words[j] && /^\p{Lu}$/u.test(words[j].t) && /^[ .]{1,3}$/.test(p.text.slice(words[j - 1].e, words[j].s)) && okSur(words[j + 1]) && /^[ .]{1,3}$/.test(p.text.slice(words[j].e, words[j + 1].s));
      for (let k = 0; k < 2; k++) if (ini(b + 1)) b += 2; else if (okSur(words[b + 1]) && gap(words[b], words[b + 1])) b++; else break;
      if (okSur(words[a - 1]) && gap(words[a - 1], words[a])) a--;
      if (a === b && okSur(words[b + 1]) && gap(words[b], words[b + 1], true)) b++;
      if (a === b && okSur(words[a - 1]) && gap(words[a - 1], words[a], true)) a--;
      if (a === b) return;
      const g = words.slice(a, b + 1);
      add(g[0].s, g.at(-1).e, "Человек", g.map(y => y.f).sort().join(" "), () => "Osoba " + next("o"));
    });
  });
  return { hits, items: [...items.values()].map(i => ({ ...i, samples: [...i.samples] })) };
}
