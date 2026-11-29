/* ============ v1.3: money management — opening balance, income, expenses, profit, cash & bank ============ */
Object.assign(ICON, {
  wallet: I('<path d="M4 7.5h14.5a1.5 1.5 0 0 1 1.5 1.5v9.5a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 18.5z"/><path d="M4 7.5 15.5 4v3.5"/><circle cx="16" cy="13.5" r="1.3"/>'),
  up: I('<path d="M12 19V5M6 11l6-6 6 6"/>', 2),
  down: I('<path d="M12 5v14M6 13l6 6 6-6"/>', 2),
  bolt: I('<path d="M13 3 5 13.5h6L10 21l8-10.5h-6z"/>'),
  car: I('<path d="M4 16.5V12l2-5h12l2 5v4.5"/><path d="M3.5 16.5h17M4 12h16"/><circle cx="7.5" cy="17" r="1.8"/><circle cx="16.5" cy="17" r="1.8"/>'),
  bank: I('<path d="M3.5 9.5 12 4l8.5 5.5M5 10v8M9.5 10v8M14.5 10v8M19 10v8M3.5 19.5h17"/>'),
});
Object.assign(T.en, { money: "Money", balanceNow: "Balance now", cash: "Cash", bankAcc: "Bank", income: "Income", expense: "Expenses", profit: "Profit",
  allTime: "All time", openingBal: "Opening balance", setOpening: "Set opening balance", openingHelp: "Money you had in hand and in the bank when you started using the app.",
  addExpense: "Add expense", addIncome: "Add income", amount: "Amount (OMR)", account: "Paid from / into", category: "Category", billPhoto: "Bill photo",
  transactions: "Transactions", noTxns: "No entries yet", byCategory: "Where the money went", incVsExp: "Income and expenses, last 6 months",
  receivePay: "Receive payment", payments: "Payments received", advRecvIn: "Advance received in", fromCustomers: "To collect from customers",
  totalIncome: "Total income", totalExpense: "Total expenses", amountReq: "Enter an amount", studio: "Studio",
  c_fabric: "Fabric", c_notions: "Thread, buttons, lace", c_repair: "Machine repair", c_power: "Electricity", c_rent: "Rent", c_travel: "Travel", c_other: "Other",
  c_order: "Order payment", c_alteration: "Alteration", c_sale: "Sale", c_opening: "Opening balance" });
Object.assign(T.ml, { money: "പണം", balanceNow: "ഇപ്പോഴത്തെ ബാലൻസ്", cash: "ക്യാഷ്", bankAcc: "ബാങ്ക്", income: "വരവ്", expense: "ചെലവ്", profit: "ലാഭം",
  allTime: "എല്ലാ കാലവും", openingBal: "ഓപ്പണിങ് ബാലൻസ്", setOpening: "ഓപ്പണിങ് ബാലൻസ് ചേർക്കുക", openingHelp: "ആപ്പ് തുടങ്ങുമ്പോൾ കയ്യിലും ബാങ്കിലും ഉണ്ടായിരുന്ന പണം.",
  addExpense: "ചെലവ് ചേർക്കുക", addIncome: "വരവ് ചേർക്കുക", amount: "തുക (OMR)", account: "എവിടെ നിന്ന് / എവിടേക്ക്", category: "തരം", billPhoto: "ബില്ലിന്റെ ഫോട്ടോ",
  transactions: "ഇടപാടുകൾ", noTxns: "ഇതുവരെ ഒന്നുമില്ല", byCategory: "പണം പോയ വഴി", incVsExp: "വരവും ചെലവും, കഴിഞ്ഞ 6 മാസം",
  receivePay: "പണം കിട്ടി", payments: "കിട്ടിയ പണം", advRecvIn: "അഡ്വാൻസ് കിട്ടിയത്", fromCustomers: "കസ്റ്റമേഴ്സിൽ നിന്ന് കിട്ടാനുള്ളത്",
  totalIncome: "ആകെ വരവ്", totalExpense: "ആകെ ചെലവ്", amountReq: "തുക അടിക്കൂ", studio: "സ്റ്റുഡിയോ",
  c_fabric: "തുണി", c_notions: "നൂൽ, ബട്ടൺ, ലെയ്സ്", c_repair: "മെഷീൻ റിപ്പയർ", c_power: "കറന്റ്", c_rent: "വാടക", c_travel: "യാത്ര", c_other: "മറ്റുള്ളവ",
  c_order: "ഓർഡർ പണം", c_alteration: "ആൾട്ടറേഷൻ", c_sale: "വിൽപന", c_opening: "ഓപ്പണിങ് ബാലൻസ്" });

