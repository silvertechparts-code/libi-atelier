/* ============ render ============ */
const VIEWS = { home: vHome, customers: vCustomers, customer: vCustomer, custForm: vCustForm, measure: vMeasure, orders: vOrders, order: vOrder, orderForm: vOrderForm, studio: vStudio, settings: vSettings };
function render() {
  const { v, p } = cur(); const app = $("#app");
  document.body.classList.toggle("ml", S.settings.lang === "ml"); document.documentElement.lang = S.settings.lang === "ml" ? "ml" : "en";
  app.innerHTML = `<main class="${R.dir === "back" ? "view-back" : R.dir === "none" ? "" : "view-in"}">${(VIEWS[v] || vHome)(p)}</main>`;
  R.dir = "in"; renderDock(); after(v, p);
}
function renderDock() {
  const tab = TABS[cur().v] || "home";
  const due = activeOrders().filter((o) => o.status !== "ready" && dayDiff(o.due) !== null && dayDiff(o.due) <= 2).length;
  const b = (k, icon, lbl, extra = "") => `<button data-act="tab" data-v="${k}" class="${tab === k ? "on" : ""}" aria-label="${esc(lbl)}">${icon}<span>${esc(lbl)}</span>${extra}</button>`;
  $("#dock").innerHTML = b("home", ICON.home, t("home")) + b("customers", ICON.users, t("customers")) +
    `<button class="fab" data-act="addSheet" aria-label="${esc(t("add"))}">${ICON.plus}</button>` +
    b("orders", ICON.bag, t("orders"), due ? `<span class="badge">${due}</span>` : "") + b("studio", ICON.pen, t("studio"));
}
function after(v, p) {
  if (v === "customers") { const q = $("#q"); q.oninput = () => { p.q = q.value; R.dir = "none"; render(); const n = $("#q"); n.focus(); n.setSelectionRange(n.value.length, n.value.length); }; if (p.q) { q.focus(); q.setSelectionRange(q.value.length, q.value.length); } }
  if (v === "custForm") {
    $("#kidT").onclick = (e) => { const b = e.target.closest("button"); if (!b) return; $$("#kidT button").forEach((x) => x.classList.toggle("on", x === b)); };
    $("#custForm").onsubmit = (e) => { e.preventDefault(); saveCustomer(p); };
  }
  if (v === "measure") bindMeasure(p);
  if (v === "orderForm") $("#orderForm").onsubmit = (e) => { e.preventDefault(); saveOrder(p); };
  if (v === "studio" && (p.tab || "sketch") === "sketch") { initSketch(); const n = $("#skNotes"); n && (n.oninput = () => (Sketch.notes = n.value)); }
  if (v === "settings") {
    const sh = $("#sShop"); sh.onchange = () => { S.settings.shop = sh.value.trim() || "Libi Designs"; DB.saveSettings(); toast(t("saved")); };
    const wa = $("#sWa"); wa.onchange = () => { const L = S.settings.lang === "ml" ? "ml" : "en"; S.settings.wa = S.settings.wa || {}; S.settings.wa[wa.dataset.k] = { ...(S.settings.wa[wa.dataset.k] || {}), [L]: wa.value }; DB.saveSettings(); toast(t("saved")); };
  }
}
function bindMeasure(p) {
  const keys = GARMENTS[p.g || ($(".chips button.on[data-g]") || {}).dataset.g].keys;
  const cap = $("#figCap");
  const mark = () => $$(".mf input").forEach((i) => { const mk = $(`.mk[data-k="${i.name}"]`); mk && mk.classList.toggle("done", !!i.value); });
  const focusK = (k) => { $$(".mk").forEach((m) => m.classList.toggle("on", m.dataset.k === k)); $$(".mf").forEach((m) => m.classList.toggle("on", m.dataset.k === k)); cap.textContent = mLabel(k); };
  $$(".mf input").forEach((inp, i) => {
    inp.onfocus = () => focusK(inp.name);
    inp.oninput = () => { inp.value = inp.value.replace(/[^0-9.]/g, ""); mark(); };
    inp.onkeydown = (e) => { if (e.key === "Enter") { e.preventDefault(); const nx = $$(".mf input")[i + 1]; nx ? nx.focus() : $("#mDate").focus(); } };
  });
  $$(".mk").forEach((m) => m.addEventListener("click", () => { const i = $("#m_" + m.dataset.k); i && i.focus(); }));
  focusK(keys[0]); mark();
  $("#mForm").onsubmit = (e) => { e.preventDefault(); saveMeasure(p); };
  p.g = p.g || ($(".chips button.on[data-g]") || {}).dataset.g;
}
const mValues = () => { const o = {}; $$(".mf input").forEach((i) => { if (i.value) o[i.name] = i.value; }); return o; };

