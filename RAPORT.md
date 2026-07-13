# Raport livrare — Redesign rosustudio.net

Toate fișierele din acest folder (`site-redesign/`) sunt gata de copiat în repository-ul GitHub Pages. Sursa de adevăr pentru conținut: fișierele vechi ale site-ului + contextul furnizat. Nimic inventat; lipsurile sunt marcate `[TODO]`.

---

## (a) Placeholdere `[TODO]` de completat de tine

| # | Placeholder | Unde | Ce trebuie |
|---|---|---|---|
| 1 | `[TODO: email contact]` | `legal.html` (×17, în toate cele 9 documente), `contact.html` | Adresa reală de email (cea veche `contact@rosustudio.net`/`.com` a fost eliminată complet) |
| 2 | `[TODO: link-uri sociale]` | `contact.html` | Link-uri sociale, dacă există |
| 3 | `[TODO: cheie Web3Forms]` | `contact.html` (input hidden `access_key` = `TODO_WEB3FORMS_ACCESS_KEY`) | Cheie de pe web3forms.com legată de emailul real. Până atunci formularul afișează politicos „not configured yet" (gestionat în `script.js`) |
| 4 | `[TODO: screenshot 1080×2400]` | `streaklife.html` (×2), `wouldyouever.html` (×2), `guessthepercent.html` (×2) | Screenshot-uri reale din aplicații; placeholder-ele vizuale sunt în rame de telefon, înlocuiești conținutul `.shot` cu `<img>` |
| 5 | `[TODO: confirmă monetizarea Would You Ever]` | `legal.html` (refund WYE) | Există IAP/abonamente/reclame în WYE? Refund policy-ul e scris condiționat până confirmi |
| 6 | **og-image.png** | copiat din site-ul vechi (branding vechi caramel) | De regenerat cu noul branding roșu, 1200×630 |
| 7 | **Link-uri Google Play** | butoanele „Coming soon to Google Play" (streaklife, wouldyouever, guessthepercent, index) | La lansare, înlocuiești `<span class="store-soon">` cu `<a href="LINK_PLAY" class="store-soon">` |

## (b) Mapare URL-uri vechi → noi (redirecturi puse)

| URL vechi | Nou | Mecanism |
|---|---|---|
| `apps.html` | `index.html#apps` | meta refresh 0s + canonical |
| `privacy-policy.html` | `legal.html#streaklife-privacy` | meta refresh 0s + canonical |
| `terms.html` | `legal.html#streaklife-terms` | meta refresh 0s + canonical |
| `refund-policy.html` | `legal.html#streaklife-refund` | meta refresh 0s + canonical |
| `streaklife-privacy.html` | `legal.html#streaklife-privacy` | meta refresh 0s + canonical |
| `index.html`, `streaklife.html`, `about.html`, `contact.html` | aceleași URL-uri | conținut nou, fără redirect necesar |

Note importante:
- **`streaklife-privacy.html` nu exista în copia locală** pe care am primit-o (exista doar `privacy-policy.html`). Am creat totuși redirectul, ca orice referință din Play Console să rămână funcțională. **Verifică ce URL exact e declarat în Play Console** — dacă e `privacy-policy.html`, e acoperit și el.
- Deep-link-urile pe ancore deschid automat accordion-ul corect în `legal.html` (gestionat în `script.js`).
- Toate paginile de redirect au `noindex` + canonical către destinație, deci SEO se transferă curat.
- **CNAME nu exista în copia locală a site-ului.** Nu am creat unul — NU șterge/suprascrie CNAME-ul existent din repo când copiezi fișierele.
- `google092f59dec19394d9.html` (fișierul de verificare Google) a fost copiat neatins.

## (c) Checklist înainte de push

1. ☐ Copiază conținutul `site-redesign/` în repo **fără a atinge CNAME** și fără a șterge `google092f59dec19394d9.html`
2. ☐ Completează TODO #1 (email) — minim în `legal.html` și `contact.html`; e obligatoriu pentru GDPR/Play Console
3. ☐ Verifică în Play Console ce URL de privacy e declarat pentru StreakLife și testează-l după deploy (redirect → accordion deschis)
4. ☐ Meta tag `google-site-verification` — prezent pe toate cele 12 pagini HTML (verificat automat ✓)
5. ☐ Zero `mailto:` pe site (verificat automat ✓)
6. ☐ Toate link-urile interne rezolvă către fișiere existente; toate ancorele există (verificat automat ✓)
7. ☐ Test responsive: 360px (mobil), 768px, 1200px — meniul hamburger, grid-urile și hero-urile sunt mobile-first
8. ☐ Test `prefers-reduced-motion` (setare OS) — animațiile se opresc, conținutul rămâne vizibil
9. ☐ Lighthouse după deploy: singura dependință externă e Google Fonts (CDN); restul e vanilla HTML/CSS/JS, fără librării
10. ☐ După lansarea fiecărei aplicații: înlocuiește butonul „Coming soon", schimbă `status`-ul din card, actualizează `sitemap.xml` (`lastmod`)

## Structura livrată

```
index.html            Home: hero „roșu means red", 3 carduri apps, articol SEO studio
streaklife.html       Pagină app (accent amber)  — closed testing
wouldyouever.html     Pagină app (accent violet) — coming soon
guessthepercent.html  Pagină app (accent teal)   — coming soon
legal.html            Legal hub: 3 aplicații × (Privacy GDPR / Terms / Refund), accordion
about.html            Povestea studioului + principii + timeline
contact.html          Fără mailto; form Web3Forms (cheie TODO) + placeholder email/social
apps.html, privacy-policy.html, terms.html,
refund-policy.html, streaklife-privacy.html   → redirecturi meta refresh
styles.css            Design system dark premium (custom properties, accent per app)
script.js             Nav, reveal-uri, accordion deep-link, form — vanilla JS
logo.svg              Logo nou: monogramă „R" geometrică, gradient roșu
logo-wordmark.svg     Wordmark „Rosu Studio" + tagline
favicon.svg           Favicon derivat din monogramă
sitemap.xml           URL-urile noi (7 pagini indexabile)
robots.txt            Allow all + sitemap
og-image.png          Copiat din site-ul vechi (TODO #6: de regenerat)
google092f59dec19394d9.html   Verificare Google (neatins)
```

## Direcția de design (pe scurt)

Dark premium (#0A0B0D), accent **roșu** (#E5484D) — brandul joacă pe sensul numelui: „roșu" = red. Fiecare aplicație are propria culoare de accent (StreakLife amber, Would You Ever violet, Guess the Percent teal) aplicată prin `data-accent` pe `<body>`. Tipografie: Space Grotesk (display) + Inter (body) + JetBrains Mono (etichete). Micro-interacțiuni: scroll reveals cu stagger, hover cu glow pe accent, marquee, orbs animate, status chips cu puls — toate doar `transform`/`opacity`, cu respect pentru `prefers-reduced-motion`. Logo-ul StreakLife (flacăra) nu mai e folosit ca logo de studio — noul mark e monograma „R".
