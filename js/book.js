/* ============================================================
   Eldercare ChefHub — 4-step booking & simulated escrow (/book)
   ============================================================ */
const B = {
  step: 1, diets: [], tier: "any", area: "", block: "",
  dur: "daily", qty: 5, start: "", slot: "lunch", notes: "",
  chef: null, pay: "jazzcash", address: "", ref: null, escrow: 0
};
const SLOTS = [
  { id: "breakfast", en: "Breakfast & lunch", t: "8:00 am – 12:00 pm" },
  { id: "lunch",     en: "Lunch & dinner",    t: "12:00 pm – 4:00 pm" },
  { id: "dinner",    en: "Dinner & next-day prep", t: "4:00 pm – 8:00 pm" }
];
const QTY = {
  hourly:  { label: "Hours per visit",  opts: [2, 3, 4, 5, 6], unit: "hours" },
  daily:   { label: "Number of days",   opts: [1, 3, 5, 7, 10, 14], unit: "days" },
  weekly:  { label: "Number of weeks",  opts: [1, 2, 3, 4], unit: "weeks" },
  monthly: { label: "Number of months", opts: [1, 2, 3, 6], unit: "months" }
};

function tomorrow() { const d = new Date(Date.now() + 864e5); return d.toISOString().slice(0, 10); }

/* ---------- Pricing ---------- */
function totals() {
  if (!B.chef) return null;
  const c = CHEFS.find(x => x.id === B.chef);
  const unit = priceFor(c.hourly, B.dur);
  const service = unit * B.qty;
  const escrow = Math.max(CONFIG.escrowMin, Math.round(service * CONFIG.escrowRate / 10) * 10);
  return { c, unit, service, escrow, total: service + escrow };
}

/* ---------- Matching ---------- */
function matched() {
  let list = CHEFS.filter(c => c.area === B.area);
  const byDiet = list.filter(c => !B.diets.length || B.diets.some(d => c.diets.includes(d)));
  if (byDiet.length) list = byDiet;
  if (B.tier !== "any") { const t = list.filter(c => c.tier === B.tier); if (t.length) list = t.concat(list.filter(c => c.tier !== B.tier)); }
  // Diet coverage first, then rating
  const score = c => B.diets.filter(d => c.diets.includes(d)).length * 10 + (B.tier === c.tier ? 5 : 0) + c.rating;
  return list.sort((a, b) => score(b) - score(a)).slice(0, 10);
}

/* ---------- Stepper & summary ---------- */
function renderStepper() {
  $$("#stepper div").forEach(d => {
    const s = +d.dataset.s;
    d.className = s === B.step ? "on" : s < B.step ? "done" : "";
    d.querySelector(".n").textContent = s < B.step ? "✓" : s;
  });
}
function renderSummary() {
  const t = totals();
  const rows = [
    ["Diet", B.diets.length ? B.diets.map(dietName).join(", ") : "—"],
    ["Tier", B.tier === "any" ? "Best match" : tierName(B.tier)],
    ["Area", B.area ? areaName(B.area) + (B.block ? ", " + B.block : "") : "—"],
    ["Plan", B.step > 1 ? `${DURATIONS.find(d => d.id === B.dur).en} × ${B.qty} ${QTY[B.dur].unit}` : "—"],
    ["Start", B.start ? new Date(B.start).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }) : "—"],
    ["Chef", t ? (isSubscribed(t.c.area) ? t.c.name : "Selected") : "—"]
  ];
  let html = rows.map(([k, v]) => `<div class="sum-row"><span>${k}</span><span>${v}</span></div>`).join("");
  if (t) html += `<div class="sum-row"><span>Chef service fee</span><span>${pkr(t.service)}</span></div>
    <div class="sum-row"><span>Escrow protection</span><span>${pkr(t.escrow)}</span></div>
    <div class="sum-row" style="border:0;font-size:17px"><span style="color:var(--ink);font-weight:800">Total</span><span style="color:var(--green)">${pkr(t.total)}</span></div>`;
  $("#summary").innerHTML = html;
}

