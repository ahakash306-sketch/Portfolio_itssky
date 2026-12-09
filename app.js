const main = document.querySelector("main");
const esc = (s) =>
  String(s).replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
const icon = (name) => {
  const originals = {
    right: "arrow-right",
    left: "arrow-left",
    cap: "teacher",
    briefcase: "briefcase",
  };
  if (originals[name])
    return `<img class="icon icon-${name}" src="assets/icons/${originals[name]}.svg" alt="" aria-hidden="true">`;
  const shapes = {
    external: '<path d="M6 18 18 6M7 6h11v11"/>',
    download:
      '<circle cx="12" cy="12" r="10"/><path d="M12 6v10m-4-4 4 4 4-4"/>',
  };
  return `<svg class="icon icon-${name}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${shapes[name]}</svg>`;
};
const arrow = `<span class="circle">${icon("right")}</span>`;
const socials = () =>
  `<div class="socials"><a target="_blank" rel="noopener noreferrer" href="https://www.linkedin.com/in/akash-h-11946b16b/">LinkedIn <span>${icon("external")}</span></a><a target="_blank" rel="noopener noreferrer" href="https://medium.com/@ahakash306">medium <span>${icon("external")}</span></a><a target="_blank" rel="noopener noreferrer" href="https://www.behance.net/akashhossain">behance <span>${icon("external")}</span></a><a target="_blank" rel="noopener noreferrer" href="https://drive.google.com/file/d/15d1WyWqXbAu16l9hgEvR_hpcjgxs_jM3/view?usp=sharing">resume <span>${icon("download")}</span></a></div>`;
