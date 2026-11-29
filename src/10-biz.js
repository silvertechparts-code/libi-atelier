/* ============ Business tools: stock, price calculator, reports ============ */
Object.assign(T.en, {
  tools: "Tools", priceShort: "Pricing", colour: "Colour", stock: "Stock", stockSub: "Fabric, thread, lace in hand", newItem: "New item", itemName: "Item name", qty: "Quantity", minQty: "Alert when below",
  unitM: "metre", unitPcs: "pieces", unitRoll: "roll", unitSpool: "spool", costPer: "Cost per unit (OMR)", lowStock: "Running low", lowStockN: "{n} items running low in stock",
  k_fabric: "Fabric", k_lining: "Lining", k_thread: "Thread", k_lace: "Lace", k_button: "Buttons", k_zip: "Zip", k_other: "Other", noStock: "Nothing in stock yet. Add fabric, thread or lace.", stockValue: "Stock value",
  pricer: "Price calculator", pricerSub: "Suggests a fair price", fabricM: "Fabric (metres)", ratePerM: "Fabric price per metre", liningM: "Lining (metres)", liningRate: "Lining per metre",
  extras: "Lace, buttons, embroidery (OMR)", labour: "Stitching charge (OMR)", overhead: "Overheads %", margin: "Profit %", cost: "Cost", suggested: "Suggested price", fromStock: "From stock",
  useInOrder2: "Use in new order", materials: "Materials", profitAmt: "Profit",
  reports: "Reports", reportsSub: "What sells, who comes back, busy months", topDress: "Top dresses", regulars: "Regular customers", busyMonths: "Busy months",
  avgOrder: "Average order", repeatRate: "Come back again", onTime: "Delivered on time", avgDays: "Days to deliver", thisYear: "This year", ordersN: "orders", noData: "Reports appear after a few orders.",
});
Object.assign(T.ml, {
  tools: "ടൂളുകൾ", priceShort: "വില", colour: "നിറം", stock: "സ്റ്റോക്ക്", stockSub: "കയ്യിലുള്ള തുണി, നൂൽ, ലെയ്സ്", newItem: "പുതിയ ഇനം", itemName: "ഇനത്തിന്റെ പേര്", qty: "അളവ്", minQty: "ഇതിൽ താഴെ ആയാൽ ഓർമ്മിപ്പിക്കുക",
  unitM: "മീറ്റർ", unitPcs: "എണ്ണം", unitRoll: "റോൾ", unitSpool: "സ്പൂൾ", costPer: "ഒന്നിന്റെ വില (OMR)", lowStock: "തീരാറായി", lowStockN: "സ്റ്റോക്കിൽ {n} ഇനം തീരാറായി",
  k_fabric: "തുണി", k_lining: "ലൈനിങ്", k_thread: "നൂൽ", k_lace: "ലെയ്സ്", k_button: "ബട്ടൺ", k_zip: "സിപ്പ്", k_other: "മറ്റുള്ളവ", noStock: "സ്റ്റോക്കിൽ ഒന്നുമില്ല. തുണി, നൂൽ, ലെയ്സ് ചേർക്കൂ.", stockValue: "സ്റ്റോക്കിന്റെ മൂല്യം",
  pricer: "വില കണക്കാക്കൽ", pricerSub: "ശരിയായ വില നിർദ്ദേശിക്കും", fabricM: "തുണി (മീറ്റർ)", ratePerM: "തുണി ഒരു മീറ്ററിന്", liningM: "ലൈനിങ് (മീറ്റർ)", liningRate: "ലൈനിങ് ഒരു മീറ്ററിന്",
  extras: "ലെയ്സ്, ബട്ടൺ, എംബ്രോയ്ഡറി (OMR)", labour: "തയ്യൽ കൂലി (OMR)", overhead: "മറ്റ് ചെലവുകൾ %", margin: "ലാഭം %", cost: "ചെലവ്", suggested: "നിർദ്ദേശിക്കുന്ന വില", fromStock: "സ്റ്റോക്കിൽ നിന്ന്",
  useInOrder2: "പുതിയ ഓർഡറിൽ ഉപയോഗിക്കുക", materials: "സാധനങ്ങൾ", profitAmt: "ലാഭം",
  reports: "റിപ്പോർട്ടുകൾ", reportsSub: "ഏത് ഡ്രസ്സ്, ആര് വീണ്ടും വരുന്നു, തിരക്കുള്ള മാസം", topDress: "കൂടുതൽ ഓർഡർ കിട്ടിയ ഡ്രസ്സ്", regulars: "സ്ഥിരം കസ്റ്റമർമാർ", busyMonths: "തിരക്കുള്ള മാസങ്ങൾ",
  avgOrder: "ശരാശരി ഓർഡർ", repeatRate: "വീണ്ടും വന്നവർ", onTime: "സമയത്ത് ഡെലിവറി", avgDays: "ഡെലിവറിക്ക് എടുത്ത ദിവസം", thisYear: "ഈ വർഷം", ordersN: "ഓർഡർ", noData: "കുറച്ച് ഓർഡറുകൾ ആയാൽ റിപ്പോർട്ട് കാണാം.",
});
const STOCK_KINDS = ["fabric", "lining", "thread", "lace", "button", "zip", "other"];
const STOCK_UNITS = { m: "unitM", pcs: "unitPcs", roll: "unitRoll", spool: "unitSpool" };
const KIND_ICON = { fabric: "scissors", lining: "scissors", thread: "needle", lace: "sparkle", button: "check", zip: "tape", other: "bag" };
const isLow = (s) => num(s.qty) <= num(s.min) && num(s.min) > 0;
const qtyTxt = (s) => `${+num(s.qty).toFixed(2)} ${t(STOCK_UNITS[s.unit] || "unitPcs")}`;

