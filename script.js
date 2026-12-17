/* ============================================================
   script.js — Apple Liquid Glass & visionOS Portfolio
   Rafi Alif Azhar
   ============================================================ */

// ─── TRANSLATIONS / I18N ─────────────────────────────────────
const i18nData = {
  id: {
    skip_to_content: "Lewati ke konten utama",
    splash_skip: "Skip Intro",
    nav_about: "About",
    nav_projects: "Projects",
    nav_certificates: "Certificates",
    nav_experience: "Experience",
    nav_contact: "Contact",
    nav_cta: "Hire Me",
    hero_available:
      '<span class="available-dot" aria-hidden="true"></span><span>Available for Full-Time Opportunities</span>',
    hero_desc:
      "Saya membangun aplikasi web modern, scalable, dan berorientasi pada solusi bisnis melalui teknologi frontend dan backend.",
    hero_btn_projects:
      '<span>Explore My Work</span><svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>',
    hero_btn_cv:
      '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg><span>Download CV</span>',
    hero_btn_contact:
      '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="16" x="2" y="4" rx="2"></rect><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path></svg><span>Let\'s Connect</span>',
    metric_repos: "Repositories",
    metric_gpa: "GPA / 4.00",
    metric_projects: "Projects",
    metric_certified: "Certified",
    badge_open_work: "Open to Work",
    about_title: 'Tentang <span class="muted">Saya</span>',
    about_p1:
      "Saya adalah <strong>Full Stack Web Developer</strong> yang berorientasi pada detail, dengan dasar yang kuat dalam pengembangan web, desain sistem, dan integrasi API.",
    about_p2:
      "Mahir membangun aplikasi scalable menggunakan teknologi modern di sisi frontend maupun backend, dengan pemahaman mendalam tentang GitHub untuk version control dan pengembangan kolaboratif.",
    about_p3:
      "Telah menyelesaikan gelar S1 Teknologi Informasi di <strong>Universitas Muhammadiyah Yogyakarta</strong> dengan IPK 3.85/4.00.",
    tech_hint: "Pilih kategori untuk eksplorasi",
    tech_all: "Semua",
    tech_cat_fe: "Frontend Development",
    tech_cat_be: "Backend Development",
    tech_cat_db: "Database",
    tech_cat_devops: "DevOps & Tools",
    tech_cat_api: "API & Integration",
    info_loc_lbl: "Lokasi",
    info_edu_lbl: "Pendidikan",
    info_edu_val: "S1 Teknologi Informasi — UMY (2022–2026)",
    info_gpa_lbl: "IPK",
    info_eng_lbl: "Bahasa Inggris",
    info_cert_lbl: "Sertifikasi",
    info_status_lbl: "Status",
    projects_title: 'Proyek yang <span class="muted">Telah Dibangun</span>',
    filter_all: "All Projects",
    filter_fullstack: "Full Stack",
    filter_frontend: "Frontend",
    btn_demo:
      '<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg><span>Live Demo</span>',
    fallback_hint: "Screenshot Segera Hadir",
    badge_latest: "Terbaru",
    meetspace_fallback_title: "MeetSpace – Meeting Room Booking &amp; Pantry System",
    meetspace_fallback_hint: "Sistem booking ruang meeting &amp; pantry",
    meetspace_title: "MeetSpace – Meeting Room Booking &amp; Pantry System",
    proj_sub_meetspace: "Booking Ruang Meeting Multi-Plant, Tablet Display &amp; Preview 3D",
    proj_desc_meetspace:
      "Sistem pemesanan ruang meeting dan pantry multi-plant untuk PT. Inoac Polytechno Indonesia: jadwal berulang, tampilan tablet di depan ruangan, notifikasi OB real-time via SSE, preview ruangan 3D dengan Three.js, serta dukungan dwibahasa ID/JP.",
    hrd_comp_fallback_title: "HRD Competency &amp; Training Portal",
    hrd_comp_fallback_hint: "Portal kompetensi &amp; pelatihan HRD",
    hrd_comp_title: "HRD Competency &amp; Training Portal",
    proj_sub_hrd_comp: "Portal Penilaian Kompetensi &amp; Pelatihan Karyawan",
    proj_desc_hrd_comp:
      "Portal penilaian kompetensi dan pelatihan HRD untuk PT. Inoac Polytechno Indonesia: pelacakan kompetensi karyawan, penilaian multi-peran, impor/ekspor Excel dengan PhpSpreadsheet, notifikasi email, serta pelaporan terstruktur.",
    mis_asset_fallback_title: "Management Information System (MIS) Aset",
    mis_asset_fallback_hint: "Sistem manajemen aset",
    mis_asset_title: "Management Information System (MIS) Aset",
    proj_sub_mis_asset: "Manajemen Inventaris Aset TI Terpusat",
    proj_desc_mis_asset:
      "Sistem Django terpusat untuk mengelola inventaris aset TI, dashboard, pencarian, audit trail, QR code, dan pencetakan memo aset.",
    stock_monitoring_title: "Monitoring Stok &amp; Kontrol Delivery",
    job_setup_title: "Verifikasi Job Setup",
    job_setup_fallback_title: "Verifikasi Job Setup",
    job_setup_fallback_hint: "Sistem alur kerja produksi",
    proj_sub_job_setup: "Kontrol &amp; Alur Approval Job Setup",
    proj_desc_job_setup:
      "Sistem web untuk memvalidasi parameter Job Setup Shift 1 dan Shift 2 serta mengelola approval digital berurutan pada mesin HR7.",
    proj_sub_1: "Sistem Monitoring Produksi, Inventaris &amp; Logistik Real-Time",
    proj_desc_1:
      "Platform kontrol pabrik untuk memantau delivery, produksi, inventory, inbound, outbound, dan dokumen BMB/BPB secara real-time.",
    proj_sub_2: "Website Resmi &amp; Sistem Informasi PPDB Online",
    proj_desc_2:
      "Website resmi TKQ An Naurah dengan profil lembaga dan sistem PPDB online berbasis React, Express.js, Node.js, dan MySQL.",
    proj_sub_3: "Final Project — Universitas Muhammadiyah Yogyakarta",
    proj_desc_3:
      "Aplikasi manajemen sekolah untuk PPDB online, penjadwalan, dan pengelolaan nilai dengan validasi Black Box Testing dan SUS.",
    proj_sub_4: "Magang — Diskominfo Kab. Bantul",
    proj_desc_4:
      "Aplikasi antrean layanan publik real-time berbasis WebSocket dengan backend Node.js dan antarmuka React.js.",
    proj_sub_5: "Full Stack Web Developer",
    proj_desc_5:
      "Platform LMS terpusat berbasis Laravel dengan autentikasi Breeze dan akses berbeda untuk Admin, Guru, dan Siswa.",
    proj_sub_6: "Movie Discovery Platform",
    proj_desc_6:
      "Platform penemuan film berbasis React.js dengan pencarian genre, autentikasi Supabase, dan animasi Framer Motion.",
    proj_sub_7: "Brand Landing Page",
    proj_desc_7:
      "Landing page multi-halaman responsif untuk Canela Dessert dengan validasi form JavaScript dan deployment GitHub Pages.",
    certs_title: 'Sertifikasi <span class="muted">&amp; Pencapaian</span>',
    exp_title: 'Pengalaman <span class="muted">&amp; Pendidikan</span>',
    exp_role_1: "MIS / IT Staff Intern",
    exp_period_1: "Agu 2026 – Sekarang",
    exp_point_1_1:
      "Mengembangkan frontend enterprise untuk <strong>Stock Monitoring &amp; Delivery Control</strong> dengan React 19, TypeScript, Vite, dan Tailwind CSS, termasuk Dashboard Plan vs Actual vs On Process serta Shop-Floor TV Display untuk kebutuhan PPIC, Warehouse, dan Logistik.",
    exp_point_1_2:
      "Mengembangkan <strong>Job Setup Verification</strong> untuk mendigitalisasi verifikasi Form F-PR10-HR09 pada mesin HR7, mencakup validasi parameter Shift 1 dan Shift 2, observasi suhu dan Release Agent, serta approval berurutan dengan tanda tangan digital menggunakan PHP dan MySQL.",
    exp_point_1_3:
      "Mengembangkan <strong>Management Information System (MIS) Aset</strong> untuk mengelola inventaris aset TI, dashboard, pencarian aset, audit trail, QR code, dan pencetakan memo aset menggunakan Python, Django, PostgreSQL, Docker, dan Nginx.",
    exp_point_1_4:
      "Mengembangkan <strong>MeetSpace – Meeting Room Booking &amp; Pantry System</strong> multi-plant dengan jadwal berulang, tampilan tablet ruangan, notifikasi OB real-time (SSE), preview ruangan 3D menggunakan Three.js, dan dukungan dwibahasa ID/JP.",
    exp_point_1_5:
      "Mengembangkan <strong>HRD Competency &amp; Training Portal</strong> untuk pelacakan kompetensi karyawan, penilaian multi-peran, impor/ekspor Excel dengan PhpSpreadsheet, serta notifikasi email menggunakan PHPMailer.",
    exp_role_freelance: "Freelance",
    exp_period_freelance: "2026 – Sekarang",
    exp_point_freelance_1:
      "Mengembangkan <strong>Website TKQ An Naurah</strong> dan sistem PPDB online menggunakan React, Vite, Tailwind CSS, Express.js, Node.js, dan MySQL.",
    exp_role_3: "Full Stack Web Developer — Tugas Akhir",
    exp_point_3_1:
      "Mengembangkan Aplikasi Manajemen Sekolah untuk MIM Troketon, digitalisasi data siswa, jadwal, dan nilai.",
    exp_point_3_2:
      "Mengimplementasikan sistem PPDB online, mengurangi beban pendaftaran manual bagi staf sekolah.",
    exp_point_3_3:
      "Memvalidasi sistem melalui Black Box Testing dan evaluasi System Usability Scale (SUS).",
    exp_role_4: "Web Development Intern",
    exp_point_4_1:
      "Membangun Aplikasi Manajemen Antrian Pelayanan Publik dengan pembaruan real-time via WebSocket.",
    exp_point_4_2:
      "Meningkatkan akurasi data dengan validasi form yang kuat dan arsitektur berbasis fitur yang bersih.",
    exp_role_5: "Asisten Laboratorium — Implementasi Basis Data",
    exp_point_5_1:
      "Membantu mahasiswa dalam sesi praktikum dan menjelaskan konsep-konsep database.",
    exp_point_5_2:
      "Mengevaluasi tugas mahasiswa dan menyusun laporan praktikum.",
    exp_role_6: "S1 Teknologi Informasi",
    exp_point_6_1: "Spesialisasi di Rekayasa Perangkat Lunak (Web Development).",
    exp_point_6_2:
      "Aktif di Himpunan Mahasiswa Informatika (KMTI), IT Specta, dan kepanitiaan orientasi.",
    contact_title: 'Mari Bangun Sesuatu yang <span class="muted">Bermakna.</span>',
    contact_sub:
      "Saya aktif mencari peluang kerja penuh waktu sebagai Web Developer. Baik Anda punya proyek atau sekadar ingin berkenalan, inbox saya selalu terbuka.",
    contact_cta:
      '<span>Start a Conversation</span><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>',
    footer_text:
      "Dirancang &amp; Dibangun oleh Rafi Alif Azhar &middot; Karawang, Indonesia &copy; 2026",
    back_to_top: "Back to Top",
    copied_msg: "Tersalin ke clipboard",
  },
  en: {
    skip_to_content: "Skip to main content",
    splash_skip: "Skip Intro",
    nav_about: "About",
    nav_projects: "Projects",
    nav_certificates: "Certificates",
    nav_experience: "Experience",
    nav_contact: "Contact",
    nav_cta: "Hire Me",
    hero_available:
      '<span class="available-dot" aria-hidden="true"></span><span>Available for Full-Time Opportunities</span>',
    hero_desc:
      "I build modern, scalable, and business-oriented web applications across frontend and backend technologies.",
    hero_btn_projects:
      '<span>Explore My Work</span><svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>',
    hero_btn_cv:
      '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg><span>Download CV</span>',
    hero_btn_contact:
      '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="16" x="2" y="4" rx="2"></rect><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path></svg><span>Let\'s Connect</span>',
    metric_repos: "Repositories",
    metric_gpa: "GPA / 4.00",
    metric_projects: "Projects",
    metric_certified: "Certified",
    badge_open_work: "Open to Work",
    about_title: 'About <span class="muted">Me</span>',
    about_p1:
      "I am a detail-oriented <strong>Full Stack Web Developer</strong> with a strong foundation in web development, system design, and API integration.",
    about_p2:
      "Proficient in engineering scalable applications using modern technologies across both frontend and backend, with a deep understanding of GitHub for version control and collaborative development.",
    about_p3:
      "Graduated with a Bachelor's degree in Information Technology from <strong>Universitas Muhammadiyah Yogyakarta</strong> with a GPA of 3.85 / 4.00.",
    tech_hint: "Select a category to explore",
    tech_all: "All",
    tech_cat_fe: "Frontend Development",
    tech_cat_be: "Backend Development",
    tech_cat_db: "Database",
    tech_cat_devops: "DevOps & Tools",
    tech_cat_api: "API & Integration",
    info_loc_lbl: "Location",
    info_edu_lbl: "Education",
    info_edu_val: "B.Sc. Information Technology — UMY (2022–2026)",
    info_gpa_lbl: "GPA",
    info_eng_lbl: "English",
    info_cert_lbl: "Certifications",
    info_status_lbl: "Status",
    projects_title: 'Featured <span class="muted">Projects</span>',
    filter_all: "All Projects",
    filter_fullstack: "Full Stack",
    filter_frontend: "Frontend",
    btn_demo:
      '<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg><span>Live Demo</span>',
    fallback_hint: "Screenshot Coming Soon",
    badge_latest: "Latest",
    meetspace_fallback_title: "MeetSpace – Meeting Room Booking &amp; Pantry System",
    meetspace_fallback_hint: "Meeting room booking &amp; pantry system",
    meetspace_title: "MeetSpace – Meeting Room Booking &amp; Pantry System",
    proj_sub_meetspace: "Multi-Plant Room Booking, Tablet Display &amp; 3D Preview",
    proj_desc_meetspace:
      "Multi-plant meeting room booking and pantry ordering system for PT. Inoac Polytechno Indonesia: recurring schedules, tablet room displays, real-time OB notifications via SSE, 3D room preview with Three.js, and ID/JP bilingual support.",
    hrd_comp_fallback_title: "HRD Competency &amp; Training Portal",
    hrd_comp_fallback_hint: "HRD competency &amp; training portal",
    hrd_comp_title: "HRD Competency &amp; Training Portal",
    proj_sub_hrd_comp: "Employee Competency &amp; Training Assessment Portal",
    proj_desc_hrd_comp:
      "HRD competency and training assessment portal for PT. Inoac Polytechno Indonesia: employee competency tracking, multi-role assessments, Excel import/export with PhpSpreadsheet, email notifications, and structured reporting.",
    mis_asset_fallback_title: "Management Information System (MIS) Aset",
    mis_asset_fallback_hint: "Asset management system",
    mis_asset_title: "Management Information System (MIS) Aset",
    proj_sub_mis_asset: "Centralized IT Asset Inventory Management",
    proj_desc_mis_asset:
      "Centralized Django system for IT asset inventory, dashboards, search, audit trails, QR codes, and asset memo printing.",
    stock_monitoring_title: "Stock Monitoring &amp; Delivery Control",
    job_setup_title: "Job Setup Verification",
    job_setup_fallback_title: "Job Setup Verification",
    job_setup_fallback_hint: "Production workflow system",
    proj_sub_job_setup: "Digital Job Setup Control &amp; Approval Workflow",
    proj_desc_job_setup:
      "Web system for validating Shift 1 and Shift 2 Job Setup parameters and managing sequential digital approval on the HR7 machine.",
    proj_sub_1: "Real-Time Production, Inventory &amp; Logistics Monitoring System",
    proj_desc_1:
      "Enterprise factory control platform to monitor delivery, production, inventory, inbound, outbound, and BMB/BPB documents in real time.",
    proj_sub_2: "Official Website &amp; Online PPDB Information System",
    proj_desc_2:
      "Official TKQ An Naurah website with institutional information and an online PPDB system built with React, Express.js, Node.js, and MySQL.",
    proj_sub_3: "Final Project — Universitas Muhammadiyah Yogyakarta",
    proj_desc_3:
      "Full-stack school management web app for online PPDB, scheduling, and grade management validated with Black Box Testing and SUS.",
    proj_sub_4: "Internship — Bantul Regency Dept. of Communications &amp; IT",
    proj_desc_4:
      "Real-time public service queue management app powered by WebSockets, a Node.js backend, and a React.js interface.",
    proj_sub_5: "Full Stack Web Developer",
    proj_desc_5:
      "Centralized Laravel LMS platform with Breeze authentication and role-based access for Admin, Teacher, and Student.",
    proj_sub_6: "Movie Discovery Platform",
    proj_desc_6:
      "React.js movie discovery platform featuring genre search, Supabase authentication, and Framer Motion micro-animations.",
    proj_sub_7: "Brand Landing Page",
    proj_desc_7:
      "Responsive multi-page landing site for Canela Dessert with JavaScript form validation and GitHub Pages deployment.",
    certs_title: 'Certifications <span class="muted">&amp; Credentials</span>',
    exp_title: 'Experience <span class="muted">&amp; Education</span>',
    exp_role_1: "MIS / IT Staff Intern",
    exp_period_1: "Aug 2026 – Present",
    exp_point_1_1:
      "Engineered the enterprise frontend for <strong>Stock Monitoring &amp; Delivery Control</strong> using React 19, TypeScript, Vite, and Tailwind CSS, including Plan vs Actual vs On Process dashboards and Shop-Floor TV Displays for PPIC, Warehouse, and Logistics operations.",
    exp_point_1_2:
      "Developed <strong>Job Setup Verification</strong> to digitize Form F-PR10-HR09 verification for the HR7 machine, covering Shift 1 and Shift 2 parameter validation, temperature and Release Agent observations, and sequential approval with digital signatures using PHP and MySQL.",
    exp_point_1_3:
      "Developed <strong>Management Information System (MIS) Aset</strong> to manage IT asset inventory, dashboards, asset search, audit trails, QR codes, and asset memo printing using Python, Django, PostgreSQL, Docker, and Nginx.",
    exp_point_1_4:
      "Developed <strong>MeetSpace – Meeting Room Booking &amp; Pantry System</strong> for multi-plant operations with recurring schedules, tablet room displays, real-time OB notifications (SSE), 3D room previews via Three.js, and ID/JP language support.",
    exp_point_1_5:
      "Developed <strong>HRD Competency &amp; Training Portal</strong> for employee competency tracking, multi-role assessments, Excel import/export with PhpSpreadsheet, and automated email notifications using PHPMailer.",
    exp_role_freelance: "Freelance",
    exp_period_freelance: "2026 – Present",
    exp_point_freelance_1:
      "Developed the <strong>TKQ An Naurah Website</strong> and online PPDB system using React, Vite, Tailwind CSS, Express.js, Node.js, and MySQL.",
    exp_role_3: "Full Stack Web Developer — Capstone Project",
    exp_point_3_1:
      "Developed a School Management App for MIM Troketon, digitizing student records, schedules, and grades.",
    exp_point_3_2:
      "Implemented an online PPDB enrollment system, reducing manual registration workload for school staff.",
    exp_point_3_3:
      "Validated system reliability via Black Box Testing and System Usability Scale (SUS) evaluations.",
    exp_role_4: "Web Development Intern",
    exp_point_4_1:
      "Built a Public Service Queue Management App with zero-latency real-time updates via WebSockets.",
    exp_point_4_2:
      "Improved data accuracy with strict form validation and clean feature-based architecture.",
    exp_role_5: "Laboratory Assistant — Database Implementation",
    exp_point_5_1:
      "Assisted students during lab sessions and explained core relational database concepts.",
    exp_point_5_2:
      "Evaluated student assignments and prepared structured lab practicum reports.",
    exp_role_6: "B.Sc. in Information Technology",
    exp_point_6_1: "Specialized in Software Engineering (Web Development).",
    exp_point_6_2:
      "Active in Informatics Student Association (KMTI), IT Specta, and orientation committees.",
    contact_title: 'Let\'s Build Something <span class="muted">Meaningful.</span>',
    contact_sub:
      "I am actively seeking full-time opportunities as a Web Developer. Whether you have an open role or just want to connect, my inbox is always open.",
    contact_cta:
      '<span>Start a Conversation</span><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>',
    footer_text:
      "Designed &amp; Built by Rafi Alif Azhar &middot; Karawang, Indonesia &copy; 2026",
    back_to_top: "Back to Top",
    copied_msg: "Copied to clipboard",
  },
};

