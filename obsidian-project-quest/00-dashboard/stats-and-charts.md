---
type: stats
---

# 📊 Stats & Charts — آمار و نمودارها

> [!quest] All charts are born from your own ticks — never log anything by hand. Every ⭐ tick brings this page to life.
> همهٔ نمودارها از دلِ تیک‌های تو بیرون می‌آیند — هیچ‌جا چیزی دستی ثبت نکن. هر تیک ⭐، این صفحه را زنده می‌کند.

## 🏆 Overall Stats — آمار کل

```dataviewjs
// 🌐 Language — auto-follows Obsidian's UI language (fa → Persian). To force: const LANG = "fa"; // or "en"
let LANG = "en";
try { if (moment.locale().startsWith("fa")) LANG = "fa"; } catch (e) {}
const T = LANG === "fa"
  ? { totalXp: "کل XP", questsDone: "کوئست انجام‌شده", streak: "استریک فعلی", castles: "قلعه فتح‌شده / فعال", activeDays: "روز فعال" }
  : { totalXp: "Total XP", questsDone: "Quests done", streak: "Current streak", castles: "Castles done / active", activeDays: "Active days" };
const n = x => LANG === "fa" ? String(x).replace(/\d/g, d => "۰۱۲۳۴۵۶۷۸۹"[d]) : String(x);
// Status system — accepts English (new) AND Persian (v2.1) frontmatter values
const STATUS_MAP = { "idea": "idea", "ایده": "idea", "in-progress": "in-progress", "در جریان": "in-progress", "درجریان": "in-progress", "paused": "paused", "متوقف": "paused", "done": "done", "تکمیل": "done" };
const norm = s => STATUS_MAP[s] || "idea";

const allTasks = dv.pages().file.tasks.array().filter(t => !t.path.startsWith("90-"));
const xpOf = t => { const m = (t.text || "").match(/⭐\s*(\d+)/); return m ? Number(m[1]) : 0; };
const doneTasks = allTasks.filter(t => t.completed);
const totalXP = doneTasks.reduce((s, t) => s + xpOf(t), 0);
const projects = dv.pages('"01-projects"').where(p => p.type === "project");
const active = projects.filter(p => norm(p.status) !== "done").length;
const done = projects.filter(p => norm(p.status) === "done").length;
const daySet = new Set(doneTasks.filter(t => t.completion).map(t => Math.floor(t.completion.ts / 86400000)));
const DAY = 86400000, today = Math.floor(Date.now() / DAY);
let cursor = daySet.has(today) ? today : today - 1, streak = 0;
while (daySet.has(cursor)) { streak++; cursor--; }
dv.paragraph(`<div class="pq-wrap" dir="auto"><div class="pq-grid">
<div class="pq-stat"><span class="pq-stat-icon">⭐</span><span class="pq-stat-value">${n(totalXP)}</span><span class="pq-stat-label">${T.totalXp}</span></div>
<div class="pq-stat"><span class="pq-stat-icon">✅</span><span class="pq-stat-value">${n(doneTasks.length)}</span><span class="pq-stat-label">${T.questsDone}</span></div>
<div class="pq-stat"><span class="pq-stat-icon"><span class="pq-flame">🔥</span></span><span class="pq-stat-value">${n(streak)}</span><span class="pq-stat-label">${T.streak}</span></div>
<div class="pq-stat"><span class="pq-stat-icon">🏰</span><span class="pq-stat-value">${n(done)}/${n(active + done)}</span><span class="pq-stat-label">${T.castles}</span></div>
<div class="pq-stat"><span class="pq-stat-icon">📅</span><span class="pq-stat-value">${n(daySet.size)}</span><span class="pq-stat-label">${T.activeDays}</span></div>
</div></div>`);
```

## 🔥 Yearly Activity Heatmap (like GitHub!) — هیت‌مپ فعالیت سال (مثل گیت‌هاب!)