const projects = [
  {
    id: "workspace",
    image: "assets/images/case-cover-25fa2169.webp",
    name: originalCasePages.workspace.title,
    tag: "Case Study Product Design",
    body: "Letting every client run cases their own way — reshaping the app around how teams already work, instead of teaching them ours.",
  },
  {
    id: "kriyam",
    image: "assets/images/kc.webp",
    name: originalCasePages.kriyam.title,
    tag: "BFSI · NBFC · Web & Mobile",
    body: "Kriyam.ai brings order to insurance’s most vulnerable touchpoint — field verification. Ad-hoc processes replaced with a secure, auditable platform.",
  },
  {
    id: "buseit",
    image: "assets/images/bc.webp",
    name: originalCasePages.buseit.title,
    tag: "C2C Marketplace · iOS & Android",
    body: "A trust-first resale marketplace designed to remove fraud, friction and fear from second-hand commerce in India.",
  },
];
let view = "";
function home() {
  return `<section class="home"><div class="portrait" role="img" aria-label="Portrait of Akash"></div><div class="intro"><p class="muted">Hi, I’m Akash</p><h1>making complexity<br>feel understandable.</h1><p>I design enterprise products and AI-powered experiences, bringing clarity to the intersection of people, business and technology.</p></div><nav class="home-nav" aria-label="Main navigation">${[
    ["works", "selected stuff"],
    ["about", "who is akash"],
    ["experiments", "fun things to kill time"],
    ["connect", "lets get talking"],
  ]
    .map(
      ([n, s]) =>
        `<a href="${n === "experiments" ? "https://experiments.itssky.co.in/" : "#" + n}" ${n === "experiments" ? 'target="_blank" rel="noopener noreferrer"' : ""}><strong data-title="${n}">${n}</strong><small>${s}</small>${arrow}</a>`,
    )
    .join(
      "",
    )}</nav><footer class="summary"><div><span class="muted">experience</span><p>5+ years in digital design</p></div><div><span class="muted">working</span><p>Senior UX Designer · GEOGO</p></div><div><span class="muted">learning</span><p>Interaction Design · IDC, IIT Bombay</p></div></footer></section>`;
}
function mast(v) {
  const sequence = ["works", "about", "connect"];
  const start = Math.max(0, sequence.indexOf(v));
  const names = [...sequence.slice(start), ...sequence.slice(0, start)];
  return `<header class="mast"><nav class="titles" aria-label="Sections">${names.map((n) => `<a href="#${n}" data-title="${n}" ${v === n ? 'aria-current="page"' : ""} class="${v === n ? "active" : ""}">${n}</a>`).join("")}</nav><a class="home-link" href="#home"><span class="circle">${icon("left")}</span> home</a></header>`;
}
function works() {
  return `<section class="works-gallery works-featured"><h2>featured</h2><div class="works-tiles">${projects.map((p) => `<a class="work-tile" href="#case/${p.id}" aria-label="Read ${p.name} case study"><div class="work-window"><img src="${p.image}" alt="${esc(p.name)} project"></div><h3>${p.name}</h3><div class="work-meta">${esc(p.tag)}</div><p class="work-summary">${esc(p.body)}</p></a>`).join("")}</div></section>`;
}

const journey = [
  [
    "Going deeper",
    "IDC School of Design, IIT Bombay · Dec 2026–Dec 2028",
    "Building on hands-on experience with deeper study of human behaviour, design theory and research.",
  ],
  [
    "Finding the right problem",
    "ZEUX Innovation · Sep 2026",
    "Insight Advantage<br>Learning to question the obvious, notice smaller signals and uncover insights before moving into solutions.",
  ],
  [
    "Taking on complexity",
    "GEOGO Techsolutions · Jul 2023–Present",
    "Designing across fintech, AI and enterprise products, with growing responsibility for systems, mentoring and product direction.",
  ],
  [
    "Moving into product",
    "Huemn · Nov 2022–Jul 2023",
    "Bringing visual craft into product interfaces and landing pages, while deepening my UX foundations through the CalArts specialization.",
  ],
  [
    "Learning through delivery",
    "Farrago Media → AffinityX · Jun 2021–Nov 2022",
    "Visual & UI Design<br>Real clients, real constraints and tight deadlines taught me how to turn ideas into clear interfaces and consistent visual work.",
  ],
  [
    "Building a foundation",
    "University of Calcutta → Hi Tech Animation · 2016–2021",
    "Political Science → Graphics & Web Development<br>Studying people and systems, then making design a deliberate pursuit through formal training during lockdown.",
  ],
  [
    "Where it started",
    "My first Android phone · 2014",
    "Customisation became curiosity<br>Changing launchers and rebuilding home screens sparked a lasting question: why does this work the way it does?",
  ],
];
function about() {
  return `<section class="column"><h2>about me</h2><div class="profile-tile" role="img" aria-label="Portrait of Akash"><div class="profile-track" aria-hidden="true"><div class="profile-label">me</div><img src="assets/images/akash-portrait.webp" alt=""></div></div><h3>Curiosity is the common thread.</h3><p class="muted about-copy">From learning design independently to working on enterprise products, I’ve been drawn to the space between human behavior and complex technology.</p><div class="about-desktop-links">${socials()}</div></section><section class="column now"><h2>now</h2><div class="now-items"><article class="now-item"><div class="now-icon" aria-hidden="true">${icon("cap")}</div><div><h3>IDC School of Design, IIT Bombay</h3><div class="cyan">2026–Present</div><p class="muted">e-Postgraduate Diploma in Interaction Design · In progress</p></div></article><article class="now-item"><div class="now-icon" aria-hidden="true">${icon("briefcase")}</div><div><h3>GEOGO Techsolutions</h3><div class="cyan">2023–Present</div><p class="muted">Senior UX Designer · Enterprise products and AI</p></div></article></div></section><section class="column journey"><h2>my journey</h2>${journey.map((j) => `<article><h3>${j[0]}</h3><div class="cyan">${j[1]}</div><p class="muted">${j[2]}</p></article>`).join("")}</section>`;
}
function tiles() {
  return `<section class="column tiles"><h2>other stuff</h2><div class="tile-grid"><a class="tile wide reform" href="https://reform.itssky.co.in/" target="_blank" rel="noopener noreferrer"><img src="assets/images/slide-16-9-1.webp" alt="Re:Form fitness interface on a tablet"><span>reform</span></a><a class="tile skypod" href="https://skypod.itssky.co.in/" target="_blank" rel="noopener noreferrer"><img src="assets/images/skypod.webp" alt="Skypod music player on a desk with books, a notebook and earphones"><span>skypod</span></a></div></section>`;
}
function connect() {
  return `<section class="column connect-copy"><h2>connect</h2><h3>Got something to build, or something to fix?</h3><p class="muted">I have opinions — especially about the thing you can’t quite put into words yet. That’s usually where the good work starts.</p><div class="connect-desktop-links">${socials()}</div></section>${tiles()}<section class="column connect-mobile-links"><h2>links</h2>${socials()}</section>`;
}
const reducedMotion = () =>
  matchMedia("(prefers-reduced-motion: reduce)").matches;
function render(route = location.hash.slice(1) || "home") {
  stopLiveTile();
  const v = route;
  view =
    ["home", "works", "about", "connect"].includes(v) ||
    /^case\/(workspace|kriyam|buseit)$/.test(v)
      ? v
      : "home";
  main.innerHTML = view.startsWith("case/")
    ? casePage(view.slice(5))
    : view === "home"
      ? home()
      : `<div class="hub">${mast(view)}<div class="panorama ${view === "about" ? "about-panorama" : ""}" tabindex="0" aria-label="${view} content${view === "about" ? " — scroll horizontally for journey" : ""}">${view === "works" ? works() : view === "about" ? about() : view === "connect" ? connect() : tiles()}</div></div>`;
  main.querySelectorAll(".column").forEach((column) => {
    const heading = column.querySelector(":scope > h2");
    if (!heading) return;
    const body = document.createElement("div");
    body.className = "column-body";
    body.tabIndex = 0;
    body.setAttribute("aria-label", heading.textContent + " content");
    while (heading.nextSibling) body.append(heading.nextSibling);
    column.append(body);
  });
  document.title = `${view === "home" ? "Akash" : (view.startsWith("case/") ? view.slice(5).replace(/^./, (c) => c.toUpperCase()) : view) + " · Akash"} — Product & UX Design`;
  window.scrollTo(0, 0);
  const rail = main.querySelector(".titles");
  const active = rail?.querySelector(".active");
  if (active) {
    rail.scrollLeft = Math.max(0, active.offsetLeft - 30);
    rail.dataset.baseScroll = String(rail.scrollLeft);
  }
  startLiveTile();
  setupNavEdges();
  setupWorkParallax();
}
let routeTransition = null,
  queuedRoute = null;
async function navigate(target, source, historyMode = "push") {
  if (
    !/^(home|works|about|connect|case\/(workspace|kriyam|buseit))$/.test(target)
  )
    return;
  if (routeTransition) {
    queuedRoute = { target, historyMode };
    routeTransition.skipTransition?.();
    return;
  }
  if (target === view) return;
  if (view === "works" && target.startsWith("case/") && !reducedMotion()) {
    await openWorkCard(target, historyMode);
    return;
  }
  if (
    view === "home" &&
    ["works", "about", "connect"].includes(target) &&
    !reducedMotion()
  ) {
    let motion;
    routeTransition = {
      skipTransition() {
        motion?.finish();
      },
    };
    try {
      motion = main.querySelector(".home").animate(
        [
          {
            opacity: 1,
            transform: "perspective(1600px) translateX(0) rotateY(0deg)",
          },
          {
            opacity: 0,
            transform: "perspective(1600px) translateX(-9%) rotateY(-9deg)",
          },
        ],
        { duration: 300, easing: "cubic-bezier(.4,0,.8,.4)", fill: "forwards" },
      );
      await motion.finished;
      if (historyMode === "push") history.pushState(null, "", "#" + target);
      render(target);
      motion = main.querySelector(".hub").animate(
        [
          {
            opacity: 0,
            transform: "perspective(1600px) translateX(12%) rotateY(12deg)",
          },
          {
            opacity: 1,
            transform: "perspective(1600px) translateX(0) rotateY(0deg)",
          },
        ],
        { duration: 620, easing: "cubic-bezier(.16,1,.3,1)" },
      );
      await motion.finished;
    } finally {
      routeTransition = null;
      main.focus({ preventScroll: true });
      const next = queuedRoute;
      queuedRoute = null;
      if (next) navigate(next.target, null, next.historyMode);
    }
    return;
  }
  // Keep the mast stationary: its labels scroll while only the content tilts.
  const sections = ["works", "about", "connect"];
  if (
    sections.includes(view) &&
    sections.includes(target) &&
    !reducedMotion()
  ) {
    let motion, freshMast;
    const mast = main.querySelector(".mast"),
      rail = mast.querySelector(".titles");
    const links = [...rail.querySelectorAll("a")],
      index = links.findIndex((a) => a.dataset.title === target);
    const distance =
      links[index].offsetLeft - links[0].offsetLeft - rail.scrollLeft;
    for (let i = 0; i < index; i++) {
      const copy = links[i].cloneNode(true);
      copy.removeAttribute("data-title");
      copy.removeAttribute("aria-current");
      copy.setAttribute("aria-hidden", "true");
      copy.tabIndex = -1;
      rail.append(copy);
    }
    const navMotions = [...rail.querySelectorAll("a")].map((link, i) =>
      link.animate(
        [
          {
            transform: "translateX(0)",
            opacity: getComputedStyle(link).opacity,
          },
          {
            transform: `translateX(${-distance}px)`,
            opacity: i === index ? 1 : i === index + 1 ? 0.4 : 0.2,
          },
        ],
        {
          duration: 920,
          easing: "cubic-bezier(.22,.7,.3,1)",
          fill: "forwards",
        },
      ),
    );
    routeTransition = {
      skipTransition() {
        motion?.finish();
        navMotions.forEach((a) => a.finish());
      },
    };
    try {
      const oldPage = main.querySelector(".panorama");
      motion = oldPage.animate(
        [
          {
            opacity: 1,
            transform: "perspective(1600px) translateX(0) rotateY(0deg)",
            transformOrigin: "left center",
          },
          {
            opacity: 0,
            transform: "perspective(1600px) translateX(-9%) rotateY(-9deg)",
            transformOrigin: "left center",
          },
        ],
        { duration: 300, easing: "cubic-bezier(.4,0,.8,.4)", fill: "forwards" },
      );
      await motion.finished;
      if (historyMode === "push") history.pushState(null, "", "#" + target);
      render(target);
      freshMast = main.querySelector(".mast");
      freshMast.replaceWith(mast);
      const nextPage = main.querySelector(".panorama");
      motion = nextPage.animate(
        [
          {
            opacity: 0,
            transform: "perspective(1600px) translateX(12%) rotateY(12deg)",
            transformOrigin: "left center",
          },
          {
            opacity: 1,
            transform: "perspective(1600px) translateX(0) rotateY(0deg)",
            transformOrigin: "left center",
          },
        ],
        { duration: 620, easing: "cubic-bezier(.16,1,.3,1)" },
      );
      await Promise.all([
        motion.finished,
        ...navMotions.map((a) => a.finished),
      ]);
    } finally {
      if (freshMast) mast.replaceWith(freshMast);
      navMotions.forEach((a) => a.cancel());
      routeTransition = null;
      main.focus({ preventScroll: true });
      const next = queuedRoute;
      queuedRoute = null;
      if (next) navigate(next.target, null, next.historyMode);
    }
    return;
  }
  const titleKey = target === "home" ? view : target;
  const origin = main.querySelector(`[data-title="${titleKey}"]`);
  const update = () => {
    if (historyMode === "push") history.pushState(null, "", "#" + target);
    render(target);
    const dest = main.querySelector(`[data-title="${titleKey}"]`);
    if (dest) dest.style.viewTransitionName = "section-title";
  };
  if (reducedMotion() || !document.startViewTransition) {
    update();
    main
      .querySelectorAll("[data-title]")
      .forEach((n) => (n.style.viewTransitionName = ""));
    main.focus({ preventScroll: true });
    return;
  }
  // The browser snapshots the exact rendered glyphs, avoiding duplicate ghosts and font jumps.
  if (origin) origin.style.viewTransitionName = "section-title";
  routeTransition = document.startViewTransition(update);
  try {
    await routeTransition.finished;
  } catch {
  } finally {
    routeTransition = null;
    main
      .querySelectorAll("[data-title]")
      .forEach((n) => (n.style.viewTransitionName = ""));
    main.focus({ preventScroll: true });
    const next = queuedRoute;
    queuedRoute = null;
    if (next) navigate(next.target, null, next.historyMode);
  }
}
document.addEventListener("click", (e) => {
  const route = e.target.closest('a[href^="#"]');
  if (route && route.getAttribute("href") !== "#main") {
    e.preventDefault();
    navigate(route.hash.slice(1), route.querySelector("[data-title]") || route);
  }
});
window.addEventListener("popstate", () =>
  navigate(location.hash.slice(1) || "home", null, "none"),
);
window.addEventListener("hashchange", () => {
  if (!routeTransition)
    navigate(location.hash.slice(1) || "home", null, "none");
});
Promise.all(
  [100, 200, 300, 400].map((w) =>
    document.fonts.load(`${w} 16px \"Google Sans Flex\"`),
  ),
).then(() => {
  render();
});

