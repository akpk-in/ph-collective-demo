import {
  SITE_CONFIG,
  PERSONA_PATHWAYS,
  VISIONS,
  OBJECTIVES,
  GUIDING_PRINCIPLES,
  PROGRAMMES,
  FUNCTIONAL_WINGS,
  THEMATIC_AREAS,
  TEAM_MEMBERS,
  VOLUNTEER_DISCIPLINES,
  ROADMAP,
  ME_INDICATORS,
  FUNDING_STREAMS,
  MEMBERSHIP_CATEGORIES,
  LONG_TERM_ASPIRATIONS
} from "./data.js";

/* ==========================================================================
   1. Custom Institutional SVG Avatar Renderer (with automatic photoUrl upgrade)
   ========================================================================== */
function renderHairPath(style, color) {
  switch (style) {
    case "bun":
      return `
        <circle cx="60" cy="21" r="10" fill="${color}" />
        <path d="M36 48c0-15 10-25 24-25s24 10 24 25c-4-9-12-14-24-14s-20 5-24 14z" fill="${color}" />
        <path d="M37 46c-2 8-1 14 2 18l3-7c-1-4-1-8 0-11zM83 46c2 8 1 14-2 18l-3-7c1-4 1-8 0-11z" fill="${color}" />
      `;
    case "low-bun":
      return `
        <ellipse cx="60" cy="68" rx="19" ry="10" fill="${color}" />
        <path d="M36 48c0-15 10-24 24-24s24 9 24 24c-5-8-14-12-24-12s-19 4-24 12z" fill="${color}" />
      `;
    case "shoulder":
      return `
        <path d="M34 50c0-17 11-27 26-27s26 10 26 27c0 12-3 22-7 27H41c-4-5-7-15-7-27z" fill="${color}" />
      `;
    case "short-wave":
      return `
        <path d="M37 47c0-14 10-24 23-24 14 0 23 10 23 24-4-8-12-12-22-12-8 0-16 3-24 12z" fill="${color}" />
        <path d="M40 36c6-5 15-7 26-5" stroke="${color}" stroke-width="4" stroke-linecap="round" fill="none" />
      `;
    case "youth-crop":
      return `
        <path d="M38 47c-1-13 9-23 22-23s23 10 22 23c-5-7-12-11-22-11s-17 4-22 11z" fill="${color}" />
      `;
    case "senior-part":
      return `
        <path d="M38 46c0-12 9-21 22-21s22 9 22 21c-6-6-13-9-22-9-9 0-16 3-22 9z" fill="${color}" />
        <path d="M46 31c5-2 11-3 17-2" stroke="#FFFFFF" stroke-opacity="0.45" stroke-width="2" stroke-linecap="round" />
      `;
    case "senior-crop":
      return `
        <path d="M39 46c0-11 9-20 21-20s21 9 21 20c-6-5-12-7-21-7s-15 2-21 7z" fill="${color}" />
      `;
    default:
      return `
        <path d="M37 47c0-14 10-23 23-23s23 9 23 23c-5-7-13-11-23-11s-18 4-23 11z" fill="${color}" />
      `;
  }
}

