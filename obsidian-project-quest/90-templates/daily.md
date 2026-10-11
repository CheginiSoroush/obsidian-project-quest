---
type: daily
---

> [!flame] ☀️ Day `= this.file.name` — Knight, collect at least **50 XP** today to keep the streak 🔥 alive!
> روز `= this.file.name` — شوالیه، امروز حداقل **۵۰ XP** جمع کن تا استریک 🔥 زنده بماند!

## 🎯 Today's Quests | کوئست‌های امروز

- [ ] The most important task of today — مهم‌ترین کار امروز ⭐20
- [ ] Second task — کار دوم ⭐20
- [ ] Third task — کار سوم ⭐10

## 🔥 Today's Habits | عادت‌های امروز

- [ ] 💪 One step for projects — یک قدم برای پروژه‌ها ⭐5
- [ ] 📚 10 minutes of learning — ۱۰ دقیقه یادگیری ⭐5
- [ ] ✍️ One line of journal — یک خط ژورنال ⭐3
- [ ] 🧘 5 minutes of calm — ۵ دقیقه آرامش ⭐3

## 💰 Today's Treasure (XP) | گنج امروز (XP)

```dataviewjs
let LANG = "en"; try { if (moment.locale().startsWith("fa")) LANG = "fa"; } catch (e) {}
const T = {
  en: { goal: "Daily goal: 50 XP", today: "XP today" },
  fa: { goal: "هدف روزانه: ۵۰ XP", today: "XP امروز" }
};
const n = (x) => LANG === "fa" ? String(x).replace(/\d/g, d => "۰۱۲۳۴۵۶۷۸۹"[d]) : String(x);
const tasks = dv.current().file.tasks.array();
const xpOf = t => { const m = (t.text || "").match(/⭐\s*(\d+)/); return m ? Number(m[1]) : 0; };
const done = tasks.filter(t => t.completed);
const xp = done.reduce((s, t) => s + xpOf(t), 0);
const pct = Math.min(100, Math.round(xp / 50 * 100));
dv.paragraph(`<div class="pq-wrap" dir="auto"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px">
<span style="font-weight:800">🎯 ${T[LANG].goal}</span>
<span class="pq-chip ${xp >= 50 ? "st-done" : "st-in-progress"}">${n(xp)} ${T[LANG].today}</span></div>
<div class="pq-levelbar"><div class="pq-levelbar-fill ${xp >= 50 ? "" : "gold"}" style="width:${pct}%"></div></div></div>`);
```

## 📝 Journal | ژورنال

- 

## 🔗 Links | پیوندها

- [[00-dashboard/home|Home — خانه]]
- [[03-habits/weekly-habits|🔥 Habits table — جدول عادت‌ها]]
