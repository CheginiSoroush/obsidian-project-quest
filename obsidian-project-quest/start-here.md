# 🏰 Start Here — شروع از اینجا

![[paro.png|120]]

> [!quest] Language / زبان: English guide below · راهنمای فارسی در انتهای همین فایل ⬇️

---

## English

> [!quest] 🦉 Hello hero! I'm **Paro**, your guide on this adventure.
> **Obsidian Project Quest v3.0** turns your projects into a **role-playing game**: every task = a quest, every check = ⭐XP, every day = a streak 🔥, every project = a castle you conquer.
> **Mobile-first** design — you get exactly the same experience on your phone.

### 🚀 Install in 5 Steps (15 minutes)

#### Step 1 — Install Obsidian
Download and install it from [obsidian.md](https://obsidian.md) (free). Also install the mobile app from the App Store / Google Play — we'll sync it later.

#### Step 2 — Open the Vault
1. Put this `obsidian-project-quest` folder wherever you like (e.g. Documents).
2. In Obsidian: **Open folder as vault** → choose the `obsidian-project-quest` folder.
3. If it asks "Trust author?" — click **Trust** (it's your own vault, nothing dangerous inside).

> [!info] The vault defaults to **LTR** (left-to-right). Persian users who want a fully RTL editor: **Settings → Editor → Right-to left**.

> [!warning] 🔐 **Security — this vault runs code from notes.** The dashboards are powered by **DataviewJS** with **Allow HTML** enabled, and **Templater** is set to run automatically when a new file is created. That is how the XP bars, charts and auto-templates work — but it also means **JavaScript inside a note executes when you open it**, with access to your vault and, through Obsidian's APIs, potentially your files.
> - Only open this vault, and notes/templates you add to it, from sources you trust. A shared or downloaded note can contain code that runs without asking.
> - Before importing notes from someone else, read them as plain text first (or open them in a separate vault with DataviewJS/Templater disabled).
> - Inline DataviewJS (`$=` queries) is disabled by default in this vault because the dashboards don't need it. If you don't use the dashboards, you can also turn off **Dataview → Enable JavaScript Queries**, **Dataview → Allow HTML** and **Templater → Trigger on new file creation** — the notes stay readable, the game features just stop updating.

#### Step 3 — Enable the Plugins (the most important step!)
Go to: **Settings (gear icon) → Community plugins →**
1. Click **Turn on community plugins**.
2. Click **Browse**, then **Install** and **Enable** each of these:

| # | Exact marketplace name | What it does | Essential? |
|---|---|---|---|
| 1 | **Dataview** | The magic engine! XP, levels, streaks and all dashboards | ⭐⭐⭐ |
| 2 | **Templater** | Auto-creates projects/quests from templates | ⭐⭐⭐ |
| 3 | **Tasks** | Auto-records the completion date of every tick (streak fuel) | ⭐⭐⭐ |
| 4 | **Kanban** | Project and ticket boards | ⭐⭐ |
| 5 | **Heatmap Calendar** | Yearly heatmap (like GitHub) | ⭐⭐ |
| 6 | **Calendar** | Side calendar for daily notes | ⭐ |
| 7 | **Homepage** | Opens the home dashboard every time Obsidian starts | ⭐ |
| 8 | **Style Settings** | Appearance tweaks (optional) | — |

> [!gem] After installing Dataview, open its settings and make sure **Enable JavaScript Queries** and **Allow HTML** are on (this vault pre-configures them, but double-check). Inline DataviewJS (`$=` queries) stays off — the dashboards don't use it.
> In the Tasks settings, keep **"Set done date on every completed task"** enabled so the ✅ date is recorded automatically.

> [!gem] 🧩 **Plugin versions this vault was last checked with (2027-01-01):** Dataview 0.5.68 · Templater 2.27.0 · Tasks 8.8.1 · Kanban 2.0.51 · Heatmap Calendar 0.7.1 · Calendar 1.5.10 · Homepage 4.6.1 · Style Settings 1.0.9 — plus **Advanced URI 2.2.1**, which also ships enabled in the vault's plugin list. The marketplace always installs the latest release, so newer versions are fine; if something breaks after a plugin update, compare against this list to see which one moved.

#### Step 4 — Make Your First Tick! 🎯
1. Go to [[00-dashboard/home|🏠 Home]].
2. In the "Open quests" section, click **"🎯 Special mission"** and tick it.
3. Wait… the XP bar rises and you reach **Level 2**! 🎉

#### Step 5 — Create Your First Real Project
- In the file explorer (left sidebar), right-click the **01-projects** folder → **New note**
- Type your project name → the 40+ task template is applied **automatically**! ✨
- Start ticking — dashboards, charts and badges update live.

### 🎮 Game Rules

| Element | What is it? |
|---|---|
| ⭐ **XP** | Every checklist task carries an ⭐ value (10 to 50). Tick it, earn XP. |
| 🏅 **Level** | Each level needs more XP (100, 120, 144…). Ranks: 🐣 Novice up to 💎 Mythic |
| 🔥 **Streak** | Consecutive days on which you completed at least one task. One empty day = back to zero! |
| 🏰 **Castle** | Every project = a castle with its own progress bar and XP |
| 🗡️ **Quest** | Tasks inside projects, or free missions in the 02 folder |
| 🏆 **Badge** | 18 badges in the [[00-dashboard/badges|treasury]] unlock automatically |
| 🎫 **Ticket** | Quick tasks on the [[02-quests/tickets-board|Kanban board]] |

> [!flame] The golden Duolingo rule: **at least 50 XP every day** (that's 2–3 ticks). Don't let the flame go out!

### ☀️ Suggested Daily Routine (5 minutes)

1. **Morning:** open Obsidian → the home page opens automatically → check your status.
2. **During the day:** whenever a task is done, tick it (phone and desktop alike).
3. **Evening:** the "☀️ Today" button in Home → daily note → tick your habits, write two lines of journal.
4. **Weekend:** open [[00-dashboard/stats-and-charts|📊 Stats]] and be proud of yourself.

### 🌐 Language

- **Dashboards auto-follow Obsidian's UI language:** a Persian UI → Persian labels + Persian digits (۰۱۲۳); an English UI → English labels. To force a language, in each dashboard's first code line set `const LANG = "fa"; // or "en"`.
- **File and folder names are English** — new notes and projects are created with English names by default (e.g. `04-daily/2026-10-08.md`); checklist lines are bilingual (EN — FA).
- **Editor direction:** the vault defaults to LTR. Persian users who want a fully RTL editor: **Settings → Editor → Right-to left**.

### 🔄 Upgrading from v2.1?

- Status values in frontmatter are now English: `idea` / `in-progress` / `paused` / `done`. The old Persian values (`ایده` / `در جریان` / `متوقف` / `تکمیل`) are still recognized — nothing breaks.
- To upgrade safely: move your personal notes out of your old vault into `05-notes`, then replace the old vault folder with this new `obsidian-project-quest` folder.

### 📱 Mobile & Sync Between Devices

Install Obsidian Mobile and open the same vault folder. To keep several devices in sync, pick one of these:
- **iCloud** (iPhone/Mac — automatic and easy)
- **Obsidian Sync** (official, paid, works everywhere)
- **Syncthing** (free and open source, all platforms)
- or the simplest: keep the vault folder inside **Dropbox/Google Drive** (just watch out for simultaneous edits)

All plugins in this vault work on mobile — after installing the app, enable the same plugins in the mobile settings too.

### ⚙️ Customization

- **Colors:** open `.obsidian/snippets/quest-duolingo.css` and change `--pq-green` and its friends.
- **Daily XP goal:** find the number `50` in the [[00-dashboard/home|Home dashboard]] and in the daily template, and change it.
- **Project checklist:** edit the template at [[90-templates/project|90-templates/project]] — from then on, every new project is created with your checklist.
- **New badge:** add an object to the `badges` array in [[00-dashboard/badges|Badges]].

### ⚠️ Troubleshooting

| Problem | Solution |
|---|---|
| I see raw `dataviewjs` code | The **Dataview** plugin isn't installed/enabled, or JavaScript Queries is off |
| I tick a task but XP/streak doesn't rise | The **Tasks** plugin isn't installed (the ✅ date isn't recorded) |
| Text is left-to-right | The vault defaults to LTR — for a fully RTL editor: Settings → Editor → **Right-to left** |
| The "New project" button doesn't work | Install Templater; or right-click the 01-projects folder → New note |
| The template isn't applied automatically | Templater settings → **Trigger Templater on new file creation** must be on |
| Charts are empty | At least one tick with a recorded date is needed (Tasks) |
| No heatmap visible | The **Heatmap Calendar** plugin isn't installed/enabled |

### 🗺️ Vault Map

```text
obsidian-project-quest/
├── start-here.md          ← this guide
├── 00-dashboard/          ← home, stats-and-charts, badges
├── 01-projects/           ← your projects + Kanban board
├── 02-quests/             ← free missions + tickets board
├── 03-habits/             ← weekly habits table
├── 04-daily/              ← daily notes (auto-created)
├── 05-notes/              ← everything else
├── 06-ready-made/         ← ready-to-post LinkedIn/YouTuber/README texts
├── 90-templates/          ← project, quest and daily templates
└── 99-assets/             ← images (Paro 🦉)
```

> [!trophy] Now go — [[00-dashboard/home|the Hero's Castle]] awaits. Make your first tick and start your journey! ⚔️

---

## فارسی

> [!quest] 🦉 سلام قهرمان! من «پرو» هستم، راهنمای تو در این ماجراجویی.
> **Obsidian Project Quest v3.0** پروژه‌های تو را به یک **بازی نقش‌آفرینی** تبدیل می‌کند: هر کار = کوئست، هر چک = ⭐XP، هر روز = استریک 🔥، هر پروژه = قلعه‌ای که فتح می‌کنی.
> **موبایل‌فرست** طراحی شده — روی گوشی هم دقیقاً همین تجربه را داری.

### 🚀 نصب در ۵ قدم (۱۵ دقیقه)

#### قدم ۱ — نصب Obsidian
از [obsidian.md](https://obsidian.md) دانلود و نصب کن (رایگان). نسخهٔ موبایل را هم از اپ‌استور/گوگل‌پلی نصب کن — بعداً سینک می‌کنیم.

#### قدم ۲ — باز کردن ولت
1. این پوشهٔ `obsidian-project-quest` را هر جا خواستی بگذار (مثلاً Documents).
2. در Obsidian: **Open folder as vault** → پوشهٔ `obsidian-project-quest` را انتخاب کن.
3. اگر پرسید «Trust author?» — **Trust** را بزن (ولت خودت است، هیچ چیز خطرناکی ندارد).

> [!info] این ولت پیش‌فرض **چپ‌به‌راست (LTR)** است. کاربران فارسی‌زبان که ویرایشگرِ کاملاً راست‌به‌چپ می‌خواهند: **Settings → Editor → Right-to left**.

> [!warning] 🔐 **امنیت — این ولت از داخل نوت‌ها کد اجرا می‌کند.** داشبوردها با **DataviewJS** و گزینهٔ **Allow HTML** روشن کار می‌کنند و **Templater** طوری تنظیم شده که با ساخت فایل جدید خودکار اجرا شود. نوار XP، نمودارها و قالب‌های خودکار همین‌طور کار می‌کنند — اما یعنی **جاوااسکریپتِ داخل یک نوت، وقتی بازش می‌کنی اجرا می‌شود** و به ولتت و از راه APIهای Obsidian حتی به فایل‌هایت دسترسی دارد.
> - این ولت و نوت‌ها/قالب‌هایی را که به آن اضافه می‌کنی فقط از منبعی که اعتماد داری بگیر — نوت اشتراکی یا دانلودی می‌تواند کدی داشته باشد که بدون پرسیدن اجرا شود.
> - قبل از واردکردن نوت دیگران، اول آن را به‌صورت متن ساده بخوان (یا در ولتی جداگانه با DataviewJS و Templater خاموش بازش کن).
> - DataviewJS خطی (کوئری‌های `$=`) در این ولت پیش‌فرض خاموش است چون داشبوردها به آن نیاز ندارند. اگر از داشبوردها استفاده نمی‌کنی، می‌توانی **Dataview → Enable JavaScript Queries**، ‏**Dataview → Allow HTML** و **Templater → Trigger on new file creation** را هم خاموش کنی — نوت‌ها خوانا می‌مانند، فقط امکانات بازی به‌روز نمی‌شوند.

#### قدم ۳ — فعال‌سازی پلاگین‌ها (مهم‌ترین قدم!)
برو به: **Settings (چرخ‌دنده) → Community plugins →**
1. **Turn on community plugins** را بزن.
2. **Browse** را بزن و این‌ها را یکی‌یکی **Install** و بعد **Enable** کن:

| # | نام دقیق در مارکت | چه‌کار می‌کند؟ | ضروری؟ |
|---|---|---|---|
| ۱ | **Dataview** | موتور جادویی! XP، سطح، استریک و همهٔ داشبوردها | ⭐⭐⭐ |
| ۲ | **Templater** | ساخت خودکار پروژه/کوئست از قالب | ⭐⭐⭐ |
| ۳ | **Tasks** | ثبت خودکار تاریخِ انجام هر تیک (سوخت استریک) | ⭐⭐⭐ |
| ۴ | **Kanban** | تخته‌های پروژه و تیکت | ⭐⭐ |
| ۵ | **Heatmap Calendar** | نقشهٔ حرارتی سال (مثل گیت‌هاب) | ⭐⭐ |
| ۶ | **Calendar** | تقویم کنار صفحه برای روزانه‌ها | ⭐ |
| ۷ | **Homepage** | با هر بار باز شدن Obsidian، داشبورد خانه باز شود | ⭐ |
| ۸ | **Style Settings** | تنظیم ظاهر (اختیاری) | — |

> [!gem] بعد از نصب Dataview، داخل تنظیماتش مطمئن شو **Enable JavaScript Queries** و **Allow HTML** روشن‌اند (این ولت از قبل تنظیمش کرده، ولی چک کن). DataviewJS خطی (`$=`) خاموش می‌ماند — داشبوردها از آن استفاده نمی‌کنند.
> در تنظیمات Tasks هم گزینهٔ **«Set done date on every completed task»** روشن باشد تا تاریخ ✅ خودکار ثبت شود.

> [!gem] 🧩 **نسخه‌های پلاگین‌هایی که این ولت آخرین‌بار با آن‌ها بررسی شده (۲۰۲۷-۰۱-۰۱):** Dataview 0.5.68 · Templater 2.27.0 · Tasks 8.8.1 · Kanban 2.0.51 · Heatmap Calendar 0.7.1 · Calendar 1.5.10 · Homepage 4.6.1 · Style Settings 1.0.9 — به‌اضافهٔ **Advanced URI 2.2.1** که آن هم در فهرست پلاگین‌های ولت فعال است. مارکت همیشه آخرین نسخه را نصب می‌کند، پس نسخه‌های جدیدتر اشکالی ندارند؛ اگر بعد از آپدیت پلاگینی چیزی خراب شد، با این لیست مقایسه کن تا ببینی کدام عوض شده.

#### قدم ۴ — اولین تیک را بزن! 🎯
1. برو به [[00-dashboard/home|🏠 داشبورد خانه]].
2. در بخش «کوئست‌های باز / Open quests» روی **«🎯 مأموریت ویژه — Special mission»** کلیک کن و تیکش را بزن.
3. صبر کن… نوار XP بالا می‌رود و **سطح ۲** می‌شوی! 🎉

#### قدم ۵ — پروژهٔ واقعی خودت را بساز
- در فایل‌اکسپلورر (نوار چپ) روی پوشهٔ **01-projects** راست‌کلیک → **New note**
- اسم پروژه‌ات را بنویس → قالب ۴۰+ کاره **خودکار** اعمال می‌شود! ✨
- شروع به تیک زدن کن — داشبورد، نمودارها و نشان‌ها زنده به‌روز می‌شوند.

### 🎮 قواعد بازی

| عنصر | چیست؟ |
|---|---|
| ⭐ **XP** | هر کارِ چک‌لیست یک عدد ⭐ دارد (۱۰ تا ۵۰). تیک بزن، XP بگیر. |
| 🏅 **سطح** | هر سطح به XP بیشتری نیاز دارد (۱۰۰، ۱۲۰، ۱۴۴…). رتبه‌ها: 🐣 نوآموز تا 💎 اسطوره |
| 🔥 **استریک** | روزهای پشت‌سرهمی که حداقل یک کار تمام کرده‌ای. یک روز خالی = صفر شدن! |
| 🏰 **قلعه** | هر پروژه = یک قلعه با نوار پیشرفت و XP خودش |
| 🗡️ **کوئست** | کارهای داخل پروژه‌ها یا مأموریت‌های آزاد در پوشهٔ 02 |
| 🏆 **نشان** | ۱۸ نشان در [[00-dashboard/badges|گنجینه]] که خودکار باز می‌شوند |
| 🎫 **تیکت** | کارهای سریع روی [[02-quests/tickets-board|تختهٔ کانبان]] |

> [!flame] قانون طلایی دولینگو: **هر روز حداقل ۵۰ XP** (یعنی ۲-۳ تیک). شعله را خاموش نکن!

### ☀️ روتین روزانهٔ پیشنهادی (۵ دقیقه)

1. **صبح:** Obsidian را باز کن → صفحهٔ خانه خودکار باز می‌شود → وضعیت را ببین.
2. **در طول روز:** هر کاری تمام شد، تیکش را بزن (هم از موبایل، هم دسکتاپ).
3. **شب:** دکمهٔ «☀️ امروز» در خانه → یادداشت روزانه → عادت‌ها را تیک بزن، دو خط ژورنال.
4. **آخر هفته:** [[00-dashboard/stats-and-charts|📊 آمار]] را ببین و به خودت افتخار کن.

### 🌐 زبان و جهت

- **داشبوردها خودکار از زبان رابط کاربری اوبسیدین پیروی می‌کنند:** رابط فارسی → برچسب‌های فارسی + ارقام فارسی (۰۱۲۳)؛ رابط انگلیسی → برچسب‌های انگلیسی. برای اجبارِ یک زبان، در اولین خط کد هر داشبورد `const LANG = "fa"; // یا "en"` را تنظیم کن.
- **نام فایل‌ها و پوشه‌ها انگلیسی است** — نوت‌ها و پروژه‌های جدید به‌طور پیش‌فرض با نام انگلیسی ساخته می‌شوند (مثل `04-daily/2026-10-08.md`)؛ خطوط چک‌لیست دوزبانه‌اند (انگلیسی — فارسی).
- **جهت ویرایشگر:** ولت پیش‌فرض LTR است. برای ویرایشگر کاملاً راست‌به‌چپ: **Settings → Editor → Right-to left**.

### 🔄 ارتقا از نسخهٔ v2.1؟

- مقادیر وضعیت در فرانت‌متر حالا انگلیسی‌اند: `idea` / `in-progress` / `paused` / `done`. مقادیر فارسی قدیمی (`ایده` / `در جریان` / `متوقف` / `تکمیل`) هنوز شناسایی می‌شوند — چیزی نمی‌شکند.
- برای ارتقای امن: یادداشت‌های شخصی‌ات را از ولت قدیمی به پوشهٔ `05-notes` منتقل کن، بعد پوشهٔ ولت قدیمی را با همین پوشهٔ جدید `obsidian-project-quest` جایگزین کن.

### 📱 موبایل و سینک بین دستگاه‌ها

اپ Obsidian Mobile را نصب کن و همان پوشهٔ ولت را باز کن. برای همسان‌سازی چند دستگاه، یکی از این‌ها:
- **iCloud** (آیفون/مک — خودکار و ساده)
- **Obsidian Sync** (رسمی، پولی، همه‌جا کار می‌کند)
- **Syncthing** (رایگان و متن‌باز، برای همهٔ پلتفرم‌ها)
- یا ساده‌ترین: پوشهٔ ولت داخل **Dropbox/Google Drive** (فقط مراقب تداخل هم‌زمان باش)

همهٔ پلاگین‌های این ولت روی موبایل کار می‌کنند — بعد از نصب اپ، همان پلاگین‌ها را در تنظیمات موبایل هم فعال کن.

### ⚙️ شخصی‌سازی

- **رنگ‌ها:** فایل `.obsidian/snippets/quest-duolingo.css` را باز کن و `--pq-green` و دوستانش را عوض کن.
- **هدف روزانهٔ XP:** در [[00-dashboard/home|داشبورد خانه]] و قالب روزانه، عدد `50` را پیدا کن و عوضش کن.
- **چک‌لیست پروژه:** قالب را در [[90-templates/project|90-templates/project]] ویرایش کن — از آن به بعد همهٔ پروژه‌های جدید با چک‌لیستِ خودت ساخته می‌شوند.
- **نشان جدید:** در [[00-dashboard/badges|نشان‌ها]] به آرایهٔ `badges` یک آبجکت اضافه کن.

### ⚠️ رفع اشکال

| مشکل | راه‌حل |
|---|---|
| کدهای خام `dataviewjs` می‌بینم | پلاگین **Dataview** نصب/فعال نیست، یا JavaScript Queries خاموش است |
| تیک می‌زنم ولی XP/استریک بالا نمی‌رود | پلاگین **Tasks** نصب نیست (تاریخ ✅ ثبت نمی‌شود) |
| متن چپ‌به‌راست است | ولت پیش‌فرض LTR است — برای ویرایشگر کاملاً راست‌به‌چپ: Settings → Editor → **Right-to left** |
| دکمهٔ «پروژه جدید» کار نمی‌کند | Templater را نصب کن؛ یا راست‌کلیک روی پوشهٔ 01-projects → New note |
| قالب خودکار اعمال نمی‌شود | تنظیمات Templater → **Trigger Templater on new file creation** روشن باشد |
| نمودارها خالی‌اند | باید حداقل یک تیک با تاریخ ثبت شده باشد (Tasks) |
| هیتمپ دیده نمی‌شود | پلاگین **Heatmap Calendar** نصب/فعال نیست |

### 🗺️ نقشهٔ ولت

```text
obsidian-project-quest/
├── start-here.md          ← همین راهنما
├── 00-dashboard/          ← خانه، آمار و نمودارها، نشان‌ها
├── 01-projects/           ← پروژه‌هات + تختهٔ کانبان
├── 02-quests/             ← مأموریت‌های آزاد + تختهٔ تیکت
├── 03-habits/             ← جدول عادت‌های هفتگی
├── 04-daily/              ← یادداشت‌های روزانه (خودکار ساخته می‌شود)
├── 05-notes/              ← هر چیز دیگر
├── 06-ready-made/         ← متن‌های آمادهٔ لینکدین/یوتیوبر/README
├── 90-templates/          ← قالب‌های پروژه، کوئست و روزانه
└── 99-assets/             ← تصاویر (پرو 🦉)
```

> [!trophy] حالا برو — [[00-dashboard/home|قلعهٔ قهرمان]] منتظر توست. اولین تیک را بزن و سفرت را شروع کن! ⚔️
