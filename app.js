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
} from "./data.js?v=nk5";

/* ==========================================================================
   1. Custom Editorial SVG Avatar Renderer (with automatic photoUrl upgrade)
   ========================================================================== */
function renderBackHair(style, color) {
  switch (style) {
    case "bun":
      return `
        <circle cx="60" cy="20" r="10" fill="${color}" />
        <path d="M34 48c0-16 11-26 26-26s26 10 26 26c1 10-1 20-5 26H39c-4-6-6-16-5-26z" fill="${color}" />
      `;
    case "low-bun":
      return `
        <ellipse cx="60" cy="76" rx="23" ry="12" fill="${color}" />
        <path d="M31 50c0-18 12-28 29-28s29 10 29 28c1 14-2 27-7 34H38c-5-7-8-20-7-34z" fill="${color}" />
      `;
    case "shoulder":
      return `
        <path d="M30 50c0-18 12-28 30-28s30 10 30 28c2 17-2 31-8 39H38c-6-8-10-22-8-39z" fill="${color}" />
      `;
    default:
      return "";
  }
}

function renderFrontHair(style, color) {
  switch (style) {
    case "bun":
      return `
        <path d="M38 48c0-14 9-23 22-23s22 9 22 23c-5-9-13-13-22-13s-17 4-22 13z" fill="${color}" />
      `;
    case "low-bun":
      return `
        <path d="M37 49c0-15 10-24 23-24s23 9 23 24c-3-8-9-13-18-15-9 3-17 6-28 15z" fill="${color}" />
        <path d="M38 47c-1 6 0 11 2 15l2.5-6c-.5-3-.5-6 0-9zM82 47c1 6 0 11-2 15l-2.5-6c.5-3 .5-6 0-9z" fill="${color}" />
      `;
    case "shoulder":
      return `
        <path d="M36 49c0-15 10-24 24-24s24 9 24 24c-5-9-13-14-24-14s-19 5-24 14z" fill="${color}" />
        <path d="M37 46c-1 8 0 15 3 21l2.5-8c-.5-4-.5-8 0-13zM83 46c1 8 0 15-3 21l-2.5-8c.5-4 .5-8 0-13z" fill="${color}" />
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
    default: // short-part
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
        <img src="${escapeHtml(member.photoUrl)}" alt="Portrait of ${escapeHtml(member.name)}" width="120" height="120" loading="lazy" decoding="async" />
      </div>
    `;
  }

  const a = member.avatar;
  const isFemale = a.hairStyle === "bun" || a.hairStyle === "low-bun" || a.hairStyle === "shoulder";
  const collarMarkup =
    a.collar === "coat"
      ? `
        <path d="M22 116c3-22 18-33 38-33s35 11 38 33z" fill="#F9FAF9" />
        <path d="M47 84l13 18 13-18" fill="none" stroke="${a.attire}" stroke-width="3.5" stroke-linejoin="round" />
        <path d="M51 84l9 14 9-14z" fill="${a.attire}" />
      `
      : a.collar === "blazer"
        ? `
          <path d="M22 116c3-22 18-33 38-33s35 11 38 33z" fill="${a.attire}" />
          <path d="M50 83l10 19 10-19z" fill="#F5F3EE" />
        `
        : `
          <path d="M22 116c3-22 18-33 38-33s35 11 38 33z" fill="${a.attire}" />
          <path d="M50 83c3 6 17 6 20 0" fill="none" stroke="#F5F3EE" stroke-width="2.5" />
        `;

  const stethoscopeMarkup = a.stethoscope
    ? `
      <path d="M43 87c-1 11 5 18 17 18s18-7 17-18" fill="none" stroke="#0F283D" stroke-width="2.4" stroke-linecap="round" />
      <circle cx="77" cy="103" r="3.4" fill="#0284C7" stroke="#FFFFFF" stroke-width="1.2" />
    `
    : "";

  const glassesMarkup = a.glasses
    ? `
      <g stroke="#243030" stroke-width="1.7" fill="none">
        <rect x="44" y="48" width="13" height="9" rx="${isFemale ? "4.5" : "3.5"}" />
        <rect x="63" y="48" width="13" height="9" rx="${isFemale ? "4.5" : "3.5"}" />
        <line x1="57" y1="52" x2="63" y2="52" />
      </g>
    `
    : "";

  const femaleDetails = isFemale
    ? `
      <!-- Subtle stud earrings & bindi -->
      <circle cx="40" cy="58.5" r="2.1" fill="#E6B85C" />
      <circle cx="80" cy="58.5" r="2.1" fill="#E6B85C" />
      <circle cx="60" cy="44" r="1.4" fill="#8E2424" />
    `
    : "";

  return `
    <div class="${frameClass}" style="border-color: ${a.ring}33;">
      <svg viewBox="0 0 120 120" role="img" aria-label="Illustrated avatar for ${escapeHtml(member.name)} (photograph to be added)">
        <rect width="120" height="120" fill="${a.bg}" />
        <circle cx="60" cy="60" r="54" fill="none" stroke="${a.ring}" stroke-opacity="0.16" stroke-width="2" />
        ${renderBackHair(a.hairStyle, a.hair)}
        ${collarMarkup}
        <!-- Neck -->
        <rect x="52.5" y="70" width="15" height="16" rx="7" fill="${a.skin}" />
        <!-- Face -->
        <ellipse cx="60" cy="53" rx="${isFemale ? "19" : "20"}" ry="${isFemale ? "22" : "23"}" fill="${a.skin}" />
        <!-- Ears -->
        <circle cx="40.5" cy="54" r="3.8" fill="${a.skin}" />
        <circle cx="79.5" cy="54" r="3.8" fill="${a.skin}" />
        ${femaleDetails}
        <!-- Front Hair -->
        ${renderFrontHair(a.hairStyle, a.hair)}
        <!-- Eyes & Warm Expression -->
        <circle cx="51.5" cy="52.5" r="2.1" fill="#1F2424" />
        <circle cx="68.5" cy="52.5" r="2.1" fill="#1F2424" />
        <path d="M53.5 63.5c3.5 3 9.5 3 13 0" fill="none" stroke="${isFemale ? "#7A3A3A" : "#5A3727"}" stroke-width="2" stroke-linecap="round" />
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
   2. Populate All Views from Centralized Data
   ========================================================================== */
function hydrateBrandName() {
  document.querySelectorAll("[data-brand-name]").forEach((el) => {
    el.textContent = SITE_CONFIG.name;
  });
}

function renderHome() {
  const pathwaysEl = document.getElementById("home-pathways");
  pathwaysEl.innerHTML = PERSONA_PATHWAYS.map(
    (p) => `
      <article class="card card-interactive pathway-card">
        <span class="tag">${escapeHtml(p.targetCategory)}</span>
        <h3>${escapeHtml(p.audience)}</h3>
        <p class="member-meta">${escapeHtml(p.goal)}</p>
        <a class="btn btn-subtle" href="#${p.targetView}" data-route="${p.targetView}">
          ${escapeHtml(p.cta)} →
        </a>
      </article>
    `
  ).join("");

  const homeVisionsEl = document.getElementById("home-visions");
  homeVisionsEl.innerHTML = VISIONS.map(
    (v) => `
      <article class="card vision-card">
        <span class="vision-num">Vision ${v.number}</span>
        <h3>${escapeHtml(v.title)}</h3>
        <p class="member-meta">${escapeHtml(v.summary)}</p>
        <div class="outcome-box">
          <strong>Expected Outcome</strong>
          ${escapeHtml(v.outcome)}
        </div>
      </article>
    `
  ).join("");
}

function renderVisionPage() {
  document.getElementById("vision-full-cards").innerHTML = VISIONS.map(
    (v) => `
      <article class="card vision-card">
        <span class="vision-num">Vision ${v.number}</span>
        <h3>${escapeHtml(v.title)}</h3>
        <p class="member-meta">${escapeHtml(v.summary)}</p>
        <div>
          <h4 style="font-size: 0.92rem; font-family: var(--font-sans); text-transform: uppercase; letter-spacing: 0.06em; color: var(--ink-muted); margin-block-end: 0.65rem;">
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
      <div class="card" style="flex-direction: row; align-items: baseline; gap: 1rem;">
        <span class="ledger-num" style="font-size: 1.25rem; flex-shrink: 0;">0${idx + 1}</span>
        <p class="member-meta" style="color: var(--ink-primary);">${escapeHtml(obj)}</p>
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
    (item) => `<li style="color: var(--ink-primary); font-size: 1rem;">${escapeHtml(item)}</li>`
  ).join("");
}

