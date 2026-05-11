# D-06: Docker Compose

[![Open in GitHub Codespaces](https://github.com/codespaces/badge.svg)](https://codespaces.new?quickstart=1)

## NovaTech-Szenario
Die NovaTech-Plattform besteht mittlerweile aus API, Datenbank und weiteren Services. Jedes Mal alle Container einzeln zu starten ist fehleranfällig. Tom: "Wir brauchen Docker Compose, damit ein einziger Befehl die gesamte Plattform hochfährt." Markus (neuer Azubi) soll das als erstes Projekt umsetzen.

## Lernziele
- Docker Compose Syntax (docker-compose.yml) verstehen
- Multi-Container-Anwendungen definieren und starten
- Services, Volumes, Networks deklarativ konfigurieren
- Healthchecks und Depends-on nutzen
- Umgebungsvariablen mit .env-Dateien verwalten

## 🚀 Schnellstart mit GitHub Codespaces

1. Klicke auf **"Open in GitHub Codespaces"**
2. Docker Compose, Node.js und alle npm-Pakete werden automatisch installiert
3. Port-Forwarding für API (3000), PostgreSQL (5432), Web (8080)
4. Starte die Plattform: `cd aufgaben/novatech-platform && docker compose up -d`

### Was ist vorinstalliert?
- Docker Engine + Docker Compose v2
- Node.js 18 + npm-Dependencies
- VS Code Docker + ESLint + Live Server Extensions

## Aufgaben

### Aufgabe 1: docker-compose.yml vervollständigen
Öffne `aufgaben/novatech-platform/docker-compose.yml` und ergänze die TODO-Kommentare.

### Aufgabe 2: Plattform starten
```bash
cd aufgaben/novatech-platform
docker compose up -d
docker compose ps
docker compose logs -f
```

### Aufgabe 3: Healthchecks und .env
Erweitere die Konfiguration um Healthchecks und lagere sensible Daten in eine `.env`-Datei aus.

## Lösung
Die Musterlösungen findest du im Ordner `loesung/`.
