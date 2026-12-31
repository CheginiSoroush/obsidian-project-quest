---
type: home
cssclasses: []
---

![[paro.png|110]]

# 🏰 Hero's Castle — قلعهٔ قهرمان

> [!quest] This dashboard is alive — every checkbox anywhere in the vault updates XP, level and streak here. 🦉⚔️
> داشبورد زنده است — هر تیکی که هر جای ولت بزنی، XP، سطح و استریک همین‌جا به‌روز می‌شود. 🦉⚔️

## 🎖️ Hero Status — وضعیت قهرمان

```dataviewjs
// 🌐 Language — auto-follows Obsidian's UI language (fa → Persian). To force: const LANG = "fa"; // or "en"
let LANG = "en";
try { if (moment.locale().startsWith("fa")) LANG = "fa"; } catch (e) {}
const T = LANG === "fa"
  ? { totalXp: "کل XP", streak: "روز استریک", level: "سطح", weekXp: "XP این هفته", todayGoal: "🎯 هدف امروز" }
  : { totalXp: "Total XP", streak: "Day streak", level: "Level", weekXp: "XP this week", todayGoal: "🎯 Today's goal" };
const n = x => LANG === "fa" ? String(x).replace(/\d/g, d => "۰۱۲۳۴۵۶۷۸۹"[d]) : String(x);

const allTasks = dv.pages().file.tasks.array().filter(t => !t.path.startsWith("90-"));
const xpOf = t => { const m = (t.text || "").match(/⭐\s*(\d+)/); return m ? Number(m[1]) : 0; };
const doneTasks = allTasks.filter(t => t.completed);
const totalXP = doneTasks.reduce((s, t) => s + xpOf(t), 0);

const DAY = 86400000;
const today = Math.floor(Date.now() / DAY);
const todayXP = doneTasks.filter(t => t.completion && Math.floor(t.completion.ts / DAY) === today).reduce((s, t) => s + xpOf(t), 0);
const weekXP = doneTasks.filter(t => t.completion && today - Math.floor(t.completion.ts / DAY) < 7).reduce((s, t) => s + xpOf(t), 0);

// 🔥 Streak
const days = new Set(doneTasks.filter(t => t.completion).map(t => Math.floor(t.completion.ts / DAY)));
let cursor = days.has(today) ? today : today - 1;
let streak = 0;
while (days.has(cursor)) { streak++; cursor--; }

// 📈 Level
function levelInfo(xp) {
  let level = 1, need = 100, cum = 0;
  while (xp >= cum + need) { cum += need; level++; need = Math.round(need * 1.2); }
  return { level: level, inLevel: xp - cum, need: need };
}
const L = levelInfo(totalXP);
const RANKS = LANG === "fa"
  ? ["🐣 نوآموز", "🗡️ دلاور", "🛡️ سرباز پروژه", "⭐ جنگجو", "🏰 شوالیه", "👑 قهرمان", "🔥 افسانه", "💎 اسطوره"]
  : ["🐣 Rookie", "🗡️ Brave", "🛡️ Project Squire", "⭐ Warrior", "🏰 Knight", "👑 Champion", "🔥 Legend", "💎 Mythic"];
const rank = RANKS[Math.min(Math.floor((L.level - 1) / 2), RANKS.length - 1)];
const pct = Math.min(100, Math.round(L.inLevel / L.need * 100));
const dayPct = Math.min(100, Math.round(todayXP / 50 * 100));

dv.paragraph(`<div class="pq-wrap" dir="auto">
<div class="pq-grid">
<div class="pq-stat"><span class="pq-stat-icon">⭐</span><span class="pq-stat-value">${n(totalXP)}</span><span class="pq-stat-label">${T.totalXp}</span></div>
<div class="pq-stat"><span class="pq-stat-icon"><span class="pq-flame">🔥</span></span><span class="pq-stat-value">${n(streak)}</span><span class="pq-stat-label">${T.streak}</span></div>
<div class="pq-stat"><span class="pq-stat-icon">🏅</span><span class="pq-stat-value">${n(L.level)}</span><span class="pq-stat-label">${T.level} • ${rank}</span></div>
<div class="pq-stat"><span class="pq-stat-icon">⚡</span><span class="pq-stat-value">${n(weekXP)}</span><span class="pq-stat-label">${T.weekXp}</span></div>
</div>
<div class="pq-stat">
<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">
<span style="font-weight:800">${T.level} ${n(L.level)} — ${rank}</span>
<span class="pq-chip st-in-progress">${n(L.inLevel)} / ${n(L.need)} XP</span>
</div>
<div class="pq-levelbar"><div class="pq-levelbar-fill" style="width:${pct}%"></div></div>
</div>
<div class="pq-stat" style="margin-top:12px">
<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">
<span style="font-weight:800">${T.todayGoal}</span>
<span class="pq-chip ${todayXP >= 50 ? "st-done" : "st-in-progress"}">${n(todayXP)} / ${n(50)} XP</span>
</div>
<div class="pq-levelbar"><div class="pq-levelbar-fill ${todayXP >= 50 ? "" : "gold"}" style="width:${dayPct}%"></div></div>
</div>
</div>`);
```

