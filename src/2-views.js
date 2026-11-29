/* ============ icons ============ */
const I = (p, sw = 1.8) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
const ICON = {
  home: I('<path d="M3 11.5 12 4l9 7.5"/><path d="M5.5 10v9.5h13V10"/><path d="M10 19.5v-5h4v5"/>'),
  users: I('<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.6 3.4-5.5 6.5-5.5s5.7 1.9 6.5 5.5"/><path d="M16 4.8a3.3 3.3 0 0 1 0 6.4M18 14.8c1.9.7 3 2.4 3.5 5.2"/>'),
  plus: I('<path d="M12 5v14M5 12h14"/>', 2.4),
  bag: I('<path d="M5 8h14l-1.2 12H6.2z"/><path d="M9 8V6.5a3 3 0 0 1 6 0V8"/>'),
  pen: I('<path d="M4 20l4.2-1 11-11a2.1 2.1 0 0 0-3-3l-11 11z"/><path d="M14.5 6.5l3 3"/>'),
  gear: I('<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>', 1.5),
  back: I('<path d="M15 5l-7 7 7 7"/>', 2.2),
  search: I('<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>'),
  tape: I('<circle cx="9" cy="12" r="6"/><circle cx="9" cy="12" r="1.6"/><path d="M15 12h6v4h-12"/><path d="M17 12v2M19 12v2"/>'),
  scissors: I('<circle cx="6" cy="6" r="2.6"/><circle cx="6" cy="18" r="2.6"/><path d="M8.2 7.6 20 18M8.2 16.4 20 6"/>'),
  needle: I('<path d="M5 19 18.5 5.5"/><ellipse cx="18.8" cy="5.2" rx="1.3" ry="2.6" transform="rotate(45 18.8 5.2)"/><path d="M4 20c4-1 2-5 6-6"/>'),
  check: I('<path d="M5 12.5l4.5 4.5L19 7.5"/>', 2.4),
  gift: I('<rect x="3.5" y="8" width="17" height="12" rx="2"/><path d="M12 8v12M3.5 12.5h17M12 8C9 8 7.5 4 10 4s2 4 2 4 0-4 2-4 1 4-2 4"/>'),
  sparkle: I('<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M19 16l.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7z"/>'),
  camera: I('<path d="M4 8h3l1.5-2.5h7L17 8h3v11H4z"/><circle cx="12" cy="13.5" r="3.5"/>'),
  image: I('<rect x="3.5" y="4.5" width="17" height="15" rx="2.5"/><circle cx="9" cy="10" r="1.8"/><path d="M20.5 16l-5-5-9 8.5"/>'),
  mic: I('<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21"/>'),
  wa: I('<path d="M4 20l1.2-3.6A8 8 0 1 1 8 19.2z"/><path d="M9 9.2c.3 2.3 2.4 4.6 5 5.3l1.2-1.2 1.8.8c-.3 1.2-1.3 1.9-2.6 1.7C11 15.3 8.7 13 8.2 10.4 8 9.2 8.8 8.3 9.8 8z"/>', 1.5),
  phone: I('<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>'),
  cal: I('<rect x="3.5" y="5" width="17" height="15" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/>'),
  share: I('<path d="M12 15V3.5M7.5 8 12 3.5 16.5 8"/><path d="M5 12v7.5h14V12"/>'),
  copy: I('<rect x="8" y="8" width="12" height="12" rx="2.5"/><path d="M16 8V5.5A1.5 1.5 0 0 0 14.5 4h-9A1.5 1.5 0 0 0 4 5.5v9A1.5 1.5 0 0 0 5.5 16H8"/>'),
  trash: I('<path d="M4.5 7h15M9.5 7V4.5h5V7M6.5 7l1 13h9l1-13"/>'),
  undo: I('<path d="M9 14 4 9l5-5"/><path d="M4 9h10a6 6 0 0 1 0 12h-3"/>'),
  eraser: I('<path d="M7 20h13M4.5 15.5 14 6l5 5-7.5 7.5H8.5z"/>'),
  x: I('<path d="M6 6l12 12M18 6 6 18"/>', 2.2),
  lock: I('<rect x="5" y="10.5" width="14" height="10" rx="2.5"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/>'),
  rupee: I('<ellipse cx="12" cy="6.5" rx="7" ry="3"/><path d="M5 6.5v5c0 1.7 3.1 3 7 3s7-1.3 7-3v-5M5 11.5v5c0 1.7 3.1 3 7 3s7-1.3 7-3v-5"/>'),
  hanger: I('<path d="M12 7.5a2 2 0 1 1 2-2"/><path d="M12 7.5v1.5L3 16.5h18L12 9"/>'),
};
const stIcon = { new: ICON.sparkle, cutting: ICON.scissors, stitching: ICON.needle, ready: ICON.check, delivered: ICON.gift };