const EXP_CATS = ["fabric", "notions", "repair", "power", "rent", "travel", "other"];
const INC_CATS = ["alteration", "sale", "other"];
const CAT_ICON = { fabric: "scissors", notions: "needle", repair: "gear", power: "bolt", rent: "home", travel: "car", other: "sparkle", order: "bag", alteration: "needle", sale: "hanger" };
const CAT_COLOR = { fabric: "--rose", notions: "--lilac", repair: "--gold", power: "--warn", rent: "--ink", travel: "--ok", other: "--muted" };
const accName = (a) => t(a === "bank" ? "bankAcc" : "cash");

/* Every money movement in one list: manual entries + order advances + order payments */
function ledger() {
  const out = [];
  S.orders.forEach((o) => {
    const c = custById(o.customerId); const note = (c ? c.name : "—") + " · " + gName(o.garment);
    if (num(o.advance) > 0) out.push({ k: "adv" + o.id, type: "income", amount: num(o.advance), date: isoDate(new Date(o.createdAt || Date.now())), account: o.advanceAccount || "cash", category: "order", note, orderId: o.id });
    let listed = 0;
    (o.payments || []).forEach((p, i) => { out.push({ k: "pay" + o.id + i, type: "income", amount: num(p.amount), date: p.date, account: p.account || "cash", category: "order", note, orderId: o.id }); listed += num(p.amount); });
    const legacy = num(o.paid) - listed;
    if (legacy > 0.0005) out.push({ k: "old" + o.id, type: "income", amount: legacy, date: isoDate(new Date(o.deliveredAt || o.updatedAt || o.createdAt || Date.now())), account: "cash", category: "order", note, orderId: o.id });
  });
  S.txns.forEach((x) => { if (x.type !== "opening") out.push({ k: x.id, txnId: x.id, type: x.type, amount: num(x.amount), date: x.date || isoDate(), account: x.account || "cash", category: x.category || "other", note: x.note || "", photo: x.photo, sample: x.sample }); });
  return out.sort((a, b) => b.date.localeCompare(a.date) || (b.k > a.k ? 1 : -1));
}
const opening = (acc) => num((S.txns.find((x) => x.id === "open_" + acc) || {}).amount);
const sum = (arr) => arr.reduce((s, e) => s + e.amount, 0);
function moneyStats() {
  const L = ledger(); const ym = isoDate().slice(0, 7);
  const acc = (a) => opening(a) + sum(L.filter((e) => e.account === a && e.type === "income")) - sum(L.filter((e) => e.account === a && e.type === "expense"));
  const m = L.filter((e) => e.date.slice(0, 7) === ym);
  return { L, cash: acc("cash"), bank: acc("bank"),
    month: { inc: sum(m.filter((e) => e.type === "income")), exp: sum(m.filter((e) => e.type === "expense")) },
    all: { inc: sum(L.filter((e) => e.type === "income")), exp: sum(L.filter((e) => e.type === "expense")) },
    pending: S.orders.reduce((s, o) => s + balance(o), 0) };
}
const amt = (n) => esc(rupee(n).slice(4)); // number only, OMR shown beside it
const big = (n, color = "") => `<span class="big"${color ? ` style="color:var(${color})"` : ""}>${n < 0 ? "−" : ""}${amt(Math.abs(n))}<small>OMR</small></span>`;

