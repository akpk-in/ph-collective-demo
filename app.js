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
  ME_INDICATORS,
  FUNDING_STREAMS,
  MEMBERSHIP_CATEGORIES,
  LONG_TERM_ASPIRATIONS
} from "./data.js?v=nk21";

function announceFilterStatus(message) {
  const el = document.getElementById("filter-announcer");
  if (!el) return;
  el.textContent = "";
  requestAnimationFrame(() => {
    el.textContent = message;
  });
}

/* ==========================================================================
   0. Uniform 1.5px Stroke Architectural Public Health Icon Set
   ========================================================================== */
const ICON_PATHS = {
  "wing-education": '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
  "wing-research": '<path d="M6 18h8"/><path d="M3 22h18"/><path d="M14 22a7 7 0 1 0 0-14h-1"/><path d="M9 14h2"/><path d="M9 12a2 2 0 0 1-2-2V6h6v4a2 2 0 0 1-2 2Z"/><path d="M12 6V3a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v3"/>',
  "wing-digital": '<rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8"/><path d="M12 17v4"/><path d="M7 10h2l1.5-3 2 6 1.5-3H17"/>',
  "one-health": '<circle cx="12" cy="12" r="9"/><path d="M12 3a14 14 0 0 0 0 18"/><path d="M12 3a14 14 0 0 1 0 18"/><path d="M3.6 9h16.8"/><path d="M3.6 15h16.8"/>',
  "communicable-diseases": '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M12 8v8"/><path d="M8 12h8"/>',
  "ncds": '<path d="M22 12h-4l-3 9L9 3l-3 9H2"/>',
  "mental-adolescent": '<path d="M12 2a7 7 0 0 0-4 12.7V17a2 2 0 0 0 2 2h4a2 2 0 0 0 2-2v-2.3A7 7 0 0 0 12 2z"/><path d="M9 22h6"/>',
  "women-child": '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>',
  "occupational-health": '<path d="M2 18a1 1 0 0 0 1 1h18a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1H3a1 1 0 0 0-1 1v2z"/><path d="M10 10V5a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v5"/><path d="M4 15v-3a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v3"/>',
  "digital-ph": '<circle cx="12" cy="12" r="2"/><path d="M16.24 7.76a6 6 0 0 1 0 8.49"/><path d="M7.76 16.24a6 6 0 0 1 0-8.49"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/><path d="M4.93 19.07a10 10 0 0 1 0-14.14"/>',
  "sdoh": '<path d="M12 3v18"/><path d="M5 7h14"/><path d="m3 14 3-7 3 7a3 3 0 0 1-6 0Z"/><path d="m15 14 3-7 3 7a3 3 0 0 1-6 0Z"/>',
  "health-systems": '<path d="M3 21h18"/><path d="M5 21V7l7-4 7 4v14"/><path d="M9 21v-4h6v4"/><path d="M12 8v4"/><path d="M10 10h4"/>'
};

