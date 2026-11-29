// ─────────────────────────────────────────────────────────────────────────────
// app.js – sprog, routing (frem/tilbage), rendering af cases og anbefalinger.
// Indholdet af cases ligger i js/cases.js. Denne fil skal sjældent ændres.
// ─────────────────────────────────────────────────────────────────────────────

// ─── SPROG ──────────────────────────────────────────────────────────────────
const LANG_KEY = "portfolio-lang";
const UI = {
  en: {
    allCases: "All cases",
    caseOf: (i, n) => `Case ${i} of ${n}`,
    prev: "Previous case",
    next: "Next case",
    ctaTitle: "Want to hear more about this case?",
    ctaText: "I'm happy to walk you through the process and what I learned.",
    ctaContact: "Get in touch",
    ctaCv: "Download CV",
    titles: { home: "Portfolio", about: "About", recommendations: "Recommendations", contact: "Contact" },
    glance: "In short",
    readTime: n => `${n} min read`,
    readCase: "Read the case",
    moreProjects: "More projects:",
    glanceLabels: ["Challenge", "My role", "Outcome"],
    copied: "Copied!",
    copy: "Copy email"
  },
  da: {
    allCases: "Alle cases",
    caseOf: (i, n) => `Case ${i} af ${n}`,
    prev: "Forrige case",
    next: "Næste case",
    ctaTitle: "Vil du høre mere om casen?",
    ctaText: "Jeg fortæller gerne om processen, og hvad jeg lærte undervejs.",
    ctaContact: "Kontakt mig",
    ctaCv: "Download CV",
    titles: { home: "Portefølje", about: "Om mig", recommendations: "Anbefalinger", contact: "Kontakt" },
    glance: "Kort fortalt",
    readTime: n => `${n} min. læsning`,
    readCase: "Læs casen",
    moreProjects: "Flere projekter:",
    glanceLabels: ["Udfordring", "Min rolle", "Resultat"],
    copied: "Kopieret!",
    copy: "Kopiér e-mail"
  }
};

function initialLang() {
  try {
    const saved = localStorage.getItem(LANG_KEY);
    if (saved === "en" || saved === "da") return saved;
  } catch (e) {}
  // Første besøg: dansk browser → dansk side
  return (navigator.language || "").toLowerCase().startsWith("da") ? "da" : "en";
}

let currentLang = initialLang();

function getCvFile() {
  return currentLang === "da" ? "cv.pdf" : "cv-en.pdf";
}

function setLang(lang, opts = {}) {
  currentLang = lang;
  try { localStorage.setItem(LANG_KEY, lang); } catch (e) {}
  document.documentElement.lang = lang;

  document.querySelectorAll(".lang-toggle button").forEach(b => {
    const on = b.dataset.lang === lang;
    b.classList.toggle("lang-active", on);
    b.setAttribute("aria-pressed", on);
  });
  document.querySelectorAll("[data-cv-link]").forEach(a => { a.href = getCvFile(); });

  document.querySelectorAll("[data-en]").forEach(el => {
    const val = el.getAttribute("data-" + lang);
    if (val !== null) el.innerHTML = val;
  });
  document.querySelectorAll(".rec-toggle").forEach(updateRecToggleLabel);

  renderCaseCards();
  if (typeof updateThemesStatus === "function") updateThemesStatus();

  if (!opts.skipRoute && currentRoute && currentRoute.type === "case") {
    renderCaseView(currentRoute.id);
  }
  updateTitle();
}

// ─── ANBEFALINGER: VIS MERE / MINDRE ────────────────────────────────────────
function updateRecToggleLabel(btn) {
  const open = btn.getAttribute("aria-expanded") === "true";
  btn.textContent = btn.getAttribute((open ? "data-less-" : "data-more-") + currentLang);
}

function toggleRec(btn, forceOpen) {
  const card = btn.closest(".rec-card");
  const open = forceOpen === undefined ? !card.classList.contains("open") : forceOpen;
  card.classList.toggle("open", open);
  btn.setAttribute("aria-expanded", open);
  updateRecToggleLabel(btn);
}

