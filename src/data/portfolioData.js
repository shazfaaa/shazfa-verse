export const PERSONAL_INFO = {
  name: "Shazfa Delphinia",
  fullName: "Shazfa Delphinia Arifinnisa Rasyid",
  role: "Business & System Analyst · Project Management",
  university: "Universitas Gunadarma",
  degree: "Information Systems",
  gpa: "3.73 / 4.00",
  location: "Bekasi, ID",
  email: "shazfa.delphinia@gmail.com",
  phone: "+62 811-9841-903",
  whatsappUrl: "https://wa.me/628119841903?text=Hi%20Shazfa!%20I'd%20love%20to%20connect%20for%20a%20project!",
  linkedinUrl: "https://linkedin.com/in/shazfadelphinia",
  instagramUrl: "https://instagram.com/shaz.faa",
  githubUrl: "https://github.com/shazfadelphinia",
};

const withBase = (path) => `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`;

const CERTIFICATES_DATA = {
  en: [
    {
      id: "bnsp-jwp",
      code: "CERT-01",
      badge: "CERTIFIED",
      title: "Junior Web Programmer Competency",
      issuer: "BNSP · LSP Universitas Gunadarma",
      meta: "Reg. No. TIK.705.01787.2026 · Jul 15, 2026",
      url: withBase("documents/sertifikat-bnsp-jwp.pdf"),
      ctaLabel: "Open PDF Certificate",
    },
    {
      id: "asah-2025",
      code: "CERT-02",
      badge: "ASAH 2025",
      title: "Front-End Web & Back-End with AI",
      issuer: "Asah · Dicoding & Accenture",
      meta: "ID: F891D5X1838 · Graduated · Jan 14, 2026",
      url: withBase("documents/sertifikat-asah-2025.pdf"),
      ctaLabel: "Open PDF Certificate",
    },
    {
      id: "cert-dbms",
      code: "CERT-03",
      badge: "DBMS",
      title: "Database Management System (DBMS)",
      issuer: "LEPKOM Universitas Gunadarma",
      meta: "Certificate Collection · Google Drive",
      url: "https://drive.google.com/drive/folders/1H-Uz_4Bt2qYfl3Ck88HDCbfBbqSJj3mi?usp=drive_link",
      ctaLabel: "Open Certificate (Drive)",
    },
    {
      id: "cert-pemrograman-web",
      code: "CERT-04",
      badge: "WEB DEV",
      title: "Web Programming",
      issuer: "Web Development Credentials",
      meta: "Certificate Collection · Google Drive",
      url: "https://drive.google.com/drive/folders/1Z3zYhNbyYy03gMqv8KxmGcGEppIocRkn?usp=drive_link",
      ctaLabel: "Open Certificate (Drive)",
    },
  ],
  id: [
    {
      id: "bnsp-jwp",
      code: "CERT-01",
      badge: "TERVERIFIKASI",
      title: "Okupasi Junior Web Programmer",
      issuer: "BNSP · LSP Universitas Gunadarma",
      meta: "No. Reg. TIK.705.01787.2026 · 15 Jul 2026",
      url: withBase("documents/sertifikat-bnsp-jwp.pdf"),
      ctaLabel: "Buka Sertifikat PDF",
    },
    {
      id: "asah-2025",
      code: "CERT-02",
      badge: "ASAH 2025",
      title: "Front-End Web & Back-End with AI",
      issuer: "Asah · Dicoding & Accenture",
      meta: "ID: F891D5X1838 · Lulus Penuh · 14 Jan 2026",
      url: withBase("documents/sertifikat-asah-2025.pdf"),
      ctaLabel: "Buka Sertifikat PDF",
    },
    {
      id: "cert-dbms",
      code: "CERT-03",
      badge: "DBMS",
      title: "Database Management System (DBMS)",
      issuer: "LEPKOM Universitas Gunadarma",
      meta: "Koleksi Sertifikat · Google Drive",
      url: "https://drive.google.com/drive/folders/1H-Uz_4Bt2qYfl3Ck88HDCbfBbqSJj3mi?usp=drive_link",
      ctaLabel: "Buka Sertifikat (Drive)",
    },
    {
      id: "cert-pemrograman-web",
      code: "CERT-04",
      badge: "WEB DEV",
      title: "Pemrograman Web",
      issuer: "Sertifikat & Kredensial Web",
      meta: "Koleksi Sertifikat · Google Drive",
      url: "https://drive.google.com/drive/folders/1Z3zYhNbyYy03gMqv8KxmGcGEppIocRkn?usp=drive_link",
      ctaLabel: "Buka Sertifikat (Drive)",
    },
  ],
};

const EXPERIENCE_TIMELINE_DATA = {
  en: [
    {
      year: "2026",
      badge: "CERTIFIED",
      title: "BNSP Certified — Junior Web Programmer",
      org: "BNSP · LSP Universitas Gunadarma",
      desc: "Earned the national competency certification in the Junior Web Programmer occupation (Reg. No. TIK.705.01787.2026) from BNSP through LSP Universitas Gunadarma.",
      tags: ["BNSP Certified", "Junior Web Programmer", "Web Competency"],
    },
    {
      year: "2025",
      badge: "LEADERSHIP & CAPSTONE",
      title: "Team Leader — Asah Capstone",
      org: "Dicoding & Accenture · Learnify AI Learning Companion",
      desc: "Led a cross-disciplinary team of 5 members in sprint planning and full-stack web development for Learnify using JavaScript, Node.js, and Supabase.",
      tags: ["Team Leader", "Full-Stack Web", "Asah 2025"],
    },
    {
      year: "2024",
      badge: "UI/UX & FRONTEND",
      title: "UI/UX Designer TechnoFair 11.0 & Web Dev Es Teh Paus",
      org: "Universitas Gunadarma UI/UX Competition · F&B Digital Platform",
      desc: "Designed the Unimate student collaboration platform using User-Centered Design (UCD) and built the interactive Es Teh Paus Ciracas website (RAD Method & Tea Match Quiz).",
      tags: ["Figma UCD", "RAD Method", "Black-Box Test"],
    },
    {
      year: "2022–2026",
      badge: "ACADEMIC & THESIS",
      title: "Information Systems — GPA 3.73 / 4.00 & RUNA Thesis",
      org: "Universitas Gunadarma · Depok, Indonesia",
      desc: "Pursued Information Systems focusing on business process analysis, UML/ERD modeling, UI/UX, and web engineering. Built the RUNA resident management system thesis using Laravel 12, Agile Scrum (3 Sprints), and UAT (94.5%).",
      tags: ["Information Systems", "Thesis (RUNA)", "Laravel 12 · Scrum"],
    },
    {
      year: "2021",
      badge: "UI/UX FOUNDATION",
      title: "UI/UX Designer — Arise Mental Health Companion",
      org: "Final Project (Team Collaboration)",
      desc: "Collaborated to design 30+ mobile interface screens for mental wellness (mood tracker, 4-4-4-4 box breathing, and teleconsultation flows) in Figma.",
      tags: ["Figma", "Design System", "Mobile UX"],
    },
  ],
  id: [
    {
      year: "2026",
      badge: "SERTIFIKASI",
      title: "BNSP — Okupasi Junior Web Programmer",
      org: "BNSP · LSP Universitas Gunadarma",
      desc: "Meraih sertifikasi kompetensi nasional Okupasi Junior Web Programmer (No. Reg. TIK.705.01787.2026) dari BNSP melalui LSP Universitas Gunadarma.",
      tags: ["Sertifikasi BNSP", "Junior Web Programmer", "Kompetensi Web"],
    },
    {
      year: "2025",
      badge: "KEPEMIMPINAN & CAPSTONE",
      title: "Team Leader — Asah Capstone",
      org: "Dicoding & Accenture · Learnify AI Learning Companion",
      desc: "Memimpin tim lintas disiplin (5 anggota) dalam perencanaan sprint serta pengembangan Full-Stack aplikasi web Learnify menggunakan JavaScript, Node.js, dan Supabase.",
      tags: ["Team Leader", "Full-Stack Web", "Asah 2025"],
    },
    {
      year: "2024",
      badge: "UI/UX & FRONTEND",
      title: "UI/UX Designer TechnoFair 11.0 & Web Dev Es Teh Paus",
      org: "Kompetisi UI/UX Gunadarma · Platform Digital F&B",
      desc: "Merancang platform kolaborasi mahasiswa Unimate dengan metode User-Centered Design (UCD) dan membangun website interaktif Es Teh Paus Ciracas (Metode RAD & Kuis Tea Match).",
      tags: ["Figma UCD", "Metode RAD", "Black-Box Test"],
    },
    {
      year: "2022–2026",
      badge: "AKADEMIK & SKRIPSI",
      title: "Sistem Informasi — IPK 3,73 / 4,00 & Skripsi RUNA",
      org: "Universitas Gunadarma · Depok, Indonesia",
      desc: "Menempuh studi Sistem Informasi dengan fokus analisis proses bisnis, UML/ERD, UI/UX, dan rekayasa web. Menyusun skripsi rancang bangun sistem manajemen warga RUNA menggunakan Laravel 12, metode Scrum (3 Sprint), dan UAT (94,5%).",
      tags: ["Sistem Informasi", "Skripsi (RUNA)", "Laravel 12 · Scrum"],
    },
    {
      year: "2021",
      badge: "FONDASI UI/UX",
      title: "UI/UX Designer — Arise Mental Health Companion",
      org: "Proyek Akhir (Kolaborasi Tim)",
      desc: "Berkolaborasi merancang 30+ layar antarmuka mobile untuk kesehatan mental (pelacak suasana hati, box breathing 4-4-4-4, dan alur telekonsultasi) menggunakan Figma.",
      tags: ["Figma", "Design System", "Mobile UX"],
    },
  ],
};

