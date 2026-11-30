/* ============================================================
   Eldercare ChefHub — MVP demo data & config
   Everything here is simulated for the GBEP 564 demo.
   Edit CONFIG below to change contact numbers and prices.
   ============================================================ */

const CONFIG = {
  // WhatsApp number in international format, digits only (no +, no spaces).
  // Replace with the real support line before the judging demo.
  whatsapp: "923000000000",
  domain: "eldercarechefhub.pk",
  // B2C access plans (kept for the business model; not shown as a gate on the site)
  plans: [
    { id: "week",  name: "7-Day Zone Pass",   nameUr: "7 دن کا زون پاس",   price: 1500, days: 7 },
    { id: "month", name: "30-Day Zone Pass",  nameUr: "30 دن کا زون پاس",  price: 3500, days: 30, popular: true },
    { id: "care",  name: "90-Day Care Plan",  nameUr: "90 دن کا کیئر پلان", price: 8500, days: 90 }
  ],
  escrowRate: 0.06,          // Platform Escrow Protection fee (6% of chef service fee)
  escrowMin: 300,            // minimum escrow fee in PKR
  // B2B chef-side fees
  vettingFee: 2500,
  portfolioUnlock: 800,      // per month
  top10StartBid: 1000        // weekly
};

const AREAS = [
  { id: "dha",       en: "DHA",                     ur: "ڈی ایچ اے",           sub: ["Phase 2", "Phase 5", "Phase 6", "Phase 8"] },
  { id: "clifton",   en: "Clifton",                 ur: "کلفٹن",               sub: ["Block 2", "Block 4", "Block 5", "Block 8"] },
  { id: "bahadurabad", en: "Bahadurabad",           ur: "بہادرآباد",           sub: [] },
  { id: "gulshan",   en: "Gulshan-e-Iqbal",         ur: "گلشنِ اقبال",          sub: ["Block 6", "Block 10", "Block 13"] },
  { id: "tariq",     en: "Tariq Road",              ur: "طارق روڈ",             sub: [] },
  { id: "boatbasin", en: "Boat Basin",              ur: "بوٹ بیسن",             sub: [] },
  { id: "zamzama",   en: "Zamzama",                 ur: "زمزمہ",               sub: [] },
  { id: "navy",      en: "Navy Housing Society",    ur: "نیوی ہاؤسنگ سوسائٹی",  sub: [] },
  { id: "creek",     en: "Creek Vista (Emaar)",     ur: "کریک وسٹا (اعمار)",    sub: [] },
  { id: "pechs",     en: "PECHS",                   ur: "پی ای سی ایچ ایس",     sub: ["Block 2", "Block 6"] }
];

const DIETS = [
  { id: "diabetic", en: "Diabetic",               ur: "ذیابیطس",            icon: "drop" },
  { id: "cardiac",  en: "Cardiac / Low-Sodium",   ur: "دل / کم نمک",         icon: "heart" },
  { id: "postop",   en: "Post-Surgery",           ur: "آپریشن کے بعد",       icon: "plus" },
  { id: "soft",     en: "Soft / Puréed",          ur: "نرم / پسی ہوئی غذا",  icon: "bowl" },
  { id: "pcos",     en: "PCOS / Weight Mgmt",     ur: "پی سی او ایس / وزن",  icon: "scale" }
];

const TIERS = [
  { id: "ctc", en: "Certified Therapeutic Cook", ur: "سرٹیفائیڈ تھراپیوٹک کُک",
    desc: "Everyday clinical meal adjustments for chronic illnesses — diabetes, hypertension, renal and cardiac care.",
    descUr: "دائمی بیماریوں کے لیے روزمرہ کے طبی کھانوں میں ضروری تبدیلیاں۔",
    from: 1100 },
  { id: "cmp", en: "Culinary Medicine Practitioner", ur: "کلینری میڈیسن پریکٹیشنر",
    desc: "Nutrition science blended with refined flavour for wellness-focused and high-profile households.",
    descUr: "غذائی سائنس اور بہترین ذائقے کا امتزاج، صحت پر توجہ دینے والے گھرانوں کے لیے۔",
    from: 2200 },
  { id: "egc", en: "Eldercare Gastronomy Chef", ur: "ایلڈرکیئر گیسٹرونومی شیف",
    desc: "Specialised in senior biology and texture-modified diets — soft, puréed and liquid — without losing nutritional density.",
    descUr: "بزرگوں کی ضروریات اور نرم، پسی ہوئی اور مائع غذا کے ماہر، غذائیت برقرار رکھتے ہوئے۔",
    from: 1700 }
];