/* ============ router ============ */
const R = { stack: [{ v: "home", p: {} }], dir: "in" };
const cur = () => R.stack[R.stack.length - 1];
function go(v, p = {}, { root = false } = {}) { if (root) R.stack = [{ v, p }]; else R.stack.push({ v, p }); R.dir = "in"; render(); scrollTo(0, 0); }
function back() { if (R.stack.length > 1) R.stack.pop(); R.dir = "back"; render(); }
const TABS = { home: "home", customers: "customers", customer: "customers", custForm: "customers", measure: "customers",
  orders: "orders", order: "orders", orderForm: "orders", studio: "studio", settings: "home" };

/* ============ shared bits ============ */
const custById = (id) => S.customers.find((c) => c.id === id);
const initials = (n) => String(n || "?").trim().split(/\s+/).filter((w) => /^\p{L}/u.test(w)).slice(0, 2).map((w) => [...w][0]).join("").toUpperCase() || "?";
const ava = (c, cls = "") => c && c.photo ? `<div class="ava ${cls}" style="background-image:${esc(cssUrl(c.photo))}"></div>` : `<div class="ava ${cls}">${esc(initials(c && c.name))}</div>`;
const balance = (o) => Math.max(0, num(o.price) - num(o.advance) - num(o.paid));
const activeOrders = () => S.orders.filter((o) => o.status !== "delivered");
const sampleTag = (x) => (x && x.sample ? `<span class="sample-tag">${esc(t("sampleTag"))}</span>` : "");
function dueChip(o) {
  if (o.status === "delivered") return `<span class="chip">${esc(t("st_delivered"))}</span>`;
  const d = dayDiff(o.due); if (d === null) return "";
  if (d < 0) return `<span class="chip due-late">${Math.abs(d)}d ${esc(t("overdue"))}</span>`;
  if (d === 0) return `<span class="chip due-soon">${esc(t("dueToday"))}</span>`;
  const lbl = new Date(o.due + "T00:00:00").toLocaleDateString(S.settings.lang === "ml" ? "ml-IN" : "en-IN", { day: "numeric", month: "short" });
  return `<span class="chip ${d <= 2 ? "due-soon" : ""}">${esc(lbl)}</span>`;
}
const stChip = (s) => `<span class="chip dot st-${s}">${esc(t("st_" + s))}</span>`;
function topbar(title, { backBtn = true, right = "" } = {}) {
  return `<header class="topbar">${backBtn ? `<button class="iconbtn" data-act="back" aria-label="${esc(t("back"))}">${ICON.back}</button>` : ""}
    <div class="ttl"><h1 class="h1">${title}</h1></div>${right}</header>`;
}
function orderRow(o) {
  const c = custById(o.customerId);
  return `<button class="row glass" data-act="openOrder" data-id="${esc(o.id)}">
    ${o.designPhotos && o.designPhotos[0] ? `<div class="ava" style="background-image:${esc(cssUrl(o.designPhotos[0]))}"></div>` : `<div class="ava st-${o.status}" style="color:currentColor">${stIcon[o.status]}</div>`}
    <div class="meta"><div class="nm">${esc(c ? c.name : "—")}${sampleTag(o)}</div>
    <div class="ds">${esc(gName(o.garment))}${o.title ? " · " + esc(o.title) : ""}</div></div>
    <div style="display:flex;flex-direction:column;align-items:flex-end;gap:5px">${dueChip(o)}${stChip(o.status)}</div></button>`;
}

