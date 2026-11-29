/* ============ Daily tools: calendar, trial dates, reminders, quick add, voice for orders, copy old measurements ============ */
Object.assign(T.en, {
  calendar2: "Calendar", dayLimit: "Daily limit", trialDate: "Trial date (optional)", trial: "Trial", maxPerDay: "Max orders per day", dayFull: "Busy day",
  dayLoad: "{n} orders already on this day", dayOver: "Busy day: {n} orders already (limit {m})", nothingDay: "Nothing on this day",
  thisWeek: "This week", deliveries: "deliveries", quickAdd: "Quick add", quickSub: "Customer, measurements and order in one go",
  existingCust: "Existing customer", measureHere: "Measurements (optional)", orderPart: "Order", saveAll: "Save all",
  usingMeasure: "Using measurements from", copyEdit: "Copy old & edit", copyFrom: "Copy from", noMeasureG: "No measurements for this dress yet",
  speakOrder: "Speak the order", speakHint: "e.g. “Churidar, price 15, advance 5, delivery 10 December, trial 5 December”",
  reminders: "Morning reminders", remindOn: "Turn on reminders", remindOff: "Turn off", remindIsOn: "On. Libi gets a notification about tomorrow’s deliveries and trials.",
  remindHelp: "A notification lists tomorrow’s deliveries and trials. It comes when Libi opens the app each day, and on installed Android apps Chrome can also send it in the background.",
  remindDenied: "Notifications are blocked. Allow them for this site in Chrome settings.", remindTitle: "Libi Atelier · today’s list",
  rToday: "Today", rTomorrow: "Tomorrow", rTrial: "trial", rNone: "No deliveries or trials today or tomorrow.", remindTest: "Test notification",
});
Object.assign(T.ml, {
  calendar2: "കലണ്ടർ", dayLimit: "ദിവസ പരിധി", trialDate: "ട്രയൽ തീയതി (വേണമെങ്കിൽ)", trial: "ട്രയൽ", maxPerDay: "ഒരു ദിവസം പരമാവധി ഓർഡർ", dayFull: "തിരക്കുള്ള ദിവസം",
  dayLoad: "ഈ ദിവസം ഇപ്പോൾ തന്നെ {n} ഓർഡർ ഉണ്ട്", dayOver: "തിരക്കുള്ള ദിവസം: ഇപ്പോൾ തന്നെ {n} ഓർഡർ (പരിധി {m})", nothingDay: "ഈ ദിവസം ഒന്നുമില്ല",
  thisWeek: "ഈ ആഴ്ച", deliveries: "ഡെലിവറി", quickAdd: "പെട്ടെന്ന് ചേർക്കാം", quickSub: "കസ്റ്റമർ, അളവ്, ഓർഡർ ഒറ്റയടിക്ക്",
  existingCust: "പഴയ കസ്റ്റമർ", measureHere: "അളവുകൾ (വേണമെങ്കിൽ)", orderPart: "ഓർഡർ", saveAll: "എല്ലാം സേവ് ചെയ്യൂ",
  usingMeasure: "ഉപയോഗിക്കുന്ന അളവ്", copyEdit: "പഴയത് കോപ്പി ചെയ്ത് മാറ്റുക", copyFrom: "ഇതിൽ നിന്ന് കോപ്പി", noMeasureG: "ഈ ഡ്രസ്സിന് അളവ് ഇതുവരെ ഇല്ല",
  speakOrder: "ഓർഡർ പറയൂ", speakHint: "ഉദാ: “ചുരിദാർ, വില 15, അഡ്വാൻസ് 5, ഡെലിവറി ഡിസംബർ 10, ട്രയൽ ഡിസംബർ 5”",
  reminders: "രാവിലത്തെ ഓർമ്മപ്പെടുത്തൽ", remindOn: "ഓർമ്മപ്പെടുത്തൽ ഓണാക്കുക", remindOff: "ഓഫാക്കുക", remindIsOn: "ഓണാണ്. നാളത്തെ ഡെലിവറിയും ട്രയലും notification ആയി വരും.",
  remindHelp: "നാളത്തെ ഡെലിവറിയും ട്രയലും ഒരു notification ആയി വരും. ദിവസവും app തുറക്കുമ്പോൾ വരും. Install ചെയ്ത app-ൽ Chrome പിന്നണിയിലും അയക്കാം.",
  remindDenied: "Notification തടഞ്ഞിരിക്കുന്നു. Chrome settings-ൽ ഈ site-ന് അനുവാദം കൊടുക്കുക.", remindTitle: "Libi Atelier · ഇന്നത്തെ ലിസ്റ്റ്",
  rToday: "ഇന്ന്", rTomorrow: "നാളെ", rTrial: "ട്രയൽ", rNone: "ഇന്നും നാളെയും ഡെലിവറിയോ ട്രയലോ ഇല്ല.", remindTest: "ടെസ്റ്റ് notification",
});
const fill = (s, o) => s.replace(/\{(\w+)\}/g, (_, k) => o[k] ?? "");
const maxDay = () => S.settings.maxPerDay || 3;
const loadOn = (iso, skipId) => S.orders.filter((o) => o.status !== "delivered" && o.due === iso && o.id !== skipId).length;
const trialsOn = (iso) => S.orders.filter((o) => o.status !== "delivered" && o.trial === iso);

