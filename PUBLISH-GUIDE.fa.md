<div dir="rtl">

# 🚀 راهنمای صفر تا صد انتشار و جذب بازدید — Obsidian Project Quest v3.0

<div align="center"><p><a href="PUBLISH-GUIDE.md">English</a> &nbsp;·&nbsp; <b>فارسی</b></p></div>

> این راهنما فقط برای **مالک ریپو** است (خودت!). بعد از انتشار می‌توانی نگهش داری یا حذفش کنی.

---

## ✅ وضعیت فعلی — همه‌چیز از قبل تنظیم شده است

این بسته از قبل برای ریپوی تو پیکربندی شده؛ **هیچ جایگزینی لازم نیست**:

| مورد | مقدار |
|---|---|
| ریپو هدف | `CheginiSoroush/obsidian-project-quest` |
| آدرس سایت (بعد از فعال‌سازی Pages) | `https://cheginisoroush.github.io/obsidian-project-quest/` |
| نسخهٔ انتشار | `v3.0.0` |
| لایسنس | MIT — به نام **Soroush Chegini** |
| فایل دانلودی | `obsidian-project-quest.zip` — **یک ولت کاملاً دوزبانه** (EN + FA در هر نوت، ~۴۵ مدخل، ~۱۴۰KB) |

همهٔ لینک‌های READMEها، سایت دوزبانه و دکمهٔ ستاره دقیقاً به همین آدرس‌ها اشاره می‌کنند. فقط push کن!

```text
obsidian-project-quest/        ← محتوای این پوشه را push می‌کنی
├── README.md / README.fa.md   ← ریدمی دوزبانه (بنر متحرک + GIF دمو)
├── PUBLISH-GUIDE.md / .fa.md  ← همین راهنما (EN + FA)
├── LICENSE                    ← MIT (Soroush Chegini)
├── obsidian-project-quest/    ← ولت دوزبانه (EN + FA در هر نوت، شامل .obsidian پنهان)
└── docs/
    ├── index.html             ← سایت GitHub Pages (دوزبانه + دموی تعاملی)
    ├── obsidian-project-quest.zip ← فایل دانلودی — یک ولت کاملاً دوزبانه (نسخهٔ ۳.۰)
    └── assets/                ← بنر متحرک، اسکرین‌شات‌ها، GIFها، ماسکات
```

---

## 🏗️ قدم ۱ — ساخت ریپو در GitHub

