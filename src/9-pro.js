/* ============ Bill PDF, design catalogue, fingerprint lock, backups + Excel ============ */
Object.assign(T.en, {
  billPdf: "PDF bill", bill: "Bill", billNo: "Bill no.", billTo: "Bill to", billDetails: "Bill details", shopPhone: "Shop phone", shopAddr: "Address line",
  thanks: "Thank you for choosing us", paidSoFar: "Paid", item: "Item", amount2: "Amount", paidFull: "Fully paid", making: "Preparing…",
  catalog: "Catalogue", catalogSub: "Libi’s work to show customers", shareCatalog: "Share catalogue", share: "Share", orderThis: "Order this design", noWork: "Saved designs and delivered order photos show up here.",
  bioUse: "Fingerprint unlock", bioOn: "Fingerprint is on", bioSet: "Use fingerprint", bioOff: "Turn off fingerprint", bioFail: "Fingerprint did not work. Use your PIN.", bioNeedPin: "Set a PIN first, fingerprint works with it.",
  lockAuto: "The app locks again after 1 minute in the background.", excel: "Excel file", backupNudge: "Your data is only on this phone.", backupNudge2: "Turn on free cloud backup, or save a copy now.",
  setup: "Set up", saveCopy: "Save copy", autoBackupOn: "Cloud backup is automatic: every change is saved to the cloud within seconds.",
});
Object.assign(T.ml, {
  billPdf: "PDF ബിൽ", bill: "ബിൽ", billNo: "ബിൽ നമ്പർ", billTo: "കസ്റ്റമർ", billDetails: "ബില്ലിലെ വിവരങ്ങൾ", shopPhone: "ഷോപ്പ് ഫോൺ", shopAddr: "വിലാസം",
  thanks: "ഞങ്ങളെ തിരഞ്ഞെടുത്തതിന് നന്ദി", paidSoFar: "അടച്ചത്", item: "ഇനം", amount2: "തുക", paidFull: "മുഴുവൻ അടച്ചു", making: "തയ്യാറാക്കുന്നു…",
  catalog: "കാറ്റലോഗ്", catalogSub: "കസ്റ്റമർക്ക് കാണിക്കാൻ ലിബിയുടെ വർക്കുകൾ", shareCatalog: "കാറ്റലോഗ് ഷെയർ", share: "ഷെയർ", orderThis: "ഈ ഡിസൈൻ ഓർഡർ ചെയ്യുക", noWork: "സേവ് ചെയ്ത ഡിസൈനുകളും ഡെലിവർ ചെയ്ത ഓർഡറുകളുടെ ഫോട്ടോയും ഇവിടെ വരും.",
  bioUse: "ഫിംഗർപ്രിന്റ് ലോക്ക്", bioOn: "ഫിംഗർപ്രിന്റ് ഓണാണ്", bioSet: "ഫിംഗർപ്രിന്റ് ഉപയോഗിക്കുക", bioOff: "ഫിംഗർപ്രിന്റ് ഓഫാക്കുക", bioFail: "ഫിംഗർപ്രിന്റ് ശരിയായില്ല. PIN ഉപയോഗിക്കൂ.", bioNeedPin: "ആദ്യം PIN സെറ്റ് ചെയ്യൂ, ഫിംഗർപ്രിന്റ് അതിനൊപ്പം പ്രവർത്തിക്കും.",
  lockAuto: "App പുറകിൽ 1 മിനിറ്റ് കഴിഞ്ഞാൽ വീണ്ടും ലോക്ക് ആകും.", excel: "Excel ഫയൽ", backupNudge: "ഡാറ്റ ഇപ്പോൾ ഈ ഫോണിൽ മാത്രമാണ്.", backupNudge2: "ഫ്രീ ക്ലൗഡ് ബാക്കപ്പ് ഓണാക്കുക, അല്ലെങ്കിൽ ഒരു കോപ്പി സേവ് ചെയ്യുക.",
  setup: "സെറ്റപ്പ്", saveCopy: "കോപ്പി സേവ്", autoBackupOn: "ക്ലൗഡ് ബാക്കപ്പ് ഓട്ടോമാറ്റിക് ആണ്: ഓരോ മാറ്റവും സെക്കൻഡുകൾക്കകം ക്ലൗഡിൽ സേവ് ആകും.",
});

/* ---------- share a file (WhatsApp, Instagram…) or save it ---------- */
async function shareFile(blob, filename, text) {
  try {
    const f = new File([blob], filename, { type: blob.type });
    if (navigator.canShare && navigator.canShare({ files: [f] })) { await navigator.share({ files: [f], title: filename, text: text || "" }); return; }
  } catch (e) { if (e && e.name === "AbortError") return; }
  await saveFile(filename, blob, blob.type);
}