/* ============ saves ============ */
function saveCustomer(p) {
  const name = $("#cName").value.trim(); if (!name) { toast(t("required")); $("#cName").focus(); return; }
  const old = p.id ? custById(p.id) : null;
  const c = { ...(old || { id: uid(), createdAt: Date.now() }), name, phone: $("#cPhone").value.trim(), notes: $("#cNotes").value.trim(), kid: !!$("#kidT button.on[data-kid='1']"), photo: p._photo !== undefined ? p._photo : old ? old.photo : "" };
  delete c.sample; DB.put("customers", c); vibe(); toast(t("saved"));
  if (old) back(); else { R.stack.pop(); go("customer", { id: c.id }); }
}
function saveMeasure(p) {
  const old = p.mid ? S.measurements.find((m) => m.id === p.mid) : null;
  const m = { ...(old || { id: uid(), createdAt: Date.now() }), customerId: p.cid, garment: p.g, unit: p.unit || (old && old.unit) || S.settings.unit, values: mValues(), date: $("#mDate").value || isoDate(), notes: $("#mNotes").value.trim() };
  delete m.sample; DB.put("measurements", m); vibe(); toast(t("saved")); back();
}
function syncDraft(p) {
  const d = p._draft; if (!d || !$("#oTitle")) return d;
  d.title = $("#oTitle").value; d.due = $("#oDue").value; d.price = $("#oPrice").value; d.advance = $("#oAdv").value; d.notes = $("#oNotes").value; return d;
}
function saveOrder(p) {
  const d = syncDraft(p); if (!d.customerId) { toast(t("pickCustomer")); customerSheet(); return; }
  const old = p.id ? S.orders.find((o) => o.id === p.id) : null;
  const latestM = S.measurements.filter((m) => m.customerId === d.customerId && m.garment === d.garment).sort((a, b) => b.date.localeCompare(a.date))[0];
  const o = { ...(old || { id: uid(), createdAt: Date.now(), status: "new", paid: 0 }), ...d, price: num(d.price), advance: num(d.advance), measurementId: (old && old.garment === d.garment && old.measurementId) || (latestM ? latestM.id : "") };
  delete o._draft; delete o.sample; DB.put("orders", o); vibe(); toast(t("saved"));
  R.stack.pop(); if (old) { R.dir = "back"; render(); } else go("order", { id: o.id });
}