const DURATIONS = [
  { id: "hourly",  en: "Hourly",  ur: "فی گھنٹہ", unit: "hr",    unitUr: "گھنٹہ" },
  { id: "daily",   en: "Daily",   ur: "روزانہ",   unit: "day",   unitUr: "دن" },
  { id: "weekly",  en: "Weekly",  ur: "ہفتہ وار", unit: "week",  unitUr: "ہفتہ" },
  { id: "monthly", en: "Monthly", ur: "ماہانہ",   unit: "month", unitUr: "مہینہ" }
];

const BUDGETS = [
  { id: "any", en: "Any budget",           ur: "کوئی بھی بجٹ",          min: 0,    max: Infinity },
  { id: "b1",  en: "Under PKR 1,500 / hr", ur: "1,500 روپے فی گھنٹہ سے کم", min: 0,    max: 1499 },
  { id: "b2",  en: "PKR 1,500 – 2,500 / hr", ur: "1,500 – 2,500 روپے فی گھنٹہ", min: 1500, max: 2500 },
  { id: "b3",  en: "PKR 2,500+ / hr",      ur: "2,500+ روپے فی گھنٹہ",   min: 2501, max: Infinity }
];

/* Price model: a "day" = one 4-hour cooking visit (all meals for the day).
   Weekly = 6 visits (8% off). Monthly = 26 visits (15% off). */
function priceFor(hourly, duration) {
  const day = hourly * 4;
  switch (duration) {
    case "daily":   return Math.round(day / 50) * 50;
    case "weekly":  return Math.round((day * 6 * 0.92) / 100) * 100;
    case "monthly": return Math.round((day * 26 * 0.85) / 500) * 500;
    default:        return hourly;
  }
}

/* ---------- Simulated vetted chef roster (deterministic) ---------- */
const CHEFS = (() => {
  const first = ["Ayesha","Bilal","Farhan","Sadia","Imran","Nida","Kashif","Rabia","Usman","Hina","Zubair","Mehwish","Adnan","Sana","Tariq","Fozia","Hamza","Amna","Waqar","Shazia","Junaid","Rukhsana","Faisal","Saima","Asif","Uzma","Naveed","Lubna","Salman","Kiran","Arif","Tahira","Danish","Samina","Owais","Nasreen","Rizwan","Gul","Yasir","Bushra"];
  const last  = ["Khan","Siddiqui","Qureshi","Baig","Ansari","Memon","Shaikh","Hashmi","Rizvi","Abbasi","Mirza","Farooqui","Javed","Naqvi","Zaidi","Akhtar","Butt","Malik","Chaudhry","Hussain"];
  const inst  = ["COTHM Karachi","NAVTTC Certified","KICA — Karachi Institute of Culinary Arts","PCTI Hospitality","COTHM Karachi","NAVTTC Certified"];
  const langs = [["Urdu","English"],["Urdu","Sindhi"],["Urdu","English","Punjabi"],["Urdu"],["Urdu","Pashto","English"]];
  let seed = 7;
  const rnd = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
  const pick = a => a[Math.floor(rnd() * a.length)];
  const list = [];
  let n = 0;
  AREAS.forEach(area => {
    const count = 7 + Math.floor(rnd() * 4); // 7–10 chefs per zone
    for (let i = 0; i < count; i++) {
      const tier = TIERS[(n + i) % 3];
      const base = tier.id === "ctc" ? 1100 : tier.id === "egc" ? 1700 : 2200;
      const hourly = Math.round((base + rnd() * 1300) / 50) * 50;
      const dietPool = DIETS.map(d => d.id).sort(() => rnd() - 0.5);
      let diets = dietPool.slice(0, 2 + Math.floor(rnd() * 2));
      if (tier.id === "egc" && !diets.includes("soft")) diets[0] = "soft";
      const f = first[n % first.length], l = pick(last);
      const female = ["Ayesha","Sadia","Nida","Rabia","Hina","Mehwish","Sana","Fozia","Amna","Shazia","Rukhsana","Saima","Uzma","Lubna","Kiran","Tahira","Samina","Nasreen","Gul","Bushra"].includes(f);
      list.push({
        id: "c" + (n + 1),
        name: f + " " + l,
        initials: f[0] + l[0],
        female,
        area: area.id,
        sub: area.sub.length ? pick(area.sub) : "",
        tier: tier.id,
        years: 3 + Math.floor(rnd() * 14),
        diets,
        hourly,
        rating: Math.round((4.3 + rnd() * 0.7) * 10) / 10,
        reviews: 6 + Math.floor(rnd() * 70),
        institute: pick(inst),
        languages: pick(langs),
        badges: ["cnic", "police", "cert", "hygiene"].filter((b, k) => k < 3 || rnd() > 0.25),
        phone: "+92 3" + String(10 + Math.floor(rnd() * 40)).padStart(2, "0") + " " + String(1000000 + Math.floor(rnd() * 8999999)).slice(0, 7),
        bio: tier.id === "egc"
          ? "Prepares texture-modified meals for seniors — soft khichdi, puréed daal and nutrient-dense soups — while keeping home-style flavour."
          : tier.id === "cmp"
          ? "Plans balanced, flavour-forward menus with portion control and macro tracking, coordinated with the family's dietitian."
          : "Cooks low-oil, low-salt desi meals that follow the doctor's diet chart, with careful sugar and carb control.",
        top10: false
      });
      n++;
    }
  });
  // Top 10 weekly featured (winners of the visibility auction) — best-rated across zones
  [...list].sort((a, b) => b.rating - a.rating || b.reviews - a.reviews).slice(0, 10).forEach(c => (c.top10 = true));
  return list;
})();

