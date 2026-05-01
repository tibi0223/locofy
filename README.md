# Nexus Klíma – Landing Page

Professzionális klímaszerelés landing page React + TypeScript (Vite) alapon, Rackhost shared hosting kompatibilis PHP backend-del.

---

## Technológiák

| Réteg    | Technológia                          |
|----------|--------------------------------------|
| Frontend | React 18, TypeScript, Vite           |
| Stílus   | Pure CSS (egyetlen globális fájl)    |
| Font     | Google Fonts – Outfit                |
| Backend  | PHP 7.4+, PDO + MySQL/MariaDB        |

---

## Gyors kezdés (fejlesztés)

```bash
# 1. Függőségek telepítése
npm install

# 2. Fejlesztői szerver indítása (http://localhost:5173)
npm run dev
```

---

## GitHub Pages (`github.io/ezvan`)

**Teljes lépéslista és hibaelhárítás:** [DEPLOYMENT.md](DEPLOYMENT.md)

### Gyors ellenőrzőlista

1. **Settings → Pages → Source** = **GitHub Actions** (ne *Deploy from a branch* + `/ (root)` — különben a gyökér [`index.html`](index.html) él, benne `/src/main.tsx` → fehér lap).
2. **Actions** → „Deploy to GitHub Pages” legutóbbi futás = **success** (workflow: [.github/workflows/deploy-pages.yml](.github/workflows/deploy-pages.yml)).
3. **Oldal forrása**: jó a `<script … src="./assets/index-….js">` ; rossz a `/src/main.tsx`.

A böngészőnek a **Vite build (`dist/`)** kell kint lennie (hash-elt `./assets/…` fájlokkal).

### Miért lehet fehér oldal?

1. **Rossz forrás**: Pages a repó **gyökerét** szolgálja ki → `/src/main.tsx` 404. **Megoldás**: [DEPLOYMENT.md](DEPLOYMENT.md) — Source: **GitHub Actions**, vagy kézi **gh-pages** fallback workflow.
2. **Rossz `base`**: ha a build `/assets/…`-et generál (gyökér URL), `…/ezvan/` alatt az assetek **404**-et adnak (fehér lap). A projekt **`base: './'`** (relatív `./assets/…`), így lokális build és CI egyaránt jó a `/ezvan/` útvonalon.

Élő URL: [https://tibi0223.github.io/ezvan/](https://tibi0223.github.io/ezvan/)

---

## Éles build (Rackhost feltöltés)

```bash
# 1. TypeScript ellenőrzés + build
npm run build

# A kimenet a /dist mappában lesz.
```

A `dist/` mappa tartalmát töltsd fel a Rackhost FTP-n a `public_html/` könyvtárba.

---

## Telepítés lépései

### 1. Adatbázis létrehozása (Rackhost cPanel → phpMyAdmin)

1. Rackhost cPanel-ben hozz létre egy új adatbázist és felhasználót.
2. Importáld a `schema.sql` fájlt phpMyAdmin-ban.

### 2. PHP backend konfigurálása

Szerkeszd a `backend/submit.php` fájl tetején lévő konstansokat:

```php
const DB_HOST = 'localhost';         // Rackhoston ez általában localhost
const DB_NAME = 'nexusklima_db';     // Az általad létrehozott adatbázis neve
const DB_USER = 'nexusklima_user';   // Adatbázis felhasználó neve
const DB_PASS = 'CSERE_IDE_JELSZO';  // Adatbázis jelszó
const ADMIN_EMAIL = 'info@nexusklima.hu'; // Értesítő e-mail
```

### 3. Fájlok feltöltése FTP-n

```
public_html/
├── index.html          ← dist/index.html
├── assets/             ← dist/assets/ (JS + CSS bundle)
├── images/             ← képeid (lásd lent)
├── backend/
│   └── submit.php
└── favicon.svg
```

### 4. Képek elhelyezése

Töltsd fel a következő képeket a `public_html/images/` mappába:

| Fájlnév                  | Tartalom                              |
|--------------------------|---------------------------------------|
| `hero-bg.jpg`            | Hero szekció háttér (1920×1080)       |
| `pain-heat.jpg`          | Kibírhatatlan hőség                   |
| `pain-smell.jpg`         | Kellemetlen szag                      |
| `pain-performance.jpg`   | Gyenge teljesítmény                   |
| `pain-replace.jpg`       | Csere – régi klíma                    |
| `gallery-piping.jpg`     | Galéria – csövezés                    |
| `gallery-outdoor.jpg`    | Galéria – kültéri egység              |
| `gallery-indoor.jpg`     | Galéria – beltéri szerelés            |
| `gallery-multi.jpg`      | Galéria – multi rendszer              |
| `services-hero.jpg`      | Szolgáltatások szekció vizuál         |

> Ha egy kép hiányzik, a komponens automatikusan sötét fallback hátteret jelenít meg.

---

## Fájlstruktúra

```
.
├── src/
│   ├── App.tsx
│   ├── main.tsx
│   ├── styles/
│   │   └── global.css         ← EGYETLEN globális CSS
│   └── components/
│       ├── Header/Header.tsx
│       ├── Hero/Hero.tsx
│       ├── PainPoints/PainPoints.tsx
│       ├── Gallery/Gallery.tsx
│       ├── Services/Services.tsx
│       ├── Pricing/Pricing.tsx
│       ├── Process/Process.tsx
│       ├── Partners/Partners.tsx
│       ├── Reviews/Reviews.tsx
│       ├── ContactForm/ContactForm.tsx
│       └── Footer/Footer.tsx
├── backend/
│   └── submit.php             ← PHP form handler
├── schema.sql                 ← MySQL tábla definíció
├── index.html
├── vite.config.ts
├── tsconfig.json
└── package.json
```

---

## Akadálymentesség (WCAG 2.1)

- Skip-link a billentyűzetes navigációhoz
- Minden interaktív elem `aria-label` attribútummal rendelkezik
- Form mezők `aria-required`, `aria-invalid`, `aria-describedby` attribútumokkal
- Élő régiók (`role="alert"`, `aria-live="polite"`) a form visszajelzésekhez
- Kontraszt: gold (#D4AF37) fehér háttéren ≥ 4.5:1

---

## Kapcsolat

**Nexus Klíma – Varró István EV**  
📧 info@nexusklima.hu  
📞 +36 70 274 2138  
🌐 nexusklima.hu
