/* ============================================================
   Eldercare ChefHub — homepage logic
   ============================================================ */
const F = { area: "", diet: "", budget: "any", dur: "hourly" };

function fillSelect(sel, items, allLabel, val) {
  sel.innerHTML = (allLabel ? `<option value="">${allLabel}</option>` : "") +
    items.map(i => `<option value="${i.id}" ${i.id === val ? "selected" : ""}>${L(i)}</option>`).join("");
}
function fillFilters() {
  const ur = state.lang === "ur";
  fillSelect($("#fArea"), AREAS, ur ? "تمام علاقے" : "All Karachi zones", F.area);
  fillSelect($("#fDiet"), DIETS, ur ? "کوئی بھی غذا" : "Any medical diet", F.diet);
  fillSelect($("#fBudget"), BUDGETS, null, F.budget);
  fillSelect($("#fDur"), DURATIONS, null, F.dur);
}

function renderFeatures() {
  const f = [["hat", "feat.1", "Certified & Verified Chefs"], ["shield", "feat.2", "Vetted for Your Safety"],
    ["cloche", "feat.3", "Personalised Meal Plans"], ["cal", "feat.4", "Flexible Bookings"],
    ["lock", "feat.5", "Escrow Payment Protection"], ["star", "feat.6", "Verified Ratings & Reviews"]];
  $("#featureRow").innerHTML = f.map(([i, k, t]) =>
    `<div class="feature">${ICON[i]}<span data-i18n="${k}" data-en="${t}">${state.lang === "ur" ? I18N.ur[k] : t}</span></div>`).join("");
}

function renderTiers() {
  const ur = state.lang === "ur";
  $("#tierGrid").innerHTML = TIERS.map((t, i) => `
    <div class="tier"><div class="num">0${i + 1}</div>
      <h3 style="${ur ? "font-family:var(--urdu);line-height:1.8" : ""}">${L(t)}</h3>
      <p style="${ur ? "font-family:var(--urdu);line-height:2" : ""}">${ur ? t.descUr : t.desc}</p>
      <div class="from"><span>From <b>${pkr(t.from)}</b> / hr</span>
        <a onclick="quickTier('${t.id}')">See chefs →</a></div></div>`).join("");
}

function matchChefs() {
  const b = BUDGETS.find(x => x.id === F.budget);
  return CHEFS.filter(c =>
    (!F.area || c.area === F.area) &&
    (!F.diet || c.diets.includes(F.diet)) &&
    (!F.tier || c.tier === F.tier) &&
    c.hourly >= b.min && c.hourly <= b.max);
}

function chefCard(c, i) {
  const open = isSubscribed(c.area);
  const ur = state.lang === "ur";
  const name = open ? c.name : c.name.split(" ")[0] + " " + c.name.split(" ")[1][0] + ".";
  const price = priceFor(c.hourly, F.dur);
  return `
  <article class="chef-card">
    ${c.top10 ? `<span class="rank">★ Top 10</span>` : ""}
    <div class="chef-top">${avatarHTML(c)}
      <div><h3>${name}</h3><div class="meta">${areaName(c.area)}${c.sub ? " · " + c.sub : ""} · ${c.years} yrs</div></div></div>
    <div class="chef-body">
      <span class="tier-tag">${tierName(c.tier)}</span>
      <div class="diet-tags">${c.diets.map(d => `<span>${dietName(d)}</span>`).join("")}</div>
      ${badgesHTML(c)}
      <div class="stats"><span>★ <b>${c.rating.toFixed(1)}</b></span><span>${c.reviews} ${ur ? "ریویوز" : "verified reviews"}</span></div>
      ${open
        ? `<div class="unlocked-info"><div><span>Phone</span><b>${c.phone}</b></div><div><span>Certified by</span><b>${c.institute.split(" —")[0]}</b></div><div><span>Languages</span><b>${c.languages.join(", ")}</b></div></div>`
        : `<div class="hidden-info">${ICON.lock.replace("<svg", '<svg width="16" height="16"')} Full name, contact &amp; reviews locked</div>`}
    </div>
    <div class="chef-foot">
      <div class="price"><small>${ur ? "شروع" : "from"}</small><b>${pkr(price)}</b><small>/ ${durUnit(F.dur)}</small></div>
      ${open
        ? `<div style="display:flex;gap:6px"><button class="btn btn-ghost btn-sm" onclick="chefProfile('${c.id}')">${ur ? "پروفائل" : "Profile"}</button><a class="btn btn-primary btn-sm" href="book.html?chef=${c.id}&dur=${F.dur}" onclick="track('cta_book',{src:'card',chef:'${c.id}'})">${ur ? "بُک کریں" : "Book"}</a></div>`
        : `<button class="btn btn-primary btn-sm" onclick="openSubscribe('${c.area}')">${ICON.lock.replace("<svg", '<svg width="15" height="15"')} ${ur ? "اَن لاک" : "Unlock"}</button>`}
    </div>
  </article>`;
}

