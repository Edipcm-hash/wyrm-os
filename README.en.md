# WYRM OS

[🇹🇷 Türkçe](README.tr.md) · **🇬🇧 English**

**Offline hacker simulation — Android and Windows.**

WYRM OS is a fictional operating-system experience: it boots like a real machine, drops you on a desktop with a terminal, and hands you contracts against imaginary companies and government systems. It is fully offline — no internet permission, no data collection.

![WYRM OS desktop](docs/screenshots/desktop.png)

📖 **[How to play — detailed guide](docs/HOW-TO-PLAY.md)**

## Features

- **23 missions, 3 acts, 3 endings** — the first ending you complete shapes the story
- **24 institution sites**: e-Government, bank, hospital, city hall, tax office, notary, insurance, logistics, telecom, utility… (IDOR, BOLA, SQLi, `.env`, `.git`, upload)
- **12 branches / 33 nodes** skill tree with attack + defense notes, **24 quizzes**
- **Trace system**: risk 100% → 30-second countdown; capture penalty
- **Defense mode**: your own PC gets attacked; `scan → patch` blue-team flow
- **IRC**: 5 NPCs, trust, alliances, alliance jobs, joint jobs
- **Rival AI** `razor`, **economy** (daily bills, hardware wear), **prestige**
- **Guide**: live "Next Step" card, first-run tour, achievements
- **Sound/haptics**, TR/EN, landscape, accessibility (keyboard, reduced motion)
- Android APK ~141 KB, zero permissions; Windows Setup/ZIP

| | |
|---|---|
| ![Skill tree](docs/screenshots/skills.png) | ![e-Government](docs/screenshots/gov-portal.png) |
| ![Trace](docs/screenshots/trace.png) | ![IRC](docs/screenshots/irc.png) |

### English screenshots

| | |
|---|---|
| ![English desktop](docs/screenshots/en-desktop.png) | ![English mission board](docs/screenshots/en-mail.png) |
| ![English skill tree](docs/screenshots/en-skills.png) | ![English e-Government](docs/screenshots/en-gov.png) |

## Download

Packages are on the **Releases** page.

| Platform | File |
|---|---|
| Android | `WYRM-OS-1.0.0-stable.apk` (signed) |
| Windows | `WYRM OS Setup 1.0.0.exe` |
| Windows (portable) | `WYRM-OS-1.0.0-stable-win64.zip` |

Android: allow unknown sources → install → open. Windows: run the Setup ("unknown publisher" warning is expected because it is unsigned).

First step: Terminal → `update`.

## Build from source

```
prototype/          the entire game (HTML/CSS/JS, no dependencies)
android/            Android shell (WebView, Gradle + AGP)
win/                Windows shell (Electron 33)
tools/              Playwright tests and screenshot tools
docs/               design and release documents
```

**Android**

```bash
cd android
# local.properties: sdk.dir=...  (WYRM_STORE_PASS / WYRM_KEY_PASS optional)
gradle assembleRelease
```

**Windows**

```bash
cd win
pnpm install
pnpm exec electron-builder --win --x64
```

## Tests

Playwright bots under `tools/`: `alpha_bot` (full 11-mission run), `fuzz_bot` (70 random commands), `test_v17…test_v20` (save migration, defense, Act II/III, endings).

## Legal / ethics

This project is **entirely fictional**. It never connects to real systems, never runs real attack tooling and makes no network requests. The goal is to teach hacking culture and defense thinking in a fun way. Unauthorized access to real systems is a crime.

## License

Code: MIT (see [LICENSE](LICENSE)). Game content, brand and text: all rights reserved; commercial distribution requires permission.

Privacy: [PRIVACY.en.md](PRIVACY.en.md) · [Türkçe](PRIVACY.md)