/* ---------- money screen ---------- */
function vMoney(p) {
  const st = moneyStats(); const per = p.per || "month"; const P = per === "month" ? st.month : st.all; const f = p.f || "all";
  const ym = isoDate().slice(0, 7); const inPer = (e) => per === "all" || e.date.slice(0, 7) === ym;
  const loc = S.settings.lang === "ml" ? "ml-IN" : "en-IN"; const now = new Date(); const ymN = (d) => d.getFullYear() * 12 + d.getMonth();
  const months = Array.from({ length: 6 }, (_, i) => ({ d: new Date(now.getFullYear(), now.getMonth() - 5 + i, 1), inc: 0, exp: 0 }));
  st.L.forEach((e) => { const idx = ymN(new Date(e.date + "T00:00:00")) - ymN(months[0].d); if (idx >= 0 && idx < 6) months[idx][e.type === "income" ? "inc" : "exp"] += e.amount; });
  const maxM = Math.max(1, ...months.map((m) => Math.max(m.inc, m.exp)));
  const cats = EXP_CATS.map((c) => ({ c, v: sum(st.L.filter((e) => e.type === "expense" && e.category === c && inPer(e))) })).filter((x) => x.v > 0).sort((a, b) => b.v - a.v);
  const maxC = Math.max(1, ...cats.map((x) => x.v));
  const list = st.L.filter((e) => inPer(e) && (f === "all" || e.type === f)).slice(0, 60);
  const hasOpening = S.txns.some((x) => x.type === "opening");
  return `${topbar(esc(t("money")), { backBtn: false, right: `<button class="iconbtn" data-act="moneySheet" aria-label="${esc(t("add"))}">${ICON.plus}</button>` })}
  <section class="bento stagger">
    <button class="tile glass hero w4 h2" data-act="openingSheet" style="text-align:left"><span class="tape"></span><span class="lbl">${esc(t("balanceNow"))}</span>
      <span class="cd" style="margin-top:auto"><b>${st.cash + st.bank < 0 ? "−" : ""}${amt(Math.abs(st.cash + st.bank))}</b><span>OMR</span></span>
      <span class="hsub" style="display:flex;gap:14px;margin-top:6px">${ICON.wallet.replace("<svg", '<svg width="16" height="16"')} ${esc(t("cash"))} ${amt(st.cash)} &nbsp; ${ICON.bank.replace("<svg", '<svg width="16" height="16"')} ${esc(t("bankAcc"))} ${amt(st.bank)}</span></button>
  </section>
  <div class="toggle" style="margin:12px 0"><button data-act="mPer" data-per="month" class="${per === "month" ? "on" : ""}">${esc(t("thisMonth"))}</button><button data-act="mPer" data-per="all" class="${per === "all" ? "on" : ""}">${esc(t("allTime"))}</button></div>
  <section class="bento stagger">
    <div class="tile glass w2"><span class="lbl">${esc(t("income"))}</span>${big(P.inc, "--ok")}</div>
    <div class="tile glass w2"><span class="lbl">${esc(t("expense"))}</span>${big(P.exp, "--warn")}</div>
    <div class="tile glass w2"><span class="lbl">${esc(t("profit"))}</span>${big(P.inc - P.exp, P.inc - P.exp >= 0 ? "" : "--warn")}</div>
    <button class="tile glass w2" data-act="go" data-v="orders" style="text-align:left"><span class="lbl">${esc(t("toCollect"))}</span>${big(st.pending, "--gold")}</button>
    <div class="tile glass w4 h2"><span class="lbl">${esc(t("incVsExp"))}</span>
      <div class="bars2">${months.map((m) => `<div><span class="i" style="height:${Math.max(3, (m.inc / maxM) * 100)}%" title="${esc(rupee(m.inc))}"></span><span class="e" style="height:${Math.max(3, (m.exp / maxM) * 100)}%" title="${esc(rupee(m.exp))}"></span><em>${esc(m.d.toLocaleDateString(loc, { month: "short" }))}</em></div>`).join("")}</div>
      <div class="legend"><span class="i"></span>${esc(t("income"))}<span class="e"></span>${esc(t("expense"))}</div></div>
  </section>
  ${cats.length ? `<section class="glass card mt"><span class="flabel">${esc(t("byCategory"))} · ${esc(per === "month" ? t("thisMonth") : t("allTime"))}</span>
    <div class="catlist mt">${cats.map((x) => `<div><span class="ci" style="color:var(${CAT_COLOR[x.c]})">${ICON[CAT_ICON[x.c]]}</span><span class="cn">${esc(t("c_" + x.c))}</span><b>${amt(x.v)}</b><i style="width:${(x.v / maxC) * 100}%;background:var(${CAT_COLOR[x.c]})"></i></div>`).join("")}</div></section>` : ""}
  <section class="glass card"><div style="display:flex;justify-content:space-between;align-items:center;gap:8px"><span class="flabel">${esc(t("openingBal"))}</span><button class="link" data-act="openingSheet">${esc(hasOpening ? t("edit") : t("setOpening"))}</button></div>
    ${hasOpening ? `<div class="money mt" style="grid-template-columns:1fr 1fr"><div><small>${esc(t("cash"))}</small><b>${amt(opening("cash"))}</b></div><div><small>${esc(t("bankAcc"))}</small><b>${amt(opening("bank"))}</b></div></div>` : `<p class="sub mb0">${esc(t("openingHelp"))}</p>`}</section>
  <div class="btnrow" style="margin-bottom:6px"><button class="btn" data-act="go" data-v="txnForm" data-g="expense">${ICON.down}${esc(t("addExpense"))}</button><button class="btn ghost" data-act="go" data-v="txnForm" data-g="income">${ICON.up}${esc(t("addIncome"))}</button></div>
  <div class="section-h"><h2>${esc(t("transactions"))}</h2></div>
  <div class="chips" style="margin-bottom:10px">${["all", "income", "expense"].map((k) => `<button data-act="mFilter" data-f="${k}" class="${k === f ? "on" : ""}">${esc(k === "all" ? t("all") : t(k))}</button>`).join("")}</div>
  <div class="list">${list.map(txnRow).join("") || `<div class="empty glass">${ICON.wallet}<p>${esc(t("noTxns"))}</p></div>`}</div>`;
}
function txnRow(e) {
  const inc = e.type === "income";
  return `<button class="row glass" data-act="${e.txnId ? "editTxn" : "openOrder"}" data-id="${esc(e.txnId || e.orderId)}">
    <div class="ava" style="color:var(${inc ? "--ok" : CAT_COLOR[e.category] || "--rose"})">${ICON[CAT_ICON[e.category]] || ICON.wallet}</div>
    <div class="meta"><div class="nm">${esc(e.note || t("c_" + e.category))}${e.sample ? `<span class="sample-tag">${esc(t("sampleTag"))}</span>` : ""}</div>
    <div class="ds">${esc(t("c_" + e.category))} · ${esc(fmtDate(e.date))} · ${esc(accName(e.account))}${e.photo ? " · 🧾" : ""}</div></div>
    <b class="amt ${inc ? "up" : "down"}">${inc ? "+" : "−"}${amt(e.amount)}</b></button>`;
}