function go(step) {
  B.step = step; renderStepper(); renderSummary();
  [null, step1, step2, step3, step4, done][step]();
  window.scrollTo({ top: 0, behavior: "smooth" });
  track("book_step", { step });
}
const navHTML = (back, next, label = "Continue →") =>
  `<div class="err" id="err"></div><div class="panel-nav">${back ? `<button class="btn btn-ghost" onclick="go(${back})">← Back</button>` : "<span></span>"}
   <button class="btn btn-primary" id="next">${label}</button></div>`;
function err(m) { $("#err").textContent = m; }

/* ---------- Step 1: Care need & area ---------- */
function step1() {
  $("#panel").innerHTML = `
    <h2>Care need &amp; area</h2><p class="lead">Tell us what diet is required and where the chef will cook.</p>
    <div class="q"><span class="qlabel">Medical diet(s) required</span>
      <div class="opt-grid">${DIETS.map(d => `<label class="opt ${B.diets.includes(d.id) ? "sel" : ""}"><input type="checkbox" value="${d.id}" ${B.diets.includes(d.id) ? "checked" : ""}>${L(d)}</label>`).join("")}</div></div>
    <div class="q"><span class="qlabel">Specialist tier</span>
      <div class="opt-grid">${[{ id: "any", en: "Not sure — match me", desc: "We'll suggest the right level" }].concat(TIERS).map(t =>
        `<label class="opt ${B.tier === t.id ? "sel" : ""}"><input type="radio" name="tier" value="${t.id}" ${B.tier === t.id ? "checked" : ""}><span>${t.en}<small>${t.from ? "from " + pkr(t.from) + "/hr" : t.desc}</small></span></label>`).join("")}</div></div>
    <div class="row2 q">
      <div class="fld"><label>Karachi neighbourhood</label><select id="bArea"><option value="">Select area…</option>${AREAS.map(a => `<option value="${a.id}" ${a.id === B.area ? "selected" : ""}>${a.en}</option>`).join("")}</select></div>
      <div class="fld"><label>Phase / block (optional)</label><input id="bBlock" list="blocks" placeholder="e.g. Phase 5, Block 4" value="${B.block}"><datalist id="blocks"></datalist></div>
    </div>
    ${navHTML(0, 2)}`;
  const syncBlocks = () => { const a = AREAS.find(x => x.id === $("#bArea").value); $("#blocks").innerHTML = a ? a.sub.map(s => `<option value="${s}">`).join("") : ""; };
  syncBlocks();
  $$(".opt input[type=checkbox]").forEach(i => i.onchange = () => {
    i.parentElement.classList.toggle("sel", i.checked);
    B.diets = $$(".opt input[type=checkbox]:checked").map(x => x.value); renderSummary();
  });
  $$("input[name=tier]").forEach(i => i.onchange = () => {
    $$("input[name=tier]").forEach(x => x.parentElement.classList.toggle("sel", x.checked)); B.tier = i.value; renderSummary();
  });
  $("#bArea").onchange = () => { B.area = $("#bArea").value; syncBlocks(); renderSummary(); };
  $("#bBlock").oninput = () => { B.block = $("#bBlock").value; renderSummary(); };
  $("#next").onclick = () => {
    if (!B.diets.length) return err("Please choose at least one medical diet.");
    if (!B.area) return err("Please choose your Karachi neighbourhood.");
    if (B.chef && CHEFS.find(c => c.id === B.chef).area !== B.area) B.chef = null;
    go(2);
  };
}