function renderIconMark(key) {
  const path = ICON_PATHS[key] || '<circle cx="12" cy="12" r="8"/>';
  return `<span class="icon-mark" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">${path}</svg></span>`;
}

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
    const thumbUrl =
      !large && /\.jpg$/i.test(member.photoUrl)
        ? member.photoUrl.replace(/\.jpg$/i, "-thumb.jpg")
        : member.photoUrl;
    return `
      <div class="${frameClass}">
        <img
          src="${escapeHtml(thumbUrl)}"
          alt="Portrait of ${escapeHtml(member.name)}"
          width="${large ? "240" : "120"}"
          height="${large ? "300" : "150"}"
          loading="lazy"
          decoding="async"
        />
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
  const byId = new Map(TEAM_MEMBERS.map((m) => [m.id, m]));

  const ecgPillars = [
    {
      slot: "meera",
      key: "edu",
      title: "Education",
      subtitle: "Health literacy",
      route: "programmes",
      wing: "All",
      scroll: "prog-ph-education",
      icon: `
        <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
          <path d="M9 14.5C13.5 12.5 19.5 12.5 24 15.5C28.5 12.5 34.5 12.5 39 14.5V34.5C34.5 32.5 28.5 32.5 24 35.5C19.5 32.5 13.5 32.5 9 34.5V14.5Z" stroke="#0369A1" stroke-width="2.4" stroke-linejoin="round"/>
          <path d="M24 15.5V35.5" stroke="#0EA5E9" stroke-width="2.4" stroke-linecap="round"/>
          <path d="M14 20.5H19.5M14 25.5H19.5M28.5 20.5H34M28.5 25.5H34" stroke="#0369A1" stroke-width="2" stroke-linecap="round"/>
        </svg>
      `
    },
    {
      slot: "karthika",
      key: "comm",
      title: "Community",
      subtitle: "Collective action",
      route: "programmes",
      wing: "All",
      scroll: "prog-community-engagement",
      icon: `
        <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
          <circle cx="24" cy="15.5" r="4.8" stroke="#0369A1" stroke-width="2.4"/>
          <path d="M15.5 34C15.5 29.2 19.3 25.5 24 25.5C28.7 25.5 32.5 29.2 32.5 34" stroke="#0369A1" stroke-width="2.4" stroke-linecap="round"/>
          <circle cx="12.5" cy="19.5" r="3.4" stroke="#0EA5E9" stroke-width="2.2"/>
          <path d="M7.5 33.5C7.5 30 9.7 27.3 12.8 27.3" stroke="#0EA5E9" stroke-width="2.2" stroke-linecap="round"/>
          <circle cx="35.5" cy="19.5" r="3.4" stroke="#0EA5E9" stroke-width="2.2"/>
          <path d="M40.5 33.5C40.5 30 38.3 27.3 35.2 27.3" stroke="#0EA5E9" stroke-width="2.2" stroke-linecap="round"/>
          <path d="M24 31V37M21 34H27" stroke="#0EA5E9" stroke-width="2.4" stroke-linecap="round"/>
        </svg>
      `
    },
    {
      slot: "zajil",
      key: "res",
      title: "Research",
      subtitle: "Field evidence",
      route: "programmes",
      wing: "All",
      scroll: "prog-research-collab",
      icon: `
        <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
          <path d="M21 10H27V21.5C27 22.6 26.1 23.5 25 23.5H23C21.9 23.5 21 22.6 21 21.5V10Z" stroke="#0369A1" stroke-width="2.4" stroke-linejoin="round"/>
          <path d="M18 10H30" stroke="#0369A1" stroke-width="2.4" stroke-linecap="round"/>
          <path d="M27 16.5C32.2 17.6 36 22.1 36 27.5C36 33.3 31.3 38 25.5 38H14" stroke="#0369A1" stroke-width="2.4" stroke-linecap="round"/>
          <path d="M15 29H27" stroke="#0EA5E9" stroke-width="2.4" stroke-linecap="round"/>
          <path d="M11 38H37" stroke="#0369A1" stroke-width="2.4" stroke-linecap="round"/>
        </svg>
      `
    },
    {
      slot: "avani",
      key: "one",
      title: "One Health",
      subtitle: "People & planet",
      route: "themes",
      wing: "",
      scroll: "",
      icon: `
        <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
          <circle cx="24" cy="24" r="14" stroke="#0369A1" stroke-width="2.4"/>
          <ellipse cx="24" cy="24" rx="6.5" ry="14" stroke="#0EA5E9" stroke-width="2"/>
          <path d="M11 24H37" stroke="#0EA5E9" stroke-width="2"/>
          <path d="M13.5 16.5H34.5M13.5 31.5H34.5" stroke="#0369A1" stroke-width="1.8" stroke-opacity="0.7"/>
        </svg>
      `
    }
  ];

  const ecgEl = document.getElementById("home-ecg-portraits");
  if (ecgEl) {
    ecgEl.innerHTML = ecgPillars
      .map((item, idx) => `
          <a
            href="#${item.route}"
            class="ecg-node ecg-node-${item.slot} ecg-node-pillar"
            style="--pillar-idx: ${idx};"
            data-route="${item.route}"
            ${item.wing ? `data-wing="${escapeHtml(item.wing)}"` : ""}
            ${item.scroll ? `data-scroll="${escapeHtml(item.scroll)}"` : ""}
            aria-label="${escapeHtml(item.title)} — ${escapeHtml(item.subtitle)}"
          >
            <span class="ecg-node-avatar ecg-node-icon">${item.icon}</span>
            <span class="ecg-node-caption">
              <span class="ecg-node-name" data-i18n="pillar.${item.key}.title">${escapeHtml(item.title)}</span>
              <span class="ecg-node-role" data-i18n="pillar.${item.key}.sub">${escapeHtml(item.subtitle)}</span>
            </span>
            <span class="ecg-node-chevron" aria-hidden="true">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
            </span>
          </a>
        `)
      .join("");
  }

  const motionToggle = document.getElementById("ecg-motion-toggle");
  const homeView = document.getElementById("view-home");
  if (motionToggle && homeView && !motionToggle.dataset.bound) {
    motionToggle.dataset.bound = "true";
    motionToggle.addEventListener("click", () => {
      const paused = homeView.classList.toggle("is-motion-paused");
      document.body.classList.toggle("is-motion-paused", paused);
      syncPulseToggleLabel();
    });
  }

  const miniOrder = [
    { id: "dr-karthika-k", shortRole: "Co-founder", shortAffil: "GMC, Thiruvananthapuram" },
    { id: "dr-zajil-nizar", shortRole: "Co-founder", shortAffil: "GMC, Thiruvananthapuram" },
    { id: "dr-avani-unni", shortRole: "Co-founder", shortAffil: "General practitioner" },
    { id: "dr-meera-raman", shortRole: "Coordinator", shortAffil: "Amrita Institute, Kochi" }
  ];

  const miniEl = document.getElementById("home-team-mini");
  if (miniEl) {
    miniEl.innerHTML = miniOrder
      .map((item) => {
        const m = byId.get(item.id);
        if (!m) return "";
        return `
          <button
            type="button"
            class="home-team-mini-card"
            data-member-id="${escapeHtml(m.id)}"
            aria-label="View profile of ${escapeHtml(m.name)}"
          >
            <span class="home-team-mini-avatar">${renderAvatarMarkup(m)}</span>
            <span class="home-team-mini-info">
              <span class="home-team-mini-name">${escapeHtml(m.name)}</span>
              <span class="home-team-mini-role">${escapeHtml(item.shortRole)}</span>
              <span class="home-team-mini-affil">${escapeHtml(item.shortAffil)}</span>
            </span>
          </button>
        `;
      })
      .join("");
  }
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
      <div class="editorial-item editorial-item-row">
        <span class="editorial-index">0${idx + 1}</span>
        <p class="member-meta" style="color: var(--ink-primary);">${escapeHtml(obj)}</p>
      </div>
    `
  ).join("");

  document.getElementById("principles-grid").innerHTML = GUIDING_PRINCIPLES.map(
    (p, idx) => `
      <article class="editorial-item">
        <span class="editorial-index">0${idx + 1}</span>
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
        <div class="wing-head">
          <span class="tag">Wing 0${i + 1}</span>
          ${renderIconMark(w.id)}
        </div>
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
      <article class="card" id="prog-${escapeHtml(p.id)}">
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
      (t, idx) => `
      <article class="editorial-item">
        <div class="editorial-item-head">
          ${renderIconMark(t.id)}
          <span class="editorial-index">0${idx + 1}</span>
        </div>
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
        <span class="avatar-caption">${member.photoUrl ? "Official portrait" : "Editorial avatar"}</span>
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
  const patrons = TEAM_MEMBERS.filter((m) => m.group === "patrons");

  const filters = [
    { key: "all", label: "All Teams & Wings" },
    { key: "founding", label: `Founding Team (${foundingCount})` },
    { key: "coordination", label: `Regional Leads (${coordinationCount})` },
    ...(patrons.length > 0 ? [{ key: "patrons", label: `Patrons (${patrons.length})` }] : []),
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

  document.getElementById("team-wings").innerHTML = FUNCTIONAL_WINGS.map(
    (w, idx) => `
      <article class="card">
        <div class="wing-head">
          <span class="tag">${escapeHtml(w.leadStatus)} · 0${idx + 1}</span>
          ${renderIconMark(w.id)}
        </div>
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
          ${member.photoUrl ? "Official photograph" : "Editorial avatar"}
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
   4. Governance, M&E & Membership
   ========================================================================== */
function renderGovernancePage() {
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

function syncMembershipSelection(selectedCategory) {
  document.querySelectorAll("[data-select-category]").forEach((btn) => {
    const isMatch = btn.getAttribute("data-select-category") === selectedCategory;
    btn.classList.toggle("is-selected", isMatch);
    btn.setAttribute("aria-pressed", isMatch ? "true" : "false");
    const pill = btn.querySelector(".membership-row-pill");
    if (pill) {
      pill.textContent = isMatch ? "Selected" : `0${Number(btn.getAttribute("data-cat-index")) + 1} · Select`;
    }
  });
}

function renderJoinPage() {
  const select = document.getElementById("member-category");
  if (select.options.length <= 1) {
    MEMBERSHIP_CATEGORIES.forEach((cat) => {
      const opt = document.createElement("option");
      opt.value = cat.name;
      opt.textContent = cat.name;
      select.appendChild(opt);
    });
  }

  document.getElementById("membership-list").innerHTML = MEMBERSHIP_CATEGORIES.map(
    (cat, idx) => `
      <button
        type="button"
        class="membership-row"
        data-select-category="${escapeHtml(cat.name)}"
        data-cat-index="${idx}"
        aria-pressed="false"
      >
        <div class="membership-row-top">
          <span class="membership-row-title">${escapeHtml(cat.name)}</span>
          <span class="membership-row-pill">0${idx + 1} · Select</span>
        </div>
        <span class="member-meta">${escapeHtml(cat.who)}</span>
      </button>
    `
  ).join("");

  syncMembershipSelection(select.value);
}

function syncContactTopicSelection(selectedTopic) {
  document.querySelectorAll("[data-select-topic]").forEach((btn) => {
    const isMatch = btn.getAttribute("data-select-topic") === selectedTopic;
    btn.classList.toggle("is-selected", isMatch);
    btn.setAttribute("aria-pressed", isMatch ? "true" : "false");
    const pill = btn.querySelector(".membership-row-pill");
    if (pill) {
      pill.textContent = isMatch ? "Selected" : `0${Number(btn.getAttribute("data-topic-index")) + 1} · Select`;
    }
  });
}

function setJoinTab(tab, updateHash = false) {
  const isContact = tab === "contact";
  const tabJoin = document.getElementById("tab-join");
  const tabContact = document.getElementById("tab-contact");
  const panelJoin = document.getElementById("panel-join");
  const panelContact = document.getElementById("panel-contact");

  if (tabJoin) {
    tabJoin.setAttribute("aria-selected", String(!isContact));
    tabJoin.setAttribute("tabindex", !isContact ? "0" : "-1");
  }
  if (tabContact) {
    tabContact.setAttribute("aria-selected", String(isContact));
    tabContact.setAttribute("tabindex", isContact ? "0" : "-1");
  }
  if (panelJoin) panelJoin.hidden = isContact;
  if (panelContact) panelContact.hidden = !isContact;

  const activeRoute = isContact ? "contact" : "join";
  document.title = ROUTE_TITLES[activeRoute] || ROUTE_TITLES.join;

  document.querySelectorAll("#site-menu a[data-route], .footer-links a[data-route]").forEach((link) => {
    const r = link.getAttribute("data-route");
    if (r === activeRoute) link.setAttribute("aria-current", "page");
    else if (r === "join" || r === "contact") link.removeAttribute("aria-current");
  });

  if (updateHash && window.location.hash !== `#${activeRoute}`) {
    history.pushState(null, "", `#${activeRoute}`);
  }
}

/* ==========================================================================
   5. Client-Side View Router (View Transitions API, Single Active H1, Title)
   ========================================================================== */
const VALID_ROUTES = ["home", "vision", "programmes", "themes", "team", "governance", "join", "contact"];
const ROUTE_TITLES = {
  home: `${SITE_CONFIG.name} — All for Health | Kerala`,
  vision: `About & Vision — ${SITE_CONFIG.name}`,
  programmes: `Programmes & Activities — ${SITE_CONFIG.name}`,
  themes: `Health Themes — ${SITE_CONFIG.name}`,
  team: `The Team — ${SITE_CONFIG.name}`,
  governance: `Governance, M&E & Funding — ${SITE_CONFIG.name}`,
  join: `Join ${SITE_CONFIG.name} — Open Membership`,
  contact: `Contact ${SITE_CONFIG.name} — General Inquiries`
};

function navigateTo(route, options = { updateHash: true, focusMain: false }) {
  const target = VALID_ROUTES.includes(route) ? route : "home";
  const panelTarget = target === "contact" ? "join" : target;
  const currentActive = document.querySelector(".view-panel.is-active")?.getAttribute("data-view");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const commitRoute = () => {
    document.title = ROUTE_TITLES[target] || ROUTE_TITLES.home;

    document.querySelectorAll(".view-panel").forEach((panel) => {
      const isMatch = panel.getAttribute("data-view") === panelTarget;
      panel.hidden = !isMatch;
      panel.classList.toggle("is-active", isMatch);
    });

    if (panelTarget === "join") {
      setJoinTab(target === "contact" ? "contact" : "join", false);
    }

    const brandLink = document.querySelector(".site-brand[data-route='home']");
    if (brandLink) {
      if (target === "home") brandLink.setAttribute("aria-current", "page");
      else brandLink.removeAttribute("aria-current");
    }

    document.querySelectorAll("#site-menu a[data-route]").forEach((link) => {
      const r = link.getAttribute("data-route");
      if (r === target) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
    });

    document.querySelectorAll(".footer-links a[data-route]").forEach((link) => {
      if (link.getAttribute("data-route") === target) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  };

  if (
    currentActive &&
    currentActive !== panelTarget &&
    !reducedMotion &&
    typeof document.startViewTransition === "function"
  ) {
    document.startViewTransition(commitRoute);
  } else {
    commitRoute();
  }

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
let remeasureNavbar = null;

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

  remeasureNavbar = () => {
    lastMeasuredWidth = 0;
    updateNavLayout();
  };

  if ("ResizeObserver" in window) {
    const ro = new ResizeObserver(updateNavLayout);
    ro.observe(header);
    ro.observe(menu);
  } else {
    window.addEventListener("resize", updateNavLayout);
  }
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(remeasureNavbar);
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
   8. Modern Web Guidance: Post-Interaction Form Validation + Live Delivery
   ========================================================================== */
async function deliverViaFormSubmit(recipient, payload) {
  if (!recipient) return { ok: false, message: "" };
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 8000);
  try {
    const res = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(recipient)}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json"
      },
      body: JSON.stringify(payload),
      signal: controller.signal
    });
    clearTimeout(timer);
    let body = {};
    try {
      body = await res.json();
    } catch {
      body = {};
    }
    const accepted = res.ok && String(body.success ?? "true").toLowerCase() !== "false";
    return { ok: accepted, message: typeof body.message === "string" ? body.message : "" };
  } catch {
    clearTimeout(timer);
    return { ok: false, message: "" };
  }
}

