/* ============ v1.1: WhatsApp templates, Gemini AI, Supabase cloud backup ============ */
const HOSTED = () => !window.claude;

/* ---------- WhatsApp one-tap messages ---------- */
const WA_KINDS = ["confirm", "remind", "ready", "pay"];
const WA_DEFAULT = {
  confirm: { en: "Hi {name}, we have received your {garment} order ({title}). Delivery on {date}. Total {price}, advance received {advance}. Thank you! — {shop}",
    ml: "നമസ്കാരം {name}, നിങ്ങളുടെ {garment} ഓർഡർ ({title}) കിട്ടി. ഡെലിവറി {date}-ന്. ആകെ {price}, അഡ്വാൻസ് {advance} കിട്ടി. നന്ദി! — {shop}" },
  remind: { en: "Hi {name}, a quick reminder: your {garment} will be ready on {date}. — {shop}",
    ml: "നമസ്കാരം {name}, ഒരു ഓർമ്മപ്പെടുത്തൽ: നിങ്ങളുടെ {garment} {date}-ന് റെഡിയാകും. — {shop}" },
  ready: { en: "Hi {name}, your {garment} is ready for pickup. Balance due: {balance}. Thank you! — {shop}",
    ml: "നമസ്കാരം {name}, നിങ്ങളുടെ {garment} റെഡിയായി. ബാക്കി തുക: {balance}. നന്ദി! — {shop}" },
  pay: { en: "Hi {name}, a gentle reminder that {balance} is pending for your {garment}. Thank you! — {shop}",
    ml: "നമസ്കാരം {name}, നിങ്ങളുടെ {garment}-ന്റെ ബാക്കി {balance} തരാനുണ്ട്. നന്ദി! — {shop}" },
};
Object.assign(T.en, { wa_confirm: "Order received", wa_remind: "Delivery reminder", wa_ready: "Ready for pickup", wa_pay: "Payment reminder",
  waToSend: "WhatsApp to send today", waSentAt: "sent", waTemplates: "WhatsApp messages", noPhone: "Add a phone number to send WhatsApp",
  aiKey: "Free AI key (Google Gemini)", aiKeyHelp: "Get a free key at aistudio.google.com/apikey, paste it here. It stays on this phone only.",
  aiKeySaved: "AI key saved", aiTest: "Test key", aiOk: "AI key works", aiBad: "Key did not work", photoStyle: "Photo-style version",
  cloudSetup: "Cloud backup (Supabase, free)", supaUrl: "Project URL", supaKey: "anon public key", connect: "Connect",
  email: "Email", sendLink: "Send login link", linkSent: "Login link sent. Open it on this phone.", syncNow: "Sync now", signOut: "Sign out",
  lastSync: "Last sync", signedInAs: "Signed in as", setupGuide: "Setup guide", syncing: "Syncing…", synced: "Synced", syncFail: "Sync failed, will retry" });
Object.assign(T.ml, { wa_confirm: "ഓർഡർ കിട്ടി", wa_remind: "ഡെലിവറി ഓർമ്മ", wa_ready: "റെഡിയായി", wa_pay: "പണം ഓർമ്മ",
  waToSend: "ഇന്ന് അയക്കേണ്ട WhatsApp", waSentAt: "അയച്ചു", waTemplates: "WhatsApp മെസ്സേജുകൾ", noPhone: "WhatsApp അയക്കാൻ ഫോൺ നമ്പർ ചേർക്കൂ",
  aiKey: "ഫ്രീ AI കീ (Google Gemini)", aiKeyHelp: "aistudio.google.com/apikey-ൽ നിന്ന് ഫ്രീ കീ എടുത്ത് ഇവിടെ പേസ്റ്റ് ചെയ്യൂ. ഇത് ഈ ഫോണിൽ മാത്രം നിൽക്കും.",
  aiKeySaved: "AI കീ സേവ് ചെയ്തു", aiTest: "കീ ടെസ്റ്റ്", aiOk: "AI കീ ശരിയാണ്", aiBad: "കീ പ്രവർത്തിച്ചില്ല", photoStyle: "ഫോട്ടോ പോലെയുള്ള വേർഷൻ",
  cloudSetup: "ക്ലൗഡ് ബാക്കപ്പ് (Supabase, ഫ്രീ)", supaUrl: "Project URL", supaKey: "anon public key", connect: "കണക്ട്",
  email: "ഇമെയിൽ", sendLink: "ലോഗിൻ ലിങ്ക് അയക്കുക", linkSent: "ലോഗിൻ ലിങ്ക് അയച്ചു. ഈ ഫോണിൽ തുറക്കൂ.", syncNow: "ഇപ്പോൾ സിങ്ക്", signOut: "സൈൻ ഔട്ട്",
  lastSync: "അവസാന സിങ്ക്", signedInAs: "ലോഗിൻ ചെയ്തത്", setupGuide: "സെറ്റപ്പ് ഗൈഡ്", syncing: "സിങ്ക് ചെയ്യുന്നു…", synced: "സിങ്ക് ആയി", syncFail: "സിങ്ക് പരാജയപ്പെട്ടു, വീണ്ടും ശ്രമിക്കും" });