const phrasesData = {
  id: [
    "Full Stack Web Developer.",
    "Spesialis Laravel, Node.js, & React.js.",
    "Terbuka untuk Posisi Penuh Waktu.",
  ],
  en: [
    "Full Stack Web Developer.",
    "Laravel, Node.js, & React.js Specialist.",
    "Open to Full-Time Roles.",
  ],
};

const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

// ─── SPLASH SCREEN CONTROLLER ────────────────────────────────
(function initSplash() {
  const splash = document.getElementById("splash-screen");
  const skipBtn = document.getElementById("splash-skip");
  if (!splash) return;

  const alreadySeen = sessionStorage.getItem("portfolio_splash_seen") === "1";
  if (alreadySeen || reducedMotionQuery.matches) {
    sessionStorage.setItem("portfolio_splash_seen", "1");
    document.documentElement.classList.add("splash-dismissed", "hero-ready");
    splash.remove();
    return;
  }

  let dismissed = false;
  let timerId = null;

  function dismissSplash() {
    if (dismissed) return;
    dismissed = true;
    clearTimeout(timerId);
    sessionStorage.setItem("portfolio_splash_seen", "1");
    document.documentElement.classList.add("hero-ready");
    splash.classList.add("is-leaving");
    setTimeout(() => {
      document.documentElement.classList.add("splash-dismissed");
      splash.remove();
    }, 700);
  }

  timerId = setTimeout(dismissSplash, 2200);

  if (skipBtn) {
    skipBtn.addEventListener("click", dismissSplash);
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !dismissed) {
      dismissSplash();
    }
  });
})();

