---
type: project
status: "in-progress"
priority: 1
deadline: "2026-10-20"
tags: []
---

> [!quest] 🏰 Project: `= this.file.name` | پروژه: `= this.file.name`
> **Status:** `= this.status` • **Priority:** `= this.priority` • **Started:** `= this.file.ctime`
> EN: ⚠️ This is a sample project — play with it, test it, then delete it whenever you like or turn it into your own real project!
> FA: ⚠️ این یک پروژهٔ نمونه است — بازی کن، تست کن، بعد هر وقت خواستی حذفش کن یا به پروژهٔ واقعی خودت تبدیلش کن!

## 🛡️ Castle Progress | پیشرفت قلعه

```dataviewjs
let LANG = "en"; try { if (moment.locale().startsWith("fa")) LANG = "fa"; } catch (e) {}
const T = {
  en: { progress: "Project progress", of: "of", quests: "quests" },
  fa: { progress: "پیشرفت پروژه", of: "از", quests: "کوئست" }
};
const n = (x) => LANG === "fa" ? String(x).replace(/\d/g, d => "۰۱۲۳۴۵۶۷۸۹"[d]) : String(x);
const tasks = dv.current().file.tasks.array();
const total = tasks.length;
const done = tasks.filter(t => t.completed).length;
const pct = total ? Math.round(done / total * 100) : 0;
const xpOf = t => { const m = (t.text || "").match(/⭐\s*(\d+)/); return m ? Number(m[1]) : 0; };
const xpTotal = tasks.reduce((s, t) => s + xpOf(t), 0);
const xpDone = tasks.filter(t => t.completed).reduce((s, t) => s + xpOf(t), 0);
const cls = pct >= 100 ? "🎉" : pct >= 50 ? "💪" : "🐣";
dv.paragraph(`<div class="pq-wrap" dir="auto">
<div class="pq-stat">
<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">
<span style="font-weight:800">${cls} ${T[LANG].progress}</span>
<span class="pq-chip st-done">${n(pct)}%</span>
</div>
<div class="pq-levelbar"><div class="pq-levelbar-fill" style="width:${pct}%"></div></div>
<div class="pq-bar-caption"><span>⭐ ${n(xpDone)} ${T[LANG].of} ${n(xpTotal)} XP</span><span>${n(done)} ${T[LANG].of} ${n(total)} ${T[LANG].quests}</span></div>
</div></div>`);
```

## ✅ Quest Checklist | چک‌لیست کوئست‌ها

### 🎯 Test Mission | مأموریت تست
> [!gem] EN: Tick this to earn +20 XP and reach **Level 2**! (The bar in [[00-dashboard/home|Home — داشبورد خانه]] rises ⬆️)
> FA: این تیک را بزن تا +۲۰XP بگیری و **سطح ۲** شوی! (نوار پیشرفت در [[00-dashboard/home|داشبورد خانه]] بالا می‌رود ⬆️)

- [ ] 🎯 Special mission — مأموریت ویژه ⭐20

### 📋 Phase 0 — Setup | فاز ۰ — آماده‌سازی
- [x] Write the one-paragraph pitch — ایده را در یک پاراگراف بنویس ⭐10 ✅ 2026-10-03
- [x] Choose the project name — اسم پروژه را انتخاب کن ⭐10 ✅ 2026-10-03
- [ ] Define the target audience and the problem it solves — مخاطب هدف و مشکلی که حل می‌کند را مشخص کن ⭐15
- [ ] Create the repo/project home — مخزن/محل پروژه را بساز ⭐10

### 📖 Phase 1 — README | فاز ۱ — ریدمی (README)
- [x] Write the initial README (intro, install, usage) — README اولیه بنویس (معرفی، نصب، استفاده) ⭐20 ✅ 2026-10-04
- [x] Add a demo screenshot or GIF — اسکرین‌شات یا GIF دمو اضافه کن ⭐20 ✅ 2026-10-05
- [ ] Complete the install & prerequisites section — بخش نصب و پیش‌نیازها را کامل کن ⭐15
- [ ] Add badges (version, license, …) — بج‌ها اضافه کن (نسخه، لایسنس، …) ⭐10
- [ ] Choose and add a license — لایسنس را انتخاب و اضافه کن ⭐10

