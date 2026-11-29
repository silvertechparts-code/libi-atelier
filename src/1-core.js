"use strict";
/* ============ Libi Atelier — core: helpers, i18n, data ============ */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const today0 = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return d; };
const dayDiff = (iso) => { if (!iso) return null; const d = new Date(iso + "T00:00:00"); return Math.round((d - today0()) / 86400000); };
const isoDate = (d = new Date()) => { const z = new Date(d.getTime() - d.getTimezoneOffset() * 60000); return z.toISOString().slice(0, 10); };
const addDays = (n) => { const d = today0(); d.setDate(d.getDate() + n); return isoDate(d); };
const num = (v) => { const n = parseFloat(String(v ?? "").replace(/[^0-9.\-]/g, "")); return isNaN(n) ? 0 : n; };
/* Omani Rial: 1 OMR = 1000 baisa, shown with 3 decimals when there are baisa */
const rupee = (n) => { const v = Math.round((+n || 0) * 1000) / 1000; return "OMR " + v.toLocaleString("en-US", { minimumFractionDigits: Number.isInteger(v) ? 0 : 3, maximumFractionDigits: 3 }); };
const vibe = (ms = 12) => { try { navigator.vibrate && navigator.vibrate(ms); } catch (e) {} };
const fmtDate = (iso) => iso ? new Date(iso + "T00:00:00").toLocaleDateString(S.settings.lang === "ml" ? "ml-IN" : "en-IN", { day: "numeric", month: "short", year: "numeric" }) : "";
const cssUrl = (u) => `url("${String(u).replace(/["\\\n\r]/g, "")}")`;

