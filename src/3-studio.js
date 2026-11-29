/* ============ STUDIO: sketch pad, AI design, gallery ============ */
const Sketch = { strokes: [], color: "#2a1c2c", size: 4, erase: false, guide: true, notes: "", garment: "gown", result: null, busy: false, err: "" };
const INKS = ["#2a1c2c", "#c94d76", "#7d62cc", "#b98a34", "#2b8a62", "#3a7bd5"];

function vStudio(p) {
  const tab = p.tab || "sketch";
  return `${topbar(esc(t("studio")), { backBtn: false })}
  <div class="toggle" style="margin-bottom:14px"><button data-act="sTab" data-tab="sketch" class="${tab === "sketch" ? "on" : ""}">${esc(t("sketchPad"))}</button><button data-act="sTab" data-tab="gallery" class="${tab === "gallery" ? "on" : ""}">${esc(t("gallery"))} · ${S.designs.length}</button></div>
  ${tab === "sketch" ? vSketch() : vGallery(p)}`;
}
function vSketch() {
  const r = Sketch.result;
  return `<div class="chips" style="margin-bottom:10px">${Object.keys(GARMENTS).map((k) => `<button data-act="skGarment" data-g="${k}" class="${k === Sketch.garment ? "on" : ""}">${esc(gName(k))}</button>`).join("")}</div>
  <div class="canvas-wrap" id="skWrap">${Sketch.guide ? `<svg class="guide" viewBox="-20 0 240 340" preserveAspectRatio="xMidYMid meet" aria-hidden="true">${FIG_BODY.replace(/class="body"/g, 'fill="none" stroke="#7d62cc" stroke-width="1.4"')}</svg>` : ""}<canvas id="sk" width="900" height="1200" aria-label="${esc(t("sketchPad"))}"></canvas></div>
  <div class="tools">
    ${INKS.map((c) => `<button class="swatch ${!Sketch.erase && Sketch.color === c ? "on" : ""}" style="background:${c}" data-act="skColor" data-c="${c}" aria-label="ink ${c}"></button>`).join("")}
    <span class="sep"></span>
    <button class="iconbtn ${Sketch.erase ? "mic live" : ""}" data-act="skErase" aria-label="${esc(t("eraser"))}">${ICON.eraser}</button>
    <button class="iconbtn" data-act="skUndo" aria-label="${esc(t("undo"))}">${ICON.undo}</button>
    <button class="iconbtn" data-act="skClear" aria-label="${esc(t("clear"))}">${ICON.trash}</button>
  </div>
  <div class="tools" style="margin-top:0">
    <div class="toggle" style="flex:1"><button data-act="skSize" data-s="2" class="${Sketch.size === 2 ? "on" : ""}">Fine</button><button data-act="skSize" data-s="4" class="${Sketch.size === 4 ? "on" : ""}">Medium</button><button data-act="skSize" data-s="9" class="${Sketch.size === 9 ? "on" : ""}">Bold</button></div>
    <button class="btn sm ghost" data-act="skGuide">${esc(t("guide"))}</button>
  </div>
  <div class="field"><label for="skNotes">${esc(t("styleNotes"))}</label><input class="input" id="skNotes" value="${esc(Sketch.notes)}" placeholder="${esc(S.settings.lang === "ml" ? "ഉദാ: പീച്ച് ജോർജറ്റ്, കല്യാണം, പഫ് സ്ലീവ്" : "e.g. peach georgette, wedding guest, puff sleeves")}"></div>
  <div class="btnrow"><button class="btn" data-act="skAI" ${Sketch.busy ? "disabled" : ""}>${ICON.sparkle}${esc(t("aiDesign"))}</button>
    <button class="btn ghost" data-act="skSave">${ICON.image}${esc(t("saveGallery"))}</button></div>
  <button class="btn ghost block mt" data-act="skUpload">${ICON.camera}${esc(t("uploadSketch"))}</button>
  <div id="aiBox" class="mt">${Sketch.busy ? `<div class="glass card center shimmer"><div class="needle">${ICON.needle}</div><p class="muted">${esc(t("aiWorking"))}</p></div>` : ""}
  ${Sketch.err ? `<div class="glass card"><p class="muted mb0">${esc(Sketch.err)}</p></div>` : ""}
  ${r ? `<section class="glass card ai-out view-in"><span class="flabel">${esc(t("aiResult"))}</span>
    <div class="art mt" style="background-image:${esc(cssUrl(r.image))}"></div>
    <h3 style="font-family:var(--f-display);font-size:22px;margin:12px 0 4px">${esc(r.title)}</h3>
    <p class="muted" style="margin:0 0 6px">${esc(r.description)}</p>
    ${r.fabric ? `<div class="sub">${esc(S.settings.lang === "ml" ? "തുണി" : "Fabric")}: ${esc(r.fabric)}</div>` : ""}
    ${r.colors && r.colors.length ? `<div class="palette">${r.colors.filter((c) => /^#[0-9a-f]{3,8}$/i.test(c)).map((c) => `<span style="background:${c}" title="${c}"></span>`).join("")}</div>` : ""}
    <div class="btnrow mt"><button class="btn" data-act="aiSave">${ICON.image}${esc(t("saveGallery"))}</button><button class="btn ghost" data-act="aiOrder">${ICON.bag}${esc(t("useInOrder"))}</button></div>
    ${HOSTED() ? `<button class="btn ghost block mt" data-act="aiPhoto">${ICON.camera}${esc(t("photoStyle"))}</button>` : ""}
  </section>` : ""}</div>`;
}
function vGallery(p) {
  const cat = p.cat || "all";
  const list = S.designs.filter((d) => cat === "all" || d.category === cat).slice().reverse();
  return `<div class="chips" style="margin-bottom:12px"><button data-act="gCat" data-c="all" class="${cat === "all" ? "on" : ""}">${esc(t("all"))}</button>${DESIGN_CATS.map((k) => `<button data-act="gCat" data-c="${k}" class="${k === cat ? "on" : ""}">${esc(gName(k))}</button>`).join("")}</div>
  <button class="btn block" style="margin-bottom:12px" data-act="gAdd">${ICON.camera}${esc(t("addPhoto"))}</button>
  ${list.length ? `<div class="masonry stagger">${list.map((d) => `<button data-act="gView" data-id="${esc(d.id)}"><img src="${esc(d.image)}" alt="${esc(d.title || gName(d.category))}" loading="lazy"><span class="cap">${esc(d.title || gName(d.category))}${d.sample ? " · " + esc(t("sampleTag")) : ""}</span></button>`).join("")}</div>`
    : `<div class="empty glass">${ICON.image}<p>${esc(t("noDesigns"))}</p></div>`}`;
}

