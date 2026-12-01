# Kampagnenkarte – Einrichtung und Pflege

## Inhalt
- `index.html` – die komplette Website (HTML/CSS/JS)
- `data.js` – Startdaten (Fraktionen, Sektoren, Planeten, Spieler); Inhalt nach `window.DATA=` ist normales JSON
- `assets/map.webp` – Kartenbild · `assets/icons/*.webp` – Fraktionssymbole
- `worker/worker.js` – Cloudflare Worker (Passwortprüfung und Speichern)

## 1. Karte und Symbole austauschen
- Neue Karte als `assets/map.webp` ersetzen (oder anderen Dateinamen unter `"map"."image"` in `data.js` eintragen).
- Die aktuelle Karte enthält **eingebrannte Symbole**. Sobald du die Version ohne Symbole hast, einfach die Datei ersetzen. Die Website legt die Symbole selbst darüber.
- Stehen Planetennamen nicht im Bild, in `data.js` `"showLabels": true` setzen, dann schreibt die Seite die Namen.
- Symbole: `assets/icons/protektoren.webp`, `verheerer.webp`, `kriegstreiber.webp` ersetzen (am besten SVG/PNG, Name in `data.js` anpassen).
- Planetenpositionen: `x`/`y` in `data.js` (Prozent von Bildbreite/-höhe). Bei neuer Karte ggf. nachjustieren.

## 2. Website veröffentlichen
Den Ordner auf GitHub Pages, Cloudflare Pages oder Netlify hochladen. Ohne Worker ist die Seite ein reiner Lese-Viewer (Daten aus `data.js`).

## 3. Admin-Funktion (Cloudflare Worker, kostenlos)
1. Kostenloses Cloudflare-Konto anlegen → Workers & Pages → *Create Worker*, Code aus `worker/worker.js` einfügen.
2. Workers → KV → Namespace anlegen, im Worker unter *Settings → Bindings* als **KV** binden (Variable heißt `KV`).
3. Passwort hinterlegen: entweder unter *Settings → Variables and Secrets* ein **Secret** `ADMIN_PASSWORD` anlegen, oder im KV-Namespace einen Eintrag mit Schlüssel `ADMIN_PASSWORD` und dem Passwort als Wert (nicht in Code oder Repo schreiben). Optional `ALLOWED_ORIGIN` = Adresse deiner Seite.
4. Worker-URL (z. B. `https://kampagne.name.workers.dev`) in `index.html` bei `const API=""` eintragen und die Seite neu hochladen.
5. Auf der Seite unten „Admin“ klicken, Passwort eingeben → Bearbeitungsmodus. Änderungen mit **Speichern** übernehmen, sie sind dann für alle sichtbar.

Bearbeitbar: Besitzer/Stärke, Eigenschaften, Verlauf inkl. Bilder, Spieler, Sektor-Bonus. Planeten und Sektoren selbst (Namen, Positionen) sind fix (nur in `data.js`).
Passwort ändern: Secret im Worker neu setzen.

## Hinweis
Die Lese-Daten kommen vom Worker, sobald dort gespeichert wurde. Danach hat `data.js` nur noch Startwert-Funktion.

## Backup und Wiederherstellen
- **Backup:** Als Admin angemeldet unten in der Leiste auf **Backup herunterladen** klicken. Es wird eine Datei `data-backup_JJJJ-MM-TT_HHMM.js` gespeichert (gleiches Format wie `data.js`). Bilder aus dem Verlauf sind nur als Link enthalten, nicht die Bilddateien selbst.
- **Wiederherstellen:**
  1. Backup-Datei in `data.js` umbenennen und die alte `data.js` ersetzen (Website neu hochladen).
  2. In Cloudflare unter *Storage & Databases → KV → Namespace* den Eintrag `data` löschen. Die Seite lädt dann die Daten aus `data.js`.
  3. Als Admin anmelden und **Speichern** klicken, damit die Daten wieder im Worker liegen.

## Passwortschutz für Besucher
- Die Seite zeigt zuerst eine Passwortabfrage. Das Passwort liegt im Worker als Secret **oder** KV-Eintrag `GENERAL_PASSWORD` (das Admin-Passwort funktioniert dort ebenfalls).
- Nach der Anmeldung bekommt der Browser ein Zugangs-Token (optional „auf diesem Gerät angemeldet bleiben“). Daten (`/data`) und Bilder (`/img/…`) gibt der Worker nur mit gültigem Token heraus.
- **Passwort ändern:** `GENERAL_PASSWORD` neu setzen → alle Geräte müssen sich neu anmelden.
- `data.js` enthält nur noch die Karteneinstellungen, keine Spielerdaten. Alle Kampagnendaten liegen im Worker (Backup über „Backup herunterladen“ im Admin-Modus).
- Öffentlich bleiben nur Seitencode, Kartenbild und Icons. Suchmaschinen werden per `noindex` und `robots.txt` ausgeschlossen.