/* ---------- stock ---------- */
function vStock(p) {
  const k = p.k || "all";
  const list = S.stock.filter((s) => k === "all" || s.kind === k).sort((a, b) => isLow(b) - isLow(a) || a.name.localeCompare(b.name));
  const low = S.stock.filter(isLow).length; const value = S.stock.reduce((a, s) => a + num(s.qty) * num(s.cost), 0);
  return `${topbar(esc(t("stock")), { right: `<button class="iconbtn" data-act="go" data-v="stockForm" aria-label="${esc(t("newItem"))}">${ICON.plus}</button>` })}
  <section class="bento stagger">
    <div class="tile glass w2"><span class="lbl">${esc(t("stockValue"))}</span>${big(value, "")}</div>
    <div class="tile glass w2"><span class="lbl">${esc(t("lowStock"))}</span><span class="big" style="${low ? "color:var(--warn)" : ""}">${low}</span></div>
  </section>
  <div class="chips" style="margin:12px 0"><button data-act="stK" data-k="all" class="${k === "all" ? "on" : ""}">${esc(t("all"))}</button>${STOCK_KINDS.map((x) => `<button data-act="stK" data-k="${x}" class="${x === k ? "on" : ""}">${esc(t("k_" + x))}</button>`).join("")}</div>
  <div class="list stagger">${list.map((s) => `<div class="row glass stockrow ${isLow(s) ? "low" : ""}">
      <button class="ava" data-act="go" data-v="stockForm" data-id="${esc(s.id)}" style="${s.photo ? `background-image:${esc(cssUrl(s.photo))}` : s.color ? `background:${esc(s.color)}` : ""}" aria-label="${esc(t("edit"))}">${s.photo || s.color ? "" : ICON[KIND_ICON[s.kind] || "bag"]}</button>
      <button class="meta" data-act="go" data-v="stockForm" data-id="${esc(s.id)}" style="text-align:left"><div class="nm">${esc(s.name)}${sampleTag(s)}</div><div class="ds">${esc(t("k_" + s.kind))}${num(s.cost) ? " · " + esc(rupee(s.cost)) + "/" + esc(t(STOCK_UNITS[s.unit] || "unitPcs")) : ""}${isLow(s) ? ` · <b class="lowtxt">${esc(t("lowStock"))}</b>` : ""}</div></button>
      <div class="qtyctl"><button data-act="stQ" data-id="${esc(s.id)}" data-d="-1" aria-label="-">−</button><b>${esc(qtyTxt(s))}</b><button data-act="stQ" data-id="${esc(s.id)}" data-d="1" aria-label="+">+</button></div></div>`).join("")
    || `<div class="empty glass">${ICON.scissors}<p>${esc(t("noStock"))}</p><button class="btn" data-act="go" data-v="stockForm">${ICON.plus}${esc(t("newItem"))}</button></div>`}</div>`;
}
function vStockForm(p) {
  const s = p.id ? S.stock.find((x) => x.id === p.id) : null;
  const d = (p._d = p._d || (s ? { ...s } : { name: "", kind: "fabric", unit: "m", qty: "", min: "", cost: "", color: "", photo: "", notes: "" }));
  return `${topbar(esc(s ? t("edit") : t("newItem")))}
  <form id="stockForm" class="glass card" autocomplete="off">
    <div class="field"><span class="flabel">${esc(t("category"))}</span><div class="chips">${STOCK_KINDS.map((x) => `<button type="button" data-act="sfK" data-k="${x}" class="${x === d.kind ? "on" : ""}">${esc(t("k_" + x))}</button>`).join("")}</div></div>
    <div class="field"><label for="sfName">${esc(t("itemName"))}</label><input class="input" id="sfName" required value="${esc(d.name)}" placeholder="${esc(S.settings.lang === "ml" ? "ഉദാ: റോസ് ജോർജറ്റ്" : "e.g. Rose georgette")}"></div>
    <div class="field"><span class="flabel">${esc(t("unit"))}</span><div class="toggle">${Object.entries(STOCK_UNITS).map(([u, key]) => `<button type="button" data-act="sfU" data-u="${u}" class="${u === d.unit ? "on" : ""}">${esc(t(key))}</button>`).join("")}</div></div>
    <div class="grid2"><div class="field"><label for="sfQty">${esc(t("qty"))}</label><input class="input amt-input" id="sfQty" inputmode="decimal" value="${esc(d.qty)}" placeholder="0"></div>
      <div class="field"><label for="sfMin">${esc(t("minQty"))}</label><input class="input" id="sfMin" inputmode="decimal" value="${esc(d.min)}" placeholder="0"></div></div>
    <div class="grid2"><div class="field"><label for="sfCost">${esc(t("costPer"))}</label><input class="input" id="sfCost" inputmode="decimal" value="${esc(d.cost)}" placeholder="0.000"></div>
      <div class="field"><label for="sfColor">${esc(t("colour"))}</label><input class="input" id="sfColor" type="color" value="${esc(d.color || "#c94d76")}" style="padding:4px;height:48px"></div></div>
    <div class="field"><span class="flabel">${esc(t("photo"))}</span><div class="photos">${d.photo ? `<div class="ph" style="background-image:${esc(cssUrl(d.photo))}"><button type="button" class="x" data-act="sfDelPh" aria-label="${esc(t("delete"))}">${ICON.x}</button></div>` : `<button type="button" class="ph add" data-act="sfPh" aria-label="${esc(t("addPhoto"))}">${ICON.camera}</button>`}</div></div>
    <div class="field"><label for="sfNotes">${esc(t("notes"))}</label><textarea class="input" id="sfNotes">${esc(d.notes)}</textarea></div>
    <button class="btn block" type="submit">${ICON.check}${esc(t("save"))}</button>
    ${s ? `<button class="btn danger block mt" type="button" data-act="sfDel" data-id="${esc(s.id)}">${ICON.trash}${esc(t("delete"))}</button>` : ""}
  </form>`;
}
function sfSync(p) { const d = p._d; if (!d || !$("#sfName")) return d; d.name = $("#sfName").value; d.qty = $("#sfQty").value; d.min = $("#sfMin").value; d.cost = $("#sfCost").value; d.color = $("#sfColor").value; d.notes = $("#sfNotes").value; return d; }
function saveStock(p) {
  const d = sfSync(p); if (!d.name.trim()) { toast(t("required")); $("#sfName").focus(); return; }
  const old = p.id ? S.stock.find((x) => x.id === p.id) : null;
  DB.put("stock", { ...(old || { id: uid(), createdAt: Date.now() }), ...d, name: d.name.trim(), qty: num(d.qty), min: num(d.min), cost: num(d.cost), sample: undefined });
  vibe(); toast(t("saved")); back();
}