```dataviewjs
// 🌐 Language — auto-follows Obsidian's UI language (fa → Persian). To force: const LANG = "fa"; // or "en"
let LANG = "en";
try { if (moment.locale().startsWith("fa")) LANG = "fa"; } catch (e) {}
const T = LANG === "fa"
  ? { heatMissing: "🔥 برای دیدن هیت‌مپ سالانه، پلاگین <b>Heatmap Calendar</b> را نصب و فعال کن: Settings → Community plugins → Browse → «Heatmap Calendar» → Install → فعالش کن. بعد این صفحه را رفرش کن." }
  : { heatMissing: "🔥 To see the yearly heatmap, install and enable the <b>Heatmap Calendar</b> plugin: Settings → Community plugins → Browse → \"Heatmap Calendar\" → Install → Enable. Then refresh this page." };
const n = x => LANG === "fa" ? String(x).replace(/\d/g, d => "۰۱۲۳۴۵۶۷۸۹"[d]) : String(x);

try {
  const plugin = app.plugins && app.plugins.getPlugin ? app.plugins.getPlugin("heatmap-calendar") : null;
  if (!plugin || typeof Calendar === "undefined") throw new Error("missing");
  const allTasks = dv.pages().file.tasks.array().filter(t => !t.path.startsWith("90-") && t.completion);
  const xpOf = t => { const m = (t.text || "").match(/⭐\s*(\d+)/); return m ? Number(m[1]) : 0; };
  const entries = allTasks.map(t => ({ date: t.completion.toFormat("yyyy-MM-dd"), value: xpOf(t) }));
  // Month labels are rendered by the plugin and follow Obsidian's UI locale — the same signal LANG follows.
  Calendar.render(this.container, {
    year: new Date().getFullYear(),
    entries: entries
  }, {
    colorScheme: { color0: "#EFEFEF", color1: "#D4EDAA", color2: "#A9E063", color3: "#79E000", color4: "#58CC02" },
    showCurrentDayBorder: true,
    showMonth: true
  });
} catch (e) {
  dv.paragraph(`<div class="pq-quote" dir="auto">${T.heatMissing}</div>`);
}
```

## 📈 XP of Last 14 Days — XP روزهای ۱۴ روز اخیر

```dataviewjs
// 🌐 Language — auto-follows Obsidian's UI language (fa → Persian). To force: const LANG = "fa"; // or "en"
let LANG = "en";
try { if (moment.locale().startsWith("fa")) LANG = "fa"; } catch (e) {}
const T = LANG === "fa"
  ? { wd: ["", "د", "س", "چ", "پ", "ج", "ش", "ی"] } // Persian week: Sat-first (Sun → index 7)
  : { wd: ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"] };
const n = x => LANG === "fa" ? String(x).replace(/\d/g, d => "۰۱۲۳۴۵۶۷۸۹"[d]) : String(x);

const DAY = 86400000;
const allTasks = dv.pages().file.tasks.array().filter(t => !t.path.startsWith("90-") && t.completion);
const xpOf = t => { const m = (t.text || "").match(/⭐\s*(\d+)/); return m ? Number(m[1]) : 0; };
const today = Math.floor(Date.now() / DAY);
const wdIdx = d => LANG === "fa" ? (d.getDay() === 0 ? 7 : d.getDay()) : d.getDay();
let vals = [], labels = [];
for (let i = 13; i >= 0; i--) {
  const d = new Date(Date.now() - i * DAY);
  const xp = allTasks.filter(t => Math.floor(t.completion.ts / DAY) === today - i).reduce((s, t) => s + xpOf(t), 0);
  vals.push(xp);
  labels.push(T.wd[wdIdx(d)]);
}
const max = Math.max(...vals, 1);
let bars = "", lbls = "", valsH = "";
for (let i = 0; i < 14; i++) {
  const h = Math.round(vals[i] / max * 100);
  bars += `<div class="pq-col"><div class="pq-colbar ${i === 13 ? "today" : ""} ${vals[i] === 0 ? "empty" : ""}" style="height:${h}%"></div></div>`;
  lbls += `<span>${labels[i]}</span>`;
  valsH += `<span>${vals[i] > 0 ? n(vals[i]) : ""}</span>`;
}
dv.paragraph(`<div class="pq-wrap" dir="auto">
<div class="pq-chart">${bars}</div>
<div class="pq-chart-values">${valsH}</div>
<div class="pq-chart-labels">${lbls}</div>
</div>`);
```

## 🏰 Project Comparison — مقایسهٔ پروژه‌ها (XP کسب‌شده)

```dataviewjs
// 🌐 Language — auto-follows Obsidian's UI language (fa → Persian). To force: const LANG = "fa"; // or "en"
let LANG = "en";
try { if (moment.locale().startsWith("fa")) LANG = "fa"; } catch (e) {}
const T = LANG === "fa"
  ? { noProjects: "هنوز پروژه‌ای نیست! اول یک قلعه بساز 🏰" }
  : { noProjects: "No projects yet! Build your first castle 🏰" };
const n = x => LANG === "fa" ? String(x).replace(/\d/g, d => "۰۱۲۳۴۵۶۷۸۹"[d]) : String(x);
// 🛡️ Escape vault data before it enters HTML — a project name containing <tags> renders as text, never as code
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

const projects = dv.pages('"01-projects"').where(p => p.type === "project").array();
const xpOf = t => { const m = (t.text || "").match(/⭐\s*(\d+)/); return m ? Number(m[1]) : 0; };
if (projects.length === 0) {
  dv.paragraph(`<div class="pq-quote" dir="auto">${T.noProjects}</div>`);
} else {
  const rows = projects.map(p => {
    const xp = p.file.tasks.array().filter(t => t.completed).reduce((s, t) => s + xpOf(t), 0);
    return { name: p.file.name, link: p.file.path, xp: xp };
  }).sort((a, b) => b.xp - a.xp);
  const max = Math.max(...rows.map(r => r.xp), 1);
  let html = `<div class="pq-wrap" dir="auto">`;
  for (const r of rows) {
    const w = Math.round(r.xp / max * 100);
    html += `<div style="margin-block:8px">
