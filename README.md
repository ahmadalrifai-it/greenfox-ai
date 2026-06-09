# GreenFox AI – Bäckerei-Prognose

Ein moderner KI-Prototyp (Next.js) für Bäckereien: tägliche Backempfehlungen,
weniger Ausschuss und Restverkauf – **alles auf Deutsch und durchgehend live (Echtzeit)**.

## Seiten

- `/` – Startseite
- `/login`, `/signup`, `/forgot-password` – Anmeldung
- `/dashboard` – **passt ohne Scrollen auf eine iPad-Seite**; zeigt den Mitarbeitern das Wichtigste auf einen Blick
- `/analytics` – Analysen (Genauigkeit, Nachfragemuster, Filialen)
- `/automation` – Automatisierter Restverkauf (live)

## Lokal starten (optional – Node.js erforderlich)

```bash
npm install
npm run dev
```

Dann <http://localhost:3000> öffnen.

> Hinweis: Falls der mitgelieferte Ordner `node_modules` unvollständig ist, ihn löschen und `npm install` neu ausführen.

---

## Als Webseite über GitHub + Vercel veröffentlichen

> **Wichtig zur Ordnerstruktur:** Das eigentliche Projekt ist **dieser** Ordner
> (der mit `package.json`, `app/`, `components/`). Lade **den Inhalt dieses Ordners**
> in dein GitHub-Repository – so liegt `package.json` direkt im Wurzelverzeichnis des Repos.
> Die äußeren Ordner sowie `__MACOSX` und `.DS_Store` stammen nur aus dem ZIP und werden nicht gebraucht.

### 1. GitHub-Repository anlegen

1. Auf <https://github.com/new> ein neues, leeres Repository erstellen (z. B. `greenfox-ai`).
2. Code hochladen – zwei Wege:

   **A) Per Weboberfläche (ohne Git/Node lokal):**
   - „uploading an existing file" wählen und **alle Dateien aus diesem Ordner** hineinziehen
     (`app/`, `components/`, `lib/`, `public/`, `package.json`, `next.config.mjs`,
     `tailwind.config.ts`, `tsconfig.json`, `postcss.config.mjs`, `.gitignore`, `README.md`).
   - **Nicht** mit hochladen: `node_modules/`, `.next/`, `.npm-cache/`, `__MACOSX/`, `.DS_Store`
     (die `.gitignore` schließt sie ohnehin aus).

   **B) Per Git (falls installiert):**
   ```bash
   git init
   git add .
   git commit -m "GreenFox AI – erste Version"
   git branch -M main
   git remote add origin https://github.com/<DEIN-NAME>/greenfox-ai.git
   git push -u origin main
   ```

### 2. Auf Vercel deployen

1. Auf <https://vercel.com> mit dem GitHub-Konto anmelden.
2. **Add New… → Project** und das Repository `greenfox-ai` importieren.
3. Vercel erkennt **Next.js** automatisch. Einstellungen so lassen:
   - Framework Preset: **Next.js**
   - Build Command: `next build` (Standard)
   - Output: automatisch
   - **Root Directory:** muss der Ordner mit `package.json` sein. Falls du den
     Inhalt dieses Ordners ins Repo-Wurzelverzeichnis gelegt hast, einfach so lassen.
     Liegt das Projekt in einem Unterordner, dort „Edit" klicken und den Unterordner wählen.
4. **Deploy** klicken.

Nach ein bis zwei Minuten ist die Seite unter einer `*.vercel.app`-Adresse live.
Jeder weitere `git push` (bzw. Datei-Upload) auf `main` löst automatisch ein neues Deployment aus.
Eine eigene Domain kannst du später unter **Project → Settings → Domains** hinzufügen.

## Logo austauschen

Das Logo liegt unter `public/logo.png`. Zum Ändern einfach diese Datei durch ein
neues Bild gleichen Namens ersetzen.

## Technik

Next.js 14 (App Router) · React 18 · TypeScript · Tailwind CSS · framer-motion · Recharts · lucide-react
