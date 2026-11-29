/* ============================================================
   Eldercare ChefHub — shared UI (header, footer, language,
   subscription gate, click tracking). Loaded on every page.
   ============================================================ */

const ICON = {
  logo: `<svg viewBox="0 0 48 48" fill="none"><path d="M6 22 24 7l18 15" stroke="#1d4431" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M11 19v18a4 4 0 0 0 4 4h18a4 4 0 0 0 4-4V19" stroke="#1d4431" stroke-width="3.4" stroke-linecap="round"/><path d="M24 36s-8-4.6-8-10a4.3 4.3 0 0 1 8-2.2A4.3 4.3 0 0 1 32 26c0 5.4-8 10-8 10Z" fill="#b9802a"/><path d="M18 14.5c0-3 2.6-5 6-5s6 2 6 5" stroke="#b9802a" stroke-width="2.4" stroke-linecap="round"/></svg>`,
  hat: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M6 17h12v3H6z"/><path d="M6 17V13a4 4 0 1 1 2.4-7.2A4 4 0 0 1 15.6 5.8 4 4 0 1 1 18 13v4"/></svg>`,
  shield: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3 4.5 6v6c0 4.5 3.2 7.7 7.5 9 4.3-1.3 7.5-4.5 7.5-9V6z"/><path d="m8.8 12 2.2 2.2 4.3-4.4"/></svg>`,
  cloche: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M3 18h18M5 18a7 7 0 0 1 14 0M12 8V6M10.5 6h3"/></svg>`,
  cal: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4M15 3v4M8 14h2M14 14h2M8 17h2"/></svg>`,
  lock: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><rect x="5" y="10.5" width="14" height="10" rx="2"/><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3"/><circle cx="12" cy="15.5" r="1.3" fill="currentColor"/></svg>`,
  star: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><path d="m12 3.5 2.6 5.4 5.9.8-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8L3.5 9.7l5.9-.8z"/></svg>`,
  id: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="11" r="2.2"/><path d="M5.8 16a3.4 3.4 0 0 1 6.4 0M14.5 10h4M14.5 13.5h3"/></svg>`,
  police: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3 4.5 6v6c0 4.5 3.2 7.7 7.5 9 4.3-1.3 7.5-4.5 7.5-9V6z"/><path d="m12 8.5 1 2 2.2.3-1.6 1.5.4 2.2-2-1-2 1 .4-2.2-1.6-1.5 2.2-.3z"/></svg>`,
  cert: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="9" r="5"/><path d="m9 13.5-1.5 7L12 18l4.5 2.5-1.5-7"/></svg>`,
  hygiene: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3s-6 6.5-6 11a6 6 0 0 0 12 0c0-4.5-6-11-6-11Z"/><path d="M9.5 14.5a2.5 2.5 0 0 0 2.5 2.5"/></svg>`,
  wa: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.3-.4.8-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3Z"/></svg>`,
  arrow: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon"><path d="M5 12h14M13 6l6 6-6 6"/></svg>`,
  check: `<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" width="12" height="12"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>`,
  menu: `<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="#1d4431" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>`
};

const BADGE_INFO = {
  cnic:    { icon: "id",      en: "NADRA CNIC verified" },
  police:  { icon: "police",  en: "Sindh Police character certificate" },
  cert:    { icon: "cert",    en: "Institute certificate authenticated" },
  hygiene: { icon: "hygiene", en: "Hygiene & practical audit passed" }
};