function initSketch() {
  const cv = $("#sk"); if (!cv) return;
  const x = cv.getContext("2d"); x.lineCap = "round"; x.lineJoin = "round";
  const redraw = () => { x.clearRect(0, 0, cv.width, cv.height); Sketch.strokes.forEach((s) => drawStroke(x, s)); };
  redraw();
  let curS = null;
  const pt = (e) => { const r = cv.getBoundingClientRect(); return [((e.clientX - r.left) / r.width) * cv.width, ((e.clientY - r.top) / r.height) * cv.height, e.pressure || 0.5]; };
  cv.onpointerdown = (e) => { cv.setPointerCapture(e.pointerId); curS = { c: Sketch.color, s: Sketch.size * 2.2, er: Sketch.erase, pts: [pt(e)] }; Sketch.strokes.push(curS); drawStroke(x, curS); };
  cv.onpointermove = (e) => { if (!curS) return; const evs = e.getCoalescedEvents ? e.getCoalescedEvents() : [e]; evs.forEach((ev) => curS.pts.push(pt(ev))); redrawTail(x, curS); };
  cv.onpointerup = cv.onpointercancel = () => { curS = null; };
}
function drawStroke(x, s) {
  if (!s.pts.length) return;
  x.save(); x.globalCompositeOperation = s.er ? "destination-out" : "source-over"; x.strokeStyle = s.c; x.fillStyle = s.c;
  if (s.img) { const im = new Image(); im.onload = () => { x.save(); x.globalCompositeOperation = "destination-over"; x.drawImage(im, 0, 0, x.canvas.width, x.canvas.height); x.restore(); }; im.src = s.img; x.restore(); return; }
  x.lineWidth = s.er ? s.s * 3 : s.s; x.beginPath(); x.moveTo(s.pts[0][0], s.pts[0][1]);
  if (s.pts.length === 1) { x.arc(s.pts[0][0], s.pts[0][1], x.lineWidth / 2, 0, 7); x.fill(); }
  for (let i = 1; i < s.pts.length - 1; i++) { const [ax, ay] = s.pts[i], [bx, by] = s.pts[i + 1]; x.quadraticCurveTo(ax, ay, (ax + bx) / 2, (ay + by) / 2); }
  if (s.pts.length > 1) { const l = s.pts[s.pts.length - 1]; x.lineTo(l[0], l[1]); }
  x.stroke(); x.restore();
}
function redrawTail(x, s) { // draw only the newest segment for smoothness
  const n = s.pts.length; if (n < 2) return; const a = s.pts[n - 2], b = s.pts[n - 1];
  x.save(); x.globalCompositeOperation = s.er ? "destination-out" : "source-over"; x.strokeStyle = s.c; x.lineWidth = s.er ? s.s * 3 : s.s; x.lineCap = "round";
  x.beginPath(); x.moveTo(a[0], a[1]); x.lineTo(b[0], b[1]); x.stroke(); x.restore();
}
function sketchBlob(type = "image/png") {
  return new Promise((res) => {
    const src = $("#sk"); const c = document.createElement("canvas"); c.width = 600; c.height = 800; const x = c.getContext("2d");
    x.fillStyle = "#ffffff"; x.fillRect(0, 0, 600, 800); if (src) x.drawImage(src, 0, 0, 600, 800);
    c.toBlob((b) => res({ blob: b, url: c.toDataURL("image/jpeg", 0.85) }), type);
  });
}
const svgToUrl = (svg) => "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
function rasterize(url, w = 600, h = 800) {
  return new Promise((res) => {
    const im = new Image();
    im.onload = () => { try { const c = document.createElement("canvas"); c.width = w; c.height = h; const x = c.getContext("2d"); x.fillStyle = "#fff"; x.fillRect(0, 0, w, h); x.drawImage(im, 0, 0, w, h); res(c.toDataURL("image/jpeg", 0.88)); } catch (e) { res(url); } };
    im.onerror = () => res(url); im.src = url;
  });
}