/* ---------- i18n (English default, Malayalam toggle) ---------- */
const T = {
  en: {
    home: "Home", customers: "Customers", orders: "Orders", studio: "Studio", add: "Add",
    hello: "Good day", nextDelivery: "Next delivery", inDays: "days left", dueToday: "Due today", overdue: "overdue",
    noUpcoming: "No deliveries pending", thisMonth: "This month", toCollect: "To collect", active: "Active orders",
    quick: "Quick add", newOrder: "Order", newCustomer: "Customer", sketch: "Sketch", upcoming: "Coming up",
    designs: "Designs", seeAll: "See all", income6: "Income, last 6 months", custCount: "Customers",
    search: "Search name or phone", noCustomers: "No customers yet", addFirstCustomer: "Add your first customer",
    name: "Name", phone: "Phone (WhatsApp)", notes: "Notes", isKid: "Child", photo: "Photo", save: "Save", cancel: "Cancel",
    delete: "Delete", edit: "Edit", back: "Back", measurements: "Measurements", addMeasure: "New measurements",
    noMeasure: "No measurements yet", garment: "Garment", unit: "Unit", copyPrev: "Copy previous", voice: "Speak",
    listening: "Listening… say “chest 34, waist 30”", voiceOff: "Voice entry needs the Chrome or installed version",
    date: "Date", history: "History", orderList: "Orders", noOrders: "No orders here", all: "All",
    st_new: "New", st_cutting: "Cutting", st_stitching: "Stitching", st_ready: "Ready", st_delivered: "Delivered",
    dueDate: "Delivery date", price: "Price", advance: "Advance", balance: "Balance", title: "Title / style",
    fabric: "Fabric photos", designPh: "Design photos", customer: "Customer", pickCustomer: "Choose customer",
    whatsapp: "WhatsApp", sendReady: "Tell customer it’s ready", shareCard: "Order card image", calendar: "Add reminder",
    status: "Status", markPaid: "Mark fully paid", payment: "Payment", measureUsed: "Measurements",
    sketchPad: "Sketch pad", gallery: "Gallery", brush: "Brush", eraser: "Eraser", undo: "Undo", clear: "Clear",
    guide: "Figure guide", aiDesign: "Make AI design", styleNotes: "Style notes (fabric, colour, occasion)",
    aiWorking: "Designing from your sketch…", aiNeeds: "AI design needs the Claude-hosted or online version",
    saveGallery: "Save to gallery", uploadSketch: "Upload paper sketch", addPhoto: "Add photo", category: "Category",
    noDesigns: "Your gallery is empty", settings: "Settings", language: "Language", theme: "Theme", auto: "Auto",
    light: "Light", dark: "Dark", pin: "PIN lock", setPin: "Set PIN", removePin: "Remove PIN", enterPin: "Enter PIN",
    newPin: "Choose a 4-digit PIN", confirmPin: "Enter it again", wrongPin: "Wrong PIN", shopName: "Shop name",
    backup: "Backup", exportB: "Save backup file", importB: "Restore from file", cloud: "Cloud backup",
    cloudOn: "Records sync to your Claude account", cloudOff: "Cloud backup not available here, save a backup file",
    sampleData: "Sample entries", sampleTag: "Sample", sampleNote: "These are sample entries to show how it works.", clearSample: "Clear samples",
    saved: "Saved", deleted: "Deleted", sure: "Tap again to confirm", required: "Name is required",
    kidsGrowth: "Growth since last time", ready: "Ready!", statusChanged: "Status updated",
    defaultUnit: "Default unit", inch: "inch", cm: "cm", readyMsg: "WhatsApp message when ready",
    copied: "Copied", downloaded: "File ready", restoreDone: "Backup restored", from: "from",
    customGarment: "Other", lastMeasured: "Last measured", call: "Call", newDesign: "New design",
    aiResult: "AI design", tryAgain: "Try again", useInOrder: "Use in new order", installTip: "Install on phone",
  },
  ml: {
    home: "ഹോം", customers: "കസ്റ്റമേഴ്സ്", orders: "ഓർഡറുകൾ", studio: "സ്റ്റുഡിയോ", add: "ചേർക്കുക",
    hello: "നമസ്കാരം", nextDelivery: "അടുത്ത ഡെലിവറി", inDays: "ദിവസം ബാക്കി", dueToday: "ഇന്ന് കൊടുക്കണം", overdue: "വൈകി",
    noUpcoming: "ഡെലിവറി ഒന്നും ബാക്കിയില്ല", thisMonth: "ഈ മാസം", toCollect: "കിട്ടാനുള്ളത്", active: "നടക്കുന്നവ",
    quick: "പെട്ടെന്ന് ചേർക്കാം", newOrder: "ഓർഡർ", newCustomer: "കസ്റ്റമർ", sketch: "സ്കെച്ച്", upcoming: "വരാനിരിക്കുന്നത്",
    designs: "ഡിസൈനുകൾ", seeAll: "എല്ലാം", income6: "വരുമാനം, കഴിഞ്ഞ 6 മാസം", custCount: "കസ്റ്റമേഴ്സ്",
    search: "പേര് അല്ലെങ്കിൽ ഫോൺ തിരയുക", noCustomers: "ഇതുവരെ കസ്റ്റമേഴ്സ് ഇല്ല", addFirstCustomer: "ആദ്യത്തെ കസ്റ്റമറെ ചേർക്കൂ",
    name: "പേര്", phone: "ഫോൺ (WhatsApp)", notes: "കുറിപ്പ്", isKid: "കുട്ടി", photo: "ഫോട്ടോ", save: "സേവ് ചെയ്യുക", cancel: "വേണ്ട",
    delete: "ഡിലീറ്റ്", edit: "മാറ്റുക", back: "തിരികെ", measurements: "അളവുകൾ", addMeasure: "പുതിയ അളവ്",
    noMeasure: "ഇതുവരെ അളവുകൾ ഇല്ല", garment: "ഡ്രസ്സ്", unit: "യൂണിറ്റ്", copyPrev: "പഴയത് കോപ്പി", voice: "പറയൂ",
    listening: "കേൾക്കുന്നു… “ചെസ്റ്റ് 34, വെയ്സ്റ്റ് 30” എന്ന് പറയൂ", voiceOff: "ശബ്ദം കൊണ്ട് ചേർക്കാൻ Chrome വേർഷൻ വേണം",
    date: "തീയതി", history: "പഴയ അളവുകൾ", orderList: "ഓർഡറുകൾ", noOrders: "ഇവിടെ ഓർഡറുകൾ ഇല്ല", all: "എല്ലാം",
    st_new: "പുതിയത്", st_cutting: "കട്ടിങ്", st_stitching: "തയ്യൽ", st_ready: "റെഡി", st_delivered: "കൊടുത്തു",
    dueDate: "ഡെലിവറി തീയതി", price: "വില", advance: "അഡ്വാൻസ്", balance: "ബാക്കി", title: "പേര് / സ്റ്റൈൽ",
    fabric: "തുണിയുടെ ഫോട്ടോ", designPh: "ഡിസൈൻ ഫോട്ടോ", customer: "കസ്റ്റമർ", pickCustomer: "കസ്റ്റമറെ തിരഞ്ഞെടുക്കൂ",
    whatsapp: "WhatsApp", sendReady: "റെഡിയായെന്ന് അറിയിക്കുക", shareCard: "ഓർഡർ കാർഡ് ചിത്രം", calendar: "റിമൈൻഡർ വെക്കുക",
    status: "സ്റ്റാറ്റസ്", markPaid: "മുഴുവൻ കിട്ടി", payment: "പണം", measureUsed: "അളവുകൾ",
    sketchPad: "സ്കെച്ച് പാഡ്", gallery: "ഗാലറി", brush: "ബ്രഷ്", eraser: "മായ്ക്കുക", undo: "പിന്നോട്ട്", clear: "എല്ലാം മായ്ക്കുക",
    guide: "ഫിഗർ ഗൈഡ്", aiDesign: "AI ഡിസൈൻ ഉണ്ടാക്കുക", styleNotes: "സ്റ്റൈൽ കുറിപ്പ് (തുണി, നിറം, അവസരം)",
    aiWorking: "സ്കെച്ചിൽ നിന്ന് ഡിസൈൻ ഉണ്ടാക്കുന്നു…", aiNeeds: "AI ഡിസൈന് ഓൺലൈൻ വേർഷൻ വേണം",
    saveGallery: "ഗാലറിയിൽ സേവ്", uploadSketch: "പേപ്പർ സ്കെച്ച് ചേർക്കുക", addPhoto: "ഫോട്ടോ ചേർക്കുക", category: "വിഭാഗം",
    noDesigns: "ഗാലറി കാലിയാണ്", settings: "സെറ്റിങ്സ്", language: "ഭാഷ", theme: "തീം", auto: "ഓട്ടോ",
    light: "ലൈറ്റ്", dark: "ഡാർക്ക്", pin: "PIN ലോക്ക്", setPin: "PIN വെക്കുക", removePin: "PIN മാറ്റുക", enterPin: "PIN അടിക്കൂ",
    newPin: "4 അക്ക PIN തിരഞ്ഞെടുക്കൂ", confirmPin: "ഒന്നുകൂടി അടിക്കൂ", wrongPin: "PIN തെറ്റാണ്", shopName: "ഷോപ്പിന്റെ പേര്",
    backup: "ബാക്കപ്പ്", exportB: "ബാക്കപ്പ് ഫയൽ സേവ്", importB: "ഫയലിൽ നിന്ന് തിരികെ", cloud: "ക്ലൗഡ് ബാക്കപ്പ്",
    cloudOn: "വിവരങ്ങൾ നിങ്ങളുടെ Claude അക്കൗണ്ടിൽ സേഫ്", cloudOff: "ഇവിടെ ക്ലൗഡ് ബാക്കപ്പ് ഇല്ല, ബാക്കപ്പ് ഫയൽ സേവ് ചെയ്യൂ",
    sampleData: "സാമ്പിൾ", sampleTag: "സാമ്പിൾ", sampleNote: "ഇവ ആപ്പ് കാണിക്കാനുള്ള സാമ്പിൾ വിവരങ്ങളാണ്.", clearSample: "സാമ്പിൾ കളയുക",
    saved: "സേവ് ചെയ്തു", deleted: "ഡിലീറ്റ് ചെയ്തു", sure: "ഉറപ്പാണെങ്കിൽ ഒന്നുകൂടി തൊടൂ", required: "പേര് വേണം",
    kidsGrowth: "കഴിഞ്ഞ തവണയേക്കാൾ വളർച്ച", ready: "റെഡി!", statusChanged: "സ്റ്റാറ്റസ് മാറ്റി",
    defaultUnit: "സാധാരണ യൂണിറ്റ്", inch: "ഇഞ്ച്", cm: "സെ.മീ", readyMsg: "റെഡിയാകുമ്പോൾ അയക്കുന്ന WhatsApp മെസ്സേജ്",
    copied: "കോപ്പി ചെയ്തു", downloaded: "ഫയൽ റെഡി", restoreDone: "ബാക്കപ്പ് തിരികെ കിട്ടി", from: "മുതൽ",
    customGarment: "മറ്റുള്ളവ", lastMeasured: "അവസാനം അളന്നത്", call: "വിളിക്കുക", newDesign: "പുതിയ ഡിസൈൻ",
    aiResult: "AI ഡിസൈൻ", tryAgain: "വീണ്ടും ശ്രമിക്കൂ", useInOrder: "പുതിയ ഓർഡറിൽ ചേർക്കുക", installTip: "ഫോണിൽ ഇൻസ്റ്റാൾ",
  },
};
const t = (k) => (T[S.settings.lang] || T.en)[k] ?? T.en[k] ?? k;