/* ---------- State (persisted in localStorage for the demo) ---------- */
const store = {
  get(k, d) { try { const v = localStorage.getItem("ecch_" + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem("ecch_" + k, JSON.stringify(v)); } catch (e) {} }
};
const state = {
  lang: store.get("lang", "en"),
  sub: store.get("sub", null) // { plan, zone, expires }
};
function isSubscribed(zone) {
  const s = state.sub;
  if (!s || Date.now() > s.expires) return false;
  return !zone || s.zone === zone || s.zone === "all";
}

/* ---------- Helpers ---------- */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const pkr = n => "PKR " + Math.round(n).toLocaleString("en-PK");
const L = o => (state.lang === "ur" && o.ur ? o.ur : o.en);
const areaName = id => { const a = AREAS.find(x => x.id === id); return a ? L(a) : id; };
const dietName = id => { const a = DIETS.find(x => x.id === id); return a ? L(a) : id; };
const tierName = id => { const a = TIERS.find(x => x.id === id); return a ? L(a) : id; };
const durUnit = id => { const d = DURATIONS.find(x => x.id === id) || DURATIONS[0]; return state.lang === "ur" ? d.unitUr : d.unit; };
const AV_COLORS = ["#1d4431", "#2c5c43", "#8a5a1c", "#4d6b5a", "#6b4a3a", "#355c6b"];
const avColor = c => AV_COLORS[parseInt(c.id.slice(1)) % AV_COLORS.length];
function waLink(msg) { return `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(msg)}`; }

/* ---------- Click-through tracking (validation hook) ----------
   Logs to window.dataLayer (Google Tag Manager / GA4 ready) and to a
   local counter. Open any page with ?stats to see local counts. */
window.dataLayer = window.dataLayer || [];
function track(event, data = {}) {
  window.dataLayer.push({ event, ...data, ts: new Date().toISOString() });
  const c = store.get("clicks", {}); c[event] = (c[event] || 0) + 1; store.set("clicks", c);
}

/* ---------- Toast ---------- */
function toast(msg) {
  let t = $(".toast");
  if (!t) { t = document.createElement("div"); t.className = "toast"; document.body.appendChild(t); }
  t.textContent = msg; t.classList.add("show");
  clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove("show"), 2600);
}

/* ---------- Header / footer ---------- */
function renderHeader(active) {
  const base = location.pathname.includes("book") ? "index.html" : "";
  const links = [
    ["chefs", "Our Chefs", "#chefs"], ["how", "How It Works", "#how"],
    ["vetting", "Vetting", "#vetting"], ["forchefs", "For Chefs", "#for-chefs"]
  ];
  $("#site-header").innerHTML = `
  <header class="site-header"><div class="wrap nav">
    <a class="brand" href="index.html" aria-label="Eldercare ChefHub home">${ICON.logo}
      <div class="brand-name">Eldercare<span>ChefHub</span></div></a>
    <nav class="nav-links" id="navLinks">
      ${links.map(([k, t, h]) => `<a href="${base}${h}" data-i18n="nav.${k}" class="${active === k ? "active" : ""}">${t}</a>`).join("")}
    </nav>
    <div class="nav-actions">
      <div class="lang-toggle" role="group" aria-label="Language">
        <button data-lang="en" class="${state.lang === "en" ? "on" : ""}">EN</button>
        <button data-lang="ur" class="${state.lang === "ur" ? "on" : ""}">اردو</button>
      </div>
      <span class="sub-pill">${ICON.shield.replace("<svg", '<svg width="15" height="15"')} <span id="subPillTxt">Subscribed</span></span>
      <button class="btn btn-primary btn-sm nav-sub-btn" data-i18n="nav.subscribe" onclick="openSubscribe()">Subscribe / Sign In</button>
    </div>
    <button class="menu-btn" aria-label="Menu" onclick="document.getElementById('navLinks').classList.toggle('open')">${ICON.menu}</button>
  </div></header>`;
  $$(".lang-toggle button").forEach(b => b.onclick = () => setLang(b.dataset.lang));
}

