/**
 * PH-Collective — Centralized Content & Team Configuration
 *
 * Designed for Lean UX iteration:
 * 1. Change SITE_CONFIG.name once here to rebrand the entire site later.
 * 2. Replace any team member's `photoUrl: null` with an image URL/path when
 *    photographs are ready — the UI will automatically switch from the custom
 *    editorial SVG avatar to the photograph with graceful fallback.
 */

export const SITE_CONFIG = {
  name: "PH-Collective",
  nameNote: "Working name · Kerala",
  descriptor: "A Youth-Led Public Health Collective",
  tagline: "All for Health: Building Perspectives. Mobilising People. Creating Healthier Societies.",
  region: "Kerala, India",
  stage: "Founding Phase · 0–3 Months",
  contactNote: "Expressions of interest are currently coordinated by the Founding Team across Kerala."
};

export const PERSONA_PATHWAYS = [
  {
    id: "students",
    audience: "Health-Science Students",
    goal: "Gain field exposure, epidemiology workshops, and guided research mentorship beyond classroom curricula.",
    cta: "Explore Research & Mentorship",
    targetView: "programmes",
    targetCategory: "Student Member"
  },
  {
    id: "youth",
    audience: "Youth & Student Communities",
    goal: "Lead peer health literacy, school health clubs, and evidence-based community awareness campaigns.",
    cta: "See Youth Mobilisation",
    targetView: "programmes",
    targetCategory: "Youth Volunteer"
  },
  {
    id: "researchers",
    audience: "Faculty & Researchers",
    goal: "Co-develop interdisciplinary studies, mentor student investigators, and contribute to monthly dialogues.",
    cta: "View Academic Collaboration",
    targetView: "team",
    targetCategory: "Research Collaborator"
  },
  {
    id: "partners",
    audience: "Institutions & Policy Partners",
    goal: "Review our governance framework, phased Kerala roadmap, M&E indicators, and transparent resource model.",
    cta: "Inspect Roadmap & Governance",
    targetView: "governance",
    targetCategory: "Institutional Collaborator"
  }
];

export const VISIONS = [
  {
    number: "01",
    id: "vision-students",
    title: "Building a Public Health Perspective among Health-Science Students",
    summary:
      "Bridging the gap between conventional, clinically oriented health-science education and real-world population health challenges through structured field exposure, research mentorship, and multidisciplinary learning.",
    approaches: [
      "Structured exposure to contemporary public health challenges, health systems, and public policy.",
      "Community-based and field-learning opportunities rooted in real population contexts.",
      "Interdisciplinary research collaborations and longitudinal academic mentorship.",
      "Applied workshops, expert interactions, and scholarly enrichment beyond standard syllabi.",
      "Future internships and structured field attachments across public health settings."
    ],
    outcome:
      "Health-science students equipped with a rigorous, population-level understanding of health, disease prevention, and the wider social and environmental determinants of well-being."
  },
  {
    number: "02",
    id: "vision-all-for-health",
    title: "All for Health",
    summary:
      "Advancing collective civic responsibility for health by mobilising individuals, schools, communities, and institutions toward scientific temper, disease prevention, equity, and shared well-being.",
    approaches: [
      "Evidence-based public health education and community awareness campaigns.",
      "School and youth mobilisation through peer-led health literacy initiatives.",
      "Participatory community health engagement and locally responsive outreach.",
      "Active promotion of scientific temper and critical public health literacy.",
      "Public dialogue on the social, economic, and environmental determinants of health.",
      "Collective health advocacy grounded in equity and preventive action."
    ],
    outcome:
      "A health-conscious, scientifically literate society that recognises health as a shared social responsibility and actively participates in building healthier communities."
  }
];

export const OBJECTIVES = [
  "Build a structured public health perspective among health-science students across disciplines.",
  "Create practical opportunities for field exposure to real-world public health challenges.",
  "Promote evidence-based health literacy and scientific temper among the general public.",
  "Encourage collective responsibility and participatory community action for health.",
  "Mobilise youth and campus networks for public health education and advocacy.",
  "Facilitate interdisciplinary research and cross-institutional academic collaboration.",
  "Develop accessible pathways for research mentorship, internships, and experiential learning.",
  "Establish a sustainable, Kerala-wide network linking students, professionals, institutions, and communities."
];