/* ============ actions (one delegated click handler) ============ */
const confirmTap = {}; // two-tap confirm for deletes (no browser dialogs)
function confirmTwice(el, key) { if (confirmTap[key] && Date.now() - confirmTap[key] < 3000) { delete confirmTap[key]; return true; } confirmTap[key] = Date.now(); toast(t("sure")); el.animate([{ transform: "translateX(-6px)" }, { transform: "translateX(6px)" }, { transform: "none" }], { duration: 260 }); return false; }
const A = {
  back, go: (el) => { const d = el.dataset; closeSheet(); go(d.v, { id: d.id || undefined, cid: d.cid, mid: d.mid, g: d.g, tab: d.tab }); },
  tab: (el) => { const v = el.dataset.v; if ((TABS[cur().v] || "home") === v && cur().v === v) return; go(v, {}, { root: true }); },
  addSheet, closeSheet, sheetGo: (el) => { closeSheet(); go(el.dataset.v); },
  sheetMeasure: () => { closeSheet(); go("customers", {}, { root: true }); toast(S.settings.lang === "ml" ? "കസ്റ്റമറെ തിരഞ്ഞെടുക്കൂ" : "Choose a customer"); },
  openCustomer: (el) => go("customer", { id: el.dataset.id }), openOrder: (el) => go("order", { id: el.dataset.id }),
  copy: async (el) => { try { await navigator.clipboard.writeText(el.dataset.text); toast(t("copied")); } catch (e) { toast(el.dataset.text); } },
  custPhoto: async () => { const [u] = await pickImages({ capture: false }); if (u) { const p = cur().p; p._photo = u; const b = $("[data-act=custPhoto]"); b.style.backgroundImage = cssUrl(u); b.innerHTML = ""; } },
  delCustomer: (el) => { if (!confirmTwice(el, "c" + el.dataset.id)) return; const id = el.dataset.id; DB.del("customers", id); S.measurements.filter((m) => m.customerId === id).forEach((m) => DB.del("measurements", m.id)); toast(t("deleted")); go("customers", {}, { root: true }); },
  mGarment: (el) => { const p = cur().p; p._vals = { ...(p._vals || {}), ...mValues() }; p.g = el.dataset.g; R.dir = "none"; render(); },
  mUnit: (el) => { const p = cur().p; p._vals = mValues(); p.unit = el.dataset.u; R.dir = "none"; render(); },
  mCopy: () => { const p = cur().p; const prev = S.measurements.filter((m) => m.customerId === p.cid && m.garment === p.g && m.id !== p.mid).sort((a, b) => b.date.localeCompare(a.date))[0]; if (!prev) return; p._vals = { ...prev.values }; p.unit = prev.unit; R.dir = "none"; render(); toast(t("copied")); },
  mVoice: (el) => toggleVoice(el),
  delMeasure: (el) => { if (!confirmTwice(el, "m" + el.dataset.id)) return; DB.del("measurements", el.dataset.id); toast(t("deleted")); back(); },
  oFilter: (el) => { cur().p.f = el.dataset.f; R.dir = "none"; render(); },
  setStatus: (el) => {
    const o = S.orders.find((x) => x.id === el.dataset.id); if (!o || o.status === el.dataset.s) return;
    o.status = el.dataset.s; if (o.status === "delivered") o.deliveredAt = Date.now(); DB.put("orders", o); vibe(20);
    R.dir = "none"; render(); if (o.status === "ready") { confetti(); toast(t("ready")); } else toast(t("statusChanged"));
  },
  markPaid: (el) => { const o = S.orders.find((x) => x.id === el.dataset.id); o.paid = num(o.paid) + balance(o); DB.put("orders", o); vibe(); R.dir = "none"; render(); toast(t("saved")); },
  shareCard: (el) => orderCard(S.orders.find((x) => x.id === el.dataset.id)),
  pickCustomer: () => { syncDraft(cur().p); customerSheet(); },
  pickCust: (el) => { const p = cur().p; syncDraft(p).customerId = el.dataset.id; closeSheet(); R.dir = "none"; render(); },
  quickCust: () => { const n = $("#pName").value.trim(); if (!n) { toast(t("required")); return; } const c = DB.put("customers", { id: uid(), createdAt: Date.now(), name: n, phone: $("#pPhone").value.trim(), notes: "", kid: false, photo: "" }); A.pickCust({ dataset: { id: c.id } }); },
  oGarment: (el) => { const p = cur().p; syncDraft(p).garment = el.dataset.g; R.dir = "none"; render(); },
  oAddPh: async (el) => { const p = cur().p; syncDraft(p); const imgs = await pickImages({ multiple: true }); p._draft[el.dataset.kind].push(...imgs); R.dir = "none"; render(); },
  oDelPh: (el) => { const p = cur().p; syncDraft(p); p._draft[el.dataset.kind].splice(+el.dataset.i, 1); R.dir = "none"; render(); },
  oFromGallery: () => { syncDraft(cur().p); sheet(`<h3>${esc(t("gallery"))}</h3><div class="photos">${S.designs.slice().reverse().map((d) => `<button class="ph" data-act="oPickDesign" data-id="${esc(d.id)}" style="background-image:${esc(cssUrl(d.image))}" aria-label="${esc(d.title || "")}"></button>`).join("")}</div>`); },
  oPickDesign: (el) => { const d = S.designs.find((x) => x.id === el.dataset.id); cur().p._draft.designPhotos.push(d.image); closeSheet(); R.dir = "none"; render(); },
  delOrder: (el) => { if (!confirmTwice(el, "o" + el.dataset.id)) return; DB.del("orders", el.dataset.id); toast(t("deleted")); go("orders", {}, { root: true }); },
  viewImg: (el) => viewer(el.dataset.src),
  // studio
  sTab: (el) => { cur().p.tab = el.dataset.tab; R.dir = "none"; render(); },
  skGarment: (el) => { Sketch.garment = el.dataset.g; R.dir = "none"; render(); },
  skColor: (el) => { Sketch.color = el.dataset.c; Sketch.erase = false; R.dir = "none"; render(); },
  skErase: () => { Sketch.erase = !Sketch.erase; R.dir = "none"; render(); },
  skSize: (el) => { Sketch.size = +el.dataset.s; R.dir = "none"; render(); },
  skUndo: () => { Sketch.strokes.pop(); initSketch(); },
  skClear: (el) => { if (!Sketch.strokes.length || !confirmTwice(el, "sk")) return; Sketch.strokes = []; Sketch.result = null; R.dir = "none"; render(); },
  skGuide: () => { Sketch.guide = !Sketch.guide; R.dir = "none"; render(); },
  skUpload: async () => { const [u] = await pickImages({ capture: false }); if (!u) return; Sketch.strokes = [{ img: u, pts: [[0, 0]] }]; Sketch.guide = false; R.dir = "none"; render(); },
  skAI: () => runAI(),
  skSave: async () => { if (!Sketch.strokes.length) return; const { url } = await sketchBlob(); DB.put("designs", { id: uid(), createdAt: Date.now(), image: url, title: (Sketch.notes || gName(Sketch.garment)).slice(0, 60), category: Sketch.garment, source: "sketch" }); vibe(); toast(t("saved")); },
  aiSave: () => { const r = Sketch.result; if (!r) return; DB.put("designs", { id: uid(), createdAt: Date.now(), image: r.image, title: r.title, notes: r.description, category: Sketch.garment, source: "ai" }); vibe(); toast(t("saved")); },
  aiOrder: () => { const r = Sketch.result; if (!r) return; go("orderForm", { g: Sketch.garment, designImg: r.image }); },
  gCat: (el) => { cur().p.cat = el.dataset.c; R.dir = "none"; render(); },
  gAdd: async () => { const imgs = await pickImages({ multiple: true }); const cat = cur().p.cat && cur().p.cat !== "all" ? cur().p.cat : "other"; imgs.forEach((u) => DB.put("designs", { id: uid(), createdAt: Date.now(), image: u, title: "", category: cat, source: "photo" })); if (imgs.length) { toast(t("saved")); R.dir = "none"; render(); } },
  gView: (el) => { const d = S.designs.find((x) => x.id === el.dataset.id); viewer(d.image, d); },
  gDel: (el) => { if (!confirmTwice(el, "g" + el.dataset.id)) return; DB.del("designs", el.dataset.id); $(".viewer") && $(".viewer").remove(); R.dir = "none"; render(); toast(t("deleted")); },
  gOrder: (el) => { const d = S.designs.find((x) => x.id === el.dataset.id); $(".viewer") && $(".viewer").remove(); go("orderForm", { g: d.category, designImg: d.image }); },
  closeViewer: () => $(".viewer") && $(".viewer").remove(),
  // settings
  setLang: (el) => { S.settings.lang = el.dataset.l; DB.saveSettings(); R.dir = "none"; render(); },
  setTheme: (el) => { S.settings.theme = el.dataset.th; DB.saveSettings(); applyTheme(); R.dir = "none"; render(); },
  setUnit: (el) => { S.settings.unit = el.dataset.u; DB.saveSettings(); R.dir = "none"; render(); },
  pinSet: () => showLock("set"), pinRemove: () => { S.settings.pinHash = ""; DB.saveSettings(); R.dir = "none"; render(); toast(t("saved")); },
  exportB: () => saveFile(`libi-backup-${isoDate()}.json`, JSON.stringify({ app: "libi-atelier", v: 1, at: Date.now(), customers: S.customers, measurements: S.measurements, orders: S.orders, designs: S.designs, settings: { ...S.settings, pinHash: "", geminiKey: "", supaKey: "" } }), "application/json"),
  importB: () => {
    const inp = document.createElement("input"); inp.type = "file"; inp.accept = "application/json,.json"; inp.className = "hidden-input";
    inp.onchange = async () => { try { const j = JSON.parse(await inp.files[0].text()); if (j.app !== "libi-atelier") throw 0; ["customers", "measurements", "orders", "designs"].forEach((k) => (j[k] || []).forEach((r) => r && r.id && DB.put(k, r))); toast(t("restoreDone")); render(); } catch (e) { toast("Not a Libi backup file"); } inp.remove(); };
    document.body.appendChild(inp); inp.click();
  },
  clearSample: () => { ["customers", "measurements", "orders", "designs"].forEach((k) => S[k].filter((x) => x.sample).forEach((x) => DB.del(k, x.id))); R.dir = "none"; render(); toast(t("deleted")); },
};
function viewer(src, d) {
  const v = document.createElement("div"); v.className = "viewer"; v.dataset.act = "closeViewer";
  v.innerHTML = `<img src="${esc(src)}" alt="">${d ? `<div class="btnrow"><button class="btn" data-act="gOrder" data-id="${esc(d.id)}">${ICON.bag}${esc(t("useInOrder"))}</button><button class="btn danger" style="color:#fff" data-act="gDel" data-id="${esc(d.id)}">${ICON.trash}${esc(t("delete"))}</button></div>` : ""}`;
  document.body.appendChild(v);
}
document.addEventListener("click", (e) => {
  const pin = e.target.closest("[data-pin]"); if (pin) { pinKey(pin.dataset.pin); return; }
  const el = e.target.closest("[data-act]"); if (!el) return;
  if (el.dataset.act === "closeViewer" && e.target.closest(".viewer button")) return;
  const fn = A[el.dataset.act]; if (!fn) return;
  if (el.tagName === "BUTTON" || el.dataset.act === "closeSheet" || el.dataset.act === "closeViewer") e.preventDefault();
  fn(el, e);
});
function applyTheme() { const th = S.settings.theme; if (th === "auto") document.documentElement.removeAttribute("data-theme"); else document.documentElement.setAttribute("data-theme", th); }

