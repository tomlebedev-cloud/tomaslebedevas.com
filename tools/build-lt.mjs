// Builds lt/index.html from index.html: the Lithuanian texts (I18N.lt, TITLES.lt, DESC.lt)
// are written into the HTML, so search engines see a Lithuanian page at its own address.
//   node tools/build-lt.mjs          write lt/index.html
//   node tools/build-lt.mjs --check  only check that it is up to date
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";

const root = new URL("../", import.meta.url);
const out = new URL("lt/index.html", root);
let html = readFileSync(new URL("index.html", root), "utf8");

const SITE = "https://tomaslebedevas.com/";
const ENTRY = "// Mark the section in view";      // first part of the script the LT page keeps
const esc = s => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const attr = s => esc(s).replace(/"/g, "&quot;");

// Every replacement must hit exactly `times` places, so a change in index.html
// that this script does not know about stops the build instead of passing silently.
function swap(from, to, times = 1) {
  const n = html.split(from).length - 1;
  if (n !== times) throw new Error(`Expected ${times}, found ${n}: ${from.slice(0, 90)}`);
  html = html.split(from).join(to);
}
function cut(start, end) {
  const i = html.indexOf(start), j = html.indexOf(end, i);
  if (i < 0 || j < 0) throw new Error(`Not found: ${start} … ${end}`);
  html = html.slice(0, i) + html.slice(j);
}

// The texts, read from index.html itself.
const a = html.indexOf("const I18N = {"), b = html.indexOf("// English is written in the HTML itself");
const { I18N, TITLES, DESC } = new Function(html.slice(a, b) + "\nreturn { I18N, TITLES, DESC };")();
const t = I18N.lt, title = TITLES.lt, desc = DESC.lt;
const uiStart = html.indexOf("const UI3D = {"), uiEnd = html.indexOf("let activeRes =", uiStart);
if (uiStart < 0 || uiEnd < 0) throw new Error("UI3D translations not found");
const ui = new Function(html.slice(uiStart, uiEnd) + "\nreturn UI3D.lt;")();

const enTitle = html.match(/<title>([^<]*)<\/title>/)[1];
const enDesc = html.match(/id="meta-desc" content="([^"]*)"/)[1];

// Script: the LT page needs neither the translations nor the language choice.
cut("<script>\n// Language: ?lang=", '<meta name="theme-color"');
cut("const I18N = {", ENTRY);

// Texts.
let done = 0;
html = html.replace(/(<(\w+)[^>]*\sdata-i18n="([^"]+)"[^>]*>)([^<]*)(<\/\2>)/g, (m, open, tag, key, old, close) => {
  if (t[key] == null) throw new Error(`I18N.lt has no "${key}"`);
  done++;
  return open.replace(/\sdata-i18n="[^"]+"/, "") + esc(t[key]) + close;
});
if (/data-i18n=/.test(html)) throw new Error("Some data-i18n elements were not translated");

// Interactive controls must also be Lithuanian before JavaScript runs.
html = html.replace(/(<(\w+)[^>]*\sdata-ui="([^"]+)"[^>]*>)([^<]*)(<\/\2>)/g, (m, open, tag, key, old, close) => {
  if (typeof ui[key] !== "string") throw new Error(`UI3D.lt has no "${key}"`);
  return open + esc(ui[key]) + close;
});
swap('<p class="reserve-info" id="reserve-info"></p>',
     `<p class="reserve-info" id="reserve-info">${ui.reserves[2]}</p>`);

// Head.
swap('<html lang="en">', '<html lang="lt">\n<!-- Generated from index.html by tools/build-lt.mjs. Do not edit here. -->');
swap(`<title>${enTitle}</title>`, `<title>${esc(title)}</title>`);
swap(`property="og:title" content="${enTitle}"`, `property="og:title" content="${attr(title)}"`);
swap(`content="${enDesc}"`, `content="${attr(desc)}"`, 2);
swap(`property="og:url" content="${SITE}"`, `property="og:url" content="${SITE}lt/"`);
swap('property="og:locale" content="en_US"', 'property="og:locale" content="lt_LT"');
swap(`rel="canonical" href="${SITE}"`, `rel="canonical" href="${SITE}lt/"`);
swap("Tomas Lebedevas: author, trainer and photographer. The Reserve, TrainScience, Tedey Thomson",
     "Tomas Lebedevas: autorius, treneris ir fotografas. The Reserve, TrainScience, Tedey Thomson");
