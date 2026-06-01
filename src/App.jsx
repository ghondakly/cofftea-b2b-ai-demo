import React, { useState } from "react";
import {
  ResponsiveContainer, LineChart, Line, AreaChart, Area, BarChart, Bar,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ReferenceLine, Cell,
  ComposedChart, RadialBarChart, RadialBar
} from "recharts";

/* ============================================================================
   COFFTEA — B2B Distribution & Sales Management AI System (Demo Prototype)
   Bilingual EN / AR (RTL) · White + Green theme · Maroon accent from the logo
   All data below is illustrative/extrapolated for proposal envisioning only.
   ========================================================================== */

const C = {
  green: "#1B7A4B",
  greenMid: "#2E9E63",
  greenSoft: "#E8F3EC",
  greenSofter: "#F2F8F4",
  maroon: "#7E2B2B",
  maroonSoft: "#F6EAEA",
  ink: "#13201A",
  sub: "#5C6B63",
  faint: "#8A968F",
  line: "#E2EBE5",
  bg: "#F6F9F7",
  white: "#FFFFFF",
  amber: "#C98A1B",
  amberSoft: "#FBF1DE",
  red: "#B23B3B",
};

/* ---------- i18n ---------- */
const STR = {
  appName: { en: "Distribution & Sales Intelligence", ar: "منظومة ذكاء التوزيع والمبيعات" },
  tagline: { en: "AI command center for B2B trade", ar: "مركز قيادة الذكاء الاصطناعي للتجارة" },
  nav: {
    dashboard: { en: "Dashboard", ar: "اللوحة الرئيسية" },
    distributors: { en: "Distributors", ar: "الموزعون" },
    inventory: { en: "Inventory & OOS", ar: "المخزون والنفاد" },
    sellout: { en: "Sell-out & Trends", ar: "السحب والاتجاهات" },
    orders: { en: "Open Orders", ar: "الطلبات المفتوحة" },
    forecast: { en: "Predictive & Forecast", ar: "التنبؤ والتوقعات" },
    credit: { en: "Credit & Finance", ar: "الائتمان والمالية" },
    whatsapp: { en: "WhatsApp Intake", ar: "استقبال واتساب" },
    copilot: { en: "AI Copilot", ar: "المساعد الذكي" },
    aicost: { en: "AI Cost & Tokens", ar: "تكلفة الذكاء الاصطناعي" },
  },
  sectionMeta: {
    dashboard: { en: "Network health across every channel", ar: "صحة الشبكة عبر كل القنوات" },
    distributors: { en: "Master data & commercial terms", ar: "البيانات الرئيسية والشروط التجارية" },
    inventory: { en: "Stock cover & stock-out risk by SKU", ar: "تغطية المخزون ومخاطر النفاد لكل صنف" },
    sellout: { en: "Sell-out linked to ATL/BTL activity & area", ar: "السحب مرتبط بالأنشطة التسويقية والمنطقة" },
    orders: { en: "Prioritised by stock-out criticality", ar: "مرتبة حسب خطورة النفاد" },
    forecast: { en: "Expected orders vs contractual cover", ar: "الطلبات المتوقعة مقابل التغطية التعاقدية" },
    credit: { en: "Predicted exposure vs credit limit", ar: "التعرض المتوقع مقابل حد الائتمان" },
    whatsapp: { en: "Unstructured intake → clean data", ar: "مدخلات غير منظمة ← بيانات نظيفة" },
    copilot: { en: "Ask anything about your network", ar: "اسأل أي شيء عن شبكتك" },
    aicost: { en: "Token consumption & budget alerts", ar: "استهلاك التوكنز وتنبيهات الميزانية" },
  },
  kpi: {
    selloutMtd: { en: "Sell-out MTD", ar: "السحب هذا الشهر" },
    openOrders: { en: "Open Order Value", ar: "قيمة الطلبات المفتوحة" },
    oosRisk: { en: "SKUs at OOS Risk", ar: "أصناف معرضة للنفاد" },
    creditFlags: { en: "Credit Flags", ar: "تنبيهات ائتمانية" },
    target: { en: "Target Attainment", ar: "تحقيق المستهدف" },
    forecastNext: { en: "Forecast Next 4 Wks", ar: "توقع الأسابيع الأربعة" },
  },
  common: {
    channel: { en: "Channel", ar: "القناة" },
    area: { en: "Area", ar: "المنطقة" },
    all: { en: "All", ar: "الكل" },
    distributor: { en: "Distributor", ar: "الموزع" },
    sku: { en: "SKU", ar: "الصنف" },
    onHand: { en: "On Hand", ar: "المتاح" },
    weeksCover: { en: "Weeks Cover", ar: "أسابيع التغطية" },
    target2: { en: "Contract Target", ar: "المستهدف التعاقدي" },
    risk: { en: "Risk", ar: "المخاطرة" },
    high: { en: "High", ar: "مرتفع" },
    med: { en: "Medium", ar: "متوسط" },
    low: { en: "Low", ar: "منخفض" },
    critical: { en: "Critical", ar: "حرج" },
    selloutTrend: { en: "Sell-out Trend (12 wks)", ar: "اتجاه السحب (١٢ أسبوع)" },
    byChannel: { en: "Sell-out by Channel", ar: "السحب حسب القناة" },
    oosByDist: { en: "OOS Risk by Distributor", ar: "مخاطر النفاد حسب الموزع" },
    fcstVsActual: { en: "Forecast vs Actual", ar: "التوقع مقابل الفعلي" },
    erpConnected: { en: "Sage ERP · Synced", ar: "نظام Sage · متزامن" },
    waConnected: { en: "WhatsApp Agent · Live", ar: "وكيل واتساب · نشط" },
    units: { en: "units", ar: "وحدة" },
    creditLimit: { en: "Credit Limit", ar: "حد الائتمان" },
    exposure: { en: "Current Exposure", ar: "التعرض الحالي" },
    predicted: { en: "Predicted Next Order", ar: "الطلب المتوقع القادم" },
    util: { en: "Utilisation", ar: "نسبة الاستخدام" },
    leadTime: { en: "Lead Time", ar: "مدة التوريد" },
    moq: { en: "MOQ", ar: "أقل كمية طلب" },
    freq: { en: "Order Frequency", ar: "تكرار الطلب" },
    tier: { en: "Incentive Tier", ar: "شريحة الحوافز" },
    waNumbers: { en: "WhatsApp Lines", ar: "خطوط واتساب" },
    contractCover: { en: "Contractual Cover", ar: "التغطية التعاقدية" },
    salesTarget: { en: "Monthly Target", ar: "المستهدف الشهري" },
    viewProfile: { en: "View profile", ar: "عرض الملف" },
    days: { en: "days", ar: "يوم" },
    weekly: { en: "Weekly", ar: "أسبوعي" },
    biweekly: { en: "Bi-weekly", ar: "كل أسبوعين" },
    priority: { en: "Priority", ar: "الأولوية" },
    age: { en: "Age", ar: "العمر" },
    value: { en: "Value", ar: "القيمة" },
    status: { en: "Status", ar: "الحالة" },
    reason: { en: "Why prioritised", ar: "سبب الأولوية" },
    approve: { en: "Release", ar: "إطلاق" },
    hold: { en: "Hold", ar: "إيقاف" },
    confidence: { en: "Confidence", ar: "الثقة" },
    extracted: { en: "Extracted", ar: "مُستخرج" },
    source: { en: "Source", ar: "المصدر" },
    invoicePhoto: { en: "Invoice photo", ar: "صورة فاتورة" },
    excelSheet: { en: "Excel sheet", ar: "ملف إكسل" },
    paperScan: { en: "Paper scan", ar: "ورق ممسوح" },
    freeText: { en: "Free text", ar: "نص حر" },
    pushed: { en: "Pushed to Sage", ar: "أُرسل إلى Sage" },
    review: { en: "Needs review", ar: "يحتاج مراجعة" },
    parsing: { en: "Parsing…", ar: "جارٍ التحليل…" },
    monthBudget: { en: "Monthly AI Budget", ar: "ميزانية الذكاء الشهرية" },
    consumed: { en: "Consumed", ar: "المُستهلك" },
    topUp: { en: "Top up", ar: "إعادة شحن" },
    byAgent: { en: "Tokens by Agent", ar: "التوكنز حسب الوكيل" },
    askPlaceholder: { en: "Ask about distributors, stock, orders, forecasts…", ar: "اسأل عن الموزعين أو المخزون أو الطلبات أو التوقعات…" },
    send: { en: "Send", ar: "إرسال" },
    suggestions: { en: "Try", ar: "جرّب" },
    activeMarketing: { en: "Active marketing window", ar: "نافذة تسويق نشطة" },
    atl: { en: "ATL campaign", ar: "حملة ATL" },
    btl: { en: "BTL activation", ar: "تنشيط BTL" },
    topMovers: { en: "Top Movers", ar: "الأكثر حركة" },
    alerts: { en: "Priority Alerts", ar: "تنبيهات ذات أولوية" },
  },
};

/* ---------- master data ---------- */
const SKUS = [
  ["Alghazalten", "Alghazalten loose 450g", "450g", "Loose"],
  ["Alghazalten", "Alghazalten loose 225g", "225g", "Loose"],
  ["Alghazalten", "Alghazalten loose 100g", "100g", "Loose"],
  ["Alghazalten", "Alghazalten loose 30g", "30g", "Loose"],
  ["Alshiroog", "Alshiroog loose 100g", "100g", "Loose"],
  ["Alshiroog", "Alshiroog loose 30g", "30g", "Loose"],
  ["Razaz", "Razaz loose 450g", "450g", "Loose"],
  ["Razaz", "Razaz loose 100g", "100g", "Loose"],
  ["Al Kafatera", "Al Kafatera loose 100g", "100g", "Loose"],
  ["Al Kafatera", "Al Kafatera loose 30g", "30g", "Loose"],
  ["Tumsah", "Tumsah loose 450g", "450g", "Loose"],
  ["Tumsah", "Tumsah loose 100g", "100g", "Loose"],
  ["Tumsah", "Tumsah loose 30g", "30g", "Loose"],
  ["Tumsah", "Tumsah loose 7g", "7g", "Loose"],
  ["Algotia", "Algotia loose 100g", "100g", "Loose"],
  ["Algotia", "Algotia loose 30g", "30g", "Loose"],
  ["HudHud", "HudHud loose 100g", "100g", "Loose"],
  ["HudHud", "HudHud loose 30g", "30g", "Loose"],
  ["Alghazalten", "Alghazalten 25 Tbags", "25 Tbags", "Teabag"],
  ["Alghazalten", "Alghazalten 100 Tbags", "100 Tbags", "Teabag"],
  ["Green Tea", "Cofftea Green Tea 25 Tbags", "25 Tbags", "Teabag"],
  ["Mint Green Tea", "Cofftea Mint Green Tea 25 Tbags", "25 Tbags", "Teabag"],
  ["Hibiscus", "Cofftea Hibiscus 25 Tbags", "25 Tbags", "Teabag"],
  ["Mint Flavor", "Cofftea Mint Flavor 25 Tbags", "25 Tbags", "Teabag"],
  ["Cardamom", "Cofftea Cardamom 25 Tbags", "25 Tbags", "Teabag"],
  ["Cinnamon", "Cofftea Cinnamon 25 Tbags", "25 Tbags", "Teabag"],
  ["Kharaz", "Cofftea Kharaz loose 100g", "100g", "Loose"],
  ["Kharaz", "Cofftea Kharaz loose 250g", "250g", "Loose"],
  ["Kharaz", "Cofftea Kharaz loose 500g", "500g", "Loose"],
  ["Promo", "Kharaz 250g + Mug (Promo)", "250g", "Promo"],
].map((s, i) => ({ id: i + 1, brand: s[0], name: s[1], pack: s[2], type: s[3] }));