1. در [github.com](https://github.com) با اکانت **CheginiSoroush** لاگین کن.
2. بالا-راست **+** → **New repository**.
3. تنظیمات:
   - **Repository name:** `obsidian-project-quest` ← دقیقاً همین (لینک‌ها به این اسم تنظیم شده‌اند)
   - **Description:** `🏆 Duolingo-style gamified project management for Obsidian — XP, streaks, badges & charts. Bilingual (EN/FA).`
   - **Public** ✅ — برای GitHub Pages رایگان و برای بازدید، حتماً Public
   - تیک‌های Add README / .gitignore / license را **نزن** — همه‌چیز آماده داریم!
4. **Create repository** → صفحه‌ای با راهنمای آپلود باز می‌شود — باز نگه‌دار و برو قدم ۲.

> 💡 اگر ریپو را از قبل ساخته‌ای، فقط مطمئن شو خالی است (یا فایل‌های قبلی‌اش را حذف کن) و همان را ادامه بده.

---

## ⬆️ قدم ۲ — آپلود فایل‌ها (۳ روش؛ یکی را انتخاب کن)

### 🥇 روش ۱: خط فرمان (سریع‌ترین و مطمئن‌ترین)

اگر git نداری از [git-scm.com](https://git-scm.com) نصبش کن، بعد در ترمینال (CMD/Terminal) این ۶ خط را **به‌ترتیب** اجرا کن:

```bash
cd مسیر/پوشه/obsidian-project-quest
git init
git add -A
git commit -m "🎉 Obsidian Project Quest v3.0 — fully bilingual gamified Obsidian vault"
git branch -M main
git remote add origin https://github.com/CheginiSoroush/obsidian-project-quest.git
git push -u origin main
```

> موقع push اگر پنجرهٔ لاگین باز شد، با اکانت CheginiSoroush وارد شو.

### 🥈 روش ۲: GitHub Desktop (گرافیکی)

1. [desktop.github.com](https://desktop.github.com) را نصب و با اکانتت لاگین کن.
2. **File → New repository** → اسم: `obsidian-project-quest` → مسیر: یک پوشهٔ جدید خالی → **Create**.
3. **محتویات** این بسته را (Ctrl+A → کپی) داخل آن پوشه بریز.
   - 🍎 macOS: قبل از انتخاب، در Finder کلید **Cmd+Shift+.** را بزن تا پوشهٔ مخفی `.obsidian` هم دیده و انتخاب شود!
   - 🪟 ویندوز: `.obsidian` معمولاً در Explorer دیده می‌شود؛ اگر نبود، **Ctrl+Shift+.** (یا View → Show → Hidden items) را بزن تا در انتخاب بیاید.
4. تغییرات را بنویس و **Commit to main** → **Publish repository** → تیک Public ✅.

### 🥉 روش ۳: آپلود با مرورگر (بدون نصب چیزی)

1. در صفحهٔ ریپو: **Add file → Upload files**.
2. **محتویات** پوشهٔ بسته را (Ctrl+A داخل پوشه) بکش و در صفحهٔ آپلود رها کن — ساختار پوشه‌ها حفظ می‌شود.
   - ⚠️ پوشهٔ مخفی: در پنجرهٔ انتخاب فایل، نمایش فایل‌های مخفی را روشن کن (macOS: **Cmd+Shift+.**؛ ویندوز: **Ctrl+Shift+.**) تا `.obsidian` هم آپلود شود — یا بعد از رها کردن بقیهٔ فایل‌ها، پوشهٔ `.obsidian` را جداگانه بکش و رها کن.
3. **Commit changes**.

> هر ۳ روش یکی‌اند؛ فقط مطمئن شو پوشهٔ `.obsidian` آپلود شده است (بعد از آپلود در صفحهٔ ریپو باید `obsidian-project-quest/.obsidian` دیده شود).

---

## 🌐 قدم ۳ — فعال‌سازی سایت GitHub Pages

1. در صفحهٔ ریپو: **Settings → Pages** (منوی چپ، بخش Code and automation).
2. بخش **Build and deployment**:
   - **Source:** `Deploy from a branch`
   - **Branch:** `main` و پوشه: `/docs` ← مهم: `docs` نه root!
   - **Save**
3. ۱ تا ۲ دقیقه صبر کن → صفحه را رفرش کن → آدرس سبزرنگ سایتت بالای همان صفحه ظاهر می‌شود:

**`https://cheginisoroush.github.io/obsidian-project-quest/`** 🎉

> از این به بعد هر commit جدید، سایت را **خودکار** آپدیت می‌کند.

---

## 🏷️ قدم ۴ — حرفه‌ای‌کردن ریپو (۵ دقیقه، تأثیر بزرگ)

1. **About** (نوار کنار صفحه) → چرخ‌دنده:
   - Description را بنویس (متن پیشنهادی قدم ۱).
   - **Topics** (برای جستجو در گیت‌هاب حیاتی است):
     `obsidian` `obsidian-vault` `gamification` `productivity` `duolingo` `project-management` `task-management` `checklist` `kanban` `dataview` `persian` `farsi` `rtl` `self-hosted`
   - تیک **Releases** و **Website** (آدرس Pages) را بزن.
2. **Social preview** (همان چرخ‌دنده): عکس `docs/assets/social-preview.png` را آپلود کن — کارت زیبا در توییت‌ها، لینکدین و shareها (از قبل با سایز استاندارد ۱۲۸۰×۶۴۰ ساخته شده).
3. **پین‌کردن:** پروفایل خودت → **Customize your pins** → این ریپو را پین کن.
4. **Release نسخهٔ ۳.۰:** Releases → **Create a new release**:
   - Tag: `v3.0.0` (تیک Publish)
   - Title: `Obsidian Project Quest v3.0 — bilingual gamified Obsidian vault 🦉`
   - توضیح کوتاه (می‌توانی از همین معرفی README استفاده کنی)
   - فایل `docs/obsidian-project-quest.zip` را **Attach** کن (drag داخل صفحه) — این‌طوری از صفحهٔ Release هم مستقیم دانلود می‌شود. این زیپ **یک ولت کاملاً دوزبانه** دارد (`obsidian-project-quest/` — انگلیسی + فارسی در هر نوت، ~۴۵ مدخل، ~۱۴۰KB).

---

## 📣 قدم ۵ — جذب بازدید (مهم‌ترین بخش!)

ترتیب پیشنهادی — هر کدام ۱۰ تا ۲۰ دقیقه:

### ۱. r/ObsidianMD در ردیت (بهترین نقطهٔ شروع)
پست با فلر **Showcase**. متن آمادهٔ انگلیسی (کپی + لینک ریپو):

> **I made a Duolingo-style gamified project-management vault for Obsidian (free, open-source)**
>
> Every checkbox gives XP ⭐, every day builds a streak 🔥, every project is a castle. It ships with a 40+ item launch checklist per project (README → About → LinkedIn → demo video → v1.0), live dashboards with a GitHub-style heatmap, 18 auto-unlocking badges, Kanban boards — 100% local Markdown, no cloud, bilingual English/فارسی.
>
> Interactive demo on the site, GIF in the README. Would love feedback, especially on what badges/quests to add next!

### ۲. فروم رسمی Obsidian
[forum.obsidian.md](https://forum.obsidian.md) → دستهٔ **Share & showcase** → همان متن + اسکرین‌شات‌ها.

### ۳. دیسکورد Obsidian
سرور رسمی → کانال showcase — لینک + یک اسکرین‌شات.

### ۴. X (توییتر) — ترد کوتاه
> I turned Obsidian into Duolingo for my projects 🦉
> ✅ tick = XP ⭐ · days = streak 🔥 · projects = castles 🏰
> 18 badges, GitHub-style heatmap, 40+ item launch checklist — 100% local.
> Free & open-source 👇
> [لینک ریپو] + [لینک سایت]

### ۵. لینکدین — پست
متن فارسی/انگلیسی آماده در `06-ready-made/ready-made-texts.md` داخل خود ولت هست! داستان شخصی تعریف کن: «برای اینکه پروژه‌هام را رها نکنم، Obsidian را به بازی تبدیل کردم…»

### ۶. فارسی‌زبان‌ها
- **ویرگول (virgool.net):** مقالهٔ «Obsidian را به دولینگو تبدیل کردم» با GIFها — جامعهٔ فارسی‌زبان عاشق این محتواست.
- کانال‌ها/گروه‌های تلگرام برنامه‌نویسی و بهره‌وری.
- متن آماده:

> 🦉 Obsidian رو تبدیل به دولینگوی پروژه‌هام کردم!
> هر تیک ⭐XP می‌ده، هر روز استریک 🔥، هر پروژه یه قلعه 🏰 — با داشبورد، هیت‌مپ سالانه مثل گیت‌هاب و ۱۸ نشان.
> رایگان و متن‌باز (فارسی + English):
> [لینک]

### ۷. لیست‌های Awesome
در گیت‌هاب «awesome obsidian» را سرچ کن و به بزرگ‌ترین لیست‌ها **Pull Request** بده (اضافه‌شدن به این لیست‌ها بازدید پایدار می‌آورد).

### ۸. نکات طلایی
- ⭐ به issueها **سریع و مؤدبانه** جواب بده — ریپوهای زنده ستاره می‌گیرند.
- 🔄 هر ۲-۳ هفته یک به‌روزرسانی/Release کوچک.
- 🎬 یک ویدئوی ۶۰ ثانیه‌ای از ولت بساز و اولِ README بگذار — بازدید را چند برابر می‌کند.
- 🧑‍💻 لینک ریپو را در README پروفایل گیت‌هاب‌ات هم بگذار.

---

## 🔁 بعداً: به‌روزرسانی ولت

- **تغییر متن/قالب:** فایل را ادیت کن → commit → سایت Pages خودکار آپدیت می‌شود.
- **تغییر خود ولت (ZIP دانلودی):** پوشهٔ `obsidian-project-quest` داخل ریپو را آپدیت کن **و** ZIP جدید بساز:
  1. **پوشهٔ ولت** (`obsidian-project-quest`) را راست‌کلیک → Compress/Send to → Compressed (zipped) folder
  2. ZIP را جای `docs/obsidian-project-quest.zip` بگذار (همان اسم)
  3. 🍎 macOS: قبل از Compress با **Cmd+Shift+.** مطمئن شو پوشهٔ مخفی `.obsidian` داخل انتخاب است
  4. commit کن — دکمهٔ دانلود سایت، ZIP جدید را می‌دهد

> 🌐 ولت **کاملاً دوزبانه** است (انگلیسی + فارسی در هر نوت؛ داشبوردها خودکار از زبان رابط Obsidian پیروی می‌کنند) — یک ولت، بدون نسخه‌های موازی که هم‌گام نگه داریم.

## 🩹 عیب‌یابی

| مشکل | راه‌حل |
|---|---|
| سایت Pages باز نمی‌شود | Settings → Pages → مطمئن شو Branch=`main` و پوشه=`/docs`؛ ۲ دقیقه صبر کن و رفرش کن |
| بعد از Public‌کردن ریپو، سایت ۴۰۴ می‌دهد | Pages رایگان فقط برای ریپوهای Public است؛ بعد از تبدیل Private→Public اولین دیپلوی چند دقیقه طول می‌کشد — یک commit خالی بزن یا Settings→Pages را دوباره Save کن و کمی صبر کن |
| دکمهٔ دانلود سایت 404 می‌دهد | فایل `docs/obsidian-project-quest.zip` واقعاً push شده؟ (چک: ریپو → docs) |
| `.obsidian` آپلود نشده | روش ۱ (git) یا ۲ (Desktop) را انجام بده؛ در macOS یادت نرود Cmd+Shift+. |
| GIFها/بنر در README نمی‌آیند | مسیرها نسبتیند: `docs/assets/...` — اگر پوشهٔ docs درست push شده باشد کار می‌کند |

---

> 🦉 آخرین نکته: قبل از پخش‌وپراکن، خودت یک بار همهٔ لینک‌ها را چک کن: سایت، دکمهٔ دانلود، لینک ریپو در README. قلعه‌ات را آمادهٔ مهمان‌ها کن! ⚔️

</div>