/* ---------- add / edit an income or expense ---------- */
function vTxnForm(p) {
  const x = p.id ? S.txns.find((y) => y.id === p.id) : null;
  const d = p._d || (p._d = x ? { ...x } : { type: p.g || "expense", amount: "", date: isoDate(), category: (p.g || "expense") === "income" ? "alteration" : "fabric", account: "cash", note: "", photo: "" });
  const cats = d.type === "income" ? INC_CATS : EXP_CATS;
  return `${topbar(esc(x ? t("edit") : d.type === "income" ? t("addIncome") : t("addExpense")))}
  <form id="txnForm" class="glass card" autocomplete="off">
    <div class="toggle" style="margin-bottom:14px"><button type="button" data-act="tType" data-type="expense" class="${d.type === "expense" ? "on" : ""}">${ICON.down.replace("<svg", '<svg width="16" height="16"')} ${esc(t("expense"))}</button><button type="button" data-act="tType" data-type="income" class="${d.type === "income" ? "on" : ""}">${ICON.up.replace("<svg", '<svg width="16" height="16"')} ${esc(t("income"))}</button></div>
    <div class="field"><label for="tAmt">${esc(t("amount"))}</label><input class="input amt-input" id="tAmt" inputmode="decimal" placeholder="0.000" value="${esc(d.amount)}"></div>
    <div class="field"><span class="flabel">${esc(t("category"))}</span><div class="catpick">${cats.map((c) => `<button type="button" data-act="tCat" data-c="${c}" class="${d.category === c ? "on" : ""}">${ICON[CAT_ICON[c]]}<span>${esc(t("c_" + c))}</span></button>`).join("")}</div></div>
    <div class="grid2"><div class="field"><label for="tDate">${esc(t("date"))}</label><input class="input" type="date" id="tDate" value="${esc(d.date)}"></div>
      <div class="field"><span class="flabel">${esc(t("account"))}</span><div class="toggle"><button type="button" data-act="tAcc" data-a="cash" class="${d.account !== "bank" ? "on" : ""}">${esc(t("cash"))}</button><button type="button" data-act="tAcc" data-a="bank" class="${d.account === "bank" ? "on" : ""}">${esc(t("bankAcc"))}</button></div></div></div>
    <div class="field"><label for="tNote">${esc(t("notes"))}</label><input class="input" id="tNote" value="${esc(d.note)}" placeholder="${esc(S.settings.lang === "ml" ? "ഉദാ: 5 മീറ്റർ ജോർജറ്റ്, Ruwi" : "e.g. 5 m georgette, Ruwi")}"></div>
    <div class="field"><span class="flabel">${esc(t("billPhoto"))}</span><div class="photos">${d.photo ? `<div class="ph" style="background-image:${esc(cssUrl(d.photo))}"><button type="button" class="x" data-act="tDelPh" aria-label="${esc(t("delete"))}">${ICON.x}</button></div>` : `<button type="button" class="ph add" data-act="tAddPh" aria-label="${esc(t("billPhoto"))}">${ICON.camera}</button>`}</div></div>
    <button class="btn block" type="submit">${ICON.check}${esc(t("save"))}</button>
    ${x ? `<button class="btn danger block mt" type="button" data-act="delTxn" data-id="${esc(x.id)}">${ICON.trash}${esc(t("delete"))}</button>` : ""}
  </form>`;
}
const syncTxn = (p) => { const d = p._d; if (d && $("#tAmt")) { d.amount = $("#tAmt").value; d.date = $("#tDate").value; d.note = $("#tNote").value; } return d; };
function saveTxn(p) {
  const d = syncTxn(p); const a = num(d.amount); if (!(a > 0)) { toast(t("amountReq")); $("#tAmt").focus(); return; }
  const old = p.id ? S.txns.find((y) => y.id === p.id) : null;
  const x = { ...(old || { id: uid(), createdAt: Date.now() }), ...d, amount: Math.round(a * 1000) / 1000 }; delete x.sample;
  DB.put("txns", x); vibe(); toast(t("saved")); back();
}