// Trackpad panning and keyboard navigation preserve the wide desktop composition.
document.addEventListener("keydown", (e) => {
  if (e.altKey || e.ctrlKey || e.metaKey) return;
  const pan = document.querySelector(".panorama");
  if (
    pan &&
    document.activeElement === pan &&
    ["ArrowLeft", "ArrowRight"].includes(e.key)
  ) {
    e.preventDefault();
    pan.scrollBy({
      left: e.key === "ArrowRight" ? 448 : -448,
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "instant"
        : "smooth",
    });
  }
});
let drag;
document.addEventListener("pointerdown", (e) => {
  const p = e.target.closest(".panorama");
  if (
    p &&
    e.pointerType === "mouse" &&
    !e.target.closest("a,button") &&
    innerWidth > 760
  )
    drag = { p, x: e.clientX, left: p.scrollLeft };
});
document.addEventListener("pointermove", (e) => {
  if (drag && Math.abs(e.clientX - drag.x) > 5) {
    drag.p.classList.add("dragging");
    drag.p.style.scrollBehavior = "auto";
    drag.p.scrollLeft = drag.left + drag.x - e.clientX;
  }
});
document.addEventListener("pointerup", () => {
  if (drag) {
    drag.p.style.scrollBehavior = "";
    drag.p.classList.remove("dragging");
  }
  drag = null;
});