// ─── TYPED TEXT EFFECT ───────────────────────────────────────
let currentLang = localStorage.getItem("portfolio_lang") || "id";
let phrases = phrasesData[currentLang] || phrasesData.id;
let phraseIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typeTimeout = null;
const typedEl = document.getElementById("typed-text");

function typeNext() {
  if (!typedEl) return;
  if (reducedMotionQuery.matches) {
    typedEl.textContent = phrases[0];
    return;
  }

  const current = phrases[phraseIndex];
  if (!isDeleting) {
    typedEl.textContent = current.slice(0, ++charIndex);
    if (charIndex === current.length) {
      isDeleting = true;
      typeTimeout = setTimeout(typeNext, 2200);
      return;
    }
  } else {
    typedEl.textContent = current.slice(0, --charIndex);
    if (charIndex === 0) {
      isDeleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
      typedEl.style.opacity = "0";
      typeTimeout = setTimeout(() => {
        typedEl.style.opacity = "1";
        typeNext();
      }, 280);
      return;
    }
  }
  typeTimeout = setTimeout(typeNext, isDeleting ? 30 : 58);
}

function resetTypedText() {
  if (typeTimeout) clearTimeout(typeTimeout);
  phrases = phrasesData[currentLang] || phrasesData.id;
  phraseIndex = 0;
  charIndex = 0;
  isDeleting = false;
  typeNext();
}