function renderAvatarMarkup(member, large = false) {
  const frameClass = large ? "avatar-frame avatar-frame-lg" : "avatar-frame";
  if (member.photoUrl) {
    return `
      <div class="${frameClass}">
        <img src="${escapeHtml(member.photoUrl)}" alt="Portrait of ${escapeHtml(member.name)}" loading="lazy" />
      </div>
    `;
  }

  const a = member.avatar;
  const collarMarkup =
    a.collar === "coat"
      ? `
        <path d="M22 116c3-22 18-33 38-33s35 11 38 33z" fill="#FFFFFF" />
        <path d="M47 84l13 18 13-18" fill="none" stroke="${a.attire}" stroke-width="3.5" stroke-linejoin="round" />
        <path d="M51 84l9 14 9-14z" fill="${a.attire}" />
      `
      : a.collar === "blazer"
        ? `
          <path d="M22 116c3-22 18-33 38-33s35 11 38 33z" fill="${a.attire}" />
          <path d="M50 83l10 19 10-19z" fill="#F6F7F9" />
        `
        : `
          <path d="M22 116c3-22 18-33 38-33s35 11 38 33z" fill="${a.attire}" />
          <path d="M50 83c3 6 17 6 20 0" fill="none" stroke="#F6F7F9" stroke-width="2.5" />
        `;

  const stethoscopeMarkup = a.stethoscope
    ? `
      <path d="M43 87c-1 11 5 18 17 18s18-7 17-18" fill="none" stroke="#00205C" stroke-width="2.4" stroke-linecap="round" />
      <circle cx="77" cy="103" r="3.4" fill="#0078D4" stroke="#FFFFFF" stroke-width="1.2" />
    `
    : "";

  const glassesMarkup = a.glasses
    ? `
      <g stroke="#101723" stroke-width="1.8" fill="none">
        <rect x="44" y="48" width="13" height="9" rx="3.5" />
        <rect x="63" y="48" width="13" height="9" rx="3.5" />
        <line x1="57" y1="52" x2="63" y2="52" />
      </g>
    `
    : "";

  const shoulderBackHair =
    a.hairStyle === "shoulder"
      ? `<path d="M35 52c-2 14-1 26 4 33h42c5-7 6-19 4-33z" fill="${a.hair}" />`
      : "";

  return `
    <div class="${frameClass}">
      <svg viewBox="0 0 120 120" role="img" aria-label="Illustrated avatar for ${escapeHtml(member.name)} (photograph to be added)">
        <rect width="120" height="120" fill="${a.bg}" />
        <rect x="4" y="4" width="112" height="112" fill="none" stroke="${a.ring}" stroke-opacity="0.16" stroke-width="1.5" />
        ${shoulderBackHair}
        ${collarMarkup}
        <rect x="52" y="70" width="16" height="16" rx="7" fill="${a.skin}" />
        <ellipse cx="60" cy="53" rx="20" ry="23" fill="${a.skin}" />
        <circle cx="40" cy="54" r="4" fill="${a.skin}" />
        <circle cx="80" cy="54" r="4" fill="${a.skin}" />
        ${renderHairPath(a.hairStyle, a.hair)}
        <circle cx="51" cy="52.5" r="2.1" fill="#101723" />
        <circle cx="69" cy="52.5" r="2.1" fill="#101723" />
        <path d="M53 63.5c4 3.2 10 3.2 14 0" fill="none" stroke="#5A3727" stroke-width="2" stroke-linecap="round" />
        ${glassesMarkup}
        ${stethoscopeMarkup}
      </svg>
    </div>
  `;
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/* ==========================================================================
   2. Populate All Views (Classic WHO Structure)
   ========================================================================== */
function hydrateBrandName() {
  document.querySelectorAll("[data-brand-name]").forEach((el) => {
    el.textContent = SITE_CONFIG.name;
  });
}

function renderHome() {
  document.getElementById("home-pathways").innerHTML = PERSONA_PATHWAYS.map(
    (p) => `
      <article class="card card-interactive">
        <span class="meta-line"><strong>${escapeHtml(p.targetCategory)}</strong></span>
        <h3>${escapeHtml(p.audience)}</h3>
        <p class="member-meta">${escapeHtml(p.goal)}</p>
        <a class="card-action" href="#${p.targetView}" data-route="${p.targetView}">
          ${escapeHtml(p.cta)} &rarr;
        </a>
      </article>
    `
  ).join("");

  document.getElementById("home-visions").innerHTML = VISIONS.map(
    (v, i) => `
      <article class="card card-white ${i === 1 ? "card-azure" : ""}">
        <span class="meta-line"><strong>VISION ${v.number}</strong> | Core Mandate</span>
        <h3>${escapeHtml(v.title)}</h3>
        <p class="member-meta">${escapeHtml(v.summary)}</p>
        <div class="outcome-box">
          <strong>Expected Outcome</strong>
          ${escapeHtml(v.outcome)}
        </div>
      </article>
    `
  ).join("");

  const flagships = PROGRAMMES.filter((p) => p.flagship);
  document.getElementById("home-flagships").innerHTML = flagships
    .map(
      (p) => `
      <article class="card card-interactive card-azure">
        <span class="meta-line"><strong>${escapeHtml(p.flagship)}</strong></span>
        <h3>${escapeHtml(p.title)}</h3>
        <p class="member-meta">${escapeHtml(p.summary)}</p>
        <a class="card-action" href="#programmes" data-route="programmes">View programme details &rarr;</a>
      </article>
    `
    )
    .join("");

  document.getElementById("home-roadmap-rows").innerHTML = ROADMAP.map(
    (r) => `
      <div class="who-row-item">
        <div class="who-row-badge ${r.status === "Current Phase" ? "is-current" : ""}">
          <div>${escapeHtml(r.phase)}</div>
          <div style="font-weight: 400; font-size: 0.72rem; margin-top: 2px;">${escapeHtml(r.timeline)}</div>
        </div>
        <div>
          <div class="meta-line" style="margin-block-end: 0.2rem;"><strong>${escapeHtml(r.status)}</strong></div>
          <p class="member-meta">${escapeHtml(r.milestones)}</p>
        </div>
      </div>
    `
  ).join("");

  document.getElementById("home-themes-preview").innerHTML = THEMATIC_AREAS.slice(0, 4)
    .map(
      (t) => `
      <article class="card card-white card-interactive">
        <span class="meta-line">${escapeHtml(t.category)}</span>
        <h3>${escapeHtml(t.title)}</h3>
        <p class="member-meta">${escapeHtml(t.scope)}</p>
        <a class="card-action" href="#themes" data-route="themes">Explore thematic area &rarr;</a>
      </article>
    `
    )
    .join("");
}

function renderVisionPage() {
  document.getElementById("vision-full-cards").innerHTML = VISIONS.map(
    (v, i) => `
      <article class="card ${i === 1 ? "card-azure" : ""}">
        <span class="meta-line"><strong>VISION ${v.number}</strong></span>
        <h3>${escapeHtml(v.title)}</h3>
        <p class="member-meta">${escapeHtml(v.summary)}</p>
        <div>
          <h4 style="font-size: 0.84rem; text-transform: uppercase; letter-spacing: 0.04em; color: var(--who-muted); margin-block-end: 0.55rem;">
            Key Approaches
          </h4>
          <ul class="check-list">
            ${v.approaches.map((a) => `<li>${escapeHtml(a)}</li>`).join("")}
          </ul>
        </div>
        <div class="outcome-box">
          <strong>Expected Outcome</strong>
          ${escapeHtml(v.outcome)}
        </div>
      </article>
    `
  ).join("");

  document.getElementById("objectives-grid").innerHTML = OBJECTIVES.map(
    (obj, idx) => `
      <div class="card card-white card-neutral" style="flex-direction: row; align-items: baseline; gap: 0.9rem;">
        <span style="font-weight: 700; color: var(--who-azure); flex-shrink: 0;">0${idx + 1}</span>
        <p class="member-meta" style="color: var(--who-ink-dark);">${escapeHtml(obj)}</p>
      </div>
    `
  ).join("");

  document.getElementById("principles-grid").innerHTML = GUIDING_PRINCIPLES.map(
    (p) => `
      <article class="card">
        <h3>${escapeHtml(p.title)}</h3>
        <p class="member-meta">${escapeHtml(p.detail)}</p>
      </article>
    `
  ).join("");

  document.getElementById("aspirations-list").innerHTML = LONG_TERM_ASPIRATIONS.map(
    (item) => `<li style="color: var(--who-ink-dark); font-size: 0.98rem;">${escapeHtml(item)}</li>`
  ).join("");
}

let activeProgrammeWing = "All";

function renderProgrammesPage() {
  document.getElementById("programmes-wings").innerHTML = FUNCTIONAL_WINGS.map(
    (w, i) => `
      <article class="card card-azure">
        <span class="meta-line"><strong>WING 0${i + 1}</strong> | Functional Coordination</span>
        <h3>${escapeHtml(w.name)}</h3>
        <p class="member-meta">${escapeHtml(w.focus)}</p>
      </article>
    `
  ).join("");

  const wings = ["All", ...FUNCTIONAL_WINGS.map((w) => w.name)];
  document.getElementById("programme-filters").innerHTML = wings
    .map(
      (wing) => `
      <button
        type="button"
        class="filter-btn"
        data-wing-filter="${escapeHtml(wing)}"
        aria-pressed="${wing === activeProgrammeWing ? "true" : "false"}"
      >
        ${escapeHtml(wing === "All" ? "All Programmes (6)" : wing)}
      </button>
    `
    )
    .join("");

  const filtered =
    activeProgrammeWing === "All"
      ? PROGRAMMES
      : PROGRAMMES.filter((p) => p.wing === activeProgrammeWing);

  document.getElementById("programmes-grid").innerHTML = filtered
    .map(
      (p) => `
      <article class="card card-white">
        <div class="tag-row">
          <span class="tag">${escapeHtml(p.wing)}</span>
          ${p.flagship ? `<span class="tag tag-accent">${escapeHtml(p.flagship)}</span>` : ""}
        </div>
        <h3>${escapeHtml(p.title)}</h3>
        <p class="member-meta">${escapeHtml(p.summary)}</p>
        <ul class="check-list" style="margin-block-start: 0.25rem;">
          ${p.activities.map((act) => `<li>${escapeHtml(act)}</li>`).join("")}
        </ul>
      </article>
    `
    )
    .join("");
}

let activeThemeCluster = "All";

function renderThemesPage() {
  const clusters = ["All", "Ecological & Infectious", "Chronic & Lifecourse", "Systems & Equity"];
  document.getElementById("theme-filters").innerHTML = clusters
    .map(
      (c) => `
      <button
        type="button"
        class="filter-btn"
        data-theme-filter="${escapeHtml(c)}"
        aria-pressed="${c === activeThemeCluster ? "true" : "false"}"
      >
        ${escapeHtml(c === "All" ? "All 9 Thematic Areas" : c)}
      </button>
    `
    )
    .join("");

  const filtered =
    activeThemeCluster === "All"
      ? THEMATIC_AREAS
      : THEMATIC_AREAS.filter((t) => t.category === activeThemeCluster);

  document.getElementById("themes-grid").innerHTML = filtered
    .map(
      (t) => `
      <article class="card">
        <span class="meta-line"><strong>${escapeHtml(t.category)}</strong></span>
        <h3>${escapeHtml(t.title)}</h3>
        <p class="member-meta">${escapeHtml(t.scope)}</p>
      </article>
    `
    )
    .join("");
}

/* ==========================================================================
   3. Team Directory & Profile Dialog
   ========================================================================== */
let activeTeamFilter = "all";

function renderMemberCard(member) {
  const tierClass =
    member.group === "patrons"
      ? "card-neutral"
      : member.group === "coordination"
        ? "card-azure"
        : "";

  return `
    <article class="card card-interactive ${tierClass}">
      <div class="member-top">
        ${renderAvatarMarkup(member, false)}
        <div class="member-identity">
          <span class="tag ${member.group === "patrons" ? "tag-neutral" : ""}">${escapeHtml(member.statusTag)}</span>
          <h3 style="margin-block-start: 0.3rem;">${escapeHtml(member.name)}</h3>
          <div class="member-role">${escapeHtml(member.role)}</div>
        </div>
      </div>
      <div class="member-meta">
        <div><strong>${escapeHtml(member.credentials)}</strong></div>
        <div>${escapeHtml(member.affiliation)}</div>
      </div>
      <div class="tag-row">
        ${member.domains.map((d) => `<span class="tag tag-neutral">${escapeHtml(d)}</span>`).join("")}
      </div>
      <div class="member-footer">
        <span class="avatar-caption">${member.photoUrl ? "Official portrait" : "Avatar · Photo to be added"}</span>
        <button type="button" class="btn btn-subtle" data-member-id="${escapeHtml(member.id)}">
          View profile
        </button>
      </div>
    </article>
  `;
}

function renderTeamPage() {
  const filters = [
    { key: "all", label: "All Teams & Wings" },
    { key: "founding", label: "Founding Team (4)" },
    { key: "coordination", label: "Regional & Student Leads (2)" },
    { key: "patrons", label: "Proposed Patrons (3)" },
    { key: "network", label: "Wings & Volunteers" }
  ];

  document.getElementById("team-filters").innerHTML = filters
    .map(
      (f) => `
      <button
        type="button"
        class="filter-btn"
        data-team-filter="${f.key}"
        aria-pressed="${f.key === activeTeamFilter ? "true" : "false"}"
      >
        ${escapeHtml(f.label)}
      </button>
    `
    )
    .join("");

  document.getElementById("team-founding").innerHTML = TEAM_MEMBERS.filter((m) => m.group === "founding")
    .map(renderMemberCard)
    .join("");

  document.getElementById("team-coordination").innerHTML = TEAM_MEMBERS.filter((m) => m.group === "coordination")
    .map(renderMemberCard)
    .join("");

  document.getElementById("team-patrons").innerHTML = TEAM_MEMBERS.filter((m) => m.group === "patrons")
    .map(renderMemberCard)
    .join("");

  document.getElementById("team-wings").innerHTML = FUNCTIONAL_WINGS.map(
    (w, idx) => `
      <article class="card card-azure">
        <span class="meta-line"><strong>WING 0${idx + 1}</strong></span>
        <h3>${escapeHtml(w.name)}</h3>
        <p class="member-meta">${escapeHtml(w.focus)}</p>
      </article>
    `
  ).join("");

  document.getElementById("volunteer-disciplines").innerHTML = VOLUNTEER_DISCIPLINES.map(
    (d) => `<span class="discipline-chip">${escapeHtml(d)}</span>`
  ).join("");

  document.querySelectorAll("[data-team-section]").forEach((section) => {
    const key = section.getAttribute("data-team-section");
    section.hidden = activeTeamFilter !== "all" && activeTeamFilter !== key;
  });
}

function openMemberDialog(memberId) {
  const member = TEAM_MEMBERS.find((m) => m.id === memberId);
  if (!member) return;

  const dialog = document.getElementById("member-dialog");
  document.getElementById("member-dialog-group").textContent = member.groupLabel;
  document.getElementById("member-dialog-title").textContent = member.name;

  document.getElementById("member-dialog-body").innerHTML = `
    <div style="display: flex; flex-wrap: wrap; align-items: center; gap: 1.15rem;">
      ${renderAvatarMarkup(member, true)}
      <div style="min-inline-size: 0; flex: 1;">
        <div class="member-role" style="font-size: 0.98rem;">${escapeHtml(member.role)}</div>
        <p class="member-meta" style="margin-block-start: 0.3rem;"><strong>${escapeHtml(member.credentials)}</strong></p>
        <p class="member-meta">${escapeHtml(member.affiliation)}</p>
        <p class="avatar-caption" style="margin-block-start: 0.3rem;">
          ${member.photoUrl ? "Official photograph" : "Illustrated avatar placeholder — official photograph will be updated."}
        </p>
      </div>
    </div>
    <p style="color: var(--who-ink-dark); line-height: 1.6;">${escapeHtml(member.bio)}</p>
    <div>
      <div class="meta-line" style="margin-block-end: 0.45rem;">FOCUS &amp; DOMAINS</div>
      <div class="tag-row">
        ${member.domains.map((d) => `<span class="tag">${escapeHtml(d)}</span>`).join("")}
      </div>
    </div>
  `;

  dialog.showModal();
}

/* ==========================================================================
   4. Governance, Roadmap, M&E & Membership
   ========================================================================== */
function renderGovernancePage() {
  document.getElementById("roadmap-body").innerHTML = ROADMAP.map(
    (r) => `
      <tr>
        <td class="roadmap-phase">${escapeHtml(r.phase)}</td>
        <td style="white-space: nowrap; font-weight: 700;">${escapeHtml(r.timeline)}</td>
        <td><span class="tag ${r.status === "Current Phase" ? "tag-accent" : "tag-neutral"}">${escapeHtml(r.status)}</span></td>
        <td style="color: var(--who-body);">${escapeHtml(r.milestones)}</td>
      </tr>
    `
  ).join("");

  document.getElementById("me-accordion").innerHTML = ME_INDICATORS.map(
    (item, idx) => `
      <details ${idx === 0 ? "open" : ""}>
        <summary>${escapeHtml(item.metric)}</summary>
        <div class="accordion-body">${escapeHtml(item.detail)}</div>
      </details>
    `
  ).join("");

  document.getElementById("funding-list").innerHTML = FUNDING_STREAMS.map(
    (stream) => `<li>${escapeHtml(stream)}</li>`
  ).join("");
}

function renderJoinPage() {
  document.getElementById("membership-list").innerHTML = MEMBERSHIP_CATEGORIES.map(
    (cat, idx) => `
      <article class="card" style="padding: 1.05rem 1.2rem;">
        <div style="display: flex; align-items: baseline; justify-content: space-between; gap: 0.75rem;">
          <h3 style="font-size: 1.02rem;">${escapeHtml(cat.name)}</h3>
          <span class="tag tag-neutral">0${idx + 1}</span>
        </div>
        <p class="member-meta">${escapeHtml(cat.who)}</p>
      </article>
    `
  ).join("");

  const select = document.getElementById("member-category");
  MEMBERSHIP_CATEGORIES.forEach((cat) => {
    const opt = document.createElement("option");
    opt.value = cat.name;
    opt.textContent = cat.name;
    select.appendChild(opt);
  });
}

/* ==========================================================================
   5. Live Classic WHO Site Search (Programmes, Themes, Team & Roadmap)
   ========================================================================== */
function initSiteSearch() {
  const form = document.getElementById("site-search-form");
  const input = document.getElementById("site-search-input");
  const dialog = document.getElementById("search-dialog");
  const titleEl = document.getElementById("search-dialog-title");
  const bodyEl = document.getElementById("search-dialog-body");

  const corpus = [
    ...TEAM_MEMBERS.map((m) => ({
      type: m.groupLabel,
      title: m.name,
      snippet: `${m.role} — ${m.credentials} · ${m.affiliation}`,
      route: "team",
      memberId: m.id
    })),
    ...PROGRAMMES.map((p) => ({
      type: "Programme",
      title: p.flagship ? `${p.title} (${p.flagship})` : p.title,
      snippet: p.summary,
      route: "programmes"
    })),
    ...THEMATIC_AREAS.map((t) => ({
      type: `Thematic Area · ${t.category}`,
      title: t.title,
      snippet: t.scope,
      route: "themes"
    })),
    ...ROADMAP.map((r) => ({
      type: `Roadmap · ${r.timeline}`,
      title: `${r.phase}: ${r.status}`,
      snippet: r.milestones,
      route: "governance"
    }))
  ];

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const q = input.value.trim().toLowerCase();
    if (!q) return;

    const matches = corpus.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.snippet.toLowerCase().includes(q) ||
        item.type.toLowerCase().includes(q)
    );

    titleEl.textContent = `Search results for "${input.value.trim()}" (${matches.length})`;
    if (!matches.length) {
      bodyEl.innerHTML = `<p class="member-meta">No matching programmes, thematic areas, or team profiles found. Try searching for "One Health", "Research", "Digital", "Thiruvananthapuram", or "Champions".</p>`;
    } else {
      bodyEl.innerHTML = matches
        .map(
          (m) => `
          <button
            type="button"
            class="search-result-btn"
            data-search-route="${escapeHtml(m.route)}"
            ${m.memberId ? `data-search-member="${escapeHtml(m.memberId)}"` : ""}
          >
            <span class="meta-line"><strong>${escapeHtml(m.type)}</strong></span>
            <strong style="color: var(--who-navy); font-size: 1rem;">${escapeHtml(m.title)}</strong>
            <span class="member-meta">${escapeHtml(m.snippet)}</span>
          </button>
        `
        )
        .join("");
    }
    dialog.showModal();
  });
}