async function runAI() {
  const notes = ($("#skNotes") || {}).value || Sketch.notes; Sketch.notes = notes;
  if (!Sketch.strokes.length && !notes) { toast(S.settings.lang === "ml" ? "ആദ്യം ഒന്ന് വരയ്ക്കൂ" : "Draw something first"); return; }
  Sketch.busy = true; Sketch.err = ""; Sketch.result = null; render();
  const lang = S.settings.lang === "ml" ? "Malayalam" : "English";
  try {
    if (Cap.sample) {
      const { blob } = await sketchBlob();
      const withImg = Cap.imgOk && Sketch.strokes.length;
      const prompt = `You are a fashion illustrator for a boutique tailor in Kerala, India.${withImg ? ` The attached image is a rough finger sketch of a ${GARMENTS[Sketch.garment].en} drawn by the designer on her phone. Follow its silhouette, neckline, sleeves, length and details closely.` : ` Design a ${GARMENTS[Sketch.garment].en}.`}
Style notes from the designer: ${notes || "none"}.
Turn it into a polished fashion design illustration. Reply with ONLY one JSON object, no markdown:
{"title": "short design name", "description": "two sentences in ${lang} the designer can read to her customer", "fabric": "suggested fabric in ${lang}", "colors": ["#hex","#hex","#hex","#hex"], "svg": "<svg ...>...</svg>"}
SVG rules: xmlns="http://www.w3.org/2000/svg", viewBox="0 0 300 400", a soft off-white background rect, a graceful fashion croquis (simple faceless figure in a light skin tone) wearing the garment in front view, garment filled with the palette using linearGradient shading, visible construction details (seams, gathers, embroidery motifs, borders, dupatta if fitting). No text, no script, no external images, no foreignObject. Under 7000 characters.`;
      const res = await Cap.sample(prompt, withImg ? { images: [blob], modelTier: "default" } : { modelTier: "default" });
      const txt = res.text || ""; const j = JSON.parse(txt.slice(txt.indexOf("{"), txt.lastIndexOf("}") + 1));
      let svg = String(j.svg || ""); if (!/^\s*<svg/i.test(svg)) throw new Error("no svg");
      if (!/xmlns=/.test(svg)) svg = svg.replace(/<svg/i, '<svg xmlns="http://www.w3.org/2000/svg"');
      const image = await rasterize(svgToUrl(svg));
      Sketch.result = { title: String(j.title || gName(Sketch.garment)).slice(0, 80), description: String(j.description || "").slice(0, 400), fabric: String(j.fabric || "").slice(0, 120), colors: Array.isArray(j.colors) ? j.colors.slice(0, 6).map(String) : [], image };
    } else if (!window.claude) {
      // Hosted on a free static host: Pollinations offers free text-to-image with no key.
      const prompt = `fashion design illustration, ${GARMENTS[Sketch.garment].en}, Indian boutique wear, ${notes}, full-length croquis, watercolor marker rendering, white background, elegant`;
      const url = `https://image.pollinations.ai/prompt/${encodeURIComponent(prompt)}?width=768&height=1024&nologo=true&seed=${Math.floor(Math.random() * 1e6)}`;
      let image = url; try { const b = await (await fetch(url)).blob(); image = await new Promise((r) => { const fr = new FileReader(); fr.onload = () => r(fr.result); fr.readAsDataURL(b); }); } catch (e) {}
      Sketch.result = { title: gName(Sketch.garment), description: notes, fabric: "", colors: [], image };
    } else { Sketch.err = t("aiNeeds"); }
  } catch (e) {
    console.warn(e);
    Sketch.err = e && e.code === "rate_limited" ? (S.settings.lang === "ml" ? "കുറച്ച് കഴിഞ്ഞ് വീണ്ടും ശ്രമിക്കൂ" : "Busy right now, try again in a minute") : e && e.code === "not_granted" ? t("aiNeeds") : t("tryAgain");
  }
  Sketch.busy = false; render();
  setTimeout(() => { const b = $("#aiBox"); b && b.scrollIntoView({ behavior: "smooth", block: "start" }); }, 60);
}

