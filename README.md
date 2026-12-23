# Lastik PDF

[Русский](README.ru.md)

**Lastik** (Russian for "eraser") hides personal data in PDF files before you send them to an AI, an accountant or anyone else. It is one HTML file. It runs in your browser, on your computer, with no server and no installation.

**[Open Lastik](https://knz75.github.io/Lastik-PDF/)** or download [`lastik-pdf.html`](lastik-pdf.html) and open it with a double click.

![Lastik suggests what looks personal](docs/1-found-en.png)

The story behind it: [article on Habr](https://habr.com/ru/articles/1124458/) (in Russian).

## Why

I wanted an AI to look at a year of my bank statements and tell me where the money goes. For that it needs dates, shops and amounts. It does not need my name, address, account numbers or tax ID.

Covering them by hand in twelve files is tedious, and a black rectangle drawn over text often leaves the text inside the file. So: mark things once, save that as a mask, apply it to every file.

## How it works

1. Add one PDF, several, or a whole folder.
2. A dashed box with "?" is only a suggestion. Click it to hide it. Select anything else with the mouse.
3. Use **Cover area** for things you cannot type: a signature, a logo, a QR code, a scan.
4. On the left, choose what to put instead: `Person 1`, `Account 2`, or your own words. The same person gets the same label everywhere, so the document still makes sense.
5. **Save** shows the result first. Then you get new files with `+mask` in the name, as PDF, plain text for an AI, or both. The originals are not changed.
6. Save the mask. Next month, open it and add the new statement.

![The result is shown before saving](docs/3-result-en.png)

Try it on the invented [`example/statement.pdf`](example/statement.pdf) with [`example/mask.json`](example/mask.json).

## Privacy

- The page forbids itself any network connection (`connect-src 'none'` in its security policy). Don't take my word for it: download the file, turn off the internet and use it.
- Text is removed from the file, not covered. Under a frame, the pixels of the picture are erased too.
- Author, title, bookmarks and attachments are removed. Filled form fields and visible notes become ordinary page content, so check them like the rest of the text.
- Hidden layers are switched on, so you see what is on them. Text that is cut off, drawn in patterns or masks, or stored in service fields is searched too.
- After erasing, the finished file is opened again and searched for everything in the mask. If something is still there, the file is not saved.
- **The mask file contains your real data.** Keep it as carefully as the documents, and don't send it to an AI.

## What it does not promise

- **It is not full anonymity.** Shops, dates and amounts stay, and they can say a lot about a person.
- **Suggestions miss things.** They know many patterns, not every bank. Look through the result before you send it.
- **Scans have no text**, so nothing is suggested on them. Cover areas by hand.
- If the document had a password, the finished file has none.
- On a phone the limit is 5 pages at a time, because it is easy to overlook something on a small screen.
- Labels written into a PDF can't use Chinese or Japanese characters yet. English labels are used instead.

## Languages

English, Русский, Українська, Polski, Deutsch, Français, Español, Italiano, Português, Nederlands, Čeština, Română, Türkçe, 中文, 日本語.

Suggestions were tested on real Polish statements and on invented documents from the US, UK, Germany and other countries. Most translations have not been checked by native speakers. If something is missed or sounds wrong, open an issue. **Please describe the pattern with invented numbers and don't attach real documents.**

## Browsers

A current Chrome, Edge, Firefox or Safari (16.4 or newer). Saving straight into a folder works in Chrome and Edge on a computer. Other browsers download the files instead.

## Build

```
npm install
npm run build
npm test
```

| File | What is inside |
|---|---|
| `src/core.js` | reading, erasing, checking the result |
| `src/find.js` | suggestions: patterns, names, labels |
| `src/ui.js`, `src/page.html` | the interface |
| `src/i18n.js` | translations |

## Licence

[AGPL-3.0](LICENSE), because the PDF work is done by [MuPDF.js](https://github.com/ArtifexSoftware/mupdf.js) by Artifex, which uses this licence. The font is DejaVu Sans Condensed ([its licence](src/font-LICENSE.txt)).

The code was written with an AI. The software comes as is, with no warranty and no promised support. Fork it and make it yours.