/* ---------- calendar ---------- */
function vCalendar(p) {
  const loc = S.settings.lang === "ml" ? "ml-IN" : "en-IN"; const td = isoDate();
  const sel = p.sel || td; const ym = p.ym || sel.slice(0, 7);
  const [y, m] = ym.split("-").map(Number); const first = new Date(y, m - 1, 1); const days = new Date(y, m, 0).getDate();
  const lead = first.getDay(); const max = maxDay();
  const wk = Array.from({ length: 7 }, (_, i) => new Date(2024, 8, 1 + i).toLocaleDateString(loc, { weekday: "narrow" }));
  const cells = [];
  for (let i = 0; i < lead; i++) cells.push(`<span></span>`);
  for (let d = 1; d <= days; d++) {
    const iso = `${ym}-${String(d).padStart(2, "0")}`; const n = loadOn(iso); const tr = trialsOn(iso).length;
    const cls = [iso === td ? "today" : "", iso === sel ? "sel" : "", n >= max ? "busy" : n ? "some" : "", iso < td ? "past" : ""].join(" ");
    cells.push(`<button class="${cls}" data-act="calDay" data-d="${iso}"><b>${d}</b><i>${n ? `<em>${n}</em>` : ""}${tr ? `<u></u>` : ""}</i></button>`);
  }
  const dayOrders = S.orders.filter((o) => o.due === sel).sort((a, b) => (a.status === "delivered") - (b.status === "delivered"));
  const dayTrials = trialsOn(sel);
  const n = loadOn(sel); const wEnd = isoDate(new Date(today0().getTime() + 6 * 864e5));
  const week = S.orders.filter((o) => o.status !== "delivered" && o.due >= td && o.due <= wEnd).length;
  const prevYm = isoDate(new Date(y, m - 2, 1)).slice(0, 7), nextYm = isoDate(new Date(y, m, 1)).slice(0, 7);
  return `${topbar(esc(t("calendar2")))}
  <section class="glass card cal-card">
    <div class="calnav"><button class="iconbtn" data-act="calMonth" data-ym="${prevYm}" aria-label="Previous">${ICON.back}</button>
      <b>${esc(first.toLocaleDateString(loc, { month: "long", year: "numeric" }))}</b>
      <button class="iconbtn flip" data-act="calMonth" data-ym="${nextYm}" aria-label="Next">${ICON.back}</button></div>
    <div class="calgrid wk">${wk.map((w) => `<span>${esc(w)}</span>`).join("")}</div>
    <div class="calgrid">${cells.join("")}</div>
    <div class="callegend"><span><i class="some"></i>${esc(t("orders"))}</span><span><i class="busy"></i>${esc(t("dayFull"))}</span><span><u></u>${esc(t("trial"))}</span></div>
  </section>
  <section class="bento stagger">
    <div class="tile glass w2"><span class="lbl">${esc(t("thisWeek"))}</span><span class="big">${week}<small>${esc(t("deliveries"))}</small></span></div>
    <div class="tile glass w2"><span class="lbl">${esc(t("dayLimit"))}</span><div class="stepper2"><button data-act="calMax" data-d="-1" aria-label="-">−</button><b>${max}</b><button data-act="calMax" data-d="1" aria-label="+">+</button></div></div>
  </section>
  <div class="section-h"><h2>${esc(fmtDate(sel))}</h2>${n >= max ? `<span class="chip due-late">${esc(t("dayFull"))}</span>` : ""}</div>
  <div class="list stagger">${dayOrders.map(orderRow).join("")}
    ${dayTrials.map((o) => orderRow(o).replace('<div class="ds">', `<div class="ds"><span class="trialtag">${esc(t("trial"))}</span> `)).join("")}
    ${!dayOrders.length && !dayTrials.length ? `<div class="empty glass">${ICON.cal}<p>${esc(t("nothingDay"))}</p><button class="btn" data-act="calNew" data-d="${sel}">${ICON.plus}${esc(t("newOrder"))}</button></div>` : ""}</div>`;
}