/* ---------- Step 2: Schedule & duration ---------- */
function step2() {
  if (!B.start) B.start = tomorrow();
  const q = QTY[B.dur];
  if (!q.opts.includes(B.qty)) B.qty = q.opts[Math.min(1, q.opts.length - 1)];
  $("#panel").innerHTML = `
    <h2>Schedule &amp; duration</h2><p class="lead">Choose a hiring model. Longer commitments get lower per-visit rates.</p>
    <div class="q"><span class="qlabel">Hiring model</span>
      <div class="opt-grid">${DURATIONS.map(d => `<label class="opt ${B.dur === d.id ? "sel" : ""}"><input type="radio" name="dur" value="${d.id}" ${B.dur === d.id ? "checked" : ""}><span>${d.en}<small>${{
        hourly: "Single visit, billed per hour", daily: "One 4-hour visit / day", weekly: "6 visits / week · 8% off", monthly: "26 visits / month · 15% off" }[d.id]}</small></span></label>`).join("")}</div></div>
    <div class="row2 q">
      <div class="fld"><label>${q.label}</label><select id="bQty">${q.opts.map(o => `<option ${o === B.qty ? "selected" : ""}>${o}</option>`).join("")}</select></div>
      <div class="fld"><label>Preferred start date</label><input type="date" id="bStart" min="${tomorrow()}" value="${B.start}"></div>
    </div>
    <div class="q"><span class="qlabel">Time slot</span>
      <div class="opt-grid">${SLOTS.map(s => `<label class="opt ${B.slot === s.id ? "sel" : ""}"><input type="radio" name="slot" value="${s.id}" ${B.slot === s.id ? "checked" : ""}><span>${s.en}<small>${s.t}</small></span></label>`).join("")}</div></div>
    <div class="q fld"><label>Notes for the chef (doctor's instructions, allergies, preferences)</label>
      <textarea id="bNotes" rows="3" placeholder="e.g. 1,500 kcal diabetic chart from the doctor, no ghee, soft roti for Abbu">${B.notes}</textarea></div>
    ${navHTML(1, 3, "See matched chefs →")}`;
  $$("input[name=dur]").forEach(i => i.onchange = () => { B.dur = i.value; step2(); renderSummary(); });
  $$("input[name=slot]").forEach(i => i.onchange = () => { B.slot = i.value; $$("input[name=slot]").forEach(x => x.parentElement.classList.toggle("sel", x.checked)); });
  $("#bQty").onchange = () => { B.qty = +$("#bQty").value; renderSummary(); };
  $("#bStart").onchange = () => { B.start = $("#bStart").value; renderSummary(); };
  $("#bNotes").oninput = () => (B.notes = $("#bNotes").value);
  $("#next").onclick = () => {
    if (!B.start || B.start < tomorrow()) return err("Please choose a start date from tomorrow onwards.");
    go(3);
  };
}

/* ---------- Step 3: Chef selection & subscription gate ---------- */
function step3() {
  const list = matched();
  const open = isSubscribed(B.area);
  $("#panel").innerHTML = `
    <h2>Choose your chef</h2><p class="lead">${list.length} vetted chefs in ${areaName(B.area)} match your care need.</p>
    ${open ? "" : `<div class="gate-inline"><div><h4>Unlock all ${list.length} profiles in ${areaName(B.area)}</h4>
      <p>Full names, phone numbers, credentials and verified reviews. From ${pkr(CONFIG.plans[0].price)}.</p></div>
      <button class="btn btn-brass" onclick="openSubscribe('${B.area}', () => step3())">Activate Access Subscription</button></div>`}
    <div class="pick-list">${list.map(c => {
      const nm = open ? c.name : c.name.split(" ")[0] + " " + c.name.split(" ")[1][0] + ".";
      const hits = B.diets.filter(d => c.diets.includes(d));
      return `<div class="pick ${B.chef === c.id ? "sel" : ""}" data-id="${c.id}" tabindex="0">
        ${avatarHTML(c)}
        <div><h4>${nm} ${c.top10 ? '<span class="tier-tag" style="background:var(--brass-soft);color:#7a5214">★ Top 10</span>' : ""}</h4>
          <div class="meta">${tierName(c.tier)} · ${c.years} yrs · ★ ${c.rating.toFixed(1)} (${c.reviews})${open ? " · " + c.phone : ""}</div>
          <div class="diet-tags" style="margin:6px 0 0">${c.diets.map(d => `<span style="${hits.includes(d) ? "border-color:var(--green);color:var(--green);font-weight:700" : ""}">${dietName(d)}</span>`).join("")}</div></div>
        <div class="price" style="text-align:right"><b>${pkr(priceFor(c.hourly, B.dur))}</b><small>/ ${durUnit(B.dur)}</small>
          ${open ? `<a style="font-size:12.5px;color:var(--brass);font-weight:700;cursor:pointer" onclick="event.stopPropagation();miniProfile('${c.id}')">Reviews</a>` : `<small>${ICON.lock.replace("<svg", '<svg width="13" height="13"')} locked</small>`}</div>
      </div>`; }).join("")}</div>
    ${navHTML(2, 4, "Continue to escrow checkout →")}`;
  $$(".pick").forEach(p => p.onclick = () => {
    if (!isSubscribed(B.area)) { openSubscribe(B.area, () => { B.chef = p.dataset.id; step3(); renderSummary(); }); return; }
    B.chef = p.dataset.id; $$(".pick").forEach(x => x.classList.toggle("sel", x === p)); renderSummary();
  });
  $("#next").onclick = () => {
    if (!isSubscribed(B.area)) return err("Activate the Access Subscription to unlock and select a chef.");
    if (!B.chef) return err("Please select a chef.");
    go(4);
  };
}
function miniProfile(id) {
  const c = CHEFS.find(x => x.id === id);
  modal(`<div class="modal-head"><h2>${c.name}</h2><p>${tierName(c.tier)} · ${c.institute}</p></div><div class="modal-body"><p>${c.bio}</p>
    ${REVIEW_SNIPPETS.slice(0, 3).map(r => `<blockquote style="margin:0 0 10px;padding:12px 16px;background:#fff;border:1px solid var(--line);border-radius:12px;font-size:14.5px">"${r.t}"<br><small style="color:var(--muted)">★★★★★ · ${r.w}</small></blockquote>`).join("")}
    <button class="btn btn-primary" onclick="B.chef='${id}';closeModal();step3();renderSummary()">Select this chef</button></div>`);
}

