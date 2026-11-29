# Libi Atelier

A phone-first stitching studio app (PWA) for Libi: customers, measurements with a body guide, orders, WhatsApp messages, sketch-to-AI designs, gallery and income. English and Malayalam.

Live: https://silvertechparts-code.github.io/libi-atelier/

- Everything runs in the browser, data is stored on the phone (IndexedDB), works offline.
- Optional free cloud backup with Supabase, optional free AI with a Google Gemini key. Setup in Malayalam: [SETUP-ml.md](SETUP-ml.md)
- No build tools. Edit `src/`, run `./build.sh`. It writes `index.html` at the root (this site) and `dist/index.html` (the Claude artifact version).
