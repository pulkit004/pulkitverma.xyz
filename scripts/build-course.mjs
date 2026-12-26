// Builds the AI from zero course pages from content/ai-from-zero/.
// Run from the repo root: node scripts/build-course.mjs
// No dependencies. Output is plain HTML in /ai-from-zero/, committed with the source.
import { readFileSync, writeFileSync, mkdirSync, readdirSync, existsSync } from "node:fs";
import { join } from "node:path";

const SRC = "content/ai-from-zero";
const OUT = "ai-from-zero";
const SITE = "https://pulkitverma.xyz";
const LINKEDIN = "https://www.linkedin.com/in/pulkitv/";

const esc = (s) =>
  String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const pad = (n) => String(n).padStart(2, "0");
const fmtDate = (iso) =>
  new Date(iso + "T00:00:00Z").toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });

// ---------- read content ----------
function parsePart(file) {
  const raw = readFileSync(join(SRC, file), "utf8");
  const m = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!m) throw new Error(`${file}: missing header`);
  const meta = { sources: [] };
  for (const line of m[1].split("\n")) {
    const i = line.indexOf(":");
    if (i < 0) continue;
    const key = line.slice(0, i).trim();
    const val = line.slice(i + 1).trim();
    if (key === "source") {
      const [name, checked] = val.split("|").map((s) => s.trim());
      meta.sources.push({ name, checked });
    } else meta[key] = val;
  }
  meta.part = Number(meta.part);
  for (const k of ["title", "topic", "posted"]) if (!meta[k]) throw new Error(`${file}: missing ${k}`);

  const paras = m[2].trim().split(/\n\s*\n/).map((p) => p.trim());
  paras.shift(); // the hook line ("AI from zero, part N: ..."); the title replaces it
  const body = paras.filter((p) => !p.startsWith("Coming up in AI from zero") && !/^#\w/.test(p));
  meta.lead = body.shift();
  meta.tryThis = body.find((p) => /^Try (this|it)\b/.test(p));
  meta.body = body.filter((p) => p !== meta.tryThis);
  meta.code = meta.code ? readFileSync(join(SRC, meta.code), "utf8") : "";
  return meta;
}

const course = JSON.parse(readFileSync(join(SRC, "course.json"), "utf8"));
const parts = new Map();
for (const f of readdirSync(SRC).filter((f) => /^part-\d+\.md$/.test(f))) {
  const p = parsePart(f);
  parts.set(p.part, p);
}
const upcoming = new Map(Object.entries(course.upcoming).map(([k, v]) => [Number(k), v]));
const total = course.modules.at(-1).to;
const info = (n) => parts.get(n) || upcoming.get(n);
const moduleOf = (n) => course.modules.findIndex((m) => n >= m.from && n <= m.to);
for (const [n, p] of parts) {
  if (moduleOf(n) < 0) throw new Error(`part ${n} is outside every module`);
  if (p.image && !existsSync(join(OUT, "images", p.image))) throw new Error(`part ${n}: image ${p.image} missing`);
}

// ---------- shared markup (same structure as /notes/ pages) ----------
const FONTS = `<link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link
      href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Space+Mono:wght@400;700&family=Space+Grotesk:wght@400;500;700&display=swap"
      rel="stylesheet"
    />`;

function page({ root, title, description, path, image, eyebrow, subtle, nav, body }) {
  const links = nav.map(([t, h]) => `<a href="${h}">${esc(t)}</a>`).join("\n          ");
  const url = SITE + path;
  const img = image ? `\n    <meta property="og:image" content="${SITE}/ai-from-zero/images/${image}" />` : "";
  return `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${esc(title)}</title>
    <meta name="description" content="${esc(description)}" />
    <meta name="author" content="Pulkit Verma" />
    <link rel="canonical" href="${url}" />
    <meta property="og:type" content="article" />
    <meta property="og:url" content="${url}" />
    <meta property="og:title" content="${esc(title)}" />
    <meta property="og:description" content="${esc(description)}" />
    <meta property="og:site_name" content="Pulkit Verma" />${img}
    <meta name="twitter:card" content="summary_large_image" />
    ${FONTS}
    <link rel="stylesheet" href="${root}styles.css" />
    <link rel="stylesheet" href="${root}ai-from-zero/course.css" />
  </head>
  <body>
    <a class="skip-link" href="#main-content">Skip to content</a>
    <div class="page-shell note-page-shell">
      <header class="topbar note-topbar">
        <div class="brand-lockup">
          <span class="brand-mark">PV/26</span>
          <div>
            <p class="eyebrow">${esc(eyebrow)}</p>
            <p class="subtle">${esc(subtle)}</p>
          </div>
        </div>
        <button
          class="menu-toggle"
          type="button"
          aria-expanded="false"
          aria-controls="mobile-menu"
          aria-label="Open navigation menu"
        >
          <span>Menu</span>
        </button>
        <nav class="topnav">
          ${links}
        </nav>
        <div class="mobile-menu" id="mobile-menu" hidden>
          <div class="mobile-menu-panel">
            <div class="mobile-menu-head">
              <p class="section-label">Navigate</p>
              <button class="menu-close" type="button" aria-label="Close navigation menu">
                Close
              </button>
            </div>
            <nav class="mobile-menu-links" aria-label="Mobile navigation">
              ${links}
            </nav>
          </div>
        </div>
      </header>
${body}
    </div>
    <script src="${root}app.js"></script>
  </body>
</html>
`;
}