const REVIEW_SNIPPETS = [
  { t: "My father's sugar levels have been far more stable since she started. Very clean in the kitchen.", w: "Family in DHA" },
  { t: "Punctual and respectful. Followed the cardiologist's low-sodium chart exactly.", w: "Family in Clifton" },
  { t: "After Ammi's surgery she prepared soft, tasty meals that she actually wanted to eat.", w: "Family in PECHS" },
  { t: "Coordinated with our dietitian and kept a weekly meal log for us. Highly recommend.", w: "Family in Gulshan" }
];

/* ---------- EN / اردو dictionary ---------- */
const I18N = {
  en: {},
  ur: {
    "nav.chefs": "ہمارے شیف",
    "nav.how": "طریقۂ کار",
    "nav.vetting": "تصدیق",
    "nav.forchefs": "شیفس کے لیے",
    "nav.book": "شیف بُک کریں",
    "forchefsPage.title": "اپنے تھراپیوٹک کُکنگ کیریئر کو آگے بڑھائیں",
    "chefsPage.title": "کراچی بھر کے تصدیق شدہ طبی غذا کے ماہر کُک",
    "hero.eyebrow": "کراچی کا پہلا کلینیکل ہوم شیف پلیٹ فارم",
    "hero.title": "طبی غذا، آپ کے اپنے کچن میں تازہ تیار",
    "hero.tag": "ہر ضرورت کے لیے صحیح کُک۔",
    "hero.sub": "تصدیق شدہ، انسٹیٹیوٹ سے سرٹیفائیڈ شیف جو بزرگوں، آپریشن کے بعد کے مریضوں اور دائمی بیماریوں کے لیے آپ کے گھر میں تازہ کھانا بناتے ہیں۔",
    "hero.cta": "شیف منتخب کریں",
    "hero.wa": "واٹس ایپ پر رابطہ",
    "filter.area": "کراچی کا علاقہ",
    "filter.diet": "طبی غذا",
    "filter.budget": "بجٹ",
    "filter.duration": "دورانیہ",
    "filter.go": "شیف تلاش کریں",
    "feat.1": "سرٹیفائیڈ اور تصدیق شدہ شیف",
    "feat.2": "آپ کی حفاظت کے لیے جانچ",
    "feat.3": "ذاتی میل پلان",
    "feat.4": "لچکدار بکنگ",
    "feat.5": "ایسکرو ادائیگی کا تحفظ",
    "feat.6": "تصدیق شدہ ریویوز",
    "partners.institutes": "ہمارے کلینری انسٹیٹیوٹ پارٹنرز",
    "about.title": "ایلڈرکیئر شیف ہب کیا ہے؟",
    "about.body": "کراچی کا پہلا خصوصی ہوم شیف پلیٹ فارم جو خاندانوں کو تصدیق شدہ اور تربیت یافتہ شیفس سے جوڑتا ہے، جو آپ کے اپنے کچن میں تازہ، متوازن اور معالجاتی کھانا تیار کرتے ہیں — کوئی ڈبہ بند ڈیلیوری نہیں۔",
    "serve.title": "ہم کن کی خدمت کرتے ہیں",
    "tiers.title": "تین ماہر شیف درجے",
    "chefs.title": "اس ہفتے کے ٹاپ 10 تصدیق شدہ شیف",
    "chefs.results": "آپ کے علاقے کے تصدیق شدہ شیف",
    "chefs.unlock": "مکمل پروفائلز اَن لاک کریں",
    "chefs.book": "بُک کریں",
    "diet.title": "ماہرِ غذائیت کی مدد",
    "vet.title": "4 مرحلوں کی جانچ اور ایسکرو تحفظ",
    "how.title": "بکنگ کیسے کام کرتی ہے",
    "forchefs.title": "کیا آپ تربیت یافتہ تھراپیوٹک کُک ہیں؟",
    "footer.tag": "طبی غذا۔ گھر کا کچن۔ مکمل اعتماد۔",
    "wa.float": "کیئر کے لیے واٹس ایپ"
  }
};
