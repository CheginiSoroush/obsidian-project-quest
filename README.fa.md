<div dir="rtl">

<div align="center">
  <a href="https://cheginisoroush.github.io/obsidian-project-quest/">
    <img src="docs/assets/banner.svg" alt="بنر متحرک Obsidian Project Quest با نوار XP و جغد پرو" width="100%">
  </a>

  <br>

  <a href="https://github.com/CheginiSoroush/obsidian-project-quest/blob/main/LICENSE"><img alt="لایسنس MIT" src="https://img.shields.io/badge/license-MIT-58CC02?style=for-the-badge"></a>
  <a href="https://github.com/CheginiSoroush/obsidian-project-quest/releases"><img alt="نسخهٔ انتشار" src="https://img.shields.io/github/v/release/CheginiSoroush/obsidian-project-quest?style=for-the-badge&color=58CC02"></a>
  <a href="https://cheginisoroush.github.io/obsidian-project-quest/"><img alt="GitHub Pages" src="https://img.shields.io/badge/سایت%20زنده-GitHub%20Pages-FFC800?style=for-the-badge&logo=github"></a>
  <a href="https://obsidian.md"><img alt="ساخته‌شده برای Obsidian" src="https://img.shields.io/badge/ساخته‌شده%20برای-Obsidian-7C3AED?style=for-the-badge&logo=obsidian&logoColor=white"></a>
  <a href="README.md"><img alt="دوزبانه: فارسی + English" src="https://img.shields.io/badge/bilingual-FA%2BEN-58CC02?style=for-the-badge"></a>

  <h3>🏆 سیستم مدیریت پروژهٔ بازی‌وار برای Obsidian — به سبک دولینگو</h3>
  <p><a href="README.md">English</a> &nbsp;·&nbsp; <b>فارسی</b></p>
</div>

---

**هر تیک = ⭐XP • هر روز = استریک 🔥 • هر پروژه = قلعه‌ای که فتح می‌کنی 🏰**

Obsidian Project Quest یک **ولت آمادهٔ Obsidian** است که کار روی پروژه‌های واقعی را به بازی تبدیل می‌کند: XP، سطح، رتبه، استریک، نشان، تخته کانبان، داشبورد و نمودارهای زنده — همه ۱۰۰٪ لوکال و با فایل‌های Markdown ساده. **کاملاً دوزبانه: هر نوت انگلیسی + فارسی دارد، داشبوردها از زبان رابط Obsidian تو پیروی می‌کنند و نام همهٔ فایل‌ها انگلیسی است**، موبایل‌فرست، و همراه با **چک‌لیست ۴۰+ کاره** برای هر پروژهٔ جدید (ریدمی → درباره → لینکدین → یوتیوبرها → ویدئو → انتشار نسخهٔ ۱.۰).

> 🆕 **چه خبر در v3.0.0** — یک ولت کاملاً دوزبانه (EN + FA در هر نوت) • نام فایل‌های انگلیسی • داشبوردها خودکار از زبان رابط Obsidian پیروی می‌کنند • ارقام فارسی در حالت فارسی • پیش‌فرض LTR و RTL-آماده برای کاربران فارسی.

</div>