/* ============ HOME: bento dashboard ============ */
function vHome() {
  const act = activeOrders().sort((a, b) => (a.due || "9").localeCompare(b.due || "9"));
  const next = act.find((o) => o.status !== "ready") || act[0];
  const now = new Date(); const ym = (d) => d.getFullYear() * 12 + d.getMonth();
  const incomeOf = (o) => num(o.advance) + num(o.paid);
  const months = Array.from({ length: 6 }, (_, i) => { const d = new Date(now.getFullYear(), now.getMonth() - 5 + i, 1); return { d, v: 0 }; });
  ledger().filter((e) => e.type === "income").forEach((e) => { const d = new Date(e.date + "T00:00:00"); const idx = ym(d) - ym(months[0].d); if (idx >= 0 && idx < 6) months[idx].v += e.amount; });
  const maxV = Math.max(1, ...months.map((m) => m.v));
  const thisMonth = months[5].v; const toCollect = act.reduce((s, o) => s + balance(o), 0);
  const counts = Object.fromEntries(STATUSES.map((s) => [s, S.orders.filter((o) => o.status === s).length]));
  const loc = S.settings.lang === "ml" ? "ml-IN" : "en-IN";
  const dateStr = now.toLocaleDateString(loc, { weekday: "long", day: "numeric", month: "long" });
  const nd = next ? dayDiff(next.due) : null; const nc = next && custById(next.customerId);
  const designs = S.designs.slice(-3).reverse();
  const hasSample = S.customers.some((c) => c.sample) || S.orders.some((o) => o.sample);

  return `<header class="topbar"><div class="ttl"><div class="brand">Libi <em>Atelier</em></div><div class="sub">${esc(t("hello"))} · ${esc(dateStr)}</div></div>
    <button class="iconbtn" data-act="go" data-v="settings" aria-label="${esc(t("settings"))}">${ICON.gear}</button></header>
  ${hasSample ? `<div class="banner glass"><div class="grow"><b>${esc(t("sampleData"))}.</b> ${esc(t("sampleNote"))}</div><button class="btn sm ghost" data-act="clearSample">${esc(t("clearSample"))}</button></div>` : ""}
  <section class="bento stagger">
    <button class="tile glass hero w2 h3" data-act="${next ? "openOrder" : "go"}" data-id="${esc(next ? next.id : "")}" data-v="orderForm" style="text-align:left">
      <span class="tape"></span><span class="lbl">${esc(t("nextDelivery"))}</span>
      ${next ? `<span class="who">${esc(nc ? nc.name : "—")}</span><span class="hsub">${esc(gName(next.garment))}${next.title ? " · " + esc(next.title) : ""}</span>
        <span class="cd">${nd > 0 ? `<b>${nd}</b><span>${esc(t("inDays"))}</span>` : nd === 0 ? `<b style="font-size:26px">${esc(t("dueToday"))}</b>` : `<b>${Math.abs(nd)}</b><span>d ${esc(t("overdue"))}</span>`}</span>`
      : `<span class="who">${esc(t("noUpcoming"))}</span><span class="cd" style="font-size:13px">+ ${esc(t("newOrder"))}</span>`}
    </button>
    <div class="tile glass w2"><span class="lbl">${esc(t("thisMonth"))}</span><span class="big">${esc(rupee(thisMonth).slice(4))}<small>OMR</small></span></div>
    <button class="tile glass" data-act="go" data-v="orders" style="text-align:left"><span class="lbl">${esc(t("active"))}</span><span class="big">${act.length}</span></button>
    <button class="tile glass" data-act="go" data-v="customers" style="text-align:left"><span class="lbl">${esc(t("custCount"))}</span><span class="big">${S.customers.length}</span></button>
    <div class="tile glass w2"><span class="lbl">${esc(t("toCollect"))}</span><span class="big" style="color:var(--gold)">${esc(rupee(toCollect).slice(4))}<small>OMR</small></span></div>
    <div class="tile glass w4 quicktile"><div class="quick">
        <button data-act="go" data-v="orderForm">${ICON.bag}<span>${esc(t("newOrder"))}</span></button>
        <button data-act="go" data-v="custForm">${ICON.users}<span>${esc(t("newCustomer"))}</span></button>
        <button data-act="go" data-v="studio">${ICON.pen}<span>${esc(t("sketch"))}</span></button>
      </div></div>
    <div class="tile glass w2 h2"><span class="lbl">${esc(t("income6"))}</span>
      <div class="bars">${months.map((m) => `<div><span style="height:${Math.max(4, (m.v / maxV) * 100)}%" title="${esc(rupee(m.v))}"></span><em>${esc(m.d.toLocaleDateString(loc, { month: "short" }))}</em></div>`).join("")}</div></div>
    <button class="tile glass w2 h2" data-act="go" data-v="orders" style="text-align:left"><span class="lbl">${esc(t("status"))}</span>
      <div class="stlist">${STATUSES.slice(0, 4).map((s) => `<div class="st-${s}"><i style="width:${Math.max(6, (counts[s] / Math.max(1, act.length)) * 100)}%"></i><span>${esc(t("st_" + s))}</span><b>${counts[s]}</b></div>`).join("")}</div></button>
    <button class="tile glass w4 ${designs.length ? "h2" : ""}" data-act="go" data-v="studio" data-tab="gallery" style="text-align:left">
      <span class="lbl">${esc(t("designs"))} · ${S.designs.length}</span>
      ${designs.length ? `<div class="mosaic">${designs.map((d) => `<div style="background-image:${esc(cssUrl(d.image))}"></div>`).join("")}</div>` : `<span class="sub" style="margin-top:auto">${esc(t("noDesigns"))}</span>`}
    </button>
  </section>
  ${waQueueHtml()}
  <div class="section-h"><h2>${esc(t("upcoming"))}</h2><button class="link" data-act="go" data-v="orders">${esc(t("seeAll"))}</button></div>
  <div class="list stagger">${act.slice(0, 5).map(orderRow).join("") || `<div class="empty glass">${esc(t("noUpcoming"))}</div>`}</div>`;
}