// ─── SEGMENTED FILTER THUMB HELPER ───────────────────────────
const filterButtons = Array.from(document.querySelectorAll(".filter-btn"));
const filterThumb = document.getElementById("filter-thumb");

function positionFilterThumb(activeBtn) {
  if (!filterThumb || !activeBtn) return;
  filterThumb.style.width = `${activeBtn.offsetWidth}px`;
  filterThumb.style.transform = `translateX(${activeBtn.offsetLeft}px)`;
}

// ─── LANGUAGE & THEME TOGGLERS ───────────────────────────────
function setLanguage(lang) {
  currentLang = lang;
  localStorage.setItem("portfolio_lang", lang);

  const langIdEl = document.getElementById("lang-id");
  const langEnEl = document.getElementById("lang-en");
  if (langIdEl && langEnEl) {
    langIdEl.classList.toggle("active", lang === "id");
    langEnEl.classList.toggle("active", lang === "en");
  }

  document.documentElement.lang = lang;

  const langTable = i18nData[lang] || i18nData.id;
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (langTable[key] !== undefined) {
      el.innerHTML = langTable[key];
    }
  });

  resetTypedText();

  // Re-measure pills after translated text changes width
  requestAnimationFrame(() => {
    const activeFilter = document.querySelector(".filter-btn.active");
    positionFilterThumb(activeFilter);
    updateNavPill();
  });
}