function initAccessibleForm() {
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

  const attachValidation = (form, successBox, onResetExtra) => {
    const dirtyState = new WeakMap();
    const flagged = new WeakSet();
    const announced = new WeakSet();

    const syncAria = (el, announce = false) => {
      if (!el.matches?.("input, select, textarea") || el.name === "_honey") return;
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
      if (el.name !== "_honey") el.setAttribute("aria-invalid", "false");
    });

    if (!supportsUserInvalid) {
      const updateFallback = (el) => {
        if (el.name === "_honey") return;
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
      successBox.classList.remove("is-error");
      successBox.setAttribute("role", "status");
      setTimeout(() => {
        [...form.elements].forEach((el) => {
          dirtyState.delete(el);
          el.classList.remove("user-invalid-fallback", "user-valid-fallback");
          syncAria(el);
        });
        if (onResetExtra) onResetExtra();
      });
    });

    return () => {
      if (form.checkValidity()) return true;
      const invalidFields = [...form.querySelectorAll("input, select, textarea")].filter(
        (el) => el.name !== "_honey" && !el.validity.valid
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
      return false;
    };
  };

  const wireCopyButton = (btn, getText, defaultLabel) => {
    if (!btn) return;
    btn.addEventListener("click", async () => {
      const text = getText();
      if (!text) return;
      try {
        await navigator.clipboard.writeText(text);
        btn.textContent = "Copied ✓";
        setTimeout(() => {
          btn.textContent = defaultLabel;
        }, 2500);
      } catch {
        btn.textContent = "Select & Copy Above";
      }
    });
  };

  const buildFallbackMessage = (serverMsg, copyLabel) => {
    if (serverMsg && /activat/i.test(serverMsg)) {
      return `Form delivery is awaiting email activation by our coordination desk. Your answers are still saved in the form above — please try sending again shortly, or use "${copyLabel}" below to keep a copy.`;
    }
    return `We could not reach the delivery service right now. Your answers are still saved in the form above — please check your connection and try sending again, or use "${copyLabel}" below.`;
  };

  /* --- A. Membership Expression of Interest Form (#join-form) --- */
  const joinForm = document.getElementById("join-form");
  const joinSuccess = document.getElementById("join-success");
  const joinTitle = document.getElementById("join-success-title");
  const joinDetail = document.getElementById("join-success-detail");
  const joinSubmitBtn = document.getElementById("join-submit-btn");

  if (joinForm && joinSuccess) {
    const validateJoin = attachValidation(joinForm, joinSuccess, () => syncMembershipSelection(""));
    const categorySelect = document.getElementById("member-category");
    if (categorySelect) {
      categorySelect.addEventListener("change", () => syncMembershipSelection(categorySelect.value));
    }

    let lastJoinSummary = "";
    wireCopyButton(document.getElementById("copy-submission-btn"), () => lastJoinSummary, "Copy Summary");

    joinForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (!validateJoin()) return;

      const fd = new FormData(joinForm);
      if (String(fd.get("_honey") || "").trim()) return;

      const name = String(fd.get("fullName") || "").trim();
      const email = String(fd.get("email") || "").trim();
      const category = String(fd.get("category") || "").trim();
      const institution = String(fd.get("institution") || "").trim();
      const wing = String(fd.get("wing") || "").trim();
      const note = String(fd.get("note") || "").trim();
      const recipient = SITE_CONFIG.contactEmail || "";
      const refCode = `KPHC-${new Date().getFullYear()}-${String(Math.floor(1000 + Math.random() * 9000))}`;

      lastJoinSummary = [
        `${SITE_CONFIG.name} — Expression of Interest (${refCode})`,
        `Name: ${name}`,
        `Email: ${email}`,
        `Membership Pathway: ${category}`,
        `Institution / Affiliation: ${institution}`,
        `Preferred Functional Wing: ${wing}`,
        `Contribution Note: ${note}`
      ].join("\n");

      const subjectStr = `${SITE_CONFIG.name} Expression of Interest — ${category} (${refCode})`;

      if (joinSubmitBtn) {
        joinSubmitBtn.disabled = true;
        joinSubmitBtn.setAttribute("aria-busy", "true");
        joinSubmitBtn.textContent = "Submitting...";
      }

      const result = await deliverViaFormSubmit(recipient, {
        _subject: subjectStr,
        _template: "table",
        _captcha: "false",
        Reference: refCode,
        Name: name,
        Email: email,
        "Membership Pathway": category,
        "Institution / Affiliation": institution,
        "Preferred Functional Wing": wing,
        "Contribution Note": note
      });

      if (joinSubmitBtn) {
        joinSubmitBtn.disabled = false;
        joinSubmitBtn.removeAttribute("aria-busy");
        joinSubmitBtn.textContent = "Submit Expression of Interest";
      }

      const refEl = document.getElementById("join-success-ref");
      joinSuccess.classList.toggle("is-error", !result.ok);
      joinSuccess.setAttribute("role", result.ok ? "status" : "alert");

      if (result.ok) {
        if (refEl) refEl.textContent = `Sent · ${refCode}`;
        if (joinTitle) joinTitle.textContent = "Expression of Interest Sent";
        joinDetail.textContent = `Thank you, ${name}. Your expression of interest under the ${category} pathway (${wing}) has been delivered to our Founding Team. We typically reply within 2–5 working days.`;
        joinForm.reset();
      } else {
        if (refEl) refEl.textContent = `Not Sent · ${refCode}`;
        if (joinTitle) joinTitle.textContent = "Could not send right now — your answers are still saved above";
        joinDetail.textContent = buildFallbackMessage(result.message, "Copy Summary");
      }

      joinSuccess.hidden = false;
      joinSuccess.focus();
    });
  }

  /* --- B. General Contact Form (#contact-form) --- */
  const contactForm = document.getElementById("contact-form");
  const contactSuccess = document.getElementById("contact-success");
  const contactTitle = document.getElementById("contact-success-title");
  const contactDetail = document.getElementById("contact-success-detail");
  const contactSubmitBtn = document.getElementById("contact-submit-btn");

  if (contactForm && contactSuccess) {
    const validateContact = attachValidation(contactForm, contactSuccess, () => syncContactTopicSelection(""));
    const topicSelect = document.getElementById("contact-topic");
    if (topicSelect) {
      topicSelect.addEventListener("change", () => syncContactTopicSelection(topicSelect.value));
    }

    let lastContactSummary = "";
    wireCopyButton(document.getElementById("contact-copy-btn"), () => lastContactSummary, "Copy Message");

    contactForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (!validateContact()) return;

      const fd = new FormData(contactForm);
      if (String(fd.get("_honey") || "").trim()) return;

      const name = String(fd.get("name") || "").trim();
      const email = String(fd.get("email") || "").trim();
      const topic = String(fd.get("topic") || "").trim();
      const message = String(fd.get("message") || "").trim();
      const recipient = SITE_CONFIG.contactEmail || "";
      const refCode = `KPHC-MSG-${String(Math.floor(1000 + Math.random() * 9000))}`;

      lastContactSummary = [
        `${SITE_CONFIG.name} — General Inquiry (${refCode})`,
        `Name: ${name}`,
        `Email: ${email}`,
        `Topic: ${topic}`,
        `Message: ${message}`
      ].join("\n");

      const subjectStr = `${SITE_CONFIG.name} Inquiry — ${topic} (${refCode})`;

      if (contactSubmitBtn) {
        contactSubmitBtn.disabled = true;
        contactSubmitBtn.setAttribute("aria-busy", "true");
        contactSubmitBtn.textContent = "Sending...";
      }

      const result = await deliverViaFormSubmit(recipient, {
        _subject: subjectStr,
        _template: "table",
        _captcha: "false",
        Reference: refCode,
        Name: name,
        Email: email,
        Topic: topic,
        Message: message
      });

      if (contactSubmitBtn) {
        contactSubmitBtn.disabled = false;
        contactSubmitBtn.removeAttribute("aria-busy");
        contactSubmitBtn.textContent = "Send Message";
      }

      const refEl = document.getElementById("contact-success-ref");
      contactSuccess.classList.toggle("is-error", !result.ok);
      contactSuccess.setAttribute("role", result.ok ? "status" : "alert");

      if (result.ok) {
        if (refEl) refEl.textContent = `Sent · ${refCode}`;
        if (contactTitle) contactTitle.textContent = `Message Sent to ${SITE_CONFIG.name}`;
        contactDetail.textContent = `Thank you, ${name}. Your "${topic}" inquiry has been delivered to our Founding Team. We typically respond within 2–5 working days.`;
        contactForm.reset();
      } else {
        if (refEl) refEl.textContent = `Not Sent · ${refCode}`;
        if (contactTitle) contactTitle.textContent = "Could not send right now — your message is still saved above";
        contactDetail.textContent = buildFallbackMessage(result.message, "Copy Message");
      }

      contactSuccess.hidden = false;
      contactSuccess.focus();
    });
  }

  /* --- C. Homepage Join Form (#home-join-form) --- */
  const homeForm = document.getElementById("home-join-form");
  const homeSuccess = document.getElementById("home-join-success");
  const homeTitle = document.getElementById("home-join-success-title");
  const homeDetail = document.getElementById("home-join-success-detail");
  const homeSubmitBtn = document.getElementById("home-submit-btn");

  if (homeForm && homeSuccess) {
    const validateHome = attachValidation(homeForm, homeSuccess);
    let lastHomeSummary = "";
    wireCopyButton(document.getElementById("home-copy-btn"), () => lastHomeSummary, "Copy Summary");

    homeForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (!validateHome()) return;

      const fd = new FormData(homeForm);
      if (String(fd.get("_honey") || "").trim()) return;

      const name = String(fd.get("fullName") || "").trim();
      const email = String(fd.get("email") || "").trim();
      const role = String(fd.get("role") || "").trim();
      const district = String(fd.get("district") || "").trim();
      const college = String(fd.get("college") || "").trim() || "Not specified";
      const recipient = SITE_CONFIG.contactEmail || "";
      const refCode = `KPHC-${new Date().getFullYear()}-${String(Math.floor(1000 + Math.random() * 9000))}`;

      lastHomeSummary = [
        `${SITE_CONFIG.name} — Join Request (${refCode})`,
        `Full name: ${name}`,
        `Email: ${email}`,
        `Role: ${role}`,
        `District: ${district}`,
        `College or organisation: ${college}`
      ].join("\n");

      const subjectStr = `${SITE_CONFIG.name} — New ${role} (${district}) [${refCode}]`;

      if (homeSubmitBtn) {
        homeSubmitBtn.disabled = true;
        homeSubmitBtn.setAttribute("aria-busy", "true");
        homeSubmitBtn.textContent = "Sending...";
      }

      const result = await deliverViaFormSubmit(recipient, {
        _subject: subjectStr,
        _template: "table",
        _captcha: "false",
        Reference: refCode,
        "Full Name": name,
        Email: email,
        Role: role,
        District: district,
        "College / Organisation": college
      });

      if (homeSubmitBtn) {
        homeSubmitBtn.disabled = false;
        homeSubmitBtn.removeAttribute("aria-busy");
        homeSubmitBtn.textContent = "Send my details";
      }

      const refEl = document.getElementById("home-join-ref");
      homeSuccess.classList.toggle("is-error", !result.ok);
      homeSuccess.setAttribute("role", result.ok ? "status" : "alert");

      if (result.ok) {
        if (refEl) refEl.textContent = `Sent · ${refCode}`;
        if (homeTitle) homeTitle.textContent = "Thank you — your details have been sent";
        homeDetail.textContent = `Thank you, ${name}. Our founding team has received your ${role} registration for ${district} and typically replies within 2–5 working days.`;
        homeForm.reset();
      } else {
        if (refEl) refEl.textContent = `Not Sent · ${refCode}`;
        if (homeTitle) homeTitle.textContent = "Could not send right now — your answers are still saved above";
        homeDetail.textContent = buildFallbackMessage(result.message, "Copy Summary");
      }

      homeSuccess.hidden = false;
      homeSuccess.focus();
    });
  }
}