/* ============ SETTINGS ============ */
function vSettings(p = {}) {
  const st = S.settings;
  return `${topbar(esc(t("settings")))}
  <section class="glass card stagger">
    <div class="field"><span class="flabel">${esc(t("language"))}</span><div class="toggle"><button data-act="setLang" data-l="en" class="${st.lang === "en" ? "on" : ""}">English</button><button data-act="setLang" data-l="ml" class="${st.lang === "ml" ? "on" : ""}">മലയാളം</button></div></div>
    <div class="field"><span class="flabel">${esc(t("theme"))}</span><div class="toggle">${["auto", "light", "dark"].map((k) => `<button data-act="setTheme" data-th="${k}" class="${st.theme === k ? "on" : ""}">${esc(t(k))}</button>`).join("")}</div></div>
    <div class="field"><span class="flabel">${esc(t("defaultUnit"))}</span><div class="toggle"><button data-act="setUnit" data-u="in" class="${st.unit === "in" ? "on" : ""}">${esc(t("inch"))}</button><button data-act="setUnit" data-u="cm" class="${st.unit === "cm" ? "on" : ""}">${esc(t("cm"))}</button></div></div>
    <div class="field"><label for="sShop">${esc(t("shopName"))}</label><input class="input" id="sShop" value="${esc(st.shop)}"></div>
  </section>
  ${waSettingsHtml(p)}
  ${aiSettingsHtml()}
  ${supaSettingsHtml()}
  <section class="glass card"><span class="flabel">${esc(t("pin"))}</span>
    <div class="btnrow mt">${st.pinHash ? `<button class="btn ghost" data-act="pinSet">${ICON.lock}${esc(t("setPin"))}</button><button class="btn danger" data-act="pinRemove">${esc(t("removePin"))}</button>` : `<button class="btn ghost" data-act="pinSet">${ICON.lock}${esc(t("setPin"))}</button>`}</div></section>
  <section class="glass card"><span class="flabel">${esc(t("backup"))}</span>
    ${HOSTED() ? "" : `<p class="sub">${esc(Cloud.ok ? "☁ " + t("cloudOn") : t("cloudOff"))}</p>`}
    <div class="btnrow"><button class="btn ghost" data-act="exportB">${ICON.share}${esc(t("exportB"))}</button><button class="btn ghost" data-act="importB">${ICON.undo}${esc(t("importB"))}</button></div></section>
  <section class="glass card"><span class="flabel">${esc(t("installTip"))}</span>
    <p class="sub mb0">${esc(st.lang === "ml" ? "Chrome-ൽ തുറന്ന് മെനുവിൽ (⋮) “Add to Home screen” തൊടൂ. ആപ്പ് പോലെ ഫോണിൽ വരും." : "Open in Chrome, tap the ⋮ menu, then “Add to Home screen”. It opens like a normal app.")}</p></section>
  ${S.customers.some((c) => c.sample) || S.orders.some((o) => o.sample) || S.designs.some((d) => d.sample) ? `<button class="btn danger block" data-act="clearSample">${esc(t("clearSample"))}</button>` : ""}
  <p class="sub center mt">Libi Atelier · v1 · ${esc(S.customers.length)} ${esc(t("customers"))} · ${esc(S.orders.length)} ${esc(t("orders"))}</p>`;
}