const UI_DESIGN_PROJECTS_DATA = {
  en: [
    {
      id: "arise-generation-girl",
      title: "Arise — Mental Health & Self-Care Companion",
      subtitle: "Final Project (Group Collaboration) · Comprehensive Mental Wellness Ecosystem (2021)",
      category: "ui-design",
      categoryLabel: "UI/UX Mobile App · Group Final Project",
      year: "2021",
      client: "Final Project (Group Collaboration)",
      role: "UI/UX Designer (Collaborative Team)",
      tools: ["Figma", "Design System", "User Research", "Wireframing", "Interactive Prototyping", "Mood Tracking UX"],
      coverImage: withBase("images/arise-cover.png"),
      galleryImages: [withBase("images/arise-cover.png")],
      figmaEmbedUrl: "https://embed.figma.com/design/cSHPgPlw24hsI3aJIT2dBv/Final-Project?node-id=0-1&embed-host=share",
      figmaShareUrl: "https://embed.figma.com/design/cSHPgPlw24hsI3aJIT2dBv/Final-Project?node-id=0-1&embed-host=share",
      summary: "An integrated mental health and self-care mobile app co-designed to address anxiety, isolation, and counseling needs during the pandemic—featuring a mood tracker, 4-4-4-4 box breathing, psychologist teleconsultation (chat, voice, video), podcasts, and a community forum.",
      overview: "Created in 2021 as a collaborative Final Project, Arise envisioned a digital safe space for users seeking emotional support and daily self-care habits. The app brings together 5 core pillars: Daily Mood & Activity Journaling, Online Counseling & Teleconsultation with verified psychologists, a Guided Box Breathing Timer for instant anxiety relief, a Peer Support Community Forum, and Wellness Podcasts & Articles.",
      challenge: "Designing a mental health app that feels warm, welcoming, and calming without clinical stiffness or stigma. The teleconsultation flow needed to feel private and trustworthy, while mood tracking and breathing exercises had to be accessible in seconds during acute stress or panic episodes.",
      solution: "Applied a warm peach and calming mint palette paired with inclusive illustrations. Designed an intuitive Discovery dashboard with quick navigation across the 5 pillars, a visual 4-phase Box Breathing module, weekly/monthly Mood Flow analytics charts, and an end-to-end psychologist booking and video call interface.",
      deliverables: [
        "30+ High-Fidelity Mobile App Screens in Figma",
        "Interactive Box Breathing Timer (4-4-4-4 Technique) Flow",
        "Mood Flow & Mood Count Emotional Analytics Charts",
        "Psychologist Directory & Booking System with Video/Voice Call UX",
        "Community Discussion Board & Curated Audio Podcast Player",
        "Calming Warm Pastel Design System & Component Library",
      ],
      colorPalette: ["#F9A174", "#FED5C2", "#97D2C5", "#2F4860", "#FFFFFF"],
      stats: [
        { label: "Screens Designed", value: "30+" },
        { label: "Core Modules", value: "5 Pillars" },
        { label: "Timeline", value: "2021" },
      ],
      designProcess: {
        methodology: "Design Thinking (Empathize → Prototype)",
        stages: [
          {
            id: "research",
            number: "01",
            shortTitle: "Research",
            title: "Empathize & Discovery Research",
            method: "Desk Research · Problem Observation · Pandemic Wellness Analysis",
            summary:
              "Before sketching any interface, the team mapped how isolation and academic/work pressure affected young adults' emotional wellbeing—and why many still hesitated to open existing mental health apps.",
            insights: [
              {
                title: "Clinical Stigma Creates Hesitation",
                desc: "Conventional healthcare interfaces felt cold and intimidating, discouraging users who simply needed a gentle emotional check-in.",
              },
              {
                title: "High Friction During Anxiety Spikes",
                desc: "When experiencing acute stress or panic, users cannot navigate nested menus—calming exercises must be reachable within 1–2 taps.",
              },
              {
                title: "Disconnected Self-Care Habits",
                desc: "Mood journaling, breathing timers, peer communities, and psychologist booking were scattered across separate apps.",
              },
            ],
            persona: {
              name: "Young Adult / University Student (18–25)",
              context: "Experiencing pandemic isolation, irregular sleep, and recurring anxiety",
              goals: [
                "Track daily emotional patterns without feeling judged",
                "Access quick grounding exercises during sudden stress",
                "Consult a verified psychologist privately from home",
              ],
              frustrations: [
                "Overwhelmed by clinical medical jargon and rigid booking forms",
                "Forgets to journal when the check-in process feels too long",
              ],
            },
          },
          {
            id: "define",
            number: "02",
            shortTitle: "Define",
            title: "Problem Framing & Design Goals",
            method: "How Might We (HMW) · Pain Point to Feature Mapping",
            summary:
              "Synthesized discovery findings into a clear problem statement and mapped every core user frustration directly to a focused product capability.",
            hmw: "How might we craft a warm, stigma-free digital safe space that pairs instant anxiety relief with private, approachable professional counseling?",
            mappings: [
              {
                pain: "Hard to recognize emotional triggers across busy weeks",
                goal: "One-tap daily mood & activity check-in with visual Mood Flow and Mood Count analytics.",
              },
              {
                pain: "Panic episodes require immediate, zero-distraction grounding",
                goal: "Dedicated 4-4-4-4 Box Breathing visual timer pinned directly inside the main Discovery Hub.",
              },
              {
                pain: "Anxiety around first-time therapy and rigid appointments",
                goal: "Transparent psychologist directory supporting Chat, Voice, and Video teleconsultation modes.",
              },
              {
                pain: "Feeling isolated when navigating emotional struggles alone",
                goal: "Moderated peer support Community Forum alongside curated wellness podcasts and articles.",
              },
            ],
          },
          {
            id: "ia-flow",
            number: "03",
            shortTitle: "IA & Flow",
            title: "Information Architecture & User Flow",
            method: "5-Pillar App Site Map · Critical Task Flow",
            summary:
              "Organized all wellness features into 5 balanced pillars anchored by a clear bottom navigation bar so every critical action stays shallow and predictable.",
            iaRoot: "Arise Discovery Hub",
            iaBranches: [
              { name: "Mood Journal", items: ["Daily Check-In", "Activity Tags", "Mood Flow Chart"] },
              { name: "Box Breathing", items: ["4-4-4-4 Visual Timer", "Guided Pacing", "Session Reset"] },
              { name: "Teleconsultation", items: ["Psychologist Directory", "Mode Select", "Booking & Call"] },
              { name: "Community", items: ["Support Threads", "Safe Sharing", "Peer Replies"] },
              { name: "Wellness Media", items: ["Audio Podcasts", "Guided Articles", "Saved Picks"] },
            ],
            flowTitle: "Critical Flow: Booking a Private Teleconsultation",
            userFlow: [
              "Open Discovery Hub",
              "Browse Verified Psychologists",
              "Pick Chat / Voice / Video",
              "Select Time Slot & Confirm",
              "Enter Private Session Room",
            ],
          },
          {
            id: "final-ui",
            number: "04",
            shortTitle: "Final UI",
            title: "Visual System, High-Fidelity UI & Prototyping",
            method: "Design System · 30+ Hi-Fi Screens · Interactive Figma Flow",
            summary:
              "Translated the information architecture and user flows into 30+ high-fidelity screens anchored by a calming warm peach & mint visual language, inclusive illustrations, and clickable Figma flows.",
            visualDecisions: [
              {
                title: "Therapeutic Pastel Palette",
                desc: "Paired Warm Peach (#F9A174) and Soft Mint (#97D2C5) with Deep Navy (#2F4860) typography to balance emotional warmth with strong readability.",
              },
              {
                title: "Reusable Component Library",
                desc: "Standardized mood badges, breathing indicators, session cards, and bottom navigation states for visual consistency across 30+ screens.",
              },
              {
                title: "End-to-End Clickable Prototype",
                desc: "Connected onboarding, mood logging, breathing timer, and psychologist booking into an interactive Figma prototype ready for peer walkthroughs.",
              },
            ],
            takeaways: [
              "Designing for sensitive domains requires stripping away clinical clutter in favor of warmth, clarity, and predictable navigation.",
              "Structuring information architecture and user flows early allowed our collaborative team to design 30+ screens consistently without rework.",
            ],
          },
        ],
      },
    },
    {
      id: "unimate-technofair",
      title: "Unimate — University Student Schedule & Team Collaboration Platform",
      subtitle: "Proposal & UI/UX Design TechnoFair 11.0 (Universitas Gunadarma 2024)",
      category: "ui-design",
      categoryLabel: "UI/UX Web Platform · TechnoFair 11.0",
      year: "2024",
      client: "TechnoFair 11.0 UI/UX Competition",
      role: "UI/UX Designer",
      tools: ["Figma", "User-Centered Design (UCD)", "Wireframing", "Interactive Prototyping", "Design System"],
      coverImage: withBase("images/unimate-cover.png"),
      galleryImages: [withBase("images/unimate-cover.png")],
      figmaEmbedUrl: "https://embed.figma.com/design/IfRgGpnbhWPbpNPQuABHs9/UI-UX-Technofair?node-id=0-1&embed-host=share",
      figmaShareUrl: "https://www.figma.com/proto/IfRgGpnbhWPbpNPQuABHs9/UI%2FUX-Technofair?node-id=0-1&t=QmSdZphPMTJahBvo-1",
      summary: "A responsive tablet and desktop web platform designed for the TechnoFair 11.0 competition (Universitas Gunadarma). Unimate unifies centralized academic scheduling (Scheduling, To-Do List, Notes) and team collaboration (Team Up & Discuss Zone) to solve fragmented schedules and free-rider issues.",
      overview: "Designed for the TechnoFair 11.0 UI/UX Design Competition at Universitas Gunadarma (2024). Unimate was born from observing everyday student pain points: fragmented scheduling apps making priority tracking difficult, and group projects suffering from uneven task distribution. Guided by the tagline 'Fast, Reliable, and Smart Studying', Unimate adapts cleanly across tablet and desktop viewports.",
      challenge: "Students often lose efficiency when class schedules, assignments, and organization commitments live across disconnected apps. Group assignments also frequently suffer from the 'free rider' problem due to a lack of transparent task delegation and centralized project communication.",
      solution: "Applied the 4-stage User-Centered Design (UCD) methodology—Plan, Context of Use, User Requirements, and Solution Design/Evaluation. Built a unified Dashboard with deadline timelines, hourly Scheduling with integrated To-Do Lists & Notes, 'Team Up' for transparent task assignment with reminder nudges, and 'Discuss Zone' for direct and group messaging.",
      deliverables: [
        "Complete UI/UX Design Competition Proposal (TechnoFair 11.0)",
        "4-Stage User-Centered Design (UCD) Research & Application",
        "Interactive High-Fidelity Web Prototype in Figma (Desktop & Tablet)",
        "Full Wireframe Suite (Dashboard, Team Up, Messages, Schedule, Settings)",
        "Integrated 'Team Up' & 'Discuss Zone' Collaboration Workflows",
        "Detailed Hourly Scheduler & Priority Task Management UI",
      ],
      colorPalette: ["#2F4860", "#7DA7D9", "#DCEEFF", "#FFF7CC", "#FFFFFF"],
      stats: [
        { label: "Competition", value: "TechnoFair 11.0" },
        { label: "Methodology", value: "UCD Framework" },
        { label: "Platform", value: "Web & Tablet UI" },
      ],
      designProcess: {
        methodology: "User-Centered Design (UCD) 4-Stage Framework",
        stages: [
          {
            id: "research",
            number: "01",
            shortTitle: "Context of Use",
            title: "UCD Stage 1 — Plan & Context of Use",
            method: "User-Centered Design (UCD) · Student Academic Workflow Observation",
            summary:
              "Started by studying how university students coordinate lectures, overlapping deadlines, campus organizations, and group coursework across laptops and tablets.",
            insights: [
              {
                title: "Fragmented Productivity Tools",
                desc: "Class timetables, task checklists, lecture notes, and group chats are scattered across multiple apps, making weekly priorities hard to see at a glance.",
              },
              {
                title: "The Group Project 'Free Rider' Friction",
                desc: "Without visible task ownership and deadlines, team assignments often end up unevenly distributed right before submission.",
              },
              {
                title: "Desktop & Tablet Study Switching",
                desc: "Students draft deliverables on laptops and review schedules or notes on tablets, demanding a consistent multi-viewport workspace.",
              },
            ],
            persona: {
              name: "Active Undergraduate Student (18–23)",
              context: "Balancing 6+ courses, group projects, and campus organizations across laptop & tablet",
              goals: [
                "See daily hourly classes, deadlines, and notes in one unified view",
                "Split group work fairly with transparent progress visibility",
                "Keep project discussions separate from noisy personal chats",
              ],
              frustrations: [
                "Constantly switching apps causes forgotten assignments and missed meetings",
                "Awkwardness when reminding inactive teammates about unfinished tasks",
              ],
            },
          },
          {
            id: "define",
            number: "02",
            shortTitle: "Requirements",
            title: "UCD Stage 2 — Specify User Requirements",
            method: "How Might We · Requirement Specification",
            summary:
              "Translated observed academic friction into concrete user requirements centered on the product promise: 'Fast, Reliable, and Smart Studying'.",
            hmw: "How might we combine personal hourly academic planning and transparent group accountability into one calm workspace for students?",
            mappings: [
              {
                pain: "Timetable, tasks, and class notes live in separate tools",
                goal: "Centralized Dashboard timeline + hourly Schedule grid paired directly with To-Do Lists and Notes.",
              },
              {
                pain: "Uneven teamwork and unmonitored group deadlines ('free riders')",
                goal: "'Team Up' module with explicit per-member task allocation, status tracking, and built-in reminder nudges.",
              },
              {
                pain: "Important project links and decisions get buried in personal chats",
                goal: "Dedicated 'Discuss Zone' separating direct teammate messages and structured project channels.",
              },
              {
                pain: "Cramped or inconsistent layouts between laptop and tablet screens",
                goal: "Adaptive web and tablet grid preserving sidebar navigation and comfortable touch/click targets.",
              },
            ],
          },
          {
            id: "ia-flow",
            number: "03",
            shortTitle: "IA & Flow",
            title: "UCD Stage 3 — Information Architecture & User Flow",
            method: "Workspace Site Map · Collaborative Task Flow",
            summary:
              "Designed a flat, persistent sidebar architecture across 5 core modules so students can jump between personal scheduling and team execution in one click.",
            iaRoot: "Unimate Workspace Sidebar",
            iaBranches: [
              { name: "Dashboard", items: ["Upcoming Deadlines", "Today Overview", "Quick Summary"] },
              { name: "Schedule", items: ["Hourly Time Grid", "Integrated To-Do", "Quick Study Notes"] },
              { name: "Team Up", items: ["Group Spaces", "Member Task Split", "Reminder Nudges"] },
              { name: "Discuss Zone", items: ["Project Channels", "Direct Messages", "File & Note Context"] },
              { name: "Settings", items: ["Profile & Courses", "Notifications", "Viewport Preferences"] },
            ],
            flowTitle: "Core Flow: Transparent Group Task Delegation (Team Up)",
            userFlow: [
              "Open Team Up Workspace",
              "Create Group Project",
              "Assign Member Tasks & Due Dates",
              "Track Progress & Send Nudges",
              "Sync in Discuss Zone",
            ],
          },
          {
            id: "final-ui",
            number: "04",
            shortTitle: "Final UI",
            title: "UCD Stage 4 — High-Fidelity UI, Prototype & Evaluation",
            method: "Responsive Hi-Fi Prototype · Scenario Walkthrough Evaluation",
            summary:
              "Translated the workspace architecture and collaboration flows into a cohesive desktop and tablet Figma prototype backed by the TechnoFair 11.0 competition proposal and scenario-based UX evaluation.",
            visualDecisions: [
              {
                title: "Focused Academic Palette",
                desc: "Applied Deep Navy (#2F4860) and Soft Cobalt (#7DA7D9) on clean white/ice surfaces to sustain focus during long study sessions without visual fatigue.",
              },
              {
                title: "Clear Priority Signaling",
                desc: "Used subtle warm accents (#FFF7CC) strictly for upcoming deadlines and active task nudges so urgent items stand out cleanly.",
              },
              {
                title: "Scenario-Based Evaluation",
                desc: "Walked through key student tasks—scheduling hourly classes, delegating group tasks, and messaging teammates—to verify minimal click depth across desktop and tablet.",
              },
            ],
            takeaways: [
              "Following the 4-stage UCD framework kept every UI screen directly tied to a real student pain point rather than decorative features.",
              "Structuring workspace hierarchy and task flows early made adapting the interface between desktop and tablet viewports seamless.",
            ],
          },
        ],
      },
    },
  ],
  id: [
    {
      id: "arise-generation-girl",
      title: "Arise — Sahabat Kesehatan Mental & Perawatan Diri",
      subtitle: "Proyek Akhir (Kolaborasi Tim) · Ekosistem Kesehatan Mental Terpadu (2021)",
      category: "ui-design",
      categoryLabel: "Aplikasi Mobile UI/UX · Proyek Akhir",
      year: "2021",
      client: "Proyek Akhir (Kolaborasi Tim)",
      role: "UI/UX Designer (Tim Kolaborasi)",
      tools: ["Figma", "Design System", "Riset Pengguna", "Wireframing", "Prototipe Interaktif", "UX Pelacakan Emosi"],
      coverImage: withBase("images/arise-cover.png"),
      galleryImages: [withBase("images/arise-cover.png")],
      figmaEmbedUrl: "https://embed.figma.com/design/cSHPgPlw24hsI3aJIT2dBv/Final-Project?node-id=0-1&embed-host=share",
      figmaShareUrl: "https://embed.figma.com/design/cSHPgPlw24hsI3aJIT2dBv/Final-Project?node-id=0-1&embed-host=share",
      summary: "Aplikasi mobile kesehatan mental dan self-care terpadu yang dirancang bersama tim untuk menjawab kecemasan, isolasi, dan kebutuhan konseling psikologis—menampilkan mood tracker, box breathing 4-4-4-4, telekonsultasi psikolog (chat, suara, video), podcast, serta forum komunitas.",
      overview: "Dibuat pada tahun 2021 sebagai Proyek Akhir berkelompok, Arise mengusung visi menciptakan ruang aman digital (safe space) bagi pengguna yang membutuhkan dukungan emosional dan self-care rutin. Aplikasi ini memadukan 5 pilar utama: Jurnal Suasana Hati Harian, Konseling & Telekonsultasi Daring bersama psikolog terverifikasi, Timer Box Breathing Terpandu untuk pereda cemas instan, Forum Komunitas Saling Dukung, serta Podcast & Artikel Kesehatan Mental.",
      challenge: "Mendesain aplikasi kesehatan mental yang ramah, hangat, dan menenangkan tanpa menimbulkan stigma medis atau kesan kaku. Alur telekonsultasi harus terasa privat dan terpercaya, sementara fitur pelacakan emosi dan latihan pernapasan harus dapat diakses dalam hitungan detik saat pengguna mengalami kecemasan mendadak.",
      solution: "Menerapkan palet warna warm peach dan calming mint yang hangat dan terapeutik, dilengkapi ilustrasi yang inklusif. Merancang dashboard Discovery intuitif dengan navigasi 5 pilar utama, modul Box Breathing dengan timer visual 4 fase, grafik analitik Mood Flow mingguan/bulanan, serta alur booking dan panggilan video telekonsultasi psikolog.",
      deliverables: [
        "30+ Layar Aplikasi Mobile High-Fidelity di Figma",
        "Alur Interaktif Timer Box Breathing (Teknik 4-4-4-4)",
        "Grafik Analitik Emosi Mood Flow & Mood Count",
        "Direktori & Sistem Pemesanan Psikolog (Chat, Suara & Video Call)",
        "Forum Diskusi Komunitas & Pemutar Podcast Terkurasi",
        "Design System & Pustaka Komponen Pastel yang Menenangkan",
      ],
      colorPalette: ["#F9A174", "#FED5C2", "#97D2C5", "#2F4860", "#FFFFFF"],
      stats: [
        { label: "Layar Dirancang", value: "30+" },
        { label: "Modul Inti", value: "5 Pilar" },
        { label: "Tahun", value: "2021" },
      ],
      designProcess: {
        methodology: "Design Thinking (Empathize → Prototype)",
        stages: [
          {
            id: "research",
            number: "01",
            shortTitle: "Riset",
            title: "Empathize & Riset Eksplorasi",
            method: "Desk Research · Observasi Masalah · Analisis Kesehatan Mental Pandemi",
            summary:
              "Sebelum menggambar tampilan antarmuka, tim memetakan dampak isolasi dan tekanan harian pada kesehatan emosional anak muda—serta alasan mengapa banyak pengguna masih enggan membuka aplikasi konseling.",
            insights: [
              {
                title: "Stigma & Kesan Medis yang Kaku",
                desc: "Aplikasi kesehatan yang terlalu klinis terasa mengintimidasi; pengguna membutuhkan ruang digital yang hangat dan tidak menghakimi.",
              },
              {
                title: "Hambatan Akses saat Cemas Mendadak",
                desc: "Saat mengalami stres atau panik, pengguna tidak sanggup membuka menu bertingkat—fitur penenang harus bisa diakses dalam 1–2 ketukan.",
              },
              {
                title: "Kebiasaan Self-Care Masih Terpisah-pisah",
                desc: "Jurnal emosi, latihan napas, forum dukungan, dan jadwal psikolog sebelumnya tersebar di berbagai aplikasi berbeda.",
              },
            ],
            persona: {
              name: "Mahasiswa / Dewasa Muda (18–25 Tahun)",
              context: "Menghadapi isolasi pandemi, jadwal tidur tidak teratur, dan kecemasan berulang",
              goals: [
                "Mencatat pola emosi harian tanpa merasa dihakimi",
                "Mengakses teknik relaksasi cepat saat stres muncul tiba-tiba",
                "Berkonsultasi dengan psikolog terverifikasi secara privat dari rumah",
              ],
              frustrations: [
                "Canggung dengan istilah medis yang kaku dan formulir booking panjang",
                "Sering berhenti mencatat mood jika alur input terasa terlalu rumit",
              ],
            },
          },
          {
            id: "define",
            number: "02",
            shortTitle: "Perumusan",
            title: "Perumusan Masalah & Tujuan Desain",
            method: "How Might We (HMW) · Pemetaan Kendala ke Fitur",
            summary:
              "Menyintesis temuan riset menjadi rumusan masalah yang jelas, lalu memetakan setiap kendala pengguna secara langsung ke solusi fitur yang terukur.",
            hmw: "Bagaimana kita dapat merancang ruang aman digital yang hangat dan bebas stigma, memadukan pereda cemas instan dengan konseling profesional yang privat?",
            mappings: [
              {
                pain: "Sulit mengenali pemicu perubahan emosi sepanjang minggu",
                goal: "Check-in suasana hati & aktivitas harian cepat lengkap dengan grafik Mood Flow dan Mood Count.",
              },
              {
                pain: "Saat panik, butuh panduan menenangkan diri tanpa distraksi",
                goal: "Timer visual Box Breathing 4-4-4-4 yang langsung mudah dijangkau dari halaman utama Discovery.",
              },
              {
                pain: "Ragu memulai sesi konseling pertama karena format yang kaku",
                goal: "Direktori psikolog transparan dengan pilihan sesi fleksibel: Chat, Suara, dan Video Call.",
              },
              {
                pain: "Merasa sendirian saat menghadapi tekanan emosional",
                goal: "Forum Komunitas saling dukung yang aman dilengkapi podcast dan artikel kesehatan mental.",
              },
            ],
          },
          {
            id: "ia-flow",
            number: "03",
            shortTitle: "IA & Alur",
            title: "Arsitektur Informasi & User Flow",
            method: "Peta Situs 5 Pilar · Alur Tugas Utama",
            summary:
              "Menyusun seluruh fitur perawatan diri ke dalam 5 pilar seimbang dengan navigasi bawah yang konsisten agar setiap aksi penting tetap dangkal dan mudah ditebak.",
            iaRoot: "Arise Discovery Hub",
            iaBranches: [
              { name: "Jurnal Mood", items: ["Check-In Harian", "Tag Aktivitas", "Grafik Mood Flow"] },
              { name: "Box Breathing", items: ["Timer Visual 4-4-4-4", "Panduan Ritme", "Ulang Sesi"] },
              { name: "Telekonsultasi", items: ["Direktori Psikolog", "Pilih Mode Sesi", "Booking & Panggilan"] },
              { name: "Komunitas", items: ["Topik Dukungan", "Berbagi Aman", "Balasan Sebaya"] },
              { name: "Media Wellness", items: ["Podcast Audio", "Artikel Terkurasi", "Simpan Favorit"] },
            ],
            flowTitle: "Alur Utama: Pemesanan Telekonsultasi Privat",
            userFlow: [
              "Buka Discovery Hub",
              "Pilih Psikolog Terverifikasi",
              "Tentukan Chat / Suara / Video",
              "Pilih Jadwal & Konfirmasi",
              "Masuk Ruang Konsultasi Privat",
            ],
          },
          {
            id: "final-ui",
            number: "04",
            shortTitle: "UI Final",
            title: "Sistem Visual, UI High-Fidelity & Prototipe",
            method: "Design System · 30+ Layar Hi-Fi · Prototipe Figma Interaktif",
            summary:
              "Menerjemahkan arsitektur informasi dan alur pengguna menjadi 30+ layar high-fidelity dengan palet warna warm peach & mint yang menenangkan, ilustrasi inklusif, serta prototipe interaktif.",
            visualDecisions: [
              {
                title: "Palet Pastel yang Menenangkan",
                desc: "Memadukan Warm Peach (#F9A174) dan Soft Mint (#97D2C5) dengan tipografi Deep Navy (#2F4860) untuk keseimbangan kehangatan dan keterbacaan.",
              },
              {
                title: "Pustaka Komponen Konsisten",
                desc: "Menstandarkan ikon mood, indikator pernapasan, kartu psikolog, dan navigasi bawah agar 30+ layar tetap seragam.",
              },
              {
                title: "Prototipe Interaktif End-to-End",
                desc: "Menghubungkan alur onboarding, pelacakan emosi, box breathing, hingga booking telekonsultasi dalam prototipe Figma yang siap diuji coba.",
              },
            ],
            takeaways: [
              "Mendesain produk kesehatan mental menuntut penghapusan kesan klinis yang kaku demi kehangatan, kejelasan, dan navigasi yang menenangkan.",
              "Penyusunan arsitektur informasi dan alur pengguna di awal membantu tim kolaborasi menyelesaikan 30+ layar secara konsisten tanpa revisi berulang.",
            ],
          },
        ],
      },
    },
    {
      id: "unimate-technofair",
      title: "Unimate — Platform Jadwal & Kolaborasi Tim Mahasiswa",
      subtitle: "Proposal & Desain UI/UX TechnoFair 11.0 (Universitas Gunadarma 2024)",
      category: "ui-design",
      categoryLabel: "Platform Web UI/UX · TechnoFair 11.0",
      year: "2024",
      client: "Kompetisi UI/UX TechnoFair 11.0",
      role: "UI/UX Designer",
      tools: ["Figma", "User-Centered Design (UCD)", "Wireframing", "Prototipe Interaktif", "Design System"],
      coverImage: withBase("images/unimate-cover.png"),
      galleryImages: [withBase("images/unimate-cover.png")],
      figmaEmbedUrl: "https://embed.figma.com/design/IfRgGpnbhWPbpNPQuABHs9/UI-UX-Technofair?node-id=0-1&embed-host=share",
      figmaShareUrl: "https://www.figma.com/proto/IfRgGpnbhWPbpNPQuABHs9/UI%2FUX-Technofair?node-id=0-1&t=QmSdZphPMTJahBvo-1",
      summary: "Platform web responsif (tablet & desktop) yang dirancang untuk kompetisi TechnoFair 11.0 (Universitas Gunadarma). Unimate menyatukan penjadwalan akademik terpusat (Scheduling, To-Do List, Notes) serta sarana kerja kelompok (Team Up & Discuss Zone) untuk mengatasi jadwal tersebar dan masalah ketimpangan kerja tim.",
      overview: "Dirancang untuk kompetisi Desain UI/UX TechnoFair 11.0 di Universitas Gunadarma (2024). Unimate lahir dari observasi kehidupan mahasiswa: banyaknya aplikasi jadwal yang terfragmentasi sehingga sulit memantau prioritas, serta kendala kerja kelompok di mana pembagian tugas sering tidak merata. Mengusung tagline 'Fast, Reliable, and Smart Studying', Unimate dirancang responsif untuk perangkat tablet maupun desktop.",
      challenge: "Mahasiswa sering mengalami inefisiensi karena jadwal kuliah, tugas, dan kegiatan organisasi tersebar di berbagai aplikasi tanpa satu gambaran utuh. Selain itu, dalam tugas kelompok kerap muncul masalah 'free rider' karena kurangnya transparansi pembagian tugas dan kanal diskusi terpusat.",
      solution: "Menerapkan 4 tahap metodologi User-Centered Design (UCD)—Plan, Context of Use, User Requirements, hingga Solution Design & Evaluation. Menyediakan Dashboard terpusat dengan lini masa tenggat, fitur penjadwalan per jam dengan To-Do List & Catatan, modul kolaborasi 'Team Up' untuk pembagian tugas dan pengingat otomatis, serta 'Discuss Zone' untuk obrolan tim.",
      deliverables: [
        "Dokumen Proposal Desain UI/UX Lengkap (TechnoFair 11.0)",
        "Penerapan Metodologi User-Centered Design (UCD) 4 Tahap",
        "Prototipe Web Interaktif High-Fidelity di Figma (Desktop & Tablet)",
        "Set Wireframe Lengkap (Dashboard, Team Up, Messages, Schedule, Settings)",
        "Alur Kolaborasi Terintegrasi 'Team Up' & 'Discuss Zone'",
        "Sistem Pengelola Tugas & Penjadwalan Terperinci per Jam",
      ],
      colorPalette: ["#2F4860", "#7DA7D9", "#DCEEFF", "#FFF7CC", "#FFFFFF"],
      stats: [
        { label: "Kompetisi", value: "TechnoFair 11.0" },
        { label: "Metodologi", value: "Kerangka UCD" },
        { label: "Platform", value: "UI Web & Tablet" },
      ],
      designProcess: {
        methodology: "User-Centered Design (UCD) 4 Tahap",
        stages: [
          {
            id: "research",
            number: "01",
            shortTitle: "Konteks",
            title: "UCD Tahap 1 — Plan & Context of Use",
            method: "User-Centered Design (UCD) · Observasi Alur Kerja Mahasiswa",
            summary:
              "Dimulai dengan mengamati bagaimana mahasiswa mengatur jadwal kuliah, tenggat tugas, organisasi kampus, serta kerja kelompok menggunakan laptop dan tablet.",
            insights: [
              {
                title: "Aplikasi Produktivitas Terfragmentasi",
                desc: "Jadwal kuliah, to-do list, catatan, dan obrolan kelompok tersebar di banyak aplikasi berbeda sehingga prioritas mingguan sulit dipantau utuh.",
              },
              {
                title: "Masalah 'Free Rider' dalam Kerja Kelompok",
                desc: "Tanpa kejelasan pembagian tugas dan progres yang transparan, beban tugas kelompok kerap menumpuk di sebagian anggota saja.",
              },
              {
                title: "Perpindahan Perangkat Laptop & Tablet",
                desc: "Mahasiswa mengerjakan tugas di laptop namun sering mengecek jadwal atau catatan di tablet, sehingga butuh tata letak lintas layar yang konsisten.",
              },
            ],
            persona: {
              name: "Mahasiswa Aktif Sarjana (18–23 Tahun)",
              context: "Menjalani banyak mata kuliah, proyek kelompok, dan kegiatan kampus di laptop & tablet",
              goals: [
                "Melihat jadwal per jam, tenggat tugas, dan catatan dalam satu layar terpadu",
                "Membagi tugas kelompok secara adil dengan status progres transparan",
                "Memisahkan diskusi proyek kuliah dari obrolan pribadi",
              ],
              frustrations: [
                "Sering lupa tenggat karena harus berpindah-pindah banyak aplikasi",
                "Merasa sungkan saat harus menagih progres anggota tim yang pasif",
              ],
            },
          },
          {
            id: "define",
            number: "02",
            shortTitle: "Kebutuhan",
            title: "UCD Tahap 2 — Spesifikasi Kebutuhan Pengguna",
            method: "How Might We · Pemetaan Kebutuhan Fungsional",
            summary:
              "Menerjemahkan temuan lapangan menjadi kebutuhan fungsional yang selaras dengan janji utama produk: 'Fast, Reliable, and Smart Studying'.",
            hmw: "Bagaimana kita dapat menyatukan penjadwalan akademik per jam dan akuntabilitas tugas kelompok dalam satu ruang kerja yang rapi bagi mahasiswa?",
            mappings: [
              {
                pain: "Jadwal kuliah, tugas, dan catatan tersebar di aplikasi terpisah",
                goal: "Dashboard lini masa tenggat + penjadwalan per jam yang langsung terhubung dengan To-Do List dan Notes.",
              },
              {
                pain: "Pembagian kerja tim tidak merata dan memicu masalah 'free rider'",
                goal: "Modul 'Team Up' dengan penugasan per anggota, pelacakan status, serta tombol pengingat (reminder nudge).",
              },
              {
                pain: "Diskusi dan tautan tugas kelompok tenggelam di chat pribadi",
                goal: "'Discuss Zone' khusus yang memisahkan pesan langsung anggota dan kanal grup proyek.",
              },
              {
                pain: "Tampilan kurang nyaman saat beralih dari desktop ke tablet",
                goal: "Grid responsif web & tablet yang mempertahankan sidebar rapi dan target sentuh yang lega.",
              },
            ],
          },
          {
            id: "ia-flow",
            number: "03",
            shortTitle: "IA & Alur",
            title: "UCD Tahap 3 — Arsitektur Informasi & User Flow",
            method: "Peta Navigasi Workspace · Alur Kolaborasi Tim",
            summary:
              "Merancang navigasi sidebar datar berisi 5 modul inti agar mahasiswa bisa berpindah dari jadwal pribadi ke koordinasi tim hanya dalam satu klik.",
            iaRoot: "Sidebar Ruang Kerja Unimate",
            iaBranches: [
              { name: "Dashboard", items: ["Lini Masa Tenggat", "Ringkasan Hari Ini", "Ikhtisar Cepat"] },
              { name: "Schedule", items: ["Grid Jam Kuliah", "To-Do Terintegrasi", "Catatan Cepat"] },
              { name: "Team Up", items: ["Ruang Proyek", "Pembagian Tugas", "Pengingat Anggota"] },
              { name: "Discuss Zone", items: ["Kanal Grup Proyek", "Pesan Langsung", "Konteks Berkas"] },
              { name: "Settings", items: ["Profil & Mata Kuliah", "Notifikasi", "Preferensi Tampilan"] },
            ],
            flowTitle: "Alur Utama: Pembagian Tugas Kelompok Transparan (Team Up)",
            userFlow: [
              "Buka Modul Team Up",
              "Buat Ruang Proyek Kelompok",
              "Tetapkan Tugas & Tenggat Anggota",
              "Pantau Progres & Kirim Pengingat",
              "Diskusi di Discuss Zone",
            ],
          },
          {
            id: "final-ui",
            number: "04",
            shortTitle: "UI Final",
            title: "UCD Tahap 4 — UI High-Fidelity, Prototipe & Evaluasi",
            method: "Prototipe Responsif Hi-Fi · Evaluasi Skenario Pengguna",
            summary:
              "Menerjemahkan arsitektur ruang kerja dan alur kolaborasi menjadi prototipe Figma high-fidelity untuk desktop dan tablet lengkap dengan dokumen proposal kompetisi TechnoFair 11.0.",
            visualDecisions: [
              {
                title: "Palet Fokus Akademik",
                desc: "Menggunakan Deep Navy (#2F4860) dan Soft Cobalt (#7DA7D9) di atas kanvas putih bersih agar nyaman dilihat saat belajar dalam durasi lama.",
              },
              {
                title: "Penanda Prioritas yang Jelas",
                desc: "Memanfaatkan aksen kuning lembut (#FFF7CC) khusus untuk tenggat dekat dan pengingat aktif agar prioritas langsung terlihat.",
              },
              {
                title: "Evaluasi Berbasis Skenario",
                desc: "Menguji skenario utama mahasiswa—mengatur jadwal per jam, membagi tugas tim, dan koordinasi di Discuss Zone—untuk memastikan jumlah klik seminimal mungkin.",
              },
            ],
            takeaways: [
              "Menerapkan 4 tahap UCD memastikan setiap layar UI benar-benar berangkat dari masalah nyata mahasiswa, bukan sekadar estetika visual.",
              "Menyusun hierarki ruang kerja dan alur tugas sejak awal mempermudah penyesuaian tata letak antara desktop dan tablet.",
            ],
          },
        ],
      },
    },
  ],
};