function renderChefs() {
  const filtered = F.area || F.diet || F.tier || F.budget !== "any";
  let list = filtered ? matchChefs() : CHEFS.filter(c => c.top10);
  list.sort((a, b) => (b.top10 - a.top10) || (b.rating - a.rating));
  const ur = state.lang === "ur";
  const title = $("#chefsTitle");
  if (filtered) {
    title.removeAttribute("data-i18n"); delete title.dataset.en;
    title.textContent = F.area ? `${list.length} vetted chefs in ${areaName(F.area)}` : `${list.length} vetted chefs across Karachi`;
    $("#chefsEyebrow").textContent = "Matched to your filters";
    $("#chefsLead").textContent = F.area
      ? "Your zone subscription unlocks every chef below, with full names, phone numbers, credentials and verified reviews."
      : "Pick your Karachi zone to see the 7–10 chefs a subscription would unlock.";
    if (!F.area && list.length > 12) list = list.slice(0, 12);
  } else {
    title.setAttribute("data-i18n", "chefs.title"); title.dataset.en = "This Week's Top 10 Verified Chefs";
    title.textContent = ur ? I18N.ur["chefs.title"] : "This Week's Top 10 Verified Chefs";
    $("#chefsEyebrow").textContent = "Featured this week";
  }
  const chips = [];
  if (F.area) chips.push(["area", areaName(F.area)]);
  if (F.diet) chips.push(["diet", dietName(F.diet)]);
  if (F.tier) chips.push(["tier", tierName(F.tier)]);
  if (F.budget !== "any") chips.push(["budget", L(BUDGETS.find(b => b.id === F.budget))]);
  $("#activeChips").innerHTML = chips.map(([k, t]) => `<span class="chip green">${t}<button aria-label="Remove" onclick="clearF('${k}')">×</button></span>`).join("") +
    (chips.length ? `<button class="chip" style="cursor:pointer" onclick="clearF('all')">Clear all</button>` : "");
  $("#chefGrid").innerHTML = list.length ? list.map(chefCard).join("")
    : `<div class="empty"><h3>No exact match yet</h3><p>Try a wider budget or another diet. Or message us on WhatsApp and we'll hand-match a cook for you within 24 hours.</p>
       <a class="btn btn-primary" target="_blank" rel="noopener" href="${waLink("Hi, I couldn't find a cook for my needs on the site. Can you help me match one?")}" onclick="track('wa_click',{src:'empty'})">WhatsApp for Care</a></div>`;
}

function clearF(k) {
  if (k === "all") { F.area = ""; F.diet = ""; F.budget = "any"; F.tier = ""; }
  else if (k === "budget") F.budget = "any"; else F[k] = "";
  fillFilters(); renderChefs();
}
function goChefs() { document.getElementById("chefs").scrollIntoView({ behavior: "smooth" }); }
function quickDiet(d) { F.diet = d; fillFilters(); renderChefs(); goChefs(); track("quick_diet", { d }); }
function quickTier(t) { F.tier = t; renderChefs(); goChefs(); track("quick_tier", { t }); }