/* ---------- garments & measurement points ----------
   Marker geometry is drawn on a 200x340 figure: h = horizontal line, v = vertical line, c = circle. */
const MK = {
  shoulder: { t: "h", y: 60, x1: 52, x2: 148 }, upperChest: { t: "h", y: 80, x1: 57, x2: 143 },
  chest: { t: "h", y: 96, x1: 56, x2: 144 }, underBust: { t: "h", y: 114, x1: 60, x2: 140 },
  waist: { t: "h", y: 138, x1: 67, x2: 133 }, hip: { t: "h", y: 182, x1: 58, x2: 142 },
  armhole: { t: "c", cx: 58, cy: 74, r: 13 }, sleeveLen: { t: "v", x: 34, y1: 62, y2: 154 },
  sleeveRound: { t: "h", y: 104, x1: 30, x2: 50 }, neckFront: { t: "c", cx: 100, cy: 50, r: 10 },
  neckBack: { t: "v", x: 100, y1: 40, y2: 64 }, topLength: { t: "v", x: 160, y1: 60, y2: 232 },
  fullLength: { t: "v", x: 172, y1: 60, y2: 324 }, slit: { t: "v", x: 146, y1: 186, y2: 232 },
  yoke: { t: "v", x: 100, y1: 60, y2: 112 }, bottomLength: { t: "v", x: 182, y1: 138, y2: 324 },
  thigh: { t: "h", y: 208, x1: 62, x2: 99 }, knee: { t: "h", y: 262, x1: 70, x2: 97 },
  ankle: { t: "h", y: 318, x1: 72, x2: 92 }, flare: { t: "h", y: 330, x1: 36, x2: 164 },
  neckRound: { t: "c", cx: 100, cy: 43, r: 8 },
};
const MLABEL = {
  topLength: ["Top length", "ടോപ്പ് നീളം"], fullLength: ["Full length", "മുഴുവൻ നീളം"], shoulder: ["Shoulder", "ഷോൾഡർ"],
  upperChest: ["Upper chest", "മേൽ ചെസ്റ്റ്"], chest: ["Chest", "ചെസ്റ്റ്"], underBust: ["Under bust", "അണ്ടർ ബസ്റ്റ്"],
  waist: ["Waist", "വെയ്സ്റ്റ്"], hip: ["Hip / seat", "ഹിപ്പ്"], armhole: ["Armhole", "ആംഹോൾ"],
  sleeveLen: ["Sleeve length", "കൈ നീളം"], sleeveRound: ["Sleeve round", "കൈ വണ്ണം"], neckFront: ["Front neck", "മുൻ കഴുത്ത്"],
  neckBack: ["Back neck", "പിൻ കഴുത്ത്"], slit: ["Slit", "സ്ലിറ്റ്"], yoke: ["Yoke length", "യോക്ക് നീളം"],
  bottomLength: ["Bottom length", "പാന്റ് നീളം"], thigh: ["Thigh", "തുട"], knee: ["Knee", "മുട്ട്"], ankle: ["Ankle", "കണങ്കാൽ"],
  flare: ["Flare", "ഫ്ലെയർ"], neckRound: ["Neck round", "കഴുത്ത് വണ്ണം"],
};
const GARMENTS = {
  churidar: { en: "Churidar", ml: "ചുരിദാർ", keys: ["topLength", "shoulder", "chest", "waist", "hip", "armhole", "sleeveLen", "sleeveRound", "neckFront", "neckBack", "slit", "bottomLength", "thigh", "knee", "ankle"] },
  top: { en: "Top / Kurti", ml: "ടോപ്പ് / കുർത്തി", keys: ["topLength", "shoulder", "chest", "waist", "hip", "armhole", "sleeveLen", "sleeveRound", "neckFront", "neckBack"] },
  gown: { en: "Gown", ml: "ഗൗൺ", keys: ["fullLength", "shoulder", "upperChest", "chest", "underBust", "waist", "hip", "armhole", "sleeveLen", "sleeveRound", "neckFront", "neckBack", "yoke", "flare"] },
  frock: { en: "Kids’ frock", ml: "കുട്ടികളുടെ ഫ്രോക്ക്", keys: ["fullLength", "shoulder", "chest", "waist", "armhole", "sleeveLen", "sleeveRound", "neckRound", "yoke", "flare"] },
  other: { en: "Other", ml: "മറ്റുള്ളവ", keys: ["fullLength", "shoulder", "chest", "waist", "hip", "armhole", "sleeveLen", "sleeveRound", "neckFront", "neckBack"] },
};
const gName = (g) => (GARMENTS[g] || GARMENTS.other)[S.settings.lang === "ml" ? "ml" : "en"];
const mLabel = (k) => (MLABEL[k] || [k, k])[S.settings.lang === "ml" ? 1 : 0];
const STATUSES = ["new", "cutting", "stitching", "ready", "delivered"];
const DESIGN_CATS = ["churidar", "top", "gown", "frock", "other"];