function waText(kind, o) {
  const c = custById(o.customerId); const L = S.settings.lang === "ml" ? "ml" : "en";
  const tpl = (S.settings.wa && S.settings.wa[kind] && S.settings.wa[kind][L]) || WA_DEFAULT[kind][L];
  const map = { name: c ? c.name : "", garment: gName(o.garment), title: o.title || gName(o.garment), date: o.due ? fmtDate(o.due) : "", price: rupee(o.price), advance: rupee(num(o.advance) + num(o.paid)), balance: rupee(balance(o)), shop: S.settings.shop };
  return tpl.replace(/\{(\w+)\}/g, (m, k) => (k in map ? map[k] : m));
}
function waButtons(o, { compact = false } = {}) {
  const c = custById(o.customerId); if (!c || !c.phone) return `<p class="sub mb0">${esc(t("noPhone"))}</p>`;
  const suggested = o.status === "new" ? "confirm" : o.status === "ready" ? "ready" : o.status === "delivered" ? "pay" : "remind";
  const kinds = compact ? [suggested] : WA_KINDS;
  return `<div class="wa-grid">${kinds.map((k) => {
    const sent = o.waSent && o.waSent[k];
    return `<a class="wa-btn ${k === suggested ? "hot" : ""}" href="${esc(waLink(c.phone, waText(k, o)))}" target="_blank" rel="noopener" data-act="waSent" data-id="${esc(o.id)}" data-k="${k}">${ICON.wa}<span>${esc(t("wa_" + k))}</span>${sent ? `<small>✓ ${esc(t("waSentAt"))}</small>` : ""}</a>`;
  }).join("")}</div>`;
}
/* Orders that need a message today: confirm new orders, remind 1-2 days before, ready, balance pending after delivery */
function waQueue() {
  const out = [];
  S.orders.forEach((o) => {
    const c = custById(o.customerId); if (!c || !c.phone) return; const s = o.waSent || {}; const d = dayDiff(o.due);
    if (o.status === "ready" && !s.ready) out.push([o, "ready"]);
    else if (o.status === "new" && !s.confirm) out.push([o, "confirm"]);
    else if (o.status !== "ready" && o.status !== "delivered" && d !== null && d >= 0 && d <= 2 && !s.remind) out.push([o, "remind"]);
    else if (o.status === "delivered" && balance(o) > 0 && !s.pay) out.push([o, "pay"]);
  });
  return out.slice(0, 6);
}
function waQueueHtml() {
  const q = waQueue(); if (!q.length) return "";
  return `<div class="section-h"><h2>${esc(t("waToSend"))}</h2></div><div class="list stagger">${q.map(([o, k]) => {
    const c = custById(o.customerId);
    return `<div class="row glass">${ava(c)}<div class="meta"><div class="nm">${esc(c.name)}</div><div class="ds">${esc(t("wa_" + k))} · ${esc(gName(o.garment))}</div></div>
      <a class="btn sm wa" href="${esc(waLink(c.phone, waText(k, o)))}" target="_blank" rel="noopener" data-act="waSent" data-id="${esc(o.id)}" data-k="${k}">${ICON.wa}</a></div>`;
  }).join("")}</div>`;
}
A.waSent = (el) => { const o = S.orders.find((x) => x.id === el.dataset.id); if (!o) return; o.waSent = { ...(o.waSent || {}), [el.dataset.k]: Date.now() }; DB.put("orders", o); setTimeout(() => { R.dir = "none"; render(); }, 400); };
A.waKind = (el) => { cur().p.waK = el.dataset.k; R.dir = "none"; render(); };
function waSettingsHtml(p) {
  const k = p.waK || "confirm"; const L = S.settings.lang === "ml" ? "ml" : "en";
  const val = (S.settings.wa && S.settings.wa[k] && S.settings.wa[k][L]) || WA_DEFAULT[k][L];
  return `<section class="glass card"><span class="flabel">${esc(t("waTemplates"))}</span>
    <div class="chips mt" style="margin-bottom:10px">${WA_KINDS.map((x) => `<button data-act="waKind" data-k="${x}" class="${x === k ? "on" : ""}">${esc(t("wa_" + x))}</button>`).join("")}</div>
    <textarea class="input" id="sWa" data-k="${k}">${esc(val)}</textarea><span class="sub">{name} {garment} {title} {date} {price} {advance} {balance} {shop}</span></section>`;
}