// ─── CASE-KORT PÅ FORSIDEN ──────────────────────────────────────────────────
// Hovedcases vises som store kort. Cases med "secondary: true" i cases.js
// vises som kompakte kort under "Flere projekter".
const mainCases = () => cases.filter(c => !c.secondary);
const moreCases = () => cases.filter(c => c.secondary);

// Læsetid ud fra antal ord på case-siden (ca. 200 ord i minuttet)
function readingTime(c) {
  const text = JSON.stringify(c.detail[currentLang]).replace(/<[^>]+>/g, " ");
  return Math.max(1, Math.round(text.split(/\s+/).length / 200));
}
function readingLabel(c) {
  return UI[currentLang].readTime(readingTime(c));
}

// Hele kortet er et rigtigt link: virker med tastatur, kan åbnes i ny fane
// og giver browserens tilbage-knap noget meningsfuldt at gå tilbage til.
function caseCard(c) {
  const lang = currentLang;
  return `<a class="case-card" href="#/case/${c.id}">
    <div class="case-img">${c.img}</div>
    <div class="case-body">
      <div class="case-top"><span class="case-tag ${c.tagClass}">${c.tag[lang]}</span></div>
      <h3 class="case-title">${c.title[lang]}</h3>
      <p class="case-desc">${c.desc[lang]}</p>
      <span class="case-more">${UI[lang].readCase} <i class="ti ti-arrow-right" aria-hidden="true"></i></span>
    </div>
  </a>`;
}

function renderCaseCards() {
  document.getElementById("home-cases").innerHTML = mainCases().map(caseCard).join("");
  // Kortere kursusprojekter som én diskret linje under casene
  const more = document.getElementById("more-links");
  if (more) {
    more.innerHTML = `<span>${UI[currentLang].moreProjects}</span>` +
      moreCases().map(c => `<a href="#/case/${c.id}">${c.short || c.title[currentLang]} <i class="ti ti-arrow-right" aria-hidden="true"></i></a>`).join("");
  }
}

// ─── CASE-SIDE: FLEKSIBLE SEKTIONER ─────────────────────────────────────────
function renderSection(s) {
  const paras = (s.paras || []).map(p => `<p class="sec-text">${p}</p>`).join("");
  const after = (s.parasAfter || []).map(p => `<p class="sec-text">${p}</p>`).join("");
  let body = "";

  if (s.type === "insight") {
    return `<div class="csection"><div class="insight"><p class="insight-label">${s.label}</p><p class="insight-text">${s.text}</p></div></div>`;
  }
  if (s.type === "stats") {
    body = `<div class="research-stats">${s.items.map(i => `<div class="research-stat"><div class="research-stat-num">${i[0]}</div><div class="research-stat-lbl">${i[1]}</div></div>`).join("")}</div>`;
  }
  if (s.type === "flow") {
    body = `<div class="flow">${s.steps.map((st, i) => {
      const label = Array.isArray(st) ? st[0] : (i + 1);
      const text = Array.isArray(st) ? st[1] : st;
      return `<div class="flow-step"><span>${label}</span>${text}</div>`;
    }).join("")}</div>`;
  }
  if (s.type === "findings") {
    body = `<div class="findings-head"><span>${s.headA}</span><span></span><span>${s.headB}</span></div>
    <div class="findings">${s.rows.map(r => `<div class="finding"><div class="finding-a">${r[0]}</div><i class="ti ti-arrow-right finding-arrow" aria-hidden="true"></i><div class="finding-b">${r[1]}</div></div>`).join("")}</div>`;
  }
  if (s.type === "list") {
    body = `<ul class="responsibility-list">${s.items.map(x => `<li><i class="ti ti-check" aria-hidden="true"></i> ${x}</li>`).join("")}</ul>`;
  }
  // Personlig fortælling, fremhævet som citat-agtigt kort
  if (s.type === "story") {
    const steps = (s.steps || []).map(st => `<div class="story-step"><dt>${st[0]}</dt><dd>${st[1]}</dd></div>`).join("");
    const paras = (s.paras || []).map(p => `<p>${p}</p>`).join("");
    return `<div class="csection"><div class="story"><p class="sec-label">${s.label}</p><h2 class="story-title">${s.title}</h2>${paras}${steps ? `<dl class="story-steps">${steps}</dl>` : ""}</div></div>`;
  }
  if (s.type === "ai") {
    return `<div class="csection"><div class="ai-practice"><div class="ai-practice-head"><i class="ti ti-sparkles" aria-hidden="true"></i><div><p class="sec-label">${s.label}</p><h2 class="ai-practice-title">${s.title}</h2></div></div><div class="ai-practice-grid">${s.items.map(i => `<div class="ai-practice-item"><p class="ai-practice-label">${i[0]}</p><p class="ai-practice-text">${i[1]}</p></div>`).join("")}</div></div></div>`;
  }

  const figures = (s.images || []).map(im => `<figure class="sec-figure${im.narrow ? " sec-figure-narrow" : ""}"><img loading="lazy" src="${im.src}" alt="${im.alt || ""}">${im.caption ? `<figcaption class="sec-caption">${im.caption}</figcaption>` : ""}</figure>`).join("");

  return `<div class="csection">${s.label ? `<p class="sec-label">${s.label}</p>` : ""}${s.title ? `<h2 class="sec-title">${s.title}</h2>` : ""}${paras}${body}${figures}${after}</div>`;
}