/* ---------- a one-page PDF that holds a JPEG (no library needed) ---------- */
function jpegToPdf(jpg, w, h) {
  const enc = new TextEncoder(); const parts = []; let len = 0; const offs = [];
  const push = (x) => { const b = typeof x === "string" ? enc.encode(x) : x; parts.push(b); len += b.length; };
  const PW = 595.28, PH = +(PW * h / w).toFixed(2);
  push("%PDF-1.4\n%\xE2\xE3\xCF\xD3\n");
  const obj = (n, body) => { offs[n] = len; push(`${n} 0 obj\n`); body(); push("\nendobj\n"); };
  obj(1, () => push("<< /Type /Catalog /Pages 2 0 R >>"));
  obj(2, () => push("<< /Type /Pages /Kids [3 0 R] /Count 1 >>"));
  obj(3, () => push(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${PW} ${PH}] /Resources << /XObject << /Im0 4 0 R >> >> /Contents 5 0 R >>`));
  obj(4, () => { push(`<< /Type /XObject /Subtype /Image /Width ${w} /Height ${h} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${jpg.length} >>\nstream\n`); push(jpg); push("\nendstream"); });
  const cs = `q ${PW} 0 0 ${PH} 0 0 cm /Im0 Do Q`;
  obj(5, () => push(`<< /Length ${cs.length} >>\nstream\n${cs}\nendstream`));
  const xref = len; push(`xref\n0 6\n0000000000 65535 f \n${[1, 2, 3, 4, 5].map((n) => String(offs[n]).padStart(10, "0") + " 00000 n \n").join("")}trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF`);
  return new Blob(parts, { type: "application/pdf" });
}
function drawLogo(x, X, Y, s) {
  const g = x.createLinearGradient(X, Y, X + s, Y + s); g.addColorStop(0, "#c94d76"); g.addColorStop(1, "#7d62cc");
  x.fillStyle = g; roundRect(x, X, Y, s, s, s * 0.22); x.fill();
  x.fillStyle = "#fff"; x.font = `italic 500 ${s * 0.56}px 'Bodoni Moda', Didot, Georgia, serif`; x.textAlign = "center"; x.fillText("L", X + s / 2, Y + s * 0.66); x.textAlign = "left";
  x.strokeStyle = "#f4d9a3"; x.lineWidth = s * 0.022; x.setLineDash([s * 0.035, s * 0.028]); x.lineCap = "round";
  x.beginPath(); x.moveTo(X + s * 0.23, Y + s * 0.78); x.quadraticCurveTo(X + s / 2, Y + s * 0.7, X + s * 0.77, Y + s * 0.78); x.stroke(); x.setLineDash([]); x.lineCap = "butt";
}
async function billPdf(o) {
  toast(t("making"));
  if (!o.billNo) { S.settings.billSeq = (S.settings.billSeq || 0) + 1; DB.saveSettings(); o.billNo = "LA-" + String(S.settings.billSeq).padStart(4, "0"); DB.put("orders", o); }
  await document.fonts.ready;
  const c = custById(o.customerId); const ml = S.settings.lang === "ml"; const sans = ml ? "'Baloo Chettan 2', Manrope, sans-serif" : "Manrope, sans-serif";
  const W = 1240, H = 1754; const cv = document.createElement("canvas"); cv.width = W; cv.height = H; const x = cv.getContext("2d");
  x.fillStyle = "#ffffff"; x.fillRect(0, 0, W, H);
  const band = x.createLinearGradient(0, 0, W, 0); band.addColorStop(0, "#fbe3ec"); band.addColorStop(1, "#ece5fc"); x.fillStyle = band; x.fillRect(0, 0, W, 300);
  drawLogo(x, 90, 80, 140);
  x.fillStyle = "#2a1c2c"; x.font = "600 60px 'Bodoni Moda', Georgia, serif"; x.fillText(S.settings.shop || "Libi Designs", 260, 150);
  x.fillStyle = "#7a687c"; x.font = `600 26px ${sans}`; x.fillText([S.settings.shopPhone, S.settings.shopAddr].filter(Boolean).join("  ·  ") || "Libi Atelier", 262, 196);
  x.textAlign = "right"; x.fillStyle = "#c94d76"; x.font = `800 34px ${sans}`; x.fillText(t("bill").toUpperCase(), W - 90, 120);
  x.fillStyle = "#2a1c2c"; x.font = `700 26px ${sans}`; x.fillText(`${t("billNo")} ${o.billNo}`, W - 90, 165); x.fillStyle = "#7a687c"; x.fillText(fmtDate(isoDate()), W - 90, 205); x.textAlign = "left";
  let y = 390;
  x.fillStyle = "#7a687c"; x.font = `700 24px ${sans}`; x.fillText(t("billTo").toUpperCase(), 90, y);
  x.fillStyle = "#2a1c2c"; x.font = `700 40px ${sans}`; x.fillText(c ? c.name : "—", 90, y + 52);
  x.fillStyle = "#7a687c"; x.font = `600 28px ${sans}`; x.fillText(c && c.phone ? "+" + waNumber(c.phone) : "", 90, y + 96);
  if (o.due) { x.textAlign = "right"; x.fillStyle = "#7a687c"; x.font = `700 24px ${sans}`; x.fillText(t("dueDate").toUpperCase(), W - 90, y); x.fillStyle = "#2a1c2c"; x.font = `700 34px ${sans}`; x.fillText(fmtDate(o.due), W - 90, y + 50); x.textAlign = "left"; }
  y += 180;
  x.fillStyle = "#f6eff3"; roundRect(x, 70, y, W - 140, 74, 18); x.fill();
  x.fillStyle = "#7a687c"; x.font = `800 24px ${sans}`; x.fillText(t("item").toUpperCase(), 100, y + 46); x.textAlign = "right"; x.fillText(t("amount2").toUpperCase() + " (OMR)", W - 100, y + 46); x.textAlign = "left";
  y += 130;
  x.fillStyle = "#2a1c2c"; x.font = `700 36px ${sans}`; x.fillText(gName(o.garment), 100, y);
  x.textAlign = "right"; x.font = "400 44px 'DM Serif Display', Georgia, serif"; x.fillText(rupee(o.price).slice(4), W - 100, y); x.textAlign = "left";
  if (o.title) { x.fillStyle = "#7a687c"; x.font = `600 28px ${sans}`; wrapText(x, o.title, 100, y + 46, 700, 38); }
  y += o.title ? 120 : 70;
  if (o.designPhotos && o.designPhotos[0]) { const im = await loadImg(o.designPhotos[0]); if (im) { const s = Math.min(260 / im.width, 300 / im.height); x.save(); roundRect(x, 100, y, im.width * s, im.height * s, 20); x.clip(); x.drawImage(im, 100, y, im.width * s, im.height * s); x.restore(); y += im.height * s + 40; } }
  x.strokeStyle = "#eadfe8"; x.lineWidth = 2; x.beginPath(); x.moveTo(70, y); x.lineTo(W - 70, y); x.stroke(); y += 70;
  const paid = num(o.advance) + num(o.paid); const bal = balance(o);
  const line = (k, v, big, color) => { x.fillStyle = "#7a687c"; x.font = `700 ${big ? 32 : 28}px ${sans}`; x.fillText(k, 640, y); x.textAlign = "right"; x.fillStyle = color || "#2a1c2c"; x.font = `400 ${big ? 54 : 40}px 'DM Serif Display', Georgia, serif`; x.fillText(v, W - 100, y); x.textAlign = "left"; y += big ? 80 : 62; };
  line(t("price"), rupee(o.price)); line(t("paidSoFar"), "− " + rupee(paid));
  x.strokeStyle = "#eadfe8"; x.beginPath(); x.moveTo(640, y - 30); x.lineTo(W - 90, y - 30); x.stroke(); y += 20;
  line(t("balance"), rupee(bal), true, bal ? "#c94d76" : "#2b8a62");
  if (!bal) { x.save(); x.translate(300, y - 60); x.rotate(-0.18); x.strokeStyle = "#2b8a62"; x.lineWidth = 6; roundRect(x, -150, -50, 300, 90, 20); x.stroke(); x.fillStyle = "#2b8a62"; x.font = `800 34px ${sans}`; x.textAlign = "center"; x.fillText(t("paidFull").toUpperCase(), 0, 10); x.restore(); x.textAlign = "left"; }
  const pays = (o.payments || []).slice(-4);
  if (pays.length) { y += 10; x.fillStyle = "#7a687c"; x.font = `600 24px ${sans}`; pays.forEach((p) => { x.fillText(`${fmtDate(p.date)}  ·  ${rupee(p.amount)}`, 640, y); y += 36; }); }
  x.fillStyle = band; x.fillRect(0, H - 160, W, 160);
  x.fillStyle = "#c94d76"; x.font = "italic 500 44px 'Bodoni Moda', Georgia, serif"; x.textAlign = "center"; x.fillText(t("thanks"), W / 2, H - 92);
  x.fillStyle = "#7a687c"; x.font = `600 22px ${sans}`; x.fillText([S.settings.shop || "Libi Designs", igHandle() ? "Instagram @" + igHandle() : ""].filter(Boolean).join("  ·  "), W / 2, H - 52); x.textAlign = "left";
  const jpg = new Uint8Array(await (await new Promise((r) => cv.toBlob(r, "image/jpeg", 0.92))).arrayBuffer());
  const pdf = jpegToPdf(jpg, W, H);
  await shareFile(pdf, `${o.billNo}-${(c ? c.name : "bill").replace(/[^\p{L}\p{N}]+/gu, "-")}.pdf`, `${S.settings.shop} · ${t("bill")} ${o.billNo}`);
}

/* ---------- design catalogue ---------- */
function catItems() {
  const out = S.designs.map((d) => ({ id: "d:" + d.id, img: d.image, title: d.title || gName(d.category), g: d.category, at: d.createdAt || 0 }));
  S.orders.filter((o) => o.status === "delivered" || o.status === "ready").forEach((o) => (o.designPhotos || []).forEach((u, i) => out.push({ id: `o:${o.id}:${i}`, img: u, title: o.title || gName(o.garment), g: o.garment, at: o.deliveredAt || o.createdAt || 0 })));
  const seen = new Set(); return out.filter((x) => !seen.has(x.img) && seen.add(x.img)).sort((a, b) => b.at - a.at);
}
function vCatalog(p) {
  const g = p.g || "all"; const all = catItems(); const list = all.filter((x) => g === "all" || x.g === g);
  return `${topbar(esc(t("catalog")), { right: list.length ? `<button class="iconbtn" data-act="catShareAll" aria-label="${esc(t("shareCatalog"))}">${ICON.share}</button>` : "" })}
  <p class="sub" style="margin:-6px 2px 12px">${esc(t("catalogSub"))} · ${all.length}</p>
  <div class="chips" style="margin-bottom:12px"><button data-act="catG" data-g="all" class="${g === "all" ? "on" : ""}">${esc(t("all"))}</button>${DESIGN_CATS.map((k) => `<button data-act="catG" data-g="${k}" class="${k === g ? "on" : ""}">${esc(gName(k))}</button>`).join("")}</div>
  ${list.length ? `<div class="masonry stagger">${list.map((d) => `<button data-act="catView" data-id="${esc(d.id)}"><img src="${esc(d.img)}" alt="${esc(d.title)}" loading="lazy"><span class="cap">${esc(d.title)}</span></button>`).join("")}</div>
    <button class="btn block mt" data-act="catShareAll">${ICON.share}${esc(t("shareCatalog"))}</button>`
  : `<div class="empty glass">${ICON.image}<p>${esc(t("noWork"))}</p></div>`}`;
}
async function imgBlob(src) { const im = await loadImg(src); if (!im) return null; const cv = document.createElement("canvas"); cv.width = im.naturalWidth || 800; cv.height = im.naturalHeight || 1000; const x = cv.getContext("2d"); x.fillStyle = "#fff"; x.fillRect(0, 0, cv.width, cv.height); x.drawImage(im, 0, 0, cv.width, cv.height); return new Promise((r) => cv.toBlob(r, "image/jpeg", 0.92)); }
async function catalogCollage(items) {
  await document.fonts.ready;
  const W = 1080, H = 1350; const cv = document.createElement("canvas"); cv.width = W; cv.height = H; const x = cv.getContext("2d");
  const g = x.createLinearGradient(0, 0, W, H); g.addColorStop(0, "#f9d7e3"); g.addColorStop(0.55, "#e6dcfb"); g.addColorStop(1, "#f7e6c4"); x.fillStyle = g; x.fillRect(0, 0, W, H);
  drawLogo(x, 70, 60, 110);
  x.fillStyle = "#2a1c2c"; x.font = "600 58px 'Bodoni Moda', Georgia, serif"; x.fillText(S.settings.shop || "Libi Designs", 205, 128);
  x.fillStyle = "#7a687c"; x.font = "600 26px Manrope, sans-serif"; x.fillText([igHandle() ? "@" + igHandle() : "", S.settings.shopPhone, "Custom stitching"].filter(Boolean).join("  ·  "), 207, 166);
  const pics = items.slice(0, 6); const cols = pics.length <= 3 ? pics.length : pics.length === 4 ? 2 : 3; const rows = Math.ceil(pics.length / cols);
  const gx = 60, gy = 230, gw = W - 120, gh = H - 230 - 70, gap = 18; const cw = (gw - gap * (cols - 1)) / cols, ch = (gh - gap * (rows - 1)) / rows;
  for (let i = 0; i < pics.length; i++) {
    const im = await loadImg(pics[i].img); const cx = gx + (i % cols) * (cw + gap), cy = gy + Math.floor(i / cols) * (ch + gap);
    x.save(); roundRect(x, cx, cy, cw, ch, 26); x.clip(); x.fillStyle = "#fff"; x.fillRect(cx, cy, cw, ch);
    if (im) { const s = Math.max(cw / im.width, ch / im.height); x.drawImage(im, cx + (cw - im.width * s) / 2, cy + (ch - im.height * s) / 2, im.width * s, im.height * s); }
    x.restore();
  }
  return new Promise((r) => cv.toBlob(r, "image/png"));
}

/* ---------- fingerprint (WebAuthn, platform authenticator) on top of the PIN ---------- */
const b64u = (buf) => btoa(String.fromCharCode(...new Uint8Array(buf))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
const unb64u = (s) => Uint8Array.from(atob(s.replace(/-/g, "+").replace(/_/g, "/") + "===".slice((s.length + 3) % 4)), (c) => c.charCodeAt(0));
const Bio = {
  ok: false,
  async check() { try { this.ok = !!(window.PublicKeyCredential && await PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable()); } catch (e) { this.ok = false; } return this.ok; },
  async enroll() {
    const cred = await navigator.credentials.create({ publicKey: { challenge: crypto.getRandomValues(new Uint8Array(32)), rp: { name: "Libi Atelier" },
      user: { id: crypto.getRandomValues(new Uint8Array(16)), name: "libi", displayName: S.settings.shop || "Libi" },
      pubKeyCredParams: [{ type: "public-key", alg: -7 }, { type: "public-key", alg: -257 }],
      authenticatorSelection: { authenticatorAttachment: "platform", userVerification: "required", residentKey: "discouraged" }, timeout: 60000, attestation: "none" } });
    S.settings.bioId = b64u(cred.rawId); DB.saveSettings();
  },
  async verify() {
    if (!S.settings.bioId) return false;
    try { await navigator.credentials.get({ publicKey: { challenge: crypto.getRandomValues(new Uint8Array(32)), allowCredentials: [{ type: "public-key", id: unb64u(S.settings.bioId) }], userVerification: "required", timeout: 60000 } }); return true; }
    catch (e) { return false; }
  },
};
function unlockNow() { const l = $(".lock"); if (l) l.animate([{ opacity: 1 }, { opacity: 0, transform: "scale(1.04)" }], { duration: 300 }).onfinish = () => $(".lock") && $(".lock").remove(); }
async function bioUnlock() { if (await Bio.verify()) unlockNow(); else { const m = $(".lock .muted"); if (m) m.textContent = t("bioFail"); } }
const _drawLock = drawLock;
drawLock = function (bad) {
  _drawLock(bad);
  if (pinMode === "unlock" && S.settings.bioId) { const pad = $(".lock .pad"); const sp = pad && pad.querySelector("span"); if (sp) sp.outerHTML = `<button class="glass biobtn" data-act="bioUnlock" aria-label="${esc(t("bioUse"))}">${ICON.finger}</button>`; }
};
const _showLock = showLock;
showLock = function (mode = "unlock") { _showLock(mode); if (mode === "unlock" && S.settings.bioId) setTimeout(bioUnlock, 350); };
let hiddenAt = 0;
document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "hidden") hiddenAt = Date.now();
  else if (S.settings.pinHash && hiddenAt && Date.now() - hiddenAt > 60000 && !$(".lock")) showLock("unlock");
});
ICON.finger = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M12 11v3a7 7 0 0 1-1 3.6"/><path d="M8.5 7.6A5 5 0 0 1 17 11v2.5"/><path d="M7 11a5 5 0 0 1 .3-1.7"/><path d="M15 14.5a11 11 0 0 1-1 4.5"/><path d="M9 11a3 3 0 0 1 6 0v1"/><path d="M5.2 5.6A9 9 0 0 1 21 11v1"/><path d="M3 15c.6-1.2 1-2.6 1-4a8 8 0 0 1 .4-2.4"/><path d="M9 14.5c0 2-.6 3.8-1.6 5.3"/></svg>`;
ICON.sheet = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="3.5" width="17" height="17" rx="3"/><path d="M3.5 9h17M3.5 14.5h17M9.5 9v11.5"/></svg>`;
ICON.doc = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h4"/></svg>`;

/* ---------- Excel export: a small built-in .xlsx writer (stored zip), works offline, no library ---------- */
const CRC = (() => { const tb = new Uint32Array(256); for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; tb[n] = c >>> 0; } return (b) => { let c = 0xffffffff; for (let i = 0; i < b.length; i++) c = tb[(c ^ b[i]) & 255] ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0; }; })();
function zipStored(files) {
  const enc = new TextEncoder(); const out = []; const cen = []; let off = 0;
  const u16 = (v) => [v & 255, (v >>> 8) & 255]; const u32 = (v) => [v & 255, (v >>> 8) & 255, (v >>> 16) & 255, (v >>> 24) & 255];
  files.forEach(([name, text]) => {
    const nb = enc.encode(name), db = enc.encode(text), crc = CRC(db);
    const head = [...u16(20), ...u16(0x0800), ...u16(0), ...u16(0), ...u16(0x21), ...u32(crc), ...u32(db.length), ...u32(db.length), ...u16(nb.length), ...u16(0)];
    out.push(new Uint8Array([0x50, 0x4b, 3, 4, ...head]), nb, db);
    cen.push(new Uint8Array([0x50, 0x4b, 1, 2, ...u16(20), ...head, ...u16(0), ...u16(0), ...u16(0), ...u32(0), ...u32(off)]), nb);
    off += 30 + nb.length + db.length;
  });
  const cs = cen.reduce((a, b) => a + b.length, 0);
  return new Blob([...out, ...cen, new Uint8Array([0x50, 0x4b, 5, 6, 0, 0, 0, 0, ...u16(files.length), ...u16(files.length), ...u32(cs), ...u32(off), 0, 0])], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" });
}
function xlsxBlob(sheets) {
  const x = (v) => String(v ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c])).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, "");
  const col = (i) => { let s = ""; i++; while (i) { const m = (i - 1) % 26; s = String.fromCharCode(65 + m) + s; i = Math.floor((i - 1) / 26); } return s; };
  const sheetXml = (rows) => {
    const cols = [...new Set(rows.flatMap((r) => Object.keys(r)))];
    const cell = (v, r, c, st) => typeof v === "number" && isFinite(v) ? `<c r="${col(c)}${r}"${st}><v>${v}</v></c>` : `<c r="${col(c)}${r}" t="inlineStr"${st}><is><t xml:space="preserve">${x(v)}</t></is></c>`;
    const body = [`<row r="1">${cols.map((k, c) => cell(k, 1, c, ' s="1"')).join("")}</row>`, ...rows.map((r, i) => `<row r="${i + 2}">${cols.map((k, c) => (r[k] === undefined || r[k] === "" ? "" : cell(r[k], i + 2, c, ""))).join("")}</row>`)];
    return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetViews><sheetView workbookViewId="0"><pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews>${cols.length ? `<cols>${cols.map((k, c) => `<col min="${c + 1}" max="${c + 1}" width="${Math.min(40, Math.max(10, k.length + 4, ...rows.slice(0, 200).map((r) => String(r[k] ?? "").length + 2)))}" customWidth="1"/>`).join("")}</cols>` : ""}<sheetData>${body.join("")}</sheetData></worksheet>`;
  };
  const files = [
    ["[Content_Types].xml", `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>${sheets.map((_, i) => `<Override PartName="/xl/worksheets/sheet${i + 1}.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>`).join("")}</Types>`],
    ["_rels/.rels", `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>`],
    ["xl/workbook.xml", `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets>${sheets.map(([n], i) => `<sheet name="${x(n)}" sheetId="${i + 1}" r:id="rId${i + 1}"/>`).join("")}</sheets></workbook>`],
    ["xl/_rels/workbook.xml.rels", `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">${sheets.map((_, i) => `<Relationship Id="rId${i + 1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet${i + 1}.xml"/>`).join("")}<Relationship Id="rId${sheets.length + 1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>`],
    ["xl/styles.xml", `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><fonts count="2"><font><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="11"/><name val="Calibri"/></font></fonts><fills count="2"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill></fills><borders count="1"><border><left/><right/><top/><bottom/><diagonal/></border></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="2"><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/><xf numFmtId="0" fontId="1" fillId="0" borderId="0" xfId="0" applyFont="1"/></cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>`],
    ...sheets.map(([, rows], i) => [`xl/worksheets/sheet${i + 1}.xml`, sheetXml(rows)]),
  ];
  return zipStored(files);
}
async function exportExcel() {
  const cn = (id) => (custById(id) || {}).name || "";
  const customers = S.customers.map((c) => ({ Name: c.name, Phone: c.phone, Kid: c.kid ? "yes" : "", Notes: c.notes, Orders: S.orders.filter((o) => o.customerId === c.id).length }));
  const keys = [...new Set(Object.values(GARMENTS).flatMap((g) => g.keys))];
  const measurements = S.measurements.map((m) => ({ Customer: cn(m.customerId), Garment: gName(m.garment), Date: m.date, Unit: m.unit, ...Object.fromEntries(keys.filter((k) => m.values[k]).map((k) => [mLabel(k), num(m.values[k])])), Notes: m.notes }));
  const orders = S.orders.map((o) => ({ "Bill no": o.billNo || "", Customer: cn(o.customerId), Garment: gName(o.garment), Title: o.title, Status: t("st_" + o.status), Ordered: o.createdAt ? isoDate(new Date(o.createdAt)) : "", Delivery: o.due, Trial: o.trial || "", "Price OMR": num(o.price), "Paid OMR": num(o.advance) + num(o.paid), "Balance OMR": balance(o), Notes: o.notes }));
  const money = (typeof ledger === "function" ? ledger() : []).map((e) => ({ Date: e.date, Type: e.type, Category: e.category ? t("c_" + e.category) : "", Account: e.account, "Amount OMR": e.amount, Note: e.note || e.label || "" }));
  await saveFile(`libi-atelier-${isoDate()}.xlsx`, xlsxBlob([["Customers", customers], ["Measurements", measurements], ["Orders", orders], ["Money", money]]));
  S.settings.lastExport = Date.now(); DB.saveSettings();
}

/* ---------- wiring ---------- */
Object.assign(VIEWS, { catalog: vCatalog }); Object.assign(TABS, { catalog: "home" });
const _vOrder3 = VIEWS.order;
VIEWS.order = (p) => _vOrder3(p).replace(`<button class="btn ghost" data-act="shareCard"`, `<button class="btn" data-act="billPdf" data-id="${esc(p.id)}">${ICON.doc}${esc(t("billPdf"))}</button><button class="btn ghost" data-act="shareCard"`);
const _vGallery = vGallery;
vGallery = (p) => `<button class="quickwide" data-act="go" data-v="catalog" style="margin-bottom:12px">${ICON.image}<div><b>${esc(t("catalog"))}</b><span>${esc(t("catalogSub"))}</span></div></button>` + _vGallery(p);
const _vHome3 = VIEWS.home;
VIEWS.home = (p) => {
  let h = _vHome3(p);
  const real = S.customers.some((c) => !c.sample); const covered = (HOSTED() ? Supa.user : Cloud.ok); const recent = S.settings.lastExport && Date.now() - S.settings.lastExport < 7 * 864e5;
  if (real && !covered && !recent) h = h.replace("</header>", `</header><div class="banner glass warnb"><div class="grow"><b>${esc(t("backupNudge"))}</b> ${esc(t("backupNudge2"))}</div><div class="btnrow" style="flex:none"><button class="btn sm ghost" data-act="exportB">${esc(t("saveCopy"))}</button><button class="btn sm" data-act="go" data-v="settings">${esc(t("setup"))}</button></div></div>`);
  return h.replace(`data-v="studio" data-tab="gallery"`, `data-v="catalog"`);
};
const _vSettings3 = VIEWS.settings;
VIEWS.settings = (p) => {
  let h = _vSettings3(p); const st = S.settings;
  const bill = `<section class="glass card"><span class="flabel">${esc(t("billDetails"))}</span>
    <div class="grid2 mt"><div class="field"><label for="sBPhone">${esc(t("shopPhone"))}</label><input class="input" id="sBPhone" type="tel" value="${esc(st.shopPhone || "")}"></div>
    <div class="field"><label for="sBAddr">${esc(t("shopAddr"))}</label><input class="input" id="sBAddr" value="${esc(st.shopAddr || "")}"></div></div></section>`;
  const bio = st.pinHash ? (Bio.ok ? `<p class="sub mt">${esc(t("lockAuto"))}</p><div class="btnrow">${st.bioId ? `<span class="chip" style="align-self:center">${ICON.finger} ${esc(t("bioOn"))}</span><button class="btn ghost" data-act="bioOff">${esc(t("bioOff"))}</button>` : `<button class="btn" data-act="bioSet">${ICON.finger}${esc(t("bioSet"))}</button>`}</div>` : `<p class="sub mt mb0">${esc(t("lockAuto"))}</p>`) : (Bio.ok ? `<p class="sub mt mb0">${esc(t("bioNeedPin"))}</p>` : "");
  h = h.replace(`<section class="glass card"><span class="flabel">${esc(t("pin"))}</span>`, bill + `<section class="glass card"><span class="flabel">${esc(t("pin"))}${Bio.ok ? " · " + esc(t("bioUse")) : ""}</span>`);
  h = h.replace(/(data-act="pinSet">[\s\S]*?<\/div>)(<\/section>)/, `$1${bio}$2`);
  h = h.replace(`<button class="btn ghost" data-act="importB">`, `<button class="btn ghost" data-act="excel">${ICON.sheet}${esc(t("excel"))}</button><button class="btn ghost" data-act="importB">`);
  if (HOSTED() && !Install.standalone()) h = h.replace(`<section class="glass card"><span class="flabel">${esc(t("backup"))}</span>`, `<section class="glass card"><span class="flabel">${esc(t("instTitle"))}</span><div class="btnrow mt">${Install.evt ? `<button class="btn" data-act="instGo">${esc(t("instBtn"))}</button>` : ""}<button class="btn ghost" data-act="instHelp">${esc(t("instHow"))}</button></div></section><section class="glass card"><span class="flabel">${esc(t("backup"))}</span>`);
  if (HOSTED() && Supa.user) h = h.replace(`<span class="flabel">${esc(t("backup"))}</span>`, `<span class="flabel">${esc(t("backup"))}</span><p class="sub">☁ ${esc(t("autoBackupOn"))}</p>`);
  return h;
};
const _after3 = after;
after = function (v, p) {
  _after3(v, p);
  if (v === "settings") [["#sBPhone", "shopPhone"], ["#sBAddr", "shopAddr"]].forEach(([id, k]) => { const i = $(id); if (i) i.onchange = () => { S.settings[k] = i.value.trim(); DB.saveSettings(); toast(t("saved")); }; });
};
const _exportB = A.exportB;
Object.assign(A, {
  exportB: (el) => { S.settings.lastExport = Date.now(); DB.saveSettings(); return _exportB(el); },
  billPdf: (el) => billPdf(S.orders.find((x) => x.id === el.dataset.id)).catch((e) => { console.warn(e); toast("PDF failed"); }),
  catG: (el) => { cur().p.g = el.dataset.g; R.dir = "none"; render(); },
  catView: (el) => {
    const it = catItems().find((x) => x.id === el.dataset.id); if (!it) return;
    const b = sheet(`<img class="catimg" src="${esc(it.img)}" alt=""><h3 style="margin-top:12px">${esc(it.title)}</h3><p class="sub" style="margin-top:-6px">${esc(gName(it.g))}</p>
      <div class="btnrow"><button class="btn" data-act="catShare" data-id="${esc(it.id)}">${ICON.share}${esc(t("share"))}</button><button class="btn ghost" data-act="catOrder" data-id="${esc(it.id)}">${ICON.bag}${esc(t("orderThis"))}</button></div>`);
    b.classList.add("tall");
  },
  catShare: async (el) => { const it = catItems().find((x) => x.id === el.dataset.id); const bl = it && await imgBlob(it.img); if (bl) shareFile(bl, `${(S.settings.shop || "libi").replace(/\s+/g, "-")}-${it.title.replace(/[^\p{L}\p{N}]+/gu, "-")}.jpg`, `${it.title} · ${S.settings.shop}`); },
  catOrder: (el) => { const it = catItems().find((x) => x.id === el.dataset.id); closeSheet(); if (it) go("orderForm", { designImg: it.img, g: it.g }); },
  catShareAll: async () => { const g = cur().p.g || "all"; const items = catItems().filter((x) => g === "all" || x.g === g); if (!items.length) return; toast(t("making")); const bl = await catalogCollage(items); shareFile(bl, `${(S.settings.shop || "libi").replace(/\s+/g, "-")}-catalogue.png`, S.settings.shop); },
  bioSet: async () => { try { await Bio.enroll(); toast(t("bioOn")); } catch (e) { toast(t("bioFail")); } R.dir = "none"; render(); },
  bioOff: () => { S.settings.bioId = ""; DB.saveSettings(); R.dir = "none"; render(); },
  bioUnlock: () => bioUnlock(),
  instHelp: () => Install.help(),
  instGo: async () => { if (!Install.evt) return Install.help(); Install.evt.prompt(); const r = await Install.evt.userChoice.catch(() => ({})); Install.evt = null; R.dir = "none"; render(); if (r.outcome === "accepted") setTimeout(() => { if (!Install.known()) Install.help(); }, 12000); },
  pinRemove: () => { S.settings.pinHash = ""; S.settings.bioId = ""; DB.saveSettings(); R.dir = "none"; render(); toast(t("saved")); },
  excel: () => exportExcel().catch((e) => { console.warn(e); toast("Excel failed"); }),
});
Bio.check().then(() => { if (cur().v === "settings") { R.dir = "none"; render(); } });