/* ============ lock screen ============ */
let pinBuf = "", pinMode = null, pinFirst = "";
function showLock(mode = "unlock") {
  pinMode = mode; pinBuf = ""; pinFirst = "";
  let el = $(".lock"); if (!el) { el = document.createElement("div"); el.className = "lock"; document.body.appendChild(el); }
  el.style.background = mode === "unlock" ? "var(--bg)" : "color-mix(in srgb, var(--bg) 92%, transparent)";
  drawLock();
}
function drawLock(bad) {
  const el = $(".lock"); if (!el) return;
  const msg = pinMode === "unlock" ? t("enterPin") : pinFirst ? t("confirmPin") : t("newPin");
  el.innerHTML = `<div class="aurora" style="position:absolute"><i></i><i></i><i></i></div><div style="position:relative;display:flex;flex-direction:column;align-items:center;gap:18px">
    <div class="brand">Libi <em>Atelier</em></div><div class="muted">${esc(bad ? t("wrongPin") : msg)}</div>
    <div class="dots ${bad ? "bad" : ""}">${[0, 1, 2, 3].map((i) => `<i class="${i < pinBuf.length ? "f" : ""}"></i>`).join("")}</div>
    <div class="pad">${[1, 2, 3, 4, 5, 6, 7, 8, 9, "", 0, "⌫"].map((n) => n === "" ? (pinMode === "unlock" ? "<span></span>" : `<button class="glass" data-pin="x" style="font-size:14px">${esc(t("cancel"))}</button>`) : `<button class="glass" data-pin="${n}">${n}</button>`).join("")}</div></div>`;
}
async function pinKey(k) {
  vibe(8);
  if (k === "x") { $(".lock").remove(); return; }
  if (k === "⌫") pinBuf = pinBuf.slice(0, -1); else if (pinBuf.length < 4) pinBuf += k;
  drawLock();
  if (pinBuf.length < 4) return;
  const h = await hashPin(pinBuf);
  if (pinMode === "unlock") { if (h === S.settings.pinHash) { $(".lock").animate([{ opacity: 1 }, { opacity: 0, transform: "scale(1.04)" }], { duration: 300 }).onfinish = () => $(".lock") && $(".lock").remove(); } else { pinBuf = ""; vibe(60); drawLock(true); } return; }
  if (!pinFirst) { pinFirst = h; pinBuf = ""; drawLock(); return; }
  if (pinFirst === h) { S.settings.pinHash = h; DB.saveSettings(); $(".lock").remove(); toast(t("saved")); render(); } else { pinFirst = ""; pinBuf = ""; drawLock(true); }
}