function renderBanner(d) {
  let media = "";
  if (d.video) {
    media = `<iframe src="${d.video}" title="${d.h1}" loading="lazy" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>`;
  } else if (d.bannerImg) {
    const style = d.bannerPosition ? ` style="object-fit:cover;object-position:${d.bannerPosition}"`
      : d.bannerPad ? ` style="padding:${d.bannerPad};box-sizing:border-box"` : "";
    media = `<img src="${d.bannerImg}" alt="${d.h1}"${style}>${d.bannerCaption ? `<div class="banner-caption">${d.bannerCaption}</div>` : ""}`;
  } else {
    media = d.banner || "";
  }
  if (d.bannerPosition) {
    return `<div class="banner-portrait-wrap"><div class="hero-banner banner-portrait">${media}</div></div>`;
  }
  // bannerPhoto: fotos vises i deres egne proportioner (ingen grå kanter)
  return `<div class="hero-banner${d.bannerFull ? " banner-full" : ""}${d.bannerPhoto ? " banner-photo" : ""}">${media}</div>`;
}

// "Kort fortalt": min rolle og resultatet – til den travle læser.
// (Udfordringen, summary[0], står allerede i indledningen og vises derfor ikke.)
function renderGlance(c) {
  if (!c.summary) return "";
  // Har casen en ansvarshistorie (type "story"), fortæller den allerede rolle og resultat
  if ((c.detail[currentLang].sections || []).some(s => s.type === "story")) return "";
  const t = UI[currentLang];
  const items = c.summary[currentLang].map((txt, i) => i === 0 ? "" :
    `<div class="glance-item"><dt>${t.glanceLabels[i]}</dt><dd>${txt}</dd></div>`).join("");
  return `<section class="glance" aria-label="${t.glance}"><p class="glance-title">${t.glance}</p><dl class="glance-grid">${items}</dl></section>`;
}

