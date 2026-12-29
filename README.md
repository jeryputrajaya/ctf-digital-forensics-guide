# Berkas Investigasi — CTF Digital Forensics Cheatsheet

[![Tests](https://github.com/jeryputrajaya/ctf-digital-forensics-guide/actions/workflows/test.yml/badge.svg)](https://github.com/jeryputrajaya/ctf-digital-forensics-guide/actions/workflows/test.yml)

A searchable, copy-ready reference for Capture The Flag (CTF) digital forensics challenges: **226 terminal commands** organized into six investigation stages, a guided workflow for 15 file types, and a step-by-step methodology checklist. The interface is **bilingual (English/Indonesian)** with an EN/ID toggle in the top bar — English by default, choice persisted — written for CTF players learning forensic investigation on Kali Linux.

**Live demo:** https://jeryputrajaya.github.io/ctf-digital-forensics-guide/

## Features

- **226 copy-ready commands** — one click copies the exact command, prompt symbol stripped.
- **Instant search** — filter 41 tool cards by keyword, tool name, or technique; press `/` or `Ctrl+K` to focus search, `Escape` to clear.
- **Six investigation stages** — from file identification to system artifacts (below).
- **File-type decision flows** — pick PNG, JPEG, PCAP, APK, memory dump, and 10 more; each gives an ordered command flow with fallbacks when the first approach finds nothing.
- **Methodology checklist** — a five-step standard workflow whose progress persists in the browser.
- **Bilingual EN/ID** — full English and Indonesian interface, search matches both languages, terminal commands unchanged.
- **Dark/light theme** — follows the system preference, toggle persisted.
- **Accessible and responsive** — semantic HTML, ARIA labels and live search status, visible focus, reduced-motion support, mobile navigation.

## Investigation stages

1. **File Identification, Hex Structure, Metadata & Timestamps** — magic bytes, chunk integrity, MACB times.
2. **Strings, Filtering, OCR & Layered Decoding** — strings, grep pipelines, base64/hex/XOR decoding.
3. **Steganography (Image, Pixel Layers & Audio)** — zsteg, steghide, spectrograms.
4. **File Carving, Embedded Extraction & Archive Repair** — binwalk, foremost, zip repair.
5. **Locked Archives, Network (PCAP), Disk Images & Memory Dumps** — tshark, Sleuth Kit, Volatility.
6. **System Artifacts, Git Repositories, Databases & Logs** — browser, registry, git history, sqlite.

Plus the **file-type guide** (15 types) and the **standard workflow** checklist.

## Internationalization

English is the default language; the EN/ID toggle in the top bar switches the whole interface and persists the choice in `localStorage`. Every translatable content block in `index.html` carries a `data-i18n="<key>"` attribute, and `js/i18n.js` maps each key to its full innerHTML in both languages; attribute and runtime strings (navigation, search status, theme/copy labels) use `data-i18n-attr` and a UI-string table in the same module. Terminal commands inside `<code>`/`<pre>` are never translated, and search indexes card text in both languages so queries match whichever language is active.

## Tech

Plain HTML, CSS, and modular vanilla JavaScript (ES modules) — no framework, no build step, no dependencies. Content is static and works fully offline after first load except for web fonts.

## Project structure

```text
index.html              Semantic page with all guide content
css/styles.css          Theme, layout, components, responsive rules
js/main.js              Entry point wiring the modules together
js/search.js            Search filter (pure matching logic + DOM wiring)
js/navigation.js        Sidebar/tabstrip navigation, file-type pills
js/copy.js              Delegated copy-to-clipboard for all commands
js/theme.js             Dark/light theme toggle with persistence
js/i18n.js              EN/ID translations (data-i18n blocks + UI strings) and language toggle
js/checklist.js         Methodology checklist with localStorage persistence
tests/guide.test.mjs    Content-preservation and search-logic tests
assets/logo.png         Site logo
```

## Run locally

```bash
git clone https://github.com/jeryputrajaya/ctf-digital-forensics-guide.git
cd ctf-digital-forensics-guide
python3 -m http.server 8000
# open http://localhost:8000
```

A local server is recommended because the JavaScript uses ES modules.

## Tests

```bash
node --test tests/guide.test.mjs
```

The suite verifies that all six stages, the 15 file-type flows, the methodology checklist, and all 226 commands are present, that no inline event handlers remain, that search matching behaves correctly, and that every translatable block has complete English and Indonesian text with terminal commands unchanged. GitHub Actions runs the same suite on every push and pull request.

## Author

**Jery Putra Jaya** — Informatics Engineering student at Universitas Bengkulu, Web3 builder exploring smart contract security and cybersecurity.

- GitHub: [@jeryputrajaya](https://github.com/jeryputrajaya)
- LinkedIn: [jeryputrajaya](https://www.linkedin.com/in/jeryputrajaya/)

> Commands are documented for CTF competitions and authorized forensic practice. Only investigate files and systems you own or have explicit permission to examine.