/* ---------- store: IndexedDB, local-first ---------- */
const DATA_STORES = ["customers", "measurements", "orders", "designs", "txns", "stock"];
const STORES = [...DATA_STORES, "meta"];
const S = {
  customers: [], measurements: [], orders: [], designs: [], txns: [], stock: [],
  settings: { lang: "en", theme: "auto", unit: "in", pinHash: "", shop: "Libi Designs", seeded: false, currency: "OMR",
    readyEn: "Hi {name}, your {garment} is ready for pickup. Balance due: {balance}. Thank you! — {shop}",
    readyMl: "നമസ്കാരം {name}, നിങ്ങളുടെ {garment} റെഡിയായി. ബാക്കി തുക: {balance}. നന്ദി! — {shop}" },
};
const DB = {
  db: null,
  async open() {
    try {
      this.db = await new Promise((res, rej) => {
        const r = indexedDB.open("libi-atelier", 3);
        r.onupgradeneeded = () => { const d = r.result; STORES.forEach((s) => d.objectStoreNames.contains(s) || d.createObjectStore(s, { keyPath: "id" })); };
        r.onsuccess = () => { r.result.onversionchange = () => r.result.close(); res(r.result); }; r.onerror = () => rej(r.error);
      });
    } catch (e) { this.db = null; }
  },
  async all(store) {
    if (!this.db) return [];
    try { return await new Promise((res, rej) => { const q = this.db.transaction(store).objectStore(store).getAll(); q.onsuccess = () => res(q.result || []); q.onerror = () => rej(q.error); }); }
    catch (e) { return []; }
  },
  tx(store, fn) { if (!this.db) return; try { const s = this.db.transaction(store, "readwrite").objectStore(store); fn(s); } catch (e) { console.warn(e); } },
  async load() {
    await this.open();
    for (const s of DATA_STORES) S[s] = await this.all(s);
    const meta = await this.all("meta"); const st = meta.find((m) => m.id === "settings");
    if (st) Object.assign(S.settings, st.value);
  },
  put(store, obj) {
    const arr = S[store]; const i = arr.findIndex((x) => x.id === obj.id);
    obj.updatedAt = Date.now(); if (i >= 0) arr[i] = obj; else arr.push(obj);
    this.tx(store, (s) => s.put(obj)); Cloud.schedule(); return obj;
  },
  del(store, id) { S[store] = S[store].filter((x) => x.id !== id); this.tx(store, (s) => s.delete(id)); Cloud.schedule(); },
  saveSettings() { this.tx("meta", (s) => s.put({ id: "settings", value: S.settings })); },
  clearAll() { for (const s of DATA_STORES) { S[s] = []; this.tx(s, (st) => st.clear()); } },
};

