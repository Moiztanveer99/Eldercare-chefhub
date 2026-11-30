/* ============================================================
   Eldercare ChefHub — For Chefs page (for-chefs.html)
   Fees, Top 10 weekly auction, review portfolio, earnings.
   ============================================================ */

/* ---------- Fees ---------- */
function renderFees() {
  const fees = [
    { t: "Verification vetting fee", amt: pkr(CONFIG.vettingFee), unit: "one-time · required", tag: "Required",
      items: ["NADRA CNIC & face match", "Sindh Police certificate check", "Certificate check with your institute", "Hygiene & practical audit", "Verified Trust Badge on your profile"],
      cta: ["Apply now →", "index.html#for-chefs"] },
    { t: '"Top 10" weekly visibility', amt: "from " + pkr(CONFIG.top10StartBid), unit: "per week · optional", tag: "Most bookings",
      items: ["★ Top 10 badge for the week", "Spot in the homepage chef scroller", "Shown first on the Our Chefs page", "Charged only if you finish in the Top 10"],
      cta: ["Place a bid →", "#auction"] },
    { t: "Review portfolio unlock", amt: pkr(CONFIG.portfolioUnlock), unit: "per month · optional", tag: "",
      items: ["Verified star ratings on your profile", "Full 5★ to 1★ rating breakdown", "Written testimonials from families", "One pinned featured review"],
      cta: ["See a preview →", "#portfolio"] }
  ];
  $("#feeGrid").innerHTML = fees.map((f, i) => `
    <div class="fee-card ${i === 1 ? "hl" : ""}">
      ${f.tag ? `<span class="fee-tag">${f.tag}</span>` : ""}
      <h3>${f.t}</h3>
      <div class="fee-amt">${f.amt}</div><div class="results-meta">${f.unit}</div>
      <ul>${f.items.map(x => `<li>${x}</li>`).join("")}</ul>
      <a class="btn ${i === 1 ? "btn-brass" : "btn-ghost"} btn-block" href="${f.cta[1]}">${f.cta[0]}</a>
    </div>`).join("");
}

/* ---------- Stats ---------- */
function renderStats() {
  const avg = Math.round(CHEFS.reduce((s, c) => s + c.hourly, 0) / CHEFS.length / 50) * 50;
  $("#fcStats").innerHTML = [
    [pkr(avg), "average hourly rate"], [AREAS.length + " zones", "across Karachi"],
    ["24 hrs", "typical escrow payout"], [pkr(CONFIG.vettingFee), "one-time vetting fee"]
  ].map(([n, t]) => `<div><b>${n}</b><span>${t}</span></div>`).join("");
}