/* ==========================================================================
   9. Global Event Wiring & Initialization
   ========================================================================== */
function scrollToHomeJoinForm(preselectRole = "") {
  const currentActive = document.querySelector(".view-panel.is-active")?.getAttribute("data-view");
  if (currentActive !== "home") {
    navigateTo("home", { updateHash: true, focusMain: false });
  } else {
    // Close mobile popover menu if open
    const menu = document.getElementById("site-menu");
    const toggleBtn = document.getElementById("menu-toggle");
    if (menu && menu.hasAttribute("popover")) {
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
  }

  requestAnimationFrame(() => {
    if (preselectRole) {
      const roleSel = document.getElementById("home-role");
      if (roleSel) {
        roleSel.value = preselectRole;
        roleSel.dispatchEvent(new Event("change", { bubbles: true }));
      }
    }

    const section = document.getElementById("home-join-section") || document.getElementById("home-join-form");
    if (section) {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      section.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
    }

    const nameInput = document.getElementById("home-full-name");
    if (nameInput) {
      setTimeout(() => nameInput.focus({ preventScroll: true }), 220);
    }
  });
}

function bindEvents() {
  document.addEventListener("click", (e) => {
    const homeRoleLink = e.target.closest("[data-home-role]");
    if (homeRoleLink) {
      e.preventDefault();
      scrollToHomeJoinForm(homeRoleLink.getAttribute("data-home-role") || "");
      return;
    }

    const homeJoinLink = e.target.closest("[data-home-join]");
    if (homeJoinLink) {
      e.preventDefault();
      scrollToHomeJoinForm("");
      return;
    }

    const routeLink = e.target.closest("[data-route]");
    if (routeLink) {
      e.preventDefault();
      const target = routeLink.getAttribute("data-route");
      const preselect = routeLink.getAttribute("data-preselect");
      const wing = routeLink.getAttribute("data-wing");
      const scrollId = routeLink.getAttribute("data-scroll");

      if (wing) {
        activeProgrammeWing = wing;
        renderProgrammesPage();
      }

      navigateTo(target, { updateHash: true, focusMain: !scrollId });

      if (preselect) {
        const sel = document.getElementById("member-category");
        if (sel) {
          sel.value = preselect;
          syncMembershipSelection(preselect);
        }
      }

      if (scrollId) {
        requestAnimationFrame(() => {
          document.querySelectorAll(".card.is-target-highlight").forEach((c) => c.classList.remove("is-target-highlight"));
          const anchor = document.getElementById(scrollId);
          if (anchor) {
            const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
            anchor.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "center" });
            if (anchor.classList.contains("card")) {
              anchor.classList.add("is-target-highlight");
            }
          }
        });
      }
      return;
    }

    const joinTabBtn = e.target.closest("[data-join-tab]");
    if (joinTabBtn) {
      const tab = joinTabBtn.getAttribute("data-join-tab");
      setJoinTab(tab, true);
      announceFilterStatus(tab === "contact" ? "Switched to General Contact form." : "Switched to Join the Collective membership form.");
      return;
    }

    const catRow = e.target.closest("[data-select-category]");
    if (catRow) {
      const chosen = catRow.getAttribute("data-select-category");
      const sel = document.getElementById("member-category");
      if (sel) {
        sel.value = chosen;
        sel.dispatchEvent(new Event("change", { bubbles: true }));
      }
      syncMembershipSelection(chosen);
      const panel = document.getElementById("join-form-panel");
      if (panel) {
        const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        panel.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "nearest" });
      }
      const nameInput = document.getElementById("member-name");
      if (nameInput && !nameInput.value) {
        nameInput.focus({ preventScroll: true });
      }
      return;
    }

    const topicRow = e.target.closest("[data-select-topic]");
    if (topicRow) {
      const chosen = topicRow.getAttribute("data-select-topic");
      const sel = document.getElementById("contact-topic");
      if (sel) {
        sel.value = chosen;
        sel.dispatchEvent(new Event("change", { bubbles: true }));
      }
      syncContactTopicSelection(chosen);
      const panel = document.getElementById("contact-form-panel");
      if (panel) {
        const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        panel.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "nearest" });
      }
      const nameInput = document.getElementById("contact-name");
      if (nameInput && !nameInput.value) {
        nameInput.focus({ preventScroll: true });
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
      document.querySelectorAll(".card.is-target-highlight").forEach((c) => c.classList.remove("is-target-highlight"));
      activeProgrammeWing = wingBtn.getAttribute("data-wing-filter");
      renderProgrammesPage();
      const count = activeProgrammeWing === "All"
        ? PROGRAMMES.length
        : PROGRAMMES.filter((p) => p.wing === activeProgrammeWing).length;
      announceFilterStatus(`Showing ${count} ${count === 1 ? "programme" : "programmes"} for ${activeProgrammeWing}.`);
      return;
    }

    const themeBtn = e.target.closest("[data-theme-filter]");
    if (themeBtn) {
      activeThemeCluster = themeBtn.getAttribute("data-theme-filter");
      renderThemesPage();
      const count = activeThemeCluster === "All"
        ? THEMATIC_AREAS.length
        : THEMATIC_AREAS.filter((t) => t.category === activeThemeCluster).length;
      announceFilterStatus(`Showing ${count} thematic ${count === 1 ? "area" : "areas"} in ${activeThemeCluster}.`);
      return;
    }

    const teamBtn = e.target.closest("[data-team-filter]");
    if (teamBtn) {
      activeTeamFilter = teamBtn.getAttribute("data-team-filter");
      renderTeamPage();
      announceFilterStatus(`Filtered team directory to ${teamBtn.textContent.trim()}.`);
      return;
    }
  });

  const syncRouteFromHash = () => {
    const raw = window.location.hash.replace("#", "") || "home";
    if (raw === "home-join-form" || raw === "home-join-section") {
      scrollToHomeJoinForm("");
      return;
    }
    navigateTo(raw, { updateHash: false, focusMain: false });
  };
  window.addEventListener("hashchange", syncRouteFromHash);
  window.addEventListener("popstate", syncRouteFromHash);

  // WAI-ARIA Tablist Left/Right/Home/End keyboard navigation (#tab-join / #tab-contact)
  const tablist = document.querySelector(".mode-tabs[role='tablist']");
  if (tablist) {
    const tabs = [...tablist.querySelectorAll("[role='tab']")];
    tablist.addEventListener("keydown", (e) => {
      const idx = tabs.indexOf(document.activeElement);
      if (idx === -1) return;
      let nextIdx = -1;
      if (e.key === "ArrowRight") nextIdx = (idx + 1) % tabs.length;
      else if (e.key === "ArrowLeft") nextIdx = (idx - 1 + tabs.length) % tabs.length;
      else if (e.key === "Home") nextIdx = 0;
      else if (e.key === "End") nextIdx = tabs.length - 1;
      if (nextIdx !== -1) {
        e.preventDefault();
        const nextTab = tabs[nextIdx];
        const tabKey = nextTab.getAttribute("data-join-tab");
        if (tabKey) setJoinTab(tabKey, true);
        nextTab.focus();
      }
    });
  }
}