/* ============ CUSTOMERS ============ */
function vCustomers(p) {
  const q = (p.q || "").toLowerCase().trim();
  const list = S.customers.filter((c) => !q || c.name.toLowerCase().includes(q) || String(c.phone || "").includes(q)).sort((a, b) => a.name.localeCompare(b.name));
  return `${topbar(esc(t("customers")), { backBtn: false, right: `<button class="iconbtn" data-act="go" data-v="custForm" aria-label="${esc(t("newCustomer"))}">${ICON.plus}</button>` })}
  <label class="search glass">${ICON.search}<input id="q" type="search" placeholder="${esc(t("search"))}" value="${esc(p.q || "")}" autocomplete="off"></label>
  <div class="list stagger" id="custList">${list.map((c) => {
    const ms = S.measurements.filter((m) => m.customerId === c.id); const os = S.orders.filter((o) => o.customerId === c.id && o.status !== "delivered");
    return `<button class="row glass" data-act="openCustomer" data-id="${esc(c.id)}">${ava(c)}<div class="meta"><div class="nm">${esc(c.name)}${c.kid ? ` <span class="chip" style="padding:1px 7px">${esc(t("isKid"))}</span>` : ""}${sampleTag(c)}</div>
      <div class="ds">${esc(c.phone || "")}${ms.length ? " · " + ms.length + " " + esc(t("measurements")) : ""}</div></div>${os.length ? `<span class="chip dot st-stitching">${os.length}</span>` : ""}</button>`;
  }).join("") || `<div class="empty glass">${ICON.users}<p>${esc(q ? "—" : t("noCustomers"))}</p>${q ? "" : `<button class="btn" data-act="go" data-v="custForm">${esc(t("addFirstCustomer"))}</button>`}</div>`}</div>`;
}

function vCustomer(p) {
  const c = custById(p.id); if (!c) return vCustomers({});
  const ms = S.measurements.filter((m) => m.customerId === c.id).sort((a, b) => b.date.localeCompare(a.date));
  const os = S.orders.filter((o) => o.customerId === c.id).sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
  const byG = {}; ms.forEach((m) => (byG[m.garment] = byG[m.garment] || []).push(m));
  const spent = os.reduce((s, o) => s + num(o.price), 0);
  return `${topbar("", { right: `<button class="iconbtn" data-act="go" data-v="custForm" data-id="${esc(c.id)}" aria-label="${esc(t("edit"))}">${ICON.pen}</button>` })}
  <section class="glass card stagger" style="display:flex;gap:14px;align-items:center">${ava(c, "lg")}
    <div style="min-width:0;flex:1"><div class="h1" style="font-size:26px">${esc(c.name)}${sampleTag(c)}</div>
    <div class="muted">${esc(c.phone || "")}${c.kid ? " · " + esc(t("isKid")) : ""}</div>
    <div class="sub">${os.length} ${esc(t("orders"))} · ${esc(rupee(spent))}</div></div></section>
  ${c.phone ? `<div class="btnrow"><a class="btn wa" href="${esc(waLink(c.phone, (S.settings.lang === "ml" ? "നമസ്കാരം " : "Hi ") + c.name + ","))}" target="_blank" rel="noopener">${ICON.wa}${esc(t("whatsapp"))}</a>
    <button class="btn ghost" data-act="copy" data-text="${esc(c.phone)}">${ICON.phone}${esc(c.phone)}</button></div>` : ""}
  ${c.notes ? `<p class="glass card muted">${esc(c.notes)}</p>` : ""}
  <div class="section-h"><h2>${esc(t("measurements"))}</h2><button class="link" data-act="go" data-v="measure" data-cid="${esc(c.id)}">+ ${esc(t("addMeasure"))}</button></div>
  ${Object.keys(byG).length ? Object.entries(byG).map(([g, list]) => {
    const m = list[0], prev = list[1];
    return `<div class="glass card"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;gap:8px">
      <b>${esc(gName(g))}</b><span class="sub">${esc(fmtDate(m.date))} · ${esc(m.unit === "cm" ? t("cm") : t("inch"))}</span></div>
      ${c.kid && prev ? `<div class="sub" style="margin-bottom:8px">${esc(t("kidsGrowth"))} (${esc(fmtDate(prev.date))})</div>` : ""}
      <div class="mtable">${(GARMENTS[g] || GARMENTS.other).keys.filter((k) => m.values[k]).map((k) => {
        const dv = prev && prev.values[k] ? +(num(m.values[k]) - num(prev.values[k])).toFixed(1) : 0;
        return `<div><small>${esc(mLabel(k))}</small><b>${esc(m.values[k])}</b>${dv ? `<i class="${dv > 0 ? "up" : "down"}">${dv > 0 ? "+" : ""}${dv}</i>` : ""}</div>`;
      }).join("")}</div>
      ${m.notes ? `<p class="muted mb0" style="margin-top:10px">${esc(m.notes)}</p>` : ""}
      <div class="btnrow mt"><button class="btn sm ghost" data-act="go" data-v="measure" data-cid="${esc(c.id)}" data-mid="${esc(m.id)}">${ICON.pen}${esc(t("edit"))}</button>
      <button class="btn sm ghost" data-act="go" data-v="orderForm" data-cid="${esc(c.id)}" data-g="${esc(g)}">${ICON.bag}${esc(t("newOrder"))}</button></div>
      ${list.length > 1 ? `<div class="sub mt">${esc(t("history"))}: ${list.slice(1).map((x) => esc(fmtDate(x.date))).join(", ")}</div>` : ""}
    </div>`;
  }).join("") : `<div class="empty glass">${ICON.tape}<p>${esc(t("noMeasure"))}</p><button class="btn" data-act="go" data-v="measure" data-cid="${esc(c.id)}">${esc(t("addMeasure"))}</button></div>`}
  <div class="section-h"><h2>${esc(t("orders"))}</h2><button class="link" data-act="go" data-v="orderForm" data-cid="${esc(c.id)}">+ ${esc(t("newOrder"))}</button></div>
  <div class="list">${os.map(orderRow).join("") || `<div class="empty glass">${esc(t("noOrders"))}</div>`}</div>`;
}