/* ---------- price calculator ---------- */
function vPricer(p) {
  const pr = S.settings.pricer || {};
  const d = (p._d = p._d || { g: "churidar", fm: 2.5, fr: pr.fr ?? 1.5, lm: 0, lr: pr.lr ?? 0.5, ex: 1, lab: pr.lab ?? 6, oh: pr.oh ?? 10, mg: pr.mg ?? 30 });
  const fabrics = S.stock.filter((s) => (s.kind === "fabric" || s.kind === "lining") && num(s.cost) > 0).slice(0, 8);
  const f = (id, label, v, step = "any") => `<div class="field"><label for="${id}">${esc(label)}</label><input class="input" id="${id}" inputmode="decimal" data-pr="${id}" value="${esc(v)}" step="${step}"></div>`;
  return `${topbar(esc(t("pricer")))}
  <p class="sub" style="margin:-6px 2px 12px">${esc(t("pricerSub"))}</p>
  <section class="glass card"><div class="chips">${Object.keys(GARMENTS).map((k) => `<button data-act="prG" data-g="${k}" class="${k === d.g ? "on" : ""}">${esc(gName(k))}</button>`).join("")}</div></section>
  <section class="glass card" id="prForm">
    <div class="grid2">${f("fm", t("fabricM"), d.fm)}${f("fr", t("ratePerM"), d.fr)}</div>
    ${fabrics.length ? `<div class="sub" style="margin:-4px 0 8px">${esc(t("fromStock"))}</div><div class="chips" style="margin-bottom:12px">${fabrics.map((s) => `<button data-act="prStock" data-id="${esc(s.id)}">${esc(s.name)} · ${esc(rupee(s.cost))}</button>`).join("")}</div>` : ""}
    <div class="grid2">${f("lm", t("liningM"), d.lm)}${f("lr", t("liningRate"), d.lr)}</div>
    <div class="grid2">${f("ex", t("extras"), d.ex)}${f("lab", t("labour"), d.lab)}</div>
    <div class="grid2">${f("oh", t("overhead"), d.oh)}${f("mg", t("margin"), d.mg)}</div>
  </section>
  <section class="glass card prout" id="prOut"></section>
  <button class="btn block" data-act="prUse">${ICON.bag}${esc(t("useInOrder2"))}</button>`;
}
function pricerCalc(d) {
  const mat = num(d.fm) * num(d.fr) + num(d.lm) * num(d.lr) + num(d.ex); const lab = num(d.lab);
  const base = mat + lab; const oh = base * num(d.oh) / 100; const cost = base + oh; const profit = cost * num(d.mg) / 100;
  const price = Math.ceil((cost + profit) * 2) / 2; // round up to the nearest half rial
  return { mat, lab, oh, cost, profit: price - cost, price };
}
function pricerOut(p) {
  const d = p._d; $$("#prForm [data-pr]").forEach((i) => (d[i.dataset.pr] = i.value));
  const r = pricerCalc(d); const parts = [[t("materials"), r.mat, "--rose"], [t("labour"), r.lab, "--lilac"], [t("overhead").replace(" %", ""), r.oh, "--gold"], [t("profitAmt"), r.profit, "--ok"]];
  const tot = Math.max(0.001, r.price);
  $("#prOut").innerHTML = `<span class="flabel">${esc(t("suggested"))}</span><div class="prbig">${amt(r.price)}<small>OMR</small></div>
    <div class="prbar">${parts.map(([, v, c]) => `<i style="width:${Math.max(0, v / tot * 100)}%;background:var(${c})"></i>`).join("")}</div>
    <div class="prlist">${parts.map(([k, v, c]) => `<div><span><i style="background:var(${c})"></i>${esc(k)}</span><b>${amt(v)}</b></div>`).join("")}<div class="tot"><span>${esc(t("cost"))}</span><b>${amt(r.cost)}</b></div></div>`;
  S.settings.pricer = { fr: num(d.fr), lr: num(d.lr), lab: num(d.lab), oh: num(d.oh), mg: num(d.mg) };
  clearTimeout(pricerOut.t); pricerOut.t = setTimeout(() => DB.saveSettings(), 600);
  return r;
}