## ⚡ Quick Access — دسترسی سریع

```dataviewjs
// 🌐 Language — auto-follows Obsidian's UI language (fa → Persian). To force: const LANG = "fa"; // or "en"
let LANG = "en";
try { if (moment.locale().startsWith("fa")) LANG = "fa"; } catch (e) {}
const T = LANG === "fa"
  ? { today: "☀️ امروز", newProject: "➕ پروژه جدید", newQuest: "🗡️ کوئست جدید", board: "🗺️ تابلوی پروژه‌ها", tickets: "🎫 تیکت‌ها",
      hint: "اگر دکمهٔ «پروژه جدید» کار نکرد: در فایل‌اکسپلورر روی پوشهٔ 01-projects راست‌کلیک → New note — قالب خودکار اعمال می‌شود ✨" }
  : { today: "☀️ Today", newProject: "➕ New project", newQuest: "🗡️ New quest", board: "🗺️ Projects board", tickets: "🎫 Tickets",
      hint: "If the \"New project\" button doesn't work: right-click the 01-projects folder in the file explorer → New note — the template applies automatically ✨" };
const n = x => LANG === "fa" ? String(x).replace(/\d/g, d => "۰۱۲۳۴۵۶۷۸۹"[d]) : String(x);

const vault = app.vault.getName();
const enc = encodeURIComponent;
const dayNum = (i) => { const d = new Date(Date.now() - i * 86400000); return d; };
// Note-name generators — LANG-aware; digits stay Latin for filesystem safety
const NAME = () => (LANG === "fa" ? "پروژه " : "Project ") + dv.date("now").toFormat("MM-dd HHmm");
const QNAME = () => (LANG === "fa" ? "کوئست " : "Quest ") + dv.date("now").toFormat("MM-dd HHmm");
dv.paragraph(`<div class="pq-wrap" dir="auto"><div class="pq-btn-row">
<a class="pq-btn gold" href="obsidian://daily?vault=${enc(vault)}">${T.today}</a>
<a class="pq-btn" href="obsidian://new?vault=${enc(vault)}&file=${enc("01-projects/" + NAME())}">${T.newProject}</a>
<a class="pq-btn ghost" href="obsidian://new?vault=${enc(vault)}&file=${enc("02-quests/" + QNAME())}">${T.newQuest}</a>
<a class="pq-btn ghost" href="obsidian://open?vault=${enc(vault)}&file=${enc("01-projects/projects-board")}">${T.board}</a>
<a class="pq-btn ghost" href="obsidian://open?vault=${enc(vault)}&file=${enc("02-quests/tickets-board")}">${T.tickets}</a>
</div>
<div style="font-size:0.8em;color:var(--pq-gray);font-weight:600">${T.hint}</div></div>`);
```

## 🗡️ Open Quests — کوئست‌های باز (اولویت با XP بیشتر)

```dataviewjs
// 🌐 Language — auto-follows Obsidian's UI language (fa → Persian). To force: const LANG = "fa"; // or "en"
let LANG = "en";
try { if (moment.locale().startsWith("fa")) LANG = "fa"; } catch (e) {}
const T = LANG === "fa"
  ? { allDone: "🎉 همهٔ کوئست‌ها انجام شد! قهرمانِ بی‌رقیب! یک پروژهٔ جدید بساز یا استریک را نگه دار: با «☀️ امروز» یادداشت روزانه را باز کن.", openQuests: "کوئست باز" }
  : { allDone: "🎉 All quests completed! An unrivaled hero! Create a new project or keep the streak alive: open today's note with \"☀️ Today\".", openQuests: "open quests" };
const n = x => LANG === "fa" ? String(x).replace(/\d/g, d => "۰۱۲۳۴۵۶۷۸۹"[d]) : String(x);

const allTasks = dv.pages().file.tasks.array().filter(t => !t.completed && !t.path.startsWith("90-"));
const xpOf = t => { const m = (t.text || "").match(/⭐\s*(\d+)/); return m ? Number(m[1]) : 0; };
const quests = allTasks.filter(t => xpOf(t) > 0 && (t.path.startsWith("01-") || t.path.startsWith("02-") || t.path.startsWith("04-")));
quests.sort((a, b) => xpOf(b) - xpOf(a));
if (quests.length === 0) {
  dv.paragraph(`<div class="pq-quote" dir="auto">${T.allDone}</div>`);
} else {
  dv.paragraph(`<div class="pq-wrap" dir="auto"><span class="pq-chip st-open">${n(quests.length)} ${T.openQuests}</span></div>`);
  dv.taskList(dv.array(quests.slice(0, 12)), false);
}
```

