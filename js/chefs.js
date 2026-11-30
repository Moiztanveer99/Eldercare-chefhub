/* ============================================================
   Eldercare ChefHub — Our Chefs page (chefs.html)
   Full roster with search, filters, tier tabs and sorting.
   Open a profile directly with chefs.html#c12
   ============================================================ */
const CF = { q: "", area: "", diet: "", tier: "", budget: "any", dur: "hourly", sort: "top" };

function fillSel(sel, items, allLabel, val) {
  sel.innerHTML = (allLabel ? `<option value="">${allLabel}</option>` : "") +
    items.map(i => `<option value="${i.id}" ${i.id === val ? "selected" : ""}>${L(i)}</option>`).join("");
}
function fillToolbar() {
  fillSel($("#tArea"), AREAS, "All areas", CF.area);
  fillSel($("#tDiet"), DIETS, "Any diet", CF.diet);
  fillSel($("#tTier"), TIERS, "All tiers", CF.tier);
  fillSel($("#tBudget"), BUDGETS, null, CF.budget);
  fillSel($("#tDur"), DURATIONS, null, CF.dur);
  $("#tSort").value = CF.sort; $("#tQ").value = CF.q;
}

function renderStats() {
  const avg = CHEFS.reduce((s, c) => s + c.rating, 0) / CHEFS.length;
  const yrs = Math.round(CHEFS.reduce((s, c) => s + c.years, 0) / CHEFS.length);
  $("#chefStats").innerHTML = [
    [CHEFS.length, "vetted chefs"], [AREAS.length, "Karachi zones"],
    ["★ " + avg.toFixed(1), "average rating"], [yrs + " yrs", "average experience"]
  ].map(([n, t]) => `<div><b>${n}</b><span>${t}</span></div>`).join("");
}

function renderTabs() {
  const tabs = [{ id: "", en: "All chefs" }].concat(TIERS);
  $("#tierTabs").innerHTML = tabs.map(t => {
    const n = CHEFS.filter(c => !t.id || c.tier === t.id).length;
    return `<button role="tab" aria-selected="${CF.tier === t.id}" class="${CF.tier === t.id ? "on" : ""}" data-t="${t.id}">${L(t)} <span>${n}</span></button>`;
  }).join("");
  $$("#tierTabs button").forEach(b => b.onclick = () => { CF.tier = b.dataset.t; $("#tTier").value = CF.tier; render(); });
}

function filtered() {
  const b = BUDGETS.find(x => x.id === CF.budget);
  const q = CF.q.trim().toLowerCase();
  const list = CHEFS.filter(c =>
    (!CF.area || c.area === CF.area) && (!CF.diet || c.diets.includes(CF.diet)) &&
    (!CF.tier || c.tier === CF.tier) && c.hourly >= b.min && c.hourly <= b.max &&
    (!q || [c.name, areaName(c.area), c.sub, c.institute, tierName(c.tier)].join(" ").toLowerCase().includes(q)));
  const by = {
    top: (a, z) => (z.top10 - a.top10) || (z.rating - a.rating) || (z.reviews - a.reviews),
    exp: (a, z) => z.years - a.years,
    low: (a, z) => a.hourly - z.hourly,
    high: (a, z) => z.hourly - a.hourly,
    reviews: (a, z) => z.reviews - a.reviews
  }[CF.sort];
  return list.sort(by);
}

function render() {
  const list = filtered();
  renderTabs();
  const parts = [CF.area && areaName(CF.area), CF.diet && dietName(CF.diet)].filter(Boolean).join(" · ");
  $("#count").innerHTML = `<b>${list.length}</b> of ${CHEFS.length} chefs${parts ? " · " + parts : ""}`;
  $("#allChefs").innerHTML = list.length ? list.map(c => chefCard(c, CF.dur)).join("")
    : `<div class="empty"><h3>No chefs match all these filters</h3><p>Try another area, a wider budget, or reset the filters.</p>
       <button class="btn btn-primary" onclick="resetAll()">Reset filters</button></div>`;
}
function resetAll() { Object.assign(CF, { q: "", area: "", diet: "", tier: "", budget: "any", sort: "top" }); fillToolbar(); render(); }

function openFromHash() {
  const id = location.hash.slice(1);
  if (/^c\d+$/.test(id)) chefProfile(id, CF.dur);
}

document.addEventListener("DOMContentLoaded", () => {
  bootCommon("chefs");
  // Filters carried over from the homepage "See all matches" link
  const carry = store.get("chefFilters", null);
  if (carry && Date.now() - carry.at < 10 * 60e3) {
    ["area", "diet", "tier", "budget", "dur"].forEach(k => { if (carry[k]) CF[k] = carry[k]; });
  }
  store.set("chefFilters", null);
  fillToolbar(); renderStats(); render(); openFromHash();
  $("#bandWa").href = waLink("Hi, can you help me match a vetted diet cook for my family?");
  const map = { tArea: "area", tDiet: "diet", tTier: "tier", tBudget: "budget", tDur: "dur", tSort: "sort" };
  Object.entries(map).forEach(([id, k]) => $("#" + id).onchange = e => { CF[k] = e.target.value; render(); track("chefs_filter", { [k]: CF[k] }); });
  let t; $("#tQ").oninput = e => { clearTimeout(t); t = setTimeout(() => { CF.q = e.target.value; render(); }, 150); };
  $("#reset").onclick = resetAll;
  window.addEventListener("hashchange", openFromHash);
  document.addEventListener("langchange", () => { fillToolbar(); render(); });
});