/* ==========================================================================
   6. Client-Side View Router & Responsive Popover Navbar
   ========================================================================== */
const VALID_ROUTES = ["home", "vision", "programmes", "themes", "team", "governance", "join"];

function navigateTo(route, options = { updateHash: true, focusMain: false }) {
  const target = VALID_ROUTES.includes(route) ? route : "home";

  document.querySelectorAll(".view-panel").forEach((panel) => {
    const isMatch = panel.getAttribute("data-view") === target;
    panel.hidden = !isMatch;
    panel.classList.toggle("is-active", isMatch);
  });

  document.querySelectorAll("#site-menu a[data-route]").forEach((link) => {
    if (link.getAttribute("data-route") === target) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }
  });

  const menu = document.getElementById("site-menu");
  if (menu.hasAttribute("popover") && menu.matches(":popover-open")) {
    try {
      menu.hidePopover();
    } catch {
      // ignore
    }
  }

  if (options.updateHash && window.location.hash !== `#${target}`) {
    history.pushState(null, "", `#${target}`);
  }

  window.scrollTo({ top: 0, behavior: "instant" });
  if (options.focusMain) {
    document.getElementById("main-content").focus({ preventScroll: true });
  }
}

function initResponsiveNavbar() {
  const header = document.getElementById("site-header");
  const inner = document.getElementById("header-inner");
  const menu = document.getElementById("site-menu");
  let lastMeasuredWidth = 0;

  const updateNavLayout = () => {
    const currentWidth = header.clientWidth;
    const isWideNow = header.classList.contains("is-wide");

    if (!isWideNow && currentWidth <= lastMeasuredWidth && lastMeasuredWidth !== 0) {
      lastMeasuredWidth = currentWidth;
      return;
    }
    lastMeasuredWidth = currentWidth;

    const wasPopoverOpen =
      menu.hasAttribute("popover") && typeof menu.matches === "function" && menu.matches(":popover-open");

    header.classList.add("is-measuring", "is-wide");
    menu.removeAttribute("popover");

    const fitsInline = inner.scrollWidth <= inner.clientWidth + 1;

    if (!fitsInline) {
      header.classList.remove("is-wide");
      menu.setAttribute("popover", "auto");
      if (wasPopoverOpen && typeof menu.showPopover === "function") {
        try {
          menu.showPopover();
        } catch {
          // ignore
        }
      }
    }

    requestAnimationFrame(() => {
      header.classList.remove("is-measuring");
    });
  };

  if ("ResizeObserver" in window) {
    const ro = new ResizeObserver(updateNavLayout);
    ro.observe(header);
    ro.observe(menu);
  } else {
    window.addEventListener("resize", updateNavLayout);
  }
  updateNavLayout();

  if (!Object.hasOwn(HTMLElement.prototype, "popover")) {
    document.getElementById("menu-toggle").addEventListener("click", () => {
      menu.classList.toggle(":popover-open");
    });
  }
}