/* ---------- runtime capabilities (present when opened as a Claude artifact) ---------- */
const Cap = { sample: null, dictation: null, downloads: null, db: null, user: null, uid: null, imgOk: false };
async function initCaps() {
  const c = window.claude; if (!c || !c.use) return;
  const get = (n) => c.use(n).catch(() => null);
  const [sample, dictation, downloads, db, user] = await Promise.all([get("sample"), get("dictation"), get("downloads"), get("db"), get("user")]);
  Object.assign(Cap, { sample, dictation, downloads, db, user });
  try { if (sample) { const lim = await sample.limits(); Cap.imgOk = !!(lim && lim.images); } } catch (e) {}
  try { if (user && db) Cap.uid = await user.id(); } catch (e) {}
  Cloud.ready();
  render();
}

/* ---------- cloud backup: records (no photos) into the owner's private store ---------- */
const Cloud = {
  timer: null, ok: false,
  doc(k) { return Cap.db.collection("data/users/" + Cap.uid).doc(k); },
  async ready() {
    if (!Cap.db || !Cap.uid) return;
    this.ok = true;
    const empty = !S.customers.some((c) => !c.sample) && !S.orders.some((o) => !o.sample);
    if (empty) { // fresh device: pull records back from the cloud
      try {
        const snaps = await Promise.all(["customers", "measurements", "orders", "txns", "stock"].map((k) => this.doc(k).get()));
        let got = 0;
        snaps.forEach((sn, i) => {
          const k = ["customers", "measurements", "orders", "txns", "stock"][i]; const d = sn && (sn.data ? sn.data() : sn);
          const rows = d && Array.isArray(d.rows) ? d.rows : [];
          rows.forEach((r) => { if (r && r.id && !S[k].some((x) => x.id === r.id)) { S[k].push(r); DB.tx(k, (s) => s.put(r)); got++; } });
        });
        if (got) { toast(t("restoreDone")); render(); }
      } catch (e) { console.warn("cloud pull", e); }
    }
  },
  schedule() { if (!this.ok) return; clearTimeout(this.timer); this.timer = setTimeout(() => this.push(), 2500); },
  async push() {
    if (!this.ok) return;
    const strip = (o) => { const c = { ...o }; delete c.photo; delete c.fabricPhotos; delete c.designPhotos; return c; };
    try {
      for (const k of ["customers", "measurements", "orders", "txns", "stock"]) {
        const rows = S[k].filter((x) => !x.sample).map(strip);
        await this.doc(k).set({ rows, at: Date.now() });
      }
    } catch (e) { console.warn("cloud push", e); }
  },
};