### ℹ️ Phase 2 — About | فاز ۲ — درباره (About)
- [ ] Write the About section (what it is, what problem it solves) — بخش About بنویس (چی‌ست، چه مشکلی حل می‌کند) ⭐15
- [ ] Add the contact channels — راه‌های تماس را اضافه کن ⭐10
- [ ] Complete the project's social-media profiles — پروفایل سوشال‌مدیا پروژه را کامل کن ⭐10

### 📣 Phase 3 — Promotion & Launch | فاز ۳ — تبلیغات و انتشار
- [x] Write and publish the LinkedIn announcement post — پست اعلام لینکدین بنویس و منتشر کن ⭐30 ✅ 2026-10-06
- [ ] Write a technical LinkedIn/blog article — مقاله فنی لینکدین / بلاگ بنویس ⭐30
- [ ] Create a Twitter/X thread — توییتر/X ترد بساز ⭐20
- [ ] Pitch 3 YouTubers for a review — به ۳ یوتیوبر پیشنهاد بررسی بده ⭐30
- [ ] Notify 3 bloggers/writers — به ۳ بلاگر/نویسنده خبر بده ⭐20
- [ ] Introduce it in relevant communities — در کامیونیتی‌های مرتبط معرفی کن ⭐25
- [ ] Instagram story/post — استوری/پست اینستاگرام ⭐15

### 🎬 Phase 4 — Video & Content | فاز ۴ — ویدئو و محتوا
- [ ] Write the intro video script — اسکریپت ویدئوی معرفی بنویس ⭐25
- [ ] Make the demo video (under 3 minutes) — ویدئوی دمو بساز (زیر ۳ دقیقه) ⭐50
- [ ] Publish the video (YouTube + LinkedIn) — ویدئو را منتشر کن (یوتیوب + لینکدین) ⭐40
- [ ] Make a short clip (Reels / Shorts) — کلیپ کوتاه بساز (Reels / Shorts) ⭐20

### 💎 Phase 5 — Polish & Maintenance | فاز ۵ — جلا و نگهداری
- [ ] Write the FAQ — FAQ بنویس ⭐15
- [ ] Add CONTRIBUTING.md — CONTRIBUTING.md اضافه کن ⭐15
- [ ] Write the changelog — چنج‌لاگ بنویس ⭐10
- [ ] Tag version 1.0.0 🎉 — نسخه ۱.۰.۰ را تگ بزن 🎉 ⭐50
- [ ] Collect feedback and put it on the vision board — بازخورد جمع کن و در ویسن‌بورد بگذار ⭐20

## 🗡️ Free Quests of this Project | کوئست‌های آزاد این پروژه

```dataviewjs
let LANG = "en"; try { if (moment.locale().startsWith("fa")) LANG = "fa"; } catch (e) {}
const T = {
  en: { done: "🎉 All quests in this file are done!" },
  fa: { done: "🎉 همه کوئست‌های این فایل انجام شد!" }
};
const tasks = dv.current().file.tasks.filter(t => !t.completed);
if (tasks.length === 0) {
  dv.paragraph(`<div class="pq-quote" dir="auto">${T[LANG].done}</div>`);
} else {
  dv.taskList(tasks, false);
}
```

- [ ] 🆕 Add a new free quest here — کوئست آزاد جدید را اینجا اضافه کن ⭐20

## 📝 Notes & Decisions | یادداشت‌ها و تصمیم‌ها
- 2026-10-03: The "Owl Notes" idea was born — a note-taking app with a playful feel. | ۲۰۲۶-۱۰-۰۳: ایدهٔ «جغد نوت» متولد شد — یک اپ یادداشت‌گیری با حال‌وهوای بازی.
- 2026-10-06: The LinkedIn announcement post went live and got 45 likes! 🎉 | ۲۰۲۶-۱۰-۰۶: پست اعلام لینکدین منتشر شد و ۴۵ لایک گرفت! 🎉

## 🔗 Related Links | لینک‌های مرتبط
- [[00-dashboard/home|🏠 Home — داشبورد خانه]]
- [[02-quests/sample-quest|🗡️ Sample quest: Contact YouTubers — کوئست نمونه: تماس با یوتیوبرها]]
- [[06-ready-made/ready-made-texts|✨ Ready-made texts — متن‌های آماده]]