/* ---------- quick add: customer + measurements + order ---------- */
function vQuick(p) {
  const q = (p.q = p.q || { name: "", phone: "", vals: {}, due: addDays(7), trial: "", price: "", advance: "", title: "" });
  const c = p.cid ? custById(p.cid) : null; const g = p.g || "churidar"; const keys = GARMENTS[g].keys;
  const prev = c ? S.measurements.filter((m) => m.customerId === c.id && m.garment === g).sort((a, b) => b.date.localeCompare(a.date))[0] : null;
  const n = loadOn(q.due);
  return `${topbar(esc(t("quickAdd")))}
  <p class="sub" style="margin:-6px 2px 12px">${esc(t("quickSub"))}</p>
  <div class="btnrow" style="margin-bottom:4px"><button type="button" class="btn sm ghost mic" id="micBtn" data-act="mVoice">${ICON.mic}${esc(t("speakOrder"))}</button></div>
  <div class="heard" id="heard">${esc(t("speakHint"))}</div>
  <form id="quickForm" class="stagger" autocomplete="off">
  <section class="glass card"><span class="flabel">${esc(t("customer"))}</span>
    ${c ? `<div class="row" style="background:var(--field);border:1px solid var(--line);margin-top:8px">${ava(c)}<div class="meta"><div class="nm">${esc(c.name)}</div><div class="ds">${esc(t("existingCust"))} · ${esc(c.phone || "")}</div></div><button type="button" class="iconbtn" data-act="qUnpick" aria-label="${esc(t("delete"))}">${ICON.x}</button></div>`
    : `<div class="grid2 mt"><input class="input" id="qName" placeholder="${esc(t("name"))}" value="${esc(q.name)}"><input class="input" id="qPhone" type="tel" inputmode="tel" placeholder="${esc(t("phone"))}" value="${esc(q.phone)}"></div><div class="qsug" id="qSug"></div>`}
  </section>
  <section class="glass card"><span class="flabel">${esc(t("garment"))}</span>
    <div class="chips mt">${Object.keys(GARMENTS).map((k) => `<button type="button" data-act="qGarment" data-g="${k}" class="${k === g ? "on" : ""}">${esc(gName(k))}</button>`).join("")}</div></section>
  <section class="glass card"><div style="display:flex;justify-content:space-between;align-items:center;gap:8px"><span class="flabel">${esc(t("measureHere"))} · ${esc(S.settings.unit === "cm" ? t("cm") : t("inch"))}</span>
    ${prev ? `<button type="button" class="link" data-act="qCopy">${esc(t("copyPrev"))}</button>` : ""}</div>
    <div class="qm mt">${keys.map((k) => `<label class="${q.vals[k] ? "has" : ""}"><small>${esc(mLabel(k))}</small><input id="m_${k}" name="${k}" inputmode="decimal" value="${esc(q.vals[k] || "")}" placeholder="${esc(prev && prev.values[k] ? prev.values[k] : "—")}"></label>`).join("")}</div></section>
  <section class="glass card"><span class="flabel">${esc(t("orderPart"))}</span>
    <div class="field mt"><label for="oTitle">${esc(t("title"))}</label><input class="input" id="oTitle" value="${esc(q.title)}"></div>
    <div class="grid2"><div class="field"><label for="oDue">${esc(t("dueDate"))}</label><input class="input" type="date" id="oDue" value="${esc(q.due)}"></div>
      <div class="field"><label for="oTrial">${esc(t("trial"))}</label><input class="input" type="date" id="oTrial" value="${esc(q.trial)}"></div></div>
    <div class="warnline ${n >= maxDay() ? "bad" : ""}" id="dueWarn">${n ? esc(fill(n >= maxDay() ? t("dayOver") : t("dayLoad"), { n, m: maxDay() })) : ""}</div>
    <div class="grid2"><div class="field"><label for="oPrice">${esc(t("price"))} (OMR)</label><input class="input" id="oPrice" inputmode="decimal" placeholder="0.000" value="${esc(q.price)}"></div>
      <div class="field"><label for="oAdv">${esc(t("advance"))} (OMR)</label><input class="input" id="oAdv" inputmode="decimal" placeholder="0.000" value="${esc(q.advance)}"></div></div>
  </section>
  <button class="btn block" type="submit">${ICON.check}${esc(t("saveAll"))}</button></form>`;
}
function qSync(p) {
  const q = p.q; if (!q || !$("#quickForm")) return q;
  if ($("#qName")) { q.name = $("#qName").value; q.phone = $("#qPhone").value; }
  q.vals = {}; $$(".qm input").forEach((i) => { if (i.value) q.vals[i.name] = i.value; });
  q.title = $("#oTitle").value; q.due = $("#oDue").value; q.trial = $("#oTrial").value; q.price = $("#oPrice").value; q.advance = $("#oAdv").value; return q;
}
function saveQuick(p) {
  const q = qSync(p); const g = p.g || "churidar";
  let c = p.cid ? custById(p.cid) : null;
  if (!c) {
    const name = q.name.trim(); if (!name) { toast(t("required")); $("#qName").focus(); return; }
    c = DB.put("customers", { id: uid(), createdAt: Date.now(), name, phone: q.phone.trim(), notes: "", kid: g === "frock", photo: "" });
  }
  let mid = "";
  if (Object.keys(q.vals).length) mid = DB.put("measurements", { id: uid(), createdAt: Date.now(), customerId: c.id, garment: g, unit: S.settings.unit, values: q.vals, date: isoDate(), notes: "" }).id;
  else { const lm = S.measurements.filter((m) => m.customerId === c.id && m.garment === g).sort((a, b) => b.date.localeCompare(a.date))[0]; mid = lm ? lm.id : ""; }
  const o = DB.put("orders", { id: uid(), createdAt: Date.now(), status: "new", paid: 0, customerId: c.id, garment: g, title: q.title.trim(), due: q.due, trial: q.trial,
    price: num(q.price), advance: num(q.advance), advanceAccount: "cash", notes: "", fabricPhotos: [], designPhotos: [], measurementId: mid });
  vibe(20); confetti(); toast(t("saved"));
  R.stack.pop(); go("order", { id: o.id });
}