document.addEventListener("pointercancel", () => {
  if (drag) {
    drag.p.style.scrollBehavior = "";
    drag.p.classList.remove("dragging");
  }
  drag = null;
});

let tileTimer = null,
  tileObserver = null,
  tileVisible = false;
const tileMotion = matchMedia("(prefers-reduced-motion: reduce)");
function stopLiveTile() {
  clearInterval(tileTimer);
  tileTimer = null;
  tileObserver?.disconnect();
  tileObserver = null;
  tileVisible = false;
}
function startLiveTile() {
  const tile = document.querySelector(".profile-tile");
  if (!tile || tileMotion.matches) return;
  tileObserver = new IntersectionObserver(
    ([entry]) => {
      tileVisible = entry.isIntersecting;
    },
    { threshold: 0.6 },
  );
  tileObserver.observe(tile);
  tileTimer = setInterval(() => {
    if (tileVisible && !document.hidden) tile.classList.toggle("show-back");
  }, 3000);
}
tileMotion.addEventListener("change", () => {
  stopLiveTile();
  document.querySelector(".profile-tile")?.classList.remove("show-back");
  startLiveTile();
});

// Keep every destination in view; the title rail follows a small fraction of the panorama.
let navDriftFrame = 0;
document.addEventListener(
  "scroll",
  (e) => {
    if (!e.target.matches?.(".panorama")) return;
    const pan = e.target;
    cancelAnimationFrame(navDriftFrame);
    navDriftFrame = requestAnimationFrame(() => {
      const nav = main.querySelector(".titles");
      if (!nav) return;
      const max = pan.scrollWidth - pan.clientWidth;
      const drift =
        reducedMotion() || max <= 0
          ? 0
          : Math.min(innerWidth <= 760 ? 10 : 20, pan.scrollLeft * 0.04);
      nav.style.transform = `translateX(${-drift}px)`;
    });
  },
  true,
);