/* ---------- Step 4: Escrow checkout ---------- */
function step4() {
  const t = totals();
  $("#panel").innerHTML = `
    <h2>Escrow-protected checkout</h2><p class="lead">A transparent PKR breakdown. Your payment is held in escrow and released to ${t.c.name.split(" ")[0]} only after you confirm.</p>
    <div class="breakdown">
      <div class="line"><div>Chef service fee<small>${pkr(t.unit)} / ${durUnit(B.dur)} × ${B.qty} ${QTY[B.dur].unit} · ${t.c.name}</small></div><b>${pkr(t.service)}</b></div>
      <div class="line"><div>Platform Escrow Protection<small>${Math.round(CONFIG.escrowRate * 100)}% (min ${pkr(CONFIG.escrowMin)}). Covers secure holding, disputes &amp; free replacement</small></div><b>${pkr(t.escrow)}</b></div>
      <div class="line"><div>Groceries<small>Bought by the household or reimbursed at cost against receipts</small></div><b>Not included</b></div>
      <div class="line total"><span>Total to fund escrow</span><span>${pkr(t.total)}</span></div>
    </div>
    <div class="q fld"><label>Kitchen address (shared with the chef only after you confirm)</label>
      <input id="bAddr" placeholder="House no., street, ${areaName(B.area)}${B.block ? ", " + B.block : ""}" value="${B.address}"></div>
    <div class="q"><span class="qlabel">Pay into escrow with</span>
      <div class="pay-methods">${["JazzCash", "Easypaisa", "Debit / Credit Card", "Bank Transfer"].map(n => { const id = n.toLowerCase().split(" ")[0];
        return `<div class="pay ${B.pay === id ? "sel" : ""}" data-pay="${id}">${n}</div>`; }).join("")}</div></div>
    <label style="display:flex;gap:10px;font-size:14px;align-items:flex-start"><input type="checkbox" id="bAgree" style="margin-top:4px;accent-color:var(--green)">
      I agree to the <a href="#" onclick="policy('escrow');return false">Escrow Payment Policy</a>. The chef follows the diet chart I provide; the platform does not give medical advice.</label>
    <div class="demo-note">Demo mode: no real payment is processed. The escrow flow below is simulated for presentation.</div>
    ${navHTML(3, 5, "Fund escrow — " + pkr(t.total))}`;
  $$(".pay").forEach(p => p.onclick = () => { B.pay = p.dataset.pay; $$(".pay").forEach(x => x.classList.toggle("sel", x === p)); });
  $("#bAddr").oninput = () => (B.address = $("#bAddr").value);
  $("#next").onclick = () => {
    if (B.address.trim().length < 6) return err("Please enter the kitchen address.");
    if (!$("#bAgree").checked) return err("Please accept the Escrow Payment Policy.");
    const btn = $("#next"); btn.disabled = true; btn.textContent = "Securing funds in escrow…";
    setTimeout(() => { B.ref = "ECB-" + Math.floor(100000 + Math.random() * 899999); B.escrow = 1; track("escrow_funded", { total: t.total, chef: B.chef, dur: B.dur }); go(5); }, 1100);
  };
}