/* ============ sheets ============ */
function sheet(html) {
  closeSheet();
  const s = document.createElement("div"); s.className = "scrim"; s.dataset.act = "closeSheet";
  const b = document.createElement("div"); b.className = "sheet"; b.innerHTML = `<div class="grab"></div>${html}`;
  document.body.append(s, b); return b;
}
function closeSheet() { $$(".scrim,.sheet").forEach((e) => e.remove()); }
function customerSheet() {
  const b = sheet(`<h3>${esc(t("pickCustomer"))}</h3><label class="search glass">${ICON.search}<input id="pq" type="search" placeholder="${esc(t("search"))}" autocomplete="off"></label><div class="list" id="pList"></div>
    <div class="section-h"><h2>+ ${esc(t("newCustomer"))}</h2></div><div class="grid2"><input class="input" id="pName" placeholder="${esc(t("name"))}"><input class="input" id="pPhone" type="tel" inputmode="tel" placeholder="${esc(t("phone"))}"></div>
    <button class="btn block mt" data-act="quickCust">${ICON.plus}${esc(t("add"))}</button>`);
  const fill = (q = "") => { $("#pList", b).innerHTML = S.customers.filter((c) => !q || c.name.toLowerCase().includes(q.toLowerCase()) || String(c.phone).includes(q)).sort((a, b2) => a.name.localeCompare(b2.name)).slice(0, 30).map((c) => `<button class="row glass" data-act="pickCust" data-id="${esc(c.id)}">${ava(c)}<div class="meta"><div class="nm">${esc(c.name)}</div><div class="ds">${esc(c.phone || "")}</div></div></button>`).join(""); };
  fill(); $("#pq", b).oninput = (e) => fill(e.target.value);
}
function addSheet() {
  sheet(`<h3>${esc(t("add"))}</h3><div class="quick" style="grid-template-columns:repeat(2,1fr)">
    <button data-act="sheetGo" data-v="orderForm" style="height:96px">${ICON.bag}${esc(t("newOrder"))}</button>
    <button data-act="sheetGo" data-v="custForm" style="height:96px">${ICON.users}${esc(t("newCustomer"))}</button>
    <button data-act="sheetMeasure" style="height:96px">${ICON.tape}${esc(t("addMeasure"))}</button>
    <button data-act="sheetGo" data-v="studio" style="height:96px">${ICON.pen}${esc(t("sketch"))}</button>
    <button data-act="sheetTxn" data-type="expense" style="height:96px">${ICON.down}${esc(t("addExpense"))}</button>
    <button data-act="sheetTxn" data-type="income" style="height:96px">${ICON.up}${esc(t("addIncome"))}</button></div>`);
}