/* ---------- reports ---------- */
function vReports(p) {
  const per = p.per || "year"; const yr = String(new Date().getFullYear());
  const os = S.orders.filter((o) => per === "all" || isoDate(new Date(o.createdAt || Date.now())).slice(0, 4) === yr);
  if (!os.length) return `${topbar(esc(t("reports")))}<div class="empty glass">${ICON.sparkle}<p>${esc(t("noData"))}</p></div>`;
  const byG = Object.keys(GARMENTS).map((g) => { const l = os.filter((o) => o.garment === g); return { g, n: l.length, v: l.reduce((a, o) => a + num(o.price), 0) }; }).filter((x) => x.n).sort((a, b) => b.n - a.n || b.v - a.v);
  const maxG = Math.max(...byG.map((x) => x.n));
  const byC = {}; os.forEach((o) => { const c = (byC[o.customerId] = byC[o.customerId] || { id: o.customerId, n: 0, v: 0 }); c.n++; c.v += num(o.price); });
  const regs = Object.values(byC).sort((a, b) => b.n - a.n || b.v - a.v).slice(0, 5);
  const repeat = Object.values(byC).filter((c) => c.n > 1).length / Math.max(1, Object.keys(byC).length);
  const now = new Date(); const months = Array.from({ length: 12 }, (_, i) => ({ d: new Date(now.getFullYear(), now.getMonth() - 11 + i, 1), n: 0 }));
  const ym = (d) => d.getFullYear() * 12 + d.getMonth();
  S.orders.forEach((o) => { const idx = ym(new Date(o.createdAt || Date.now())) - ym(months[0].d); if (idx >= 0 && idx < 12) months[idx].n++; });
  const maxM = Math.max(1, ...months.map((m) => m.n)); const busiest = months.reduce((a, b) => (b.n > a.n ? b : a));
  const done = os.filter((o) => o.status === "delivered" && o.deliveredAt && o.due);
  const onTime = done.length ? done.filter((o) => isoDate(new Date(o.deliveredAt)) <= o.due).length / done.length : null;
  const days = done.filter((o) => o.createdAt).map((o) => (o.deliveredAt - o.createdAt) / 864e5);
  const avgDays = days.length ? days.reduce((a, b) => a + b, 0) / days.length : null;
  const avg = os.reduce((a, o) => a + num(o.price), 0) / os.length; const loc = S.settings.lang === "ml" ? "ml-IN" : "en-IN";
  const pct = (x) => (x === null ? "—" : Math.round(x * 100) + "%");
  return `${topbar(esc(t("reports")))}
  <div class="toggle" style="margin-bottom:12px"><button data-act="rpPer" data-per="year" class="${per === "year" ? "on" : ""}">${esc(t("thisYear"))}</button><button data-act="rpPer" data-per="all" class="${per === "all" ? "on" : ""}">${esc(t("allTime"))}</button></div>
  <section class="bento stagger">
    <div class="tile glass w2"><span class="lbl">${esc(t("avgOrder"))}</span>${big(avg, "")}</div>
    <div class="tile glass w2"><span class="lbl">${esc(t("orders"))}</span><span class="big">${os.length}</span></div>
    <div class="tile glass w2"><span class="lbl">${esc(t("repeatRate"))}</span><span class="big" style="color:var(--lilac)">${pct(repeat)}</span></div>
    <div class="tile glass w2"><span class="lbl">${esc(t("onTime"))}</span><span class="big" style="color:var(--ok)">${pct(onTime)}</span>${avgDays !== null ? `<span class="sub mb0">${esc(t("avgDays"))}: ${Math.round(avgDays)}</span>` : ""}</div>
  </section>
  <section class="glass card mt"><span class="flabel">${esc(t("topDress"))}</span>
    <div class="catlist mt">${byG.map((x, i) => `<div><span class="ci" style="color:var(${["--rose", "--lilac", "--gold", "--ok", "--muted"][i % 5]})">${ICON.hanger}</span><span class="cn">${esc(gName(x.g))} · ${x.n} ${esc(t("ordersN"))}</span><b>${amt(x.v)}</b><i style="width:${(x.n / maxG) * 100}%;background:var(${["--rose", "--lilac", "--gold", "--ok", "--muted"][i % 5]})"></i></div>`).join("")}</div></section>
  <section class="glass card"><span class="flabel">${esc(t("busyMonths"))} · ${esc(busiest.d.toLocaleDateString(loc, { month: "long" }))}</span>
    <div class="bars rpbars mt">${months.map((m) => `<div><span style="height:${Math.max(4, (m.n / maxM) * 100)}%;${m === busiest && m.n ? "background:linear-gradient(180deg,var(--rose),color-mix(in srgb,var(--rose) 35%,transparent))" : ""}" title="${m.n}"></span><em>${esc(m.d.toLocaleDateString(loc, { month: "narrow" }))}</em></div>`).join("")}</div></section>
  <div class="section-h"><h2>${esc(t("regulars"))}</h2></div>
  <div class="list stagger">${regs.map((r, i) => { const c = custById(r.id); return `<button class="row glass" data-act="openCustomer" data-id="${esc(r.id)}"><div class="rank">${i + 1}</div>${ava(c)}<div class="meta"><div class="nm">${esc(c ? c.name : "—")}</div><div class="ds">${r.n} ${esc(t("ordersN"))}</div></div><b class="amt">${amt(r.v)}</b></button>`; }).join("")}</div>`;
}