// A lesson row in a module card. `base` is the path from the current page to /ai-from-zero/.
function row(n, base, current) {
  const it = info(n);
  const title = esc(it.title);
  if (n === current)
    return `<div class="capability-row"><span>${pad(n)}</span><div><strong>${title}</strong><p>You are here</p></div></div>`;
  if (parts.has(n))
    return `<a class="capability-row" href="${base}part-${n}/"><span>${pad(n)}</span><div><strong>${title}</strong></div></a>`;
  return `<div class="capability-row"><span>${pad(n)}</span><div><strong>${title}</strong><p>Coming soon</p></div></div>`;
}

function moduleCard(i, base, current) {
  const m = course.modules[i];
  const rows = [];
  for (let n = m.from; n <= m.to; n++) rows.push(row(n, base, current));
  return `          <article class="note-card${i === 0 ? " feature" : ""}">
            <div class="card-topline">
              <span>Module ${pad(i + 1)}</span>
              <span>/ Parts ${m.from} to ${m.to}</span>
            </div>
            <h3>${esc(m.name)}</h3>
            <p>${esc(m.outcome)}</p>
            <div class="lesson-list">
              ${rows.join("\n              ")}
            </div>
          </article>`;
}

const paragraphs = (list) => list.map((p) => `<p>${esc(p).replace(/\n/g, "<br />")}</p>`).join("\n          ");

// ---------- course home ----------
const published = [...parts.keys()].sort((a, b) => a - b);
const homeBody = `
      <main class="note-index-grid" id="main-content">
        <section class="hero-card hero-main">
          <p class="section-label">Free course / 2026</p>
          <h1>
            AI from zero
            <span>From the next-word guess to an agent you can trust.</span>
          </h1>
          <p class="hero-copy">
            ${total} short lessons in plain language. Each one takes a single question,
            answers it with an everyday picture, and ends with something you can try.
          </p>
          <div class="hero-actions">
            <a class="button button-dark" href="./part-1/">Start with part 1</a>
            <a class="button button-light" href="#modules">See all ${course.modules.length} modules</a>
          </div>
          <div class="proof-strip">
            <div class="proof-item">
              <span class="proof-label">Lessons</span>
              <strong>${total} parts, ${published.length} out now</strong>
            </div>
            <div class="proof-item">
              <span class="proof-label">Path</span>
              <strong>${course.modules.length} modules</strong>
            </div>
            <div class="proof-item">
              <span class="proof-label">Cost</span>
              <strong>Free</strong>
            </div>
          </div>
        </section>

        <aside class="hero-card hero-notes">
          <p class="section-label">How each lesson works</p>
          <h2 class="hero-notes-title">One question, one picture, one thing to try.</h2>
          <div class="signal-list">
            <div class="signal-row">
              <span>Read</span>
              <strong>The idea, with an everyday comparison</strong>
            </div>
            <div class="signal-row">
              <span>See</span>
              <strong>A hand-drawn sketch of the idea</strong>
            </div>
            <div class="signal-row">
              <span>Try</span>
              <strong>A small exercise you can do yourself</strong>
            </div>
          </div>
          <div class="mini-links">
            <a href="#modules">Modules</a>
            <a href="${LINKEDIN}" target="_blank" rel="noreferrer">
              LinkedIn <span class="external-mark">External</span>
            </a>
          </div>
        </aside>
      </main>

      <section class="notes-section" id="modules">
        <div class="section-header">
          <p class="section-label">The path</p>
          <p class="section-meta">${course.modules.length} modules / ${total} lessons</p>
        </div>
        <p class="section-intro">
          Start at part 1 if you are new. Each module builds on the one before it,
          and each lesson stands on its own if you only need one idea.
        </p>
        <div class="notes-grid">
${course.modules.map((_, i) => moduleCard(i, "./")).join("\n")}
        </div>
      </section>

      <section class="quote-band">
        <p>&ldquo;It picks what sounds likely, not what it has checked is true.&rdquo;</p>
      </section>

      <section class="resume-contact">
        <article class="resume-panel">
          <p class="section-label">Where this came from</p>
          <h3>Started as a daily LinkedIn series</h3>
          <p>
            One post a day from ${fmtDate(parts.get(published[0]).posted)}. Each lesson keeps the post
            and adds its sketch and the full exercise.
          </p>
          <div class="hero-actions">
            <a class="button button-dark" href="./part-1/">Start with part 1</a>
            <a class="button button-light" href="${LINKEDIN}" target="_blank" rel="noreferrer">Follow on LinkedIn</a>
          </div>
        </article>
        <aside class="contact-panel">
          <p class="section-label">Elsewhere on the site</p>
          <a href="../index.html">Home</a>
          <a href="../notes/index.html">Technical notes</a>
          <a href="../index.html#work">Selected work</a>
        </aside>
      </section>`;