const themeToggleBtn = document.getElementById("theme-toggle");
const themeLabel = document.getElementById("theme-label");

function setTheme(theme) {
  const isDark = theme === "dark";
  document.documentElement.dataset.theme = isDark ? "dark" : "light";
  localStorage.setItem("portfolio_theme", isDark ? "dark" : "light");
  if (themeLabel) themeLabel.textContent = isDark ? "Light" : "Dark";
  if (themeToggleBtn) {
    themeToggleBtn.setAttribute(
      "aria-label",
      isDark ? "Aktifkan light mode" : "Aktifkan dark mode",
    );
  }
}

const savedTheme = localStorage.getItem("portfolio_theme");
const preferredTheme =
  savedTheme ||
  (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
setTheme(preferredTheme);

if (themeToggleBtn) {
  themeToggleBtn.addEventListener("click", () => {
    setTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark");
  });
}

const langToggleBtn = document.getElementById("lang-toggle");
if (langToggleBtn) {
  langToggleBtn.addEventListener("click", () => {
    setLanguage(currentLang === "id" ? "en" : "id");
  });
}

// ─── FLOATING NAVBAR, PILL INDICATOR & MOBILE DRAWER ─────────
const siteHeader = document.getElementById("site-header");
const navLinksContainer = document.getElementById("nav-links");
const navPill = document.getElementById("nav-pill-indicator");
const navLinks = Array.from(document.querySelectorAll(".nav-links a"));
const navSections = Array.from(document.querySelectorAll("section[id]"));
const mobileMenuBtn = document.getElementById("mobile-menu-btn");
const mobileDrawer = document.getElementById("mobile-drawer");
const mobileDrawerLinks = Array.from(document.querySelectorAll(".mobile-drawer-links a"));

let isClickScrolling = false;
let clickScrollTimeout = null;

function moveNavPillTo(targetEl, isHover = false) {
  if (!navPill || !navLinksContainer || !targetEl || navLinksContainer.offsetParent === null) {
    if (navPill) navPill.classList.remove("visible", "is-hovering");
    return;
  }
  navPill.style.width = `${targetEl.offsetWidth}px`;
  navPill.style.transform = `translateX(${targetEl.offsetLeft}px)`;
  navPill.classList.add("visible");
  navPill.classList.toggle("is-hovering", isHover);
}

function updateNavPill() {
  const activeLink = navLinks.find((l) => l.classList.contains("active"));
  moveNavPillTo(activeLink, false);
}

navLinks.forEach((link) => {
  link.addEventListener("mouseenter", () => moveNavPillTo(link, true));
  link.addEventListener("focus", () => moveNavPillTo(link, true));
});

if (navLinksContainer) {
  navLinksContainer.addEventListener("mouseleave", updateNavPill);
  navLinksContainer.addEventListener("focusout", (e) => {
    if (!navLinksContainer.contains(e.relatedTarget)) {
      updateNavPill();
    }
  });
}

function setActiveNavId(id) {
  navLinks.forEach((link) => {
    link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
  });
  mobileDrawerLinks.forEach((link) => {
    link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
  });
  updateNavPill();
}

function updateActiveNav() {
  if (siteHeader) {
    siteHeader.classList.toggle("scrolled", window.scrollY > 40);
  }
  if (isClickScrolling) return;

  const scrollY = window.scrollY;
  const windowHeight = window.innerHeight;
  const docHeight = document.documentElement.scrollHeight;

  if (windowHeight + scrollY >= docHeight - 80) {
    setActiveNavId("contact");
    return;
  }

  let currentId = "";
  navSections.forEach((section) => {
    if (section.id !== "hero" && scrollY >= section.offsetTop - 150) {
      currentId = section.id;
    }
  });

  if (currentId) {
    setActiveNavId(currentId);
  } else {
    navLinks.forEach((l) => l.classList.remove("active"));
    mobileDrawerLinks.forEach((l) => l.classList.remove("active"));
    updateNavPill();
  }
}

const timelineEl = document.querySelector(".timeline");

function updateScrollProgress() {
  const scrollY = window.scrollY;
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  const ratio = maxScroll > 0 ? Math.min(1, Math.max(0, scrollY / maxScroll)) : 0;
  document.documentElement.style.setProperty("--scroll-progress", ratio.toFixed(4));

  if (timelineEl) {
    const rect = timelineEl.getBoundingClientRect();
    const triggerY = window.innerHeight * 0.65;
    const progress = Math.min(1, Math.max(0, (triggerY - rect.top) / Math.max(1, rect.height)));
    timelineEl.style.setProperty("--tl-progress", progress.toFixed(4));
  }
}

let scrollRafId = null;
function onScrollTick() {
  if (scrollRafId !== null) return;
  scrollRafId = requestAnimationFrame(() => {
    scrollRafId = null;
    updateScrollProgress();
    updateActiveNav();
  });
}

window.addEventListener("scroll", onScrollTick, { passive: true });
window.addEventListener("resize", () => {
  updateScrollProgress();
  updateNavPill();
  positionFilterThumb(document.querySelector(".filter-btn.active"));
});

[...navLinks, ...mobileDrawerLinks].forEach((link) => {
  link.addEventListener("click", () => {
    const href = link.getAttribute("href");
    if (href && href.startsWith("#")) {
      const targetId = href.slice(1);
      setActiveNavId(targetId);
      isClickScrolling = true;
      clearTimeout(clickScrollTimeout);
      clickScrollTimeout = setTimeout(() => {
        isClickScrolling = false;
        updateActiveNav();
      }, 700);
    }
    if (mobileDrawer && mobileDrawer.classList.contains("open")) {
      toggleMobileDrawer(false);
    }
  });
});

function toggleMobileDrawer(force) {
  if (!mobileMenuBtn || !mobileDrawer) return;
  const next = typeof force === "boolean" ? force : !mobileDrawer.classList.contains("open");
  mobileDrawer.classList.toggle("open", next);
  mobileDrawer.setAttribute("aria-hidden", String(!next));
  mobileMenuBtn.setAttribute("aria-expanded", String(next));
}

if (mobileMenuBtn) {
  mobileMenuBtn.addEventListener("click", () => toggleMobileDrawer());
}

document.addEventListener("click", (e) => {
  if (
    mobileDrawer &&
    mobileDrawer.classList.contains("open") &&
    siteHeader &&
    !siteHeader.contains(e.target)
  ) {
    toggleMobileDrawer(false);
  }
});

// ─── POINTER PARALLAX & SPOTLIGHT EFFECTS ────────────────────
const parallaxEl = document.querySelector("[data-parallax]");
const photoCardEl = document.querySelector(".photo-card");
if (parallaxEl && !reducedMotionQuery.matches && window.matchMedia("(pointer: fine)").matches) {
  let pointerRafId = null;
  let lastClientX = window.innerWidth * 0.5;
  let lastClientY = window.innerHeight * 0.5;

  window.addEventListener(
    "pointermove",
    (e) => {
      lastClientX = e.clientX;
      lastClientY = e.clientY;
      if (pointerRafId !== null) return;
      pointerRafId = requestAnimationFrame(() => {
        pointerRafId = null;
        const nx = lastClientX / window.innerWidth - 0.5;
        const ny = lastClientY / window.innerHeight - 0.5;
        parallaxEl.style.transform = `translate3d(${(nx * 14).toFixed(2)}px, ${(ny * 10).toFixed(2)}px, 0)`;
        if (photoCardEl) {
          photoCardEl.style.setProperty("--px", `${(50 + nx * 45).toFixed(1)}%`);
          photoCardEl.style.setProperty("--py", `${(50 + ny * 45).toFixed(1)}%`);
        }
      });
    },
    { passive: true },
  );
}

if (!reducedMotionQuery.matches) {
  document.querySelectorAll("[data-spotlight]").forEach((card) => {
    card.addEventListener("pointermove", (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
      card.style.setProperty("--my", `${e.clientY - rect.top}px`);
    });
  });
}

// ─── INTERACTIVE TECH STACK TABS ─────────────────────────────
const techTabs = Array.from(document.querySelectorAll(".tech-tab"));
const techGroups = Array.from(document.querySelectorAll(".tech-group"));

techTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const cat = tab.dataset.techCat;
    techTabs.forEach((t) => {
      const active = t === tab;
      t.classList.toggle("active", active);
      t.setAttribute("aria-selected", String(active));
    });
    techGroups.forEach((group, idx) => {
      const show = cat === "all" || group.dataset.group === cat;
      group.classList.remove("is-entering");
      group.classList.toggle("is-hidden", !show);
      if (show && !reducedMotionQuery.matches) {
        void group.offsetWidth;
        group.style.animationDelay = `${Math.min(idx, 4) * 35}ms`;
        group.classList.add("is-entering");
      }
    });
  });
});