const DISTRIBUTORS = [
  { id: "D1", name: { en: "Nile Delta Trading", ar: "تجارة دلتا النيل" }, channel: "wholesale",
    area: { en: "Greater Cairo", ar: "القاهرة الكبرى" }, wa: ["+20 100 111 2233", "+20 100 111 9080"],
    cover: 4, credit: 3500000, target: 4200000, tier: "Gold", lead: 3, moq: 240, freq: "weekly", attain: 0.94 },
  { id: "D2", name: { en: "Upper Egypt Distributors", ar: "موزعو صعيد مصر" }, channel: "wholesale",
    area: { en: "Assiut · Sohag", ar: "أسيوط · سوهاج" }, wa: ["+20 122 445 6677"],
    cover: 5, credit: 2200000, target: 2600000, tier: "Silver", lead: 5, moq: 180, freq: "biweekly", attain: 0.81 },
  { id: "D3", name: { en: "Alexandria Coastal Co.", ar: "شركة الإسكندرية الساحلية" }, channel: "wholesale",
    area: { en: "Alexandria · North Coast", ar: "الإسكندرية · الساحل" }, wa: ["+20 111 234 5566"],
    cover: 4, credit: 2800000, target: 3100000, tier: "Gold", lead: 4, moq: 200, freq: "weekly", attain: 1.03 },
  { id: "D4", name: { en: "Canal Zone Supply", ar: "إمداد منطقة القناة" }, channel: "wholesale",
    area: { en: "Suez · Ismailia · Port Said", ar: "السويس · الإسماعيلية · بورسعيد" }, wa: ["+20 109 776 5544"],
    cover: 5, credit: 1600000, target: 1900000, tier: "Bronze", lead: 5, moq: 150, freq: "biweekly", attain: 0.72 },
  { id: "D5", name: { en: "Delta West Distribution", ar: "توزيع غرب الدلتا" }, channel: "wholesale",
    area: { en: "Tanta · Mansoura", ar: "طنطا · المنصورة" }, wa: ["+20 128 990 1122"],
    cover: 4, credit: 2400000, target: 2700000, tier: "Silver", lead: 4, moq: 180, freq: "weekly", attain: 0.88 },
  { id: "SIG", name: { en: "Signature (Key Account)", ar: "سيجنتشر (الحسابات الكبرى)" }, channel: "keyaccount",
    area: { en: "National · Modern Trade", ar: "وطني · التجارة الحديثة" }, wa: ["+20 102 555 0001", "+20 102 555 0002"],
    cover: 3, credit: 9000000, target: 11500000, tier: "Platinum", lead: 2, moq: 600, freq: "weekly", attain: 0.97,
    banners: ["Carrefour", "Lulu", "Spinneys", "HyperOne", "Fathalla"] },
  { id: "ECM", name: { en: "E-commerce (Direct)", ar: "التجارة الإلكترونية (مباشر)" }, channel: "ecom",
    area: { en: "Talabat Mart · Amazon", ar: "طلبات مارت · أمازون" }, wa: ["+20 106 333 7788"],
    cover: 2, credit: 0, target: 2900000, tier: "—", lead: 2, moq: 0, freq: "weekly", attain: 1.11, direct: true },
];

const CH_LABEL = {
  wholesale: { en: "Wholesale", ar: "جملة" },
  keyaccount: { en: "Key Account", ar: "حسابات كبرى" },
  ecom: { en: "E-commerce", ar: "إلكتروني" },
};

/* deterministic pseudo-random so charts/tables stay stable */
const seed = (a, b) => {
  let x = Math.sin((a * 928371 + b * 1733 + 7) ) * 10000;
  return x - Math.floor(x);
};
// stable per-distributor hash so D1..D5 etc. each get distinct figures
const dhash = (id) => id.split("").reduce((a, c, i) => a + c.charCodeAt(0) * (i + 3), 11);

const fmtEGP = (n) => "EGP " + Math.round(n).toLocaleString("en-US");
const fmtEGPar = (n) => Math.round(n).toLocaleString("en-US") + " ج.م";
const money = (n, lang) => (lang === "ar" ? fmtEGPar(n) : fmtEGP(n));

/* ---------- small UI atoms ---------- */
const Card = ({ children, style, pad = 18 }) => (
  <div style={{ background: C.white, border: `1px solid ${C.line}`, borderRadius: 16, padding: pad,
    boxShadow: "0 1px 2px rgba(20,40,30,.04)", ...style }}>{children}</div>
);

const Badge = ({ tone = "green", children }) => {
  const map = {
    green: [C.greenSoft, C.green], maroon: [C.maroonSoft, C.maroon],
    amber: [C.amberSoft, C.amber], red: ["#FBEAEA", C.red], gray: ["#EEF2EF", C.sub],
  };
  const [bg, fg] = map[tone] || map.green;
  return <span style={{ background: bg, color: fg, fontSize: 11.5, fontWeight: 700, padding: "3px 9px",
    borderRadius: 999, whiteSpace: "nowrap", letterSpacing: ".2px" }}>{children}</span>;
};

const Kpi = ({ label, value, delta, tone = "green", icon }) => (
  <Card pad={16} style={{ flex: 1, minWidth: 0 }}>
    <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
      <span style={{ width: 30, height: 30, borderRadius: 9, background: C.greenSoft, color: C.green,
        display: "grid", placeItems: "center", fontSize: 15 }}>{icon}</span>
      <span style={{ fontSize: 12.5, color: C.sub, fontWeight: 600 }}>{label}</span>
    </div>
    <div style={{ fontSize: 23, fontWeight: 800, color: C.ink, lineHeight: 1.1 }}>{value}</div>
    {delta && <div style={{ marginTop: 6 }}><Badge tone={tone}>{delta}</Badge></div>}
  </Card>
);

const Section = ({ title, right, children }) => (
  <div>
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
      <h3 style={{ margin: 0, fontSize: 15, fontWeight: 800, color: C.ink }}>{title}</h3>
      {right}
    </div>
    {children}
  </div>
);

/* ---------- Logo (SVG recreation of the Cofftea bean + leaf) ---------- */
const Logo = ({ size = 34 }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" aria-label="Cofftea">
    <path d="M50 8 C26 8 12 26 12 50 C12 74 26 92 50 92 C74 92 88 74 88 50 C88 26 74 8 50 8 Z"
      fill={C.maroon} />
    <path d="M50 16 C30 16 19 31 19 50 C19 69 30 84 50 84 C70 84 81 69 81 50 C81 31 70 16 50 16 Z"
      fill="none" stroke={C.white} strokeWidth="2.5" opacity=".55" />
    <path d="M50 22 C50 40 50 58 50 78" stroke={C.white} strokeWidth="3" fill="none" opacity=".55" />
    <path d="M50 60 C50 44 58 30 74 26 C72 44 64 58 50 60 Z" fill={C.green} />
    <path d="M50 64 C50 50 42 38 28 34 C30 50 38 62 50 64 Z" fill={C.greenMid} />
  </svg>
);

/* ============================ TAB VIEWS ============================ */