## 🏰 Projects Board — تابلوی پروژه‌ها

```dataviewjs
// 🌐 Language — auto-follows Obsidian's UI language (fa → Persian). To force: const LANG = "fa"; // or "en"
let LANG = "en";
try { if (moment.locale().startsWith("fa")) LANG = "fa"; } catch (e) {}
const T = LANG === "fa"
  ? { noProjects: "هنوز پروژه‌ای نداری! با دکمهٔ «➕ پروژه جدید» اولین قلعه‌ات را بساز 🏰", xpOf: "از", questsOf: "از", quests: "کوئست", daysLeft: "روز مانده", daysLate: "روز دیر!" }
  : { noProjects: "No projects yet! Build your first castle with the \"➕ New project\" button 🏰", xpOf: "of", questsOf: "of", quests: "quests", daysLeft: "days left", daysLate: "days late!" };
const n = x => LANG === "fa" ? String(x).replace(/\d/g, d => "۰۱۲۳۴۵۶۷۸۹"[d]) : String(x);
// 🛡️ Escape vault data before it enters HTML — a project name containing <tags> renders as text, never as code
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
// Status system — accepts English (new) AND Persian (v2.1) frontmatter values
const STATUS_MAP = { "idea": "idea", "ایده": "idea", "in-progress": "in-progress", "در جریان": "in-progress", "درجریان": "in-progress", "paused": "paused", "متوقف": "paused", "done": "done", "تکمیل": "done" };
const norm = s => STATUS_MAP[s] || "idea";
const ST_LABEL = LANG === "fa" ? { idea: "ایده", "in-progress": "در جریان", paused: "متوقف", done: "تکمیل" } : { idea: "Idea", "in-progress": "In progress", paused: "Paused", done: "Done" };
const ST_CLASS = { idea: "st-idea", "in-progress": "st-in-progress", paused: "st-paused", done: "st-done" };
const ST_ICON = { idea: "💡", "in-progress": "🚧", paused: "⏸️", done: "🏆" };

const projects = dv.pages('"01-projects"').where(p => p.type === "project").array();
const xpOf = t => { const m = (t.text || "").match(/⭐\s*(\d+)/); return m ? Number(m[1]) : 0; };

if (projects.length === 0) {
  dv.paragraph(`<div class="pq-quote" dir="auto">${T.noProjects}</div>`);
} else {
  projects.sort((a, b) => {
    const done = p => norm(p.status) === "done" ? 1 : 0;
    if (done(a) !== done(b)) return done(a) - done(b);
    return (a.priority || 3) - (b.priority || 3);
  });
  let html = `<div class="pq-wrap" dir="auto">`;
  for (const p of projects) {
    const tasks = p.file.tasks.array();
    const total = tasks.length;
    const doneT = tasks.filter(t => t.completed).length;
    const pct = total ? Math.round(doneT / total * 100) : 0;
    const xp = tasks.filter(t => t.completed).reduce((s, t) => s + xpOf(t), 0);
    const xpAll = tasks.reduce((s, t) => s + xpOf(t), 0);
    const st = norm(p.status);
    const chip = ST_CLASS[st];
    const icon = ST_ICON[st];
    const name = p.file.name;
    const days = p.deadline ? Math.ceil((dv.date(p.deadline) - dv.date("today")) / 86400000) : null;
    const dl = days !== null && !isNaN(days) ? (days < 0 ? `<span class="pq-chip st-paused">⚠️ ${n(-days)} ${T.daysLate}</span>` : days <= 7 ? `<span class="pq-chip st-in-progress">⏳ ${n(days)} ${T.daysLeft}</span>` : ``) : ``;
    html += `<div class="pq-project">
<div class="pq-project-head">
<span class="pq-project-title">${icon} <a class="internal-link" href="${esc(p.file.path)}">${esc(name)}</a></span>
<span><span class="pq-chip ${chip}">${ST_LABEL[st]}</span> ${dl}</span>
</div>
<div class="pq-levelbar"><div class="pq-levelbar-fill" style="width:${pct}%"></div></div>
<div class="pq-bar-caption"><span>⭐ ${n(xp)} ${T.xpOf} ${n(xpAll)} XP</span><span>${n(doneT)} ${T.questsOf} ${n(total)} ${T.quests} • ${n(pct)}%</span></div>
</div>`;
  }
  html += `</div>`;
  dv.paragraph(html);
}
```