/* ---------- wiring ---------- */
Object.assign(VIEWS, { stock: vStock, stockForm: vStockForm, pricer: vPricer, reports: vReports });
Object.assign(TABS, { stock: "home", stockForm: "home", pricer: "home", reports: "money" });
const _vHome4 = VIEWS.home;
VIEWS.home = (p) => {
  const low = S.stock.filter(isLow).length;
  const tools = `<div class="tile glass w4 h2 toolstile"><span class="lbl">${esc(t("tools"))}</span><div class="tools">
    <button data-act="go" data-v="calendar">${ICON.cal}<span>${esc(t("calendar2"))}</span></button>
    <button data-act="go" data-v="stock">${ICON.scissors}<span>${esc(t("stock"))}</span>${low ? `<em>${low}</em>` : ""}</button>
    <button data-act="go" data-v="pricer">${ICON.rupee}<span>${esc(t("priceShort"))}</span></button>
    <button data-act="go" data-v="reports">${ICON.sparkle}<span>${esc(t("reports"))}</span></button>
    <button data-act="go" data-v="catalog">${ICON.image}<span>${esc(t("catalog"))}</span></button></div></div>`;
  let h = _vHome4(p).replace(/(<div class="tile glass w4 quicktile">[\s\S]*?<\/div><\/div>)/, `$1${tools}`);
  if (low) h = h.replace(`<div class="section-h"><h2>${esc(t("upcoming"))}</h2>`, `<button class="banner glass lowb" data-act="go" data-v="stock">${ICON.scissors}<div class="grow">${esc(fill(t("lowStockN"), { n: low }))}</div>${ICON.back.replace("<svg", '<svg style="transform:scaleX(-1)"')}</button><div class="section-h"><h2>${esc(t("upcoming"))}</h2>`);
  return h;
};
const _vMoney = VIEWS.money;
VIEWS.money = (p) => _vMoney(p).replace(`<button class="iconbtn" data-act="moneySheet"`, `<button class="iconbtn" data-act="go" data-v="reports" aria-label="${esc(t("reports"))}">${ICON.sparkle}</button><button class="iconbtn" data-act="moneySheet"`);
const _after4 = after;
after = function (v, p) {
  _after4(v, p);
  if (v === "stockForm") $("#stockForm").onsubmit = (e) => { e.preventDefault(); saveStock(p); };
  if (v === "pricer") { $$("#prForm [data-pr]").forEach((i) => (i.oninput = () => { i.value = i.value.replace(/[^0-9.]/g, ""); pricerOut(p); })); pricerOut(p); }
};
Object.assign(A, {
  stK: (el) => { cur().p.k = el.dataset.k; R.dir = "none"; render(); },
  stQ: (el) => { const s = S.stock.find((x) => x.id === el.dataset.id); if (!s) return; const step = s.unit === "m" ? 0.5 : 1; s.qty = Math.max(0, +(num(s.qty) + step * +el.dataset.d).toFixed(2)); DB.put("stock", s); vibe(8); R.dir = "none"; render(); if (isLow(s) && +el.dataset.d < 0) toast(`${s.name}: ${t("lowStock")}`); },
  sfK: (el) => { const p = cur().p; sfSync(p).kind = el.dataset.k; if (["thread"].includes(el.dataset.k)) p._d.unit = "spool"; else if (["button", "zip"].includes(el.dataset.k)) p._d.unit = "pcs"; else if (["fabric", "lining", "lace"].includes(el.dataset.k)) p._d.unit = "m"; R.dir = "none"; render(); },
  sfU: (el) => { const p = cur().p; sfSync(p).unit = el.dataset.u; R.dir = "none"; render(); },
  sfPh: async () => { const p = cur().p; sfSync(p); const [u] = await pickImages({}); if (u) { p._d.photo = u; R.dir = "none"; render(); } },
  sfDelPh: () => { const p = cur().p; sfSync(p).photo = ""; R.dir = "none"; render(); },
  sfDel: (el) => { if (!confirmTwice(el, "s" + el.dataset.id)) return; DB.del("stock", el.dataset.id); toast(t("deleted")); back(); },
  prG: (el) => { const p = cur().p; pricerOut(p); p._d.g = el.dataset.g; const fm = { churidar: 2.5, top: 2, gown: 4, frock: 1.5, other: 2.5 }; p._d.fm = fm[el.dataset.g] || 2.5; R.dir = "none"; render(); },
  prStock: (el) => { const s = S.stock.find((x) => x.id === el.dataset.id); const i = $(s.kind === "lining" ? "#lr" : "#fr"); if (s && i) { i.value = num(s.cost); pricerOut(cur().p); toast(s.name); } },
  prUse: () => { const p = cur().p; const r = pricerOut(p); const g = p._d.g; go("orderForm", { g }); cur().p._draft.price = String(r.price); R.dir = "none"; render(); },
  rpPer: (el) => { cur().p.per = el.dataset.per; R.dir = "none"; render(); },
});
/* a few sample stock items so the screen is not empty (cleared with "Clear samples") */
const _afterLoad2 = afterLoad;
afterLoad = async function () {
  await _afterLoad2();
  if (S.orders.some((o) => o.sample) && !S.stock.length && !S.settings.stockSeeded) {
    [["Rose georgette", "fabric", "m", 6, 2, 1.8, "#e08aa6"], ["Cotton lining (cream)", "lining", "m", 1.5, 3, 0.6, "#f4e6cf"], ["Gold zari lace", "lace", "m", 12, 5, 0.35, "#d8b25a"], ["Thread · maroon", "thread", "spool", 2, 3, 0.25, "#7a1f3d"], ["Pearl buttons", "button", "pcs", 40, 12, 0.05, "#f2efe9"]]
      .forEach(([name, kind, unit, qty, min, cost, color], i) => DB.put("stock", { id: "s_k" + i, name, kind, unit, qty, min, cost, color, photo: "", notes: "", sample: true, createdAt: Date.now() }));
    S.settings.stockSeeded = true; DB.saveSettings();
  }
};