function caseBody(id) {
 return originalCasePages[id].body
  .replace('<img ', '<img class="case-opening-hero" ')
  .replace('</div>', `</div><h1 class="case-title">${esc(originalCasePages[id].title)}</h1>`);
}

function casePage(id) {
  const names = Object.fromEntries(
    Object.entries(originalCasePages).map(([key, p]) => [key, p.title]),
  );
  const facts = originalCasePages[id].facts;
  const ids = ["workspace", "kriyam", "buseit"];
  const i = ids.indexOf(id);
  return `<section class="case-shell case-${id}"><header class="case-header"><a href="#works">${icon("left")} works</a></header><div class="case-layout"><section class="case-main"><article class="case-content" tabindex="0" aria-label="${names[id]} case study">${caseBody(id)}</article></section><aside class="case-overview"><h2>overview</h2><div class="case-facts">${facts.map(([label, value]) => `<div><span>${label}</span><p>${value}</p></div>`).join("")}${originalCasePages[id].team ? `<section class="overview-team"><h3>My Team</h3>${originalCasePages[id].team.map((m) => `<div><span>${esc(m.role)}</span><p>${esc(m.name)}</p></div>`).join("")}</section>` : ""}</div><nav class="case-pager" aria-label="Case studies"><a href="#case/${ids[(i - 1 + ids.length) % ids.length]}" aria-label="Previous case study">${icon("left")}</a><a href="#case/${ids[(i + 1) % ids.length]}" aria-label="Next case study">${icon("right")}</a></nav></aside></div></section>`;
}