/* ---------- voice for orders (and Malayalam number words) ---------- */
const ML_UNIT = [["ഒന്ന", 1], ["യൊന്ന", 1], ["രണ്ട", 2], ["മൂന്ന", 3], ["നാല", 4], ["യഞ്ച", 5], ["അഞ്ച", 5], ["യാറ", 6], ["ആറ", 6], ["യേഴ", 7], ["ഏഴ", 7], ["യെട്ട", 8], ["എട്ട", 8], ["യൊമ്പത", 9], ["യൊൻപത", 9], ["ഒമ്പത", 9], ["ഒൻപത", 9]];
const ML_TEN = [["ഇരുപത്തി", 20], ["മുപ്പത്തി", 30], ["നാൽപത്തി", 40], ["നാല്പത്തി", 40], ["അമ്പത്തി", 50], ["അൻപത്തി", 50], ["അറുപത്തി", 60]];
const ML_WORD = [["പതിനൊന്ന", 11], ["പന്ത്രണ്ട", 12], ["പതിമൂന്ന", 13], ["പതിനാല", 14], ["പതിനഞ്ച", 15], ["പതിനാറ", 16], ["പതിനേഴ", 17], ["പതിനെട്ട", 18], ["പത്തൊമ്പത", 19], ["പത്തൊൻപത", 19],
  ["ഇരുപത", 20], ["മുപ്പത", 30], ["നാൽപത", 40], ["നാല്പത", 40], ["അമ്പത", 50], ["അൻപത", 50], ["അറുപത", 60], ["പത്ത", 10], ...ML_UNIT.filter(([w]) => !w.startsWith("യ"))];
const reEsc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
function mlNums(s) {
  const end = "[്ു]?(അര|ര)?(?=[\\s,.]|$)";
  const half = (n, h) => String(h ? n + 0.5 : n);
  ML_TEN.forEach(([tw, tv]) => ML_UNIT.forEach(([uw, uv]) => { s = s.replace(new RegExp(reEsc(tw + uw) + end, "g"), (_, h) => half(tv + uv, h)); }));
  ML_WORD.forEach(([w, v]) => { s = s.replace(new RegExp("(^|[\\s,])" + reEsc(w) + end, "g"), (_, pre, h) => pre + half(v, h)); });
  return s;
}
const _w2n = wordsToNums; wordsToNums = (s) => _w2n(mlNums(s));
const MONTHS = [["january", "jan", "ജനുവരി"], ["february", "feb", "ഫെബ്രുവരി"], ["march", "mar", "മാർച്ച്"], ["april", "apr", "ഏപ്രിൽ"], ["may", "മേയ്", "മെയ്"], ["june", "jun", "ജൂൺ"],
  ["july", "jul", "ജൂലൈ"], ["august", "aug", "ഓഗസ്റ്റ്", "ആഗസ്റ്റ്"], ["september", "sept", "sep", "സെപ്റ്റംബർ"], ["october", "oct", "ഒക്ടോബർ"], ["november", "nov", "നവംബർ"], ["december", "dec", "ഡിസംബർ"]];