/* ---------- Auction ---------- */
function auctionClose() {
  // Next Sunday 23:59:59 local time
  const d = new Date(); const add = (7 - d.getDay()) % 7;
  const c = new Date(d.getFullYear(), d.getMonth(), d.getDate() + add, 23, 59, 59);
  return c < d ? new Date(c.getTime() + 7 * 864e5) : c;
}
function weekNumber(d) {
  const t = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
  const day = t.getUTCDay() || 7; t.setUTCDate(t.getUTCDate() + 4 - day);
  const y = new Date(Date.UTC(t.getUTCFullYear(), 0, 1));
  return Math.ceil(((t - y) / 864e5 + 1) / 7);
}
const WEEK = weekNumber(new Date());
function baseBids() {
  const steps = [4200, 3750, 3400, 3050, 2800, 2500, 2250, 1900, 1600, 1350, 1200, 1050];
  return [...CHEFS].sort((a, b) => b.rating - a.rating || b.reviews - a.reviews).slice(0, 12)
    .map((c, i) => ({ name: c.name, zone: c.area, amt: steps[i], rating: c.rating, me: false }));
}
function allBids() {
  const mine = store.get("bid", null);
  const list = baseBids();
  if (mine && mine.week === WEEK) list.push({ ...mine, rating: 4.6, me: true });
  return list.sort((a, b) => b.amt - a.amt || b.rating - a.rating);
}
function minBid() {
  const others = baseBids().sort((a, b) => b.amt - a.amt);
  return Math.max(CONFIG.top10StartBid, others[9].amt + 50);
}
function renderBoard() {
  const list = allBids();
  $("#weekNo").textContent = "Week " + WEEK;
  $("#board").innerHTML = list.map((b, i) => {
    const short = b.me ? b.name : b.name.split(" ")[0] + " " + b.name.split(" ")[1][0] + ".";
    return `<tr class="${i < 10 ? "in" : "out"} ${b.me ? "me" : ""}">
      <td>${i + 1}</td><td>${short}${b.me ? ' <span class="rank-tag">You</span>' : ""}</td>
      <td>${areaName(b.zone)}</td><td class="num">${pkr(b.amt)}</td></tr>
      ${i === 9 && list.length > 10 ? `<tr class="cut"><td colspan="4">Top 10 cut-off</td></tr>` : ""}`;
  }).join("");
  const m = minBid();
  $("#minBid").textContent = pkr(CONFIG.top10StartBid);
  $("#bAmt").min = m;
  if (!$("#bAmt").value) $("#bAmt").value = m;
  $("#bHint").textContent = `Bid at least ${pkr(m)} to enter the Top 10 right now.`;
}
function tick() {
  const ms = auctionClose() - Date.now();
  const d = Math.floor(ms / 864e5), h = Math.floor(ms / 36e5) % 24, mi = Math.floor(ms / 6e4) % 60, s = Math.floor(ms / 1e3) % 60;
  $("#countdown").innerHTML = `<span>Bidding closes in</span><div>${[[d, "days"], [h, "hrs"], [mi, "min"], [s, "sec"]]
    .map(([n, l]) => `<b>${String(n).padStart(2, "0")}<small>${l}</small></b>`).join("")}</div>`;
}
function wireBid() {
  $("#bZone").innerHTML = AREAS.map(a => `<option value="${a.id}">${a.en}</option>`).join("");
  const mine = store.get("bid", null);
  if (mine && mine.week === WEEK) { $("#bName").value = mine.name; $("#bId").value = mine.id; $("#bZone").value = mine.zone; $("#bAmt").value = mine.amt; }
  $("#bidForm").onsubmit = e => {
    e.preventDefault();
    const amt = +$("#bAmt").value;
    if (amt < CONFIG.top10StartBid) { $("#bErr").textContent = `The minimum bid is ${pkr(CONFIG.top10StartBid)}.`; return; }
    if (amt % 50) { $("#bErr").textContent = "Please bid in steps of PKR 50."; return; }
    $("#bErr").textContent = "";
    const bid = { name: $("#bName").value.trim(), id: $("#bId").value.trim().toUpperCase(), zone: $("#bZone").value, amt, week: WEEK };
    store.set("bid", bid);
    track("top10_bid", { amt, zone: bid.zone });
    renderBoard();
    const pos = allBids().findIndex(b => b.me) + 1;
    toast(pos <= 10 ? `You're #${pos} — inside the Top 10 for week ${WEEK}` : `You're #${pos}. Raise to ${pkr(minBid())} to enter the Top 10`);
    $$("#board tr.me").forEach(r => r.scrollIntoView({ block: "nearest", behavior: "smooth" }));
  };
}