function Dashboard({ lang }) {
  const t = (k) => STR.common[k][lang];
  const weeks = Array.from({ length: 12 }, (_, i) => {
    const w = `W${i + 1}`;
    const base = 38000 + i * 1600 + (seed(i, 3) - 0.5) * 9000;
    return {
      w,
      wholesale: Math.round(base * 0.46),
      keyaccount: Math.round(base * 0.40),
      ecom: Math.round(base * 0.14),
      total: Math.round(base),
      forecast: Math.round(base * (1 + (seed(i, 9) - 0.5) * 0.12)),
    };
  });
  const oosByDist = DISTRIBUTORS.map((d) => ({
    name: d.id, high: Math.round(2 + seed(1, d.id.length) * 5),
    med: Math.round(3 + seed(2, d.id.length) * 5),
  }));
  const movers = SKUS.slice(0, 6).map((s, i) => ({
    name: s.name.replace("Cofftea ", ""), v: Math.round(5200 - i * 540 + seed(i, 11) * 600),
  }));

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
      <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
        <Kpi icon="📈" label={STR.kpi.selloutMtd[lang]} value={money(8420000, lang)} delta="+11.4% MoM" />
        <Kpi icon="🧾" label={STR.kpi.openOrders[lang]} value={money(3160000, lang)} delta={lang==="ar"?"٤٢ طلب":"42 orders"} tone="gray" />
        <Kpi icon="⚠️" label={STR.kpi.oosRisk[lang]} value="17" delta={lang==="ar"?"٥ حرجة":"5 critical"} tone="red" />
        <Kpi icon="💳" label={STR.kpi.creditFlags[lang]} value="3" delta={lang==="ar"?"يحتاج مالية":"finance action"} tone="maroon" />
        <Kpi icon="🎯" label={STR.kpi.target[lang]} value="92%" delta="+4 pts" />
        <Kpi icon="🔮" label={STR.kpi.forecastNext[lang]} value={money(9180000, lang)} delta="±6% band" tone="gray" />
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1.6fr 1fr", gap: 18 }}>
        <Card>
          <Section title={t("selloutTrend")} right={<Badge>{t("fcstVsActual")}</Badge>}>
            <ResponsiveContainer width="100%" height={230}>
              <ComposedChart data={weeks} margin={{ top: 6, right: 8, left: -10, bottom: 0 }}>
                <CartesianGrid stroke={C.line} vertical={false} />
                <XAxis dataKey="w" tick={{ fontSize: 11, fill: C.faint }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: C.faint }} axisLine={false} tickLine={false} />
                <Tooltip />
                <Bar dataKey="total" name="Actual" fill={C.greenSoft} radius={[5,5,0,0]} barSize={18} />
                <Line dataKey="forecast" name="Forecast" stroke={C.maroon} strokeWidth={2.4} dot={false} strokeDasharray="5 4" />
              </ComposedChart>
            </ResponsiveContainer>
          </Section>
        </Card>
        <Card>
          <Section title={t("byChannel")}>
            <ResponsiveContainer width="100%" height={230}>
              <AreaChart data={weeks} margin={{ top: 6, right: 8, left: -10, bottom: 0 }}>
                <defs>
                  <linearGradient id="g1" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={C.green} stopOpacity={.5} />
                    <stop offset="100%" stopColor={C.green} stopOpacity={.04} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke={C.line} vertical={false} />
                <XAxis dataKey="w" tick={{ fontSize: 11, fill: C.faint }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: C.faint }} axisLine={false} tickLine={false} />
                <Tooltip />
                <Area dataKey="wholesale" stackId="1" stroke={C.green} fill="url(#g1)" />
                <Area dataKey="keyaccount" stackId="1" stroke={C.greenMid} fill={C.greenSoft} />
                <Area dataKey="ecom" stackId="1" stroke={C.maroon} fill={C.maroonSoft} />
              </AreaChart>
            </ResponsiveContainer>
          </Section>
        </Card>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 18 }}>
        <Card>
          <Section title={t("oosByDist")}>
            <ResponsiveContainer width="100%" height={190}>
              <BarChart data={oosByDist} margin={{ top: 6, right: 8, left: -18, bottom: 0 }}>
                <CartesianGrid stroke={C.line} vertical={false} />
                <XAxis dataKey="name" tick={{ fontSize: 10.5, fill: C.faint }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: C.faint }} axisLine={false} tickLine={false} />
                <Tooltip />
                <Bar dataKey="high" stackId="a" fill={C.maroon} radius={[4,4,0,0]} barSize={20} name="High" />
                <Bar dataKey="med" stackId="a" fill={C.amber} barSize={20} name="Medium" />
              </BarChart>
            </ResponsiveContainer>
          </Section>
        </Card>
        <Card>
          <Section title={t("topMovers")}>
            <div style={{ display: "flex", flexDirection: "column", gap: 9, marginTop: 4 }}>
              {movers.map((m, i) => (
                <div key={i}>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, marginBottom: 3 }}>
                    <span style={{ color: C.ink, fontWeight: 600 }}>{m.name}</span>
                    <span style={{ color: C.sub }}>{m.v.toLocaleString()} {t("units")}</span>
                  </div>
                  <div style={{ height: 7, background: C.greenSofter, borderRadius: 9 }}>
                    <div style={{ width: `${(m.v / 5400) * 100}%`, height: "100%", background: C.green, borderRadius: 9 }} />
                  </div>
                </div>
              ))}
            </div>
          </Section>
        </Card>
        <Card>
          <Section title={t("alerts")}>
            <div style={{ display: "flex", flexDirection: "column", gap: 10, marginTop: 2 }}>
              <AlertRow tone="red" lang={lang}
                en="Tumsah 100g — D4 projected stock-out in 4 days"
                ar="تمساح ١٠٠جم — نفاد متوقع لدى D4 خلال ٤ أيام" />
              <AlertRow tone="maroon" lang={lang}
                en="Signature predicted order exceeds credit limit by EGP 0.8M"
                ar="طلب سيجنتشر المتوقع يتجاوز حد الائتمان بـ ٠٫٨ مليون" />
              <AlertRow tone="amber" lang={lang}
                en="D2 sell-out −18% vs ATL window — investigate Upper Egypt"
                ar="انخفاض سحب D2 بنسبة ١٨٪ خلال حملة ATL — مراجعة الصعيد" />
              <AlertRow tone="green" lang={lang}
                en="Hibiscus 25 Tbags overselling in Alexandria during BTL"
                ar="ارتفاع سحب الكركديه في الإسكندرية خلال تنشيط BTL" />
            </div>
          </Section>
        </Card>
      </div>
    </div>
  );
}

const AlertRow = ({ tone, en, ar, lang }) => (
  <div style={{ display: "flex", gap: 9, alignItems: "flex-start" }}>
    <span style={{ width: 8, height: 8, borderRadius: 99, marginTop: 5,
      background: tone === "red" ? C.red : tone === "maroon" ? C.maroon : tone === "amber" ? C.amber : C.green }} />
    <span style={{ fontSize: 12.5, color: C.ink, lineHeight: 1.4 }}>{lang === "ar" ? ar : en}</span>
  </div>
);

function Distributors({ lang, onOpen }) {
  const t = (k) => STR.common[k][lang];
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(330px, 1fr))", gap: 16 }}>
      {DISTRIBUTORS.map((d) => (
        <Card key={d.id} style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 8 }}>
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <span style={{ width: 34, height: 34, borderRadius: 10, background: C.green, color: "#fff",
                  display: "grid", placeItems: "center", fontWeight: 800, fontSize: 13 }}>{d.id}</span>
                <div>
                  <div style={{ fontWeight: 800, fontSize: 14, color: C.ink }}>{d.name[lang]}</div>
                  <div style={{ fontSize: 11.5, color: C.faint }}>{d.area[lang]}</div>
                </div>
              </div>
            </div>
            <Badge tone={d.channel === "keyaccount" ? "maroon" : d.channel === "ecom" ? "amber" : "green"}>
              {CH_LABEL[d.channel][lang]}
            </Badge>
          </div>

          {d.banners && (
            <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
              {d.banners.map((b) => (
                <span key={b} style={{ fontSize: 10.5, background: C.greenSofter, color: C.sub,
                  padding: "2px 8px", borderRadius: 6, fontWeight: 600 }}>{b}</span>
              ))}
            </div>
          )}

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, fontSize: 12 }}>
            <Field k={t("salesTarget")} v={money(d.target, lang)} />
            <Field k={t("creditLimit")} v={d.direct ? "—" : money(d.credit, lang)} />
            <Field k={t("contractCover")} v={`${d.cover} ${lang==="ar"?"أسابيع":"wks"}`} />
            <Field k={t("tier")} v={d.tier} />
            <Field k={t("leadTime")} v={`${d.lead} ${t("days")}`} />
            <Field k={t("moq")} v={d.moq ? `${d.moq} ${lang==="ar"?"ك":"cs"}` : "—"} />
            <Field k={t("freq")} v={d.freq === "weekly" ? t("weekly") : t("biweekly")} />
            <Field k={t("waNumbers")} v={`${d.wa.length} ${lang==="ar"?"خط":"lines"}`} />
          </div>

          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between",
            borderTop: `1px solid ${C.line}`, paddingTop: 10 }}>
            <span style={{ fontSize: 11.5, color: C.sub }}>📱 {d.wa[0]}</span>
            <span style={{ fontSize: 12, fontWeight: 700, color: d.attain >= 0.95 ? C.green : d.attain >= 0.8 ? C.amber : C.red }}>
              {Math.round(d.attain * 100)}% {STR.kpi.target[lang]}
            </span>
          </div>
        </Card>
      ))}
    </div>
  );
}
const Field = ({ k, v }) => (
  <div><div style={{ color: C.faint, fontSize: 10.5, marginBottom: 1 }}>{k}</div>
    <div style={{ color: C.ink, fontWeight: 700 }}>{v}</div></div>
);

