# tomaslebedevas.com

Asmeninis puslapis — statinis HTML, be framework'ų ir be npm. Vienintelis generuojamas failas yra `lt/index.html`
(žr. „Kalbos“).

## Failai

| Failas | Paskirtis |
|---|---|
| `index.html` | Visas puslapis: turinys, CSS ir 5 kalbų vertimai viename faile |
| `lt/index.html` | Lietuviškas puslapis adresu `/lt/`. **Generuojamas, ranka netaisyti** |
| `tools/build-lt.mjs` | Sugeneruoja `lt/index.html` iš `index.html` (Node, be priklausomybių) |
| `404.html` | Klaidos puslapis neegzistuojančiam adresui (GitHub Pages jį naudoja automatiškai; keliai absoliutūs, `noindex`) |
| `img/tomas-lebedevas.jpg` | Portretas, originalas (745×951, 122 KB) — šaltinis, puslapyje nenaudojamas |
| `img/tomas-lebedevas-portrait-480.jpg` | Portretas 4:5 (480×600) pirmam ekranui |
| `img/tomas-lebedevas-portrait-745.jpg` | Tas pats originalas, perkoduotas JPEG q84 (73 KB) — 2x versija `srcset` |
| `img/tomas-lebedevas-800.jpg` | Kvadratinis portretas (atsarginis) |
| `img/og-image.png` | Nuorodos peržiūra dalinantis (`og:image`, 1200×630) — Editorial stilius: vardas, projektai, spalvotas portretas. Sugeneruota iš HTML per Chrome headless (2026-10-01) |
| `img/photo/*-400.jpg`, `*-700.jpg` | 4 kadrai fotografijos kortelei (zebras, Marakešas, begemotas, uostas), nukopijuoti iš tomaslebedevas.photography šaltinio (`photos/thumb-sm` ir `photos/thumb`) |
| `img/og-image.jpg` | Senoji (mėlyna) peržiūra, nebenaudojama |
| `audio/tomas-lebedevas-intro.mp3` | Įgarsintas prisistatymas (Epidemic Sound, balsas Edward, 1:10, 128 kbps mono, 1,1 MB). Mygtukas „Listen" rodomas tik EN versijoje |
| `robots.txt` | Leidžia indeksuoti, nurodo sitemap |
| `sitemap.xml` | Du įrašai — `/` ir `/lt/`, susieti `hreflang` |

## Turinys ir dizainas

Skiltys (nuo 2026-12-05): pirmas ekranas su portretu, dviejų sakinių įžanga ir mygtukais „Knyga“ bei
„Treniruotės“; knyga *The Reserve*; **asmeninis treneris** atskiroje pilkoje juostoje (`.section.trainer`);
fotografija per visą plotį su 4 nuotraukomis (`.photo-strip`); keturios kortelės 2×2 (Exploring,
Thomson Athletics, TrainScience, Tedey Thomson); „Apie“ ir kontaktai juodoje juostoje.
Knyga ir treneris eina pirmi, nes tai, ko dažniausiai ieško lankytojai. Šachmatai paminėti „Apie" pastraipoje, atskiros kortelės nėra.
EN „Apie" parašyta trečiuoju asmeniu; LT versija nuo 2026-12-12 — pirmuoju asmeniu,
kaip ir kiti asmeninio prisistatymo tekstai. Reitingas 2030 yra **chess.com blitz** (FIDE profilis
12813370 rodo tik neaktyvų blitz 1823), todėl tekste platforma įvardyta. „Top 2 %" yra
atsargus skaičius (LT tekste jo atsisakyta): viešai cituojama, kad chess.com blitz 2000 ≈ top 1 %, bet pirminio
chess.com šaltinio nerasta. Tikslų procentilį rodo chess.com profilio statistika.
IT darbų sąrašas ir sertifikatai 2026-09-11 išimti — juos aprašo CV ir LinkedIn.

Nuo 2026-10-01 dizainas **Editorial, juodai baltas**: balta, juoda ir pilkos, plonos juodos
linijos vietoj kortelių rėmelių, kvadratiniai mygtukai, serifinės antraštės ir pagrindiniai
tekstai (Source Serif 4), pagalbinis tekstas Inter. Vienintelis spalvos akcentas — kobalto
mėlyna `--accent: #1F4FD8` (ta pati kaip ant knygos viršelio): skyrių numeriai, nuorodos,
eyebrow, aktyvus meniu punktas; juodame fone šviesesnė `--accent-light: #7C98F2`.
Spalvoti lieka portretas (su juodu poslinkio bloku), knygos viršelis ir nuotraukos fotografijos kortelėje.
Iki 1120 px pločio meniu yra antra, pirštu slenkama eilutė po kalbomis; slinkus žemyn lieka tik ji
(`.topbar{top:-64px}`). Meniu nuoroda į trenerio skiltį vadinasi trumpai „Training“ / „Treniruotės“
(raktas `hero.train`), kad kompiuterio meniu tilptų į vieną eilutę visomis kalbomis.
Telefone pirkimo mygtukai yra virš knygos aprašymo (CSS `order`).
Senieji kintamųjų vardai (`--sky-*`, `--sand-*`, `--blue-*`, `--navy`) palikti, bet jų
reikšmės dabar pilkos/juodos. Skyrių numeriai (01–09) generuojami CSS skaitikliu, todėl
pridėjus kortelę persinumeruoja patys. Tamsios temos nėra sąmoningai.
Senasis mėlynas dizainas — git istorijoje iki commit'o `dca3f6a`.