/* ---------- sheets: opening balance, receive payment, quick add ---------- */
function openingSheet() {
  const b = sheet(`<h3>${esc(t("openingBal"))}</h3><p class="sub" style="margin-top:-6px">${esc(t("openingHelp"))}</p>
    <div class="grid2"><div class="field"><label for="obCash">${esc(t("cash"))} (OMR)</label><input class="input" id="obCash" inputmode="decimal" placeholder="0.000" value="${esc(opening("cash") || "")}"></div>
    <div class="field"><label for="obBank">${esc(t("bankAcc"))} (OMR)</label><input class="input" id="obBank" inputmode="decimal" placeholder="0.000" value="${esc(opening("bank") || "")}"></div></div>
    <div class="field"><label for="obDate">${esc(t("date"))}</label><input class="input" type="date" id="obDate" value="${esc((S.txns.find((x) => x.id === "open_cash") || {}).date || isoDate())}"></div>
    <button class="btn block" data-act="saveOpening">${ICON.check}${esc(t("save"))}</button>`);
  setTimeout(() => $("#obCash", b) && $("#obCash", b).focus(), 300);
}
function paySheet(o) {
  sheet(`<h3>${esc(t("receivePay"))}</h3><div class="field"><label for="pyAmt">${esc(t("amount"))}</label><input class="input amt-input" id="pyAmt" inputmode="decimal" value="${esc(Math.round(balance(o) * 1000) / 1000)}"></div>
    <div class="grid2"><div class="field"><label for="pyDate">${esc(t("date"))}</label><input class="input" type="date" id="pyDate" value="${esc(isoDate())}"></div>
    <div class="field"><span class="flabel">${esc(t("account"))}</span><div class="toggle" id="pyAcc"><button type="button" data-a="cash" class="on">${esc(t("cash"))}</button><button type="button" data-a="bank">${esc(t("bankAcc"))}</button></div></div></div>
    <button class="btn block" data-act="savePay" data-id="${esc(o.id)}">${ICON.check}${esc(t("save"))}</button>`);
  $("#pyAcc").onclick = (e) => { const bt = e.target.closest("button"); if (bt) $$("#pyAcc button").forEach((y) => y.classList.toggle("on", y === bt)); };
}
function payHistory(o) {
  const pays = o.payments || []; if (!pays.length) return "";
  return `<div class="sub mt">${esc(t("payments"))}: ${pays.map((p) => `${esc(fmtDate(p.date))} ${esc(rupee(p.amount))} (${esc(accName(p.account))})`).join(" · ")}</div>`;
}
Object.assign(A, {
  mPer: (el) => { cur().p.per = el.dataset.per; R.dir = "none"; render(); },
  mFilter: (el) => { cur().p.f = el.dataset.f; R.dir = "none"; render(); },
  moneySheet: () => sheet(`<h3>${esc(t("money"))}</h3><div class="quick" style="grid-template-columns:repeat(2,1fr)">
    <button data-act="sheetTxn" data-type="expense" style="height:96px">${ICON.down}${esc(t("addExpense"))}</button>
    <button data-act="sheetTxn" data-type="income" style="height:96px">${ICON.up}${esc(t("addIncome"))}</button>
    <button data-act="openingSheet" style="height:96px;grid-column:span 2">${ICON.wallet}${esc(t("openingBal"))}</button></div>`),
  sheetTxn: (el) => { closeSheet(); go("txnForm", { g: el.dataset.type }); },
  openingSheet: () => openingSheet(),
  saveOpening: () => {
    const date = $("#obDate").value || isoDate();
    ["cash", "bank"].forEach((a) => { const v = num($("#ob" + (a === "cash" ? "Cash" : "Bank")).value); const old = S.txns.find((x) => x.id === "open_" + a);
      if (v || old) DB.put("txns", { ...(old || { createdAt: Date.now() }), id: "open_" + a, type: "opening", account: a, amount: Math.round(v * 1000) / 1000, date, category: "opening", note: "" }); });
    closeSheet(); vibe(); toast(t("saved")); R.dir = "none"; render();
  },
  editTxn: (el) => go("txnForm", { id: el.dataset.id }),
  tType: (el) => { const p = cur().p; const d = syncTxn(p); d.type = el.dataset.type; d.category = d.type === "income" ? "alteration" : "fabric"; R.dir = "none"; render(); },
  tCat: (el) => { const p = cur().p; syncTxn(p).category = el.dataset.c; R.dir = "none"; render(); },
  tAcc: (el) => { const p = cur().p; syncTxn(p).account = el.dataset.a; R.dir = "none"; render(); },
  tAddPh: async () => { const p = cur().p; syncTxn(p); const [u] = await pickImages({ capture: true }); if (u) { p._d.photo = u; R.dir = "none"; render(); } },
  tDelPh: () => { const p = cur().p; syncTxn(p).photo = ""; R.dir = "none"; render(); },
  delTxn: (el) => { if (!confirmTwice(el, "t" + el.dataset.id)) return; DB.del("txns", el.dataset.id); toast(t("deleted")); back(); },
  receivePay: (el) => paySheet(S.orders.find((x) => x.id === el.dataset.id)),
  markPaid: (el) => paySheet(S.orders.find((x) => x.id === el.dataset.id)),
  savePay: (el) => {
    const o = S.orders.find((x) => x.id === el.dataset.id); const a = num($("#pyAmt").value); if (!(a > 0)) { toast(t("amountReq")); return; }
    const acc = ($("#pyAcc button.on") || {}).dataset?.a || "cash"; const v = Math.round(a * 1000) / 1000;
    o.payments = [...(o.payments || []), { amount: v, date: $("#pyDate").value || isoDate(), account: acc }]; o.paid = num(o.paid) + v;
    DB.put("orders", o); closeSheet(); vibe(); toast(t("saved")); R.dir = "none"; render();
  },
  oAdvAcc: (el) => { const p = cur().p; syncDraft(p).advanceAccount = el.dataset.a; R.dir = "none"; render(); },
});