const WEB_DEV_PROJECTS_DATA = {
  en: [
    {
      id: "learnify-dicoding",
      title: "Learnify — AI-Powered Learning Companion Platform",
      subtitle: "Capstone Project Asah led by Dicoding in association with Accenture (2025)",
      category: "web-dev",
      categoryLabel: "Agile Scrum · Capstone Delivery",
      year: "2025",
      client: "Asah led by Dicoding in association with Accenture",
      role: "Team Leader & Project Coordinator",
      cardMeta: "5 Members · 5 Core Features · Scrum",
      tools: ["Agile Scrum", "Sprint Planning", "Git & GitHub", "REST API", "Supabase", "JavaScript", "Vercel"],
      coverImage: withBase("images/learnify-cover.png"),
      galleryImages: [withBase("images/learnify-cover.png")],
      liveUrl: "https://learnify-capstone.vercel.app/index.html",
      githubUrl: "https://github.com/shazfa-delphinia/learnify-frontend",
      summary: "As Team Leader, coordinated a 5-member cross-functional team (3 web developers & 2 machine learning developers) to build Learnify—an AI-powered learning companion platform with 5 core features.",
      overview: "Built during the Asah program led by Dicoding in association with Accenture (Aug 2025 – Jan 2026). Served as Team Leader and Full-Stack Web Developer, overseeing task allocation, sprint timelines, and Git/GitHub collaboration across 3 web developers and 2 machine learning developers to deliver 5 core features.",
      challenge: "Many learners drop out of online courses prematurely because generic onboarding fails to adapt content to their actual interests and baseline skill levels.",
      solution: "Paired a responsive web interface with a tiered interest and skill assessment that generates tailored learning roadmaps across 5 core features, backed by RESTful APIs and Supabase for user accounts and ongoing progress tracking.",
      deliverables: [
        "Responsive Full-Stack Web Application (Deployed on Vercel)",
        "Interactive Interest & Skill-Level Assessment Flow",
        "Personalized Learning Roadmap Recommendations (5 Core Features)",
        "Front-End & Back-End API Integration with Supabase",
        "Collaborative Sprint Planning & Git/GitHub Team Workflows",
      ],
      colorPalette: ["#2F4860", "#7DA7D9", "#DCEEFF", "#FFF7CC", "#FFFFFF"],
      stats: [
        { label: "Project Role", value: "Team Leader" },
        { label: "Capstone Team", value: "5 Members" },
        { label: "Core Features", value: "5 Features" },
      ],
    },
    {
      id: "runa-citizen-management",
      title: "RUNA — Resident Unified Network Application",
      subtitle: "Undergraduate Thesis Project · Resident Management Information System for Tiara Residence",
      category: "web-dev",
      categoryLabel: "System Delivery · 3 Scrum Sprints",
      year: "2026",
      client: "Perumahan Tiara Residence",
      role: "System Analyst & Project Lead",
      cardMeta: "33 Reqs → 9 Features · 29/29 Tests",
      tools: ["Draw.io", "Figma", "MySQL", "Scrum", "Laravel 12", "PHP"],
      coverImage: withBase("images/runa-cover.png"),
      galleryImages: [
        withBase("images/runa-cover.png"),
        withBase("images/runa-web-visual.png"),
        withBase("images/runa-app-icon.png"),
      ],
      galleryLabels: ["Dashboard Preview", "Web Architecture Visual", "App Identity Icon"],
      liveUrl: "https://runa-resident.site.je/login",
      figmaEmbedUrl: "https://embed.figma.com/design/dMatxChKbAEpks208WCVu1/RUNA-%E2%80%94-High-Fidelity-Wireframes?node-id=0-1&embed-host=share",
      figmaShareUrl: "https://www.figma.com/design/dMatxChKbAEpks208WCVu1/RUNA-%E2%80%94-High-Fidelity-Wireframes?node-id=0-1",
      summary: "Analyzed and translated 33 functional requirements into 9 core features of RUNA—digitizing resident records, dues payments, monthly cash transparency, announcements, photo-supported complaint ticketing, and security contacts.",
      overview: "Completed as an undergraduate thesis project (Apr–Jul 2026), RUNA transforms manual neighborhood administration at Perumahan Tiara Residence into a structured, transparent web platform. Modeled with UML diagrams, a 3NF-normalized MySQL database, and UI designs across 3 Agile Scrum sprints—validated with a 100% pass rate across 29 black-box testing scenarios and a 94.5% UAT acceptance score (10 respondents, 16 items).",
      challenge: "Conventional paper ledgers for resident data and monthly dues were prone to record loss, discrepancies between residents and treasurers, poor financial transparency, and slow announcement/complaint handling.",
      solution: "Implemented a clean Laravel 12 MVC architecture backed by 3NF relational tables, role-based access control (Admin & Resident), transfer proof verification, automated cash ledger synchronization, and photo-attached complaint ticketing with status history.",
      deliverables: [
        "Live Deployed RUNA Web App (https://runa-resident.site.je/login)",
        "33 Functional Requirements Translated into 9 Core Features",
        "Complete UML Modeling (Draw.io) & UI Designs (Figma)",
        "3NF-Normalized MySQL Relational Database Architecture",
        "29/29 Black-Box Testing Scenarios Passed (100% Accuracy)",
        "User Acceptance Testing Report (94.5% Acceptance Score)",
      ],
      colorPalette: ["#415111", "#FCBF93", "#D2E186", "#F2E8DF", "#FBF7EF"],
      demoCredentials: {
        password: "password",
        accounts: [
          { role: "Resident", email: "warga@gmail.com", badge: "Resident Account Access" },
          { role: "Admin", email: "admin@gmail.com", badge: "Management / RT Access" },
        ],
      },
      stats: [
        { label: "UAT Score", value: "94.5% Accepted" },
        { label: "Black-Box Test", value: "29/29 Passed" },
        { label: "Scope Delivered", value: "9 Core Features" },
      ],
    },
    {
      id: "estehpaus-ciracas",
      title: "Es Teh Paus Ciracas — Interactive F&B Business Website",
      subtitle: "Interactive Website & 'Find Your Tea Match' Recommendation Quiz (RAD Method)",
      category: "web-dev",
      categoryLabel: "RAD Delivery · System Modeling",
      year: "2024",
      client: "Es Teh Paus Ciracas (Food & Beverage)",
      role: "System Analyst & Frontend Lead",
      cardMeta: "RAD Method · UML · 15/17 Valid",
      tools: ["UML Modeling", "RAD Method", "Black-Box Testing", "Figma", "JavaScript", "Bootstrap 5", "HTML5", "CSS3"],
      coverImage: withBase("images/estehpaus-cover.jpg"),
      galleryImages: [
        withBase("images/estehpaus-cover.jpg"),
        withBase("images/estehpaus-quiz.jpg"),
        withBase("images/estehpaus-bg-quiz.jpg"),
        withBase("images/estehpaus-logo.png"),
      ],
      galleryLabels: ["Banner & Main Menu", "Tea Match Quiz Feature", "Interactive Question UI", "Official Brand Logo"],
      liveUrl: "https://shazfaaaa.github.io/estehpaus-ciracas/",
      githubUrl: "https://github.com/shazfaaaa/estehpaus-ciracas",
      summary: "Designed and developed an interactive website for Es Teh Paus Ciracas (F&B) using Rapid Application Development (RAD)—featuring a 'Find Your Tea Match' interactive quiz that recommends beverages based on flavor preferences and mood.",
      overview: "An interactive web platform crafted for Es Teh Paus Ciracas to elevate digital brand visibility, streamline menu discovery, and engage customers online. Published via GitHub Pages with clear pricing, store location mapping, and social/delivery channel integration.",
      challenge: "First-time customers often hesitated when choosing from a broad menu without personalized guidance, while the business lacked a centralized digital hub for updated pricing, store directions, and online ordering links.",
      solution: "Executed 4 stages of Rapid Application Development (RAD)—Requirement Planning, User Design, Construction, and Testing/Feedback. Built the signature 'Find Your Tea Match' interactive quiz, full categorized menu catalog, UML system diagrams, and functional Black-Box validation (15/17 scenarios passed).",
      deliverables: [
        "Interactive Website Live on GitHub Pages",
        "'Find Your Tea Match' Interactive Flavor & Mood Recommendation Quiz",
        "Complete Menu Catalog with Pricing & Descriptions",
        "Store Location Map, Business Info & Social/Delivery Integration",
        "UML System Modeling (Use Case, Activity, Sequence Diagrams)",
        "Wireframes & UI Design in Figma",
        "Black-Box Functional Test Report (15/17 Scenarios Passed)",
      ],
      colorPalette: ["#1B4D3E", "#E8C547", "#F4F1DE", "#2F4860", "#FFFFFF"],
      stats: [
        { label: "Dev Method", value: "RAD Method" },
        { label: "Black-Box Test", value: "15/17 Valid" },
        { label: "Key Feature", value: "Tea Match Quiz" },
      ],
    },
  ],
  id: [
    {
      id: "learnify-dicoding",
      title: "Learnify — AI-Powered Learning Companion Platform",
      subtitle: "Capstone Project Asah bersama Dicoding & Accenture (2025)",
      category: "web-dev",
      categoryLabel: "Agile Scrum · Delivery Capstone",
      year: "2025",
      client: "Asah led by Dicoding in association with Accenture",
      role: "Team Leader & Koordinator Proyek",
      cardMeta: "5 Anggota · 5 Fitur Utama · Scrum",
      tools: ["Agile Scrum", "Sprint Planning", "Git & GitHub", "REST API", "Supabase", "JavaScript", "Vercel"],
      coverImage: withBase("images/learnify-cover.png"),
      galleryImages: [withBase("images/learnify-cover.png")],
      liveUrl: "https://learnify-capstone.vercel.app/index.html",
      githubUrl: "https://github.com/shazfa-delphinia/learnify-frontend",
      summary: "Sebagai Team Leader, memimpin tim lintas fungsi beranggotakan 5 orang (3 web developer & 2 machine learning developer) dalam mengembangkan Learnify—platform pendamping belajar berbasis AI dengan 5 fitur utama.",
      overview: "Dikembangkan dalam program Asah led by Dicoding in association with Accenture (Agu 2025 – Jan 2026). Berperan sebagai Team Leader sekaligus Full-Stack Web Developer dalam pembagian tugas, penyusunan jadwal sprint, dan koordinasi alur kerja Git/GitHub bersama 3 web developer serta 2 machine learning developer untuk menghadirkan 5 fitur utama.",
      challenge: "Banyak pengguna platform pembelajaran daring berhenti di tengah kursus karena proses onboarding yang masih generik dan belum menyesuaikan minat serta tingkat pemahaman awal pengguna.",
      solution: "Mengintegrasikan antarmuka web responsif dengan sistem asesmen minat dan keahlian bertingkat untuk merekomendasikan roadmap belajar yang terarah pada 5 fitur utama, terhubung dengan API backend dan Supabase.",
      deliverables: [
        "Aplikasi Web Full-Stack Responsif (Live di Vercel)",
        "Sistem Asesmen Minat & Level Kemampuan Interaktif",
        "Rekomendasi Roadmap Pembelajaran Terpersonalisasi (5 Fitur Utama)",
        "Integrasi API Front-End & Back-End dengan Supabase",
        "Manajemen Sprint & Kolaborasi Git/GitHub Tim Lintas Fungsi",
      ],
      colorPalette: ["#2F4860", "#7DA7D9", "#DCEEFF", "#FFF7CC", "#FFFFFF"],
      stats: [
        { label: "Peran Proyek", value: "Team Leader" },
        { label: "Tim Capstone", value: "5 Anggota" },
        { label: "Fitur Utama", value: "5 Fitur" },
      ],
    },
    {
      id: "runa-citizen-management",
      title: "RUNA — Resident Unified Network Application",
      subtitle: "Proyek Skripsi · Sistem Informasi Manajemen Warga Perumahan Tiara Residence",
      category: "web-dev",
      categoryLabel: "Delivery Sistem · 3 Sprint Scrum",
      year: "2026",
      client: "Perumahan Tiara Residence",
      role: "System Analyst & Lead Proyek",
      cardMeta: "33 Kebutuhan → 9 Fitur · 29/29 Test",
      tools: ["Draw.io", "Figma", "MySQL", "Scrum", "Laravel 12", "PHP"],
      coverImage: withBase("images/runa-cover.png"),
      galleryImages: [
        withBase("images/runa-cover.png"),
        withBase("images/runa-web-visual.png"),
        withBase("images/runa-app-icon.png"),
      ],
      galleryLabels: ["Pratinjau Dashboard", "Visual Arsitektur Web", "Ikon Identitas Aplikasi"],
      liveUrl: "https://runa-resident.site.je/login",
      figmaEmbedUrl: "https://embed.figma.com/design/dMatxChKbAEpks208WCVu1/RUNA-%E2%80%94-High-Fidelity-Wireframes?node-id=0-1&embed-host=share",
      figmaShareUrl: "https://www.figma.com/design/dMatxChKbAEpks208WCVu1/RUNA-%E2%80%94-High-Fidelity-Wireframes?node-id=0-1",
      summary: "Menganalisis dan menerjemahkan 33 kebutuhan fungsional menjadi 9 fitur utama aplikasi RUNA—mendigitalkan data warga, pembayaran iuran, transparansi kas bulanan, pengumuman RT, pengaduan berlampiran foto, serta kontak keamanan.",
      overview: "Dikembangkan sebagai proyek skripsi (Apr–Jul 2026), aplikasi RUNA mentransformasikan administrasi manual di Perumahan Tiara Residence menjadi sistem digital yang terstruktur dan transparan. Dimodelkan dengan diagram UML, basis data MySQL normalisasi 3NF, dan desain UI melalui metode Agile Scrum (3 Sprint)—tervalidasi 100% pada 29 skenario Black-Box Testing serta skor UAT 94,5% (10 responden, 16 butir penilaian).",
      challenge: "Pencatatan data warga dan iuran menggunakan buku konvensional rentan kehilangan data, memicu selisih catatan antara warga dan bendahara, minimnya transparansi laporan kas bulanan, serta lambatnya penyampaian informasi dan tindak lanjut pengaduan.",
      solution: "Menerapkan arsitektur MVC Laravel 12 dengan normalisasi basis data tingkat 3 (3NF), autentikasi multi-peran (Admin/RT dan Warga), verifikasi bukti transfer iuran, pencatatan mutasi kas otomatis dan transparan, serta ticketing keluhan berlampiran foto beserta riwayat status.",
      deliverables: [
        "Aplikasi Web RUNA Terpublikasi Daring (https://runa-resident.site.je/login)",
        "33 Kebutuhan Fungsional Diterjemahkan ke 9 Fitur Utama",
        "Pemodelan UML Lengkap (Draw.io) & Desain Antarmuka (Figma)",
        "Arsitektur Basis Data Relasional MySQL Normalisasi 3NF",
        "29/29 Skenario Black-Box Testing Lulus (Akurasi 100%)",
        "Laporan User Acceptance Testing (Skor Penerimaan 94,5%)",
      ],
      colorPalette: ["#415111", "#FCBF93", "#D2E186", "#F2E8DF", "#FBF7EF"],
      demoCredentials: {
        password: "password",
        accounts: [
          { role: "Warga", email: "warga@gmail.com", badge: "Akses Akun Warga" },
          { role: "Admin", email: "admin@gmail.com", badge: "Akses Pengurus RT" },
        ],
      },
      stats: [
        { label: "Hasil UAT", value: "94,5% Layak" },
        { label: "Black-Box Test", value: "29/29 Lulus" },
        { label: "Cakupan Fitur", value: "9 Fitur Utama" },
      ],
    },
    {
      id: "estehpaus-ciracas",
      title: "Es Teh Paus Ciracas — Website Bisnis F&B Interaktif",
      subtitle: "Website Interaktif & Fitur Kuis Rekomendasi 'Find Your Tea Match' (Metode RAD)",
      category: "web-dev",
      categoryLabel: "Delivery RAD · Pemodelan Sistem",
      year: "2024",
      client: "Es Teh Paus Ciracas (Food & Beverage)",
      role: "System Analyst & Lead Frontend",
      cardMeta: "Metode RAD · UML · 15/17 Valid",
      tools: ["Pemodelan UML", "Metode RAD", "Black-Box Testing", "Figma", "JavaScript", "Bootstrap 5", "HTML5", "CSS3"],
      coverImage: withBase("images/estehpaus-cover.jpg"),
      galleryImages: [
        withBase("images/estehpaus-cover.jpg"),
        withBase("images/estehpaus-quiz.jpg"),
        withBase("images/estehpaus-bg-quiz.jpg"),
        withBase("images/estehpaus-logo.png"),
      ],
      galleryLabels: ["Banner & Menu Utama", "Fitur Kuis Tea Match", "Tampilan Soal Interaktif", "Logo Resmi"],
      liveUrl: "https://shazfaaaa.github.io/estehpaus-ciracas/",
      githubUrl: "https://github.com/shazfaaaa/estehpaus-ciracas",
      summary: "Perancangan dan pengembangan website interaktif untuk bisnis F&B Es Teh Paus Ciracas menggunakan metode Rapid Application Development (RAD). Dilengkapi kuis interaktif 'Find Your Tea Match' untuk merekomendasikan minuman sesuai preferensi rasa dan suasana hati.",
      overview: "Proyek pengembangan website interaktif untuk Es Teh Paus Ciracas guna memperluas jangkauan informasi produk, memperkuat kehadiran digital bisnis, serta menghadirkan pengalaman pelanggan yang interaktif. Website dipublikasikan melalui GitHub Pages dengan katalog menu lengkap, peta lokasi, dan tautan pemesanan.",
      challenge: "Pelanggan kerap kesulitan memilih minuman dari beragam varian menu tanpa panduan yang terarah, sementara bisnis membutuhkan pusat informasi digital yang rapi untuk daftar harga, lokasi kedai, dan pemesanan daring.",
      solution: "Menerapkan 4 tahap metode Rapid Application Development (RAD): Requirement Planning, User Design, Construction, serta Testing & Feedback. Mengembangkan fitur utama kuis 'Find Your Tea Match', katalog menu berharga dan berdeskripsi lengkap, pemodelan UML, serta pengujian Black-Box Testing (15/17 skenario berhasil).",
      deliverables: [
        "Website Interaktif Es Teh Paus Ciracas (Live di GitHub Pages)",
        "Fitur Kuis Interaktif 'Find Your Tea Match' (Rasa & Suasana Hati)",
        "Katalog Menu Interaktif Lengkap Beserta Harga & Deskripsi",
        "Peta Lokasi Kedai, Info Bisnis & Integrasi Media Sosial / Pesan Antar",
        "Pemodelan Alur Sistem UML (Use Case, Activity, Sequence Diagram)",
        "Wireframe & Desain Antarmuka Terperinci di Figma",
        "Laporan Uji Fungsional Black-Box Testing (15/17 Skenario Berhasil)",
      ],
      colorPalette: ["#1B4D3E", "#E8C547", "#F4F1DE", "#2F4860", "#FFFFFF"],
      stats: [
        { label: "Metode Dev", value: "Metode RAD" },
        { label: "Black-Box Test", value: "15/17 Valid" },
        { label: "Fitur Utama", value: "Kuis Tea Match" },
      ],
    },
  ],
};