function vCustForm(p) {
  const c = p.id ? custById(p.id) : null; const photo = p._photo !== undefined ? p._photo : c ? c.photo : "";
  return `${topbar(esc(c ? t("edit") : t("newCustomer")))}
  <form id="custForm" class="glass card stagger" autocomplete="off">
    <div style="display:flex;justify-content:center;margin-bottom:14px"><button type="button" data-act="custPhoto" class="ava lg" style="${photo ? `background-image:${esc(cssUrl(photo))}` : ""}" aria-label="${esc(t("photo"))}">${photo ? "" : ICON.camera}</button></div>
    <div class="field"><label for="cName">${esc(t("name"))}</label><input class="input" id="cName" name="name" required value="${esc(c ? c.name : p.prefill || "")}"></div>
    <div class="field"><label for="cPhone">${esc(t("phone"))}</label><input class="input" id="cPhone" name="phone" type="tel" inputmode="tel" value="${esc(c ? c.phone : "")}" placeholder="9XXXXXXX"></div>
    <div class="field"><span class="flabel">${esc(t("isKid"))}?</span><div class="toggle" id="kidT"><button type="button" data-kid="0" class="${c && c.kid ? "" : "on"}">No</button><button type="button" data-kid="1" class="${c && c.kid ? "on" : ""}">${esc(t("isKid"))}</button></div></div>
    <div class="field"><label for="cNotes">${esc(t("notes"))}</label><textarea class="input" id="cNotes" name="notes">${esc(c ? c.notes : "")}</textarea></div>
    <button class="btn block" type="submit">${ICON.check}${esc(t("save"))}</button>
    ${c ? `<button class="btn danger block mt" type="button" data-act="delCustomer" data-id="${esc(c.id)}">${ICON.trash}${esc(t("delete"))}</button>` : ""}
  </form>`;
}