// A finite title rail with a small elastic response at either boundary.
function setupNavEdges() {
  const rail = main.querySelector(".titles");
  if (!rail) return;
  let lastBounce = 0,
    touchX = 0;
  function bounce(delta) {
    if (reducedMotion() || performance.now() - lastBounce < 620) return;
    lastBounce = performance.now();
    const shift =
      -Math.sign(delta) * Math.min(14, Math.max(5, Math.abs(delta) * 0.16));
    rail
      .querySelectorAll("a")
      .forEach((link) =>
        link.animate(
          [
            { translate: "0px 0px" },
            { translate: `${shift}px 0px`, offset: 0.35 },
            { translate: "0px 0px" },
          ],
          { duration: 620, easing: "cubic-bezier(.22,.7,.3,1)" },
        ),
      );
  }
  function move(delta) {
    const max = Math.max(0, rail.scrollWidth - rail.clientWidth);
    const next = rail.scrollLeft + delta;
    if (next < 0 || next > max) bounce(delta);
    rail.scrollLeft = Math.max(0, Math.min(max, next));
  }
  rail.addEventListener(
    "wheel",
    (e) => {
      if (e.ctrlKey) return;
      e.preventDefault();
      const delta =
        Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      move(
        delta *
          (e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? rail.clientWidth : 1),
      );
    },
    { passive: false },
  );
  rail.addEventListener(
    "touchstart",
    (e) => {
      touchX = e.touches[0].clientX;
    },
    { passive: true },
  );
  rail.addEventListener(
    "touchmove",
    (e) => {
      const x = e.touches[0].clientX,
        delta = touchX - x;
      touchX = x;
      const max = rail.scrollWidth - rail.clientWidth;
      if (
        (rail.scrollLeft <= 0 && delta < 0) ||
        (rail.scrollLeft >= max - 1 && delta > 0)
      )
        bounce(delta);
    },
    { passive: true },
  );
}

main.addEventListener("click", (e) => {
  const external = e.target.closest('.home-nav a[target="_blank"]');
  if (!external || reducedMotion()) return;
  const page = main.querySelector(".home");
  page.animate(
    [
      {
        opacity: 1,
        transform: "perspective(1600px) translateX(0) rotateY(0deg)",
      },
      {
        opacity: 0.6,
        transform: "perspective(1600px) translateX(-3%) rotateY(-4deg)",
        offset: 0.4,
      },
      {
        opacity: 1,
        transform: "perspective(1600px) translateX(0) rotateY(0deg)",
      },
    ],
    { duration: 650, easing: "cubic-bezier(.22,.7,.3,1)" },
  );
});

// Translate vertical wheel gestures into panorama movement, preserving inner reading areas.
main.addEventListener(
  "wheel",
  (e) => {
    if (
      e.defaultPrevented ||
      e.ctrlKey ||
      Math.abs(e.deltaX) >= Math.abs(e.deltaY) ||
      !e.deltaY
    )
      return;
    if (e.target.closest(".titles")) return;
    const pan =
      e.target.closest(".hub")?.querySelector(".panorama") ||
      e.target.closest(".case-layout");
    if (!pan || pan.scrollWidth <= pan.clientWidth + 1) return;
    const inner = e.target.closest(".column-body,.case-content,.case-facts");
    if (inner && inner.scrollHeight > inner.clientHeight + 1) {
      const remaining =
        e.deltaY > 0
          ? inner.scrollHeight - inner.clientHeight - inner.scrollTop
          : inner.scrollTop;
      if (remaining > 1) return;
    }
    const amount =
      e.deltaY *
      (e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? pan.clientWidth : 1);
    e.preventDefault();
    pan.scrollBy({ left: amount, behavior: "instant" });
  },
  { passive: false },
);