function initScrollChrome() {
  const header = document.getElementById("site-header");
  if (!header) return;
  let ticking = false;
  const syncHeader = () => {
    header.classList.toggle("is-scrolled", window.scrollY > 12);
    ticking = false;
  };
  window.addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(syncHeader);
      }
    },
    { passive: true }
  );
  syncHeader();
}

function initScrollReveals() {
  if (
    window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
    typeof IntersectionObserver === "undefined"
  ) {
    return;
  }

  const targets = document.querySelectorAll(
    "#view-home .role-card, #view-home .home-why-col, #view-home .home-prog-row, #view-home .home-theme-col, #view-home .home-team-mini-card, #view-home .home-gov-list li, #view-home .home-steps-list li, #view-home .home-form-card"
  );
  if (!targets.length) return;

  targets.forEach((el) => {
    const parent = el.parentElement;
    const idx = parent ? [...parent.children].indexOf(el) : 0;
    const delayMs = Math.min(idx, 5) * 55;
    el.dataset.revealDelay = String(delayMs);
    el.style.setProperty("--reveal-delay", `${delayMs}ms`);
    el.classList.add("reveal-ready");
  });

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const el = entry.target;
          el.classList.add("is-revealing");
          io.unobserve(el);
          const delayMs = Number(el.dataset.revealDelay || 0);
          setTimeout(() => {
            el.classList.remove("reveal-ready", "is-revealing");
            el.style.removeProperty("--reveal-delay");
          }, 560 + delayMs);
        }
      });
    },
    { rootMargin: "0px 0px -4% 0px", threshold: 0.01 }
  );

  targets.forEach((el) => io.observe(el));
}

