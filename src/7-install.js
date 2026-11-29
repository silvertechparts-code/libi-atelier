/* ---------- install as an app (hosted site only) ---------- */
Object.assign(T.en, { instTitle: "Install Libi Atelier", instSub: "Opens like a real app, full screen, works offline.", instBtn: "Install",
  instHintAndroid: "Tap the ⋮ menu at the top right, then “Install app” or “Add to Home screen”.", instHintIos: "Tap Share, then “Add to Home Screen”.", instDone: "Installed. Open Libi from your home screen." });
Object.assign(T.ml, { instTitle: "Libi Atelier ഇൻസ്റ്റാൾ ചെയ്യൂ", instSub: "ഒരു സാധാരണ app പോലെ full screen-ൽ തുറക്കും, net ഇല്ലാതെയും പ്രവർത്തിക്കും.", instBtn: "ഇൻസ്റ്റാൾ",
  instHintAndroid: "മുകളിൽ വലതുവശത്തെ ⋮ menu തൊട്ട്, “Install app” അല്ലെങ്കിൽ “Add to Home screen” അമർത്തുക.", instHintIos: "Share അമർത്തി “Add to Home Screen” തിരഞ്ഞെടുക്കുക.", instDone: "ഇൻസ്റ്റാൾ ആയി. Home screen-ലെ Libi icon തൊട്ട് തുറക്കൂ." });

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
      ${mode === "prompt" ? `<button class="btn" data-inst="go">${esc(t("instBtn"))}</button>` : ""}<button class="ix" data-inst="x" aria-label="Close">${ICON.x || "×"}</button>`;
    d.addEventListener("click", async (e) => {
      const b = e.target.closest("[data-inst]"); if (!b) return;
      if (b.dataset.inst === "x") { this.snooze(); this.hide(); return; }
      if (!this.evt) return; this.evt.prompt(); const r = await this.evt.userChoice.catch(() => ({})); this.evt = null;
      if (r.outcome !== "accepted") this.snooze(); this.hide();
    });
    document.body.appendChild(d);
  },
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