function speechDate(s) { // returns [iso, matchedText] or null
  const rel = [[/(day after tomorrow|മറ്റന്നാൾ)/, 2], [/(tomorrow|നാളെ)/, 1], [/(next week|അടുത്ത ആഴ്ച)/, 7], [/(today|ഇന്ന്)/, 0]];
  const nd = s.match(/(?<![\d.])(\d{1,2})\s*(days|day|ദിവസം)/); if (nd) return [addDays(+nd[1]), nd[0]];
  for (const [re, n] of rel) { const mm = s.match(re); if (mm) return [addDays(n), mm[0]]; }
  for (let i = 0; i < 12; i++) for (const w of MONTHS[i]) {
    const re = new RegExp(`(?<![\\d.])(\\d{1,2})(?:st|nd|rd|th)?\\s*(?:of\\s*)?${reEsc(w)}(?![a-z])|${reEsc(w)}(?![a-z])\\s*(\\d{1,2})(?!\\d)`);
    const mm = s.match(re); if (!mm) continue;
    const day = +(mm[1] || mm[2]); if (day < 1 || day > 31) continue;
    const now = today0(); let d = new Date(now.getFullYear(), i, day); if (d < now) d = new Date(now.getFullYear() + 1, i, day);
    return [isoDate(d), mm[0]];
  }
  return null;
}
const G_WORDS = { churidar: ["churidar", "chudidar", "ചുരിദാർ", "ചുരിദാര്"], top: ["kurti", "kurta", "top", "കുർത്തി", "ടോപ്പ്"], gown: ["gown", "ഗൗൺ", "ഗൌൺ"], frock: ["frock", "ഫ്രോക്ക്"] };
function applyOrderSpeech(text) {
  let s = " " + wordsToNums(text.toLowerCase()) + " "; const out = {};
  const take = (re, key, fn = (m) => m[2]) => { const m = s.match(re); if (m) { out[key] = fn(m); s = s.replace(m[0], " "); } };
  take(/(advance|അഡ്വാൻസ്|മുൻകൂർ)\s*(?:is|=|:|ആയി)?\s*(\d+(?:\.\d+)?)/, "advance");
  take(/(price|rate|charge|amount|total|വില|റേറ്റ്|ചാർജ്|തുക|ചാർജ്ജ്)\s*(?:is|=|:)?\s*(\d+(?:\.\d+)?)/, "price");
  take(/(\+?\d[\d ]{6,14}\d)/, "phone", (m) => { const d = m[1].replace(/\s/g, ""); return d.replace(/\D/g, "").length >= 8 ? d : null; });
  take(/(?:name|പേര്)\s*(?:is|:)?\s*([^\d,.]+?)(?=\s+(?:phone|ഫോൺ|number|നമ്പർ|churidar|gown|frock|top|kurti|ചുരിദാർ|ഗൗൺ|ഫ്രോക്ക്|ടോപ്പ്|കുർത്തി)|[,.\d]|\s*$)/, "name", (m) => m[1].trim());
  const tIdx = s.search(/trial|ട്രയൽ/);
  if (tIdx >= 0) { const part = s.slice(tIdx); const d = speechDate(part); if (d) { out.trial = d[0]; s = s.slice(0, tIdx) + part.replace(d[1], " ").replace(/trial|ട്രയൽ/, " "); } }
  const d = speechDate(s); if (d) { out.due = d[0]; s = s.replace(d[1], " "); }
  for (const [g, ws] of Object.entries(G_WORDS)) if (ws.some((w) => s.includes(w))) { out.garment = g; ws.forEach((w) => (s = s.split(w).join(" "))); break; }
  const set = (id, v) => { const i = $(id); if (i && v != null && v !== "") { i.value = v; i.dispatchEvent(new Event("input", { bubbles: true })); i.classList.add("flash"); setTimeout(() => i.classList.remove("flash"), 900); } };
  set("#oPrice", out.price); set("#oAdv", out.advance); set("#oDue", out.due); set("#oTrial", out.trial);
  if (out.name && $("#qName")) set("#qName", out.name.replace(/(^|\s)\S/g, (x) => x.toUpperCase()));
  if (out.phone) set("#qPhone", out.phone);
  const p = cur().p;
  if (out.garment) {
    if (cur().v === "orderForm" && syncDraft(p).garment !== out.garment) { p._draft.garment = out.garment; R.dir = "none"; render(); }
    if (cur().v === "quick" && (p.g || "churidar") !== out.garment) { qSync(p); p.g = out.garment; R.dir = "none"; render(); }
  }
  return s.replace(/(phone|ഫോൺ|number|നമ്പർ|delivery|due|ഡെലിവറി|date|തീയതി|rial|riyal|omr|റിയാൽ)/g, " ");
}
const _applySpeech = applySpeech;
applySpeech = function (text) {
  const v = cur().v;
  if (v === "orderForm" || v === "quick") { const rest = applyOrderSpeech(text); if (v === "quick" && /\d/.test(rest)) _applySpeech(rest); }
  else _applySpeech(text);
};