export function getCertificates(lang = 'en') {
  return CERTIFICATES_DATA[lang] || CERTIFICATES_DATA.en;
}

export function getExperienceTimeline(lang = 'en') {
  return EXPERIENCE_TIMELINE_DATA[lang] || EXPERIENCE_TIMELINE_DATA.en;
}

export function getUiDesignProjects(lang = 'en') {
  return UI_DESIGN_PROJECTS_DATA[lang] || UI_DESIGN_PROJECTS_DATA.en;
}

export function getWebDevProjects(lang = 'en') {
  return WEB_DEV_PROJECTS_DATA[lang] || WEB_DEV_PROJECTS_DATA.en;
}

export function getAllProjects(lang = 'en') {
  return [...getUiDesignProjects(lang), ...getWebDevProjects(lang)];
}

export const CERTIFICATES = CERTIFICATES_DATA.en;
export const EXPERIENCE_TIMELINE = EXPERIENCE_TIMELINE_DATA.en;
export const UI_DESIGN_PROJECTS = UI_DESIGN_PROJECTS_DATA.en;
export const WEB_DEV_PROJECTS = WEB_DEV_PROJECTS_DATA.en;
export const ALL_PROJECTS = [...UI_DESIGN_PROJECTS_DATA.en, ...WEB_DEV_PROJECTS_DATA.en];