/* ---------- wire into the app: views, tabs, dock, home, order form ---------- */
Object.assign(VIEWS, { money: vMoney, txnForm: vTxnForm });
Object.assign(TABS, { money: "money", txnForm: "money", studio: "home" });
renderDock = function () {
  const tab = TABS[cur().v] || "home";
  const due = activeOrders().filter((o) => o.status !== "ready" && dayDiff(o.due) !== null && dayDiff(o.due) <= 2).length;
  const b = (k, icon, lbl, extra = "") => `<button data-act="tab" data-v="${k}" class="${tab === k ? "on" : ""}" aria-label="${esc(lbl)}">${icon}<span>${esc(lbl)}</span>${extra}</button>`;
  $("#dock").innerHTML = b("home", ICON.home, t("home")) + b("customers", ICON.users, t("customers")) +
    `<button class="fab" data-act="addSheet" aria-label="${esc(t("add"))}">${ICON.plus}</button>` +
    b("orders", ICON.bag, t("orders"), due ? `<span class="badge">${due}</span>` : "") + b("money", ICON.wallet, t("money"));
};
const _vHome = VIEWS.home;
VIEWS.home = (p) => {
  const st = moneyStats();
  const strip = `<section class="bento stagger mt">
    <button class="tile glass w4 moneystrip" data-act="tab" data-v="money" style="text-align:left"><span class="lbl">${esc(t("money"))} · ${esc(t("allTime"))}</span>
      <div class="ms"><div><small>${esc(t("totalIncome"))}</small><b class="up">${amt(st.all.inc)}</b></div><div><small>${esc(t("totalExpense"))}</small><b class="down">${amt(st.all.exp)}</b></div><div><small>${esc(t("balanceNow"))}</small><b>${amt(st.cash + st.bank)}</b></div></div></button></section>`;
  return _vHome(p)
    .replace('<button class="iconbtn" data-act="go" data-v="settings"', `<button class="iconbtn" data-act="go" data-v="studio" aria-label="${esc(t("studio"))}">${ICON.pen}</button><button class="iconbtn" data-act="go" data-v="settings"`)
    .replace("</section>", "</section>" + strip);
};
const _vOrderForm = VIEWS.orderForm;
VIEWS.orderForm = (p) => {
  const html = _vOrderForm(p); const a = (p._draft && p._draft.advanceAccount) || "cash";
  return html.replace('<div class="field"><span class="flabel">' + esc(t("designPh")), `<div class="field"><span class="flabel">${esc(t("advRecvIn"))}</span><div class="toggle"><button type="button" data-act="oAdvAcc" data-a="cash" class="${a === "cash" ? "on" : ""}">${esc(t("cash"))}</button><button type="button" data-act="oAdvAcc" data-a="bank" class="${a === "bank" ? "on" : ""}">${esc(t("bankAcc"))}</button></div></div>
    <div class="field"><span class="flabel">${esc(t("designPh"))}`);
};
const _after = after;
after = function (v, p) { _after(v, p); if (v === "txnForm") $("#txnForm").onsubmit = (e) => { e.preventDefault(); saveTxn(p); }; };