/* ---------- Portfolio preview ---------- */
function renderPortfolio() {
  const c = [...CHEFS].sort((a, b) => b.reviews - a.reviews)[0];
  const dist = [78, 15, 5, 2, 0];
  $("#portfolioPreview").innerHTML = `
    <div class="pp-head">${avatarHTML(c)}<div><b>${c.name}</b><span>${tierName(c.tier)} · ${areaName(c.area)}</span></div>
      <span class="pp-badge">Portfolio unlocked</span></div>
    <div class="pp-score"><div><b>${c.rating.toFixed(1)}</b><span>★★★★★</span><small>${c.reviews} verified reviews</small></div>
      <div class="pp-bars">${dist.map((p, i) => `<div><span>${5 - i}★</span><i><em style="width:${p}%"></em></i><span>${p}%</span></div>`).join("")}</div></div>
    <blockquote class="review pinned"><span class="pin">Pinned review</span>"${REVIEW_SNIPPETS[0].t}"<br><small>★★★★★ · ${REVIEW_SNIPPETS[0].w}</small></blockquote>
    ${REVIEW_SNIPPETS.slice(1, 3).map(r => `<blockquote class="review">"${r.t}"<br><small>★★★★★ · ${r.w}</small></blockquote>`).join("")}
    <div class="demo-note">Sample profile showing what families see.</div>`;
  const btn = $("#unlockPortfolio");
  btn.textContent = `Unlock my portfolio — ${pkr(CONFIG.portfolioUnlock)} / month`;
  btn.onclick = () => {
    track("portfolio_unlock_open");
    modal(`<div class="modal-head"><span class="eyebrow">Review portfolio</span><h2 style="margin-top:6px">Unlock your review portfolio</h2>
      <p>${pkr(CONFIG.portfolioUnlock)} per month. Cancel any time. Your reviews stay saved even if you pause.</p></div>
      <div class="modal-body">
        <div class="form-grid" style="margin-top:0">
          <div class="fld"><label>Chef ID</label><input id="pId" placeholder="ECH-12345"></div>
          <div class="fld"><label>Pay with</label><select id="pPay"><option>JazzCash</option><option>Easypaisa</option><option>Debit / Credit Card</option><option>Bank Transfer</option></select></div>
        </div>
        <button class="btn btn-primary btn-block" style="margin-top:16px" id="pGo">Unlock for ${pkr(CONFIG.portfolioUnlock)} / month</button>
        <div class="err" id="pErr"></div>
        <div class="demo-note">Demo mode: no payment is taken.</div></div>`);
    $("#pGo").onclick = () => {
      if (!/^ECH-?\d{4,6}$/i.test($("#pId").value.trim())) { $("#pErr").textContent = "Enter the Chef ID from your Trust Badge email (e.g. ECH-12345)."; return; }
      track("portfolio_unlock", { pay: $("#pPay").value }); closeModal(); toast("Review portfolio unlocked (demo)");
    };
  };
}

/* ---------- Earnings ---------- */
function wireCalc() {
  $("#eTier").innerHTML = TIERS.map(t => `<option value="${t.id}">${t.en}</option>`).join("");
  const setTierRate = () => {
    const rates = CHEFS.filter(c => c.tier === $("#eTier").value).map(c => c.hourly);
    $("#eRate").value = Math.round(rates.reduce((a, b) => a + b, 0) / rates.length / 50) * 50;
  };
  const calc = () => {
    const r = +$("#eRate").value, h = +$("#eHrs").value, d = +$("#eDays").value;
    $("#eRateV").textContent = pkr(r); $("#eHrsV").textContent = h; $("#eDaysV").textContent = d;
    $("#eOut").textContent = pkr(r * h * d);
    $("#eNote").textContent = `${pkr(r)} × ${h} hrs × ${d} visits. Before the optional Top 10 and portfolio fees. Example only, not a guarantee.`;
  };
  $("#eTier").onchange = () => { setTierRate(); calc(); };
  ["eRate", "eHrs", "eDays"].forEach(id => $("#" + id).oninput = calc);
  setTierRate(); calc();
}

document.addEventListener("DOMContentLoaded", () => {
  bootCommon("forchefs");
  renderStats(); renderFees(); renderBoard(); wireBid(); renderPortfolio(); wireCalc();
  tick(); setInterval(tick, 1000);
  $("#fcWa").href = waLink("Hi, I'm a cook and I'd like to join Eldercare ChefHub. Can you tell me more?");
});
