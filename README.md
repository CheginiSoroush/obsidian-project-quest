<div align="center">
  <a href="https://cheginisoroush.github.io/obsidian-project-quest/">
    <img src="docs/assets/banner.svg" alt="Obsidian Project Quest — animated banner with XP bar, owl mascot and floating stat chips" width="100%">
  </a>

  <br>

  <a href="https://github.com/CheginiSoroush/obsidian-project-quest/blob/main/LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-58CC02?style=for-the-badge"></a>
  <a href="https://github.com/CheginiSoroush/obsidian-project-quest/releases"><img alt="Release" src="https://img.shields.io/github/v/release/CheginiSoroush/obsidian-project-quest?style=for-the-badge&color=58CC02"></a>
  <a href="https://cheginisoroush.github.io/obsidian-project-quest/"><img alt="GitHub Pages" src="https://img.shields.io/badge/live%20site-GitHub%20Pages-FFC800?style=for-the-badge&logo=github"></a>
  <a href="https://obsidian.md"><img alt="Made for Obsidian" src="https://img.shields.io/badge/made%20for-Obsidian-7C3AED?style=for-the-badge&logo=obsidian&logoColor=white"></a>
  <a href="https://github.com/CheginiSoroush/obsidian-project-quest/stargazers"><img alt="Stars" src="https://img.shields.io/github/stars/CheginiSoroush/obsidian-project-quest?style=for-the-badge&color=FFC800"></a>
  <a href="README.fa.md"><img alt="Bilingual: FA + EN" src="https://img.shields.io/badge/bilingual-FA%2BEN-58CC02?style=for-the-badge"></a>

  <h3>🏆 Duolingo-style gamified project management for Obsidian</h3>
  <p><b>English</b> &nbsp;·&nbsp; <a href="README.fa.md">فارسی</a></p>
</div>

---

**Every tick = ⭐XP · every day = streak 🔥 · every project = a castle you conquer 🏰**

Obsidian Project Quest is a ready-to-use **Obsidian vault** that turns real project work into a game: XP, levels, ranks, streaks, badges, Kanban boards, live dashboards and charts — all running 100% locally on plain Markdown files. It is **fully bilingual: every note carries English + Persian, the dashboards auto-follow your Obsidian UI language, and all filenames are English**, mobile-first, and includes a **40+ item launch checklist** for every new project (README → About page → LinkedIn → YouTubers → demo video → v1.0 release).

> 🆕 **What's new in v3.0.0** — one fully bilingual vault (EN + FA in every note) · English filenames everywhere · dashboards auto-follow the Obsidian UI language · Persian digits in FA mode · LTR by default, RTL-ready for Persian setups.