/* ============ MEASUREMENTS ============ */
const FIG_BODY = `<circle class="body" cx="100" cy="24" r="13"/><path class="body" d="M94 36h12v12H94z"/>
<path class="body" d="M94,47 L106,47 C112,54 132,54 146,60 C150,64 147,76 143,86 C145,100 142,118 132,138 C140,155 145,170 142,186 C140,230 132,280 128,322 L112,322 C112,280 106,230 102,200 L98,200 C94,230 88,280 88,322 L72,322 C68,280 60,230 58,186 C55,170 60,155 68,138 C58,118 55,100 57,86 C53,76 50,64 54,60 C68,54 88,54 94,47 Z"/>
<path class="body" d="M54,60 C44,66 40,80 38,100 C36,120 34,140 33,155 L41,156 C43,140 46,120 48,104 C50,94 53,90 57,86 Z"/>
<path class="body" d="M146,60 C156,66 160,80 162,100 C164,120 166,140 167,155 L159,156 C157,140 154,120 152,104 C150,94 147,90 143,86 Z"/>`;
function mkSvg(k) {
  const m = MK[k]; if (!m) return "";
  if (m.t === "h") return `<line class="mk" data-k="${k}" x1="${m.x1}" y1="${m.y}" x2="${m.x2}" y2="${m.y}"/>`;
  if (m.t === "v") return `<line class="mk" data-k="${k}" x1="${m.x}" y1="${m.y1}" x2="${m.x}" y2="${m.y2}"/>`;
  return `<circle class="mk" data-k="${k}" cx="${m.cx}" cy="${m.cy}" r="${m.r}"/>`;
}
function vMeasure(p) {
  const c = custById(p.cid); if (!c) return vCustomers({});
  const existing = p.mid ? S.measurements.find((m) => m.id === p.mid) : null;
  const g = p.g || (existing && existing.garment) || (c.kid ? "frock" : "churidar");
  const unit = p.unit || (existing && existing.unit) || S.settings.unit;
  const prev = S.measurements.filter((m) => m.customerId === c.id && m.garment === g && (!existing || m.id !== existing.id)).sort((a, b) => b.date.localeCompare(a.date))[0];
  const vals = p._vals || (existing ? existing.values : {});
  const keys = GARMENTS[g].keys;
  return `${topbar(esc(t("measurements")))}
  <div class="sub" style="margin:-4px 2px 10px">${esc(c.name)}</div>
  <div class="chips" style="margin-bottom:12px">${Object.keys(GARMENTS).map((k) => `<button data-act="mGarment" data-g="${k}" class="${k === g ? "on" : ""}">${esc(gName(k))}</button>`).join("")}</div>
  <div class="btnrow" style="margin-bottom:12px">
    <div class="toggle" style="flex:1 1 140px"><button data-act="mUnit" data-u="in" class="${unit === "in" ? "on" : ""}">${esc(t("inch"))}</button><button data-act="mUnit" data-u="cm" class="${unit === "cm" ? "on" : ""}">${esc(t("cm"))}</button></div>
    ${prev ? `<button class="btn sm ghost" data-act="mCopy" style="flex:1 1 120px">${ICON.copy}${esc(t("copyPrev"))}</button>` : ""}
    <button class="btn sm ghost mic" id="micBtn" data-act="mVoice" style="flex:0 0 auto">${ICON.mic}${esc(t("voice"))}</button>
  </div>
  <div class="heard" id="heard"></div>
  <div class="mstudio">
    <div class="figure glass"><svg viewBox="0 0 200 340" role="img" aria-label="Body guide">${FIG_BODY}${keys.map(mkSvg).join("")}</svg><div class="cap" id="figCap">${esc(mLabel(keys[0]))}</div></div>
    <form class="mfields" id="mForm" autocomplete="off">
      ${keys.map((k) => `<div class="mf" data-k="${k}"><label for="m_${k}">${esc(mLabel(k))}${prev && prev.values[k] ? `<small>${esc(t("lastMeasured"))}: ${esc(prev.values[k])}</small>` : ""}</label>
        <input id="m_${k}" name="${k}" inputmode="decimal" enterkeyhint="next" value="${esc(vals[k] || "")}" placeholder="—"></div>`).join("")}
      <div class="field" style="margin-top:6px"><label for="mDate">${esc(t("date"))}</label><input class="input" type="date" id="mDate" value="${esc((existing && existing.date) || isoDate())}"></div>
      <div class="field"><label for="mNotes">${esc(t("notes"))}</label><textarea class="input" id="mNotes" placeholder="${esc(S.settings.lang === "ml" ? "ഉദാ: ലൂസ് ഫിറ്റ്, ലൈനിങ് വേണം" : "e.g. loose fit, needs lining")}">${esc((existing && existing.notes) || "")}</textarea></div>
      <button class="btn block" type="submit">${ICON.check}${esc(t("save"))}</button>
      ${existing ? `<button class="btn danger block" type="button" data-act="delMeasure" data-id="${esc(existing.id)}">${ICON.trash}${esc(t("delete"))}</button>` : ""}
    </form>
  </div>`;
}

/* ============ ORDERS ============ */
function vOrders(p) {
  const f = p.f || "active";
  let list = S.orders.slice();
  if (f === "active") list = list.filter((o) => o.status !== "delivered"); else if (f !== "all") list = list.filter((o) => o.status === f);
  list.sort((a, b) => (f === "delivered" ? (b.due || "").localeCompare(a.due || "") : (a.due || "9").localeCompare(b.due || "9")));
  const filters = ["active", ...STATUSES, "all"];
  return `${topbar(esc(t("orders")), { backBtn: false, right: `<button class="iconbtn" data-act="go" data-v="orderForm" aria-label="${esc(t("newOrder"))}">${ICON.plus}</button>` })}
  <div class="chips" style="margin-bottom:12px">${filters.map((k) => `<button data-act="oFilter" data-f="${k}" class="${k === f ? "on" : ""}">${esc(k === "active" ? t("active") : k === "all" ? t("all") : t("st_" + k))}</button>`).join("")}</div>
  <div class="list stagger">${list.map(orderRow).join("") || `<div class="empty glass">${ICON.bag}<p>${esc(t("noOrders"))}</p><button class="btn" data-act="go" data-v="orderForm">${esc(t("newOrder"))}</button></div>`}</div>`;
}

