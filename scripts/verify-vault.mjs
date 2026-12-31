#!/usr/bin/env node
// verify-vault.mjs — structural + security verification for the obsidian-project-quest vault template.
//
//   node scripts/verify-vault.mjs [vault-folder]
//
// What it checks:
//   1. every JSON file under .obsidian/ parses
//   2. every .md file in the vault has balanced code fences
//   3. every ```dataviewjs block in the vault executes without throwing
//      (run against a fixture vault that contains hostile project/quest names,
//       e.g. `<img src=x onerror=alert(1)>` and `" onmouseover="alert(2)`)
//   4. dashboard HTML output escapes those names as text — no raw HTML/JS injection
//   5. the security settings are as intended:
//        dataview: enableDataviewJs=true, allowHtml=true, enableInlineDataviewJs=false
//        templater: triggerOnFileCreation=true
//   6. start-here.md carries the security warning (EN + FA) and the pinned
//      plugin-version list, consistent with docs/plugin-versions.json
//   7. every enabled plugin id in community-plugins.json and every bundled
//      config folder under .obsidian/plugins/ matches a known marketplace id
//
// Exit code 0 = all checks pass. Zero dependencies, Node >= 16.

import { readFileSync, readdirSync, statSync, existsSync } from "node:fs";
import { join, dirname, relative } from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const VAULT = process.argv[2] ? resolve(process.argv[2]) : join(ROOT, "obsidian-project-quest");

let failures = 0;
const ok = (msg) => console.log("  \u2714 " + msg);
const bad = (msg) => { failures++; console.log("  \u2718 " + msg); };

function resolve(p) {
  return p.startsWith("/") ? p : join(process.cwd(), p);
}

function walk(dir, acc = []) {
  for (const e of readdirSync(dir)) {
    const p = join(dir, e);
    if (statSync(p).isDirectory()) walk(p, acc);
    else acc.push(p);
  }
  return acc;
}

// ---------------------------------------------------------------------------
// 1. JSON files under .obsidian/ parse
// ---------------------------------------------------------------------------
console.log("\n[1] JSON config files parse");
for (const f of walk(join(VAULT, ".obsidian")).filter((f) => f.endsWith(".json"))) {
  try {
    JSON.parse(readFileSync(f, "utf8"));
    ok(relative(VAULT, f));
  } catch (e) {
    bad(`${relative(VAULT, f)} — ${e.message}`);
  }
}