// ─── PROJECT FILTER (MACOS SEGMENTED CONTROL) ────────────────
let filterTimerId = null;
const projectCards = Array.from(document.querySelectorAll(".proj-card"));

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => {
      const isActive = b === btn;
      b.classList.toggle("active", isActive);
      b.setAttribute("aria-selected", String(isActive));
    });
    positionFilterThumb(btn);

    const filter = btn.dataset.filter;
    clearTimeout(filterTimerId);

    if (reducedMotionQuery.matches) {
      projectCards.forEach((card) => {
        const match = filter === "all" || card.dataset.type === filter;
        card.style.display = match ? "" : "none";
      });
      return;
    }

    projectCards.forEach((card) => {
      card.classList.remove("is-entering");
      if (card.style.display !== "none") {
        card.classList.add("is-filtering-out");
      }
    });

    filterTimerId = setTimeout(() => {
      let visibleIdx = 0;
      projectCards.forEach((card) => {
        const match = filter === "all" || card.dataset.type === filter;
        card.classList.remove("is-filtering-out");
        card.style.display = match ? "" : "none";
        if (match) {
          card.style.animationDelay = `${Math.min(visibleIdx++, 6) * 35}ms`;
          card.classList.add("is-entering");
        }
      });
    }, 150);
  });
});