/* ==========================================================================
   7. Dialogs & Post-Interaction Accessible Form Validation
   ========================================================================== */
function initDialogs() {
  const dialogs = [document.getElementById("member-dialog"), document.getElementById("search-dialog")];

  for (const dialog of dialogs) {
    dialog.addEventListener("close", () => {
      dialog.returnValue = "";
    });

    if (!("closedBy" in HTMLDialogElement.prototype)) {
      const outside = (e, dlg) => {
        const r = dlg.getBoundingClientRect();
        return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      };
      let pressedOutside = false;
      dialog.addEventListener("pointerdown", (e) => {
        pressedOutside = outside(e, dialog);
      });
      dialog.addEventListener("pointerup", (e) => {
        if (pressedOutside && outside(e, dialog)) dialog.close();
      });
    }
  }
}

function initAccessibleForm() {
  const form = document.getElementById("join-form");
  const successBox = document.getElementById("join-success");
  const successDetail = document.getElementById("join-success-detail");

  const linkError = (el, shown) => {
    const errorId = el.dataset.error;
    if (!errorId) return;
    const ids = (el.getAttribute("aria-describedby") || "")
      .split(/\s+/)
      .filter((id) => id && id !== errorId);
    if (shown) ids.push(errorId);
    if (ids.length) el.setAttribute("aria-describedby", ids.join(" "));
    else el.removeAttribute("aria-describedby");
  };

  const announcer = document.createElement("div");
  announcer.setAttribute("aria-live", "polite");
  announcer.className = "visually-hidden";
  document.body.append(announcer);
  let announceTimer;
  let announcedField;

  const spokenText = (node) => {
    const copy = node.cloneNode(true);
    copy.querySelectorAll('[aria-hidden="true"]').forEach((n) => n.remove());
    copy.querySelectorAll('[role="img"][aria-label]').forEach((n) => {
      n.replaceWith(`${n.getAttribute("aria-label")}: `);
    });
    return copy.textContent.replace(/\s+/g, " ").trim();
  };

  const announceError = (el) => {
    const error = document.getElementById(el.dataset.error);
    if (!error) return;
    const label = el.labels?.[0] ? `${spokenText(el.labels[0])}: ` : "";
    clearTimeout(announceTimer);
    announcer.textContent = "";
    announcedField = el;
    announceTimer = setTimeout(() => {
      announcer.textContent = label + spokenText(error);
    }, 450);
  };

  const supportsUserInvalid = typeof CSS !== "undefined" && CSS.supports("selector(:user-invalid)");
  const dirtyState = new WeakMap();
  const flagged = new WeakSet();
  const announced = new WeakSet();

  const syncAria = (el, announce = false) => {
    if (!el.matches?.("input, select, textarea")) return;
    const invalid = supportsUserInvalid
      ? el.matches(":user-invalid")
      : el.classList.contains("user-invalid-fallback");

    if (invalid) {
      if (announce && !announced.has(el)) {
        announceError(el);
        announced.add(el);
      }
      el.setAttribute("aria-invalid", "true");
      linkError(el, true);
      flagged.add(el);
    } else if (flagged.has(el) || el.getAttribute("aria-invalid") !== "true") {
      el.setAttribute("aria-invalid", "false");
      linkError(el, false);
      flagged.delete(el);
      announced.delete(el);
      if (announcedField === el) {
        clearTimeout(announceTimer);
        announcer.textContent = "";
      }
    }
  };

  form.querySelectorAll("input, select, textarea").forEach((el) => {
    el.setAttribute("aria-invalid", "false");
  });

  if (!supportsUserInvalid) {
    const updateFallback = (el) => {
      const ok = el.validity.valid;
      el.classList.toggle("user-invalid-fallback", !ok);
      el.classList.toggle("user-valid-fallback", ok);
      syncAria(el, !ok);
    };
    form.addEventListener(
      "blur",
      (e) => {
        const st = dirtyState.get(e.target) || { interacted: false, blurred: false };
        st.blurred = true;
        dirtyState.set(e.target, st);
        if (st.interacted) updateFallback(e.target);
      },
      true
    );
    form.addEventListener("input", (e) => {
      const st = dirtyState.get(e.target) || { interacted: false, blurred: false };
      st.interacted = true;
      dirtyState.set(e.target, st);
      if (st.blurred) updateFallback(e.target);
    });
    form.addEventListener("change", (e) => {
      const st = dirtyState.get(e.target) || { interacted: false, blurred: false };
      st.interacted = true;
      dirtyState.set(e.target, st);
      updateFallback(e.target);
    });
  } else {
    form.addEventListener("blur", (e) => syncAria(e.target, true), true);
    form.addEventListener("input", (e) => {
      if (e.target.hasAttribute("aria-invalid")) syncAria(e.target);
    });
    form.addEventListener("change", (e) => syncAria(e.target, true), true);
  }

  form.addEventListener(
    "invalid",
    (e) => {
      if (!supportsUserInvalid) e.target.classList.add("user-invalid-fallback");
      announced.add(e.target);
      syncAria(e.target);
    },
    true
  );

  form.addEventListener("reset", () => {
    successBox.hidden = true;
    setTimeout(() => {
      [...form.elements].forEach((el) => {
        dirtyState.delete(el);
        el.classList.remove("user-invalid-fallback", "user-valid-fallback");
        syncAria(el);
      });
    });
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!form.checkValidity()) {
      const firstInvalid = form.querySelector(":invalid");
      if (firstInvalid) firstInvalid.focus();
      form.reportValidity();
      return;
    }

    const fd = new FormData(form);
    const name = fd.get("fullName");
    const category = fd.get("category");
    const wing = fd.get("wing");

    successDetail.textContent = `Thank you, ${name}. Your expression of interest as a ${category} (${wing}) has been validated locally. Connect a backend form endpoint or Firestore when ready to accept live submissions.`;
    form.reset();
    successBox.hidden = false;
    successBox.focus();
  });
}