/* ---------- images: compress on the phone before storing ---------- */
function readImage(file, max = 1080, q = 0.78) {
  return new Promise((res, rej) => {
    const fr = new FileReader();
    fr.onload = () => {
      const img = new Image();
      img.onload = () => {
        const s = Math.min(1, max / Math.max(img.width, img.height));
        const c = document.createElement("canvas"); c.width = Math.round(img.width * s); c.height = Math.round(img.height * s);
        c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
        res(c.toDataURL("image/jpeg", q));
      };
      img.onerror = rej; img.src = fr.result;
    };
    fr.onerror = rej; fr.readAsDataURL(file);
  });
}
function pickImages({ multiple = false, capture = false } = {}) {
  return new Promise((res) => {
    const inp = document.createElement("input"); inp.type = "file"; inp.accept = "image/*"; inp.multiple = multiple; inp.className = "hidden-input";
    if (capture) inp.setAttribute("capture", "environment");
    inp.onchange = async () => { const out = []; for (const f of inp.files) { try { out.push(await readImage(f)); } catch (e) {} } inp.remove(); res(out); };
    document.body.appendChild(inp); inp.click();
  });
}
async function saveFile(filename, data, mime) {
  if (Cap.downloads) {
    try { await Cap.downloads.save({ filename, data }); toast(t("downloaded")); return; }
    catch (e) { if (e && e.code === "declined") return; }
  }
  try {
    const blob = data instanceof Blob ? data : new Blob([data], { type: mime || "application/octet-stream" });
    const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = filename; document.body.appendChild(a); a.click();
    setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1500);
  } catch (e) { toast("Download not available here"); }
}