## Kalbos

EN · ES · DE · FR · LT (LT grąžinta 2026-10-01; naudojamas terminas „asmeninis treneris"). Kalba parenkama iš
`?lang=`, jei nėra — iš `localStorage`, jei nėra — iš naršyklės kalbos, jei ir tos nėra — EN.

Nuo 2026-12-05 lietuviška versija turi savo adresą **`/lt/`**, kad ją rastų lietuviška paieška. Kas pagrindiniame
puslapyje gauna LT, nukreipiamas ten. ES/DE/FR tebėra tame pačiame adrese ir keičiamos JS.

**Po kiekvieno `index.html` pakeitimo** (teksto, CSS, nuorodų) prieš commit'ą:

```bash
node tools/build-lt.mjs
```

Lietuviški tekstai taisomi `index.html` faile (`I18N.lt`, `TITLES.lt`, `DESC.lt`), ne `lt/index.html`.
Interaktyvių elementų tekstai ir šešių rezervo sričių paaiškinimai — `UI3D.lt`.
Generavimo skriptas juos taip pat įrašo į statinį HTML. Nuotraukų aprašymus ir peržiūros
valdiklių prieinamumo žymas lokalizuoja `tools/build-lt.mjs`.
Jei pasikeitė tai, ko skriptas nebeatpažįsta, jis sustoja su klaida. `--check` tik patikrina, ar failas naujas.

**EN tekstas yra pačiame HTML'e**, kad paieškos robotai ir lankytojai be JavaScript
matytų turinį. JS jį perskaito įsikrovus (`I18N.en` sukuriamas iš `[data-i18n]`
elementų, `DESC.en` — iš `meta-desc`, `TITLES.en` — iš `<title>`), todėl EN laikomas
tik vienoje vietoje. ES/DE/FR/LT vertimai yra `I18N` objekte `index.html` apačioje.

Kartu su kalba keičiasi ir `<title>` (`TITLES` objektas) bei `meta description`
(`DESC` objektas) — tai, ką žmonės mato paieškos rezultatuose. Abu blokai faile eina
vienas po kito ir abu turi `es`/`de`/`fr`/`lt` raktus, tad juos redaguojant verta įsitikinti,
kad taisomas tas blokas, kurio reikia.

Teksto keitimas: susirandi raktą (pvz. `book.lead`). EN taisai HTML'e — **visuose**
elementuose su tuo raktu (pvz. `contact.h` yra trijose vietose, JS ima pirmą).
Kitas kalbas taisai `I18N` objekte.

Patikra, kad nieko neliko tuščio (turi grąžinti `0`):

```bash
curl -s https://tomaslebedevas.com/ | grep -c 'data-i18n="[^"]*"></'
```

## Ką dar reikia užpildyti

- Savas domenas `tomaslebedevas.com` (žr. žemiau). Facebook ir YouTube nuorodos įrašytos 2026-09-11.

Padaryta 2026-09-11: `The Reserve` aprašymas (`book.lead`, 5 kalbos) pagal rankraščio
paantraštę; reitingas `2030` sutampa su rankraščio „About the Author"; fotografijos nuorodos
nukreiptos į `tomaslebedevas.photography`; pridėti `canonical`, `og:url` ir pilnas `og:image` adresas.

## GitHub Pages

Repozitorija: https://github.com/tomlebedev-cloud/tomaslebedevas.com (vieša, sukurta 2026-09-11).
Pages šaltinis: `main` / root. Atnaujinimas — `git push`, puslapis persigeneruoja per ~1 min.

Puslapis veikia adresu https://tomaslebedevas.com/ (HTTPS priverstinis, domenas patvirtintas
GitHub paskyroje). Fotografijos repozitorija 2026-09-11 pervadinta iš
`tomlebedev-cloud.github.io` į `tomaslebedevas.photography`, todėl vartotojo puslapio
`tomlebedev-cloud.github.io` nebėra.

Pirmas variantas su IT darbų sąrašu yra tik vietinėje šakoje `pirmas-variantas-2026-09-10`
— į GitHub jos nekelti.

### Savas domenas

`tomaslebedevas.com` nupirktas 2026-09-11 **Cloudflare** (registratorius ir DNS, NS
`edna` / `olof.ns.cloudflare.com`), galioja iki 2027-09-11. Repo šaknyje yra `CNAME` failas.

DNS įrašai (visi **DNS only**, pilkas debesis — su Cloudflare proxy GitHub neišduos
sertifikato, o SSL Flexible režime atsiranda peradresavimų ciklas):

- `A` `@` → `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
- `AAAA` `@` → `2606:50c0:8000::153`, `…8001::153`, `…8002::153`, `…8003::153`
- `CNAME` `www` → `tomlebedev-cloud.github.io`
- `TXT` `_github-pages-challenge-tomlebedev-cloud` → reikšmė iš GitHub (domeno patvirtinimas)

Importui paruoštas `cloudflare-dns-import.txt` (tik vietinis, į GitHub nekeliamas).
Po DNS: repo Settings → Pages → Enforce HTTPS.

## Peržiūra lokaliai

Atidaryti `index.html` naršyklėje. Nuotrauka rodoma tik tada, kai failas atidaromas
iš to paties katalogo (santykinis kelias `img/`).
