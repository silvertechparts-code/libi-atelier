/* ---------- install as an app (hosted site only) ---------- */
Object.assign(T.en, { instTitle: "Install Libi Atelier", instSub: "Opens like a real app, full screen, works offline.", instBtn: "Install",
  instHintAndroid: "Tap the ⋮ menu at the top right, then “Install app” or “Add to Home screen”.", instHintIos: "iPhone: tap the Share icon, then “Add to Home Screen”.", iosS1: "Tap the Share icon. In Chrome it is in the address bar at the top (square with an arrow). In Safari it is at the bottom.", iosS2: "Scroll down the list and tap “Add to Home Screen”.", iosS3: "Keep “Open as Web App” switched on, then tap “Add”.", iosS4: "Open Libi from the new icon on the home screen. It opens full screen, without the address bar.", instDone: "Installed. Open Libi from your home screen.", instHow: "How?", instHelpT: "Install on your phone",
  instS1: "Open this link in the Chrome app itself. If it opened inside WhatsApp, tap ⋮ at the top and choose “Open in Chrome”.",
  instS2: "In Chrome, tap ⋮ (top right) and then “Install app”. If you only see “Add to Home screen”, tap that and then “Install”.",
  instS3: "Xiaomi, Redmi, Oppo, Vivo, Realme: open phone Settings → Apps → Chrome → Other permissions, and allow “Home screen shortcuts”. Then try again.",
  instS4: "If an old Libi shortcut is on the home screen, remove it first, then install again." });
Object.assign(T.ml, { instTitle: "Libi Atelier ഇൻസ്റ്റാൾ ചെയ്യൂ", instSub: "ഒരു സാധാരണ app പോലെ full screen-ൽ തുറക്കും, net ഇല്ലാതെയും പ്രവർത്തിക്കും.", instBtn: "ഇൻസ്റ്റാൾ",
  instHintAndroid: "മുകളിൽ വലതുവശത്തെ ⋮ menu തൊട്ട്, “Install app” അല്ലെങ്കിൽ “Add to Home screen” അമർത്തുക.", instHintIos: "iPhone: Share icon തൊട്ട് “Add to Home Screen” അമർത്തുക.", iosS1: "Share icon തൊടുക. Chrome-ൽ അത് മുകളിൽ address bar-ന്റെ ഉള്ളിലാണ് (അമ്പടയാളമുള്ള ചതുരം). Safari-യിൽ താഴെയാണ്.", iosS2: "താഴേക്ക് scroll ചെയ്ത് “Add to Home Screen” അമർത്തുക.", iosS3: "“Open as Web App” ഓൺ ആയിത്തന്നെ വെച്ച് “Add” അമർത്തുക.", iosS4: "Home screen-ലെ പുതിയ Libi icon-ൽ നിന്ന് തുറക്കുക. Address bar ഇല്ലാതെ full screen-ൽ തുറക്കും.", instDone: "ഇൻസ്റ്റാൾ ആയി. Home screen-ലെ Libi icon തൊട്ട് തുറക്കൂ.", instHow: "എങ്ങനെ?", instHelpT: "ഫോണിൽ ഇൻസ്റ്റാൾ ചെയ്യാൻ",
  instS1: "ഈ link Chrome app-ൽ തന്നെ തുറക്കുക. WhatsApp-ന്റെ ഉള്ളിലാണ് തുറന്നതെങ്കിൽ മുകളിലെ ⋮ തൊട്ട് “Open in Chrome” അമർത്തുക.",
  instS2: "Chrome-ൽ മുകളിൽ വലത്തെ ⋮ തൊട്ട് “Install app” അമർത്തുക. “Add to Home screen” മാത്രമേ ഉള്ളൂവെങ്കിൽ അത് അമർത്തി “Install” തിരഞ്ഞെടുക്കുക.",
  instS3: "Xiaomi, Redmi, Oppo, Vivo, Realme ഫോൺ ആണെങ്കിൽ: ഫോൺ Settings → Apps → Chrome → Other permissions → “Home screen shortcuts” അനുവദിക്കുക. എന്നിട്ട് വീണ്ടും ശ്രമിക്കുക.",
  instS4: "പഴയ Libi shortcut home screen-ൽ ഉണ്ടെങ്കിൽ ആദ്യം അത് remove ചെയ്യുക, എന്നിട്ട് വീണ്ടും install ചെയ്യുക." });

