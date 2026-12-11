<p align="center"><img src="docs/screenshots/brand-v5.png" width="130" alt="WYRM sigil"></p>

# WYRM OS

[🇹🇷 Türkçe](README.tr.md) · **🇬🇧 English**

**Offline hacker simulation — Android and Windows.**

WYRM OS is a fictional operating-system experience: it boots like a real machine, drops you on a desktop with a terminal, and hands you contracts against imaginary companies and government systems. It is fully offline — no internet permission, no data collection.

![WYRM OS boot](docs/screenshots/auth-v5.png)

📖 **[How to play — detailed guide](docs/HOW-TO-PLAY.md)**

## 6.0 — Depth

- **Operation 2.0**: 9 operations, 3 approaches, deterministic checks.
- **60 storylets**, 3 branch points across 12 chapters.
- District control, crew assignment, court, antagonist profile.
- Save v6, full TR/EN.

## 5.0 — Night Zero

- **Cold open**: 03:33, a photo of your desk, 72 hours.
- **12 episodes**, 3 acts, 3 endings (remember/erase/takeover).
- **Crew**: LYRA, RIVET, VERA; loyalty and betrayal.
- **Choice**: intel → approach → trial → consequence.

## 4.0 — Red City

- **Living city**: 6 districts, 40 companies, 120 NPCs; daily patches/stocks/outages.
- **NPC 2.0**: 10 rival WYRMs, memory, relations, factions, 6 arcs.
- **Base 2.0**: 6×4 grid, power, rooms, raids.
- **Economy 3.0**: stocks, auction, 5-stage heist.
- **Dark web**: VPN, onion, forum, market.
- **Script + 0-day**: WYRM Script engine, mod loader.
- **43 missions, 5 endings**, seasons + NG+ ghost, Save v5.

## 3.0 — Living Network (base)

- **Rival WYRMs**: 3 NPC nodes; hack, steal files, plant backdoors, form alliances; browse their remote desktop; rivals fight each other.
- **Browser 3.0**: tabs, search engine, `view-source:`, CAPTCHA-protected logins.
- **Manual mode**: paste blocked, hint-only guide, command mastery, notebook.
- **Empire**: Wi-Fi exposure, cargo deliveries, phishing builder, hideout + freelancers, ranks/licenses.
- **Economy**: bank vault, daily bills, hardware wear, WRC mining.
- **Private server**: secret file storage, coin mining.
- **Contract modifiers**: silent / fast / destructive.
- **Asynchronous hideout raids** with defense-mode integration.

## Features

- **23 missions, 3 acts, 3 endings** — the first ending you finish shapes the story
- **24 institution sites**: e-Government, bank, hospital, city hall, tax office, notary, insurance, logistics, telecom, utility… (IDOR, BOLA, SQLi, `.env`, `.git`, upload)
- **12 branches / 33 nodes** skill tree with attack + defense notes, **24 quizzes**
- **Trace system**: risk 100% → 30-second countdown; capture penalty
- **Defense mode**: your own PC gets attacked; `scan → patch` blue-team flow
- **IRC**: 5 NPCs, trust, alliances, alliance jobs, joint jobs
- **Rival AI** `razor`, **prestige**, **bank**, **private server**
- **Guide**: live "Next Step" card, first-run tour, achievements
- **Sound/haptics**, TR/EN, landscape, accessibility
- Android APK ~199 KB, zero permissions; Windows Setup/ZIP

## Screenshots

| | |
|---|---|
| ![Desktop](docs/screenshots/desktop-v5.png) | ![Login](docs/screenshots/auth-v5.png) |
| ![Night Zero](docs/screenshots/v5-story-v5.png) | ![Red City](docs/screenshots/city-global.png) |
| ![Dark Web](docs/screenshots/dark-global.png) | ![Base 2.0](docs/screenshots/base-global.png) |

## Download

Packages are on the **Releases** page.

| Platform | File |
|---|---|
| Android | `WYRM-OS-6.0.1.apk` (signed) |
| Android (Play) | `WYRM-OS-6.0.1.aab` |
| Windows | `WYRM OS Setup 6.0.1.exe` |
| Windows (portable) | `WYRM-OS-6.0.1-win64.zip` |

Android: allow unknown sources → install → open. Windows: run the Setup ("unknown publisher" warning is expected because it is unsigned).

First step: Terminal → `update`.

## Build from source

```
prototype/   the entire game (HTML/CSS/JS, no dependencies)
android/     Android shell (WebView, Gradle + AGP)
win/         Windows shell (Electron 33)
tools/       Playwright tests
docs/        design, release and how-to-play documents
```

```bash
cd android && gradle assembleRelease
cd win && pnpm install && pnpm exec electron-builder --win --x64
```

## Tests

`alpha_bot` 11/11 · `fuzz_bot` 0 invariants · `test_30`, `test_alpha2/4/5`, `test_beta1` · Android 36 device test · Windows `--smoke`.

## Legal / ethics

This project is **entirely fictional**. It never connects to real systems, never runs real attack tooling and makes no network requests. The goal is to teach hacking culture and defense thinking in a fun way.

## License

Code: MIT ([LICENSE](LICENSE)). Game content, brand and text: all rights reserved.

Privacy: [PRIVACY.en.md](PRIVACY.en.md) · [Türkçe](PRIVACY.md)