/* ============ order card image (to send on WhatsApp) ============ */
async function orderCard(o) {
  const c = custById(o.customerId); const W = 1080, H = 1350; const cv = document.createElement("canvas"); cv.width = W; cv.height = H; const x = cv.getContext("2d");
  const g = x.createLinearGradient(0, 0, W, H); g.addColorStop(0, "#f9d7e3"); g.addColorStop(0.55, "#e6dcfb"); g.addColorStop(1, "#f7e6c4"); x.fillStyle = g; x.fillRect(0, 0, W, H);
  x.fillStyle = "rgba(255,255,255,.62)"; roundRect(x, 70, 70, W - 140, H - 140, 56); x.fill();
  x.strokeStyle = "rgba(201,77,118,.5)"; x.setLineDash([14, 12]); x.lineWidth = 3; roundRect(x, 96, 96, W - 192, H - 192, 40); x.stroke(); x.setLineDash([]);
  const ml = S.settings.lang === "ml"; const sans = ml ? "'Baloo Chettan 2', sans-serif" : "Manrope, sans-serif";
  x.fillStyle = "#2a1c2c"; x.font = "600 64px 'Bodoni Moda', Georgia, serif"; x.fillText(S.settings.shop, 150, 220);
  x.fillStyle = "#c94d76"; x.font = `700 30px ${sans}`; x.fillText(ml ? "ഓർഡർ കാർഡ്" : "ORDER CARD", 150, 275);
  let y = 360;
  if (o.designPhotos && o.designPhotos[0]) { const im = await loadImg(o.designPhotos[0]); if (im) { const s = Math.min(380 / im.width, 460 / im.height); const w = im.width * s, h = im.height * s; x.save(); roundRect(x, W - 150 - w, 330, w, h, 28); x.clip(); x.drawImage(im, W - 150 - w, 330, w, h); x.restore(); } }
  const rows = [[t("customer"), c ? c.name : "—"], [t("garment"), gName(o.garment)], [t("title"), o.title || "—"], [t("dueDate"), o.due ? new Date(o.due + "T00:00:00").toLocaleDateString(ml ? "ml-IN" : "en-IN", { day: "numeric", month: "long", year: "numeric" }) : "—"], [t("status"), t("st_" + o.status)]];
  rows.forEach(([k, v]) => { x.fillStyle = "#7a687c"; x.font = `700 26px ${sans}`; x.fillText(k, 150, y); x.fillStyle = "#2a1c2c"; x.font = `700 40px ${sans}`; wrapText(x, String(v), 150, y + 48, o.designPhotos && o.designPhotos[0] ? 420 : 780, 46); y += 120; });
  y = Math.max(y, 860) + 20;
  [[t("price"), rupee(o.price)], [t("advance"), rupee(num(o.advance) + num(o.paid))], [t("balance"), rupee(balance(o))]].forEach(([k, v], i) => {
    const bx = 150 + i * 265; x.fillStyle = "rgba(255,255,255,.85)"; roundRect(x, bx, y, 245, 150, 28); x.fill();
    x.fillStyle = "#7a687c"; x.font = `700 24px ${sans}`; x.fillText(k, bx + 26, y + 50); x.fillStyle = i === 2 ? "#b98a34" : "#2a1c2c"; x.font = "400 46px 'DM Serif Display', Georgia, serif"; x.fillText(v, bx + 26, y + 112);
  });
  x.fillStyle = "#7a687c"; x.font = `600 26px ${sans}`; x.fillText(ml ? "നന്ദി 🌸" : "Thank you 🌸", 150, H - 150);
  const blob = await new Promise((r) => cv.toBlob(r, "image/png"));
  await saveFile(`order-${(c ? c.name : "card").replace(/\W+/g, "-").toLowerCase()}.png`, blob, "image/png");
}
function roundRect(x, X, Y, w, h, r) { x.beginPath(); x.moveTo(X + r, Y); x.arcTo(X + w, Y, X + w, Y + h, r); x.arcTo(X + w, Y + h, X, Y + h, r); x.arcTo(X, Y + h, X, Y, r); x.arcTo(X, Y, X + w, Y, r); x.closePath(); }
function wrapText(x, s, X, Y, maxW, lh) { const words = s.split(" "); let line = ""; for (const w of words) { const tl = line ? line + " " + w : w; if (x.measureText(tl).width > maxW && line) { x.fillText(line, X, Y); line = w; Y += lh; } else line = tl; } x.fillText(line, X, Y); }
const loadImg = (src) => new Promise((r) => { const i = new Image(); i.onload = () => r(i); i.onerror = () => r(null); i.src = src; });