<div style="display:flex;justify-content:space-between;font-weight:700;font-size:0.9em;margin-bottom:3px">
<span><a class="internal-link" href="${esc(r.link)}">${esc(r.name)}</a></span><span>⭐ ${n(r.xp)} XP</span></div>
<div class="pq-levelbar"><div class="pq-levelbar-fill" style="width:${w}%"></div></div></div>`;
  }
  html += `</div>`;
  dv.paragraph(html);
}
```

## 🍩 Project Status — وضعیت پروژه‌ها

```dataviewjs
// 🌐 Language — auto-follows Obsidian's UI language (fa → Persian). To force: const LANG = "fa"; // or "en"
let LANG = "en";
try { if (moment.locale().startsWith("fa")) LANG = "fa"; } catch (e) {}
const T = LANG === "fa"
  ? { noProjects: "برای دیدن دونات، اول پروژه بساز 🍩" }
  : { noProjects: "Create a project first to see the donut 🍩" };
const n = x => LANG === "fa" ? String(x).replace(/\d/g, d => "۰۱۲۳۴۵۶۷۸۹"[d]) : String(x);
// Status system — accepts English (new) AND Persian (v2.1) frontmatter values
const STATUS_MAP = { "idea": "idea", "ایده": "idea", "in-progress": "in-progress", "در جریان": "in-progress", "درجریان": "in-progress", "paused": "paused", "متوقف": "paused", "done": "done", "تکمیل": "done" };
const norm = s => STATUS_MAP[s] || "idea";
const ST_LABEL = LANG === "fa" ? { idea: "ایده", "in-progress": "در جریان", paused: "متوقف", done: "تکمیل" } : { idea: "Idea", "in-progress": "In progress", paused: "Paused", done: "Done" };

const projects = dv.pages('"01-projects"').where(p => p.type === "project").array();
const COLORS = { idea: "#AFAFAF", "in-progress": "#FFC800", paused: "#FF4B4B", done: "#58CC02" };
const projWord = c => LANG === "fa" ? "پروژه" : (c === 1 ? "project" : "projects");
const counts = {};
for (const p of projects) { const s = norm(p.status); counts[s] = (counts[s] || 0) + 1; }
const keys = Object.keys(counts);
const total = projects.length;
if (total === 0) {
  dv.paragraph(`<div class="pq-quote" dir="auto">${T.noProjects}</div>`);
} else {
  let acc = 0, stops = [];
  for (const k of keys) {
    const start = acc / total * 360;
    acc += counts[k];
    const end = acc / total * 360;
    stops.push(`${COLORS[k] || "#AFAFAF"} ${start}deg ${end}deg`);
  }
  const legend = keys.map(k => `<div class="pq-legend-item"><span class="pq-legend-dot" style="background:${COLORS[k] || "#AFAFAF"}"></span>${ST_LABEL[k]} — ${n(counts[k])} ${projWord(counts[k])}</div>`).join("");
  dv.paragraph(`<div class="pq-wrap" dir="auto"><div class="pq-donut-wrap">
<div class="pq-donut" style="background:conic-gradient(${stops.join(",")})"><div class="pq-donut-center">${n(total)}<small>${projWord(total)}</small></div></div>
<div class="pq-legend">${legend}</div>
</div></div>`);
}
```

## ⚔️ This Week vs Last Week — این هفته در برابر هفتهٔ قبل

```dataviewjs
// 🌐 Language — auto-follows Obsidian's UI language (fa → Persian). To force: const LANG = "fa"; // or "en"
let LANG = "en";
try { if (moment.locale().startsWith("fa")) LANG = "fa"; } catch (e) {}
const T = LANG === "fa"
  ? { thisWeek: "XP این هفته", lastWeek: "XP هفتهٔ قبل", better: "بهتر از هفتهٔ قبل!", behind: "عقب‌تر — این هفته بدع!", same: "مثل هفتهٔ قبل" }
  : { thisWeek: "XP this week", lastWeek: "XP last week", better: "better than last week!", behind: "behind — push harder this week!", same: "Same as last week" };