/* ---------- AI design prompt shared by Claude and Gemini ---------- */
function designPrompt(withImg, notes) {
  const lang = S.settings.lang === "ml" ? "Malayalam" : "English";
  return `You are a fashion illustrator for a boutique tailor in Kerala, India.${withImg ? ` The attached image is a rough finger sketch of a ${GARMENTS[Sketch.garment].en} drawn by the designer on her phone. Follow its silhouette, neckline, sleeves, length and details closely.` : ` Design a ${GARMENTS[Sketch.garment].en}.`}
Style notes from the designer: ${notes || "none"}.
Turn it into a polished fashion design illustration. Reply with ONLY one JSON object, no markdown:
{"title": "short design name", "description": "two sentences in ${lang} the designer can read to her customer", "fabric": "suggested fabric in ${lang}", "colors": ["#hex","#hex","#hex","#hex"], "svg": "<svg ...>...</svg>", "photoPrompt": "one English sentence describing the finished garment for a photo generator"}
SVG rules: xmlns="http://www.w3.org/2000/svg", viewBox="0 0 300 400", a soft off-white background rect, a graceful fashion croquis (simple faceless figure in a light skin tone) wearing the garment in front view, garment filled with the palette using linearGradient shading, visible construction details (seams, gathers, embroidery motifs, borders, dupatta if fitting). No text, no script, no external images, no foreignObject. Under 7000 characters.`;
}
async function designFromJson(txt) {
  const j = JSON.parse(txt.slice(txt.indexOf("{"), txt.lastIndexOf("}") + 1));
  let svg = String(j.svg || ""); if (!/^\s*<svg/i.test(svg)) throw new Error("no svg");
  if (!/xmlns=/.test(svg)) svg = svg.replace(/<svg/i, '<svg xmlns="http://www.w3.org/2000/svg"');
  const image = await rasterize(svgToUrl(svg));
  return { title: String(j.title || gName(Sketch.garment)).slice(0, 80), description: String(j.description || "").slice(0, 400), fabric: String(j.fabric || "").slice(0, 120),
    colors: Array.isArray(j.colors) ? j.colors.slice(0, 6).map(String) : [], photoPrompt: String(j.photoPrompt || "").slice(0, 400), image };
}
const GEMINI_MODELS = ["gemini-2.5-flash", "gemini-flash-latest", "gemini-2.0-flash"];
async function gemini(parts, { json = true } = {}) {
  const key = S.settings.geminiKey; let lastErr;
  for (const m of [S.settings.geminiModel, ...GEMINI_MODELS].filter(Boolean)) {
    const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${m}:generateContent`, {
      method: "POST", headers: { "Content-Type": "application/json", "x-goog-api-key": key },
      body: JSON.stringify({ contents: [{ parts }], generationConfig: { temperature: 0.9, ...(json ? { responseMimeType: "application/json" } : {}) } }) });
    if (r.status === 404) { lastErr = new Error("model " + m); continue; }
    const j = await r.json().catch(() => ({}));
    if (!r.ok) { const e = new Error((j.error && j.error.message) || "HTTP " + r.status); e.code = r.status === 429 ? "rate_limited" : r.status === 400 || r.status === 403 ? "bad_key" : "http"; throw e; }
    if (S.settings.geminiModel !== m) { S.settings.geminiModel = m; DB.saveSettings(); }
    return ((j.candidates || [])[0]?.content?.parts || []).map((p) => p.text || "").join("");
  }
  throw lastErr || new Error("no model");
}
const blobToB64 = (b) => new Promise((r) => { const fr = new FileReader(); fr.onload = () => r(String(fr.result).split(",")[1]); fr.readAsDataURL(b); });
function pollinationsUrl(prompt) { return `https://image.pollinations.ai/prompt/${encodeURIComponent(prompt)}?width=768&height=1024&nologo=true&seed=${Math.floor(Math.random() * 1e6)}`; }
async function urlToData(url) { try { const b = await (await fetch(url)).blob(); return await new Promise((r) => { const fr = new FileReader(); fr.onload = () => r(fr.result); fr.readAsDataURL(b); }); } catch (e) { return url; } }

/* replaces the v1 runAI: Claude (artifact) → Gemini (free key) → Pollinations (no key) */
runAI = async function () {
  const notes = ($("#skNotes") || {}).value || Sketch.notes; Sketch.notes = notes;
  if (!Sketch.strokes.length && !notes) { toast(S.settings.lang === "ml" ? "ആദ്യം ഒന്ന് വരയ്ക്കൂ" : "Draw something first"); return; }
  Sketch.busy = true; Sketch.err = ""; Sketch.result = null; render();
  try {
    const { blob } = await sketchBlob();
    if (Cap.sample) {
      const withImg = Cap.imgOk && Sketch.strokes.length;
      const res = await Cap.sample(designPrompt(withImg, notes), withImg ? { images: [blob], modelTier: "default" } : { modelTier: "default" });
      Sketch.result = await designFromJson(res.text || "");
    } else if (S.settings.geminiKey && HOSTED()) {
      const parts = [{ text: designPrompt(!!Sketch.strokes.length, notes) }];
      if (Sketch.strokes.length) parts.push({ inline_data: { mime_type: "image/png", data: await blobToB64(blob) } });
      Sketch.result = await designFromJson(await gemini(parts));
    } else if (HOSTED()) {
      const prompt = `fashion design illustration, ${GARMENTS[Sketch.garment].en}, Indian boutique wear, ${notes}, full-length croquis, watercolor marker rendering, white background, elegant`;
      Sketch.result = { title: gName(Sketch.garment), description: notes, fabric: "", colors: [], image: await urlToData(pollinationsUrl(prompt)), photoPrompt: prompt };
    } else Sketch.err = t("aiNeeds");
  } catch (e) {
    console.warn(e);
    Sketch.err = e && e.code === "rate_limited" ? (S.settings.lang === "ml" ? "കുറച്ച് കഴിഞ്ഞ് വീണ്ടും ശ്രമിക്കൂ" : "Busy right now, try again in a minute")
      : e && e.code === "bad_key" ? t("aiBad") : e && e.code === "not_granted" ? t("aiNeeds") : t("tryAgain");
  }
  Sketch.busy = false; render();
  setTimeout(() => { const b = $("#aiBox"); b && b.scrollIntoView({ behavior: "smooth", block: "start" }); }, 60);
};
A.aiPhoto = async (el) => {
  const r = Sketch.result; if (!r) return; el.disabled = true; el.classList.add("shimmer");
  const prompt = `${r.photoPrompt || r.title + ", " + r.description}, ${GARMENTS[Sketch.garment].en}, Indian designer boutique wear, studio fashion photo on a mannequin, soft light, full length`;
  const img = await urlToData(pollinationsUrl(prompt));
  Sketch.result = { ...r, image: img, title: r.title }; R.dir = "none"; render();
};
A.saveAiKey = () => { S.settings.geminiKey = ($("#sAiKey").value || "").trim(); DB.saveSettings(); toast(t("aiKeySaved")); };
A.testAiKey = async (el) => {
  A.saveAiKey(); if (!S.settings.geminiKey) return; el.disabled = true;
  try { const out = await gemini([{ text: "Reply with the single word OK" }], { json: false }); toast(/ok/i.test(out) ? t("aiOk") : t("aiOk")); }
  catch (e) { toast(t("aiBad") + ": " + String(e.message || "").slice(0, 60)); }
  el.disabled = false;
};
function aiSettingsHtml() {
  if (!HOSTED()) return "";
  return `<section class="glass card"><label class="flabel" for="sAiKey">${esc(t("aiKey"))}</label>
    <p class="sub">${esc(t("aiKeyHelp"))} <a class="link" href="https://aistudio.google.com/apikey" target="_blank" rel="noopener">aistudio.google.com/apikey</a></p>
    <input class="input" id="sAiKey" type="password" autocomplete="off" value="${esc(S.settings.geminiKey || "")}" placeholder="AIza…">
    <div class="btnrow mt"><button class="btn ghost" data-act="saveAiKey">${ICON.check}${esc(t("save"))}</button><button class="btn ghost" data-act="testAiKey">${ICON.sparkle}${esc(t("aiTest"))}</button></div></section>`;
}

/* ---------- Supabase cloud backup (on the free hosted version) ---------- */
const SB_LIB = "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/dist/umd/supabase.js";
const Supa = {
  client: null, user: null, dirty: new Map(), timer: null, busy: false, status: "",
  configured: () => !!(S.settings.supaUrl && S.settings.supaKey),
  async load() {
    if (!HOSTED() || !this.configured()) return;
    if (!window.supabase) await new Promise((res, rej) => { const s = document.createElement("script"); s.src = SB_LIB; s.onload = res; s.onerror = rej; document.head.appendChild(s); });
    this.client = window.supabase.createClient(S.settings.supaUrl, S.settings.supaKey, { auth: { persistSession: true, detectSessionInUrl: true, flowType: "implicit" } });
    const { data } = await this.client.auth.getSession(); this.user = data.session ? data.session.user : null;
    this.client.auth.onAuthStateChange((ev, session) => {
      const was = this.user; this.user = session ? session.user : null;
      if (this.user && !was) { this.markAll(); this.sync(); }
      if (cur().v === "settings") { R.dir = "none"; render(); }
    });
    if (this.user) this.sync();
  },
  mark(store, id) { if (!this.client || store === "meta") return; if (!this.dirty.has(store)) this.dirty.set(store, new Set()); this.dirty.get(store).add(id); clearTimeout(this.timer); this.timer = setTimeout(() => this.sync(), 3000); },
  markAll() { ["customers", "measurements", "orders", "designs"].forEach((k) => S[k].forEach((r) => !r.sample && this.mark(k, r.id))); },
  async push() {
    const rows = [];
    for (const [store, ids] of this.dirty) for (const id of ids) {
      const r = S[store].find((x) => x.id === id);
      if (r && r.sample) continue;
      rows.push({ store, id, data: r || {}, deleted: !r, updated_at: new Date().toISOString() });
    }
    this.dirty.clear();
    for (let i = 0; i < rows.length; i += 15) {
      const { error } = await this.client.from("libi_items").upsert(rows.slice(i, i + 15), { onConflict: "user_id,store,id" });
      if (error) { rows.slice(i).forEach((r) => this.mark(r.store, r.id)); throw error; }
    }
  },
  async pull() {
    const since = S.settings.supaPulledAt || "1970-01-01T00:00:00Z"; let from = 0, changed = 0, newest = since;
    for (;;) {
      const { data, error } = await this.client.from("libi_items").select("store,id,data,deleted,updated_at").gt("updated_at", since).order("updated_at").range(from, from + 49);
      if (error) throw error;
      for (const row of data) {
        if (!["customers", "measurements", "orders", "designs"].includes(row.store)) continue;
        const local = S[row.store].find((x) => x.id === row.id);
        if (row.deleted) { if (local) { S[row.store] = S[row.store].filter((x) => x.id !== row.id); DB.tx(row.store, (s) => s.delete(row.id)); changed++; } }
        else if (!local || (local.updatedAt || 0) < (row.data.updatedAt || 0)) {
          if (local) Object.assign(local, row.data); else S[row.store].push(row.data);
          DB.tx(row.store, (s) => s.put(row.data)); changed++;
        }
        if (row.updated_at > newest) newest = row.updated_at;
      }
      if (data.length < 50) break; from += 50;
    }
    S.settings.supaPulledAt = newest; DB.saveSettings(); return changed;
  },
  async sync() {
    if (!this.client || !this.user || this.busy) return; this.busy = true; this.status = t("syncing");
    try { await this.push(); const n = await this.pull(); S.settings.supaLastSync = Date.now(); DB.saveSettings(); this.status = t("synced"); if (n) { R.dir = "none"; render(); } }
    catch (e) { console.warn("supabase", e); this.status = t("syncFail"); setTimeout(() => this.sync(), 60000); }
    this.busy = false; const el = $("#supaStatus"); if (el) el.textContent = this.status;
  },
};
// hook every local write into the cloud queue
const _put = DB.put.bind(DB), _del = DB.del.bind(DB);
DB.put = (store, obj) => { const r = _put(store, obj); Supa.mark(store, obj.id); return r; };
DB.del = (store, id) => { _del(store, id); Supa.mark(store, id); };
addEventListener("online", () => Supa.sync());
document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible") Supa.sync(); });

A.supaSave = async () => {
  S.settings.supaUrl = ($("#sSupaUrl").value || "").trim().replace(/\/+$/, ""); S.settings.supaKey = ($("#sSupaKey").value || "").trim(); S.settings.supaPulledAt = "";
  DB.saveSettings();
  try { await Supa.load(); toast(t("saved")); } catch (e) { toast(t("syncFail")); }
  R.dir = "none"; render();
};
A.supaLogin = async (el) => {
  const email = ($("#sSupaEmail").value || "").trim(); if (!email || !Supa.client) return; el.disabled = true;
  const { error } = await Supa.client.auth.signInWithOtp({ email, options: { emailRedirectTo: location.origin + location.pathname } });
  el.disabled = false; toast(error ? error.message : t("linkSent"));
};
A.supaSync = () => { Supa.markAll(); Supa.sync(); toast(t("syncing")); };
A.supaOut = async () => { if (Supa.client) await Supa.client.auth.signOut(); Supa.user = null; R.dir = "none"; render(); };
A.supaReset = () => { S.settings.supaUrl = ""; S.settings.supaKey = ""; DB.saveSettings(); Supa.client = null; Supa.user = null; R.dir = "none"; render(); };
function supaSettingsHtml() {
  if (!HOSTED()) return "";
  const guide = `<a class="link" href="https://github.com/silvertechparts-code/libi-atelier/blob/main/SETUP-ml.md" target="_blank" rel="noopener">${esc(t("setupGuide"))}</a>`;
  if (!Supa.configured() || !Supa.client) return `<section class="glass card"><span class="flabel">${esc(t("cloudSetup"))}</span><p class="sub">${guide}</p>
    <div class="field"><label for="sSupaUrl">${esc(t("supaUrl"))}</label><input class="input" id="sSupaUrl" value="${esc(S.settings.supaUrl || "")}" placeholder="https://xxxx.supabase.co" autocomplete="off"></div>
    <div class="field"><label for="sSupaKey">${esc(t("supaKey"))}</label><input class="input" id="sSupaKey" type="password" value="${esc(S.settings.supaKey || "")}" placeholder="eyJ…" autocomplete="off"></div>
    <button class="btn ghost block" data-act="supaSave">${esc(t("connect"))}</button></section>`;
  if (!Supa.user) return `<section class="glass card"><span class="flabel">${esc(t("cloudSetup"))}</span>
    <div class="field mt"><label for="sSupaEmail">${esc(t("email"))}</label><input class="input" id="sSupaEmail" type="email" inputmode="email" autocomplete="email"></div>
    <div class="btnrow"><button class="btn" data-act="supaLogin">${esc(t("sendLink"))}</button><button class="btn ghost" data-act="supaReset">${esc(t("edit"))}</button></div></section>`;
  return `<section class="glass card"><span class="flabel">${esc(t("cloudSetup"))}</span>
    <p class="sub">☁ ${esc(t("signedInAs"))} ${esc(Supa.user.email || "")}<br>${esc(t("lastSync"))}: ${S.settings.supaLastSync ? esc(new Date(S.settings.supaLastSync).toLocaleString()) : "—"} · <span id="supaStatus">${esc(Supa.status)}</span></p>
    <div class="btnrow"><button class="btn ghost" data-act="supaSync">${esc(t("syncNow"))}</button><button class="btn danger" data-act="supaOut">${esc(t("signOut"))}</button></div></section>`;
}