function Inventory({ lang }) {
  const t = (k) => STR.common[k][lang];
  const [dist, setDist] = useState("D1");
  const d = DISTRIBUTORS.find((x) => x.id === dist);
  const rows = SKUS.slice(0, 14).map((s) => {
    const dh = dhash(dist);
    const onHand = Math.round(120 + seed(s.id, dh) * 900);
    const weekly = Math.round(40 + seed(s.id + 97, dh) * 220);
    const cover = +(onHand / weekly).toFixed(1);
    const ratio = cover / d.cover;
    const risk = ratio < 0.55 ? "critical" : ratio < 0.9 ? "high" : ratio < 1.25 ? "med" : "low";
    return { s, onHand, cover, risk };
  });
  const toneOf = (r) => r === "critical" ? "red" : r === "high" ? "maroon" : r === "med" ? "amber" : "green";

  return (
    <Card>
      <Section
        title={`${t("weeksCover")} — ${d.name[lang]}`}
        right={
          <select value={dist} onChange={(e) => setDist(e.target.value)}
            style={selectStyle}>
            {DISTRIBUTORS.map((x) => <option key={x.id} value={x.id}>{x.id} · {x.name[lang]}</option>)}
          </select>
        }>
        <div style={{ overflowX: "auto" }}>
          <table style={tableStyle}>
            <thead><tr>
              <Th>{t("sku")}</Th><Th right>{t("onHand")}</Th><Th right>{t("weeksCover")}</Th>
              <Th right>{t("target2")}</Th><Th>{t("risk")}</Th>
            </tr></thead>
            <tbody>
              {rows.map(({ s, onHand, cover, risk }) => (
                <tr key={s.id} style={{ borderTop: `1px solid ${C.line}` }}>
                  <Td><div style={{ fontWeight: 600, color: C.ink }}>{s.name.replace("Cofftea ", "")}</div>
                    <div style={{ fontSize: 11, color: C.faint }}>{s.brand} · {s.pack}</div></Td>
                  <Td right>{onHand.toLocaleString()}</Td>
                  <Td right><span style={{ fontWeight: 700, color: toneOf(risk) === "green" ? C.green : C.maroon }}>{cover}</span></Td>
                  <Td right>{d.cover}.0</Td>
                  <Td><Badge tone={toneOf(risk)}>{t(risk)}</Badge></Td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div style={{ marginTop: 12, fontSize: 11.5, color: C.faint }}>
          {lang === "ar"
            ? "المخاطرة محسوبة كنسبة أسابيع التغطية الفعلية إلى التغطية التعاقدية، مع مراعاة مدة التوريد."
            : "Risk = actual weeks-of-cover ÷ contractual cover, adjusted for the distributor lead time."}
        </div>
      </Section>
    </Card>
  );
}

function Sellout({ lang }) {
  const t = (k) => STR.common[k][lang];
  const data = Array.from({ length: 12 }, (_, i) => {
    const atl = i >= 3 && i <= 6;   // ATL window
    const btl = i >= 8 && i <= 9;   // BTL window
    let base = 30000 + i * 900 + (seed(i, 5) - 0.5) * 5000;
    if (atl) base *= 1.22;
    if (btl) base *= 1.15;
    return { w: `W${i + 1}`, sellout: Math.round(base), atl, btl };
  });
  const byArea = DISTRIBUTORS.filter(d => d.channel === "wholesale").map((d) => ({
    name: d.area[lang].split(" ")[0], v: Math.round(9000 + seed(2, d.id.charCodeAt(1)) * 12000),
  }));

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
      <Card>
        <Section title={t("selloutTrend")} right={
          <div style={{ display: "flex", gap: 8 }}>
            <Badge tone="green">{t("atl")}</Badge><Badge tone="maroon">{t("btl")}</Badge>
          </div>}>
          <ResponsiveContainer width="100%" height={250}>
            <ComposedChart data={data} margin={{ top: 8, right: 10, left: -10, bottom: 0 }}>
              <CartesianGrid stroke={C.line} vertical={false} />
              <XAxis dataKey="w" tick={{ fontSize: 11, fill: C.faint }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: C.faint }} axisLine={false} tickLine={false} />
              <Tooltip />
              <Bar dataKey="sellout" radius={[5,5,0,0]} barSize={22}>
                {data.map((e, i) => (
                  <Cell key={i} fill={e.atl ? C.green : e.btl ? C.maroon : C.greenSoft}
                    stroke={e.atl || e.btl ? "none" : C.line} />
                ))}
              </Bar>
              <Line dataKey="sellout" stroke={C.greenMid} strokeWidth={2} dot={false} />
            </ComposedChart>
          </ResponsiveContainer>
          <div style={{ marginTop: 8, fontSize: 12, color: C.sub }}>
            {lang === "ar"
              ? "ارتفع السحب بنسبة ٢٢٪ خلال نافذة حملة ATL (الأسابيع ٤–٧) و١٥٪ خلال تنشيط BTL (الأسبوعان ٩–١٠)."
              : "Sell-out rose +22% during the ATL window (W4–W7) and +15% during BTL activation (W9–W10)."}
          </div>
        </Section>
      </Card>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18 }}>
        <Card>
          <Section title={lang==="ar"?"السحب حسب المنطقة":"Sell-out by Area"}>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={byArea} layout="vertical" margin={{ top: 4, right: 14, left: 10, bottom: 0 }}>
                <CartesianGrid stroke={C.line} horizontal={false} />
                <XAxis type="number" tick={{ fontSize: 11, fill: C.faint }} axisLine={false} tickLine={false} />
                <YAxis type="category" dataKey="name" tick={{ fontSize: 11, fill: C.ink }} axisLine={false} tickLine={false} width={80} />
                <Tooltip />
                <Bar dataKey="v" fill={C.green} radius={[0,5,5,0]} barSize={16} />
              </BarChart>
            </ResponsiveContainer>
          </Section>
        </Card>
        <Card>
          <Section title={lang==="ar"?"السحب حسب نقطة البيع (سيجنتشر)":"Drop-point Sell-out (Signature)"}>
            <div style={{ display: "flex", flexDirection: "column", gap: 10, marginTop: 4 }}>
              {["Carrefour","Lulu","Spinneys","HyperOne","Fathalla"].map((b, i) => {
                const v = Math.round(95 - i * 9 + seed(i, 4) * 8);
                return (
                  <div key={b}>
                    <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, marginBottom: 3 }}>
                      <span style={{ color: C.ink, fontWeight: 600 }}>{b}</span>
                      <span style={{ color: C.sub }}>{v}% {lang==="ar"?"معدل البيع":"sell-through"}</span>
                    </div>
                    <div style={{ height: 8, background: C.greenSofter, borderRadius: 9 }}>
                      <div style={{ width: `${v}%`, height: "100%", background: i < 2 ? C.green : C.greenMid, borderRadius: 9 }} />
                    </div>
                  </div>
                );
              })}
            </div>
          </Section>
        </Card>
      </div>
    </div>
  );
}

function Orders({ lang }) {
  const t = (k) => STR.common[k][lang];
  const orders = [
    { id: "PO-4821", d: "D4", sku: "Tumsah 100g", val: 186000, age: 2, pr: "critical",
      r: { en: "Stock-out in 4 days · below contract cover", ar: "نفاد خلال ٤ أيام · أقل من التغطية" } },
    { id: "PO-4810", d: "SIG", sku: "Mixed · 12 SKUs", val: 1240000, age: 1, pr: "high",
      r: { en: "Carrefour end-cap promo starts Thu", ar: "عرض كارفور يبدأ الخميس" } },
    { id: "PO-4799", d: "D1", sku: "Alghazalten 450g", val: 312000, age: 3, pr: "high",
      r: { en: "Sell-out spike during ATL window", ar: "ارتفاع السحب خلال حملة ATL" } },
    { id: "PO-4790", d: "ECM", sku: "Green Tea 25Tb", val: 88000, age: 1, pr: "med",
      r: { en: "Talabat Mart replenishment cycle", ar: "دورة تجديد طلبات مارت" } },
    { id: "PO-4781", d: "D3", sku: "Hibiscus 25Tb", val: 142000, age: 4, pr: "med",
      r: { en: "BTL activation in Alexandria", ar: "تنشيط BTL في الإسكندرية" } },
    { id: "PO-4770", d: "D2", sku: "Razaz 100g", val: 96000, age: 6, pr: "low",
      r: { en: "Routine top-up · cover healthy", ar: "تجديد روتيني · التغطية جيدة" } },
  ];
  const tone = (p) => p === "critical" ? "red" : p === "high" ? "maroon" : p === "med" ? "amber" : "green";
  return (
    <Card>
      <Section title={STR.nav.orders[lang]} right={<Badge tone="red">{lang==="ar"?"١ حرج · ٢ مرتفع":"1 critical · 2 high"}</Badge>}>
        <div style={{ overflowX: "auto" }}>
          <table style={tableStyle}>
            <thead><tr>
              <Th>{t("priority")}</Th><Th>PO</Th><Th>{t("distributor")}</Th><Th>{t("sku")}</Th>
              <Th right>{t("value")}</Th><Th right>{t("age")}</Th><Th>{t("reason")}</Th><Th></Th>
            </tr></thead>
            <tbody>
              {orders.map((o) => (
                <tr key={o.id} style={{ borderTop: `1px solid ${C.line}` }}>
                  <Td><Badge tone={tone(o.pr)}>{t(o.pr)}</Badge></Td>
                  <Td><span style={{ fontWeight: 700, color: C.ink }}>{o.id}</span></Td>
                  <Td>{o.d}</Td>
                  <Td>{o.sku}</Td>
                  <Td right>{money(o.val, lang)}</Td>
                  <Td right>{o.age} {t("days")}</Td>
                  <Td><span style={{ fontSize: 11.5, color: C.sub }}>{o.r[lang]}</span></Td>
                  <Td>
                    <div style={{ display: "flex", gap: 6 }}>
                      <button style={btnPrimary}>{t("approve")}</button>
                      <button style={btnGhost}>{t("hold")}</button>
                    </div>
                  </Td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>
    </Card>
  );
}

function Forecast({ lang }) {
  const t = (k) => STR.common[k][lang];
  const data = DISTRIBUTORS.filter(d => !d.direct || d.id === "ECM").map((d) => {
    const predicted = Math.round(d.target * (0.22 + seed(3, dhash(d.id)) * 0.1));
    const contract = Math.round(predicted * (0.9 + seed(4, dhash(d.id)) * 0.2));
    return { name: d.id, predicted, contract };
  });
  const weeks = Array.from({ length: 8 }, (_, i) => ({
    w: i < 4 ? `W${i+1}` : `W${i+1}*`,
    actual: i < 4 ? Math.round(42000 + i * 1500 + seed(i,2)*4000) : null,
    forecast: Math.round(43000 + i * 1700 + seed(i,7)*3000),
    low: Math.round((43000 + i * 1700) * 0.92),
    high: Math.round((43000 + i * 1700) * 1.08),
  }));
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
      <Card>
        <Section title={lang==="ar"?"مولّد التوقعات — السحب + التسويق":"Forecast Generator — sell-out + marketing"}
          right={<Badge>{lang==="ar"?"يشمل ATL/BTL والعروض":"includes ATL/BTL + promo"}</Badge>}>
          <ResponsiveContainer width="100%" height={240}>
            <ComposedChart data={weeks} margin={{ top: 8, right: 10, left: -10, bottom: 0 }}>
              <defs>
                <linearGradient id="band" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={C.green} stopOpacity={.18} />
                  <stop offset="100%" stopColor={C.green} stopOpacity={.02} />
                </linearGradient>
              </defs>
              <CartesianGrid stroke={C.line} vertical={false} />
              <XAxis dataKey="w" tick={{ fontSize: 11, fill: C.faint }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: C.faint }} axisLine={false} tickLine={false} />
              <Tooltip />
              <ReferenceLine x="W4*" stroke={C.maroon} strokeDasharray="4 4" />
              <Area dataKey="high" stroke="none" fill="url(#band)" />
              <Area dataKey="low" stroke="none" fill="#fff" />
              <Line dataKey="actual" stroke={C.green} strokeWidth={2.6} dot={{ r: 3 }} name="Actual" />
              <Line dataKey="forecast" stroke={C.maroon} strokeWidth={2.2} strokeDasharray="5 4" dot={false} name="Forecast" />
            </ComposedChart>
          </ResponsiveContainer>
          <div style={{ fontSize: 11.5, color: C.faint, marginTop: 6 }}>
            {lang === "ar" ? "* أسابيع متوقعة · النطاق الأخضر = فاصل ثقة ٩٢–١٠٨٪" : "* forecast weeks · green band = 92–108% confidence interval"}
          </div>
        </Section>
      </Card>
      <Card>
        <Section title={lang==="ar"?"الطلبات المتوقعة مقابل التغطية التعاقدية":"Predicted Orders vs Contractual Cover"}>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={data} margin={{ top: 8, right: 10, left: -10, bottom: 0 }}>
              <CartesianGrid stroke={C.line} vertical={false} />
              <XAxis dataKey="name" tick={{ fontSize: 11, fill: C.faint }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: C.faint }} axisLine={false} tickLine={false} />
              <Tooltip />
              <Legend wrapperStyle={{ fontSize: 12 }} />
              <Bar dataKey="contract" name={t("contractCover")} fill={C.greenSoft} radius={[4,4,0,0]} barSize={18} />
              <Bar dataKey="predicted" name={t("predicted")} fill={C.green} radius={[4,4,0,0]} barSize={18} />
            </BarChart>
          </ResponsiveContainer>
        </Section>
      </Card>
    </div>
  );
}