export const GUIDING_PRINCIPLES = [
  {
    title: "Collective Responsibility",
    detail: "Health is shaped far beyond clinic walls and requires shared stewardship across individuals, communities, and institutions."
  },
  {
    title: "Scientific Temper",
    detail: "Every campaign, educational resource, and public dialogue is anchored in verifiable epidemiological evidence and critical inquiry."
  },
  {
    title: "Health Equity",
    detail: "Addressing unfair, avoidable disparities in health outcomes by centering social, economic, and environmental determinants."
  },
  {
    title: "Prevention & Health Promotion",
    detail: "Prioritising primordial and primary prevention alongside health literacy before illness escalates to tertiary care."
  },
  {
    title: "Multidisciplinary Collaboration",
    detail: "Uniting medicine, nursing, dentistry, pharmacy, allied health, public health, social sciences, technology, and environmental sciences."
  },
  {
    title: "Community Participation",
    detail: "Working with communities as active co-creators of healthier environments rather than passive recipients of advice."
  },
  {
    title: "Youth Leadership",
    detail: "Empowering students and early-career practitioners to design, research, and lead locally relevant public health action."
  },
  {
    title: "Transparency & Accountability",
    detail: "Maintaining clear governance roles, honest reporting of milestones, regulatory compliance, and open financial accounting."
  }
];

export const PROGRAMMES = [
  {
    id: "ph-education",
    wing: "Public Health Education & Community Engagement",
    title: "Public Health Education",
    flagship: null,
    summary: "Evidence-based public awareness campaigns, accessible health literacy materials, and digital public education addressing misinformation and preventive care.",
    activities: [
      "Thematic awareness campaigns aligned with seasonal and emerging priorities",
      "Plain-language health literacy toolkits for households and campuses",
      "Responsible digital education combating health misinformation"
    ]
  },
  {
    id: "school-youth",
    wing: "Public Health Education & Community Engagement",
    title: "School & Youth Mobilisation",
    flagship: "Flagship: Young Public Health Champions",
    summary: "Cultivating scientific temper and preventive health habits early through school health clubs, interactive quizzes, competitions, and structured peer education.",
    activities: [
      "School health clubs and campus ambassador chapters",
      "Public health quizzes, debates, and youth problem-solving challenges",
      "Peer-to-peer health education mentored by health-science students"
    ]
  },
  {
    id: "community-engagement",
    wing: "Public Health Education & Community Engagement",
    title: "Community Health Engagement",
    flagship: null,
    summary: "Participatory grassroots programmes, community health camps, and locally tailored initiatives connecting campuses directly with neighbourhoods.",
    activities: [
      "Structured community health engagement programmes",
      "Preventive screening and awareness health camps with institutional guidance",
      "Localised community health initiatives addressing neighbourhood determinants"
    ]
  },
  {
    id: "research-collab",
    wing: "Research & Academic Collaboration",
    title: "Research & Academic Collaboration",
    flagship: "Flagship: Student Public Health Research Collaborative",
    summary: "Demystifying population health research for undergraduates and postgraduates through structured methods training, guided mentorship, and scholarly dissemination.",
    activities: [
      "Multi-campus student research cohorts and protocol development",
      "Hands-on research methods training and biostatistics support",
      "Faculty mentorship toward ethics-cleared studies and publications"
    ]
  },
  {
    id: "workshops-knowledge",
    wing: "Research & Academic Collaboration",
    title: "Workshops & Knowledge Sharing",
    flagship: "Monthly Initiative: Public Health Conversations",
    summary: "Practical capacity-building sessions on epidemiology, research methodology, scientific writing, and One Health alongside candid monthly dialogues with practitioners.",
    activities: [
      "Applied workshops in epidemiology, study design, and scientific writing",
      "Interdisciplinary seminars on One Health and health policy",
      "Monthly Public Health Conversations with field leaders and academics"
    ]
  },
  {
    id: "internship-mentorship",
    wing: "Digital Public Health & Communication",
    title: "Internship & Mentorship",
    flagship: null,
    summary: "Structured experiential learning pathways across research, community health, digital public health, and field practice to bridge academic training and real-world systems.",
    activities: [
      "Guided student attachments in community and public health research",
      "Digital public health and health communication fellowships",
      "Structured career and academic mentorship from senior practitioners"
    ]
  }
];