function chefProfile(id) {
  const c = CHEFS.find(x => x.id === id);
  const revs = REVIEW_SNIPPETS.slice(parseInt(id.slice(1)) % 2, parseInt(id.slice(1)) % 2 + 3);
  modal(`
    <div class="modal-head" style="display:flex;gap:18px;align-items:center">${avatarHTML(c)}
      <div><span class="eyebrow">${tierName(c.tier)}</span><h2 style="margin-top:4px">${c.name}</h2>
      <p style="margin:2px 0 0">${areaName(c.area)}${c.sub ? " · " + c.sub : ""} · ${c.years} years · ★ ${c.rating.toFixed(1)} (${c.reviews})</p></div></div>
    <div class="modal-body">
      <p>${c.bio}</p>
      <div class="diet-tags">${c.diets.map(d => `<span>${dietName(d)}</span>`).join("")}</div>
      <div class="unlocked-info" style="margin-bottom:16px">
        <div><span>Phone</span><b>${c.phone}</b></div><div><span>Certified by</span><b>${c.institute}</b></div>
        <div><span>Languages</span><b>${c.languages.join(", ")}</b></div>
        <div><span>Verification</span><b>${c.badges.map(b => BADGE_INFO[b].en.split(" ")[0]).join(" · ")}</b></div></div>
      <h3 style="font-size:19px;margin-bottom:8px">Verified client reviews</h3>
      ${revs.map(r => `<blockquote style="margin:0 0 10px;padding:12px 16px;background:#fff;border:1px solid var(--line);border-radius:12px;font-size:14.5px">"${r.t}"<br><small style="color:var(--muted)">★★★★★ · ${r.w}</small></blockquote>`).join("")}
      <div style="display:flex;gap:10px;margin-top:16px;flex-wrap:wrap">
        <a class="btn btn-primary" href="book.html?chef=${c.id}&dur=${F.dur}">Book with escrow →</a>
        <span class="results-meta" style="align-self:center">Hourly ${pkr(c.hourly)} · Daily ${pkr(priceFor(c.hourly, "daily"))} · Monthly ${pkr(priceFor(c.hourly, "monthly"))}</span></div>
    </div>`);
  track("chef_profile", { id });
}

function partnerInfo(name) {
  const info = {
    KICA: ["Karachi Institute of Culinary Arts", "Official 5-year partner institute. Graduates of its therapeutic and professional cookery programmes are fast-tracked through Step 3 of vetting."],
    COTHM: ["College of Tourism & Hotel Management", "Official 5-year partner institute. COTHM-certified cooks have their credentials verified directly with the college."],
    "Farah Syed": ["Senior Dietitian — partner listing", "Renal (CKD/dialysis) and cardiac nutrition plans for adults and children. ChefHub families get a referral discount on the first consultation."],
    "Shihabuddin Saqib": ["Clinical Dietitian — partner listing", "Paediatric and adult nutrition, ketogenic diet therapy, and enteral/parenteral nutrition planning."]
  }[name];
  modal(`<div class="modal-head"><span class="eyebrow">Partner</span><h2 style="margin-top:6px">${name}</h2><p>${info[0]}</p></div>
    <div class="modal-body"><p>${info[1]}</p>
    <a class="btn btn-primary" target="_blank" rel="noopener" href="${waLink("Hi, I'd like to know more about " + name + " (via Eldercare ChefHub).")}" onclick="track('partner_lead',{p:'${name}'})">Enquire on WhatsApp</a>
    <div class="demo-note">Sponsored placement. One of 4 fixed partner ad slots.</div></div>`);
}