function renderCase(c) {
  const d = c.detail[currentLang];
  // Resultatet står i "Kort fortalt" og i resultatboksen – ikke også i metadata
  const meta = d.meta.filter(m => !/^(Result|Resultat)$/i.test(m[0]))
    .map(m => `<div class="meta-item${m[1].length > 38 ? " meta-wide" : ""}"><span class="meta-label">${m[0]}</span><span class="meta-value">${m[1]}</span></div>`).join("");
  // Læsetid vises kun, når casen er længere end et par minutter
  const time = readingTime(c) >= 2 ? `<span class="case-time"><i class="ti ti-clock" aria-hidden="true"></i> ${readingLabel(c)}</span>` : "";

  const head = `<div class="case-header">
    <div class="case-eyebrow-row"><span class="case-eyebrow" style="${d.eyebrowStyle}">${d.eyebrow}</span>${time}</div>
    <h1 class="case-h1" tabindex="-1">${d.h1}</h1>
    <p class="case-lead">${d.lead}</p>
  </div>
  ${renderBanner(d)}
  <div class="case-facts">
    ${renderGlance(c)}
    <dl class="meta-grid">${meta}</dl>
  </div>`;

  // Sektionsbaseret layout (cases med egen struktur)
  if (d.sections) {
    const note = d.confidential ? `<div class="csection"><p class="confidential-note">${d.confidential}</p></div>` : "";
    return head + d.sections.map(renderSection).join("") + note;
  }

  const context = d.context.map(p => `<p class="sec-text">${p}</p>`).join("");
  const process = d.process.map(p => `<div class="process-card"><div class="process-num">${p[0]}</div><div class="process-card-text">${p[1]}</div></div>`).join("");
  const stats = d.resultStats.map(s => `<div><div class="result-stat-num">${s[0]}</div><div class="result-stat-lbl">${s[1]}</div></div>`).join("");
  const conf = d.confidential ? `<p class="confidential-note">${d.confidential}</p>` : "";
  const extra = d.extra
    ? `<div class="csection"><p class="sec-label">${d.extra.label}</p><h2 class="sec-title">${d.extra.title}</h2>${d.extra.paras.map(p => `<p class="sec-text">${p}</p>`).join("")}</div>`
    : "";
  const L = currentLang === "da"
    ? { context: "Kontekst", problem: "Problemet", process: "Proces", approach: "Sådan greb jeg det an", responsibility: "Mit ansvar", stood: "Det stod jeg for", result: "Resultat", led: "Hvad det førte til" }
    : { context: "Context", problem: "The problem", process: "Process", approach: "How I approached it", responsibility: "My responsibilities", stood: "What I owned", result: "Result", led: "What it led to" };

  return head + `
  <div class="csection"><p class="sec-label">${L.context}</p><h2 class="sec-title">${L.problem}</h2>${context}</div>
  <div class="csection"><p class="sec-label">${L.process}</p><h2 class="sec-title">${L.approach}</h2>${d.methodTags ? `<div class="method-tags">${d.methodTags.map(t => `<span class="method-tag">${t}</span>`).join("")}</div>` : ""}<p class="sec-text">${d.processIntro}</p><div class="process-grid">${process}</div></div>
  ${extra}
  <div class="csection"><p class="sec-label">${L.result}</p><h2 class="sec-title">${L.led}</h2><div class="result-card"><div class="result-stats">${stats}</div><div class="result-text">${d.resultText}</div></div>${conf}</div>`;
}

// Bunden af en case: kontakt-CTA + forrige/næste, så siden aldrig er en blindgyde.
function renderCaseFooter(c) {
  const t = UI[currentLang];
  const i = cases.indexOf(c);
  const prev = cases[(i - 1 + cases.length) % cases.length];
  const next = cases[(i + 1) % cases.length];
  return `<div class="case-end">
    <div class="case-cta">
      <div>
        <p class="case-cta-title">${t.ctaTitle}</p>
        <p class="case-cta-text">${t.ctaText}</p>
      </div>
      <div class="case-cta-btns">
        <a class="btn-primary" href="#/contact">${t.ctaContact}</a>
        <a class="btn-secondary" href="${getCvFile()}" target="_blank" rel="noopener" data-cv-link><i class="ti ti-download" aria-hidden="true"></i> ${t.ctaCv}</a>
      </div>
    </div>
    <nav class="case-pager" aria-label="${t.caseOf(i + 1, cases.length)}">
      <a class="pager-link prev" href="#/case/${prev.id}">
        <span class="pager-dir"><i class="ti ti-arrow-left" aria-hidden="true"></i> ${t.prev}</span>
        <span class="pager-title">${prev.title[currentLang]}</span>
      </a>
      <a class="pager-link all" href="#/cases"><i class="ti ti-layout-grid" aria-hidden="true"></i> ${t.allCases}</a>
      <a class="pager-link next" href="#/case/${next.id}">
        <span class="pager-dir">${t.next} <i class="ti ti-arrow-right" aria-hidden="true"></i></span>
        <span class="pager-title">${next.title[currentLang]}</span>
      </a>
    </nav>
  </div>`;
}