<div align="center">
  <img src="docs/assets/demo-fa.gif" alt="دموی تعاملی Obsidian Project Quest: تیک زدن کوئست، گرفتن XP و Level-Up با کانفتی" width="380">

  **🕹️ [دموی تعاملی زنده را امتحان کن](https://cheginisoroush.github.io/obsidian-project-quest/#demo)** &nbsp;·&nbsp; **⬇️ [دانلود ولت (ZIP)](docs/obsidian-project-quest.zip)**
</div>

<div dir="rtl">

> [!WARNING]
> **امنیت — این ولت از داخل نوت‌ها کد اجرا می‌کند.** داشبوردها با **DataviewJS** و گزینهٔ **Allow HTML** کار می‌کنند و **Templater** طوری تنظیم شده که هنگام ساخت فایل جدید خودکار اجرا شود. نوار XP، نمودارها و قالب‌های خودکار همین‌طور کار می‌کنند — اما یعنی **جاوااسکریپت داخل یک نوت وقتی بازش می‌کنی اجرا می‌شود** و به ولتت و از راه APIهای Obsidian حتی به فایل‌هایت دسترسی دارد.
>
> - این ولت و نوت‌ها/قالب‌هایی را که به آن اضافه می‌کنی فقط از منبع مورد اعتماد بگیر. نوت اشتراکی یا دانلودی می‌تواند کدی داشته باشد که بدون پرسیدن اجرا شود.
> - قبل از واردکردن نوت دیگران، اول آن را به‌صورت متن ساده بخوان (یا در ولت جداگانه‌ای با DataviewJS و Templater خاموش بازش کن).
> - DataviewJS خطی (کوئری‌های `$=`) در این ولت پیش‌فرض خاموش است چون داشبوردها به آن نیاز ندارند. اگر از داشبوردها استفاده نمی‌کنی، می‌توانی در تنظیمات **Dataview → Enable JavaScript queries**، ‏**Dataview → Allow HTML** و **Templater → Trigger on new file creation** را هم خاموش کنی — نوت‌ها خوانا می‌مانند، فقط امکانات بازی به‌روز نمی‌شوند.

## 🖼️ چی می‌گیری؟

</div>

<div align="center">
  <img src="docs/assets/screens.svg" alt="داشبوردهای Obsidian Project Quest: خانه، گنجینهٔ نشان‌ها، آمار با هیت‌مپ و دونات" width="100%">
</div>

<div dir="rtl">

## 🎮 مکانیک‌های بازی

| عنصر | چیست؟ |
|---|---|
| ⭐ **XP** | هر تسک چک‌لیست عدد XP خودش را در متن دارد (مثل `⭐30`). تیک بزنی، امتیاز می‌گیری — داشبورد خودش جمع می‌زند. |
| 🏅 **سطح** | ۸ رتبه از 🐣 *نوآموز* تا 💎 *اسطوره*، با منحنی XP افزایشی. |
| 🔥 **استریک** | روزهای پشت‌سرهم فعال — یک روز خالی = خاموشی شعله! هدف: **۵۰ XP در روز**. |
| 🏰 **قلعه** | پروژه‌های تو؛ هرکدام با نوار پیشرفت زنده، بودجهٔ XP و هشدار ددلاین. |
| 🗡️ **کوئست** | کارهای داخل پروژه یا مأموریت‌های آزاد (تیکت) بیرون از پروژه‌ها. |
| 🏆 **نشان** | ۱۸ نشان خودکار: استریک، XP، اولین قلعه، نویسندهٔ ریدمی، صدای لینکدین، سینماگرد… |
| 📊 **نمودار** | نمودار هفتگی XP، هیت‌مپ سالانه مثل گیت‌هاب، دونات وضعیت — همه زنده. |
| 🎫 **کانبان** | تختهٔ پروژه‌ها و تختهٔ تیکت‌ها (بک‌لاگ → انجام‌شده). |

## 🚀 شروع سریع (~۲ دقیقه بعد از نصب Obsidian)

1. **⬇️ [دانلود](docs/obsidian-project-quest.zip)** و extract — **یک پوشه** می‌بینی: `obsidian-project-quest`؛ ولت کاملاً دوزبانه (انگلیسی + فارسی در هر نوت).
2. در Obsidian: **Open folder as vault** → انتخاب `obsidian-project-quest` → **Trust**. (داشبوردها خودکار زبان رابط Obsidian تو را تشخیص می‌دهند — رابط فارسی؟ برچسب‌ها و ارقام خودکار فارسی می‌شوند.)
3. **Settings → Community plugins → Browse** → نصب پلاگین‌های جدولِ پایین (تنظیمات ضروری از قبل داخل ولت فعال شده — راهنمای کامل: [`start-here.md`](obsidian-project-quest/start-here.md)).
4. **داشبورد خانه** را باز کن و *🎯 مأموریت ویژه* را تیک بزن — نوار XP بالا می‌رود و **Level-Up** می‌گیری! 🎉
5. راست‌کلیک روی پوشهٔ پروژه‌ها → **New note** — چک‌لیست ۴۰+ کاره خودکار اعمال می‌شود. بازیِ واقعی شروع شد! ⚔️

## 🏰 چک‌لیست آمادهٔ انتشار

هر پروژهٔ جدید با ۶ فاز و ۴۰+ کوئست شروع می‌شود:

| فاز | نمونه کوئست‌ها |
|---|---|
| 📋 آماده‌سازی | ایده در یک پاراگراف • اسم پروژه • مخاطب هدف |
| 📖 ریدمی | README اولیه • GIF دمو • پیش‌نیازها • بج‌ها • لایسنس |
| ℹ️ درباره | بخش About • راه‌های تماس • پروفایل سوشال |
| 📣 تبلیغات | پست لینکدین • مقاله فنی • ترد X • پیام به ۳ یوتیوبر • کامیونیتی‌ها |
| 🎬 ویدئو | اسکریپت • ویدئوی دمو زیر ۳ دقیقه • انتشار • کلیپ Shorts/Reels |
| 💎 جلا | FAQ • CONTRIBUTING • چنج‌لاگ • تگ v1.0.0 • بازخورد |

## 🧩 قدرت‌گرفته از پلاگین‌های کامیونیتی

ولت با این پلاگین‌های کامیونیتیِ فعال عرضه می‌شود و آخرین‌بار با همین نسخه‌ها بررسی شده (۲۰۲۷-۰۱-۰۱) — فهرست ماشین‌خوان: [`docs/plugin-versions.json`](docs/plugin-versions.json):

| پلاگین | نسخهٔ بررسی‌شده | ریپازیتوری |
|---|---|---|
| **Dataview** — موتور داشبوردها | 0.5.68 | [blacksmithgu/obsidian-dataview](https://github.com/blacksmithgu/obsidian-dataview) |
| **Templater** — قالب خودکار | 2.27.0 | [silentvoid13/Templater](https://github.com/SilentVoid13/Templater) |
| **Tasks** — تاریخ ✅ = سوخت استریک | 8.8.1 | [obsidian-tasks-group/obsidian-tasks](https://github.com/obsidian-tasks-group/obsidian-tasks) |
| **Kanban** — تخته‌های پروژه و تیکت | 2.0.51 | [community-archive/obsidian-kanban](https://github.com/community-archive/obsidian-kanban) |
| **Heatmap Calendar** — هیت‌مپ سالانه | 0.7.1 | [richardsl/heatmap-calendar-obsidian](https://github.com/richardsl/heatmap-calendar-obsidian) |
| **Calendar** — تقویم نوت‌های روزانه | 1.5.10 | [liamcain/obsidian-calendar-plugin](https://github.com/liamcain/obsidian-calendar-plugin) |
| **Homepage** — خانه هنگام اجرا | 4.6.1 | [mirnovov/obsidian-homepage](https://github.com/mirnovov/obsidian-homepage) |
| **Advanced URI** — به‌صورت فعال در ولت | 2.2.1 | [vinzent03/obsidian-advanced-uri](https://github.com/vinzent03/obsidian-advanced-uri) |
| **Style Settings** — تنظیم ظاهر | 1.0.9 | [community-archive/obsidian-style-settings](https://github.com/community-archive/obsidian-style-settings) |

> 📌 مارکت Obsidian همیشه **آخرین نسخهٔ** هر پلاگین را نصب می‌کند، پس نسخه‌های تو می‌توانند جدیدتر باشند — اشکالی ندارد. اگر بعد از آپدیت پلاگینی داشبوردی خراب شد، با جدول بالا مقایسه کن تا معلوم شود کدام عوض شده. **Kanban** و **Style Settings** حالا در آرشیو کامیونیتی زندگی می‌کنند (دیگری فعالانه توسعه نمی‌یابند) — نسخه‌های فهرست‌شده آخرین ریلیزهایشان هستند و همچنان خوب کار می‌کنند.

## 🗺️ ساختار ولت

```text
obsidian-project-quest/
├── start-here.md          ← راهنمای گام‌به‌گام دوزبانه (EN + FA)
├── 00-dashboard/          ← خانه • آمار و نمودارها • نشان‌ها
├── 01-projects/           ← پروژه‌هات + تختهٔ کانبان
├── 02-quests/             ← کوئست‌های آزاد + تختهٔ تیکت
├── 03-habits/             ← جدول عادت‌های هفتگی
├── 04-daily/              ← یادداشت روزانه (خودکار)
├── 05-notes/              ← بقیهٔ چیزها
├── 06-ready-made/         ← متن‌های آمادهٔ لینکدین/یوتیوبر/ریدمی
├── 90-templates/          ← قالب پروژه، کوئست و روزانه
├── 99-assets/             ← ماسکات و تصاویر
└── .obsidian/             ← تنظیمات پنهان • اسنیپت‌ها • کانفیگ پلاگین‌ها
```

> 🌐 **یک ولت، هر دو زبان:** محتوای هر فایل انگلیسی + فارسی است و داشبوردهای Dataview برچسب‌ها (و ارقام) را مطابق زبان رابط Obsidian عوض می‌کنند. نام فایل‌ها انگلیسی می‌مانَد تا گیت‌هاب، سینک و Dataview همه بی‌دردسر کار کنند — ۲۹ فایل، از قبل پیکربندی‌شده.

## 🌐 لینک‌ها

- 🕹️ **سایت زنده و دموی تعاملی** — <https://cheginisoroush.github.io/obsidian-project-quest/>
- ⬇️ **دانلود ولت (دوزبانهٔ EN + FA)** — [`docs/obsidian-project-quest.zip`](docs/obsidian-project-quest.zip)
- 🇬🇧 **English** — [`README.md`](README.md)
- 🦉 **راهنمای شروع (داخل ولت)** — [`obsidian-project-quest/start-here.md`](obsidian-project-quest/start-here.md)
- 🌳 **مرور سورس ولت در GitHub** — [`tree/main/obsidian-project-quest`](https://github.com/CheginiSoroush/obsidian-project-quest/tree/main/obsidian-project-quest)

## 🤝 مشارکت

ایدهٔ نشان جدید، قالب کوئست جدید یا تغییر تم؟ خوشحال می‌شویم — Issue یا PR بزن! 🧡

## 📜 لایسنس

[MIT](LICENSE) — همیشه رایگان. یادداشت‌ها و داده‌هایت فایل‌های Markdown لوکال‌اند: **۱۰۰٪ مال خودت**.

</div>

<div align="center">
  <img src="docs/assets/mascot-celebrate.png" width="120" alt="پرو، جغدِ در حال جشن">
  <br><sub><b>حالا برو یک چیزی تیک بزن — اولین قلعه‌ات منتظر است! 🏰⚔️</b></sub>
</div>