// ─── MEETSPACE PROJECT IMAGE SLIDER ──────────────────────────
document.querySelectorAll("[data-slider]").forEach((slider) => {
  const track = slider.querySelector(".proj-slider-track");
  const slides = Array.from(slider.querySelectorAll(".proj-slider-slide"));
  const prevBtn = slider.querySelector(".proj-slider-prev");
  const nextBtn = slider.querySelector(".proj-slider-next");
  const dots = Array.from(slider.querySelectorAll(".proj-slider-dot"));
  const counter = slider.querySelector(".proj-slider-counter");
  if (!track || slides.length <= 1) return;

  let activeIndex = 0;

  function goToSlide(index) {
    activeIndex = (index + slides.length) % slides.length;
    track.style.transform = `translateX(-${activeIndex * 100}%)`;
    dots.forEach((dot, i) => {
      const isCurrent = i === activeIndex;
      dot.classList.toggle("active", isCurrent);
      dot.setAttribute("aria-selected", String(isCurrent));
    });
    if (counter) counter.textContent = `${activeIndex + 1} / ${slides.length}`;
  }

  if (prevBtn) {
    prevBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      goToSlide(activeIndex - 1);
    });
  }
  if (nextBtn) {
    nextBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      goToSlide(activeIndex + 1);
    });
  }
  dots.forEach((dot) => {
    dot.addEventListener("click", (e) => {
      e.stopPropagation();
      const idx = Number(dot.dataset.slide);
      if (!Number.isNaN(idx)) goToSlide(idx);
    });
  });

  let touchStartX = 0;
  slider.addEventListener(
    "touchstart",
    (e) => {
      touchStartX = e.changedTouches[0].clientX;
    },
    { passive: true },
  );
  slider.addEventListener(
    "touchend",
    (e) => {
      const deltaX = e.changedTouches[0].clientX - touchStartX;
      if (Math.abs(deltaX) > 40) {
        goToSlide(deltaX < 0 ? activeIndex + 1 : activeIndex - 1);
      }
    },
    { passive: true },
  );

  slider.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      goToSlide(activeIndex - 1);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      goToSlide(activeIndex + 1);
    }
  });
});

// ─── GLASS LIGHTBOX MODAL ────────────────────────────────────
const certModal = document.getElementById("cert-modal");
const certModalImg = document.getElementById("cert-modal-img");
const certModalClose = document.getElementById("cert-modal-close");
const certModalPrev = document.getElementById("cert-modal-prev");
const certModalNext = document.getElementById("cert-modal-next");
const certModalCounter = document.getElementById("cert-modal-counter");

let modalGallery = [];
let modalIndex = 0;
let lastFocusedEl = null;

function loadModalImage(src, alt) {
  if (!src || !certModal || !certModalImg) return;
  certModal.classList.add("loading");
  certModalImg.classList.add("is-switching");
  certModalImg.alt = alt || "Pratinjau gambar penuh";

  const tempImg = new Image();
  const finishLoad = () => {
    certModalImg.src = src;
    certModal.classList.remove("loading");
    requestAnimationFrame(() => {
      certModalImg.classList.remove("is-switching");
    });
  };
  tempImg.onload = finishLoad;
  tempImg.onerror = finishLoad;
  tempImg.src = src;
}