export const FUNCTIONAL_WINGS = [
  {
    id: "wing-education",
    name: "Public Health Education & Community Engagement",
    focus: "Campaigns, school mobilisation, and grassroots community programmes.",
    leadStatus: "Programme Coordinator Wing"
  },
  {
    id: "wing-research",
    name: "Research & Academic Collaboration",
    focus: "Student research cohorts, methodology workshops, mentorship, and academic partnerships.",
    leadStatus: "Programme Coordinator Wing"
  },
  {
    id: "wing-digital",
    name: "Digital Public Health & Communication",
    focus: "Digital health campaigns, scientific educational content, social media, and public health literacy.",
    leadStatus: "Programme Coordinator Wing"
  }
];

export const THEMATIC_AREAS = [
  {
    id: "one-health",
    category: "Ecological & Infectious",
    title: "One Health",
    scope: "Examining the interdependence of human, animal, and environmental health — critical for preventing zoonotic spillovers, antimicrobial resistance, and climate-linked risks."
  },
  {
    id: "communicable-diseases",
    category: "Ecological & Infectious",
    title: "Communicable & Emerging Infectious Diseases",
    scope: "Strengthening community surveillance literacy, outbreak preparedness, vector-borne disease prevention, and evidence-based response to emerging infections."
  },
  {
    id: "ncds",
    category: "Chronic & Lifecourse",
    title: "Non-Communicable Diseases (NCDs)",
    scope: "Addressing cardiovascular disease, diabetes, hypertension, cancer prevention, and lifestyle determinants through primordial prevention and early literacy."
  },
  {
    id: "mental-adolescent",
    category: "Chronic & Lifecourse",
    title: "Mental, Adolescent & Youth Health",
    scope: "Promoting youth mental well-being, stigma reduction, adolescent life-skills, digital well-being, and supportive school and campus environments."
  },
  {
    id: "women-child",
    category: "Chronic & Lifecourse",
    title: "Women's & Child Health",
    scope: "Advancing maternal, reproductive, nutritional, and early-childhood health literacy through community engagement and gender-sensitive preventive perspectives."
  },
  {
    id: "occupational-health",
    category: "Systems & Equity",
    title: "Occupational Health",
    scope: "Highlighting workplace hazards, ergonomic and psychosocial risks, and preventive protection for both formal and informal-sector workers."
  },
  {
    id: "digital-ph",
    category: "Systems & Equity",
    title: "Digital Public Health",
    scope: "Harnessing ethical digital tools, data literacy, infodemic management, and equitable digital health ecosystems to strengthen population health."
  },
  {
    id: "sdoh",
    category: "Systems & Equity",
    title: "Social Determinants of Health & Health Equity",
    scope: "Analysing how housing, education, income, environment, gender, and social inclusion shape health outcomes across diverse communities."
  },
  {
    id: "health-systems",
    category: "Systems & Equity",
    title: "Health Systems & Public Policy",
    scope: "Equipping students and citizens to understand primary care architecture, health financing, decentralised governance, and evidence-informed public policy."
  }
];

/**
 * Team directory sourced directly from ph_collective_refined.docx.
 * Avatar styling parameters create distinct, dignified editorial portrait SVGs
 * until real photographs are supplied via `photoUrl`.
 */