function Credit({ lang }) {
  const t = (k) => STR.common[k][lang];
  const rows = DISTRIBUTORS.filter(d => !d.direct).map((d) => {
    const exposure = Math.round(d.credit * (0.5 + seed(5, dhash(d.id)) * 0.4));
    const predicted = Math.round(d.target * (0.22 + seed(6, dhash(d.id)) * 0.12));
    const projected = exposure + predicted;
    const util = projected / d.credit;
    return { d, exposure, predicted, projected, util, flag: util > 1 };
  });
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
      <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
        <Kpi icon="💳" label={STR.kpi.creditFlags[lang]} value={String(rows.filter(r=>r.flag).length)} delta={lang==="ar"?"تتجاوز الحد":"over limit"} tone="red" />
        <Kpi icon="🏦" label={lang==="ar"?"إجمالي حدود الائتمان":"Total Credit Limit"} value={money(rows.reduce((a,r)=>a+r.d.credit,0), lang)} tone="gray" />
        <Kpi icon="📊" label={lang==="ar"?"متوسط الاستخدام":"Avg Utilisation"} value={`${Math.round(rows.reduce((a,r)=>a+r.util,0)/rows.length*100)}%`} />
      </div>
      <Card>
        <Section title={lang==="ar"?"التعرض المتوقع مقابل حد الائتمان":"Projected Exposure vs Credit Limit"}
          right={<Badge tone="maroon">{lang==="ar"?"تُحل مع المالية":"resolve with Finance"}</Badge>}>
          <div style={{ overflowX: "auto" }}>
            <table style={tableStyle}>
              <thead><tr>
                <Th>{t("distributor")}</Th><Th right>{t("creditLimit")}</Th><Th right>{t("exposure")}</Th>
                <Th right>{t("predicted")}</Th><Th>{t("util")}</Th><Th>{t("status")}</Th>
              </tr></thead>
              <tbody>
                {rows.map(({ d, exposure, predicted, util, flag }) => (
                  <tr key={d.id} style={{ borderTop: `1px solid ${C.line}` }}>
                    <Td><span style={{ fontWeight: 600 }}>{d.id}</span> <span style={{ color: C.faint, fontSize: 11.5 }}>{d.name[lang]}</span></Td>
                    <Td right>{money(d.credit, lang)}</Td>
                    <Td right>{money(exposure, lang)}</Td>
                    <Td right>{money(predicted, lang)}</Td>
                    <Td>
                      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                        <div style={{ width: 80, height: 7, background: C.greenSofter, borderRadius: 9 }}>
                          <div style={{ width: `${Math.min(util*100,100)}%`, height: "100%",
                            background: flag ? C.red : util > 0.85 ? C.amber : C.green, borderRadius: 9 }} />
                        </div>
                        <span style={{ fontSize: 12, fontWeight: 700, color: flag ? C.red : C.ink }}>{Math.round(util*100)}%</span>
                      </div>
                    </Td>
                    <Td>{flag ? <Badge tone="red">{lang==="ar"?"خطر حجب":"block risk"}</Badge> : <Badge tone="green">OK</Badge>}</Td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div style={{ marginTop: 12, fontSize: 12, color: C.sub, background: C.maroonSoft, padding: "10px 12px", borderRadius: 10 }}>
            {lang === "ar"
              ? "الطلب المتوقع لسيجنتشر سيتجاوز حد الائتمان — يقترح النظام خطة سداد/تحصيل أو رفع مؤقت للحد قبل إطلاق الطلب."
              : "Signature's predicted order will exceed its credit limit — the system proposes a receipts/payment plan or a temporary limit uplift before the order is released."}
          </div>
        </Section>
      </Card>
    </div>
  );
}

function WhatsApp({ lang }) {
  const t = (k) => STR.common[k][lang];
  const feed = [
    { d: "D1", type: "invoicePhoto", conf: 0.97, status: "pushed",
      ex: { en: "Invoice #8842 · Alghazalten 450g ×60, Razaz 100g ×120", ar: "فاتورة #8842 · غزالتين ٤٥٠جم ×٦٠، رزاز ١٠٠جم ×١٢٠" } },
    { d: "SIG", type: "excelSheet", conf: 0.99, status: "pushed",
      ex: { en: "Stock count · 38 SKUs · Carrefour + Lulu DCs", ar: "جرد مخزون · ٣٨ صنف · مستودعات كارفور ولولو" } },
    { d: "D4", type: "paperScan", conf: 0.74, status: "review",
      ex: { en: "Handwritten count · Tumsah 100g qty unclear", ar: "جرد بخط اليد · كمية تمساح ١٠٠جم غير واضحة" } },
    { d: "D3", type: "freeText", conf: 0.91, status: "pushed",
      ex: { en: "“Hibiscus selling fast in Alex, send 200 more”", ar: "«الكركديه بينفد بسرعة في إسكندرية، ابعتوا ٢٠٠ كمان»" } },
    { d: "ECM", type: "excelSheet", conf: 0.96, status: "pushed",
      ex: { en: "Talabat Mart depletion report · 9 SKUs", ar: "تقرير استهلاك طلبات مارت · ٩ أصناف" } },
  ];
  const icon = { invoicePhoto: "🧾", excelSheet: "📊", paperScan: "📄", freeText: "💬" };
  return (
    <div style={{ display: "grid", gridTemplateColumns: "1.1fr 1fr", gap: 18 }}>
      <Card>
        <Section title={lang==="ar"?"التدفق: من واتساب إلى بيانات نظيفة":"Pipeline: WhatsApp → clean data"}>
          <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
            {[
              { n: "1", en: "Distributor sends invoice photo / Excel / paper / text", ar: "الموزع يرسل صورة فاتورة / إكسل / ورق / نص" },
              { n: "2", en: "Media type auto-detected & queued", ar: "اكتشاف نوع الملف وإدراجه في الطابور" },
              { n: "3", en: "LLM + OCR extract SKUs, quantities, dates", ar: "استخراج الأصناف والكميات والتواريخ عبر LLM + OCR" },
              { n: "4", en: "Mapped to Cofftea SKU master & validated", ar: "ربط بالبيانات الرئيسية والتحقق" },
              { n: "5", en: "Clean record pushed to dashboard + Sage ERP", ar: "إرسال السجل النظيف للوحة و Sage" },
            ].map((s, i, arr) => (
              <div key={s.n} style={{ display: "flex", gap: 12 }}>
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
                  <span style={{ width: 28, height: 28, borderRadius: 99, background: C.green, color: "#fff",
                    display: "grid", placeItems: "center", fontWeight: 800, fontSize: 12 }}>{s.n}</span>
                  {i < arr.length - 1 && <span style={{ width: 2, flex: 1, background: C.line, minHeight: 14 }} />}
                </div>
                <div style={{ paddingBottom: 16, fontSize: 13, color: C.ink, paddingTop: 3 }}>{lang==="ar"?s.ar:s.en}</div>
              </div>
            ))}
          </div>
        </Section>
      </Card>
      <Card>
        <Section title={lang==="ar"?"المدخلات الأخيرة":"Recent intake"}
          right={<Badge tone="green">{t("pushed")}</Badge>}>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {feed.map((f, i) => (
              <div key={i} style={{ border: `1px solid ${C.line}`, borderRadius: 12, padding: 11 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 5 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <span style={{ fontSize: 16 }}>{icon[f.type]}</span>
                    <span style={{ fontWeight: 700, fontSize: 12.5, color: C.ink }}>{f.d}</span>
                    <span style={{ fontSize: 11, color: C.faint }}>· {STR.common[f.type][lang]}</span>
                  </div>
                  <Badge tone={f.status === "pushed" ? "green" : "amber"}>
                    {f.status === "pushed" ? t("pushed") : t("review")}
                  </Badge>
                </div>
                <div style={{ fontSize: 12, color: C.sub, marginBottom: 6 }}>{f.ex[lang]}</div>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <span style={{ fontSize: 10.5, color: C.faint }}>{t("confidence")}</span>
                  <div style={{ flex: 1, height: 6, background: C.greenSofter, borderRadius: 9 }}>
                    <div style={{ width: `${f.conf*100}%`, height: "100%",
                      background: f.conf > 0.9 ? C.green : C.amber, borderRadius: 9 }} />
                  </div>
                  <span style={{ fontSize: 11, fontWeight: 700, color: C.ink }}>{Math.round(f.conf*100)}%</span>
                </div>
              </div>
            ))}
          </div>
        </Section>
      </Card>
    </div>
  );
}

function copilotAnswer(qRaw, lang) {
  const q = (qRaw || "").toLowerCase();
  const A = lang === "ar";
  const pick = (en, ar) => (A ? ar : en);
  const NL = "\n";
  const m = (n) => money(n, lang);
  const has = (...ks) => ks.some((k) => q.includes(k));

  const distAliases = {
    D1: ["d1"], D2: ["d2"], D3: ["d3"], D4: ["d4"], D5: ["d5"],
    SIG: ["signature", "sig", "key account", "سيجنتشر", "كبرى"],
    ECM: ["ecom", "e-commerce", "ecommerce", "talabat", "amazon", "إلكترون", "طلبات", "أمازون"],
  };
  let distId = null;
  for (const id in distAliases) if (distAliases[id].some((a) => q.includes(a))) { distId = id; break; }
  const D = distId ? DISTRIBUTORS.find((x) => x.id === distId) : null;

  const skuAliases = [
    ["Tumsah", ["tumsah", "تمساح"]], ["Hibiscus", ["hibiscus", "كركديه"]],
    ["Kharaz", ["kharaz", "خراز"]], ["Alghazalten", ["alghazalten", "ghazal", "غزالتين"]],
    ["Alshiroog", ["alshiroog", "shiroog", "شروق"]], ["Razaz", ["razaz", "رزاز"]],
    ["Al Kafatera", ["kafatera", "كافيتيرا"]], ["Algotia", ["algotia", "جوتية"]],
    ["HudHud", ["hudhud", "هدهد"]], ["Green Tea", ["green tea", "أخضر"]],
    ["Mint", ["mint", "نعناع"]], ["Cardamom", ["cardamom", "هيل"]], ["Cinnamon", ["cinnamon", "قرفة"]],
  ];
  let brand = null;
  for (const [b, al] of skuAliases) if (al.some((a) => q.includes(a))) { brand = b; break; }

  // inventory scan (mirrors Inventory view)
  const invRisks = [];
  DISTRIBUTORS.forEach((d) => {
    const dh = dhash(d.id);
    SKUS.slice(0, 14).forEach((s) => {
      const onHand = Math.round(120 + seed(s.id, dh) * 900);
      const weekly = Math.round(40 + seed(s.id + 97, dh) * 220);
      const cover = +(onHand / weekly).toFixed(1);
      const ratio = cover / d.cover;
      const risk = ratio < 0.55 ? "critical" : ratio < 0.9 ? "high" : ratio < 1.25 ? "med" : "low";
      if (risk === "critical" || risk === "high") invRisks.push({ d, s, cover, risk });
    });
  });
  invRisks.sort((a, b) => (a.risk === b.risk ? a.cover - b.cover : a.risk === "critical" ? -1 : 1));

  // credit scan (mirrors Credit view)
  const creditRows = DISTRIBUTORS.filter((d) => !d.direct).map((d) => {
    const dh = dhash(d.id);
    const exposure = Math.round(d.credit * (0.5 + seed(5, dh) * 0.4));
    const predicted = Math.round(d.target * (0.22 + seed(6, dh) * 0.12));
    const util = (exposure + predicted) / d.credit;
    return { d, exposure, predicted, util, flag: util > 1 };
  });

  const predOrder = (d) => Math.round(d.target * (0.22 + seed(3, dhash(d.id)) * 0.1));

  // STOCK-OUT / OOS
  if (has("stock", "oos", "out of stock", "cover", "risk", "نفاد", "مخزون", "تغطية", "خطر")) {
    let list = invRisks;
    if (D) list = list.filter((r) => r.d.id === D.id);
    if (brand) list = list.filter((r) => r.s.brand === brand || r.s.name.includes(brand));
    const crit = list.filter((r) => r.risk === "critical").length;
    const top = list.slice(0, 4).map((r) =>
      pick(`• ${r.s.name.replace("Cofftea ", "")} at ${r.d.id} — ${r.cover} wks cover (target ${r.d.cover})`,
           `• ${r.s.name.replace("Cofftea ", "")} لدى ${r.d.id} — ${r.cover} أسبوع تغطية (المستهدف ${r.d.cover})`)).join(NL);
    if (!list.length) return pick("No SKUs are at stock-out risk for that filter right now.", "لا توجد أصناف معرضة لخطر النفاد ضمن هذا الفلتر حاليًا.");
    return pick(
      `${list.length} SKU${list.length > 1 ? "s" : ""} are at stock-out risk${D ? ` for ${D.id}` : ""} (${crit} critical). Most urgent:${NL}${top}${NL}I can raise prioritised replenishment orders for the critical ones.`,
      `${list.length} صنف معرّض لخطر النفاد${D ? ` لدى ${D.id}` : ""} (${crit} حرج). الأكثر إلحاحًا:${NL}${top}${NL}يمكنني رفع أوامر تجديد ذات أولوية للأصناف الحرجة.`);
  }

  // CREDIT
  if (has("credit", "limit", "breach", "exposure", "block", "finance", "ائتمان", "حد", "تجاوز", "حجب", "مالية", "تعرض")) {
    if (D && !D.direct) {
      const r = creditRows.find((x) => x.d.id === D.id);
      return pick(
        `${D.id} (${D.name.en}) — credit limit ${m(D.credit)}, current exposure ${m(r.exposure)}, predicted next order ${m(r.predicted)} → ${Math.round(r.util * 100)}% utilisation. ${r.flag ? "This BREACHES the limit; recommend a receipts plan or temporary uplift before release." : "Within limit, no action needed."}`,
        `${D.id} (${D.name.ar}) — حد الائتمان ${m(D.credit)}، التعرض الحالي ${m(r.exposure)}، الطلب المتوقع ${m(r.predicted)} ← استخدام ${Math.round(r.util * 100)}٪. ${r.flag ? "هذا يتجاوز الحد؛ يُنصح بخطة تحصيل أو رفع مؤقت قبل الإطلاق." : "ضمن الحد، لا حاجة لإجراء."}`);
    }
    const flagged = creditRows.filter((r) => r.flag).sort((a, b) => b.util - a.util);
    if (!flagged.length) return pick("No distributor is projected to breach its credit limit this cycle.", "لا يوجد موزع متوقع تجاوزه لحد الائتمان هذه الدورة.");
    const lines = flagged.map((r) => pick(
      `• ${r.d.id} — ${Math.round(r.util * 100)}% of limit (over by ${m(r.exposure + r.predicted - r.d.credit)})`,
      `• ${r.d.id} — ${Math.round(r.util * 100)}٪ من الحد (بزيادة ${m(r.exposure + r.predicted - r.d.credit)})`)).join(NL);
    return pick(`${flagged.length} distributor(s) projected to breach the credit limit:${NL}${lines}${NL}These should be resolved with Finance before releasing orders.`,
      `${flagged.length} موزع متوقع تجاوزه لحد الائتمان:${NL}${lines}${NL}يجب حلّها مع المالية قبل إطلاق الطلبات.`);
  }

  // FORECAST
  if (has("forecast", "predict", "expected", "next 4", "next week", "upcoming", "توقع", "تنبؤ", "متوقع", "القادم")) {
    if (D) {
      const po = predOrder(D);
      return pick(
        `Predicted order for ${D.id} (${D.name.en}) over the next 4 weeks is ~${m(po)}, sized to hold its ${D.cover}-week contractual cover. Driven by sell-out history plus the active promotion / marketing calendar (±6% confidence band).`,
        `الطلب المتوقع لـ ${D.id} (${D.name.ar}) خلال الأسابيع الأربعة القادمة نحو ${m(po)}، بما يحافظ على تغطيته التعاقدية (${D.cover} أسابيع). مبني على تاريخ السحب وتقويم العروض والتسويق (نطاق ثقة ±٦٪).`);
    }
    const tot = DISTRIBUTORS.reduce((a, d) => a + predOrder(d), 0);
    const top = [...DISTRIBUTORS].sort((a, b) => predOrder(b) - predOrder(a)).slice(0, 3)
      .map((d) => `• ${d.id}: ${m(predOrder(d))}`).join(NL);
    return pick(`Consolidated predicted orders for the next 4 weeks total ~${m(tot)}. Largest:${NL}${top}${NL}Ask about a specific distributor for its SKU-level forecast.`,
      `إجمالي الطلبات المتوقعة للأسابيع الأربعة القادمة نحو ${m(tot)}. الأكبر:${NL}${top}${NL}اسأل عن موزع محدد للحصول على توقع على مستوى الصنف.`);
  }

  // SELL-OUT / ATL / BTL
  if (has("sell-out", "sellout", "sell out", "atl", "btl", "marketing", "campaign", "trend", "oversell", "سحب", "تسويق", "حملة", "اتجاه")) {
    if (brand === "Hibiscus") {
      return pick(
        "Hibiscus 25 Tbags sell-out rose ~15% during the BTL activation in Alexandria (weeks 9–10) — the strongest area response in the range. D3 (Alexandria Coastal) is the distributor to keep stocked.",
        "ارتفع سحب الكركديه (٢٥ فتلة) نحو ١٥٪ خلال تنشيط BTL في الإسكندرية (الأسبوعان ٩–١٠) — أقوى تجاوب إقليمي في التشكيلة. يُنصح بإبقاء D3 (الإسكندرية) ممتلئًا بالمخزون.");
    }
    return pick(
      "Sell-out tracks marketing closely: +22% during the ATL window (weeks 4–7) and +15% during BTL activation (weeks 9–10). D2 (Upper Egypt) under-performed the ATL window by ~18% and is worth investigating; Alexandria over-indexed on BTL.",
      "يرتبط السحب بالتسويق بشكل وثيق: +٢٢٪ خلال نافذة ATL (الأسابيع ٤–٧) و+١٥٪ خلال تنشيط BTL (الأسبوعان ٩–١٠). أداء D2 (الصعيد) أقل بنحو ١٨٪ خلال ATL ويستحق المراجعة؛ بينما تفوّقت الإسكندرية في BTL.");
  }

  // TARGET / ATTAINMENT
  if (has("target", "attain", "performance", "achiev", "مستهدف", "تحقيق", "أداء")) {
    const sorted = [...DISTRIBUTORS].sort((a, b) => b.attain - a.attain);
    const lines = sorted.map((d) => `• ${d.id}: ${Math.round(d.attain * 100)}%`).join(NL);
    const under = sorted.filter((d) => d.attain < 0.85).map((d) => d.id).join(", ");
    return pick(`Target attainment by distributor:${NL}${lines}${NL}${under ? `Below 85%: ${under} — focus accounts.` : "All distributors above 85%."}`,
      `تحقيق المستهدف حسب الموزع:${NL}${lines}${NL}${under ? `أقل من ٨٥٪: ${under} — حسابات تحتاج تركيزًا.` : "جميع الموزعين فوق ٨٥٪."}`);
  }

  // TOP MOVERS
  if (has("top", "best", "mover", "fastest", "selling", "الأكثر", "مبيع", "حركة", "أسرع")) {
    const movers = SKUS.slice(0, 6).map((s, i) => ({ n: s.name.replace("Cofftea ", ""), v: Math.round(5200 - i * 540 + seed(i, 11) * 600) }))
      .sort((a, b) => b.v - a.v);
    const lines = movers.slice(0, 5).map((mo) => `• ${mo.n}: ${mo.v.toLocaleString()} ${pick("units", "وحدة")}`).join(NL);
    return pick(`Top movers this month:${NL}${lines}`, `الأكثر حركة هذا الشهر:${NL}${lines}`);
  }

  // OPEN ORDERS / PRIORITY
  if (has("open order", "priority", "critical order", "release", "pending", "queue", "أولوية", "حرج", "الطلبات المفتوحة") ||
      (has("order", "طلب") && !has("forecast", "predict", "توقع", "تنبؤ"))) {
    return pick(
      "Open orders are prioritised by stock-out criticality. Right now PO-4821 (Tumsah 100g, D4) is critical — ~4 days of cover left. Next: PO-4810 (Signature, 12 SKUs, EGP 1.24M ahead of a Carrefour promo) and PO-4799 (Alghazalten 450g, D1) riding the ATL spike.",
      "تُرتَّب الطلبات المفتوحة حسب خطورة النفاد. حاليًا PO-4821 (تمساح ١٠٠جم، D4) حرج — تبقّى نحو ٤ أيام تغطية. يليه PO-4810 (سيجنتشر، ١٢ صنف، ١٫٢٤ مليون قبل عرض كارفور) ثم PO-4799 (غزالتين ٤٥٠جم، D1) مع ارتفاع ATL.");
  }

  // AI COST
  if (has("token", "ai cost", "ai spend", "budget", "spend", "توكن", "تكلفة الذكاء", "ميزانية")) {
    return pick(
      "AI budget: 84% consumed ($4,200 of $5,000). Biggest agent is WhatsApp OCR + extraction (~4.1M tokens), then the Copilot (~3.0M). At this run-rate a top-up is recommended before month-end to avoid interruption.",
      "ميزانية الذكاء: استُهلك ٨٤٪ (٤٢٠٠ من ٥٠٠٠ دولار). أكبر وكيل هو استخراج واتساب + OCR (نحو ٤٫١ مليون توكن) ثم المساعد (نحو ٣٫٠ مليون). يُنصح بإعادة الشحن قبل نهاية الشهر لتجنّب التوقف.");
  }

  // WHATSAPP INTAKE
  if (has("whatsapp", "intake", "invoice", "extract", "ocr", "واتساب", "فاتورة", "استخراج", "مدخلات")) {
    return pick(
      "Recent WhatsApp intake: 5 messages processed — 4 auto-pushed to Sage (invoice photo from D1, Excel counts from Signature & E-commerce, a free-text reorder from D3) and 1 low-confidence paper scan from D4 (handwritten Tumsah qty) sent to human review.",
      "آخر مدخلات واتساب: تمت معالجة ٥ رسائل — ٤ أُرسلت تلقائيًا إلى Sage (صورة فاتورة من D1، جرد إكسل من سيجنتشر والتجارة الإلكترونية، وطلب نصّي من D3) ورسالة ورقية واحدة منخفضة الثقة من D4 (كمية تمساح بخط اليد) أُحيلت للمراجعة.");
  }

  // DISTRIBUTOR PROFILE
  if (D) {
    const slaFreq = D.freq === "weekly" ? pick("weekly", "أسبوعي") : pick("bi-weekly", "كل أسبوعين");
    return pick(
      `${D.id} — ${D.name.en}. Channel: ${CH_LABEL[D.channel].en}, area: ${D.area.en}. Monthly target ${m(D.target)} (currently ${Math.round(D.attain * 100)}% attained). ${D.direct ? "Direct e-commerce, no credit line." : `Credit limit ${m(D.credit)}.`} Contractual cover ${D.cover} weeks; SLA ${D.lead}-day lead / ${slaFreq}. ${D.banners ? `Serves ${D.banners.join(", ")}.` : ""}`,
      `${D.id} — ${D.name.ar}. القناة: ${CH_LABEL[D.channel].ar}، المنطقة: ${D.area.ar}. المستهدف الشهري ${m(D.target)} (تحقيق ${Math.round(D.attain * 100)}٪ حاليًا). ${D.direct ? "تجارة إلكترونية مباشرة بدون حد ائتمان." : `حد الائتمان ${m(D.credit)}.`} التغطية التعاقدية ${D.cover} أسابيع؛ اتفاقية الخدمة ${D.lead} يوم توريد / ${slaFreq}. ${D.banners ? `يخدم ${D.banners.join("، ")}.` : ""}`);
  }

  // BRAND / SKU named
  if (brand) {
    const r = invRisks.find((x) => x.s.brand === brand || x.s.name.includes(brand));
    return pick(
      `${brand}: ${r ? `flagged at ${r.d.id} with ${r.cover} weeks of cover (${r.risk}).` : "healthy cover across distributors right now."} Ask about its sell-out, forecast, or which distributors carry stock-out risk.`,
      `${brand}: ${r ? `مُعلّم لدى ${r.d.id} بتغطية ${r.cover} أسبوع (${r.risk}).` : "تغطية جيدة لدى الموزعين حاليًا."} اسألني عن سحبه أو توقعاته أو الموزعين المعرضين للنفاد.`);
  }

  // HELP / FALLBACK
  const critN = invRisks.filter((r) => r.risk === "critical").length;
  const flagN = creditRows.filter((r) => r.flag).length;
  return pick(
    `I read the live demo data, so I can answer about: stock-out risk by SKU / distributor, credit-limit breaches, 4-week order forecasts, sell-out vs ATL/BTL, target attainment, top movers, open-order priority, WhatsApp intake and AI spend. Right now there are ${critN} critical stock-out${critN !== 1 ? "s" : ""} and ${flagN} credit flag${flagN !== 1 ? "s" : ""}. Try one of the suggestions below.`,
    `أقرأ بيانات العرض الحية، ويمكنني الإجابة عن: مخاطر النفاد حسب الصنف/الموزع، تجاوزات حد الائتمان، توقعات الطلبات لأربعة أسابيع، السحب مقابل ATL/BTL، تحقيق المستهدف، الأكثر حركة، أولوية الطلبات، مدخلات واتساب وتكلفة الذكاء. حاليًا يوجد ${critN} نفاد حرج و${flagN} تنبيه ائتماني. جرّب أحد الاقتراحات أدناه.`);
}

function Copilot({ lang }) {
  const t = (k) => STR.common[k][lang];
  const suggestions = lang === "ar"
    ? ["أي موزع معرض للنفاد هذا الأسبوع؟", "هل سيتجاوز أي موزع حد الائتمان؟", "توقّع طلبات D1 للأسابيع الأربعة", "قارن السحب مع حملات ATL/BTL", "ما الأكثر مبيعًا هذا الشهر؟"]
    : ["Who is at stock-out risk this week?", "Will any distributor breach its credit limit?", "Forecast D1 orders for the next 4 weeks", "Compare sell-out vs ATL/BTL activity", "What are the top movers this month?"];
  const [msgs, setMsgs] = useState([
    { role: "ai", en: "I'm your distribution copilot — I read the live demo data (Sage sync, WhatsApp intake, sell-out history). Ask about stock-out risk, credit, forecasts, sell-out vs marketing, targets, or AI spend.",
      ar: "أنا مساعدك للتوزيع — أقرأ بيانات العرض الحية (مزامنة Sage، مدخلات واتساب، تاريخ السحب). اسأل عن مخاطر النفاد أو الائتمان أو التوقعات أو السحب مقابل التسويق أو المستهدفات أو تكلفة الذكاء." },
  ]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);

  const send = (text) => {
    const qv = (text || input).trim();
    if (!qv || busy) return;
    setInput("");
    setBusy(true);
    setMsgs((mm) => [...mm, { role: "user", en: qv, ar: qv }, { role: "ai", thinking: true, en: "…", ar: "…" }]);
    setTimeout(() => {
      const en = copilotAnswer(qv, "en");
      const ar = copilotAnswer(qv, "ar");
      setMsgs((mm) => { const c = mm.slice(); c[c.length - 1] = { role: "ai", en, ar }; return c; });
      setBusy(false);
    }, 480);
  };

  return (
    <Card style={{ display: "flex", flexDirection: "column", height: 560 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 9, paddingBottom: 12, borderBottom: `1px solid ${C.line}` }}>
        <span style={{ width: 34, height: 34, borderRadius: 10, background: C.green, color: "#fff", display: "grid", placeItems: "center" }}>✦</span>
        <div>
          <div style={{ fontWeight: 800, fontSize: 14, color: C.ink }}>{STR.nav.copilot[lang]}</div>
          <div style={{ fontSize: 11.5, color: C.faint }}>{lang === "ar" ? "مدعوم ببيانات Sage والسحب الحية" : "grounded in live Sage + sell-out data"}</div>
        </div>
      </div>
      <div style={{ flex: 1, overflowY: "auto", padding: "14px 2px", display: "flex", flexDirection: "column", gap: 12 }}>
        {msgs.map((msg, i) => (
          <div key={i} style={{ display: "flex", justifyContent: msg.role === "user" ? "flex-end" : "flex-start" }}>
            <div style={{ maxWidth: "82%", padding: "10px 13px", borderRadius: 14, fontSize: 13, lineHeight: 1.55,
              whiteSpace: "pre-wrap", wordBreak: "break-word",
              background: msg.role === "user" ? C.green : C.greenSofter,
              color: msg.role === "user" ? "#fff" : C.ink,
              opacity: msg.thinking ? 0.6 : 1,
              borderTopRightRadius: msg.role === "user" ? 4 : 14, borderTopLeftRadius: msg.role === "user" ? 14 : 4 }}>
              {msg[lang]}
            </div>
          </div>
        ))}
      </div>
      <div style={{ display: "flex", gap: 7, flexWrap: "wrap", marginBottom: 10 }}>
        {suggestions.map((s, i) => (
          <button key={i} onClick={() => send(s)} disabled={busy} style={{ ...chipStyle, opacity: busy ? 0.5 : 1 }}>{s}</button>
        ))}
      </div>
      <div style={{ display: "flex", gap: 8 }}>
        <input value={input} onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && send()}
          placeholder={t("askPlaceholder")}
          style={{ flex: 1, border: `1px solid ${C.line}`, borderRadius: 11, padding: "11px 13px", fontSize: 13,
            outline: "none", fontFamily: "inherit", color: C.ink }} />
        <button onClick={() => send()} disabled={busy} style={{ ...btnPrimary, padding: "0 18px", fontSize: 13, opacity: busy ? 0.6 : 1 }}>{t("send")}</button>
      </div>
    </Card>
  );
}

function AICost({ lang }) {
  const t = (k) => STR.common[k][lang];
  const used = 0.84;
  const gauge = [{ name: "used", value: used * 100, fill: used > 0.8 ? C.maroon : C.green }];
  const agents = [
    { n: { en: "WhatsApp OCR + extraction", ar: "استخراج واتساب + OCR" }, tok: 4_120_000, c: C.green },
    { n: { en: "AI Copilot", ar: "المساعد الذكي" }, tok: 2_980_000, c: C.greenMid },
    { n: { en: "Forecast generator", ar: "مولّد التوقعات" }, tok: 1_540_000, c: C.amber },
    { n: { en: "Alert summarisation", ar: "تلخيص التنبيهات" }, tok: 760_000, c: C.maroon },
  ];
  const total = agents.reduce((a, x) => a + x.tok, 0);
  const trend = Array.from({ length: 14 }, (_, i) => ({ d: `${i+1}`, tok: Math.round(550000 + seed(i,8)*250000 + i*9000) }));
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
      {used > 0.8 && (
        <div style={{ background: C.maroonSoft, border: `1px solid ${C.maroon}33`, borderRadius: 12,
          padding: "12px 14px", display: "flex", alignItems: "center", gap: 10 }}>
          <span style={{ fontSize: 18 }}>⚠️</span>
          <span style={{ fontSize: 13, color: C.maroon, fontWeight: 600 }}>
            {lang === "ar"
              ? "تم استهلاك ٨٤٪ من ميزانية الذكاء الاصطناعي الشهرية — يُنصح بإعادة الشحن لتجنّب توقف الوكلاء."
              : "84% of the monthly AI budget consumed — top up to avoid agent interruption."}
          </span>
          <button style={{ ...btnPrimary, marginInlineStart: "auto" }}>{t("topUp")}</button>
        </div>
      )}
      <div style={{ display: "grid", gridTemplateColumns: "0.9fr 1.4fr", gap: 18 }}>
        <Card>
          <Section title={t("monthBudget")}>
            <div style={{ position: "relative", height: 200 }}>
              <ResponsiveContainer width="100%" height="100%">
                <RadialBarChart innerRadius="72%" outerRadius="100%" data={gauge} startAngle={90} endAngle={-270}>
                  <RadialBar background={{ fill: C.greenSofter }} dataKey="value" cornerRadius={20} />
                </RadialBarChart>
              </ResponsiveContainer>
              <div style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center", textAlign: "center" }}>
                <div>
                  <div style={{ fontSize: 30, fontWeight: 800, color: used > 0.8 ? C.maroon : C.green }}>{Math.round(used*100)}%</div>
                  <div style={{ fontSize: 11.5, color: C.faint }}>{t("consumed")}</div>
                </div>
              </div>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12.5, marginTop: 6 }}>
              <span style={{ color: C.sub }}>$4,200 / $5,000</span>
              <span style={{ color: C.faint }}>{total.toLocaleString()} tok</span>
            </div>
          </Section>
        </Card>
        <Card>
          <Section title={lang==="ar"?"الاستهلاك اليومي (١٤ يوم)":"Daily consumption (14d)"}>
            <ResponsiveContainer width="100%" height={200}>
              <AreaChart data={trend} margin={{ top: 6, right: 8, left: -12, bottom: 0 }}>
                <defs><linearGradient id="tk" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={C.green} stopOpacity={.4} />
                  <stop offset="100%" stopColor={C.green} stopOpacity={.03} />
                </linearGradient></defs>
                <CartesianGrid stroke={C.line} vertical={false} />
                <XAxis dataKey="d" tick={{ fontSize: 10, fill: C.faint }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 10, fill: C.faint }} axisLine={false} tickLine={false} />
                <Tooltip />
                <Area dataKey="tok" stroke={C.green} strokeWidth={2} fill="url(#tk)" name="tokens" />
              </AreaChart>
            </ResponsiveContainer>
          </Section>
        </Card>
      </div>
      <Card>
        <Section title={t("byAgent")}>
          <div style={{ display: "flex", flexDirection: "column", gap: 12, marginTop: 4 }}>
            {agents.map((a, i) => (
              <div key={i}>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12.5, marginBottom: 4 }}>
                  <span style={{ color: C.ink, fontWeight: 600 }}>{a.n[lang]}</span>
                  <span style={{ color: C.sub }}>{a.tok.toLocaleString()} tok · {Math.round(a.tok/total*100)}%</span>
                </div>
                <div style={{ height: 9, background: C.greenSofter, borderRadius: 9 }}>
                  <div style={{ width: `${a.tok/total*100}%`, height: "100%", background: a.c, borderRadius: 9 }} />
                </div>
              </div>
            ))}
          </div>
        </Section>
      </Card>
    </div>
  );
}