function updateModalGalleryControls() {
  const hasGallery = modalGallery.length > 1;
  if (certModalPrev) certModalPrev.classList.toggle("hidden", !hasGallery);
  if (certModalNext) certModalNext.classList.toggle("hidden", !hasGallery);
  if (certModalCounter) {
    certModalCounter.classList.toggle("hidden", !hasGallery);
    if (hasGallery) {
      certModalCounter.textContent = `${modalIndex + 1} / ${modalGallery.length}`;
    }
  }
}

function stepModalGallery(delta) {
  if (modalGallery.length <= 1) return;
  modalIndex = (modalIndex + delta + modalGallery.length) % modalGallery.length;
  const item = modalGallery[modalIndex];
  updateModalGalleryControls();
  loadModalImage(item.src, item.alt);
}

function openCertModal(src, alt, gallery = [], startIndex = 0) {
  if (!src || !certModal || !certModalImg) return;
  lastFocusedEl = document.activeElement;
  modalGallery = Array.isArray(gallery) && gallery.length > 1 ? gallery : [];
  modalIndex = modalGallery.length > 1 ? startIndex : 0;
  updateModalGalleryControls();
  certModal.classList.add("open");
  certModal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  loadModalImage(src, alt);
  if (certModalClose) certModalClose.focus();
}

function closeCertModal() {
  if (!certModal) return;
  certModal.classList.remove("open", "loading");
  certModal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  modalGallery = [];
  modalIndex = 0;
  updateModalGalleryControls();
  if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
    lastFocusedEl.focus();
    lastFocusedEl = null;
  }
}

document.querySelectorAll(".lightbox-trigger").forEach((img) => {
  img.tabIndex = 0;
  img.setAttribute("role", "button");
  img.setAttribute("aria-label", `Buka foto penuh: ${img.alt || "foto"}`);

  const open = () => {
    const src = img.dataset.full || img.currentSrc || img.src;
    const slider = img.closest("[data-slider]");
    if (slider) {
      const sliderImgs = Array.from(slider.querySelectorAll(".proj-img"));
      const gallery = sliderImgs.map((sImg) => ({
        src: sImg.dataset.full || sImg.currentSrc || sImg.src,
        alt: sImg.alt,
      }));
      const startIndex = Math.max(0, sliderImgs.indexOf(img));
      openCertModal(src, img.alt, gallery, startIndex);
      return;
    }
    openCertModal(src, img.alt);
  };

  img.addEventListener("click", open);
  img.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      open();
    }
  });
});

if (certModalClose) certModalClose.addEventListener("click", closeCertModal);
if (certModalPrev) certModalPrev.addEventListener("click", () => stepModalGallery(-1));
if (certModalNext) certModalNext.addEventListener("click", () => stepModalGallery(1));
if (certModal) {
  certModal.addEventListener("click", (e) => {
    if (e.target === certModal) closeCertModal();
  });

  let modalTouchStartX = 0;
  certModal.addEventListener(
    "touchstart",
    (e) => {
      modalTouchStartX = e.changedTouches[0].clientX;
    },
    { passive: true },
  );
  certModal.addEventListener(
    "touchend",
    (e) => {
      if (modalGallery.length <= 1) return;
      const deltaX = e.changedTouches[0].clientX - modalTouchStartX;
      if (Math.abs(deltaX) > 45) {
        stepModalGallery(deltaX < 0 ? 1 : -1);
      }
    },
    { passive: true },
  );
}

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && mobileDrawer && mobileDrawer.classList.contains("open")) {
    toggleMobileDrawer(false);
    if (mobileMenuBtn) mobileMenuBtn.focus();
  }
  if (!certModal || !certModal.classList.contains("open")) return;
  if (e.key === "Escape") closeCertModal();
  else if (e.key === "ArrowLeft") stepModalGallery(-1);
  else if (e.key === "ArrowRight") stepModalGallery(1);
  else if (e.key === "Tab") {
    const focusables = Array.from(
      certModal.querySelectorAll("button:not(.hidden)"),
    );
    if (focusables.length === 0) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }
});

// ─── CONTACT COPY-TO-CLIPBOARD ───────────────────────────────
const copyToast = document.getElementById("copy-toast");
let toastTimeout = null;

function showCopyToast(text) {
  if (!copyToast) return;
  const label = (i18nData[currentLang] && i18nData[currentLang].copied_msg) || "Copied";
  copyToast.textContent = `${label}: ${text}`;
  copyToast.classList.add("is-visible");
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => {
    copyToast.classList.remove("is-visible");
  }, 2200);
}

document.querySelectorAll(".contact-copy-btn").forEach((btn) => {
  btn.addEventListener("click", async () => {
    const value = btn.dataset.copy;
    if (!value) return;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(value);
      } else {
        const tmp = document.createElement("textarea");
        tmp.value = value;
        tmp.style.position = "fixed";
        tmp.style.opacity = "0";
        document.body.appendChild(tmp);
        tmp.select();
        document.execCommand("copy");
        tmp.remove();
      }
      btn.classList.add("is-copied");
      showCopyToast(value);
      setTimeout(() => btn.classList.remove("is-copied"), 1800);
    } catch (_) {
      showCopyToast(value);
    }
  });
});

// ─── SCROLL CHOREOGRAPHY ─────────────────────────────────────
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        entry.target.style.transitionDelay = `${Math.min(i, 5) * 0.05}s`;
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.08 },
);

document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

// ─── INITIALIZE STATE ────────────────────────────────────────
setLanguage(currentLang);
updateScrollProgress();
updateActiveNav();
positionFilterThumb(document.querySelector(".filter-btn.active"));