/* ---------- reminders (notifications, zero cost: no push server) ---------- */
function remindText() {
  const td = isoDate(), tm = addDays(1); const lines = [];
  const row = (o, kind) => { const c = custById(o.customerId); return `${c ? c.name : "—"} · ${gName(o.garment)}${kind ? " (" + t("rTrial") + ")" : ""}`; };
  [[td, t("rToday")], [tm, t("rTomorrow")]].forEach(([d, lbl]) => {
    const items = [...S.orders.filter((o) => o.status !== "delivered" && o.due === d).map((o) => row(o)), ...trialsOn(d).map((o) => row(o, 1))];
    if (items.length) lines.push(`${lbl}: ${items.join(", ")}`);
  });
  return lines.join("\n");
}
async function notify(title, body) {
  try {
    const opts = { body, icon: "icon-192.png", badge: "icon-192.png", tag: "libi-daily", data: { open: "calendar" } };
    if ("serviceWorker" in navigator && navigator.serviceWorker.controller) { const r = await navigator.serviceWorker.ready; await r.showNotification(title, opts); return true; }
    new Notification(title, opts); return true;
  } catch (e) { return false; }
}
async function checkReminders(force) {
  if (!S.settings.remind || !("Notification" in window) || Notification.permission !== "granted") return;
  const td = isoDate(); const meta = await DB.all("meta"); const last = (meta.find((m) => m.id === "remind") || {}).date;
  if (!force && last === td) return;
  const body = remindText(); if (!body && !force) return;
  if (await notify(t("remindTitle"), body || t("rNone"))) DB.tx("meta", (s) => s.put({ id: "remind", date: td, lang: S.settings.lang }));
}
async function registerDaily() {
  try { const r = await navigator.serviceWorker.ready; if ("periodicSync" in r) await r.periodicSync.register("libi-daily", { minInterval: 12 * 3600 * 1000 }); } catch (e) { /* only for installed apps with permission */ }
}
function remindSettingsHtml() {
  if (!("Notification" in window)) return "";
  const on = S.settings.remind && Notification.permission === "granted"; const denied = Notification.permission === "denied";
  return `<section class="glass card"><span class="flabel">${esc(t("reminders"))}</span>
    <p class="sub">${esc(denied ? t("remindDenied") : on ? t("remindIsOn") : t("remindHelp"))}</p>
    <div class="btnrow">${on ? `<button class="btn ghost" data-act="remindTest">${ICON.check}${esc(t("remindTest"))}</button><button class="btn danger" data-act="remindToggle">${esc(t("remindOff"))}</button>`
      : `<button class="btn" data-act="remindToggle" ${denied ? "disabled" : ""}>${ICON.cal}${esc(t("remindOn"))}</button>`}</div></section>`;
}