let activeProgrammeWing = "All";

function renderProgrammesPage() {
  document.getElementById("programmes-wings").innerHTML = FUNCTIONAL_WINGS.map(
    (w, i) => `
      <article class="card">
        <span class="tag">Wing 0${i + 1}</span>
        <h3>${escapeHtml(w.name)}</h3>
        <p class="member-meta">${escapeHtml(w.focus)}</p>
      </article>
    `
  ).join("");

  const wingFilterLabels = {
    "All": `All Programmes (${PROGRAMMES.length})`,
    "Public Health Education & Community Engagement": `Education & Community (${PROGRAMMES.filter((p) => p.wing === "Public Health Education & Community Engagement").length})`,
    "Research & Academic Collaboration": `Research & Academic (${PROGRAMMES.filter((p) => p.wing === "Research & Academic Collaboration").length})`,
    "Digital Public Health & Communication": `Digital & Communication (${PROGRAMMES.filter((p) => p.wing === "Digital Public Health & Communication").length})`
  };

  const wings = ["All", ...FUNCTIONAL_WINGS.map((w) => w.name)];
  const filterBar = document.getElementById("programme-filters");
  filterBar.innerHTML = wings
    .map(
      (wing) => `
      <button
        type="button"
        class="filter-btn"
        data-wing-filter="${escapeHtml(wing)}"
        aria-pressed="${wing === activeProgrammeWing ? "true" : "false"}"
      >
        ${escapeHtml(wingFilterLabels[wing] || wing)}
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
      <article class="card">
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
        ${escapeHtml(c === "All" ? `All ${THEMATIC_AREAS.length} Thematic Areas` : c)}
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
        <span class="tag tag-neutral">${escapeHtml(t.category)}</span>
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
  const badgeClass = member.group === "patrons" ? "tag tag-neutral" : "tag";
  return `
    <article class="card card-interactive member-card">
      <div class="member-top">
        ${renderAvatarMarkup(member, false)}
        <div class="member-identity">
          <span class="${badgeClass}">${escapeHtml(member.statusTag)}</span>
          <h3 style="margin-block-start: 0.35rem;">${escapeHtml(member.name)}</h3>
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
          View Profile
        </button>
      </div>
    </article>
  `;
}

function renderTeamPage() {
  const foundingCount = TEAM_MEMBERS.filter((m) => m.group === "founding").length;
  const coordinationCount = TEAM_MEMBERS.filter((m) => m.group === "coordination").length;
  const patronsCount = TEAM_MEMBERS.filter((m) => m.group === "patrons").length;

  const filters = [
    { key: "all", label: "All Teams & Wings" },
    { key: "founding", label: `Founding Team (${foundingCount})` },
    { key: "coordination", label: `Regional & Student Leads (${coordinationCount})` },
    { key: "patrons", label: `Proposed Patrons (${patronsCount})` },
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
      <article class="card">
        <span class="tag">${escapeHtml(w.leadStatus)} · 0${idx + 1}</span>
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
    <div style="display: flex; flex-wrap: wrap; align-items: center; gap: 1.2rem;">
      ${renderAvatarMarkup(member, true)}
      <div style="min-inline-size: 0; flex: 1;">
        <div class="member-role" style="font-size: 1rem;">${escapeHtml(member.role)}</div>
        <p class="member-meta" style="margin-block-start: 0.35rem;"><strong>${escapeHtml(member.credentials)}</strong></p>
        <p class="member-meta">${escapeHtml(member.affiliation)}</p>
        <p class="avatar-caption" style="margin-block-start: 0.35rem;">
          ${member.photoUrl ? "Official photograph" : "Illustrated avatar placeholder — official photograph will be updated."}
        </p>
      </div>
    </div>
    <p style="color: var(--ink-primary); line-height: 1.68;">${escapeHtml(member.bio)}</p>
    <div>
      <div style="font-size: 0.78rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.07em; color: var(--ink-muted); margin-block-end: 0.5rem;">
        Focus &amp; Domains
      </div>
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
        <th scope="row" class="roadmap-phase">${escapeHtml(r.phase)}</th>
        <td data-label="Timeline" class="roadmap-timeline" style="font-weight: 600;">${escapeHtml(r.timeline)}</td>
        <td data-label="Status"><span class="tag ${r.status === "Current Phase" ? "tag-accent" : "tag-neutral"}">${escapeHtml(r.status)}</span></td>
        <td data-label="Key Milestones" style="color: var(--ink-secondary);">${escapeHtml(r.milestones)}</td>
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
      <article class="card" style="padding: 1.15rem 1.3rem;">
        <div style="display: flex; align-items: baseline; justify-content: space-between; gap: 0.75rem;">
          <h3 style="font-size: 1.08rem;">${escapeHtml(cat.name)}</h3>
          <span class="tag tag-neutral">0${idx + 1}</span>
        </div>
        <p class="member-meta">${escapeHtml(cat.who)}</p>
      </article>
    `
  ).join("");

  const select = document.getElementById("member-category");
  if (select.options.length <= 1) {
    MEMBERSHIP_CATEGORIES.forEach((cat) => {
      const opt = document.createElement("option");
      opt.value = cat.name;
      opt.textContent = cat.name;
      select.appendChild(opt);
    });
  }
}