export const TEAM_MEMBERS = [
  // FOUNDING TEAM
  {
    id: "dr-karthika-k",
    name: "Dr Karthika K.",
    initials: "KK",
    group: "founding",
    groupLabel: "Founding Team",
    role: "Co-founder | Public Health Researcher",
    credentials: "Resident Doctor, Department of Community Medicine",
    affiliation: "Government Medical College, Thiruvananthapuram",
    statusTag: "Founding Leadership",
    domains: ["Community Medicine", "Public Health Research", "Student Mentorship"],
    bio: "Co-founder of PH-Collective and Resident Doctor in the Department of Community Medicine at Government Medical College, Thiruvananthapuram. Focuses on bridging academic medical training with real-world public health research and student-led community engagement.",
    photoUrl: "./photos/karthika.jpg",
    avatar: {
      bg: "#E0F2FE",
      ring: "#0369A1",
      skin: "#C98F6B",
      hair: "#1F242D",
      hairStyle: "bun",
      attire: "#0369A1",
      collar: "coat",
      glasses: false,
      stethoscope: true
    }
  },
  {
    id: "dr-zajil-nizar",
    name: "Dr Zajil Nizar",
    initials: "ZN",
    group: "founding",
    groupLabel: "Founding Team",
    role: "Co-founder | Public Health Researcher",
    credentials: "MBBS, MD · Senior Resident",
    affiliation: "K. Karunakaran Memorial Government Medical College, Thiruvananthapuram",
    statusTag: "Founding Leadership",
    domains: ["Community Medicine", "Epidemiology", "Academic Research"],
    bio: "Co-founder of PH-Collective holding an MBBS and MD, currently serving as Senior Resident at K. Karunakaran Memorial Government Medical College, Thiruvananthapuram. Brings postgraduate public health research rigor to student mentoring, workshops, and epidemiological collaborations.",
    photoUrl: null,
    avatar: {
      bg: "#DBEAFE",
      ring: "#1D4ED8",
      skin: "#BA805C",
      hair: "#1E222A",
      hairStyle: "short-part",
      attire: "#1E40AF",
      collar: "coat",
      glasses: true,
      stethoscope: true
    }
  },
  {
    id: "dr-avani-unni",
    name: "Dr Avani Unni",
    initials: "AU",
    group: "founding",
    groupLabel: "Founding Team",
    role: "Co-founder | Public Health Activist",
    credentials: "MBBS",
    affiliation: "Additional profile details being updated",
    statusTag: "Founding Leadership",
    domains: ["Public Health Advocacy", "Community Mobilisation", "Health Literacy"],
    bio: "Co-founder of PH-Collective, MBBS graduate, and Public Health Activist committed to community participation, preventive health literacy, and grassroots youth mobilisation. Additional institutional and profile details will be updated shortly.",
    photoUrl: null,
    avatar: {
      bg: "#E0F2FE",
      ring: "#0284C7",
      skin: "#CC926F",
      hair: "#242228",
      hairStyle: "shoulder",
      attire: "#0284C7",
      collar: "classic",
      glasses: false,
      stethoscope: false
    }
  },
  {
    id: "arun-kumar-pk",
    name: "Arun Kumar P. K.",
    initials: "AK",
    group: "founding",
    groupLabel: "Founding Team",
    role: "Head, Digital Public Health",
    credentials: "Tech + Society Emerging Practitioner Fellow (2026), CDAIS, Ashoka University · Research Associate, University of Pittsburgh",
    affiliation: "MA Sociology (JNU) · PG Diploma in Applied Statistics (IGNOU) · B.Tech ECE (CUSAT)",
    statusTag: "Founding Leadership",
    domains: ["Digital Public Health", "Tech & Society", "Applied Statistics", "Sociology"],
    bio: "Heads Digital Public Health at PH-Collective. Tech + Society Emerging Practitioner Fellow (2026) at the Centre for Digitalisation, AI and Society (CDAIS), Ashoka University, and Research Associate at the University of Pittsburgh. Combines interdisciplinary training in Sociology (JNU), Applied Statistics (IGNOU), and Electronics & Communication Engineering (CUSAT).",
    photoUrl: null,
    avatar: {
      bg: "#E6EFF8",
      ring: "#0F3D66",
      skin: "#B57B57",
      hair: "#1D222A",
      hairStyle: "short-wave",
      attire: "#163A5F",
      collar: "blazer",
      glasses: true,
      stethoscope: false
    }
  },

  // REGIONAL & STUDENT COORDINATION
  {
    id: "dr-meera-raman",
    name: "Dr Meera Raman",
    initials: "MR",
    group: "coordination",
    groupLabel: "Regional & Student Coordination",
    role: "Regional Coordinator, Central Zone",
    credentials: "Resident Doctor, Department of Community Medicine",
    affiliation: "Amrita Institute of Medical Sciences, Kochi",
    statusTag: "Central Zone",
    domains: ["Regional Coordination", "Community Medicine", "Campus Outreach"],
    bio: "Regional Coordinator for the Central Zone of Kerala and Resident Doctor in the Department of Community Medicine at Amrita Institute of Medical Sciences, Kochi. Coordinates institutional outreach, student networks, and regional field initiatives across Central Kerala.",
    photoUrl: null,
    avatar: {
      bg: "#DDF3FD",
      ring: "#0369A1",
      skin: "#CC9472",
      hair: "#232128",
      hairStyle: "low-bun",
      attire: "#075985",
      collar: "coat",
      glasses: true,
      stethoscope: true
    }
  },
  {
    id: "amal-ahmed-salam",
    name: "Amal Ahmed Salam",
    initials: "AS",
    group: "coordination",
    groupLabel: "Regional & Student Coordination",
    role: "Undergraduate Coordinator",
    credentials: "Student Coordination Lead",
    affiliation: "Undergraduate Student Network, Kerala",
    statusTag: "Student Leadership",
    domains: ["Undergraduate Outreach", "Youth Mobilisation", "Peer Learning"],
    bio: "Undergraduate Coordinator at PH-Collective, bridging campus-level health-science student bodies with experiential learning opportunities, research collaboratives, and youth-led public health campaigns.",
    photoUrl: null,
    avatar: {
      bg: "#E2EFFA",
      ring: "#2563EB",
      skin: "#BD835E",
      hair: "#1F222A",
      hairStyle: "youth-crop",
      attire: "#1D4ED8",
      collar: "classic",
      glasses: false,
      stethoscope: false
    }
  },

  // PROPOSED PATRONS
  {
    id: "dr-b-ikbal",
    name: "Dr B. Ikbal",
    initials: "BI",
    group: "patrons",
    groupLabel: "Patrons (Proposed)",
    role: "Proposed Patron",
    credentials: "Advisory & Patronage Panel (Proposed)",
    affiliation: "Patronage confirmation in progress · Phase 1",
    statusTag: "Proposed Patron",
    domains: ["Public Health Stewardship", "Advisory Guidance"],
    bio: "Proposed Patron of PH-Collective. Listed transparently as proposed during our Phase 1 (0–3 months) governance and advisory board establishment.",
    photoUrl: null,
    avatar: {
      bg: "#EBF2F9",
      ring: "#335C81",
      skin: "#BC8462",
      hair: "#6B7278",
      hairStyle: "senior-part",
      attire: "#27496D",
      collar: "blazer",
      glasses: true,
      stethoscope: false
    }
  },
  {
    id: "dr-vijayakumar",
    name: "Dr Vijayakumar",
    initials: "VK",
    group: "patrons",
    groupLabel: "Patrons (Proposed)",
    role: "Proposed Patron",
    credentials: "Advisory & Patronage Panel (Proposed)",
    affiliation: "Patronage confirmation in progress · Phase 1",
    statusTag: "Proposed Patron",
    domains: ["Community Medicine", "Institutional Mentorship"],
    bio: "Proposed Patron of PH-Collective. Listed transparently as proposed during our Phase 1 (0–3 months) governance and advisory board establishment.",
    photoUrl: null,
    avatar: {
      bg: "#E8F1F8",
      ring: "#3B6285",
      skin: "#B67E5C",
      hair: "#777D82",
      hairStyle: "senior-crop",
      attire: "#2C5278",
      collar: "blazer",
      glasses: true,
      stethoscope: false
    }
  },
  {
    id: "dr-ramankutty",
    name: "Dr Ramankutty",
    initials: "RK",
    group: "patrons",
    groupLabel: "Patrons (Proposed)",
    role: "Proposed Patron",
    credentials: "Advisory & Patronage Panel (Proposed)",
    affiliation: "Patronage confirmation in progress · Phase 1",
    statusTag: "Proposed Patron",
    domains: ["Health Systems", "Epidemiology & Mentorship"],
    bio: "Proposed Patron of PH-Collective. Listed transparently as proposed during our Phase 1 (0–3 months) governance and advisory board establishment.",
    photoUrl: null,
    avatar: {
      bg: "#ECF3FA",
      ring: "#2D5276",
      skin: "#C28A68",
      hair: "#7B8085",
      hairStyle: "senior-part",
      attire: "#1F4266",
      collar: "blazer",
      glasses: false,
      stethoscope: false
    }
  }
];