/* ---------- shared styles ---------- */
const tableStyle = { width: "100%", borderCollapse: "collapse", fontSize: 13 };
const Th = ({ children, right }) => (
  <th style={{ textAlign: right ? "end" : "start", padding: "8px 10px", fontSize: 11,
    color: C.faint, fontWeight: 700, textTransform: "uppercase", letterSpacing: ".4px" }}>{children}</th>
);
const Td = ({ children, right }) => (
  <td style={{ padding: "10px", textAlign: right ? "end" : "start", color: C.ink, verticalAlign: "middle" }}>{children}</td>
);
const selectStyle = { border: `1px solid ${C.line}`, borderRadius: 9, padding: "7px 11px", fontSize: 12.5,
  color: C.ink, background: "#fff", fontFamily: "inherit", outline: "none" };
const btnPrimary = { background: C.green, color: "#fff", border: "none", borderRadius: 9, padding: "7px 13px",
  fontSize: 12, fontWeight: 700, cursor: "pointer", fontFamily: "inherit", height: 34 };
const btnGhost = { background: "#fff", color: C.sub, border: `1px solid ${C.line}`, borderRadius: 9, padding: "7px 13px",
  fontSize: 12, fontWeight: 700, cursor: "pointer", fontFamily: "inherit", height: 34 };
