# 🚀 Obsidian Project Quest v3.0 — Complete Publish & Promotion Guide

<div align="center"><p><b>English</b> &nbsp;·&nbsp; <a href="PUBLISH-GUIDE.fa.md">فارسی</a></p></div>

> This guide is for the **repo owner only** (that's you!). After publishing you can keep it or delete it.

---

## ✅ Current status — everything is pre-configured

This package is already wired to your repo; **no find/replace needed**:

| Item | Value |
|---|---|
| Target repo | `CheginiSoroush/obsidian-project-quest` |
| Site URL (after enabling Pages) | `https://cheginisoroush.github.io/obsidian-project-quest/` |
| Release version | `v3.0.0` |
| License | MIT — **Soroush Chegini** |
| Download ZIP | `obsidian-project-quest.zip` — **one fully bilingual vault** (EN + FA in every note, ~45 entries, ~140KB) |

Every link in the READMEs, the bilingual site and the star buttons already points to these exact URLs. Just push!

```text
obsidian-project-quest/        ← you push the contents of this folder
├── README.md / README.fa.md   ← bilingual README (animated banner + demo GIFs)
├── PUBLISH-GUIDE.md / .fa.md  ← this guide (EN + FA)
├── LICENSE                    ← MIT (Soroush Chegini)
├── obsidian-project-quest/    ← the bilingual vault (EN + FA in every note, incl. hidden .obsidian)
└── docs/
    ├── index.html             ← GitHub Pages site (bilingual + interactive demo)
    ├── obsidian-project-quest.zip ← the downloadable vault — one bilingual vault (v3.0)
    └── assets/                ← animated banner, screenshots, GIFs, mascots
```

---

## 🏗️ Step 1 — Create the repository on GitHub

1. Log in to [github.com](https://github.com) with the **CheginiSoroush** account.
2. Top-right **+** → **New repository**.
3. Settings:
   - **Repository name:** `obsidian-project-quest` ← exactly this (all links are wired to this name)
   - **Description:** `🏆 Duolingo-style gamified project management for Obsidian — XP, streaks, badges & charts. Bilingual (EN/FA).`
   - **Public** ✅ — required for free GitHub Pages and for discoverability
   - Do **not** tick "Add README / .gitignore / license" — everything is already here!
4. **Create repository** → an upload help page opens — keep it open and go to Step 2.

> 💡 If you already created the repo, just make sure it's empty (or delete its previous files) and continue with it.

---

## ⬆️ Step 2 — Upload the files (3 methods; pick one)

### 🥇 Method 1: Command line (fastest & most reliable)

If you don't have git, install it from [git-scm.com](https://git-scm.com), then run these 6 lines in a terminal (CMD/Terminal) **in order**:

```bash
cd path/to/obsidian-project-quest
git init
git add -A
git commit -m "🎉 Obsidian Project Quest v3.0 — fully bilingual gamified Obsidian vault"
git branch -M main
git remote add origin https://github.com/CheginiSoroush/obsidian-project-quest.git
git push -u origin main
```

> If a login window pops up during push, sign in with the CheginiSoroush account.

### 🥈 Method 2: GitHub Desktop (graphical)

1. Install [desktop.github.com](https://desktop.github.com) and sign in.
2. **File → New repository** → name: `obsidian-project-quest` → location: a new empty folder → **Create**.
3. Copy the **contents** of this package (Ctrl+A → copy) into that folder.
   - 🍎 macOS: before selecting, press **Cmd+Shift+.** in Finder so the hidden `.obsidian` folder shows up and gets selected!
   - 🪟 Windows: `.obsidian` is normally visible in Explorer; if not, press **Ctrl+Shift+.** (or View → Show → Hidden items) so it's included.
4. Write a summary and **Commit to main** → **Publish repository** → tick Public ✅.

### 🥉 Method 3: Browser upload (no installs)

1. On the repo page: **Add file → Upload files**.
2. Drag & drop the **contents** of the package folder (Ctrl+A inside the folder) onto the upload area — folder structure is preserved.
   - ⚠️ Hidden folders: in the file picker, enable hidden files (macOS: **Cmd+Shift+.**; Windows: **Ctrl+Shift+.**) so `.obsidian` is included — or drag the `.obsidian` folder separately after the main drop.
3. **Commit changes**.

> All 3 methods are equivalent; just make sure the `.obsidian` folder got uploaded (afterwards the repo should show `obsidian-project-quest/.obsidian`).

---

## 🌐 Step 3 — Enable the GitHub Pages site

1. On the repo page: **Settings → Pages** (left menu, "Code and automation" section).
2. Under **Build and deployment**:
   - **Source:** `Deploy from a branch`
   - **Branch:** `main` and folder: `/docs` ← important: `docs`, not root!
   - **Save**
3. Wait 1–2 minutes → refresh → the green site URL appears at the top of that page:

**`https://cheginisoroush.github.io/obsidian-project-quest/`** 🎉

> From now on, every new commit updates the site **automatically**.

---

## 🏷️ Step 4 — Polish the repo (5 minutes, big impact)

1. **About** (sidebar) → gear icon:
   - Write the Description (suggested text from Step 1).
   - **Topics** (vital for GitHub search):
     `obsidian` `obsidian-vault` `gamification` `productivity` `duolingo` `project-management` `task-management` `checklist` `kanban` `dataview` `persian` `farsi` `rtl` `self-hosted`
   - Tick **Releases** and **Website** (the Pages URL).
2. **Social preview** (same gear): upload `docs/assets/social-preview.png` — a beautiful card for tweets, LinkedIn and shares (already made at the standard 1280×640).
3. **Pin it:** your profile → **Customize your pins** → pin this repo.
4. **Release v3.0.0:** Releases → **Create a new release**:
   - Tag: `v3.0.0` (tick Publish)
   - Title: `Obsidian Project Quest v3.0 — bilingual gamified Obsidian vault 🦉`
   - A short description (you can reuse the README intro)
   - **Attach** `docs/obsidian-project-quest.zip` (drag it into the page) — this way it's also downloadable straight from the Release page. The ZIP contains **one fully bilingual vault** (`obsidian-project-quest/` — English + Persian in every note, ~45 entries, ~140KB).

---

## 📣 Step 5 — Attract visitors (the most important part!)

Suggested order — 10 to 20 minutes each:

### 1. r/ObsidianMD on Reddit (best starting point)
Post with the **Showcase** flair. Ready-to-post text (copy + repo link):

> **I made a Duolingo-style gamified project-management vault for Obsidian (free, open-source)**
>
> Every checkbox gives XP ⭐, every day builds a streak 🔥, every project is a castle. It ships with a 40+ item launch checklist per project (README → About → LinkedIn → demo video → v1.0), live dashboards with a GitHub-style heatmap, 18 auto-unlocking badges, Kanban boards — 100% local Markdown, no cloud, bilingual English/فارسی.
>
> Interactive demo on the site, GIF in the README. Would love feedback, especially on what badges/quests to add next!

### 2. Official Obsidian forum
[forum.obsidian.md](https://forum.obsidian.md) → **Share & showcase** category → same text + screenshots.

### 3. Obsidian Discord
Official server → showcase channel — link + one screenshot.

### 4. X (Twitter) — short thread
> I turned Obsidian into Duolingo for my projects 🦉
> ✅ tick = XP ⭐ · days = streak 🔥 · projects = castles 🏰
> 18 badges, GitHub-style heatmap, 40+ item launch checklist — 100% local.
> Free & open-source 👇
> [repo link] + [site link]

### 5. LinkedIn — launch post
Ready-made Persian/English texts are in `06-ready-made/ready-made-texts.md` inside the vault itself! Tell a personal story: "I turned Obsidian into a game so I'd never abandon my projects…"

### 6. Persian-speaking audiences
- **Virgool (virgool.net):** an article titled «Obsidian را به دولینگو تبدیل کردم» with GIFs — the Persian community loves this content.
- Programming/productivity Telegram channels and groups.
- Ready-to-post Persian text:

> 🦉 Obsidian رو تبدیل به دولینگوی پروژه‌هام کردم!
> هر تیک ⭐XP می‌ده، هر روز استریک 🔥، هر پروژه یه قلعه 🏰 — با داشبورد، هیت‌مپ سالانه مثل گیت‌هاب و ۱۸ نشان.
> رایگان و متن‌باز (فارسی + English):
> [لینک]

### 7. Awesome lists
On GitHub, search for "awesome obsidian" and send **Pull Requests** to the biggest lists (being listed there brings steady traffic).

### 8. Golden tips
- ⭐ Answer issues **quickly and politely** — living repos earn stars.
- 🔄 Ship a small update/Release every 2–3 weeks.
- 🎬 Make a 60-second video of the vault and put it at the top of the README — it multiplies traffic.
- 🧑‍💻 Put the repo link in your GitHub profile README too.

---

## 🔁 Later: updating the vault

- **Text/template changes:** edit the file → commit → the Pages site updates automatically.
- **Vault changes (the downloadable ZIP):** update the `obsidian-project-quest` folder in the repo **and** rebuild the ZIP:
  1. Right-click the **vault folder** (`obsidian-project-quest`) → Compress / Send to → Compressed (zipped) folder
  2. Put the new ZIP in place of `docs/obsidian-project-quest.zip` (same name)
  3. 🍎 macOS: before compressing, press **Cmd+Shift+.** to make sure the hidden `.obsidian` folder is included in the selection
  4. Commit — the site's download button now serves the new ZIP

> 🌐 The vault is **fully bilingual** (English + Persian in every note; the dashboards auto-follow the Obsidian UI language) — one vault, no variants to keep in sync.

## 🩹 Troubleshooting

| Problem | Fix |
|---|---|
| Pages site won't open | Settings → Pages → make sure Branch=`main` and folder=`/docs`; wait 2 minutes and refresh |
| Site 404 right after making the repo public (was private) | Free Pages works only for public repos; after switching Private→Public the first deploy can take a few minutes — push an empty commit or re-save Settings→Pages, then wait |
| Download button gives 404 | Is `docs/obsidian-project-quest.zip` really pushed? (check: repo → docs) |
| `.obsidian` didn't upload | Use method 1 (git) or 2 (Desktop); on macOS remember Cmd+Shift+. |
| GIFs/banner don't render in the README | Paths are relative: `docs/assets/...` — they work if the docs folder was pushed correctly |

---

> 🦉 Last tip: before spreading the word, click through every link once yourself: the site, the download button, the repo links in the README. Get your castle ready for guests! ⚔️
