# NAMENLOS / NAMELESS — GitHub Pages Site

Statische, zweisprachige (DE/EN), DSGVO-sparsame Projektseite, Datenschutzerklärung und Impressum für die Android-App **NAMENLOS** (*EN: NAMELESS*, `io.github.sbstncls_indie.nameless`).

- **Live-URL:** `https://sbstncls-indie.github.io/nameless-ghp/`
- **Datenschutzerklärung:** `https://sbstncls-indie.github.io/nameless-ghp/privacy.html`
- **Impressum & Kontakt:** `https://sbstncls-indie.github.io/nameless-ghp/impressum.html`
- **App-Code-Repo:** `https://github.com/sbstncls-indie/nameless`

## Struktur

- `index.html` — Zweisprachige Landingpage (DE/EN) im Dark-Storybook-Design
- `privacy.html` — DSGVO- & Google-Play-konforme Datenschutzerklärung (DE/EN)
- `impressum.html` — Impressum & Support-Kontakt (DE/EN)
- `styles.css` — Mobile-first Styling ohne externe Fonts oder Tracker
- `lang.js` — Cookie- und speicherfreier Sprachumschalter (`?lang=de` / `?lang=en`)
- `app-ads.txt` — Referenzkopie für AdMob (siehe Hinweis unten!)
- `.nojekyll` & `.github/workflows/pages.yml` — GitHub-Pages-Deployment ohne Build-Bloat

## WICHTIG: `app-ads.txt` im Domain-Root hosten

AdMob crawlt **ausschließlich** das Root-Verzeichnis der Developer-Domain:
`https://sbstncls-indie.github.io/app-ads.txt` — **nicht** `https://sbstncls-indie.github.io/nameless-ghp/app-ads.txt`!

Die `app-ads.txt` in diesem Repo dient nur als Referenz. So richtest du die echte `app-ads.txt` in 3 Schritten ein:

1. **Root-Repo anlegen:** Erstelle ein öffentliches GitHub-Repository mit dem exakten Namen `sbstncls-indie/sbstncls-indie.github.io`.
2. **`app-ads.txt` hineinlegen:** Kopiere die Datei `app-ads.txt` (Inhalt vorab im AdMob-Dashboard unter *Apps → app-ads.txt* gegenprüfen) direkt ins Root-Verzeichnis des Repos `sbstncls-indie.github.io` und aktiviere GitHub Pages für den Branch `main` (Root `/`).
3. **Erreichbarkeit & Developer-Website prüfen:** Prüfe im Browser, dass `https://sbstncls-indie.github.io/app-ads.txt` exakt die Zeile `google.com, pub-4830233098516840, DIRECT, f08c47fec0942fa0` mit HTTP 200 liefert, und trage `https://sbstncls-indie.github.io/nameless-ghp/` als Entwickler-Website im Google-Play-Store-Eintrag ein (AdMob leitet daraus die Root-Domain `sbstncls-indie.github.io` ab).

## Go-Live-Checkliste

- [ ] Alle `TODO`-Platzhalter in `privacy.html` und `impressum.html` durch echten Namen, ladungsfähige Anschrift und Support-E-Mail ersetzen.
- [ ] In `index.html` nach Store-Veröffentlichung den Google-Play-Platzhalter durch den echten Store-Link (`https://play.google.com/store/apps/details?id=io.github.sbstncls_indie.nameless`) ersetzen.
- [ ] GitHub Pages in den Repo-Einstellungen aktivieren (*Settings → Pages → Source: GitHub Actions* oder *Deploy from a branch: main / root*).
- [ ] `app-ads.txt` im Root-Repo `sbstncls-indie/sbstncls-indie.github.io` veröffentlichen und im AdMob-Dashboard verifizieren.