/* ============ voice entry for measurements ============ */
const ALIAS = {
  chest: ["chest", "bust", "ചെസ്റ്റ്", "നെഞ്ച്", "ബസ്റ്റ്"], upperChest: ["upper chest", "മേൽ ചെസ്റ്റ്"], underBust: ["under bust", "underbust", "അണ്ടർ ബസ്റ്റ്"],
  waist: ["waist", "വെയ്സ്റ്റ്", "വേസ്റ്റ്", "അര"], hip: ["hip", "hips", "seat", "ഹിപ്പ്", "സീറ്റ്"], shoulder: ["shoulder", "ഷോൾഡർ", "തോൾ"],
  topLength: ["top length", "ടോപ്പ് നീളം"], fullLength: ["full length", "മുഴുവൻ നീളം"], sleeveLen: ["sleeve length", "sleeve", "കൈ നീളം", "സ്ലീവ്"],
  sleeveRound: ["sleeve round", "arm round", "കൈ വണ്ണം"], armhole: ["armhole", "arm hole", "ആംഹോൾ"], neckFront: ["front neck", "neck front", "മുൻ കഴുത്ത്"],
  neckBack: ["back neck", "neck back", "പിൻ കഴുത്ത്"], slit: ["slit", "സ്ലിറ്റ്"], bottomLength: ["bottom length", "pant length", "പാന്റ് നീളം"],
  thigh: ["thigh", "തുട"], knee: ["knee", "മുട്ട്"], ankle: ["ankle", "mohri", "കണങ്കാൽ"], yoke: ["yoke", "യോക്ക്"], flare: ["flare", "ഫ്ലെയർ"],
  neckRound: ["neck round", "neck", "കഴുത്ത്"],
};
const NUMW = { zero: 0, one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10, eleven: 11, twelve: 12, thirteen: 13, fourteen: 14, fifteen: 15, sixteen: 16, seventeen: 17, eighteen: 18, nineteen: 19, twenty: 20, thirty: 30, forty: 40, fifty: 50, sixty: 60 };
function wordsToNums(s) {
  s = s.replace(/\b(twenty|thirty|forty|fifty|sixty)[\s-](one|two|three|four|five|six|seven|eight|nine)\b/g, (_, a, b) => String(NUMW[a] + NUMW[b]));
  s = s.replace(/\b(zero|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|thirteen|fourteen|fifteen|sixteen|seventeen|eighteen|nineteen|twenty|thirty|forty|fifty|sixty)\b/g, (w) => String(NUMW[w]));
  return s.replace(/(\d+)\s*(?:and a half|and half|point five|\.5|½|അര)\b/g, "$1.5").replace(/(\d+)\s*point\s*(\d)/g, "$1.$2");
}
function applySpeech(text) {
  const g = cur().p.g || ($(".chips button.on[data-g]") || {}).dataset?.g || "churidar"; const keys = GARMENTS[g] ? GARMENTS[g].keys : GARMENTS.other.keys;
  let s = wordsToNums(" " + text.toLowerCase() + " ");
  const lenKey = keys.find((k) => k === "topLength" || k === "fullLength");
  const pairs = []; keys.forEach((k) => (ALIAS[k] || []).forEach((a) => pairs.push([a, k])));
  if (lenKey) pairs.push(["length", lenKey], ["നീളം", lenKey]);
  pairs.sort((a, b) => b[0].length - a[0].length);
  let filled = 0;
  for (const [a, k] of pairs) {
    const re = new RegExp(a.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "\\s*(?:is|=|:|-)?\\s*(\\d+(?:\\.\\d+)?)", "g");
    s = s.replace(re, (_, n) => { const inp = $("#m_" + k); if (inp) { inp.value = n; inp.dispatchEvent(new Event("input", { bubbles: true })); filled++; } return " "; });
  }
  const left = s.match(/\d+(?:\.\d+)?/g);
  if (left && !filled) { // plain numbers: fill the focused field, then the next empty ones
    let order = keys.map((k) => $("#m_" + k)).filter(Boolean); const a = document.activeElement; let i = Math.max(0, order.indexOf(a));
    left.forEach((n) => { while (i < order.length && order[i].value && order[i] !== a) i++; if (order[i]) { order[i].value = n; order[i].dispatchEvent(new Event("input", { bubbles: true })); i++; } });
  }
}
let recog = null;
function toggleVoice(btn) {
  const heard = $("#heard");
  if (Cap.dictation) {
    if (Cap.dictation.active()) { Cap.dictation.stop().catch(() => {}); return; }
    Cap.dictation.onPartial(({ text }) => { if (heard) heard.textContent = text; });
    Cap.dictation.onFinal(({ text }) => { if (heard) heard.textContent = text; applySpeech(text); });
    Cap.dictation.onState(({ state }) => { const b = $("#micBtn"); if (b) b.classList.toggle("live", state === "listening" || state === "starting"); if (state === "listening" && heard) heard.textContent = t("listening"); });
    Cap.dictation.start(S.settings.lang === "ml" ? { language: "ml" } : undefined).catch((e) => { if (heard) heard.textContent = e && e.code === "unavailable" ? t("voiceOff") : ""; });
    return;
  }
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) { if (heard) heard.textContent = t("voiceOff"); return; }
  if (recog) { recog.stop(); return; }
  recog = new SR(); recog.lang = S.settings.lang === "ml" ? "ml-IN" : "en-IN"; recog.interimResults = true; recog.continuous = true;
  recog.onresult = (e) => { let fin = "", tmp = ""; for (let i = e.resultIndex; i < e.results.length; i++) (e.results[i].isFinal ? (fin += e.results[i][0].transcript) : (tmp += e.results[i][0].transcript)); if (heard) heard.textContent = fin || tmp; if (fin) applySpeech(fin); };
  recog.onstart = () => { btn.classList.add("live"); if (heard) heard.textContent = t("listening"); };
  recog.onend = () => { const b = $("#micBtn"); b && b.classList.remove("live"); recog = null; };
  recog.onerror = () => { if (heard) heard.textContent = t("voiceOff"); };
  try { recog.start(); } catch (e) { recog = null; }
}