/* ==========================================================================
   5. Client-Side View Router (Single Active H1, Dynamic Title, Safe Scroll)
   ========================================================================== */
const VALID_ROUTES = ["home", "vision", "programmes", "themes", "team", "governance", "join"];
const ROUTE_TITLES = {
  home: `${SITE_CONFIG.name} — A Youth-Led Public Health Collective | Kerala`,
  vision: `Vision & Mandate — ${SITE_CONFIG.name}`,
  programmes: `Programmes & Flagships — ${SITE_CONFIG.name}`,
  themes: `Thematic Areas — ${SITE_CONFIG.name}`,
  team: `The Team — ${SITE_CONFIG.name}`,
  governance: `Implementation Roadmap & M&E — ${SITE_CONFIG.name}`,
  join: `Join ${SITE_CONFIG.name} — Open Membership`
};

function navigateTo(route, options = { updateHash: true, focusMain: false }) {
  const target = VALID_ROUTES.includes(route) ? route : "home";
  document.title = ROUTE_TITLES[target] || ROUTE_TITLES.home;

  document.querySelectorAll(".view-panel").forEach((panel) => {
    const isMatch = panel.getAttribute("data-view") === target;
    panel.hidden = !isMatch;
    panel.classList.toggle("is-active", isMatch);
  });

  document.querySelectorAll("#site-menu a[data-route], .footer-links a[data-route]").forEach((link) => {
    if (link.getAttribute("data-route") === target) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }
  });

  // Close mobile popover menu if open (native or fallback)
  const menu = document.getElementById("site-menu");
  const toggleBtn = document.getElementById("menu-toggle");
  if (menu.hasAttribute("popover")) {
    if (typeof menu.hidePopover === "function" && menu.matches(":popover-open")) {
      try {
        menu.hidePopover();
      } catch {
        // ignore
      }
    }
    menu.classList.remove(":popover-open");
    if (toggleBtn) toggleBtn.setAttribute("aria-expanded", "false");
  }

  if (options.updateHash && window.location.hash !== `#${target}`) {
    history.pushState(null, "", `#${target}`);
  }

  // Instant scroll to top safe across iOS Safari, Android Chrome, Firefox, Edge
  const prevBehavior = document.documentElement.style.scrollBehavior;
  document.documentElement.style.scrollBehavior = "auto";
  window.scrollTo(0, 0);
  document.documentElement.style.scrollBehavior = prevBehavior;

  if (options.focusMain) {
    document.getElementById("main-content").focus({ preventScroll: true });
  }
}