const chipStyle = { background: C.greenSofter, color: C.green, border: `1px solid ${C.greenSoft}`, borderRadius: 999,
  padding: "7px 12px", fontSize: 12, fontWeight: 600, cursor: "pointer", fontFamily: "inherit" };

/* ============================ SHELL ============================ */
const NAV = ["dashboard","distributors","inventory","sellout","orders","forecast","credit","whatsapp","copilot","aicost"];
const NAV_ICON = { dashboard:"▦", distributors:"👥", inventory:"📦", sellout:"📈", orders:"🧾",
  forecast:"🔮", credit:"💳", whatsapp:"💬", copilot:"✦", aicost:"⚡" };

export default function App() {
  const [lang, setLang] = useState("en");
  const [tab, setTab] = useState("dashboard");
  const rtl = lang === "ar";
  const font = rtl ? "'IBM Plex Sans Arabic', sans-serif" : "'Plus Jakarta Sans', sans-serif";

  const render = () => {
    switch (tab) {
      case "dashboard": return <Dashboard lang={lang} />;
      case "distributors": return <Distributors lang={lang} />;
      case "inventory": return <Inventory lang={lang} />;
      case "sellout": return <Sellout lang={lang} />;
      case "orders": return <Orders lang={lang} />;
      case "forecast": return <Forecast lang={lang} />;
      case "credit": return <Credit lang={lang} />;
      case "whatsapp": return <WhatsApp lang={lang} />;
      case "copilot": return <Copilot lang={lang} />;
      case "aicost": return <AICost lang={lang} />;
      default: return null;
    }
  };

  return (
    <div dir={rtl ? "rtl" : "ltr"} style={{ fontFamily: font, background: C.bg, minHeight: "100vh", color: C.ink }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=IBM+Plex+Sans+Arabic:wght@400;500;600;700&display=swap');
        * { box-sizing: border-box; }
        ::-webkit-scrollbar { width: 8px; height: 8px; }
        ::-webkit-scrollbar-thumb { background: ${C.line}; border-radius: 9px; }
        .nav-item:hover { background: ${C.greenSofter} !important; }
        select:focus, input:focus { border-color: ${C.green} !important; }
      `}</style>

      <div style={{ display: "flex", minHeight: "100vh" }}>
        {/* Sidebar */}
        <aside style={{ width: 244, background: "#fff", borderInlineEnd: `1px solid ${C.line}`,
          padding: "20px 14px", display: "flex", flexDirection: "column", gap: 4, position: "sticky", top: 0, height: "100vh" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "4px 6px 16px" }}>
            <Logo size={36} />
            <div>
              <div style={{ fontWeight: 800, fontSize: 16, color: C.green, letterSpacing: ".3px" }}>COFFTEA</div>
              <div style={{ fontSize: 9.5, color: C.faint, fontWeight: 600 }}>{STR.tagline[lang]}</div>
            </div>
          </div>
          {NAV.map((n) => {
            const active = tab === n;
            return (
              <button key={n} className="nav-item" onClick={() => setTab(n)}
                style={{ display: "flex", alignItems: "center", gap: 11, padding: "10px 12px", borderRadius: 10,
                  border: "none", cursor: "pointer", textAlign: "start", fontFamily: "inherit",
                  fontSize: 13, fontWeight: active ? 700 : 500,
                  background: active ? C.green : "transparent",
                  color: active ? "#fff" : C.sub, transition: "background .15s" }}>
                <span style={{ width: 18, textAlign: "center" }}>{NAV_ICON[n]}</span>
                {STR.nav[n][lang]}
              </button>
            );
          })}
          <div style={{ marginTop: "auto", display: "flex", flexDirection: "column", gap: 6, paddingTop: 14 }}>
            <StatusDot label={STR.common.erpConnected[lang]} />
            <StatusDot label={STR.common.waConnected[lang]} />
          </div>
        </aside>

        {/* Main */}
        <main style={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column" }}>
          <header style={{ background: "#fff", borderBottom: `1px solid ${C.line}`, padding: "16px 26px",
            display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16,
            position: "sticky", top: 0, zIndex: 5 }}>
            <div>
              <h1 style={{ margin: 0, fontSize: 19, fontWeight: 800, color: C.ink }}>{STR.nav[tab][lang]}</h1>
              <div style={{ fontSize: 12.5, color: C.faint, marginTop: 2 }}>{STR.sectionMeta[tab][lang]}</div>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <div style={{ display: "flex", background: C.greenSofter, borderRadius: 10, padding: 3 }}>
                {["en","ar"].map((l) => (
                  <button key={l} onClick={() => setLang(l)}
                    style={{ border: "none", cursor: "pointer", borderRadius: 8, padding: "6px 14px",
                      fontSize: 12.5, fontWeight: 700, fontFamily: "inherit",
                      background: lang === l ? C.green : "transparent",
                      color: lang === l ? "#fff" : C.sub }}>
                    {l === "en" ? "EN" : "عربي"}
                  </button>
                ))}
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 9, paddingInlineStart: 6 }}>
                <span style={{ width: 36, height: 36, borderRadius: 10, background: C.maroon, color: "#fff",
                  display: "grid", placeItems: "center", fontWeight: 800, fontSize: 13 }}>SM</span>
                <div style={{ lineHeight: 1.2 }}>
                  <div style={{ fontSize: 12.5, fontWeight: 700 }}>{lang==="ar"?"فريق المبيعات":"Sales & Marketing"}</div>
                  <div style={{ fontSize: 10.5, color: C.faint }}>Cofftea HQ</div>
                </div>
              </div>
            </div>
          </header>
          <div style={{ padding: 26, flex: 1 }}>{render()}</div>
          <footer style={{ padding: "14px 26px", borderTop: `1px solid ${C.line}`, fontSize: 11, color: C.faint,
            display: "flex", justifyContent: "space-between" }}>
            <span>{lang==="ar"?"نموذج تجريبي للعرض — بيانات توضيحية":"Demo prototype for proposal — illustrative data"}</span>
            <span>Cofftea B2B Distribution & Sales Intelligence · v0.1</span>
          </footer>
        </main>
      </div>
    </div>
  );
}

const StatusDot = ({ label }) => (
  <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "8px 11px",
    background: C.greenSofter, borderRadius: 9, fontSize: 11.5, color: C.green, fontWeight: 600 }}>
    <span style={{ width: 7, height: 7, borderRadius: 99, background: C.green, boxShadow: `0 0 0 3px ${C.green}22` }} />
    {label}
  </div>
);