/* sample entries so the money screen opens with something to look at (removed with "Clear samples") */
function seedMoney() {
  const d = (mo, day) => isoDate(new Date(new Date().getFullYear(), new Date().getMonth() - mo, day));
  const today = new Date().getDate();
  [{ id: "s_t0", type: "opening", account: "cash", amount: 40, date: d(5, 1), category: "opening" },
   { id: "s_t0b", type: "opening", account: "bank", amount: 60, date: d(5, 1), category: "opening" },
   { id: "s_t1", type: "expense", amount: 12.5, date: d(0, Math.max(1, today - 3)), category: "fabric", account: "cash", note: "Georgette 5 m, Ruwi" },
   { id: "s_t2", type: "expense", amount: 3.2, date: d(0, Math.max(1, today - 6)), category: "notions", account: "cash", note: "Lace and buttons" },
   { id: "s_t3", type: "expense", amount: 15, date: d(1, 2), category: "rent", account: "bank", note: "Room rent" },
   { id: "s_t4", type: "expense", amount: 8, date: d(1, 12), category: "power", account: "bank", note: "Electricity bill" },
   { id: "s_t5", type: "expense", amount: 6, date: d(2, 18), category: "repair", account: "cash", note: "Machine service" },
   { id: "s_t6", type: "income", amount: 2.5, date: d(0, Math.max(1, today - 1)), category: "alteration", account: "cash", note: "Hem shortening" },
  ].forEach((x) => DB.put("txns", { ...x, id: x.type === "opening" ? "open_" + x.account : x.id, note: x.note || "", photo: "", sample: true, createdAt: Date.now() }));
}
async function afterLoad() {
  if (S.orders.some((o) => o.sample) && !S.txns.length && !S.settings.moneySeeded) { seedMoney(); S.settings.moneySeeded = true; DB.saveSettings(); }
}
