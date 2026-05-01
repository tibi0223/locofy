# GitHub Pages – telepítés és „fehér oldal”

## Fontos megjegyzés

Ha az **Actions fülön a „Deploy to GitHub Pages” zöld (success)** is, ettől az **élő `github.io` oldal nem biztos hogy frissül**.

A böngészett URL akkor sem jó, ha a **Settings → Pages** forrása **„Deploy from a branch”** és például **`/ (root)`**. Ilyenkor a **`main` gyökerében lévő** [`index.html`](index.html) megy fel, benne `/src/main.tsx` → böngészőben **404** és fehér lap.

Győződj meg róla, hogy az **Artifacts alapú** publikáció **összekapcsolt** a Pagesszel (lásd lentebb).

---

## A) Kötelező: GitHub Pages forrása = GitHub Actions (ajánlott)

Ez a repó [.github/workflows/deploy-pages.yml](.github/workflows/deploy-pages.yml) fájlja szerint **`dist/`** mappát publikál.

1. Repo **Settings** → **Pages**.
2. **Build and deployment** → **Source**: válaszd ki a **GitHub Actions** opciót.  
   - **Ne** maradjon *Deploy from a branch* `/ (root)` vagy `/docs`.
3. Mentsük a beállítást.
4. **Actions** → **Deploy to GitHub Pages** → **Run workflow** (újrafuttatás), vagy bármilyen **`main`** push újraindítja.
5. Várjunk 1–2 percet, majd próbáljuk: [`https://tibi0223.github.io/ezvan/`](https://tibi0223.github.io/ezvan/).

### Forrásnézet ellenőrzés

- **Rossz** (nem a build): `<script … src="/src/main.tsx"></script>`
- **Jó**: `<script … src="./assets/index-…..js"></script>` (relative path a `vite.base: './'` miatt).

---

## B) Fallback: csak Branch deploy („Deploy from a branch”)

Ha **nem** szeretnéd Actions forrást (pl. zárolt tenant), válaszd a **kézi indulású fallback** workflow-t:

1. **Actions** → **Fallback: Publish dist → gh-pages branch** → **Run workflow**.
2. **Settings** → **Pages**: Source → **Deploy from a branch** → Branch: **`gh-pages`**, Folder: **`/ (root)`**.

Ekkor az oldal nem a **`main`** gyökérből, hanem egy megtisztított **`gh-pages`** ágból épül fel (mindig `dist/` tartalom).

**Ne állítsd egyszerre** „Actions artefakt + Branch root” kombinációra úgy, hogy közben a **`main`** gyökérben lévő fejlesztői [`index.html`](index.html) is publikálnám – ez újra **`main.tsx` 404**.

---

## Hibakeresési táblázat

| Jelenség | Valószínű ok |
|----------|----------------|
| Konzolon `main.tsx` 404 | Pages a **repó gyökerére** állítva, nem `dist`/artefakt. |
| Workflow zöld, de `main.tsx` látszik továbbra is | Pages **nem** Actions forrása; Artefakt készült, az oldal nem onnan él. |
| `ezvan/` 404 a hálózati fülön | Vegyes base / rossz path; ennél a projektnél a build **`base: './'`**. |

---

## Kapcsolt fájlok

- [.github/workflows/deploy-pages.yml](.github/workflows/deploy-pages.yml) — fő (push → `dist` artefakt)
- [.github/workflows/deploy-gh-pages-branch.yml](.github/workflows/deploy-gh-pages-branch.yml) — opcionális fallback (`workflow_dispatch`)