// ---------------------------------------------------------------------------
// 2. Markdown code fences are balanced
// ---------------------------------------------------------------------------
console.log("\n[2] Markdown code fences balanced");
const mdFiles = walk(VAULT).filter((f) => f.endsWith(".md"));
for (const f of mdFiles) {
  const n = (readFileSync(f, "utf8").match(/^```/gm) || []).length;
  if (n % 2 === 0) ok(`${relative(VAULT, f)} (${n} fences)`);
  else bad(`UNBALANCED fences (${n}) in ${relative(VAULT, f)}`);
}

// ---------------------------------------------------------------------------
// 3+4. Execute every dataviewjs block against a hostile fixture vault
// ---------------------------------------------------------------------------
// Fake Dataview "DataArray" — a real array with Dataview's .array() method.
class DA extends Array {
  array() { return DA.from(this); }
}

// Fake DateTime — supports valueOf (so date subtraction works) and toFormat.
class FDT {
  constructor(t) { this.t = typeof t === "number" ? t : new Date(t).getTime(); }
  valueOf() { return this.t; }
  toFormat() { return new Date(this.t).toISOString().slice(0, 10); }
}

const DAY = 86400000;
const fdate = (x) =>
  x instanceof FDT ? x :
  x === "now" || x === "today" ? new FDT(Date.now()) :
  typeof x === "string" && !isNaN(Date.parse(x)) ? new FDT(Date.parse(x)) :
  null;

const task = (text, done, daysAgo) => {
  const ts = done ? Date.now() - (daysAgo || 0) * DAY : null;
  return {
    text,
    completed: !!done,
    completion: done ? { ts, toFormat: () => new Date(ts).toISOString().slice(0, 10) } : null,
    path: "01-projects/x.md",
  };
};

// Fixture pages — names are deliberately hostile; they must render as text.
const pages = [
  {
    type: "project", status: "in-progress", priority: 1,
    deadline: new Date(Date.now() + 2 * DAY).toISOString().slice(0, 10),
    file: {
      name: `<img src=x onerror=alert(1)>`,
      path: `01-projects/<img src=x onerror=alert(1)>.md`,
      tasks: new DA(task("Set up the repo — ساخت ریپو ⭐20", true, 0), task("Write the README ⭐30", false)),
      mtime: new FDT(Date.now()), ctime: new FDT(Date.now()),
      link: { display: "x" },
    },
  },
  {
    type: "project", status: "idea", priority: 2, deadline: null,
    file: {
      name: `" onmouseover="alert(2)`,
      path: `01-projects/" onmouseover="alert(2).md`,
      tasks: new DA(task("Pitch the idea ⭐10", false)),
      mtime: new FDT(Date.now()), ctime: new FDT(Date.now()),
      link: { display: "x" },
    },
  },
  {
    type: "project", status: "paused", priority: 3,
    deadline: new Date(Date.now() - DAY).toISOString().slice(0, 10),
    file: {
      name: `Owl Notes — جغد نوت`,
      path: `01-projects/Owl Notes.md`,
      tasks: new DA(task("Demo GIF ⭐30", true, 1), task("Publish v1.0 ⭐50", false)),
      mtime: new FDT(Date.now()), ctime: new FDT(Date.now()),
      link: { display: "Owl Notes" },
    },
  },
  {
    type: "quest",
    deadline: new Date().toISOString().slice(0, 10),
    file: {
      name: `<script>alert(3)</script>`,
      path: `02-quests/<script>alert(3)</script>.md`,
      tasks: new DA(),
      mtime: new FDT(Date.now()), ctime: new FDT(Date.now()),
      link: { display: "x" },
    },
  },
  {
    type: "daily",
    file: {
      name: new Date().toISOString().slice(0, 10),
      path: `04-daily/${new Date().toISOString().slice(0, 10)}.md`,
      tasks: new DA(task("💪 One step for projects — یک قدم برای پروژه‌ها ⭐5", true, 0)),
      mtime: new FDT(Date.now()), ctime: new FDT(Date.now()),
      link: { display: "d" },
    },
  },
  {
    type: "note", // must NOT be picked up as a project
    file: {
      name: "free note",
      path: "05-notes/free-note.md",
      tasks: new DA(task("Whatever ⭐5", false)),
      mtime: new FDT(Date.now()), ctime: new FDT(Date.now()),
      link: { display: "f" },
    },
  },
];

// dv.pages() proxy: behaves like a DataArray of pages AND supports the
// flattened field chain `dv.pages().file.tasks.array()` used by the dashboards.
function pagesDA(list) {
  const base = DA.from(list);
  return new Proxy(base, {
    get(target, prop, recv) {
      if (prop === "file") {
        const flat = [];
        for (const p of target) for (const t of p.file.tasks) flat.push(t);
        return { tasks: { array: () => flat } };
      }
      const v = Reflect.get(target, prop, target);
      if (prop === "where") return (fn) => pagesDA(target.filter(fn));
      return typeof v === "function" ? v.bind(target) : v;
    },
  });
}

const captured = { html: [], taskLists: 0, tables: 0, errors: [] };

function makeDv() {
  return {
    pages: (arg) =>
      arg ? pagesDA(pages.filter((p) => p.file.path.startsWith(arg.replace(/"/g, ""))))
          : pagesDA(pages),
    paragraph: (h) => captured.html.push(String(h)),
    taskList: () => captured.taskLists++,
    table: () => captured.tables++,
    array: (x) => x,
    date: fdate,
    current: () => pages[0],
    el: () => {},
  };
}

const sandboxGlobals = () => ({
  moment: { locale: () => "en" },
  app: { vault: { getName: () => "TestVault" }, plugins: { getPlugin: () => null } },
  dv: makeDv(),
});

const INJECTIONS = [
  '<img src=x onerror=alert(1)>',
  'onmouseover="alert(2)',
  "<script>alert(3)</script>",
];

console.log("\n[3] every dataviewjs block executes without error");
let blockCount = 0;
for (const f of mdFiles) {
  const text = readFileSync(f, "utf8");
  const blocks = [...text.matchAll(/```dataviewjs\r?\n([\s\S]*?)```/g)];
  let bi = 0;
  for (const m of blocks) {
    blockCount++;
    const label = `${relative(VAULT, f)}#block${++bi}`;
    try {
      vm.runInNewContext(m[1], sandboxGlobals(), { timeout: 5000, label });
      ok(label);
    } catch (e) {
      captured.errors.push(label);
      bad(`${label} — ${e.message}`);
    }
  }
}

console.log("\n[4] hostile names are escaped in dashboard HTML output");
for (const inj of INJECTIONS) {
  if (captured.html.some((h) => h.includes(inj))) bad(`RAW INJECTION FOUND: ${inj}`);
  else ok(`no raw injection: ${inj}`);
}
const mustShowAsText = [
  "&lt;img src=x onerror=alert(1)&gt;",
  "&quot; onmouseover=&quot;alert(2)",
  "&lt;script&gt;alert(3)&lt;/script&gt;",
];
for (const t of mustShowAsText) {
  if (captured.html.some((h) => h.includes(t))) ok(`rendered as text: ${t}`);
  else bad(`hostile name not displayed as text: ${t}`);
}
const hrefEsc = 'href="01-projects/&lt;img src=x onerror=alert(1)&gt;.md"';
if (captured.html.some((h) => h.includes(hrefEsc))) ok(`href attribute escaped`);
else bad(`href attribute not escaped: expected ${hrefEsc}`);
const hrefRaw = 'href="01-projects/<img src=x onerror=alert(1)>.md"';
if (captured.html.some((h) => h.includes(hrefRaw))) bad("RAW INJECTION in href attribute");
else ok("no raw injection in href attributes");
// legit names must still render unescaped (behavior preserved)
if (captured.html.some((h) => h.includes(">Owl Notes — جغد نوت<") || h.includes("Owl Notes — جغد نوت"))) ok("legit project name renders normally");
else bad("legit project name missing from output — escaping may have broken rendering");
if (captured.html.some((h) => h.includes('href="01-projects/Owl Notes.md"'))) ok("legit href unchanged");
else bad("legit href changed — escaping may have broken links");

// ---------------------------------------------------------------------------
// 5. Security settings in the shipped configs
// ---------------------------------------------------------------------------
console.log("\n[5] shipped security settings");
const dvConf = JSON.parse(readFileSync(join(VAULT, ".obsidian/plugins/dataview/data.json"), "utf8"));
(dvConf.enableDataviewJs === true) ? ok("dataview: Enable JavaScript Queries = true (intentional)") : bad("dataview: enableDataviewJs should stay true");
(dvConf.allowHtml === true) ? ok("dataview: Allow HTML = true (intentional)") : bad("dataview: allowHtml should stay true");
(dvConf.enableInlineDataviewJs === false) ? ok("dataview: Inline DataviewJS ($=) = false") : bad("dataview: enableInlineDataviewJs must be false");
const tpConf = JSON.parse(readFileSync(join(VAULT, ".obsidian/plugins/templater-obsidian/data.json"), "utf8"));
(tpConf.triggerOnFileCreation === true) ? ok("templater: Trigger on new file creation = true (intentional)") : bad("templater: triggerOnFileCreation should stay true");

// ---------------------------------------------------------------------------
// 6. Security warning + pinned plugin versions travel with the vault
// ---------------------------------------------------------------------------
console.log("\n[6] start-here.md carries warning + pinned versions");
const sh = readFileSync(join(VAULT, "start-here.md"), "utf8");
(sh.includes("Security — this vault runs code from notes")) ? ok("warning present (EN)") : bad("warning missing (EN)");
(sh.includes("امنیت — این ولت از داخل نوت‌ها کد اجرا می‌کند")) ? ok("warning present (FA)") : bad("warning missing (FA)");
(sh.includes("disabled by default in this vault because the dashboards don't need it")) ? ok("inline-DataviewJS-off documented (EN)") : bad("inline-DataviewJS-off note missing (EN)");
(sh.includes("پیش‌فرض خاموش است چون داشبوردها به آن نیاز ندارند")) ? ok("inline-DataviewJS-off documented (FA)") : bad("inline-DataviewJS-off note missing (FA)");

const pvPath = join(ROOT, "docs/plugin-versions.json");
if (existsSync(pvPath)) {
  const pv = JSON.parse(readFileSync(pvPath, "utf8"));
  for (const p of pv.plugins) {
    const listed = sh.includes(`${p.name} ${p.version}`);
    listed ? ok(`start-here lists ${p.name} ${p.version}`) : bad(`start-here missing pinned version for ${p.name}`);
  }
} else {
  console.log("  (docs/plugin-versions.json not found — running against a bare vault folder, skipping cross-check)");
}

// ---------------------------------------------------------------------------
// 7. Vault plugin IDs match the pinned marketplace IDs
// ---------------------------------------------------------------------------
console.log("\n[7] vault plugin IDs match pinned marketplace IDs");
if (existsSync(pvPath)) {
  const pinned = new Set(JSON.parse(readFileSync(pvPath, "utf8")).plugins.map((p) => p.id));
  const cpPath = join(VAULT, ".obsidian/community-plugins.json");
  if (existsSync(cpPath)) {
    for (const id of JSON.parse(readFileSync(cpPath, "utf8"))) {
      pinned.has(id) ? ok(`enabled plugin id is a marketplace id: ${id}`) : bad(`community-plugins.json id "${id}" matches no known marketplace id — the plugin stays unrecognized`);
    }
  } else {
    bad("vault has no .obsidian/community-plugins.json");
  }
  const plugRoot = join(VAULT, ".obsidian/plugins");
  if (existsSync(plugRoot)) {
    for (const d of readdirSync(plugRoot, { withFileTypes: true })) {
      if (!d.isDirectory()) continue;
      pinned.has(d.name) ? ok(`bundled config folder matches a marketplace id: ${d.name}`) : bad(`bundled config folder ".obsidian/plugins/${d.name}" matches no marketplace id — its pre-config never applies to a marketplace install`);
    }
  }
} else {
  console.log("  (docs/plugin-versions.json not found — skipping ID cross-check)");
}

// ---------------------------------------------------------------------------
console.log(`\n${failures === 0 ? "ALL CHECKS PASSED" : failures + " CHECK(S) FAILED"} — ${blockCount} dataviewjs blocks, ${captured.html.length} HTML renders, ${captured.errors.length} runtime errors`);
process.exit(failures === 0 ? 0 : 1);