html = html.replace(/(<script type="application\/ld\+json">\n)([\s\S]*?)(\n<\/script>)/g, (m, open, content, close) => {
  const data = JSON.parse(content);
  if (data["@type"] === "Person") {
    data.jobTitle = ["Knygos autorius", "Asmeninis treneris", "Fotografas"];
    data.description = desc;
    data.url = SITE + "lt/";
    data.alumniOf.name = "Vilniaus universitetas";
    data.knowsAbout = ["Fizinio krūvio fiziologija", "Ilgalaikis fizinis pajėgumas", "Asmeninės treniruotės", "Medicinos technologijos", "Fotografija", "Trance muzika", "Šachmatai"];
  } else if (data["@type"] === "Book") {
    data.description = t["book.lead"];
  }
  return open + JSON.stringify(data, null, 2) + close;
});

// Accessibility labels that are not in I18N.
swap('aria-label="Sections"', 'aria-label="Skyriai"');
swap('aria-label="Language"', 'aria-label="Kalba"');
swap('aria-label="The Reserve on Amazon"', 'aria-label="„The Reserve“ svetainėje „Amazon“"');
swap("Exercise Physiology for Longevity — book cover", "Exercise Physiology for Longevity — knygos viršelis");
swap('aria-label="Photo preview"', 'aria-label="Nuotraukos peržiūra"');
swap('aria-label="Previous photo"', 'aria-label="Ankstesnė nuotrauka"');
swap('aria-label="Next photo"', 'aria-label="Kita nuotrauka"');
swap('aria-label="Close photo preview"', 'aria-label="Uždaryti nuotraukos peržiūrą"');

// Photo labels, captions and alternative text share the same localised names.
for (const [en, lt] of [["Tanzania", "Tanzanija"], ["Marrakech", "Marakešas"], ["Harbour", "Uostas"]]) {
  swap(`data-caption="${en}"`, `data-caption="${lt}"`, en === "Tanzania" ? 2 : 1);
  swap(`<span>${en}</span>`, `<span>${lt}</span>`);
}
swap("<span>Wildlife</span>", "<span>Laukinė gamta</span>");
for (const [en, lt] of [
  ["Zebras in Tanzania", "Zebrai Tanzanijoje"],
  ["Alleys of Marrakech", "Marakešo skersgatviai"],
  ["Hippos in Tanzania", "Begemotai Tanzanijoje"],
  ["Harbour in Italy", "Uostas Italijoje"]
]) swap(`alt="${en}"`, `alt="${lt}"`);

// Links that have a Lithuanian version.
swap('class="btn btn-sm btn-primary" href="https://trainscience.com/"', 'class="btn btn-sm btn-primary" href="https://trainscience.com/lt/"');
swap("?subject=Personal%20training", "?subject=" + encodeURIComponent("Asmeninės treniruotės"));

// Language switcher: links back to the main page, LT is current.
html = html.replace(/<button type="button" data-lang="(\w\w)" lang="\w\w">(\w\w)<\/button>/g,
  (m, l, L) => `<a lang="${l}" hreflang="${l}" href="/?lang=${l}">${L}</a>`);
swap('<a data-lang="lt" lang="lt" hreflang="lt" href="/lt/">', '<a lang="lt" hreflang="lt" href="/lt/" aria-current="true">');

// The voice-over is in English only.
html = html.replace(/\s*<button type="button" class="btn listen"[\s\S]*?<\/button>\s*<audio[^>]*><\/audio>/, "");
if (/<audio|class="btn listen"/.test(html)) throw new Error("The Listen button is still there");

// Files are one folder up.
html = html.replace(/(src|href)="(img\/|favicon\.svg)/g, '$1="../$2')
           .replace(/srcset="([^"]*)"/g, (m, v) => `srcset="${v.replace(/(^|,\s*)img\//g, "$1../img/")}"`);

if (process.argv.includes("--check")) {
  let now = ""; try { now = readFileSync(out, "utf8"); } catch {}
  if (now !== html) { console.error("lt/index.html is out of date: run node tools/build-lt.mjs"); process.exit(1); }
  console.log("lt/index.html is up to date");
} else {
  mkdirSync(new URL("lt/", root), { recursive: true });
  writeFileSync(out, html);
  console.log(`lt/index.html written, ${done} texts`);
}