/* ---------- order form additions: measurements card, trial date, busy-day warning, voice ---------- */
function measureCardHtml(d) {
  if (!d.customerId) return "";
  const mine = S.measurements.filter((m) => m.customerId === d.customerId).sort((a, b) => b.date.localeCompare(a.date) || (b.createdAt || 0) - (a.createdAt || 0));
  const same = mine.find((m) => m.garment === d.garment); const other = !same && mine[0];
  return `<div class="field"><span class="flabel">${esc(t("measurements"))}</span><div class="mcard">
    ${same ? `<div class="sub mb0">${esc(t("usingMeasure"))} <b>${esc(fmtDate(same.date))}</b> · ${Object.keys(same.values).length} ${esc(t("measurements").toLowerCase())}</div>
      <div class="btnrow mt"><button type="button" class="btn sm ghost" data-act="oCopyM" data-id="${esc(same.id)}">${ICON.copy}${esc(t("copyEdit"))}</button></div>`
    : `<div class="sub mb0">${esc(t("noMeasureG"))}</div><div class="btnrow mt">
      ${other ? `<button type="button" class="btn sm ghost" data-act="oCopyM" data-id="${esc(other.id)}">${ICON.copy}${esc(t("copyFrom"))} ${esc(gName(other.garment))}</button>` : ""}
      <button type="button" class="btn sm ghost" data-act="oCopyM">${ICON.tape}${esc(t("addMeasure"))}</button></div>`}</div></div>`;
}
const _vOrderForm2 = VIEWS.orderForm;
VIEWS.orderForm = (p) => {
  let html = _vOrderForm2(p); const d = p._draft; const n = loadOn(d.due, p.id);
  html = html.replace('<form id="orderForm" class="glass card" autocomplete="off">', `<div class="btnrow" style="margin-bottom:4px"><button type="button" class="btn sm ghost mic" id="micBtn" data-act="mVoice">${ICON.mic}${esc(t("speakOrder"))}</button></div><div class="heard" id="heard">${esc(t("speakHint"))}</div>
    <form id="orderForm" class="glass card" autocomplete="off">`);
  html = html.replace(`<div class="field"><label for="oTitle">`, `${measureCardHtml(d)}<div class="field"><label for="oTitle">`);
  html = html.replace(/(<input class="input" type="date" id="oDue"[^>]*><\/div>)/, `$1<div class="warnline ${n >= maxDay() ? "bad" : ""}" id="dueWarn">${n ? esc(fill(n >= maxDay() ? t("dayOver") : t("dayLoad"), { n, m: maxDay() })) : ""}</div>
    <div class="field"><label for="oTrial">${esc(t("trialDate"))}</label><input class="input" type="date" id="oTrial" value="${esc(d.trial || "")}"></div>`);
  return html;
};
const _syncDraft = syncDraft;
syncDraft = function (p) { const d = _syncDraft(p); if (d && $("#oTrial")) d.trial = $("#oTrial").value; return d; };
const _vOrder2 = VIEWS.order;
VIEWS.order = (p) => { const o = S.orders.find((x) => x.id === p.id); const html = _vOrder2(p);
  return o && o.trial ? html.replace('<div class="sub" style="margin:-4px 2px 12px">', `<div class="sub" style="margin:-4px 2px 12px"><span class="chip trialchip">${ICON.cal}${esc(t("trial"))} ${esc(fmtDate(o.trial))}</span> `) : html; };
const _vOrders2 = VIEWS.orders;
VIEWS.orders = (p) => _vOrders2(p).replace('<button class="iconbtn" data-act="go" data-v="orderForm"', `<button class="iconbtn" data-act="go" data-v="calendar" aria-label="${esc(t("calendar2"))}">${ICON.cal}</button><button class="iconbtn" data-act="go" data-v="orderForm"`);
const _vHome2 = VIEWS.home;
VIEWS.home = (p) => _vHome2(p)
  .replace(`<button data-act="go" data-v="orderForm">${ICON.bag}<span>${esc(t("newOrder"))}</span></button>`, `<button data-act="go" data-v="quick">${ICON.sparkle}<span>${esc(t("quickAdd"))}</span></button>`)
  .replace(`<div class="section-h"><h2>${esc(t("upcoming"))}</h2>`, `<div class="section-h"><h2>${esc(t("upcoming"))}</h2><button class="link" data-act="go" data-v="calendar">${esc(t("calendar2"))}</button>`);
const _vSettings2 = VIEWS.settings;
VIEWS.settings = (p) => _vSettings2(p).replace(`<section class="glass card"><span class="flabel">${esc(t("pin"))}</span>`, remindSettingsHtml() + `<section class="glass card"><span class="flabel">${esc(t("pin"))}</span>`)
  .replace(/<section class="glass card"><span class="flabel">[^<]*<\/span>\s*<p class="sub mb0">[^<]*(Add to Home screen|Home screen)[^<]*<\/p><\/section>/, "");
const _addSheet = addSheet;
addSheet = function () { _addSheet(); const q = $(".sheet .quick"); if (q) q.insertAdjacentHTML("beforebegin", `<button class="quickwide" data-act="sheetGo" data-v="quick">${ICON.sparkle}<div><b>${esc(t("quickAdd"))}</b><span>${esc(t("quickSub"))}</span></div></button>`); };
A.addSheet = addSheet;