function vOrder(p) {
  const o = S.orders.find((x) => x.id === p.id); if (!o) return vOrders({});
  const c = custById(o.customerId); const si = STATUSES.indexOf(o.status);
  const m = o.measurementId ? S.measurements.find((x) => x.id === o.measurementId) : S.measurements.filter((x) => x.customerId === o.customerId && x.garment === o.garment).sort((a, b) => b.date.localeCompare(a.date))[0];
  const tpl = S.settings.lang === "ml" ? S.settings.readyMl : S.settings.readyEn;
  const msg = tpl.replace(/\{name\}/g, c ? c.name : "").replace(/\{garment\}/g, gName(o.garment)).replace(/\{balance\}/g, rupee(balance(o))).replace(/\{shop\}/g, S.settings.shop);
  return `${topbar(esc(c ? c.name : "—"), { right: `<button class="iconbtn" data-act="go" data-v="orderForm" data-id="${esc(o.id)}" aria-label="${esc(t("edit"))}">${ICON.pen}</button>` })}
  <div class="sub" style="margin:-4px 2px 12px">${esc(gName(o.garment))}${o.title ? " · " + esc(o.title) : ""} ${dueChip(o)}${sampleTag(o)}</div>
  <section class="glass card"><span class="flabel">${esc(t("status"))}</span>
    <div class="stepper"><span class="fill" style="width:calc(${(si / 4) * 100}% - ${(si / 4) * 36}px)"></span>
    ${STATUSES.map((s, i) => `<button data-act="setStatus" data-id="${esc(o.id)}" data-s="${s}" class="${i < si ? "done" : i === si ? "cur" : ""}"><i>${stIcon[s]}</i>${esc(t("st_" + s))}</button>`).join("")}</div>
  </section>
  <section class="glass card"><span class="flabel">WhatsApp</span><div class="mt">${waButtons(o)}</div></section>
  <section class="glass card"><span class="flabel">${esc(t("payment"))}</span>
    <div class="money mt"><div><small>${esc(t("price"))}</small><b>${esc(rupee(o.price))}</b></div><div><small>${esc(t("advance"))}</small><b>${esc(rupee(num(o.advance) + num(o.paid)))}</b></div>
    <div><small>${esc(t("balance"))}</small><b style="color:${balance(o) ? "var(--gold)" : "var(--ok)"}">${esc(rupee(balance(o)))}</b></div></div>
    ${balance(o) ? `<button class="btn sm ghost mt" data-act="receivePay" data-id="${esc(o.id)}">${ICON.rupee}${esc(t("receivePay"))}</button>` : ""}
    ${payHistory(o)}
  </section>
  ${(o.designPhotos || []).length || (o.fabricPhotos || []).length ? `<section class="glass card">
    ${(o.designPhotos || []).length ? `<span class="flabel">${esc(t("designPh"))}</span><div class="photos mt" style="margin-bottom:12px">${o.designPhotos.map((u) => `<button class="ph" data-act="viewImg" data-src="${esc(u)}" style="background-image:${esc(cssUrl(u))}"></button>`).join("")}</div>` : ""}
    ${(o.fabricPhotos || []).length ? `<span class="flabel">${esc(t("fabric"))}</span><div class="photos mt">${o.fabricPhotos.map((u) => `<button class="ph" data-act="viewImg" data-src="${esc(u)}" style="background-image:${esc(cssUrl(u))}"></button>`).join("")}</div>` : ""}
  </section>` : ""}
  ${m ? `<section class="glass card"><div style="display:flex;justify-content:space-between;gap:8px"><span class="flabel">${esc(t("measureUsed"))} · ${esc(m.unit === "cm" ? t("cm") : t("inch"))}</span><button class="link" data-act="go" data-v="measure" data-cid="${esc(o.customerId)}" data-mid="${esc(m.id)}">${esc(t("edit"))}</button></div>
    <div class="mtable mt">${GARMENTS[m.garment].keys.filter((k) => m.values[k]).map((k) => `<div><small>${esc(mLabel(k))}</small><b>${esc(m.values[k])}</b></div>`).join("")}</div></section>` : ""}
  ${o.notes ? `<section class="glass card"><span class="flabel">${esc(t("notes"))}</span><p class="mb0">${esc(o.notes)}</p></section>` : ""}
  <div class="btnrow">
    <button class="btn ghost" data-act="shareCard" data-id="${esc(o.id)}">${ICON.share}${esc(t("shareCard"))}</button>
    ${o.due ? `<a class="btn ghost" href="${esc(calLink(o, c))}" target="_blank" rel="noopener">${ICON.cal}${esc(t("calendar"))}</a>` : ""}
  </div>`;
}