/* ==========================================================================
   6. Modern Web Guidance: Responsive Popover Navbar Measurement
   ========================================================================== */
function initResponsiveNavbar() {
  const header = document.getElementById("site-header");
  const inner = document.getElementById("header-inner");
  const menu = document.getElementById("site-menu");
  const toggleBtn = document.getElementById("menu-toggle");

  let lastMeasuredWidth = 0;

  const updateNavLayout = () => {
    const currentWidth = header.clientWidth;
    const isWideNow = header.classList.contains("is-wide");

    // Avoid thrashing when already collapsed and shrinking
    if (!isWideNow && currentWidth <= lastMeasuredWidth && lastMeasuredWidth !== 0) {
      lastMeasuredWidth = currentWidth;
      return;
    }
    lastMeasuredWidth = currentWidth;

    const wasPopoverOpen =
      menu.hasAttribute("popover") &&
      ((typeof menu.matches === "function" && menu.matches(":popover-open")) ||
        menu.classList.contains(":popover-open"));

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
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(updateNavLayout);
  }
  updateNavLayout();

  // Keep aria-expanded synced on native popover toggle
  menu.addEventListener("toggle", (e) => {
    if (toggleBtn) toggleBtn.setAttribute("aria-expanded", e.newState === "open" ? "true" : "false");
  });

  // Lightweight fallback for older iOS Safari (< 17) / Android WebView lacking native Popover API
  if (!Object.hasOwn(HTMLElement.prototype, "popover")) {
    if (toggleBtn) toggleBtn.setAttribute("aria-expanded", "false");
    toggleBtn.addEventListener("click", () => {
      const open = menu.classList.toggle(":popover-open");
      toggleBtn.setAttribute("aria-expanded", open ? "true" : "false");
    });
    document.addEventListener("click", (e) => {
      if (!menu.classList.contains(":popover-open")) return;
      if (!menu.contains(e.target) && !toggleBtn.contains(e.target)) {
        menu.classList.remove(":popover-open");
        toggleBtn.setAttribute("aria-expanded", "false");
      }
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && menu.classList.contains(":popover-open")) {
        menu.classList.remove(":popover-open");
        toggleBtn.setAttribute("aria-expanded", "false");
        toggleBtn.focus();
      }
    });
  }
}