function setupWorkParallax() {
  const gallery = main.querySelector(".works-featured");
  if (!gallery) return;
  const pan = gallery.closest(".panorama"),
    cards = [...gallery.querySelectorAll(".work-tile")];
  let frame = 0;
  function update() {
    frame = 0;
    const viewport = pan.getBoundingClientRect();
    cards.forEach((card) => {
      const img = card.querySelector(".work-window>img"),
        box = card.getBoundingClientRect();
      const progress = Math.max(
        -1,
        Math.min(
          1,
          (viewport.left + viewport.width / 2 - box.left - box.width / 2) /
            (viewport.width / 2 + box.width / 2),
        ),
      );
      img.style.setProperty(
        "--image-drift",
        reducedMotion() ||
          matchMedia(
            "(max-width:760px), (max-width:1100px) and (orientation:portrait)",
          ).matches
          ? "0px"
          : `${progress * box.width * 0.1275}px`,
      );
    });
  }
  function schedule() {
    if (!frame) frame = requestAnimationFrame(update);
  }
  pan.addEventListener("scroll", schedule, { passive: true });
  const resize = new ResizeObserver(schedule);
  resize.observe(pan);
  const cleanup = new MutationObserver(() => {
    if (!gallery.isConnected) {
      resize.disconnect();
      cleanup.disconnect();
      cancelAnimationFrame(frame);
    }
  });
  cleanup.observe(main, { childList: true });
  update();
}

// Continuum-style shared image/title lift, with the reference timing and easing.
async function openWorkCard(target, historyMode) {
  const card = main.querySelector(`.work-tile[href="#${target}"]`);
  if (!card) {
    if (historyMode === "push") history.pushState(null, "", "#" + target);
    render(target);
    return;
  }
  const ghosts = [],
    animations = [],
    hidden = [];
  let skipping = false;
  const play = (el, frames, options) => {
    const a = el.animate(frames, { fill: "both", ...options });
    animations.push(a);
    if (skipping) a.finish();
    return a.finished.catch(() => {});
  };
  const lift = (el, image = false) => {
    const r = el.getBoundingClientRect(),
      g = el.cloneNode(true),
      cs = getComputedStyle(el);
    g.className = "case-transfer";
    g.setAttribute("aria-hidden", "true");
    Object.assign(g.style, {
      position: "fixed",
      left: r.left + "px",
      top: r.top + "px",
      width: r.width + "px",
      height: r.height + "px",
      margin: "0",
      zIndex: "1000",
      pointerEvents: "none",
      overflow: "hidden",
      transformOrigin: "left top",
      fontFamily: cs.fontFamily,
      fontSize: cs.fontSize,
      fontWeight: cs.fontWeight,
      lineHeight: cs.lineHeight,
      letterSpacing: cs.letterSpacing,
      color: cs.color,
    });
    if (image) {
      const original = el.querySelector("img"),
        img = g.querySelector("img");
      img.style.cssText = `display:block;width:${original.getBoundingClientRect().width}px;height:100%;max-width:none;margin-left:${getComputedStyle(original).marginLeft};transform:${getComputedStyle(original).transform};object-fit:cover`;
    }
    document.body.append(g);
    el.style.visibility = "hidden";
    ghosts.push(g);
    return { g, r, el };
  };
  const title = lift(card.querySelector("h3")),
    cover = lift(card.querySelector(".work-window"), true);
  routeTransition = {
    skipTransition() {
      skipping = true;
      animations.forEach((a) => {
        try {
          a.finish();
        } catch {}
      });
    },
  };
  try {
    const out = "cubic-bezier(.22,1,.36,1)";
    const move = "cubic-bezier(.5,0,.15,1)";
    const heroSrc = (originalCasePages[target.slice(5)]?.body.match(/<img[^>]*src="([^"]+)"/) || [])[1];
    const preload = heroSrc ? Object.assign(new Image(), { src: heroSrc }).decode().catch(() => {}) : null;
    await Promise.all([
      preload,
      ...[...main.querySelectorAll(".mast,.works-gallery>h2,.work-tile")].map(
        (el, i) =>
          play(
            el,
            [
              { transform: "translateX(0)", opacity: 1 },
              { transform: "translateX(-55px)", opacity: 0 },
            ],
            {
              duration: 200,
              delay: Math.min(i, 10) * 10,
              easing: "cubic-bezier(.4,0,.6,1)",
            },
          ),
      ),
    ]);
    if (historyMode === "push") history.pushState(null, "", "#" + target);
    render(target);
    const destTitle = main.querySelector(".case-title"),
      destImage = main.querySelector(".case-content img");
    const arrival = [
      ...main.querySelectorAll(".case-header,.case-overview,.case-content"),
    ];
    arrival.forEach((el) => {
      el.style.opacity = "0";
      hidden.push(el);
    });
    const t = destTitle.getBoundingClientRect();
    destTitle.style.visibility = "hidden";
    if (destImage) destImage.style.visibility = "hidden";
    const titleScale =
      parseFloat(getComputedStyle(destTitle).fontSize) /
      parseFloat(title.g.style.fontSize);
    const jobs = [
      play(
        title.g,
        [
          { transform: "translate(0,0) scale(1)" },
          {
            transform: `translate(${t.left - title.r.left}px,${t.top - title.r.top}px) scale(${titleScale})`,
          },
        ],
        { duration: 760, easing: move },
      ),
    ];
    if (destImage) {
      const r = destImage.getBoundingClientRect();
      destImage.style.visibility = "hidden";
      const ghostImg = cover.g.querySelector("img");
      const sameSrc = ghostImg && new URL(ghostImg.src, location.href).href === destImage.currentSrc;
      // Animate the frame's box (not a scale) so object-fit:cover never distorts, and settle the parallax crop to the hero's centred crop.
      jobs.push(
        play(
          cover.g,
          [
            { left: cover.r.left + "px", top: cover.r.top + "px", width: cover.r.width + "px", height: cover.r.height + "px" },
            { left: r.left + "px", top: r.top + "px", width: r.width + "px", height: r.height + "px" },
          ],
          { duration: 760, easing: move },
        ),
      );
      if (ghostImg) {
        const cs = getComputedStyle(ghostImg);
        jobs.push(
          play(
            ghostImg,
            [
              { width: ghostImg.style.width, marginLeft: cs.marginLeft, transform: cs.transform === "none" ? "translateX(0px)" : cs.transform },
              { width: "100%", marginLeft: "0px", transform: "translateX(0px)" },
            ],
            { duration: 760, easing: move },
          ),
        );
      }
      if (!sameSrc) {
        const incoming = destImage.cloneNode();
        incoming.style.cssText =
          "position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:0;visibility:visible";
        cover.g.append(incoming);
        jobs.push(play(incoming, [{ opacity: 0 }, { opacity: 1 }], { duration: 500, delay: 200, easing: move }));
      }
    }
    // Keep the hero destination stationary; fade surrounding article content in.
    jobs.push(
      ...arrival
        .filter((el) => !el.matches(".case-overview"))
        .map((el) =>
          play(el, [{ opacity: 0 }, { opacity: 1 }], {
            duration: 500,
            delay: 320,
            easing: out,
          }),
        ),
    );
    const overview = main.querySelector(".case-overview");
    jobs.push(
      play(
        overview,
        [
          { opacity: 0, transform: "translateX(28px)" },
          { opacity: 1, transform: "translateX(0)" },
        ],
        { duration: 600, delay: 540, easing: out },
      ),
    );
    await Promise.all(jobs);
    destTitle.style.visibility = "";
    if (destImage) destImage.style.visibility = "";
  } finally {
    hidden.forEach((el) => (el.style.opacity = ""));
    main
      .querySelectorAll(".case-title,.case-content img")
      .forEach((el) => (el.style.visibility = ""));
    ghosts.forEach((g) => g.remove());
    animations.forEach((a) => a.cancel());
    routeTransition = null;
    main.focus({ preventScroll: true });
    const next = queuedRoute;
    queuedRoute = null;
    if (next) navigate(next.target, null, next.historyMode);
  }
}