Object.assign(VIEWS, { calendar: vCalendar, quick: vQuick });
Object.assign(TABS, { calendar: "orders", quick: "home" });
const dueWarnBind = (skipId) => { const i = $("#oDue"); const w = $("#dueWarn"); if (!i || !w) return;
  i.addEventListener("input", () => { const n = loadOn(i.value, skipId); w.className = "warnline " + (n >= maxDay() ? "bad" : ""); w.textContent = n ? fill(n >= maxDay() ? t("dayOver") : t("dayLoad"), { n, m: maxDay() }) : ""; }); };
const _after2 = after;
after = function (v, p) {
  _after2(v, p);
  if (v === "orderForm") dueWarnBind(p.id);
  if (v === "quick") {
    dueWarnBind();
    $("#quickForm").onsubmit = (e) => { e.preventDefault(); saveQuick(p); };
    $$(".qm input").forEach((i) => (i.oninput = () => { i.value = i.value.replace(/[^0-9.]/g, ""); i.parentElement.classList.toggle("has", !!i.value); }));
    const nm = $("#qName"); if (nm) nm.oninput = () => { const s = nm.value.trim().toLowerCase(); const box = $("#qSug");
      const hits = s.length < 2 ? [] : S.customers.filter((c) => c.name.toLowerCase().includes(s) || String(c.phone || "").includes(s)).slice(0, 4);
      box.innerHTML = hits.map((c) => `<button type="button" class="row" data-act="qPick" data-id="${esc(c.id)}">${ava(c)}<div class="meta"><div class="nm">${esc(c.name)}</div><div class="ds">${esc(t("existingCust"))} · ${esc(c.phone || "")}</div></div></button>`).join(""); };
  }
};
Object.assign(A, {
  calDay: (el) => { cur().p.sel = el.dataset.d; R.dir = "none"; render(); },
  calMonth: (el) => { const p = cur().p; p.ym = el.dataset.ym; p.sel = p.ym === isoDate().slice(0, 7) ? isoDate() : p.ym + "-01"; R.dir = "none"; render(); },
  calMax: (el) => { S.settings.maxPerDay = Math.max(1, Math.min(20, maxDay() + +el.dataset.d)); DB.saveSettings(); R.dir = "none"; render(); },
  calNew: (el) => { go("orderForm", {}); cur().p._draft.due = el.dataset.d; R.dir = "none"; render(); },
  qGarment: (el) => { const p = cur().p; qSync(p); p.g = el.dataset.g; p.q.vals = {}; R.dir = "none"; render(); },
  qPick: (el) => { const p = cur().p; qSync(p); p.cid = el.dataset.id; const c = custById(p.cid); p.g = p.g || (c && c.kid ? "frock" : "churidar"); R.dir = "none"; render(); },
  qUnpick: () => { const p = cur().p; qSync(p); p.cid = ""; R.dir = "none"; render(); },
  qCopy: () => { const p = cur().p; qSync(p); const prev = S.measurements.filter((m) => m.customerId === p.cid && m.garment === (p.g || "churidar")).sort((a, b) => b.date.localeCompare(a.date))[0]; if (prev) { p.q.vals = { ...prev.values }; R.dir = "none"; render(); toast(t("copied")); } },
  oCopyM: (el) => { const p = cur().p; const d = syncDraft(p); const src = el.dataset.id ? S.measurements.find((m) => m.id === el.dataset.id) : null;
    go("measure", { cid: d.customerId, g: d.garment, _vals: src ? { ...src.values } : undefined, unit: src ? src.unit : undefined }); if (src) toast(t("copied")); },
  remindToggle: async () => {
    if (S.settings.remind && Notification.permission === "granted") { S.settings.remind = false; DB.saveSettings(); R.dir = "none"; render(); return; }
    let perm = Notification.permission; try { if (perm === "default") perm = await Notification.requestPermission(); } catch (e) {}
    if (perm !== "granted") { toast(t("remindDenied")); R.dir = "none"; render(); return; }
    S.settings.remind = true; DB.saveSettings(); registerDaily(); R.dir = "none"; render(); checkReminders(true);
  },
  remindTest: () => checkReminders(true),
});
const _afterLoad = afterLoad;
afterLoad = async function () {
  await _afterLoad();
  const open = new URLSearchParams(location.search).get("open"); if (open === "calendar") R.stack = [{ v: "home", p: {} }, { v: "calendar", p: {} }];
  if (S.settings.remind) { registerDaily(); setTimeout(() => checkReminders(false), 2500); }
};
document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible") checkReminders(false); });