/* ---------- Confirmation & simulated escrow lifecycle ---------- */
function done() {
  const t = totals();
  $$("#stepper div").forEach(d => { d.className = "done"; d.querySelector(".n").textContent = "✓"; });
  const stages = [["🔒", "Funds in escrow"], ["👩‍🍳", "Meal prepared"], ["✅", "You confirm"], ["💸", "Released to chef"]];
  $("#panel").innerHTML = `
    <div class="confirm-wrap">
      <div class="seal">${ICON.shield.replace("<svg", '<svg width="42" height="42" style="color:var(--green)"')}</div>
      <span class="eyebrow">Booking ${B.ref}</span>
      <h2 style="margin:6px 0 6px">${B.escrow === 4 ? "Booking complete. " + pkr(t.service) + " released to your chef" : pkr(t.total) + " is safely held in escrow"}</h2>
      <p class="results-meta">${t.c.name} will start on ${new Date(B.start).toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" })}, ${SLOTS.find(s => s.id === B.slot).t}. We've shared your address and diet notes with them.</p>
      <div class="escrow-track">${stages.map((s, i) => `<div class="${i < B.escrow ? "ok" : ""}"><i>${s[0]}</i>${s[1]}</div>`).join("")}</div>
      <div id="escrowAct"></div>
      <p class="results-meta" style="margin-top:20px">Questions? <a target="_blank" rel="noopener" href="${waLink("Hi, about my booking " + B.ref + "…")}">WhatsApp for Care</a> · <a href="index.html">Back to home</a></p>
    </div>`;
  const act = $("#escrowAct");
  if (B.escrow === 1) act.innerHTML = `<button class="btn btn-ghost" onclick="B.escrow=2;done()">Demo: chef marks first meal prepared</button>`;
  else if (B.escrow === 2) act.innerHTML = `<p style="font-weight:700;margin:0 0 6px">How was the meal? Rate to confirm and release payment</p>
    <div class="stars" id="stars">${[1, 2, 3, 4, 5].map(n => `<span data-n="${n}">★</span>`).join("")}</div>
    <div style="display:flex;gap:10px;justify-content:center;margin-top:14px;flex-wrap:wrap">
      <button class="btn btn-primary" id="releaseBtn" disabled>Confirm &amp; release funds</button>
      <button class="btn btn-ghost" onclick="alertModal('Dispute raised','Funds stay frozen in escrow. Our care team will call you within 2 hours, and you can request a free replacement chef or a refund.');track('escrow_dispute')">Raise an issue</button></div>`;
  else act.innerHTML = `<p style="font-weight:700;color:var(--green)">Payment released to ${t.c.name.split(" ")[0]}. Your verified review is now on their profile.</p>`;
  if (B.escrow === 2) {
    let rating = 0;
    $$("#stars span").forEach(s => s.onclick = () => {
      rating = +s.dataset.n; $$("#stars span").forEach(x => x.classList.toggle("on", +x.dataset.n <= rating)); $("#releaseBtn").disabled = false;
    });
    $("#releaseBtn").onclick = () => { B.escrow = 4; track("escrow_released", { rating }); done(); toast("Funds released from escrow"); };
  }
  renderSummary();
}

/* ---------- Boot ---------- */
document.addEventListener("DOMContentLoaded", () => {
  bootCommon("");
  let p = new URLSearchParams(location.search);
  const pend = store.get("pending", null);
  if (!p.get("chef") && pend && Date.now() - pend.at < 10 * 60e3) p = new URLSearchParams({ chef: pend.chef || "", dur: pend.dur || "" });
  store.set("pending", null);
  const c = CHEFS.find(x => x.id === p.get("chef"));
  if (p.get("dur") && QTY[p.get("dur")]) B.dur = p.get("dur");
  if (c) { B.chef = c.id; B.area = c.area; B.block = c.sub; B.tier = c.tier; B.diets = [c.diets[0]]; }
  if (B.dur === "hourly") B.qty = 3;
  $("#bookWa").href = waLink("Hi, I need help booking a diet cook on Eldercare ChefHub.");
  document.addEventListener("subchange", () => { if (B.step === 3) step3(); renderSummary(); });
  go(1);
});