/* ==========================================================================
   10. Minimalist Bilingual Switcher (English / മലയാളം) & 14-District Strip
   ========================================================================== */
const I18N_ML = {
  "nav.home": "ഹോം",
  "nav.menu": "മെനു",
  "nav.about": "ഞങ്ങളെക്കുറിച്ച്",
  "nav.programmes": "പദ്ധതികൾ",
  "nav.themes": "ആരോഗ്യ മേഖലകൾ",
  "nav.team": "ടീം",
  "nav.governance": "ഭരണഘടന",
  "nav.contact": "ബന്ധപ്പെടുക",
  "nav.join": "ചേരൂ",
  "hero.line1": "എല്ലാവരും",
  "hero.line2": "ആരോഗ്യത്തിനായി",
  "hero.lead": "കേരളത്തിലെ യുവജന നേതൃത്വത്തിലുള്ള പൊതുജനാരോഗ്യ കൂട്ടായ്മ. ഫീൽഡിൽ പഠിക്കാം, ഹെൽത്ത് ക്ലബ്ബുകൾ നടത്താം, ഗവേഷണ സംഘത്തിന്റെ ഭാഗമാകാം.",
  "hero.ctaPrimary": "കൂട്ടായ്മയിൽ ചേരൂ",
  "hero.ctaSecondary": "പദ്ധതികൾ കാണാം",
  "pillar.edu.title": "വിദ്യാഭ്യാസം",
  "pillar.edu.sub": "ആരോഗ്യ സാക്ഷരത",
  "pillar.comm.title": "സമൂഹം",
  "pillar.comm.sub": "കൂട്ടായ പ്രവർത്തനം",
  "pillar.res.title": "ഗവേഷണം",
  "pillar.res.sub": "ഫീൽഡ് തെളിവുകൾ",
  "pillar.one.title": "വൺ ഹെൽത്ത്",
  "pillar.one.sub": "മനുഷ്യനും പ്രകൃതിയും",
  "chapters.part": "പങ്കാളിത്തം",
  "chapters.why": "ലക്ഷ്യം",
  "chapters.prog": "പദ്ധതികൾ",
  "chapters.themes": "പ്രധാന മേഖലകൾ",
  "chapters.people": "നേതൃത്വം",
  "chapters.join": "അംഗത്വം",
  "part.heading": "നിങ്ങൾക്കും എങ്ങനെ പങ്കാളിയാകാം",
  "role.student.title": "വിദ്യാർത്ഥി",
  "role.student.desc": "ഫീൽഡ് പഠനം, വർക്ക്ഷോപ്പുകൾ, ഗവേഷണ മാർഗ്ഗനിർദ്ദേശം എന്നിവ നേടാം.",
  "role.student.cta": "വിദ്യാർത്ഥിയായി ചേരൂ",
  "role.volunteer.title": "വളണ്ടിയർ",
  "role.volunteer.desc": "സ്കൂൾ ഹെൽത്ത് ക്ലബ്ബുകളും പ്രാദേശിക ബോധവൽക്കരണവും നയിക്കാം.",
  "role.volunteer.cta": "വളണ്ടിയറായി ചേരൂ",
  "role.professional.title": "പ്രൊഫഷണൽ",
  "role.professional.desc": "നിങ്ങളുടെ വൈദഗ്ധ്യം പങ്കുവെക്കാം, വിദ്യാർത്ഥികൾക്ക് വഴികാട്ടിയാകാം.",
  "role.professional.cta": "പ്രൊഫഷണലായി ചേരൂ",
  "role.researcher.title": "ഗവേഷകൻ",
  "role.researcher.desc": "പഠനങ്ങൾക്ക് നേതൃത്വം നൽകാം, വിദ്യാർത്ഥി സംഘങ്ങളെ നയിക്കാം.",
  "role.researcher.cta": "ഗവേഷകനായി ചേരൂ",
  "role.institution.title": "സ്ഥാപനം",
  "role.institution.desc": "പരിപാടികൾക്കും ഫീൽഡ് പ്ലേസ്മെന്റുകൾക്കും വേദിയാകാം.",
  "role.institution.cta": "ഞങ്ങളുമായി സഹകരിക്കൂ",
  "why.heading": "ഞങ്ങളുടെ ലക്ഷ്യം",
  "why.epigraph": "“ആരോഗ്യം എല്ലാവരുടെയും കരുതലാണ്; ആരോഗ്യമുള്ള സമൂഹം ഉറപ്പാക്കുക എന്നത് എല്ലാവരുടെയും ഉത്തരവാദിത്തമാണ്.”",
  "why.col1.title": "ക്ലിനിക്കിന് പുറത്തുള്ള പഠനം വിദ്യാർത്ഥികൾക്ക് വിരളമാണ്",
  "why.col1.body": "ഫീൽഡ് അനുഭവവും ഗവേഷണ മാർഗ്ഗനിർദ്ദേശവും സമൂഹത്തിന്റെ സമഗ്ര ആരോഗ്യ കാഴ്ചപ്പാടും ഞങ്ങൾ നൽകുന്നു.",
  "why.col2.title": "സമൂഹത്തിന് വിശ്വസിക്കാവുന്ന ആരോഗ്യ വിവരങ്ങൾ ആവശ്യമാണ്",
  "why.col2.body": "സ്കൂളുകൾ, അയൽക്കൂട്ടങ്ങൾ, സ്ഥാപനങ്ങൾ എന്നിവയുമായി ചേർന്ന് ശാസ്ത്രീയ അറിവുകൾ ലളിതമായി പങ്കുവെക്കുന്നു.",
  "prog.heading": "ഞങ്ങൾ ചെയ്യുന്ന കാര്യങ്ങൾ",
  "prog.details": "വിശദാംശങ്ങൾ",
  "prog.1.title": "സ്കൂൾ & യൂത്ത് ക്ലബ്ബുകൾ",
  "prog.1.name": "യംഗ് പബ്ലിക് ഹെൽത്ത് ചാമ്പ്യൻസ്",
  "prog.1.sub": "ഹെൽത്ത് ക്ലബ്ബുകൾ, ക്വിസ്സുകൾ, പിയർ പഠനം",
  "prog.2.title": "വിദ്യാർത്ഥി ഗവേഷണം",
  "prog.2.name": "സ്റ്റുഡന്റ് പബ്ലിക് ഹെൽത്ത് റിസർച്ച് കൊളാബറേറ്റീവ്",
  "prog.2.sub": "ക്യാമ്പസുകളിലുടനീളം പരിശീലനവും മെന്റർഷിപ്പുമുള്ള ഗവേഷണ സംഘങ്ങൾ",
  "prog.3.title": "വർക്ക്ഷോപ്പുകളും സംവാദങ്ങളും",
  "prog.3.name": "പബ്ലിക് ഹെൽത്ത് കോൺവർസേഷൻസ് (പ്രതിമാസം)",
  "prog.3.sub": "എപ്പിഡെമിയോളജി, പഠനരൂപകൽപ്പന, ശാസ്ത്രീയ എഴുത്ത്",
  "prog.4.title": "പൊതുജന വിദ്യാഭ്യാസം",
  "prog.4.name": "വർഷം മുഴുവൻ ബോധവൽക്കരണ ക്യാമ്പെയ്നുകൾ",
  "prog.4.sub": "വീടുകൾക്കും ക്യാമ്പസുകൾക്കും ലളിതമായ ആരോഗ്യ കൈപ്പുസ്തകങ്ങൾ",
  "prog.5.title": "കമ്മ്യൂണിറ്റി ഹെൽത്ത്",
  "prog.5.name": "ആരോഗ്യ ക്യാമ്പുകളും പ്രതിരോധ പരിശോധനകളും",
  "prog.5.sub": "ക്യാമ്പസുകൾക്ക് സമീപമുള്ള പ്രാദേശിക പദ്ധതികൾ",
  "prog.6.title": "ഇന്റേൺഷിപ്പുകൾ",
  "prog.6.name": "വഴികാട്ടിയോടുകൂടിയ പ്ലേസ്മെന്റുകൾ",
  "prog.6.sub": "ഗവേഷണം, കമ്മ്യൂണിറ്റി, ഡിജിറ്റൽ ഹെൽത്ത് മേഖലകളിൽ മെന്റർഷിപ്പ്",
  "themes.heading": "ഞങ്ങൾ പ്രവർത്തിക്കുന്ന ആരോഗ്യ മേഖലകൾ",
  "themes.c1.title": "അണുബാധയും പരിസ്ഥിതിയും",
  "themes.c1.i1": "വൺ ഹെൽത്ത്: മനുഷ്യൻ, മൃഗങ്ങൾ, പരിസ്ഥിതി",
  "themes.c1.i2": "പകർച്ചവ്യാധികളും രോഗപ്രതിരോധവും",
  "themes.c2.title": "ജീവിതചക്രത്തിലെ ആരോഗ്യം",
  "themes.c2.i1": "ഹൃദ്രോഗം, പ്രമേഹം, കാൻസർ",
  "themes.c2.i2": "മാനസികാരോഗ്യവും യുവജന ആരോഗ്യവും",
  "themes.c2.i3": "സ്ത്രീകളുടെയും കുട്ടികളുടെയും ആരോഗ്യം",
  "themes.c3.title": "ആരോഗ്യ സംവിധാനങ്ങളും സമത്വവും",
  "themes.c3.i1": "തൊഴിലിടങ്ങളിലെ ആരോഗ്യം",
  "themes.c3.i2": "ഡിജിറ്റൽ പൊതുജനാരോഗ്യം",
  "themes.c3.i3": "പാർപ്പിടം, വരുമാനം, ആരോഗ്യ സമത്വം",
  "themes.c3.i4": "ആരോഗ്യ സംവിധാനങ്ങളും നയങ്ങളും",
  "themes.all": "ഒൻപത് ആരോഗ്യ മേഖലകളും കാണാം",
  "people.heading": "ഞങ്ങൾ ആരാണ്",
  "people.all": "മുഴുവൻ ടീമിനെയും പരിചയപ്പെടൂ",
  "gov.heading": "ഞങ്ങളുടെ പ്രവർത്തന രീതി",
  "gov.1.title": "ത്രൈമാസ അവലോകനം",
  "gov.1.desc": "പങ്കാളിത്തം മുതൽ ഫണ്ടിങ് വരെ ഏഴ് സുതാര്യ മാനദണ്ഡങ്ങൾ",
  "gov.2.title": "വാർഷിക റിപ്പോർട്ടിങ്",
  "gov.2.desc": "പ്രവർത്തനങ്ങളും കണക്കുകളും പൊതുജനങ്ങൾക്ക് വായിക്കാം",
  "gov.3.title": "ഉത്തരവാദിത്തമുള്ള ഫണ്ടിങ്",
  "gov.3.desc": "ഇന്ത്യൻ നിയമങ്ങൾക്കനുസൃതമായ സംഭാവനകൾ, പങ്കാളിത്തങ്ങൾ, ഗ്രാന്റുകൾ",
  "gov.all": "ഭരണഘടനയും ഫണ്ടിങ്ങും വായിക്കൂ",
  "join.heading": "നിങ്ങളും പങ്കാളിയാകൂ",
  "join.s1.title": "നിങ്ങളുടെ വിവരങ്ങൾ അയയ്ക്കൂ",
  "join.s1.desc": "അഞ്ച് ലളിതമായ ചോദ്യങ്ങൾ മാത്രം.",
  "join.s2.title": "സ്ഥാപക സംഘം നിങ്ങളെ ബന്ധപ്പെടും",
  "join.s2.desc": "നിങ്ങളുടെ ഫോം പരിശോധിച്ച് ഇമെയിൽ വഴി മറുപടി നൽകും.",
  "join.s3.title": "ഒരു പദ്ധതിയിൽ തുടങ്ങൂ",
  "join.s3.desc": "നിങ്ങളുടെ താല്പര്യത്തിനും ജില്ലയ്ക്കും അനുയോജ്യമായത്.",
  "join.districtsLabel": "14 ജില്ലകൾ · നിങ്ങളുടെ ജില്ല തിരഞ്ഞെടുക്കൂ",
  "form.name": "പൂർണ്ണ നാമം",
  "form.nameErr": "ദയവായി നിങ്ങളുടെ പേര് നൽകുക (കുറഞ്ഞത് 2 അക്ഷരങ്ങൾ).",
  "form.email": "ഇമെയിൽ",
  "form.emailErr": "സാധുവായ ഒരു ഇമെയിൽ വിലാസം നൽകുക (ഉദാ: name@example.com).",
  "form.role": "ഞാൻ ഒരു",
  "form.choose": "തിരഞ്ഞെടുക്കുക",
  "form.roleErr": "ദയവായി നിങ്ങളുടെ റോൾ തിരഞ്ഞെടുക്കുക.",
  "form.district": "ജില്ല",
  "form.districtErr": "ദയവായി നിങ്ങളുടെ ജില്ല തിരഞ്ഞെടുക്കുക.",
  "form.college": "കോളേജ് അല്ലെങ്കിൽ സ്ഥാപനം (ഓപ്ഷണൽ)",
  "form.submit": "വിവരങ്ങൾ അയയ്ക്കൂ",
  "form.privacy": "അംഗത്വത്തിനും പദ്ധതി വിവരങ്ങൾക്കും മാത്രമായി ഉപയോഗിക്കുന്നു.",
  "form.exploreProg": "പദ്ധതികൾ കാണാം",
  "footer.location": "തിരുവനന്തപുരം & കൊച്ചി, കേരളം, ഇന്ത്യ"
};