function renderFooter() {
  $("#site-footer").innerHTML = `
  <footer><div class="wrap">
    <div class="foot-grid">
      <div>
        <a class="brand" href="index.html" style="margin-bottom:14px">${ICON.logo.replace(/#1d4431/g, "#fff")}<div class="brand-name">Eldercare<span>ChefHub</span></div></a>
        <p data-i18n="footer.tag" style="margin:0 0 16px">Clinical diets. Your own kitchen. Complete trust.</p>
        <a href="${waLink("Hi Eldercare ChefHub, I need a diet cook for my family.")}" target="_blank" rel="noopener" onclick="track('wa_click',{src:'footer'})" class="btn btn-sm" style="background:#1f9d55;color:#fff;display:inline-flex">${ICON.wa.replace("<svg", '<svg width="18" height="18"')} WhatsApp Support</a>
      </div>
      <div><h4>Platform</h4>
        <a href="index.html#chefs">Our Chefs</a><a href="book.html">Book a Chef</a><a href="index.html#how">How It Works</a><a href="index.html#vetting">Vetting &amp; Safety</a><a href="index.html#dietitians">Dietitian Support</a></div>
      <div><h4>For Partners</h4>
        <a href="index.html#for-chefs">Apply as a Chef</a><a href="index.html#for-chefs">Top 10 Weekly Auction</a><a href="mailto:partners@${CONFIG.domain}?subject=Partner%20ad%20slot">Advertise (Institutes &amp; Dietitians)</a>
        <h4 style="margin-top:20px">Legal</h4>
        <a href="#" onclick="policy('escrow');return false">Escrow Payment Policy</a><a href="#" onclick="policy('terms');return false">Terms of Service</a><a href="#" onclick="policy('privacy');return false">Privacy Policy</a></div>
      <div><h4>Karachi Coverage</h4>
        <div class="zones">${AREAS.map(a => `<span>${a.en}</span>`).join("")}</div></div>
    </div>
    <div class="foot-bottom"><span>© 2026 Eldercare ChefHub · ${CONFIG.domain} · Karachi, Pakistan</span>
      <span>MVP demo — GBEP 564 Entrepreneurship Project, Greenwich University Karachi</span></div>
  </div></footer>
  <a class="wa-float" href="${waLink("Hi! I'd like help finding a diet cook (WhatsApp for Care).")}" target="_blank" rel="noopener" onclick="track('wa_click',{src:'float'})">${ICON.wa}<span data-i18n="wa.float">WhatsApp for Care</span></a>`;
}

function policy(kind) {
  const txt = {
    escrow: "Escrow Payment Policy (summary): Your payment is held in a neutral escrow account. Funds are released to the chef only after you confirm the meal service was delivered as booked. If a session is missed or fails the agreed diet plan, raise a dispute within 24 hours for a review and refund or free chef replacement.",
    terms: "Terms of Service (summary): Eldercare ChefHub is a marketplace connecting households with independent, vetted cooks. Chefs follow the diet chart provided by the family's doctor or dietitian; the platform does not give medical advice.",
    privacy: "Privacy Policy (summary): Chef identity documents are used only for verification and never shown publicly. Household addresses are shared with a chef only after a confirmed booking."
  };
  alertModal(kind[0].toUpperCase() + kind.slice(1) + " policy", txt[kind]);
}

/* ---------- Generic modal ---------- */
function modal(html, cls = "") {
  closeModal();
  const m = document.createElement("div");
  m.className = "modal open"; m.id = "modal";
  m.innerHTML = `<div class="modal-box ${cls}"><button class="modal-close" aria-label="Close" onclick="closeModal()">×</button>${html}</div>`;
  m.addEventListener("click", e => { if (e.target === m) closeModal(); });
  document.body.appendChild(m);
  return m;
}
function closeModal() { const m = $("#modal"); if (m) m.remove(); }
document.addEventListener("keydown", e => { if (e.key === "Escape") closeModal(); });
function alertModal(title, body) {
  modal(`<div class="modal-head"><h2>${title}</h2></div><div class="modal-body"><p>${body}</p><button class="btn btn-primary" onclick="closeModal()">Got it</button></div>`);
}