/* ==========================================================================
   7. Modern Web Guidance: Dialog Light-Dismiss Fallback & ReturnValue Cleanup
   ========================================================================== */
function initDialogs() {
  const dialog = document.getElementById("member-dialog");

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

/* ==========================================================================
   8. Modern Web Guidance: Post-Interaction Form Validation + ARIA Sync
   ========================================================================== */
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

  // Single polite live region for post-interaction validation announcements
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
    if (el.validity.valid) {
      el.classList.remove("user-invalid-fallback");
    }
    const invalid = supportsUserInvalid
      ? el.matches(":user-invalid") || (el.classList.contains("user-invalid-fallback") && !el.validity.valid)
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
      e.preventDefault();
      e.target.classList.add("user-invalid-fallback");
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
      const invalidFields = [...form.querySelectorAll("input, select, textarea")].filter(
        (el) => !el.validity.valid
      );
      invalidFields.forEach((el) => {
        el.classList.add("user-invalid-fallback");
        el.setAttribute("aria-invalid", "true");
        linkError(el, true);
        flagged.add(el);
      });
      const firstInvalid = invalidFields[0];
      if (firstInvalid) {
        announceError(firstInvalid);
        firstInvalid.focus();
      }
      return;
    }

    const fd = new FormData(form);
    const name = fd.get("fullName");
    const category = fd.get("category");
    const wing = fd.get("wing");

    successDetail.textContent = `Thank you, ${name}. Your expression of interest under the ${category} pathway (${wing}) has been validated locally. Connect a backend form endpoint or Google Cloud Firestore when ready to accept live submissions.`;
    form.reset();
    successBox.hidden = false;
    successBox.focus();
  });
}

/* ==========================================================================
   9. Global Event Wiring & Initialization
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

  const syncRouteFromHash = () => {
    const route = window.location.hash.replace("#", "") || "home";
    navigateTo(route, { updateHash: false, focusMain: false });
  };
  window.addEventListener("hashchange", syncRouteFromHash);
  window.addEventListener("popstate", syncRouteFromHash);
}

function initHeroMotion() {
  const stage = document.getElementById("hero-stage");
  const motif = document.getElementById("hero-health-motif");
  if (!stage || !motif) return;
  if (
    window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
    !window.matchMedia("(hover: hover)").matches
  ) {
    return;
  }

  stage.addEventListener("pointermove", (e) => {
    const rect = stage.getBoundingClientRect();
    const rx = (e.clientX - rect.left) / rect.width - 0.5;
    const ry = (e.clientY - rect.top) / rect.height - 0.5;
    motif.style.transform = `translate(calc(-50% + ${rx * 14}px), calc(-50% + ${ry * 10}px))`;
  });

  stage.addEventListener("pointerleave", () => {
    motif.style.transform = "translate(-50%, -50%)";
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
  initResponsiveNavbar();
  initDialogs();
  initAccessibleForm();
  initHeroMotion();
  bindEvents();

  const initialRoute = window.location.hash.replace("#", "") || "home";
  navigateTo(initialRoute, { updateHash: false, focusMain: false });
}

init();