const DISTRICT_ML = {
  Alappuzha: "ആലപ്പുഴ",
  Ernakulam: "എറണാകുളം",
  Idukki: "ഇടുക്കി",
  Kannur: "കണ്ണൂർ",
  Kasaragod: "കാസർഗോഡ്",
  Kollam: "കൊല്ലം",
  Kottayam: "കോട്ടയം",
  Kozhikode: "കോഴിക്കോട്",
  Malappuram: "മലപ്പുറം",
  Palakkad: "പാലക്കാട്",
  Pathanamthitta: "പത്തനംതിട്ട",
  Thiruvananthapuram: "തിരുവനന്തപുരം",
  Thrissur: "തൃശ്ശൂർ",
  Wayanad: "വയനാട്"
};

let activeLang = "en";

function syncPulseToggleLabel() {
  const homeView = document.getElementById("view-home");
  const labelEl = document.querySelector("#ecg-motion-toggle .ecg-motion-label");
  if (!homeView || !labelEl) return;
  const paused = homeView.classList.contains("is-motion-paused");
  if (activeLang === "ml") {
    labelEl.textContent = paused ? "പൾസ് തുടരുക" : "പൾസ് നിർത്തുക";
  } else {
    labelEl.textContent = paused ? "Play pulse" : "Pause pulse";
  }
}