/* ---------- B2C subscription gate ---------- */
function openSubscribe(zone, onDone) {
  track("subscribe_open", { zone });
  let plan = "month", pay = "jazzcash";
  const z = zone || (state.sub && state.sub.zone) || "dha";
  const count = CHEFS.filter(c => c.area === z).length;
  const m = modal(`
    <div class="modal-head">
      <span class="eyebrow">B2C Access Subscription</span>
      <h2 style="margin-top:6px">Unlock ${count} vetted chefs in your zone</h2>
      <p>See full names, credentials, verified reviews and direct booking for every vetted chef near you.</p>
    </div>
    <div class="modal-body">
      <div class="fld" style="max-width:320px"><label>Your Karachi zone</label>
        <select id="subZone">${AREAS.map(a => `<option value="${a.id}" ${a.id === z ? "selected" : ""}>${a.en} — ${CHEFS.filter(c => c.area === a.id).length} chefs</option>`).join("")}</select></div>
      <div class="plans">${CONFIG.plans.map(p => `
        <button class="plan ${p.id === plan ? "sel" : ""}" data-plan="${p.id}">${p.popular ? '<span class="pop">Most popular</span>' : ""}
          <b>${p.name}</b><div class="amt">${pkr(p.price)}</div><small>${p.days} days of access</small></button>`).join("")}</div>
      <ul class="perks">
        <li>Full profiles of 7–10 vetted chefs</li><li>Verified CNIC, police &amp; institute badges</li>
        <li>Verified client reviews &amp; ratings</li><li>Escrow-protected booking</li>
        <li>Free chef replacement if a match fails</li><li>Dietitian referral discount</li>
      </ul>
      <div class="qlabel" style="font-weight:800;font-size:14px">Payment method</div>
      <div class="pay-methods">${["JazzCash", "Easypaisa", "Debit / Credit Card", "Bank Transfer"].map((n, i) =>
        `<div class="pay ${i === 0 ? "sel" : ""}" data-pay="${n.toLowerCase().split(" ")[0]}">${n}</div>`).join("")}</div>
      <button class="btn btn-primary btn-block" id="subGo">Activate access — <span id="subAmt">${pkr(3500)}</span></button>
      <div class="demo-note">Demo mode: no real payment is taken. Activating unlocks profiles in this browser so the full flow can be shown.</div>
    </div>`);
  $$(".plan", m).forEach(b => b.onclick = () => {
    plan = b.dataset.plan; $$(".plan", m).forEach(x => x.classList.toggle("sel", x === b));
    $("#subAmt", m).textContent = pkr(CONFIG.plans.find(p => p.id === plan).price);
  });
  $$(".pay", m).forEach(b => b.onclick = () => { pay = b.dataset.pay; $$(".pay", m).forEach(x => x.classList.toggle("sel", x === b)); });
  $("#subGo", m).onclick = () => {
    const btn = $("#subGo", m); btn.disabled = true; btn.textContent = "Processing…";
    setTimeout(() => {
      const p = CONFIG.plans.find(x => x.id === plan);
      state.sub = { plan, zone: $("#subZone", m).value, expires: Date.now() + p.days * 864e5 };
      store.set("sub", state.sub);
      track("subscribe_activate", { plan, zone: state.sub.zone, pay });
      closeModal(); refreshSubUI();
      toast(`Access active — ${areaName(state.sub.zone)} chefs unlocked`);
      if (onDone) onDone();
      document.dispatchEvent(new Event("subchange"));
    }, 900);
  };
}
function refreshSubUI() {
  document.body.classList.toggle("subscribed", isSubscribed());
  const p = $("#subPillTxt");
  if (p && state.sub) p.textContent = areaName(state.sub.zone) + " unlocked";
}

/* ---------- Language ---------- */
function setLang(lang) {
  state.lang = lang; store.set("lang", lang);
  document.documentElement.lang = lang;
  $$("[data-i18n]").forEach(el => {
    const k = el.dataset.i18n;
    if (!el.dataset.en) el.dataset.en = el.innerHTML;
    el.innerHTML = lang === "ur" && I18N.ur[k] ? I18N.ur[k] : el.dataset.en;
  });
  $$(".lang-toggle button").forEach(b => b.classList.toggle("on", b.dataset.lang === lang));
  document.dispatchEvent(new Event("langchange"));
  track("lang_switch", { lang });
}

/* ---------- Chef card markup (shared) ---------- */
function badgesHTML(c) {
  return `<div class="badges">${c.badges.map(b => `<i data-tip="${BADGE_INFO[b].en}">${ICON[BADGE_INFO[b].icon]}</i>`).join("")}</div>`;
}
function avatarHTML(c) {
  return `<div class="avatar" style="background:${avColor(c)}">${c.initials}<span class="tick">${ICON.check}</span></div>`;
}

/* Hosts that strip query strings between pages: remember the chosen chef */
document.addEventListener("click", e => {
  const a = e.target.closest && e.target.closest('a[href*="book.html?"]');
  if (a) { const q = new URLSearchParams(a.getAttribute("href").split("?")[1]); store.set("pending", { chef: q.get("chef"), dur: q.get("dur"), at: Date.now() }); }
}, true);

/* ---------- Boot ---------- */
function bootCommon(active) {
  renderHeader(active); renderFooter(); refreshSubUI();
  if (state.lang !== "en") setLang(state.lang); else document.documentElement.lang = "en";
  if (location.search.includes("stats")) {
    alertModal("Local click-through stats", `<pre style="white-space:pre-wrap">${JSON.stringify(store.get("clicks", {}), null, 2)}</pre>`);
  }
}