/* ==========================================================================
   8. Event Wiring & Initialization
   ========================================================================== */
function bindEvents() {
  document.addEventListener("click", (e) => {
    const routeLink = e.target.closest("[data-route]");
    if (routeLink) {
      e.preventDefault();
      const target = routeLink.getAttribute("data-route");
      const preselect = routeLink.getAttribute("data-preselect");
      navigateTo(target, { updateHash: true, focusMain: true });
      if (preselect) {
        const sel = document.getElementById("member-category");
        if (sel) sel.value = preselect;
      }
      return;
    }

    const searchItem = e.target.closest("[data-search-route]");
    if (searchItem) {
      const dlg = document.getElementById("search-dialog");
      dlg.close();
      const route = searchItem.getAttribute("data-search-route");
      const memberId = searchItem.getAttribute("data-search-member");
      navigateTo(route, { updateHash: true, focusMain: !memberId });
      if (memberId) openMemberDialog(memberId);
      return;
    }

    const memberBtn = e.target.closest("[data-member-id]");
    if (memberBtn) {
      openMemberDialog(memberBtn.getAttribute("data-member-id"));
      return;
    }

    const wingBtn = e.target.closest("[data-wing-filter]");
    if (wingBtn) {
      activeProgrammeWing = wingBtn.getAttribute("data-wing-filter");
      renderProgrammesPage();
      return;
    }

    const themeBtn = e.target.closest("[data-theme-filter]");
    if (themeBtn) {
      activeThemeCluster = themeBtn.getAttribute("data-theme-filter");
      renderThemesPage();
      return;
    }

    const teamBtn = e.target.closest("[data-team-filter]");
    if (teamBtn) {
      activeTeamFilter = teamBtn.getAttribute("data-team-filter");
      renderTeamPage();
    }
  });

  window.addEventListener("hashchange", () => {
    const route = window.location.hash.replace("#", "") || "home";
    navigateTo(route, { updateHash: false, focusMain: false });
  });
}

function init() {
  hydrateBrandName();
  renderHome();
  renderVisionPage();
  renderProgrammesPage();
  renderThemesPage();
  renderTeamPage();
  renderGovernancePage();
  renderJoinPage();
  initSiteSearch();
  initResponsiveNavbar();
  initDialogs();
  initAccessibleForm();
  bindEvents();

  const initialRoute = window.location.hash.replace("#", "") || "home";
  navigateTo(initialRoute, { updateHash: false, focusMain: false });
}

init();