<div align="center">
  <img src="docs/assets/demo.gif" alt="Obsidian Project Quest interactive demo: ticking a quest, gaining XP and leveling up with confetti" width="380">

  **🕹️ [Try the live interactive demo](https://cheginisoroush.github.io/obsidian-project-quest/#demo)** &nbsp;·&nbsp; **⬇️ [Download the vault (ZIP)](docs/obsidian-project-quest.zip)**
</div>

> [!WARNING]
> **Security — this vault runs code from notes.** The dashboards are powered by **DataviewJS** with **Allow HTML** enabled, and **Templater** is set to run automatically when a new file is created. That is how the XP bars, charts and auto-templates work — but it also means **JavaScript inside a note executes when you open it**, with access to your vault and, through Obsidian's APIs, potentially your files.
>
> - Only open this vault, and notes/templates you add to it, from sources you trust. A shared or downloaded note can contain code that runs without asking.
> - Before importing notes from someone else, read them as plain text first (or open them in a separate vault with DataviewJS/Templater disabled).
> - Inline DataviewJS (`$=` queries) is disabled by default in this vault because the dashboards don't need it. If you don't use the dashboards, you can also turn off **Dataview → Enable JavaScript queries**, **Dataview → Allow HTML**, and **Templater → Trigger on new file creation** in settings — the notes stay readable, the game features just stop updating.

## 🖼️ What you get

<div align="center">
  <img src="docs/assets/screens.svg" alt="Obsidian Project Quest dashboards: home castle, badge vault, stats with GitHub-style heatmap and donut chart" width="100%">
</div>

## 🎮 Game mechanics

| Element | What it is |
|---|---|
| ⭐ **XP** | Every checklist task carries its XP in the text (e.g. `⭐30`). Tick it, earn it — dashboards do the math. |
| 🏅 **Levels** | 8 ranks from 🐣 *Newbie* to 💎 *Legend*, with a rising XP curve per level. |
| 🔥 **Streak** | Consecutive active days — one empty day resets the flame! Suggested goal: **50 XP/day**. |
| 🏰 **Castles** | Your projects, each with a live progress bar, XP budget and deadline alerts. |
| 🗡️ **Quests** | Single tasks or free-standing missions (tickets) outside projects. |
| 🏆 **Badges** | 18 auto-unlocking badges: streaks, XP milestones, first castle, README author, LinkedIn voice, video maker… |
| 📊 **Charts** | Weekly XP chart, GitHub-style year heatmap, status donut, per-project race — all live. |
| 🎫 **Kanban** | Project board & ticket board (backlog → done). |

## 🚀 Quick start (~2 min after installing Obsidian)

1. **⬇️ [Download](docs/obsidian-project-quest.zip)** & extract — you get **one folder**: `obsidian-project-quest`, the fully bilingual vault (English + فارسی in every note).
2. In Obsidian: **Open folder as vault** → select `obsidian-project-quest` → **Trust**. (The dashboards auto-detect your Obsidian UI language — Persian UI? Labels and digits turn Persian automatically.)
3. **Settings → Community plugins → Browse** → install the plugins listed below (essential settings ship pre-configured — see [`start-here.md`](obsidian-project-quest/start-here.md)).
4. Open the **home dashboard** and tick *🎯 the special mission* — watch the XP bar fill and **level up!** 🎉
5. Right-click the projects folder → **New note** — the 40+ quest checklist auto-applies. Play for real. ⚔️

> 💬 Prefer Persian? فایل [README.fa.md](README.fa.md) موجود است — و خود ولت هم EN + FA دوزبانه است: هر نوت هر دو زبان را دارد و داشبوردها از زبان رابط Obsidian تو پیروی می‌کنند.

## 🏰 The built-in launch checklist

Every new project starts with 6 phases / 40+ quests:

| Phase | Example quests |
|---|---|
| 📋 Setup | Write the one-paragraph idea · name it · define the audience |
| 📖 README | Initial README · demo GIF · prerequisites · badges · license |
| ℹ️ About | About section · contact channels · social profiles |
| 📣 Promotion | LinkedIn launch post · article · X thread · pitch 3 YouTubers · communities |
| 🎬 Video | Script · demo video (<3 min) · publish · Shorts/Reels clip |
| 💎 Polish | FAQ · CONTRIBUTING · changelog · tag v1.0.0 · feedback board |

## 🧩 Powered by great community plugins

The vault ships with these community plugins enabled and was last checked against these exact versions (2027-01-01) — machine-readable list: [`docs/plugin-versions.json`](docs/plugin-versions.json):

| Plugin | Checked version | Repository |
|---|---|---|
| **Dataview** — the engine | 0.5.68 | [blacksmithgu/obsidian-dataview](https://github.com/blacksmithgu/obsidian-dataview) |
| **Templater** — auto-templates | 2.27.0 | [silentvoid13/Templater](https://github.com/SilentVoid13/Templater) |
| **Tasks** — ✅ dates = streak fuel | 8.8.1 | [obsidian-tasks-group/obsidian-tasks](https://github.com/obsidian-tasks-group/obsidian-tasks) |
| **Kanban** — project & ticket boards | 2.0.51 | [community-archive/obsidian-kanban](https://github.com/community-archive/obsidian-kanban) |
| **Heatmap Calendar** — yearly heatmap | 0.7.1 | [richardsl/heatmap-calendar-obsidian](https://github.com/richardsl/heatmap-calendar-obsidian) |
| **Calendar** — daily-notes calendar | 1.5.10 | [liamcain/obsidian-calendar-plugin](https://github.com/liamcain/obsidian-calendar-plugin) |
| **Homepage** — home on startup | 4.6.1 | [mirnovov/obsidian-homepage](https://github.com/mirnovov/obsidian-homepage) |
| **Advanced URI** — ships enabled in the vault | 2.2.1 | [vinzent03/obsidian-advanced-uri](https://github.com/vinzent03/obsidian-advanced-uri) |
| **Style Settings** — appearance tweaks | 1.0.9 | [community-archive/obsidian-style-settings](https://github.com/community-archive/obsidian-style-settings) |

> 📌 Obsidian's marketplace installs each plugin's **latest** release, so your versions can be newer — that's fine. If a dashboard ever breaks after a plugin update, compare against the table above to spot what moved. **Kanban** and **Style Settings** now live in the community archive (no longer actively maintained) — the listed versions are their final releases and still work fine.

## 🗺️ Vault structure

```text
obsidian-project-quest/
├── start-here.md          ← step-by-step bilingual guide (EN + FA)
├── 00-dashboard/          ← home · stats-and-charts · badges
├── 01-projects/           ← your projects + Kanban board
├── 02-quests/             ← free quests + ticket board
├── 03-habits/             ← weekly habit tracker
├── 04-daily/              ← daily notes (auto-created)
├── 05-notes/              ← everything else
├── 06-ready-made/         ← ready-to-paste LinkedIn/YouTuber/README texts
├── 90-templates/          ← project · quest · daily templates
├── 99-assets/             ← mascot & images
└── .obsidian/             ← hidden settings · snippets · plugin configs
```

> 🌐 **One vault, both languages:** every file's content is English + Persian, and the Dataview dashboards switch labels (and digits) to follow your Obsidian UI language. Filenames stay English so GitHub, sync and Dataview all behave — 29 files, pre-configured.

## 🌐 Links

- 🕹️ **Live site & interactive demo** — <https://cheginisoroush.github.io/obsidian-project-quest/>
- ⬇️ **Download the vault (bilingual EN + FA)** — [`docs/obsidian-project-quest.zip`](docs/obsidian-project-quest.zip)
- 🇮🇷 **فارسی** — [`README.fa.md`](README.fa.md)
- 🦉 **Start-here guide (inside the vault)** — [`obsidian-project-quest/start-here.md`](obsidian-project-quest/start-here.md)
- 🌳 **Browse the vault source on GitHub** — [`tree/main/obsidian-project-quest`](https://github.com/CheginiSoroush/obsidian-project-quest/tree/main/obsidian-project-quest)

## 🤝 Contributing

Ideas for new badges, new quest templates or theme tweaks are very welcome — open an issue or PR! 🧡

## 📜 License

[MIT](LICENSE) — free forever. Your notes and data are plain local Markdown files: **100% yours**.

<div align="center">
  <img src="docs/assets/mascot-celebrate.png" width="120" alt="Paro the owl celebrating">
  <br><sub><b>Now go tick something — your first castle awaits! 🏰⚔️</b></sub>
</div>