## ⏰ Deadline Alerts — هشدار ددلاین (۷ روز آینده)

```dataviewjs
// 🌐 Language — auto-follows Obsidian's UI language (fa → Persian). To force: const LANG = "fa"; // or "en"
let LANG = "en";
try { if (moment.locale().startsWith("fa")) LANG = "fa"; } catch (e) {}
const T = LANG === "fa"
  ? { none: "😌 هیچ ددلاین نزدیکی نداری — آرام قدم بزن قهرمان.", project: "پروژه", quest: "کوئست", overdue: "روز گذشته!", today: "امروز!", days: "روز" }
  : { none: "😌 No deadlines nearby — take it easy, hero.", project: "Project", quest: "Quest", overdue: "days overdue!", today: "Today!", days: "days" };
const n = x => LANG === "fa" ? String(x).replace(/\d/g, d => "۰۱۲۳۴۵۶۷۸۹"[d]) : String(x);
// 🛡️ Escape vault data before it enters HTML — a note name containing <tags> renders as text, never as code
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

const pages = dv.pages().where(p => !p.file.path.startsWith("90-"));
let items = [];
for (const p of pages) {
  if (p.deadline) {
    const d = dv.date(p.deadline);
    if (d) {
      const days = Math.ceil((d - dv.date("today")) / 86400000);
      if (days <= 7) items.push({ name: p.file.name, link: p.file.path, days: days, kind: p.type === "project" ? "project" : "quest" });
    }
  }
}
items.sort((a, b) => a.days - b.days);
if (items.length === 0) {
  dv.paragraph(`<div class="pq-quote" dir="auto">${T.none}</div>`);
} else {
  let html = `<div class="pq-wrap" dir="auto">`;
  for (const it of items) {
    const chip = it.days < 0 ? `<span class="pq-chip st-paused">⚠️ ${n(-it.days)} ${T.overdue}</span>` : it.days === 0 ? `<span class="pq-chip st-paused">🔥 ${T.today}</span>` : `<span class="pq-chip st-in-progress">⏳ ${n(it.days)} ${T.days}</span>`;
    html += `<div class="pq-deadline"><span>${it.kind === "project" ? "🏰" : "🗡️"} <a class="internal-link" href="${esc(it.link)}">${esc(it.name)}</a></span>${chip}</div>`;
  }
  html += `</div>`;
  dv.paragraph(html);
}
```

## 🔥 My Week (daily XP) — هفتهٔ من (XP روزانه)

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
for (let i = 6; i >= 0; i--) {
  const d = new Date(Date.now() - i * DAY);
  const key = today - i;
  const xp = allTasks.filter(t => t.completion && Math.floor(t.completion.ts / DAY) === key).reduce((s, t) => s + xpOf(t), 0);
  vals.push(xp);
  labels.push(T.wd[wdIdx(d)] + " " + n(d.getDate()));
}
const max = Math.max(...vals, 1);
let bars = "", lbls = "", valsH = "";
for (let i = 0; i < 7; i++) {
  const h = Math.round(vals[i] / max * 100);
  bars += `<div class="pq-col"><div class="pq-colbar ${i === 6 ? "today" : ""} ${vals[i] === 0 ? "empty" : ""}" style="height:${h}%"></div></div>`;
  lbls += `<span>${labels[i]}</span>`;
  valsH += `<span>${vals[i] > 0 ? n(vals[i]) : ""}</span>`;
}
dv.paragraph(`<div class="pq-wrap" dir="auto">
<div class="pq-chart">${bars}</div>
<div class="pq-chart-values">${valsH}</div>
<div class="pq-chart-labels">${lbls}</div>
</div>`);
```

> [!trophy] 🎖️ See your nearest badges in [[00-dashboard/badges|🏦 Badges — گنجینهٔ نشان‌ها]] — and the full charts in [[00-dashboard/stats-and-charts|📊 Stats — آمار و نمودارها]].
> 🎖️ نزدیک‌ترین نشان‌ها را در [[00-dashboard/badges|🏦 گنجینهٔ نشان‌ها]] ببین — و نمودارهای کامل در [[00-dashboard/stats-and-charts|📊 آمار و نمودارها]].

> [!flame] 💬 "One tick a day keeps the castle standing."
> 💬 «هر روز یک تیک، قلعه‌ای که خراب نمی‌شود.»