function renderChefSide() {
  $("#chefPricing").innerHTML = [
    ["Verification vetting fee", "One-time. Covers CNIC, police and certificate checks and your Verified Trust Badge.", pkr(CONFIG.vettingFee), "one-time"],
    ['"Top 10" weekly visibility', "Optional weekly bid for a highlighted homepage spot and faster bookings.", "from " + pkr(CONFIG.top10StartBid), "per week"],
    ["Review portfolio unlock", "Show your verified star ratings and testimonials to every visitor.", pkr(CONFIG.portfolioUnlock), "per month"]
  ].map(([t, d, a, u]) => `<div class="price-item"><div><b>${t}</b><p>${d}</p></div><div class="amt">${a}<small>${u}</small></div></div>`).join("");
  const top = CHEFS.filter(c => c.top10).slice(0, 5);
  $("#auctionTable").innerHTML = top.map((c, i) =>
    `<tr><td>#${i + 1} · ${c.name.split(" ")[0]} ${c.name.split(" ")[1][0]}. — ${areaName(c.area)}</td><td>${pkr(CONFIG.top10StartBid + (5 - i) * 450)}</td></tr>`).join("") +
    `<tr><td colspan="2" style="border:0;padding-top:8px;font-weight:500">Bidding closes Sunday 11:59 pm. Minimum bid ${pkr(CONFIG.top10StartBid)}.</td></tr>`;
  $("#vetFee").textContent = pkr(CONFIG.vettingFee);
  fillSelect($("#cfArea"), AREAS, null, "dha");
  fillSelect($("#cfTier"), TIERS, null, "ctc");
  $$(".upload input").forEach(inp => inp.onchange = () => {
    const l = inp.parentElement; l.classList.add("done");
    l.lastChild.textContent = "✓ " + (inp.files[0] ? inp.files[0].name.slice(0, 22) : "Added");
  });
  $("#chefForm").onsubmit = e => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(e.target));
    track("chef_apply", { area: d.area, tier: d.tier });
    const ref = "ECH-" + Math.floor(10000 + Math.random() * 89999);
    $("#chefFormCard").innerHTML = `<div class="confirm-wrap"><div class="seal">${ICON.shield.replace("<svg", '<svg width="40" height="40" style="color:var(--green)"')}</div>
      <h3>Application received, ${d.name.split(" ")[0]}</h3>
      <p class="results-meta">Reference <b>${ref}</b>. Vetting fee of ${pkr(CONFIG.vettingFee)} marked paid (demo).</p>
      <div class="escrow-track" style="grid-template-columns:repeat(4,1fr)">
        <div class="ok"><i>✓</i>Identity</div><div><i>…</i>Police</div><div><i>…</i>Certificate</div><div><i>…</i>Hygiene audit</div></div>
      <p class="results-meta">We'll WhatsApp you on ${d.phone} to schedule your hygiene and practical audit.</p></div>`;
  };
}

/* ---------- Boot ---------- */
document.addEventListener("DOMContentLoaded", () => {
  bootCommon("");
  fillFilters(); renderFeatures(); renderTiers(); renderChefs(); renderChefSide();
  const wa = waLink("Hi Eldercare ChefHub, I need a vetted diet cook for my family in Karachi.");
  $("#heroWa").href = wa; $(".wa-ico").innerHTML = ICON.wa;
  $("#dietWa").href = waLink("Hi, I'd like to book a dietitian consultation through Eldercare ChefHub.");
  $("#filterForm").onsubmit = e => {
    e.preventDefault();
    F.area = $("#fArea").value; F.diet = $("#fDiet").value; F.budget = $("#fBudget").value; F.dur = $("#fDur").value;
    track("filter_search", { ...F }); renderChefs(); goChefs();
  };
  $("#fDur").onchange = () => { F.dur = $("#fDur").value; renderChefs(); };
  document.addEventListener("subchange", renderChefs);
  document.addEventListener("langchange", () => { fillFilters(); renderTiers(); renderChefs(); });
});