const Install = {
  evt: null,
  standalone: () => matchMedia("(display-mode: standalone)").matches || matchMedia("(display-mode: minimal-ui)").matches || navigator.standalone === true,
  snoozed() { try { return Date.now() < +(localStorage.getItem("libi-inst-snooze") || 0); } catch { return false; } },
  snooze() { try { localStorage.setItem("libi-inst-snooze", String(Date.now() + 2 * 864e5)); } catch {} },
  hide() { const el = document.getElementById("instBar"); if (el) { el.classList.add("out"); setTimeout(() => el.remove(), 350); } },
  show(mode) {
    if (this.standalone() || this.snoozed() || document.getElementById("instBar")) return;
    const ios = /iphone|ipad|ipod/i.test(navigator.userAgent);
    const hint = mode === "prompt" ? t("instSub") : ios ? t("instHintIos") : t("instHintAndroid");
    const d = document.createElement("div"); d.id = "instBar"; d.className = "instbar glass"; d.setAttribute("role", "dialog");
    d.innerHTML = `<img src="icon-192.png" alt="" width="48" height="48"><div class="it"><b>${esc(t("instTitle"))}</b><span>${esc(hint)}</span></div>
      ${mode === "prompt" ? `<button class="btn" data-inst="go">${esc(t("instBtn"))}</button>` : `<button class="btn" data-inst="help">${esc(t("instHow"))}</button>`}<button class="ix" data-inst="x" aria-label="Close">${ICON.x || "×"}</button>`;
    d.addEventListener("click", async (e) => {
      const b = e.target.closest("[data-inst]"); if (!b) return;
      if (b.dataset.inst === "x") { this.snooze(); this.hide(); return; }
      if (b.dataset.inst === "help") { this.help(); return; }
      if (!this.evt) return; this.evt.prompt(); const r = await this.evt.userChoice.catch(() => ({})); this.evt = null;
      if (r.outcome !== "accepted") this.snooze(); this.hide();
      if (r.outcome === "accepted") setTimeout(() => { if (!this.known()) this.help(); }, 12000);
    });
    document.body.appendChild(d);
  },
  help() { const ios = /iphone|ipad|ipod/i.test(navigator.userAgent); sheet(`<h3>${esc(t("instHelpT"))}</h3><ol class="insthelp">${(ios ? ["iosS1", "iosS2", "iosS3", "iosS4"] : ["instS1", "instS2", "instS3", "instS4"]).map((k) => `<li>${esc(t(k))}</li>`).join("")}</ol>`); },
  mark() { try { localStorage.setItem("libi-installed", "1"); } catch {} },
  known() { try { return localStorage.getItem("libi-installed") === "1"; } catch { return false; } },
  init() {
    if (this.standalone()) { this.mark(); return; }
    if (window.claude || location.protocol !== "https:" && location.hostname !== "localhost") return;
    window.addEventListener("beforeinstallprompt", (e) => { e.preventDefault(); this.evt = e; try { localStorage.removeItem("libi-installed"); } catch {} this.hide(); setTimeout(() => this.show("prompt"), 400); });
    window.addEventListener("appinstalled", () => { this.evt = null; this.mark(); this.hide(); toast(t("instDone")); });
    // If Chrome does not offer its prompt (already installed elsewhere, other browser, iPhone), show how to do it by hand
    setTimeout(() => { if (!this.evt && !this.standalone() && !this.known()) this.show("hint"); }, 6000);
  },
};
Install.init();
