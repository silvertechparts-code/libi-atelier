/* ============ Brand: Instagram page link ============ */
Object.assign(T.en, { insta: "Instagram", instaHandle: "Instagram page", openInsta: "Open Instagram", instaSub: "See more of Libi’s work" });
Object.assign(T.ml, { insta: "Instagram", instaHandle: "Instagram പേജ്", openInsta: "Instagram തുറക്കുക", instaSub: "ലിബിയുടെ കൂടുതൽ വർക്കുകൾ കാണാം" });
const igHandle = () => String(S.settings.insta ?? "draping_stories_by_libiya").replace(/^@/, "").replace(/.*instagram\.com\//, "").replace(/[/?].*$/, "").trim();
const igUrl = () => `https://www.instagram.com/${encodeURIComponent(igHandle())}/`;
ICON.insta = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>`;
const igBtn = (cls = "btn ghost") => igHandle() ? `<a class="${cls} igbtn" href="${esc(igUrl())}" target="_blank" rel="noopener">${ICON.insta}@${esc(igHandle())}</a>` : "";
const _vCatalog2 = VIEWS.catalog;
VIEWS.catalog = (p) => _vCatalog2(p).replace(/(<p class="sub" style="margin:-6px 2px 12px">[\s\S]*?<\/p>)/, `$1${igHandle() ? `<a class="igcard glass" href="${esc(igUrl())}" target="_blank" rel="noopener"><span class="igic">${ICON.insta}</span><span><b>@${esc(igHandle())}</b><small>${esc(t("instaSub"))}</small></span></a>` : ""}`);
const _vSettings4 = VIEWS.settings;
VIEWS.settings = (p) => _vSettings4(p).replace(`<section class="glass card"><span class="flabel">${esc(t("billDetails"))}</span>`, `<section class="glass card"><span class="flabel">${esc(t("instaHandle"))}</span>
  <div class="btnrow mt"><input class="input" id="sInsta" style="flex:1 1 180px" value="${esc(igHandle())}" placeholder="username">${igBtn()}</div></section><section class="glass card"><span class="flabel">${esc(t("billDetails"))}</span>`);
const _after5 = after;
after = function (v, p) { _after5(v, p); if (v === "settings") { const i = $("#sInsta"); if (i) i.onchange = () => { S.settings.insta = i.value.trim(); DB.saveSettings(); toast(t("saved")); R.dir = "none"; render(); }; } };
