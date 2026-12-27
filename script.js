/* script.js - renders the portfolio from data.js. Vanilla JS, no dependencies, no network. */
(function () {
  "use strict";
  const P = window.PROFILE;
  if (!P) return;
  const doc = document;
  const page = doc.body.dataset.page || "home";
  const reduceMq = window.matchMedia("(prefers-reduced-motion: reduce)");
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* storage unavailable */ } }
  };

  let lang = initialLang();
  let netStop = null;
  let typedTimer = null;
  let revealObserver = null;
  let skillCategory = "all", selectedSkill = null, selectedStep = 0;

  function initialLang() {
    const q = new URLSearchParams(location.search).get("lang");
    if (q === "de" || q === "en") return q;
    const s = store.get("lang");
    if (s === "de" || s === "en") return s;
    return (navigator.language || "en").toLowerCase().indexOf("de") === 0 ? "de" : "en";
  }
  const tx = (v) => (v == null ? "" : typeof v === "string" ? v : (v[lang] != null ? v[lang] : v.en || ""));
  const ui = (k) => tx(P.ui[k]);
  const safeURL = (u) => { try { const x = new URL(u); return x.protocol === "https:" ? x.href : null; } catch (e) { return null; } };

  // Only the bilingual portfolio pages share this language switcher.
  function pageLink(href) {
    if (!/^(index|education|internships|work|bucket-list)\.html(#|$)/.test(href)) return href;
    return href.replace(".html", ".html?lang=" + lang);
  }

  function h(tag, props) {
    const e = doc.createElement(tag);
    if (props) for (const k in props) {
      const v = props[k];
      if (v == null || v === false) continue;
      if (k === "class") e.className = v;
      else if (k === "href") e.setAttribute(k, pageLink(v));
      else if (k === "text") e.textContent = v;
      else if (k.indexOf("on") === 0) e.addEventListener(k.slice(2), v);
      else e.setAttribute(k, v === true ? "" : v);
    }
    for (let i = 2; i < arguments.length; i++) append(e, arguments[i]);
    return e;
  }
  function append(e, kid) {
    if (kid == null || kid === false) return;
    if (Array.isArray(kid)) kid.forEach((k) => append(e, k));
    else e.append(kid.nodeType ? kid : doc.createTextNode(String(kid)));
  }
  const EYEBROW_DE = { about: "ÜBER MICH", principles: "GRUNDSÄTZE", journey: "WERDEGANG", experience: "ERFAHRUNG", skills: "FÄHIGKEITEN", projects: "PROJEKTE", goals: "ZIELE", languages: "SPRACHEN", contact: "KONTAKT", certifications: "ZERTIFIKATE" };
  const eyebrow = (id) => (lang === "de" && EYEBROW_DE[id]) || id.toUpperCase();
  function section(id, num, title, cls) {
    const s = h("section", { id, class: "section reveal" + (cls ? " " + cls : ""), "aria-labelledby": id + "-h" });
    s.append(h("p", { class: "eyebrow" }, h("span", { class: "eyebrow-num", text: num }), " / ", eyebrow(id)));
    s.append(h("h2", { id: id + "-h", text: title }));
    return s;
  }
  const extLink = (href, label, cls) => {
    const u = safeURL(href);
    return u ? h("a", { href: u, rel: "noopener noreferrer", target: "_blank", class: cls || "text-link" }, label, h("span", { class: "sr-only", text: T2(" (opens in a new tab)", " (öffnet in neuem Tab)") })) : h("span", { text: label });
  };

  /* ---------- header / footer ---------- */
  function nav() {
    const home = page === "home";
    const pages = { education: "education.html", internships: "internships.html", work: "work.html", bucket: "bucket-list.html" };
    const a = (href, key) => h("a", { href, "aria-current": pages[page] === href ? "page" : false, text: ui(key) });
    return [
      a(home ? "#top" : "index.html", "home"),
      a(home ? "#about" : "index.html#about", "about"),
      a("education.html", "colleges"),
      a("internships.html", "internships"),
      a("work.html", "work"),
      a(home ? "#skills" : "index.html#skills", "skills"),
      a(home ? "#goals" : "index.html#goals", "goals"),
      a("bucket-list.html", "bucket"),
      a(home ? "#contact" : "index.html#contact", "contact")
    ];
  }
  function buildHeader() {
    const hd = doc.querySelector("#header");
    hd.textContent = "";
    const list = h("nav", { id: "site-nav", class: "nav", "aria-label": T2("Main navigation", "Hauptnavigation") }, nav());
    const menuBtn = h("button", { class: "btn icon-btn menu-btn", type: "button", "aria-expanded": "false", "aria-controls": "site-nav", onclick: () => {
      const open = list.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", String(open));
    } }, ui("menu"));
    list.addEventListener("click", (e) => { if (e.target.tagName === "A") { list.classList.remove("open"); menuBtn.setAttribute("aria-expanded", "false"); } });
    const langSwitch = h("div", { class: "seg", role: "group", "aria-label": ui("langLabel") },
      ["en", "de"].map((l) => h("button", { type: "button", class: "seg-btn", lang: l, title: l === "en" ? "English" : "Deutsch", "aria-pressed": String(lang === l), onclick: () => setLang(l) }, l.toUpperCase())));
    const theme = h("button", { class: "btn icon-btn", type: "button", "aria-label": ui("theme"), title: ui("theme"), onclick: toggleTheme }, h("span", { "aria-hidden": "true", text: "◐" }));
    const print = h("button", { class: "btn icon-btn print-btn", type: "button", onclick: () => window.print() }, ui("print"));
    hd.append(h("div", { class: "header-inner" },
      h("a", { class: "brand", href: page === "home" ? "#top" : "index.html" }, h("span", { class: "brand-mark", "aria-hidden": "true" }), h("span", { text: P.name })),
      menuBtn, list, h("div", { class: "tools" }, langSwitch, theme, print)));
  }
  function buildFooter() {
    const f = doc.querySelector("#footer");
    f.textContent = "";
    f.append(h("div", { class: "footer-inner" },
      h("p", null, "© 2026 " + P.name + " · " + ui("footer")),
      h("p", { class: "muted" }, ui("updatedLabel") + ": " + displayDate(P.updated))));
  }

  /* ---------- theme ---------- */
  function applyTheme(t) { if (t === "light" || t === "dark") doc.documentElement.setAttribute("data-theme", t); else doc.documentElement.removeAttribute("data-theme"); }
  function toggleTheme() {
    const cur = doc.documentElement.getAttribute("data-theme") || (matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark");
    const next = cur === "dark" ? "light" : "dark";
    applyTheme(next); store.set("theme", next);
    if (netStop) netStop.recolor();
  }

  /* ---------- language ---------- */
  function displayDate(date) {
    return new Intl.DateTimeFormat(lang === "de" ? "de-DE" : "en-US",
      { dateStyle: "long", timeZone: "UTC" }).format(new Date(date));
  }
  function setLang(l) {
    store.set("lang", l);
    const url = new URL(location.href);
    url.searchParams.set("lang", l);
    try { history.replaceState(history.state, "", url); } catch (e) { /* local file preview */ }
    if (l === lang) return;

    // Keep the same section in view when the translated paragraphs change height.
    const top = doc.getElementById("header").getBoundingClientRect().bottom;
    const anchor = Array.from(doc.querySelectorAll("main > section[id]"))
      .find((el) => el.getBoundingClientRect().bottom > top);
    const y = window.scrollY;
    const offset = anchor && anchor.getBoundingClientRect().top;
    lang = l;
    render();
    const newY = anchor ? window.scrollY + doc.getElementById(anchor.id).getBoundingClientRect().top - offset : y;
    window.scrollTo({ top: newY, behavior: "instant" });
    doc.querySelector('.seg-btn[aria-pressed="true"]').focus({ preventScroll: true });
  }
  window.addEventListener("popstate", () => {
    const next = initialLang();
    if (lang !== next) { lang = next; render(); }
  });

  /* ---------- hero background network ---------- */
  function initNet(canvas) {
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;
    let w = 0, h2 = 0, pts = [], raf = 0, visible = true, rgb = "45,212,191";
    const mouse = { x: -999, y: -999 };
    function recolor() { const v = getComputedStyle(doc.documentElement).getPropertyValue("--net-rgb").trim(); if (v) rgb = v; if (reduceMq.matches) frame(false); }
    function size() {
      const r = canvas.getBoundingClientRect(); const d = Math.min(window.devicePixelRatio || 1, 2);
      w = Math.max(1, r.width); h2 = Math.max(1, r.height);
      canvas.width = Math.round(w * d); canvas.height = Math.round(h2 * d); ctx.setTransform(d, 0, 0, d, 0, 0);
      const n = Math.round(Math.min(70, (w * h2) / 14000));
      pts = Array.from({ length: n }, () => ({ x: Math.random() * w, y: Math.random() * h2, vx: (Math.random() - 0.5) * 0.3, vy: (Math.random() - 0.5) * 0.3 }));
      frame(false);
    }
    function frame(move) {
      ctx.clearRect(0, 0, w, h2);
      for (const p of pts) {
        if (move) { p.x += p.vx; p.y += p.vy; if (p.x < 0 || p.x > w) p.vx *= -1; if (p.y < 0 || p.y > h2) p.vy *= -1; }
      }
      for (let i = 0; i < pts.length; i++) {
        const a = pts[i];
        for (let j = i + 1; j < pts.length; j++) {
          const b = pts[j]; const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < 130) { ctx.strokeStyle = "rgba(" + rgb + "," + (0.22 * (1 - d / 130)).toFixed(3) + ")"; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke(); }
        }
        const dm = Math.hypot(a.x - mouse.x, a.y - mouse.y);
        if (dm < 150) { ctx.strokeStyle = "rgba(200,149,95," + (0.55 * (1 - dm / 150)).toFixed(3) + ")"; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke(); }
        ctx.fillStyle = "rgba(" + rgb + "," + (dm < 150 ? 0.95 : 0.55) + ")"; ctx.beginPath(); ctx.arc(a.x, a.y, dm < 150 ? 2.6 : 1.9, 0, 6.2832); ctx.fill();
      }
    }
    function loop() { if (visible && !doc.hidden && !reduceMq.matches) { frame(true); } raf = requestAnimationFrame(loop); }
    const onMove = (e) => { const r = canvas.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; };
    const onLeave = () => { mouse.x = mouse.y = -999; };
    const parent = canvas.parentElement;
    parent.addEventListener("pointermove", onMove); parent.addEventListener("pointerleave", onLeave);
    window.addEventListener("resize", size);
    let io = null;
    if ("IntersectionObserver" in window) { io = new IntersectionObserver((en) => { visible = en[0].isIntersecting; }); io.observe(canvas); }
    recolor(); size(); loop();
    return { recolor, stop() { cancelAnimationFrame(raf); window.removeEventListener("resize", size); parent.removeEventListener("pointermove", onMove); parent.removeEventListener("pointerleave", onLeave); if (io) io.disconnect(); } };
  }

  /* ---------- typed line ---------- */
  function startTyped(el, words) {
    clearTimeout(typedTimer);
    const list = words.map(tx);
    if (reduceMq.matches || !list.length) { el.textContent = list[0] || ""; return; }
    let wi = 0, ci = 0, del = false;
    (function tick() {
      const word = list[wi];
      el.textContent = word.slice(0, ci);
      if (!del && ci < word.length) { ci++; typedTimer = setTimeout(tick, 70); }
      else if (!del) { del = true; typedTimer = setTimeout(tick, 1400); }
      else if (ci > 0) { ci--; typedTimer = setTimeout(tick, 35); }
      else { del = false; wi = (wi + 1) % list.length; typedTimer = setTimeout(tick, 250); }
    })();
  }

  /* ---------- shared components ---------- */
  function card(item, opts) {
    opts = opts || {};
    return h("article", { class: "card reveal" },
      h("div", { class: "card-top" },
        h("p", { class: "mono period", text: tx(item.period) }),
        item.status ? h("span", { class: "badge", text: tx(item.status) }) : null),
      h("h3", { text: tx(item.title) }),
      h("p", { class: "org", text: tx(item.org) }),
      h("ul", { class: "list" }, (item.points || []).map((p) => h("li", { text: tx(p) }))),
      item.outcome ? h("p", { class: "outcome" }, h("span", { class: "mono", text: "→ " }), tx(item.outcome)) : null,
      item.relevance ? h("p", { class: "muted", text: tx(item.relevance) }) : null,
      opts.link ? h("a", { class: "text-link", href: opts.link, text: ui("viewAll") + " →" }) : null);
  }
  function cefrBar(level) {
    const steps = ["A1", "A2", "B1", "B2", "C1", "C2"];
    return h("ol", { class: "cefr", "aria-label": ui("cefr") + " " + level }, steps.map((s) => h("li", { class: s === level ? "on" : steps.indexOf(s) < steps.indexOf(level) ? "done" : "", "aria-current": s === level ? "true" : false, text: s })));
  }
  function languagesBlock() {
    return h("div", { class: "lang-grid" }, P.languages.map((l) => h("div", { class: "lang-card reveal" },
      h("h3", { text: tx(l.name) }),
      h("p", { class: "lang-level mono", text: l.level === "native" ? ui("native") : l.level }),
      l.level === "native" ? null : cefrBar(l.level))));
  }
  function pageHero(titleText, introText) {
    return h("header", { class: "page-head" },
      h("a", { class: "text-link", href: "index.html", text: "← " + ui("backHome") }),
      h("h1", { text: titleText }),
      introText ? h("p", { class: "lead", text: introText }) : null);
  }

  /* ---------- sections for home ---------- */
  function heroSection() {
    const typed = h("span", { class: "typed", "aria-hidden": "true" });
    const canvas = h("canvas", { class: "net", "aria-hidden": "true" });
    const portrait = h("img", { class: "hero-art", src: "assets/rehaan-rithwan.svg", alt: T2("Portrait of Rehaan Rithwan", "Porträt von Rehaan Rithwan"), width: "800", height: "800", fetchpriority: "high" });
    const s = h("section", { id: "top", class: "hero", "aria-labelledby": "hero-h" },
      canvas,
      h("div", { class: "hero-inner" },
        h("div", { class: "hero-text" },
          h("p", { class: "kicker mono", text: tx(P.hero.kicker) }),
          h("h1", { id: "hero-h", text: P.name }),
          h("p", { class: "hero-headline", text: tx(P.hero.headline) }),
          h("p", { class: "hero-typed mono" }, "> ", typed, h("span", { class: "caret", "aria-hidden": "true" })),
          h("p", { class: "lead", text: tx(P.hero.intro) }),
          h("div", { class: "cta" },
            h("a", { class: "btn primary", href: "#contact", text: ui("cta2") }),
            h("a", { class: "btn", href: "#projects", text: T2("See my projects", "Projekte ansehen") }),
            h("a", { class: "btn", href: "work.html", text: ui("work") }))),
        h("div", { class: "hero-art-wrap" }, portrait)));
    queueMicrotask(() => {
      netStop = initNet(canvas);
      startTyped(typed, P.hero.typed);
    });
    return s;
  }
  function aboutSection() {
    const s = section("about", "01", ui("about"));
    s.append(h("div", { class: "two-col" },
      h("div", null, P.about.paragraphs.map((p) => h("p", { text: tx(p) }))),
      h("div", null,
        h("h3", { class: "sub", text: ui("personalityTitle") }),
        h("ul", { class: "traits" }, P.about.personality.map((t) => h("li", null, h("strong", { text: tx(t.title) }), h("span", { text: tx(t.text) })))))));
    return s;
  }
  function principlesSection() {
    const s = section("principles", "02", ui("principlesTitle"));
    const grid = h("div", { class: "grid-4" });
    P.principles.forEach((p, i) => grid.append(h("article", { class: "card reveal" }, h("p", { class: "mono card-idx", text: "0" + (i + 1) }), h("h3", { text: tx(p.title) }), h("p", { text: tx(p.text) }))));
    s.append(grid);
    const qs = h("div", { class: "quote-list" });
    P.quotes.forEach((q) => qs.append(h("figure", { class: "quote-card reveal" },
      h("blockquote", { text: tx(q.text) }),
      h("figcaption", null, h("strong", { text: q.author }), ", " + tx(q.work), h("br"), h("span", { class: "muted", text: tx(q.note) })),
      h("p", { class: "example" }, h("span", { class: "mono", text: ui("example") + ": " }), tx(q.example)))));
    s.append(qs);
    return s;
  }
  function journeySection() {
    const s = section("journey", "03", ui("journeyTitle"));
    const ol = h("ol", { class: "timeline" });
    P.timeline.forEach((t) => {
      const body = h("div", { class: "tl-body" },
        h("p", { class: "mono tl-when", text: tx(t.when) }),
        h("div", null, h("h3", { text: tx(t.title) }), h("p", { class: "org", text: tx(t.org) })),
        t.link ? h("a", { class: "text-link", href: t.link, text: ui("explore") + " →" }) : null);
      ol.append(h("li", { class: "tl-item reveal " + t.kind + " " + t.state }, h("span", { class: "tl-dot", "aria-hidden": "true" }), body));
    });
    s.append(ol);
    s.append(h("h3", { class: "sub", text: ui("gradesTitle") }));
    const grades = h("div", { class: "grades" }, P.grades.map((g) => h("div", { class: "grade reveal" }, h("span", { class: "grade-num mono", text: g.grade.replace(".", lang === "de" ? "," : ".") }), h("span", { text: tx(g.module) }))));
    s.append(grades, h("p", { class: "muted small", text: ui("gradesNote") }));
    return s;
  }
  function categoriesSection() {
    const s = section("experience", "04", ui("experienceTitle"));
    const cats = [
      { href: "education.html", key: "colleges", n: P.education.length, text: T2("Three institutions: WHZ Zwickau, IBSU Tbilisi (in progress) and Chitkara University.", "Drei Hochschulen: WHZ Zwickau, IBSU Tiflis (laufend) und Chitkara University.") },
      { href: "internships.html", key: "internships", n: P.internships.length, text: T2("Digital marketing and AI tool evaluation at GS Auto International.", "Digitales Marketing und Bewertung von KI-Werkzeugen bei GS Auto International.") },
      { href: "work.html", key: "work", n: P.work.length, text: T2("IT administration, Python automation and server management.", "IT-Administration, Python-Automatisierung und Serverbetrieb.") },
      { href: "bucket-list.html", key: "bucket", n: P.bucket.length, text: T2("What I plan to do and achieve in 2027.", "Was ich mir für 2027 vorgenommen habe.") }
    ];
    s.append(h("div", { class: "grid-4" }, cats.map((c) => h("a", { class: "card cat reveal", href: c.href },
      h("span", { class: "mono card-idx", text: String(c.n).padStart(2, "0") }), h("h3", { text: ui(c.key === "bucket" ? "bucketTitle" : c.key) }), h("p", { text: c.text }), h("span", { class: "text-link", text: ui("explore") + " →" })))));
    return s;
  }
  function T2(en, de) { return lang === "de" ? de : en; }
  function skillsSection() {
    const s = section("skills", "05", ui("skillsTitle"));
    s.append(h("p", { class: "muted", text: ui("skillsHint") }));
    const tabs = h("div", { class: "tabs", role: "group", "aria-label": ui("skillsTitle") });
    const chips = h("div", { class: "chips" });
    const detail = h("div", { class: "skill-detail", "aria-live": "polite" });
    function renderChips() {
      chips.textContent = "";
      P.skills.filter((g) => skillCategory === "all" || g.cat === skillCategory).forEach((g) => g.items.forEach((it) => {
        const name = tx(it.name);
        const on = selectedSkill === it;
        chips.append(h("button", { type: "button", class: "chip " + g.cat, "aria-pressed": String(on), onclick: () => { selectedSkill = it; renderChips(); renderDetail(g); } }, name));
      }));
    }
    function renderDetail(g) {
      detail.textContent = "";
      if (!selectedSkill) return;
      append(detail, [h("p", { class: "mono", text: tx(g.label) }), h("h3", { text: tx(selectedSkill.name) }), selectedSkill.use ? h("p", { text: tx(selectedSkill.use) }) : null]);
    }
    function renderTabs() {
      tabs.textContent = "";
      [{ cat: "all", label: P.ui.all }].concat(P.skills).forEach((g) => tabs.append(h("button", { type: "button", class: "tab", "aria-pressed": String(skillCategory === g.cat), onclick: () => { skillCategory = g.cat; selectedSkill = null; renderTabs(); renderChips(); detail.textContent = ""; } }, tx(g.label))));
    }
    renderTabs(); renderChips();
    if (selectedSkill) renderDetail(P.skills.find((g) => g.items.includes(selectedSkill)));
    s.append(tabs, chips, detail);
    // process flow
    s.append(h("h3", { class: "sub", text: ui("flowTitle") }), flowBlock());
    return s;
  }
  function flowBlock() {
    const wrap = h("div", { class: "flow" });
    const text = h("div", { class: "flow-text", "aria-live": "polite" });
    const svgNS = "http://www.w3.org/2000/svg";
    const svg = doc.createElementNS(svgNS, "svg");
    svg.setAttribute("viewBox", "0 0 720 200"); svg.setAttribute("class", "flow-svg"); svg.setAttribute("role", "group"); svg.setAttribute("aria-label", ui("flowTitle"));
    function el(n, attrs) { const e = doc.createElementNS(svgNS, n); for (const k in attrs) e.setAttribute(k, attrs[k]); return e; }
    const xs = [100, 260, 420, 580];
    for (let i = 0; i < 3; i++) svg.append(el("path", { d: "M" + (xs[i] + 34) + " 90h" + (160 - 68), class: "flow-line" }));
    svg.append(el("path", { d: "M580 126v52H100v-52", class: "flow-loop" }));
    const nodes = [];
    P.flow.forEach((f, i) => {
      const g = el("g", { class: "flow-node", tabindex: "0", role: "button", "aria-pressed": "false", "aria-label": tx(f.name) });
      g.append(el("circle", { cx: xs[i], cy: 90, r: 34 }));
      const num = el("text", { x: xs[i], y: 96, "text-anchor": "middle", class: "flow-num" }); num.textContent = String(i + 1); g.append(num);
      const lab = el("text", { x: xs[i], y: 148, "text-anchor": "middle", class: "flow-label" }); lab.textContent = tx(f.name);
      lab.setAttribute("y", "40"); g.append(lab);
      const pick = () => { selectedStep = i; nodes.forEach((n, j) => { n.classList.toggle("on", j === i); n.setAttribute("aria-pressed", String(j === i)); }); text.textContent = ""; text.append(h("h4", { text: tx(f.name) }), h("p", { text: tx(f.text) })); };
      g.addEventListener("click", pick);
      g.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pick(); } });
      nodes.push(g); svg.append(g);
    });
    nodes[selectedStep].classList.add("on"); nodes[selectedStep].setAttribute("aria-pressed", "true");
    text.append(h("h4", { text: tx(P.flow[selectedStep].name) }), h("p", { text: tx(P.flow[selectedStep].text) }));
    wrap.append(svg, text);
    return wrap;
  }
  function projectsSection(withDemos) {
    const s = section("projects", "06", ui(withDemos ? "projectsAll" : "projectsTitle"));
    if (withDemos) s.append(h("div", { class: "grid-2 demos" }, P.projects.demos.map((d) => h("article", { class: "card reveal" },
      h("h3", { text: tx(d.title) }), h("p", { class: "mono", text: tx(d.meta) }), h("p", { text: tx(d.text) }), h("a", { class: "text-link", href: d.href, text: tx(d.link) + " →" })))));
    const { capstone, thesis } = P.projects;
    const u = safeURL(thesis.url);
    s.append(h("div", { class: "grid-2" },
      h("article", { class: "card reveal" }, h("h3", { text: tx(capstone.title) }), h("p", { class: "mono", text: tx(capstone.meta) }), h("p", { text: tx(capstone.text) })),
      h("article", { class: "card reveal" }, h("h3", { text: tx(thesis.title) }), h("p", { class: "mono", text: tx(thesis.meta) }), h("p", { text: tx(thesis.text) }), u ? extLink(thesis.url, tx(thesis.link)) : null)));
    return s;
  }
  function goalsSection() {
    const s = section("goals", "07", ui("directionTitle"));
    s.append(h("p", { class: "lead", text: tx(P.direction.statement) }));
    const d = P.direction;
    s.append(h("ol", { class: "roadmap" }, ["shortTerm", "mediumTerm", "longTerm"].map((key) => goalCard(key, d))));
    return s;
  }
  function goalCard(key, d) {
    return h("li", { class: "goal reveal" + (key === "shortTerm" ? " current" : "") },
      h("p", { class: "goal-when mono", text: tx(d.when[key]) }),
      h("div", { class: "card" },
        h("h3", { text: ui(key) }),
        h("p", { text: tx(d[key]) }),
        h("ul", { class: "goal-focus" }, d.focus[key].map((f) => h("li", { text: tx(f) })))));
  }
  function bucketList(full) {
    let saved = {};
    try { saved = JSON.parse(store.get("bucket2027") || "{}") || {}; } catch (e) { saved = {}; }
    const items = P.bucket;
    const bar = h("div", { class: "progress", role: "progressbar", "aria-valuemin": "0", "aria-valuemax": String(items.length), "aria-valuenow": "0" }, h("span", { class: "progress-fill" }));
    const count = h("p", { class: "mono", "aria-live": "polite" });
    function update() {
      const done = items.filter((i) => saved[i.id]).length;
      bar.setAttribute("aria-valuenow", String(done));
      bar.firstChild.style.width = Math.round((done / items.length) * 100) + "%";
      count.textContent = done + " / " + items.length + " " + ui("bucketDone");
    }
    const ul = h("ul", { class: "bucket" }, items.map((it, i) => {
      const id = "bk-" + it.id;
      const cb = h("input", { type: "checkbox", id, checked: saved[it.id] ? true : false, onchange: (e) => { saved[it.id] = e.target.checked; store.set("bucket2027", JSON.stringify(saved)); update(); } });
      return h("li", { class: "bucket-item reveal" + (it.placeholder ? " placeholder" : "") }, cb,
        h("label", { for: id }, h("span", { class: "mono bk-num", text: String(i + 1).padStart(2, "0") }), h("span", { class: "bk-text", text: tx(it.text) })),
        h("span", { class: "badge", text: tx(it.status) }));
    }));
    const frag = h("div", null, h("p", { class: "muted", text: ui("bucketIntro") }), count, bar, ul);
    update();
    return frag;
  }
  function languagesSection() {
    const s = section("languages", "08", ui("languagesTitle"));
    s.append(languagesBlock());
    return s;
  }
  function certificationsSection() {
    const c = P.certificate;
    const s = section("certifications", "10", ui("certifications"));
    s.append(h("article", { class: "card certificate" },
      h("div", null,
        h("h3", { text: c.title }),
        h("p", { class: "muted" }, tx(c.type) + " · " + c.issuer + " · ",
          h("time", { datetime: c.date, text: displayDate(c.date) }))),
      extLink(c.href, tx(c.link) + " ↗", "btn primary")));
    return s;
  }
  function contactSection() {
    const s = section("contact", "09", ui("contactTitle"));
    s.append(h("p", { text: ui("contactNote") }));
    const rows = [
      h("div", null, h("dt", { text: "LinkedIn" }), h("dd", null, extLink(P.contact.linkedin, "linkedin.com/in/rehaan-rithwan"))),
      h("div", null, h("dt", { text: "GitHub" }), h("dd", null, extLink(P.contact.github, "github.com/10rehaanrithwan-byte"))),
      h("div", { class: P.contact.email ? "" : "placeholder" }, h("dt", { text: ui("emailLabel") }), h("dd", null, P.contact.email ? h("a", { href: "mailto:" + P.contact.email, text: P.contact.email }) : ui("emailPlaceholder")))
    ];
    if (P.contact.phone) rows.push(h("div", null, h("dt", { text: T2("Phone", "Telefon") }), h("dd", null, h("a", { href: "tel:" + P.contact.phone.replace(/\s/g, ""), text: P.contact.phone }))));
    if (P.contact.location) rows.push(h("div", null, h("dt", { text: T2("Location", "Standort") }), h("dd", { text: tx(P.contact.location) })));
    s.append(h("dl", { class: "contact-list" }, rows));
    return s;
  }

  /* ---------- subpages ---------- */
  function renderEducation(main) {
    main.append(pageHero(ui("colleges"), T2("The academic path so far and what is planned next.", "Der bisherige akademische Weg und was als Nächstes geplant ist.")));
    main.append(h("div", { class: "stack" }, P.education.map((e) => card(e))));
    main.append(h("h2", { class: "sub", text: ui("gradesTitle") }));
    main.append(h("div", { class: "grades" }, P.grades.map((g) => h("div", { class: "grade reveal" }, h("span", { class: "grade-num mono", text: g.grade.replace(".", lang === "de" ? "," : ".") }), h("span", { text: tx(g.module) })))), h("p", { class: "muted small", text: ui("gradesNote") }));
    main.append(projectsSection());
  }
  function renderInternships(main) {
    main.append(pageHero(ui("internships"), T2("Practical first steps with AI tools and market analysis.", "Erste praktische Schritte mit KI-Werkzeugen und Marktanalyse.")));
    main.append(h("div", { class: "stack" }, P.internships.map((e) => card(e))));
  }
  function renderWork(main) {
    main.append(pageHero(ui("work"), T2("Hands-on IT administration and automation.", "Praktische IT-Administration und Automatisierung.")));
    main.append(h("div", { class: "stack" }, P.work.map((e) => card(e))));
    main.append(skillsSection());
  }
  function renderBucket(main) {
    main.append(pageHero(ui("bucketTitle"), T2("Concrete plans for 2027.", "Konkrete Pläne für 2027.")));
    main.append(bucketList());
    main.append(h("h2", { class: "sub", text: ui("ventureTitle") }), h("div", { class: "grid-3" }, P.venture.map((v) => h("article", { class: "card reveal" }, h("span", { class: "badge", text: tx(v.status) }), h("h3", { text: tx(v.title) }), h("p", { text: tx(v.text) })))));
  }

  /* ---------- print sheet (A4, one page) ---------- */
  function printSheet() {
    const s = h("section", { id: "print-sheet", class: "print-only", "aria-hidden": "true" });
    s.append(h("h1", { text: P.name }), h("p", { class: "ps-head", text: tx(P.hero.headline) }), h("p", { text: tx(P.location) + " · linkedin.com/in/rehaan-rithwan" }));
    s.append(h("h2", { text: ui("eduShort") }), h("ul", null, P.education.map((e) => h("li", null, h("strong", { text: tx(e.title) }), " – " + tx(e.org) + " (" + tx(e.period) + ")"))));
    s.append(h("h2", { text: ui("workShort") }), h("ul", null,
      P.work.map((e) => h("li", null, h("strong", { text: tx(e.title) }), " – " + tx(e.org) + " (" + tx(e.period) + "); " + tx(e.outcome))),
      P.internships.map((e) => h("li", null, h("strong", { text: tx(e.title) }), " – " + tx(e.org) + " (" + tx(e.period) + ")"))));
    s.append(h("h2", { text: ui("skillsTitle") }), h("ul", null, P.skills.map((g) => h("li", null, h("strong", { text: tx(g.label) + ": " }), g.items.map((i) => tx(i.name)).join(", ")))));
    s.append(h("h2", { text: ui("gradesTitle") }), h("p", { text: P.grades.map((g) => tx(g.module) + " " + g.grade.replace(".", lang === "de" ? "," : ".")).join(" · ") + " (" + (lang === "de" ? "ausgewählte Module" : "selected modules") + ")" }));
    s.append(h("h2", { text: ui("languagesTitle") }), h("p", { text: P.languages.map((l) => tx(l.name) + " " + (l.level === "native" ? ui("native") : l.level)).join(" · ") }));
    s.append(h("h2", { text: ui("shortTerm") }), h("p", { text: tx(P.direction.shortTerm) }));
    const c = P.certificate;
    if (c) s.append(h("p", null, h("strong", { text: tx(c.type) + " · " }),
      h("a", { href: c.href, text: c.title }), " · " + displayDate(c.date)));
    return s;
  }

  /* ---------- reveal on scroll ---------- */
  function setupReveal() {
    if (revealObserver) revealObserver.disconnect();
    const els = doc.querySelectorAll(".reveal");
    if (reduceMq.matches || !("IntersectionObserver" in window)) { els.forEach((e) => e.classList.add("in")); return; }
    const io = new IntersectionObserver((en) => en.forEach((x) => { if (x.isIntersecting) { x.target.classList.add("in"); io.unobserve(x.target); } }), { threshold: 0.08 });
    revealObserver = io;
    els.forEach((e) => io.observe(e));
  }

  /* ---------- main render ---------- */
  function render() {
    if (netStop) { netStop.stop(); netStop = null; }
    clearTimeout(typedTimer);
    doc.documentElement.lang = lang;
    const meta = P.pages[page] || P.pages.home;
    doc.title = tx(meta.title);
    const desc = doc.querySelector('meta[name="description"]'); if (desc) desc.setAttribute("content", tx(meta.desc));
    const skip = doc.querySelector("#skip"); skip.textContent = ui("skip");
    buildHeader(); buildFooter();
    const main = doc.querySelector("#main"); main.textContent = "";
    if (page === "home") {
      main.append(heroSection(), aboutSection(), principlesSection(), journeySection(), categoriesSection(), skillsSection(), projectsSection(true), goalsSection(), languagesSection(), contactSection());
      // An older cached data.js may predate the certificate entry.
      if (P.certificate) main.append(certificationsSection());
    } else if (page === "education") renderEducation(main);
    else if (page === "internships") renderInternships(main);
    else if (page === "work") renderWork(main);
    else if (page === "bucket") renderBucket(main);
    if (page !== "home") main.append(h("section", { class: "section", id: "contact" }, h("h2", { text: ui("contactTitle") }), h("p", null, extLink(P.contact.linkedin, "linkedin.com/in/rehaan-rithwan"))));
    const old = doc.querySelector("#print-sheet"); if (old) old.remove();
    doc.body.append(printSheet());
    doc.body.classList.add("js");
    setupReveal();
  }

  const savedTheme = store.get("theme"); if (savedTheme) applyTheme(savedTheme);
  reduceMq.addEventListener && reduceMq.addEventListener("change", () => render());
  render();
  const target = doc.getElementById(location.hash.slice(1));
  if (target) target.scrollIntoView({ behavior: "instant" });
})();