const NAV_HOME = [["Home", "../index.html"], ["Course", "./"], ["Notes", "../notes/index.html"]];
const NAV_PART = [["Home", "../../index.html"], ["Course", "../"], ["Notes", "../../notes/index.html"]];

mkdirSync(OUT, { recursive: true });
writeFileSync(
  join(OUT, "index.html"),
  page({
    root: "../",
    title: "AI from zero: a free course - Pulkit Verma",
    description: `A free course in ${total} short lessons, from how a chatbot guesses its next word to building an AI agent you can trust.`,
    path: "/ai-from-zero/",
    image: "part-2.png",
    eyebrow: "AI from zero",
    subtle: `Free course / ${total} lessons`,
    nav: NAV_HOME,
    body: homeBody,
  })
);

// ---------- lesson pages ----------
for (const n of published) {
  const p = parts.get(n);
  const mi = moduleOf(n);
  const mod = course.modules[mi];
  const prev = info(n - 1);
  const next = info(n + 1);
  const prevBtn = prev
    ? `<a class="button button-light" href="../part-${n - 1}/">&larr; Part ${n - 1}: ${esc(prev.topic)}</a>`
    : `<a class="button button-light" href="../">&larr; Course home</a>`;
  let nextBtn;
  if (next && parts.has(n + 1))
    nextBtn = `<a class="button button-dark" href="../part-${n + 1}/">Part ${n + 1}: ${esc(next.topic)} &rarr;</a>`;
  else if (next) nextBtn = `<span class="button button-light lesson-soon">Part ${n + 1}: coming soon</span>`;
  else nextBtn = `<a class="button button-dark" href="../">Back to the course &rarr;</a>`;

  const figure = p.image
    ? `
        <figure class="proof-item lesson-figure">
          <img src="../images/${esc(p.image)}" width="1200" height="1200" alt="${esc(p.alt || "")}" loading="lazy" />
        </figure>`
    : "";
  const tryBox = p.tryThis
    ? `
        <div class="proof-item lesson-box">
          <span class="proof-label">Try this</span>
          <p>${esc(p.tryThis.replace(/^Try this[.:]?\s*/, ""))}</p>${
            p.code ? `\n          <pre class="lesson-code"><code>${esc(p.code.trimEnd())}</code></pre>` : ""
          }
        </div>`
    : "";
  const sources = p.sources.length
    ? `
        <div class="signal-list lesson-box">
          ${p.sources
            .map((s) => `<div class="signal-row"><span>Source / checked ${esc(fmtDate(s.checked))}</span><strong>${esc(s.name)}</strong></div>`)
            .join("\n          ")}
        </div>`
    : "";

  const nextModule = course.modules[mi + 1];
  const body = `
      <article class="hero-card note-article" id="main-content">
        <p class="section-label">Module ${pad(mi + 1)} / ${esc(mod.name)} / Part ${n} of ${total}</p>
        <h1>${esc(p.title)}</h1>
        <p class="note-lead">${esc(p.lead)}</p>
        <div class="tag-row">
          <span>${esc(p.topic)}</span>
          <span>Posted ${esc(fmtDate(p.posted))}</span>
        </div>${figure}
        <div class="note-body">
          ${paragraphs(p.body)}
        </div>${tryBox}${sources}
        <div class="hero-actions">
          ${prevBtn}
          ${nextBtn}
        </div>
      </article>

      <section class="notes-section">
        <div class="section-header">
          <p class="section-label">In this module</p>
          <p class="section-meta">Module ${pad(mi + 1)} / Parts ${mod.from} to ${mod.to}</p>
        </div>
        <div class="notes-grid">
${moduleCard(mi, "../", n)}
          <article class="note-card browse-card">
            <p class="section-label">Whole course</p>
            <h3>${total} lessons in ${course.modules.length} modules</h3>
            <p>${
              nextModule
                ? `Next up is module ${pad(mi + 2)}, ${esc(nextModule.name.toLowerCase())}.`
                : "This is the last module. It ends with a small agent you build yourself."
            }</p>
            <a class="note-link" href="../">See all modules</a>
          </article>
        </div>
      </section>`;

  mkdirSync(join(OUT, `part-${n}`), { recursive: true });
  writeFileSync(
    join(OUT, `part-${n}`, "index.html"),
    page({
      root: "../../",
      title: `Part ${n}: ${p.title} - AI from zero`,
      description: p.lead,
      path: `/ai-from-zero/part-${n}/`,
      image: p.image,
      eyebrow: "AI from zero",
      subtle: `Module ${pad(mi + 1)} / part ${n}`,
      nav: NAV_PART,
      body,
    })
  );
}

console.log(`Built course home and ${published.length} lessons into /${OUT}/`);