export const VOLUNTEER_DISCIPLINES = [
  "Medicine (MBBS / PG)",
  "Nursing",
  "Dentistry",
  "Pharmacy",
  "Allied Health Sciences",
  "Public Health (MPH)",
  "Social Sciences",
  "Environmental Sciences"
];

export const ROADMAP = [
  {
    phase: "Phase 1",
    timeline: "0–3 Months",
    status: "Current Phase",
    milestones: "Establish the core team, advisory board, institutional identity, and membership framework; design and run the collective's first public health campaign."
  },
  {
    phase: "Phase 2",
    timeline: "3–6 Months",
    status: "Upcoming",
    milestones: "Launch school and community outreach programmes, initiate foundational methodology workshops, and formalize early campus collaborations."
  },
  {
    phase: "Phase 3",
    timeline: "6–12 Months",
    status: "Planned",
    milestones: "Expand the student and regional coordinator network across Kerala; launch the Student Public Health Research Collaborative and structured mentorship; build institutional partnerships."
  },
  {
    phase: "Phase 4",
    timeline: "Beyond 12 Months",
    status: "Long-Term",
    milestones: "Strengthen the Kerala-wide public health ecosystem, operationalise structured field internships, and convene an annual Public Health Forum."
  }
];

export const ME_INDICATORS = [
  {
    metric: "Student & Institutional Participation",
    detail: "Active multidisciplinary student members, campus chapters, and institutional collaborators enrolled across Kerala."
  },
  {
    metric: "Campaign Reach & Community Engagement",
    detail: "Documented reach, community attendance, and feedback from evidence-based preventive health campaigns."
  },
  {
    metric: "School Programmes & Participation",
    detail: "Number of school health clubs, quizzes, and Young Public Health Champions cohorts conducted."
  },
  {
    metric: "Research Projects & Workshops",
    detail: "Student-led protocols initiated, methodology workshops held, and scholarly outputs mentored."
  },
  {
    metric: "Institutional Partnerships",
    detail: "Formal collaborations with medical colleges, health-science campuses, schools, and public health organisations."
  },
  {
    metric: "Digital Engagement",
    detail: "Reach and scientific literacy engagement across digital public health campaigns and monthly Public Health Conversations."
  },
  {
    metric: "Funding & Programme Sustainability",
    detail: "Diversified resource mobilisation, regulatory compliance, and transparent financial stewardship."
  }
];