/* ---------- toast & confetti ---------- */
function toast(msg) { $$(".toast").forEach((x) => x.remove()); const d = document.createElement("div"); d.className = "toast"; d.textContent = msg; document.body.appendChild(d); setTimeout(() => d.remove(), 2700); }
function confetti() {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const c = document.createElement("canvas"); c.id = "confetti"; document.body.appendChild(c);
  const dpr = devicePixelRatio || 1; c.width = innerWidth * dpr; c.height = innerHeight * dpr; const x = c.getContext("2d"); x.scale(dpr, dpr);
  const cs = getComputedStyle(document.documentElement); const cols = ["--rose", "--lilac", "--gold", "--ok"].map((v) => cs.getPropertyValue(v).trim());
  const P = Array.from({ length: 120 }, () => ({ x: innerWidth / 2, y: innerHeight * 0.45, vx: (Math.random() - 0.5) * 14, vy: -Math.random() * 14 - 4, r: Math.random() * 6 + 3, a: Math.random() * 6, va: (Math.random() - 0.5) * 0.4, c: cols[(Math.random() * 4) | 0], sq: Math.random() > 0.5 }));
  let f = 0;
  (function step() {
    x.clearRect(0, 0, innerWidth, innerHeight);
    P.forEach((p) => { p.vy += 0.35; p.vx *= 0.99; p.x += p.vx; p.y += p.vy; p.a += p.va; x.save(); x.translate(p.x, p.y); x.rotate(p.a); x.fillStyle = p.c; x.globalAlpha = Math.max(0, 1 - f / 110); if (p.sq) x.fillRect(-p.r / 2, -p.r / 4, p.r, p.r / 2); else { x.beginPath(); x.arc(0, 0, p.r / 2, 0, 7); x.fill(); } x.restore(); });
    if (++f < 110) requestAnimationFrame(step); else c.remove();
  })();
}

/* ---------- WhatsApp & calendar ---------- */
// 8 digits = Oman (968), 10 digits = India (91); numbers typed with + or 00 country code are kept
const waNumber = (p) => { const raw = String(p || "").trim(); let d = raw.replace(/\D/g, ""); if (d.startsWith("00")) d = d.slice(2); else if (raw.startsWith("+")) return d;
  if (d.length === 8) d = "968" + d; else if (d.length === 10) d = "91" + d; else if (d.length === 11 && d[0] === "0") d = "91" + d.slice(1); return d; };
const waLink = (phone, text) => `https://wa.me/${waNumber(phone)}?text=${encodeURIComponent(text)}`;
function calLink(o, c) {
  const d = (o.due || isoDate()).replace(/-/g, ""); const n = new Date(o.due + "T00:00:00"); n.setDate(n.getDate() + 1);
  const d2 = isoDate(n).replace(/-/g, "");
  const text = `Deliver: ${c ? c.name : ""} · ${gName(o.garment)}${o.title ? " · " + o.title : ""}`;
  return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(text)}&dates=${d}/${d2}&details=${encodeURIComponent("Libi Atelier order. Balance " + rupee(num(o.price) - num(o.advance)))}`;
}
async function hashPin(p) {
  try { const b = await crypto.subtle.digest("SHA-256", new TextEncoder().encode("libi:" + p)); return [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, "0")).join(""); }
  catch (e) { let h = 0; for (const ch of "libi:" + p) h = (h * 31 + ch.charCodeAt(0)) | 0; return "w" + h; }
}