/* ============ sample data (marked, removable) ============ */
function sampleDesign(c1, c2, c3, flare) {
  return svgToUrl(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 400"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient></defs>
  <rect width="300" height="400" fill="#fbf6f2"/><circle cx="150" cy="52" r="20" fill="#e9c6a8"/><rect x="143" y="70" width="14" height="14" fill="#e9c6a8"/>
  <path d="M118 88 Q150 80 182 88 L196 150 Q178 160 170 168 L176 ${flare ? 360 : 250} Q150 ${flare ? 372 : 258} 124 ${flare ? 360 : 250} L130 168 Q122 160 104 150 Z" fill="url(#g)"/>
  <path d="M118 88 L96 170 L106 172 L124 110 M182 88 L204 170 L194 172 L176 110" fill="${c2}" opacity=".85"/>
  <path d="M${flare ? "70 360 Q150 392 230 360 L176 170 L124 170 Z" : "126 250 L122 360 L140 360 L150 262 L160 360 L178 360 L174 250 Z"}" fill="${flare ? "url(#g)" : c3}" opacity="${flare ? 0.9 : 1}"/>
  <path d="M132 92 Q150 112 168 92" fill="none" stroke="${c3}" stroke-width="3"/><g fill="${c3}">${[0, 1, 2, 3, 4].map((i) => `<circle cx="${130 + i * 10}" cy="${172}" r="2.5"/>`).join("")}</g>
  <path d="M112 ${flare ? 330 : 236} Q150 ${flare ? 350 : 246} 188 ${flare ? 330 : 236}" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="2" stroke-dasharray="4 4"/></svg>`);
}
async function seed() {
  const now = new Date(); const ago = (mo, d = 3) => new Date(now.getFullYear(), now.getMonth() - mo, d).getTime();
  const C = [
    { id: "s_c1", name: "Anjali Thomas", phone: "92345678", notes: "Prefers cotton, likes boat neck.", kid: false },
    { id: "s_c2", name: "Meera Nair", phone: "99876543", notes: "", kid: false },
    { id: "s_c3", name: "Fathima Rasheed", phone: "95512340", notes: "Wedding in December.", kid: false },
    { id: "s_c4", name: "Diya (Anjali's daughter)", phone: "92345678", notes: "Age 6", kid: true },
  ].map((c) => ({ ...c, sample: true, photo: "", createdAt: ago(5) }));
  const M = [
    { id: "s_m1", customerId: "s_c1", garment: "churidar", unit: "in", date: isoDate(new Date(ago(2))), values: { topLength: "40", shoulder: "14", chest: "36", waist: "32", hip: "38", armhole: "16", sleeveLen: "18", sleeveRound: "11", neckFront: "7", neckBack: "4", slit: "10", bottomLength: "38", thigh: "22", knee: "15", ankle: "10" }, notes: "Slightly loose at waist" },
    { id: "s_m2", customerId: "s_c2", garment: "top", unit: "in", date: isoDate(new Date(ago(1))), values: { topLength: "28", shoulder: "14.5", chest: "38", waist: "34", hip: "40", armhole: "17", sleeveLen: "8", sleeveRound: "12", neckFront: "6.5", neckBack: "3" }, notes: "" },
    { id: "s_m3", customerId: "s_c3", garment: "gown", unit: "in", date: isoDate(new Date(ago(0, 1))), values: { fullLength: "56", shoulder: "14", upperChest: "33", chest: "35", underBust: "30", waist: "29", hip: "37", armhole: "15.5", sleeveLen: "22", sleeveRound: "10.5", neckFront: "6", neckBack: "5", yoke: "14", flare: "120" }, notes: "" },
    { id: "s_m4", customerId: "s_c4", garment: "frock", unit: "in", date: isoDate(new Date(ago(6))), values: { fullLength: "22", shoulder: "9", chest: "22", waist: "21", armhole: "10", sleeveLen: "4", sleeveRound: "7.5", neckRound: "11", yoke: "6", flare: "60" }, notes: "" },
    { id: "s_m5", customerId: "s_c4", garment: "frock", unit: "in", date: isoDate(new Date(ago(0, 1))), values: { fullLength: "24", shoulder: "9.5", chest: "23", waist: "21.5", armhole: "10.5", sleeveLen: "4", sleeveRound: "8", neckRound: "11.5", yoke: "6.5", flare: "64" }, notes: "Grew 2 inches!" },
  ].map((m) => ({ ...m, sample: true, createdAt: Date.now() }));
  const D = [
    { id: "s_d1", image: await rasterize(sampleDesign("#f4b6c8", "#c94d76", "#e8b95e", true)), title: "Blush Anarkali gown", category: "gown" },
    { id: "s_d2", image: await rasterize(sampleDesign("#cbbcf5", "#7d62cc", "#f4d9a3", false)), title: "Lilac straight churidar", category: "churidar" },
    { id: "s_d3", image: await rasterize(sampleDesign("#ffe1a8", "#e8a33d", "#c94d76", true)), title: "Sunflower party frock", category: "frock" },
  ].map((d) => ({ ...d, sample: true, source: "sample", createdAt: Date.now() }));
  const O = [
    { id: "s_o1", customerId: "s_c3", garment: "gown", title: "Blush Anarkali, zardosi yoke", status: "stitching", due: addDays(2), price: 22, advance: 10, createdAt: ago(0, 2), designPhotos: [D[0].image] },
    { id: "s_o2", customerId: "s_c1", garment: "churidar", title: "Cotton churidar, boat neck", status: "cutting", due: addDays(5), price: 6.5, advance: 2.5, createdAt: ago(0, 4), designPhotos: [D[1].image] },
    { id: "s_o3", customerId: "s_c4", garment: "frock", title: "Birthday frock, layered", status: "ready", due: addDays(1), price: 5, advance: 2, createdAt: ago(0, 6), designPhotos: [D[2].image] },
    { id: "s_o4", customerId: "s_c2", garment: "top", title: "Short kurti, printed rayon", status: "new", due: addDays(9), price: 4, advance: 1.5, createdAt: ago(0, 7) },
    { id: "s_o5", customerId: "s_c2", garment: "top", title: "Onam kurti", status: "delivered", due: addDays(-20), price: 7, advance: 7, createdAt: ago(1, 10) },
    { id: "s_o6", customerId: "s_c1", garment: "churidar", title: "Silk churidar", status: "delivered", due: addDays(-50), price: 10, advance: 10, createdAt: ago(2, 8) },
    { id: "s_o7", customerId: "s_c3", garment: "top", title: "Party top", status: "delivered", due: addDays(-80), price: 8.5, advance: 8.5, createdAt: ago(3, 8) },
    { id: "s_o8", customerId: "s_c4", garment: "frock", title: "School day frock", status: "delivered", due: addDays(-110), price: 4.5, advance: 4.5, createdAt: ago(4, 8) },
  ].map((o) => ({ fabricPhotos: [], designPhotos: [], notes: "", paid: 0, ...o, sample: true }));
  C.forEach((x) => DB.put("customers", x)); M.forEach((x) => DB.put("measurements", x)); D.forEach((x) => DB.put("designs", x)); O.forEach((x) => DB.put("orders", x));
  S.settings.seeded = true; DB.saveSettings();
}

/* ============ boot ============ */
(async function boot() {
  await DB.load(); applyTheme();
  if (S.settings.pinHash) showLock("unlock");
  if (!S.settings.seeded && !S.customers.length) await seed();
  if (S.settings.currency !== "OMR") { // switched from rupees: refresh the sample entries in rials
    const hadSample = S.orders.some((o) => o.sample);
    ["customers", "measurements", "orders", "designs"].forEach((k) => S[k].filter((x) => x.sample).forEach((x) => DB.del(k, x.id)));
    if (hadSample) await seed();
    S.settings.currency = "OMR"; DB.saveSettings();
  }
  render();
  initCaps();
  setTimeout(() => Supa.load().catch((e) => console.warn("supabase load", e)), 0);
  if ("serviceWorker" in navigator && !window.claude && location.protocol === "https:") navigator.serviceWorker.register("sw.js").catch(() => {});
})();
