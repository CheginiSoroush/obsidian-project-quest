---
type: habits
---

# 🔥 Weekly Habits — عادت‌های روزانه

> [!flame] Habits are ticked in the **daily note** (the "☀️ Today" button in [[00-dashboard/home|Home — خانه]]). This table automatically tallies the last 7 days — like a Duolingo calendar!
> عادت‌ها در **یادداشت روزانه** تیک می‌خورند (دکمهٔ «☀️ امروز» در [[00-dashboard/home|خانه]]). این جدول، ۷ روز اخیر را خودکار جمع می‌زند — مثل تقویم دولینگو!

## 🗓️ My Week — هفتهٔ من

```dataviewjs
// 🌐 Language — auto-follows Obsidian's UI language (fa → Persian). To force: const LANG = "fa"; // or "en"
let LANG = "en";
try { if (moment.locale().startsWith("fa")) LANG = "fa"; } catch (e) {}
const T = LANG === "fa"
  ? { habit: "عادت", today: "امروز", foot: "✅ یعنی انجام شد • برای تیک زدن، یادداشت امروز را از دکمهٔ «☀️ امروز» در خانه باز کن" }
  : { habit: "Habit", today: "Today", foot: "✅ means done • To tick, open today's note from the \"☀️ Today\" button in Home" };
const n = x => LANG === "fa" ? String(x).replace(/\d/g, d => "۰۱۲۳۴۵۶۷۸۹"[d]) : String(x);

// Habit labels (display) — LANG-aware
const HABITS = LANG === "fa"
  ? ["💪 یک قدم برای پروژه‌ها", "📚 ۱۰ دقیقه یادگیری", "✍️ یک خط ژورنال", "🧘 ۵ دقیقه آرامش"]
  : ["💪 One step on a project", "📚 10 minutes of learning", "✍️ One line of journal", "🧘 5 minutes of calm"];
// Match fragments — BOTH languages, so bilingual "EN — FA" tasks and old Persian-only dailies both count
const HABIT_MATCH = [
  ["قدم برای پروژه", "step on a project", "step for projects"],
  ["یادگیری", "learning"],
  ["ژورنال", "journal"],
  ["آرامش", "calm"]
];
const dailies = dv.pages('"04-daily"').array().sort((a, b) => a.file.name.localeCompare(b.file.name));
const DAY = 86400000;
const today = Math.floor(Date.now() / DAY);
const dates = [];
for (let i = 6; i >= 0; i--) {
  const d = new Date(Date.now() - i * DAY);
  const key = d.toISOString().slice(0, 10);
  dates.push({ key: key, label: `${n(d.getDate())}/${n(d.getMonth() + 1)}`, isToday: i === 0 });
}
const byDate = {};
for (const p of dailies) {
  for (const t of p.file.tasks) {
    const dateKey = t.completion ? t.completion.toFormat("yyyy-MM-dd") : p.file.name;
    if (!byDate[dateKey]) byDate[dateKey] = [];
    byDate[dateKey].push({ text: t.text, done: t.completed });
  }
}
let html = `<div class="pq-wrap" dir="auto"><div style="overflow-x:auto"><table style="width:100%;border-collapse:separate;border-spacing:0 6px">
<thead><tr><th style="text-align:left;padding:6px 10px">${T.habit}</th>`;
for (const d of dates) {
  html += `<th style="padding:6px 4px;font-size:0.8em;${d.isToday ? "color:var(--pq-green-dark)" : ""}">${d.label}${d.isToday ? "<br>" + T.today : ""}</th>`;
}
html += `</tr></thead><tbody>`;
for (let i = 0; i < HABITS.length; i++) {
  const h = HABITS[i];
  const emoji = h.split(" ")[0];
  const rest = h.split(" ").slice(1).join(" ");
  const m = HABIT_MATCH[i];
  html += `<tr><td style="padding:8px 10px;font-weight:700;background:#fff;border:2px solid var(--pq-border);border-radius:10px 0 0 10px;white-space:nowrap">${emoji} ${rest}</td>`;
  for (const d of dates) {
    const list = byDate[d.key] || [];
    const hit = list.find(x => x.done && (x.text.includes(m[0]) || x.text.includes(m[1]) || (m[2] && x.text.includes(m[2]))));
    if (hit) {
      html += `<td style="text-align:center;background:#E9F9D8;border:1.5px solid #C4EF9C;border-radius:8px">✅</td>`;
    } else {
      const anyNote = list.length > 0;
      html += `<td style="text-align:center;background:${anyNote ? "#fff" : "#F7F7F7"};border:1.5px solid var(--pq-border);border-radius:8px;color:#D7D7D7">·</td>`;
    }
  }
  html += `</tr>`;
}
html += `</tbody></table></div>
<div style="font-size:0.8em;color:var(--pq-gray);font-weight:600;margin-top:8px">${T.foot}</div></div>`;
dv.paragraph(html);
```

## 📊 Habit Trends — روندهای عادت

```dataviewjs
// 🌐 Language — auto-follows Obsidian's UI language (fa → Persian). To force: const LANG = "fa"; // or "en"
let LANG = "en";
try { if (moment.locale().startsWith("fa")) LANG = "fa"; } catch (e) {}
const T = LANG === "fa"
  ? { thisWeek: "این هفته", total: "کل" }
  : { thisWeek: "this week", total: "total" };