function applyLanguage(lang) {
  const next = lang === "ml" ? "ml" : "en";
  activeLang = next;
  document.documentElement.lang = next;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    if (!el.dataset.i18nEn) {
      el.dataset.i18nEn = el.textContent;
    }
    const key = el.getAttribute("data-i18n");
    el.textContent = next === "ml" && I18N_ML[key] ? I18N_ML[key] : el.dataset.i18nEn;
  });

  // Translate 14 district chips & select option labels (keeping English option values intact for form routing)
  document.querySelectorAll("[data-pick-district]").forEach((btn) => {
    const val = btn.getAttribute("data-pick-district");
    btn.textContent = next === "ml" && DISTRICT_ML[val] ? DISTRICT_ML[val] : val;
  });

  const districtSel = document.getElementById("home-district");
  if (districtSel) {
    [...districtSel.options].forEach((opt) => {
      if (!opt.value) return;
      opt.textContent = next === "ml" && DISTRICT_ML[opt.value] ? DISTRICT_ML[opt.value] : opt.value;
    });
  }

  document.querySelectorAll("[data-lang-toggle]").forEach((btn) => {
    btn.textContent = next === "ml" ? "English" : "മലയാളം";
    btn.setAttribute(
      "aria-label",
      next === "ml" ? "Switch language to English" : "Switch language to Malayalam"
    );
  });

  syncPulseToggleLabel();

  try {
    localStorage.setItem("kphc_lang", next);
  } catch {
    // ignore storage errors
  }

  // Re-measure responsive header width after text length changes
  if (typeof remeasureNavbar === "function") {
    requestAnimationFrame(remeasureNavbar);
  }
}

function initLanguageSwitcher() {
  document.querySelectorAll("[data-lang-toggle]").forEach((btn) => {
    btn.addEventListener("click", () => {
      applyLanguage(activeLang === "ml" ? "en" : "ml");
      announceFilterStatus(activeLang === "ml" ? "ഭാഷ മലയാളത്തിലേക്ക് മാറ്റി." : "Language switched to English.");
    });
  });

  let saved = "en";
  try {
    const stored = localStorage.getItem("kphc_lang");
    if (stored === "ml" || stored === "en") saved = stored;
  } catch {
    // ignore
  }
  if (saved === "ml") {
    applyLanguage("ml");
  }
}

function initDistrictStrip() {
  const chipsWrap = document.getElementById("kerala-district-chips");
  const districtSel = document.getElementById("home-district");
  if (!chipsWrap || !districtSel) return;

  const syncChips = (val) => {
    chipsWrap.querySelectorAll("[data-pick-district]").forEach((btn) => {
      const match = btn.getAttribute("data-pick-district") === val;
      btn.classList.toggle("is-selected", match);
      btn.setAttribute("aria-pressed", match ? "true" : "false");
    });
  };

  chipsWrap.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-pick-district]");
    if (!btn) return;
    const chosen = btn.getAttribute("data-pick-district");
    districtSel.value = chosen;
    districtSel.dispatchEvent(new Event("change", { bubbles: true }));
    syncChips(chosen);
    const nameInput = document.getElementById("home-full-name");
    if (nameInput && !nameInput.value) {
      nameInput.focus({ preventScroll: true });
    }
  });

  districtSel.addEventListener("change", () => syncChips(districtSel.value));
  const homeForm = document.getElementById("home-join-form");
  if (homeForm) {
    homeForm.addEventListener("reset", () => setTimeout(() => syncChips("")));
  }
  syncChips(districtSel.value);
}

function initChristmasSnow() {
  const canvas = document.getElementById("xmas-snow-canvas");
  if (!canvas || !document.body.classList.contains("xmas-theme")) return;
  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  let width = 0;
  let height = 0;
  let dpr = 1;
  let particles = [];
  let rafId = 0;
  let lastTs = 0;

  // Glacier-sky hues calibrated to stay clearly legible on pure white (#FFFFFF) and luminous on dark (#07151F)
  const palette = ["14, 165, 233", "56, 189, 248", "2, 132, 199", "125, 211, 252"];

  const buildParticles = () => {
    const count = Math.max(42, Math.min(82, Math.round((width * height) / 16500)));
    particles = Array.from({ length: count }, (_, i) => {
      const depth = 0.5 + ((i * 37) % 100) / 120; // 0.50..1.33
      const isCrystal = i % 2 === 0;
      return {
        x: ((i + 0.5) / count) * width + (((i * 53) % 47) - 23),
        y: ((i * 67) % 100) * 0.01 * height,
        r: isCrystal ? 5.2 + depth * 3.1 : 2.1 + depth * 2.1,
        vy: (28 + depth * 32) * (isCrystal ? 0.85 : 1),
        swayAmp: 14 + depth * 18,
        swayFreq: 0.55 + (i % 5) * 0.14,
        phase: i * 1.17,
        rot: (i * 0.7) % (Math.PI * 2),
        vRot: ((i % 2 === 0 ? 1 : -1) * (0.3 + (i % 4) * 0.12)),
        alpha: isCrystal ? 0.58 + (i % 3) * 0.11 : 0.48 + (i % 3) * 0.12,
        rgb: palette[i % palette.length],
        isCrystal
      };
    });
  };

  const drawCrystal = (p, cx, cy) => {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(p.rot);
    ctx.strokeStyle = `rgba(${p.rgb}, ${p.alpha.toFixed(2)})`;
    ctx.lineWidth = Math.max(1.1, p.r * 0.16);
    ctx.lineCap = "round";
    for (let k = 0; k < 6; k += 1) {
      const a = (k * Math.PI) / 3;
      const cos = Math.cos(a);
      const sin = Math.sin(a);
      const tipX = cos * p.r;
      const tipY = sin * p.r;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(tipX, tipY);
      // Crisp geometric V-branch near outer third of each spoke
      const bDist = p.r * 0.62;
      const bLen = p.r * 0.28;
      const bx = cos * bDist;
      const by = sin * bDist;
      ctx.moveTo(bx, by);
      ctx.lineTo(bx + Math.cos(a + 0.58) * bLen, by + Math.sin(a + 0.58) * bLen);
      ctx.moveTo(bx, by);
      ctx.lineTo(bx + Math.cos(a - 0.58) * bLen, by + Math.sin(a - 0.58) * bLen);
      ctx.stroke();
    }
    ctx.restore();
  };

  const renderAt = (t) => {
    ctx.clearRect(0, 0, width, height);
    for (const p of particles) {
      const drawX = p.x + Math.sin(t * p.swayFreq + p.phase) * p.swayAmp;
      if (p.isCrystal) {
        drawCrystal(p, drawX, p.y);
      } else {
        ctx.fillStyle = `rgba(${p.rgb}, ${p.alpha.toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(drawX, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  };

  const resize = () => {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = Math.max(canvas.clientWidth || window.innerWidth || 360, 1);
    height = Math.max(canvas.clientHeight || window.innerHeight || 640, 1);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    buildParticles();
    renderAt(performance.now() * 0.001);
  };

  const frame = (ts) => {
    if (document.hidden || document.body.classList.contains("is-motion-paused")) {
      lastTs = 0;
      rafId = 0;
      return;
    }
    const dt = lastTs ? Math.min((ts - lastTs) / 1000, 0.05) : 0.016;
    lastTs = ts;
    const t = ts * 0.001;

    for (const p of particles) {
      p.y += p.vy * dt;
      p.rot += p.vRot * dt;
      if (p.y - p.r > height + 14) {
        p.y = -14;
        p.x = (p.x + width * 0.37) % width;
      }
    }

    renderAt(t);
    rafId = requestAnimationFrame(frame);
  };

  const start = () => {
    if (!rafId && !document.hidden && !document.body.classList.contains("is-motion-paused")) {
      lastTs = 0;
      rafId = requestAnimationFrame(frame);
    }
  };

  resize();
  window.addEventListener("resize", resize, { passive: true });
  if ("ResizeObserver" in window) {
    const ro = new ResizeObserver(() => resize());
    ro.observe(canvas);
  }
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) start();
  });

  const motionToggle = document.getElementById("ecg-motion-toggle");
  if (motionToggle) {
    motionToggle.addEventListener("click", () => {
      if (!document.body.classList.contains("is-motion-paused")) start();
    });
  }

  start();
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
  initScrollChrome();
  initDistrictStrip();
  initChristmasSnow();
  bindEvents();
  initLanguageSwitcher();

  const initialRoute = window.location.hash.replace("#", "") || "home";
  if (initialRoute === "home-join-form" || initialRoute === "home-join-section") {
    navigateTo("home", { updateHash: false, focusMain: false });
    scrollToHomeJoinForm("");
  } else {
    navigateTo(initialRoute, { updateHash: false, focusMain: false });
  }

  requestAnimationFrame(initScrollReveals);
}

init();
