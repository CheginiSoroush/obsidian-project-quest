---
type: badges
---

![[paro.png|96]]

# 🏆 Badge Treasury — گنجینهٔ نشان‌ها

> [!trophy] Badges unlock by themselves as you get things done — never log anything by hand. This page is live and shows the state of your badges right here. Grey badges are still locked 🔒
> نشان‌ها با انجام کارها به‌خودی‌خود باز می‌شوند — هیچ‌جا چیزی ثبت نکن. این صفحه زنده است و وضعیت نشان‌ها را همین‌جا می‌بینی. نشان‌های خاکستری هنوز قفل‌اند 🔒

```dataviewjs
// 🌐 Language — auto-follows Obsidian's UI language (fa → Persian). To force: const LANG = "fa"; // or "en"
let LANG = "en";
try { if (moment.locale().startsWith("fa")) LANG = "fa"; } catch (e) {}
const T = LANG === "fa"
  ? { unlocked: "نشان فتح شده", of: "از", keepGoing: "ادامه بده قهرمان! 🏰" }
  : { unlocked: "badges unlocked", of: "of", keepGoing: "keep going, hero! 🏰" };
const n = x => LANG === "fa" ? String(x).replace(/\d/g, d => "۰۱۲۳۴۵۶۷۸۹"[d]) : String(x);

const allTasks = dv.pages().file.tasks.array().filter(t => !t.path.startsWith("90-"));
const xpOf = t => { const m = (t.text || "").match(/⭐\s*(\d+)/); return m ? Number(m[1]) : 0; };
const doneTasks = allTasks.filter(t => t.completed);
const totalXP = doneTasks.reduce((s, t) => s + xpOf(t), 0);

const DAY = 86400000, today = Math.floor(Date.now() / DAY);
const days = new Set(doneTasks.filter(t => t.completion).map(t => Math.floor(t.completion.ts / DAY)));
let cursor = days.has(today) ? today : today - 1, streak = 0;
while (days.has(cursor)) { streak++; cursor--; }

function levelInfo(xp) {
  let level = 1, need = 100, cum = 0;
  while (xp >= cum + need) { cum += need; level++; need = Math.round(need * 1.2); }
  return { level: level, inLevel: xp - cum, need: need };
}
const L = levelInfo(totalXP);

const projects = dv.pages('"01-projects"').where(p => p.type === "project").array();
const completedProjects = projects.filter(p => {
  const ts = p.file.tasks.array();
  return ts.length > 0 && ts.every(t => t.completed);
});
const textDone = doneTasks.map(t => t.text).join(" ");
// Keyword quests — match both languages (bilingual "EN — FA" tasks and old Persian-only tasks)
const linkedinDone = /LinkedIn|لینکدین/.test(textDone);
const videoDone = /video|Video|ویدئو|ویدیو/.test(textDone);
const readmeDone = /README|ریدمی/.test(textDone);
const youtuberDone = /YouTuber|یوتیوبر/.test(textDone);

// Badge names are bilingual "EN — FA"; descriptions come from dEn/dFa (LANG picks the active one)
const badges = [
  { icon: "🎉", name: "First Steps — قدم‌های اول", dEn: "Complete your first quest", dFa: "اولین کوئست را انجام بده", got: doneTasks.length >= 1, hint: `${doneTasks.length}/1` },
  { icon: "🔥", name: "3-Day Flame — شعلهٔ ۳ روزه", dEn: "Be active 3 days in a row", dFa: "۳ روز پشت‌سرهم فعال باش", got: streak >= 3, hint: `${streak}/3` },
  { icon: "☄️", name: "7-Day Flame — شعلهٔ ۷ روزه", dEn: "A full week of streak", dFa: "یک هفتهٔ کامل استریک", got: streak >= 7, hint: `${streak}/7` },
  { icon: "🌋", name: "30-Day Volcano — آتشفشان ۳۰ روزه", dEn: "A full month of streak", dFa: "یک ماه کامل استریک", got: streak >= 30, hint: `${streak}/30` },
  { icon: "⭐", name: "100 XP — ۱۰۰ XP", dEn: "Collect one hundred XP", dFa: "صد امتیاز جمع کن", got: totalXP >= 100, hint: `${totalXP}/100` },
  { icon: "💫", name: "500 XP — ۵۰۰ XP", dEn: "Collect five hundred XP", dFa: "پانصد امتیاز جمع کن", got: totalXP >= 500, hint: `${totalXP}/500` },
  { icon: "🌌", name: "2000 XP — ۲۰۰۰ XP", dEn: "Collect two thousand XP", dFa: "دو هزار امتیاز جمع کن", got: totalXP >= 2000, hint: `${totalXP}/2000` },
  { icon: "🏅", name: "Level 5 — سطح ۵", dEn: "Reach level five", dFa: "به سطح پنج برس", got: L.level >= 5, hint: `${L.level}/5` },
  { icon: "👑", name: "Level 10 — سطح ۱۰", dEn: "Reach level ten", dFa: "به سطح ده برس", got: L.level >= 10, hint: `${L.level}/10` },
  { icon: "🧹", name: "20 Quests — ۲۰ کوئست", dEn: "Complete twenty tasks", dFa: "بیست کار انجام بده", got: doneTasks.length >= 20, hint: `${doneTasks.length}/20` },
  { icon: "🚀", name: "50 Quests — ۵۰ کوئست", dEn: "Complete fifty tasks", dFa: "پنجاه کار انجام بده", got: doneTasks.length >= 50, hint: `${doneTasks.length}/50` },
  { icon: "🏰", name: "First Castle — فتح اولین قلعه", dEn: "Finish your first project 100%", dFa: "اولین پروژه را ۱۰۰٪ تمام کن", got: completedProjects.length >= 1, hint: `${completedProjects.length}/1` },
  { icon: "👑", name: "Kingdom — پادشاهی", dEn: "Complete three projects", dFa: "سه پروژه را کامل کن", got: completedProjects.length >= 3, hint: `${completedProjects.length}/3` },
  { icon: "📖", name: "README Author — نویسندهٔ ریدمی", dEn: "Complete a project's README quest", dFa: "کوئست README یک پروژه را تمام کن", got: readmeDone, hint: readmeDone ? "✔" : "—" },
  { icon: "📣", name: "LinkedIn Voice — صدای لینکدین", dEn: "Do the LinkedIn quest", dFa: "کوئست لینکدین را انجام بده", got: linkedinDone, hint: linkedinDone ? "✔" : "—" },
  { icon: "🎬", name: "Cinephile — سینماگرد", dEn: "Make the demo video", dFa: "ویدئوی دمو بساز", got: videoDone, hint: videoDone ? "✔" : "—" },
  { icon: "🤝", name: "Diplomat — دیپلمات", dEn: "Message the YouTubers", dFa: "به یوتیوبرها پیام بده", got: youtuberDone, hint: youtuberDone ? "✔" : "—" },
  { icon: "🦉", name: "True Paro — پروِ واقعی", dEn: "Collect every badge", dFa: "همهٔ نشان‌ها را جمع کن", got: false, hint: "🦉" },
];

let html = `<div class="pq-wrap" dir="auto"><div class="pq-badges">`;
for (const b of badges) {
  const state = b.got ? "unlocked" : "locked";
  const desc = LANG === "fa" ? b.dFa : b.dEn;
  const lock = b.got ? "" : `<span class="pq-badge-desc">🔒 ${n(b.hint)}</span>`;
  html += `<div class="pq-badge ${state}">
<span class="pq-badge-icon">${b.icon}</span>
<span class="pq-badge-name">${b.name}</span>
<span class="pq-badge-desc">${desc}</span>
${lock}
</div>`;
}
html += `</div></div>`;
dv.paragraph(html);
const gotCount = badges.filter(b => b.got).length;
dv.paragraph(`<div class="pq-quote" dir="auto">🎖️ ${n(gotCount)} ${T.of} ${n(badges.length)} ${T.unlocked} — ${T.keepGoing}</div>`);
```

> [!flame] 💡 Shortcut for badges: open your daily note every day (the "☀️ Today" button in [[00-dashboard/home|Home — خانه]]), tick your habits — streak and XP grow together.
> 💡 راه میان‌بر برای نشان‌ها: هر روز یادداشت روزانه‌ات را باز کن (دکمهٔ «☀️ امروز» در [[00-dashboard/home|خانه]])، عادت‌ها را تیک بزن — استریک و XP با هم رشد می‌کنند.