function vOrderForm(p) {
  const o = p.id ? S.orders.find((x) => x.id === p.id) : null;
  const d = p._draft || (o ? { ...o, fabricPhotos: [...(o.fabricPhotos || [])], designPhotos: [...(o.designPhotos || [])] }
    : { customerId: p.cid || "", garment: p.g || "churidar", title: "", due: addDays(7), price: "", advance: "", notes: "", fabricPhotos: [], designPhotos: p.designImg ? [p.designImg] : [] });
  p._draft = d;
  const c = custById(d.customerId);
  return `${topbar(esc(o ? t("edit") : t("newOrder")))}
  <form id="orderForm" class="glass card" autocomplete="off">
    <div class="field"><span class="flabel">${esc(t("customer"))}</span>
      <button type="button" class="row" style="background:var(--field);border:1px solid var(--line)" data-act="pickCustomer">${c ? ava(c) : `<div class="ava">${ICON.users}</div>`}<div class="meta"><div class="nm">${esc(c ? c.name : t("pickCustomer"))}</div><div class="ds">${esc(c ? c.phone || "" : "")}</div></div></button></div>
    <div class="field"><span class="flabel">${esc(t("garment"))}</span><div class="chips">${Object.keys(GARMENTS).map((k) => `<button type="button" data-act="oGarment" data-g="${k}" class="${k === d.garment ? "on" : ""}">${esc(gName(k))}</button>`).join("")}</div></div>
    <div class="field"><label for="oTitle">${esc(t("title"))}</label><input class="input" id="oTitle" value="${esc(d.title)}" placeholder="${esc(S.settings.lang === "ml" ? "ഉദാ: അനാർക്കലി, മുൻവശം എംബ്രോയ്ഡറി" : "e.g. Anarkali, front embroidery")}"></div>
    <div class="field"><label for="oDue">${esc(t("dueDate"))}</label><input class="input" type="date" id="oDue" value="${esc(d.due)}"></div>
    <div class="grid2"><div class="field"><label for="oPrice">${esc(t("price"))} (OMR)</label><input class="input" id="oPrice" inputmode="decimal" placeholder="0.000" value="${esc(d.price)}"></div>
      <div class="field"><label for="oAdv">${esc(t("advance"))} (OMR)</label><input class="input" id="oAdv" inputmode="decimal" placeholder="0.000" value="${esc(d.advance)}"></div></div>
    <div class="field"><span class="flabel">${esc(t("designPh"))}</span><div class="photos">${d.designPhotos.map((u, i) => `<div class="ph" style="background-image:${esc(cssUrl(u))}"><button type="button" class="x" data-act="oDelPh" data-kind="designPhotos" data-i="${i}" aria-label="${esc(t("delete"))}">${ICON.x}</button></div>`).join("")}
      <button type="button" class="ph add" data-act="oAddPh" data-kind="designPhotos" aria-label="${esc(t("addPhoto"))}">${ICON.camera}</button>
      ${S.designs.length ? `<button type="button" class="ph add" data-act="oFromGallery" aria-label="${esc(t("gallery"))}">${ICON.image}</button>` : ""}</div></div>
    <div class="field"><span class="flabel">${esc(t("fabric"))}</span><div class="photos">${d.fabricPhotos.map((u, i) => `<div class="ph" style="background-image:${esc(cssUrl(u))}"><button type="button" class="x" data-act="oDelPh" data-kind="fabricPhotos" data-i="${i}" aria-label="${esc(t("delete"))}">${ICON.x}</button></div>`).join("")}
      <button type="button" class="ph add" data-act="oAddPh" data-kind="fabricPhotos" aria-label="${esc(t("addPhoto"))}">${ICON.camera}</button></div></div>
    <div class="field"><label for="oNotes">${esc(t("notes"))}</label><textarea class="input" id="oNotes">${esc(d.notes)}</textarea></div>
    <button class="btn block" type="submit">${ICON.check}${esc(t("save"))}</button>
    ${o ? `<button class="btn danger block mt" type="button" data-act="delOrder" data-id="${esc(o.id)}">${ICON.trash}${esc(t("delete"))}</button>` : ""}
  </form>`;
}
