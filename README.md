# Notenmanager

Notenmanager für das bayerische Gymnasium, als einzelne Webseite (`index.html`). Sie wird über Firebase Hosting ausgeliefert (https://notenmanager-eabe2.web.app), bis zum Umzug zusätzlich über GitHub Pages. Unter Optionen umschaltbar:

- Oberstufe (G9, Qualifikationsphase, Punkte 0 bis 15, Abitur)
- Unter- und Mittelstufe (Klasse 5 bis 11, Noten 1 bis 6, Rechnung nach § 28 GSO, Vorrücken nach §§ 30 bis 33 GSO)

- Anmeldung mit 12-stelligen Codes, die Noten werden im Browser mit dem Code verschlüsselt (AES-GCM, Schlüssel per PBKDF2).
- Speicherung: verschlüsselt im Browser und in Firebase Firestore (Sync über Geräte).
- Die Codeliste kann nur das Admin-Konto (Firebase Authentication) ändern. Die Regeln dafür stehen in `firestore.rules` und werden in der Firebase-Konsole unter Firestore → Regeln eingefügt.

Anmeldecodes gehören nie in dieses Repository.

## App auf dem Handy

Die Seite ist eine installierbare Web-App (`manifest.webmanifest`, Symbole in `icons/`, Service Worker `sw.js`).
Die Seite selbst wird immer zuerst aus dem Netz geladen, damit Updates sofort ankommen; ohne Verbindung startet die zuletzt geladene Fassung.
Anfragen an Firestore und Firebase Auth laufen nicht über den Service Worker. Bei grundlegenden Änderungen an `sw.js` die Konstante `VERSION` erhöhen.

## Beta-Version (`beta/`)

Unter https://henningneo.github.io/Notenmanager/beta/ läuft eine Testversion für größere Umbauten. Der Modus Unter- und Mittelstufe ist seit 21.11.2026 in der normalen Version.

- Anmeldung mit denselben Codes, aber eigene Testdaten: eigenes Firestore-Dokument (`nm/` + Prüfsumme von `nm-doc-beta:` + Code) und eigene Schlüssel im Browser-Speicher (`notenmanager-beta-…`). Die normale Version wird nicht verändert.
- Eigener Service Worker (`beta/sw.js`, Cache `nmbeta-v…`). Der Service Worker der normalen Version lässt `/beta/` in Ruhe.
- Die Codeliste ist geteilt: Änderungen im Admin-Bereich der Beta gelten auch für die normale Version.

## Firebase Hosting

- `firebase.json` und `.firebaserc` legen fest, was hochgeladen wird (ohne README, Regeln, `weiterleitung/`, versteckte Dateien und `.txt`).
- `.github/workflows/firebase-hosting.yml` veröffentlicht bei jedem Push nach `main` automatisch. Dafür muss das Repo-Secret `FIREBASE_SERVICE_ACCOUNT` gesetzt sein (JSON-Schlüssel eines Dienstkontos mit den Rollen „Firebase Hosting Admin“ und „API Keys Viewer“). Ohne Secret wird der Schritt übersprungen.

## Alte Adresse (GitHub Pages)

`weiterleitung/` enthält die Seiten, die nach dem Umzug unter https://henningneo.github.io/Notenmanager/ liegen: Sie leiten auf die neue Adresse weiter (die Beta auf `/beta/`) und ersetzen die alten Service Worker durch einen, der sich selbst abmeldet. Veröffentlicht wird das von Hand über den Workflow „Pages-Weiterleitung“, nachdem unter Settings → Pages als Quelle „GitHub Actions“ gewählt wurde.
