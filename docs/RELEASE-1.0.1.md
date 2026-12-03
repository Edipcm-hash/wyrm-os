# WYRM OS 1.0.1 — Full English

**EN:** Complete English coverage for the in-game text, plus the Turkish original.
**TR:** Oyun içi tüm metinler için tam İngilizce kapsam; Türkçe özgün hâli korunur.

## What changed

- Added a runtime translation layer (`i18n.trmap.js`, `i18n.trmap2.js`, `i18n.content.js`, `i18n.runtime.js`).
- Translated: missions (titles, briefs, step labels), 24 institution sites (login pages, admin panels, `<pre>` evidence blocks), skill tree (branches, nodes, attack/defense notes), quizzes, IRC (roles, perks, lines, hints, jobs), defense mode, economy, prestige, guide, mission log, map, terminal output, toasts, buttons and placeholders.
- Language switch: **Settings → language** (reloads with `wyrm.lang`).
- Audit: **0 Turkish-character text** across 58 site pages, all 17 apps and the audited terminal commands.

## Files

| Platform | File | Size |
|---|---|---|
| Android | `WYRM-OS-1.0.1-en.apk` | 178.6 KB |
| Android | `WYRM-OS-1.0.1-en.aab` | ~179 KB |
| Windows | `WYRM OS Setup 1.0.1.exe` | 71.1 MB |
| Windows (portable) | `WYRM-OS-1.0.1-en-win64.zip` | 113.2 MB |

SHA-256:

```
APK   : 95F10DC0A6D48EA3BCD8EDD3726D3E67828A972E6EDC7D7129F732742BF3F5FB
SETUP : FBA6A789B7F7A631632D505F4EF6A6DA4E5F55D7F09F9532CF7BEB121F41C4BC
ZIP   : 599BEDA467518B21773B37641E7E9C6200D00BB26665C2ABECB827BA82C4771A
```

## Verification

- Android 36 emulator: installed and launched.
- Windows `--smoke`: desktop loads, title **WYRM OS 2.4 — Red Age**, no console errors.
- Translation audit scripts: `tools/audit_en.mjs`, `tools/_audit_sites.mjs`, `tools/_collect_residual.mjs`.

## Notes

- Translations are machine-assisted; a few sentences may read awkwardly.
- Proper nouns (kurye, s0bek, razor, Coretek) are kept.
- TR mode is unchanged.