function renderCaseView(id) {
  const c = cases.find(x => x.id === id);
  if (!c) return false;
  const t = UI[currentLang];
  document.getElementById("case-progress").textContent = t.caseOf(cases.indexOf(c) + 1, cases.length);
  document.getElementById("case-detail").innerHTML = renderCase(c) + renderCaseFooter(c);
  return true;
}

// ─── ROUTING ────────────────────────────────────────────────────────────────
// Hash-baseret: hver visning har sit eget link (#/about, #/case/demant …),
// browserens frem/tilbage virker, og GoatCounter kan tælle sidevisninger.
//
// Scroll-hukommelse: Når man går TILBAGE (browser-knap eller "Alle cases"),
// lander man der, hvor man slap – ikke i toppen af siden.
const PAGES = ["home", "about", "recommendations", "contact"];
const scrollMemory = {};
let currentRoute = null;
let currentKey = null;
let navByClick = false;   // true når navigationen kommer fra et klik på siden
let lastTracked = null;
let routerStarted = false;

if ("scrollRestoration" in history) history.scrollRestoration = "manual";

function parseRoute() {
  const parts = location.hash.replace(/^#\/?/, "").split("/").filter(Boolean);
  if (parts[0] === "case" && parts[1]) return { type: "case", id: parts[1] };
  if (parts[0] === "cases") return { type: "cases", filter: parts[1] };
  // AI-afsnittet ligger på Om mig – links til #/ai hopper direkte dertil
  if (parts[0] === "ai") return { type: "page", name: "about", anchor: "ai" };
  if (PAGES.includes(parts[0])) return { type: "page", name: parts[0] };
  return { type: "page", name: "home" };
}

function routeKey(r) {
  if (r.type === "case") return "case/" + r.id;
  if (r.type === "cases") return "home";        // cases-oversigten ER forsiden
  return r.name;
}

function pageFor(r) {
  return r.type === "case" ? "case" : r.type === "cases" ? "home" : r.name;
}

function showPage(name) {
  document.querySelectorAll(".page").forEach(p => p.classList.toggle("show", p.dataset.page === name));
}

function setActiveNav(name) {
  document.querySelectorAll(".nav-links a").forEach(a => {
    const on = a.dataset.nav === name;
    a.classList.toggle("active", on);
    if (on) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
  });
}

function updateTitle() {
  if (!currentRoute) return;
  const base = "Nicoline Lodahl Isachsen";
  let title;
  if (currentRoute.type !== "case" && pageFor(currentRoute) === "home") {
    document.title = `${base} · UX & Innovation Engineer`;
    return;
  }
  if (currentRoute.type === "case") {
    const c = cases.find(x => x.id === currentRoute.id);
    title = c ? c.title[currentLang] : UI[currentLang].titles.home;
  } else {
    title = UI[currentLang].titles[pageFor(currentRoute)];
  }
  document.title = `${title} · ${base}`;
}

function focusMain(page) {
  // Flyt fokus til sidens overskrift, så tastatur- og skærmlæserbrugere
  // starter på den nye side i stedet for nederst i den gamle.
  const target = page.querySelector("h1, h2") || page;
  if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
  target.focus({ preventScroll: true });
}

// Sideskift skal hoppe med det samme (ikke "smooth"), ellers ser man den gamle side glide forbi
function jumpTo(y) {
  window.scrollTo({ top: y, left: 0, behavior: "instant" });
}

function scrollToCases(smooth) {
  const el = document.getElementById("cases-section");
  if (el) el.scrollIntoView({ behavior: smooth ? "smooth" : "auto", block: "start" });
}

function renderRoute() {
  // Gem scroll-positionen for den side, vi forlader
  if (currentKey) scrollMemory[currentKey] = window.scrollY;

  let r = parseRoute();
  const fromClick = navByClick;
  navByClick = false;

  if (r.type === "case" && !renderCaseView(r.id)) r = { type: "page", name: "home" };


  const key = routeKey(r);
  const page = pageFor(r);
  const samePage = currentRoute && pageFor(currentRoute) === page && currentRoute.type !== "case";
  currentRoute = r;
  currentKey = key;

  showPage(page);
  setActiveNav(r.type === "case" || r.type === "cases" ? "home" : page);
  updateTitle();

  // Scroll: tilbage/frem → husket position · "Se cases" → cases-sektionen · ellers toppen
  const anchorEl = r.anchor && document.getElementById(r.anchor);
  if (anchorEl) {
    requestAnimationFrame(() => anchorEl.scrollIntoView({ block: "start", behavior: "instant" }));
  } else if (r.type === "cases" && (fromClick || scrollMemory[key] === undefined)) {
    requestAnimationFrame(() => scrollToCases(samePage));
  } else if (!fromClick && scrollMemory[key] !== undefined) {
    const y = scrollMemory[key];
    requestAnimationFrame(() => jumpTo(y));
  } else {
    jumpTo(0);
  }
  // Ikke ved første indlæsning – kun når brugeren navigerer
  if (routerStarted) {
    const pageEl = document.querySelector(`.page[data-page="${page}"]`);
    focusMain(r.type === "cases" ? document.getElementById("cases-section") : anchorEl || pageEl);
  }
  routerStarted = true;

  const basePath = location.pathname;
  if (r.type === "case") track(basePath + "#/case/" + r.id, "Case: " + r.id);
  else if (r.type === "cases") track(basePath + "#/cases" + (r.filter ? "/" + r.filter : ""), "Cases overview");
  else track(basePath + "#/" + (r.anchor || page), "Page: " + (r.anchor || page));
}

// "Alle cases"/"Tilbage": brug browserens historik, hvis brugeren kom fra
// forsiden – så lander de præcis hvor de var. Ellers (direkte link) → #/cases.
let cameFromHome = false;
window.addEventListener("hashchange", () => {
  const prev = currentRoute;
  cameFromHome = !!prev && pageFor(prev) === "home";
});

function backToCases() {
  if (cameFromHome && history.length > 1) history.back();
  else { navByClick = true; location.hash = "#/cases"; }
}

// Alle interne links (<a href="#/...">) markeres som "klik", så de scroller til toppen.
document.addEventListener("click", e => {
  const a = e.target.closest('a[href^="#/"]');
  if (!a || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
  if (a.hasAttribute("data-back")) {
    e.preventDefault();
    backToCases();
    return;
  }
  navByClick = true;
  if (a.getAttribute("href") === location.hash) {
    // Samme side igen (fx "Hjem" når man er på forsiden) → kør routeren alligevel
    e.preventDefault();
    renderRoute();
  }
});

window.addEventListener("hashchange", renderRoute);

// ─── GOATCOUNTER ────────────────────────────────────────────────────────────
function track(path, title) {
  if (path === lastTracked) return;
  const previous = lastTracked;
  lastTracked = path;
  const send = () => {
    try {
      if (window.goatcounter && window.goatcounter.count) {
        const data = { path: path, title: title || document.title };
        if (previous) data.referrer = location.origin + previous;
        window.goatcounter.count(data);
      }
    } catch (e) {}
  };
  if (window.goatcounter && window.goatcounter.count) send();
  else window.addEventListener("load", () => setTimeout(send, 400), { once: true });
}

// ─── ANBEFALINGER: TEMA-FILTER ──────────────────────────────────────────────
let updateThemesStatus;
(() => {
  const THEMES = [
    { key: "initiative", en: "Initiative", da: "Initiativ" },
    { key: "curiosity", en: "Curiosity", da: "Nysgerrighed" },
    { key: "structure", en: "Structure & communication", da: "Struktur & formidling" },
    { key: "collaboration", en: "Collaboration", da: "Samarbejde" }
  ];
  const TXT = {
    idle: { en: "Select a theme to see who mentions it — and where.",
            da: "Klik et tema for at se, hvem der nævner det — og hvor." },
    hit: { en: (l, n) => `${l}: mentioned by ${n} of 4 — highlighted in the text below.`,
           da: (l, n) => `${l}: nævnt af ${n} ud af 4 — fremhævet i teksten nedenfor.` }
  };

  const themesEl = document.getElementById("themes");
  const statusEl = document.getElementById("themes-status");
  const cards = [...document.querySelectorAll(".rec-card")];
  if (!themesEl || !cards.length) return;

  const map = {};
  THEMES.forEach(t => map[t.key] = cards.filter(c =>
    [...c.querySelectorAll("mark")].some(m => m.dataset.t === t.key)));

  themesEl.innerHTML = THEMES.map(t =>
    `<button type="button" class="chip" aria-pressed="false" data-k="${t.key}"><span data-en="${t.en}" data-da="${t.da}">${t.en}</span><span class="n">${map[t.key].length}</span></button>`
  ).join("");

  let active = null;

  updateThemesStatus = function () {
    if (active === null) statusEl.textContent = TXT.idle[currentLang];
    else {
      const t = THEMES.find(x => x.key === active);
      statusEl.textContent = TXT.hit[currentLang](t[currentLang], map[active].length);
    }
  };

  function apply(key) {
    active = (active === key) ? null : key;
    themesEl.querySelectorAll(".chip").forEach(c => {
      const on = c.dataset.k === active;
      c.classList.toggle("on", on);
      c.setAttribute("aria-pressed", on);
    });
    document.querySelectorAll(".rec-quote mark").forEach(m =>
      m.classList.toggle("on", active !== null && m.dataset.t === active));
    cards.forEach(card => {
      const hit = active === null || map[active].includes(card);
      card.classList.toggle("dim", !hit);
      card.classList.toggle("hit", active !== null && hit);
      if (active !== null && hit) toggleRec(card.querySelector(".rec-toggle"), true);
    });
    updateThemesStatus();
  }

  themesEl.addEventListener("click", e => {
    const c = e.target.closest(".chip");
    if (c) apply(c.dataset.k);
  });
  updateThemesStatus();

  // Diskret indtoning ved scroll, forskudt
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce || !("IntersectionObserver" in window)) {
    cards.forEach(c => c.classList.add("in"));
  } else {
    const io = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setTimeout(() => entry.target.classList.add("in"), cards.indexOf(entry.target) * 110);
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });
    cards.forEach(c => io.observe(c));
  }
})();

// ─── KONTAKT: KOPIÉR E-MAIL ─────────────────────────────────────────────────
document.querySelectorAll("[data-copy]").forEach(btn => {
  btn.addEventListener("click", async () => {
    const value = btn.dataset.copy;
    try {
      await navigator.clipboard.writeText(value);
      btn.textContent = UI[currentLang].copied;
      setTimeout(() => { btn.textContent = UI[currentLang].copy; }, 1800);
    } catch (e) {
      window.location.href = "mailto:" + value;
    }
  });
});

// ─── EVENT-HÅNDTERING ───────────────────────────────────────────────────────
document.querySelectorAll(".lang-toggle button").forEach(b =>
  b.addEventListener("click", () => setLang(b.dataset.lang)));
document.querySelectorAll(".rec-toggle").forEach(b =>
  b.addEventListener("click", () => toggleRec(b)));

// ─── START ──────────────────────────────────────────────────────────────────
setLang(currentLang, { skipRoute: true });
renderRoute();