// Persona carousel uses the site's supplied circular arrow icons.
main.addEventListener("click", (e) => {
  const button = e.target.closest("[data-persona-step]");
  if (!button) return;
  const rail = main.querySelector("#buseit-personas");
  if (!rail) return;
  const card = rail.firstElementChild;
  rail.scrollBy({
    left:
      Number(button.dataset.personaStep) *
      (card.getBoundingClientRect().width + 20),
    behavior: reducedMotion() ? "instant" : "smooth",
  });
});

(() => {
  let box;
  function open(img) {
    if (!box) {
      box = document.createElement("dialog");
      box.className = "kr-lightbox";
      box.setAttribute("aria-label", "Image preview");
      box.innerHTML = '<button type="button" aria-label="Close preview">Close ✕</button><figure><img alt=""><figcaption></figcaption></figure>';
      box.addEventListener("click", () => box.close());
      document.body.appendChild(box);
    }
    const im = box.querySelector("img");
    im.src = img.currentSrc || img.src;
    im.alt = img.alt;
    const cap = img.closest("figure")?.querySelector("figcaption");
    box.querySelector("figcaption").textContent = cap ? cap.textContent : "";
    box.showModal();
  }
  document.addEventListener("click", (e) => {
    const img = e.target.closest(".kriyam-figure img");
    if (img) { e.preventDefault(); open(img); }
  });
})();