export const FUNDING_STREAMS = [
  "Crowdfunding and small-scale individual contributions",
  "Donations and mission-aligned philanthropic support",
  "Institutional collaborations and shared academic/community resources",
  "National and international funding, strictly subject to applicable statutory regulations",
  "Transparent accounting, clear governance oversight, and open financial reporting"
];

export const MEMBERSHIP_CATEGORIES = [
  {
    name: "Founding Members",
    who: "Core architects stewarding governance, strategic direction, and institutional integrity."
  },
  {
    name: "Advisory Members",
    who: "Senior public health faculty, policy leaders, and practitioners guiding scientific rigor and mentorship."
  },
  {
    name: "Student Members",
    who: "Health-science and allied discipline undergraduates and postgraduates seeking field learning and research mentorship."
  },
  {
    name: "Youth Volunteers",
    who: "Students and young citizens mobilising schools, campuses, and communities for health literacy and advocacy."
  },
  {
    name: "Professional Members",
    who: "Clinicians, public health practitioners, technologists, and communicators contributing expertise and time."
  },
  {
    name: "Research Collaborators",
    who: "Investigators, biostatisticians, and social scientists co-leading studies and mentoring student cohorts."
  },
  {
    name: "Institutional Collaborators",
    who: "Medical colleges, universities, schools, NGOs, and civic organisations co-hosting programmes and field attachments."
  }
];

export const LONG_TERM_ASPIRATIONS = [
  "Build a sustainable, youth-led public health network spanning all districts of Kerala.",
  "Develop a generation of health-science students grounded in a rigorous public health perspective.",
  "Advance public health literacy and scientific temper across households, schools, and digital spaces.",
  "Mobilise communities and institutions toward enduring collective responsibility for health."
];