const n = x => LANG === "fa" ? String(x).replace(/\d/g, d => "۰۱۲۳۴۵۶۷۸۹"[d]) : String(x);

const DAY = 86400000;
const allTasks = dv.pages().file.tasks.array().filter(t => !t.path.startsWith("90-") && t.completion);
const xpOf = t => { const m = (t.text || "").match(/⭐\s*(\d+)/); return m ? Number(m[1]) : 0; };
const today = Math.floor(Date.now() / DAY);
const thisWeek = allTasks.filter(t => today - Math.floor(t.completion.ts / DAY) < 7).reduce((s, t) => s + xpOf(t), 0);
const lastWeek = allTasks.filter(t => { const d = today - Math.floor(t.completion.ts / DAY); return d >= 7 && d < 14; }).reduce((s, t) => s + xpOf(t), 0);
const delta = thisWeek - lastWeek;
const arrow = delta > 0 ? "📈" : delta < 0 ? "📉" : "➖";
const txt = delta > 0 ? `+${n(delta)} XP ${T.better}` : delta < 0 ? `${n(delta)} XP ${T.behind}` : T.same;
dv.paragraph(`<div class="pq-wrap" dir="auto"><div class="pq-grid">
<div class="pq-stat"><span class="pq-stat-icon">📅</span><span class="pq-stat-value">${n(thisWeek)}</span><span class="pq-stat-label">${T.thisWeek}</span></div>
<div class="pq-stat"><span class="pq-stat-icon">🕰️</span><span class="pq-stat-value">${n(lastWeek)}</span><span class="pq-stat-label">${T.lastWeek}</span></div>
<div class="pq-stat"><span class="pq-stat-icon">${arrow}</span><span class="pq-stat-value">${delta > 0 ? "+" : ""}${n(delta)}</span><span class="pq-stat-label">${txt}</span></div>
</div></div>`);
```

## 📋 All Projects — جدول تمام پروژه‌ها

```dataviewjs
// 🌐 Language — auto-follows Obsidian's UI language (fa → Persian). To force: const LANG = "fa"; // or "en"
let LANG = "en";
try { if (moment.locale().startsWith("fa")) LANG = "fa"; } catch (e) {}
const T = LANG === "fa"
  ? { head: ["🏰 پروژه", "وضعیت", "پیشرفت", "⭐ XP", "آخرین فعالیت"] }
  : { head: ["🏰 Project", "Status", "Progress", "⭐ XP", "Last activity"] };
const n = x => LANG === "fa" ? String(x).replace(/\d/g, d => "۰۱۲۳۴۵۶۷۸۹"[d]) : String(x);
// Status system — accepts English (new) AND Persian (v2.1) frontmatter values
const STATUS_MAP = { "idea": "idea", "ایده": "idea", "in-progress": "in-progress", "در جریان": "in-progress", "درجریان": "in-progress", "paused": "paused", "متوقف": "paused", "done": "done", "تکمیل": "done" };
const norm = s => STATUS_MAP[s] || "idea";
const ST_LABEL = LANG === "fa" ? { idea: "ایده", "in-progress": "در جریان", paused: "متوقف", done: "تکمیل" } : { idea: "Idea", "in-progress": "In progress", paused: "Paused", done: "Done" };

const projects = dv.pages('"01-projects"').where(p => p.type === "project").array();
const xpOf = t => { const m = (t.text || "").match(/⭐\s*(\d+)/); return m ? Number(m[1]) : 0; };
if (projects.length > 0) {
  const rows = projects.map(p => {
    const tasks = p.file.tasks.array();
    const total = tasks.length;
    const doneT = tasks.filter(t => t.completed).length;
    const pct = total ? Math.round(doneT / total * 100) : null;
    const xp = tasks.filter(t => t.completed).reduce((s, t) => s + xpOf(t), 0);
    return { link: p.file.link, st: ST_LABEL[norm(p.status)], pct: pct, xp: xp, mt: p.file.mtime.toFormat("yyyy-MM-dd") };
  }).sort((a, b) => b.xp - a.xp);
  dv.table(
    T.head,
    rows.map(r => [r.link, r.st, r.pct === null ? "—" : n(r.pct) + "%", n(r.xp), n(r.mt)])
  );
}
```

> [!gem] 💡 All of this runs on Obsidian + Dataview + Heatmap Calendar alone — no cloud service. Your data is 100% yours.
> 💡 همهٔ این‌ها فقط با Obsidian + Dataview + Heatmap Calendar کار می‌کنند — بدون هیچ سرویس ابری. داده‌ها ۱۰۰٪ مال خودت هستند.