const n = x => LANG === "fa" ? String(x).replace(/\d/g, d => "۰۱۲۳۴۵۶۷۸۹"[d]) : String(x);

const dailies = dv.pages('"04-daily"').array();
// Aggregation keys — LANG-aware; fragments match BOTH languages (bilingual + old Persian-only dailies)
const HABIT_KEYS = LANG === "fa" ? ["پروژه", "یادگیری", "ژورنال", "آرامش"] : ["projects", "learning", "journal", "calm"];
const FRAG = {
  "پروژه": ["قدم برای پروژه", "step on a project", "step for projects"],
  "projects": ["قدم برای پروژه", "step on a project", "step for projects"],
  "یادگیری": ["یادگیری", "learning"],
  "learning": ["یادگیری", "learning"],
  "ژورنال": ["ژورنال", "journal"],
  "journal": ["ژورنال", "journal"],
  "آرامش": ["آرامش", "calm"],
  "calm": ["آرامش", "calm"]
};
const NAMES = LANG === "fa"
  ? { "پروژه": "💪 قدم برای پروژه", "یادگیری": "📚 یادگیری", "ژورنال": "✍️ ژورنال", "آرامش": "🧘 آرامش" }
  : { "projects": "💪 One step on a project", "learning": "📚 Learning", "journal": "✍️ Journal", "calm": "🧘 Calm" };
const DAY = 86400000;
const today = Math.floor(Date.now() / DAY);
let stats = {};
for (const k of HABIT_KEYS) stats[k] = { week: 0, total: 0 };
for (const p of dailies) {
  for (const t of p.file.tasks) {
    if (!t.completed) continue;
    const age = t.completion ? today - Math.floor(t.completion.ts / DAY) : 99;
    for (const k of HABIT_KEYS) {
      if (FRAG[k].some(f => t.text.includes(f))) {
        stats[k].total++;
        if (age < 7) stats[k].week++;
      }
    }
  }
}
let html = `<div class="pq-wrap" dir="auto"><div class="pq-grid">`;
for (const k of HABIT_KEYS) {
  html += `<div class="pq-stat"><span class="pq-stat-icon">${NAMES[k].split(" ")[0]}</span><span class="pq-stat-value">${n(stats[k].week)}</span><span class="pq-stat-label">${NAMES[k].slice(2)} — ${T.thisWeek} (${T.total}: ${n(stats[k].total)})</span></div>`;
}
html += `</div></div>`;
dv.paragraph(html);
```

> [!trophy] 🧠 The streak secret: never end a day without at least one tick — even "🧘 5 minutes of calm" keeps the flame alive.
> 🧠 راز استریک: هیچ‌وقت روز را بدون حداقل یک تیک تمام نکن — حتی «🧘 ۵ دقیقه آرامش» شعله را زنده نگه می‌دارد.
