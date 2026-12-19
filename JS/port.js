const prefersReducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)",
);

// ===== 1. Personalization Hub (Theme, Language, Weight, Size, Motion) =====
const PREFS_STORAGE_KEY = "wildan_portfolio_prefs_v1";
const defaultPrefs = {
  theme: "dark",
  lang: "en",
  weight: "400",
  size: "default",
  motion: prefersReducedMotion.matches ? "reduced" : "full",
};

const i18nDict = {
  en: {
    personalizeBtn: "Personalize",
    personalizeTitle: "Personalization",
    prefTheme: "Theme",
    themeDark: "Dark",
    themeLight: "Light",
    prefLanguage: "Language",
    prefWeight: "Font Weight",
    weightRegular: "Regular",
    weightMedium: "Medium",
    weightBold: "Bold",
    prefSize: "Text Size",
    sizeCompact: "Compact",
    sizeDefault: "Default",
    sizeLarge: "Large",
    prefMotion: "Motion",
    motionFull: "Animated",
    motionReduced: "Reduced",
    prefReset: "Reset Defaults",
    landingKicker: "PORTFOLIO // REZKY WILDAN IFTHIKHAR",
    landingTitle: "How do I work?",
    landingPrompt: "Scroll down",
    landingDesc:
      "Networking, web development, and cyber security are the areas I study and practice. Scroll down to see my work.",
    landingStep1: "Plan",
    landingStep2: "Build",
    landingStep3: "Test",
    landingScrollBtn: "See my portfolio",
    heroGreeting: "Hi, I'm Wildan",
    heroRole: "Student at SMKN 26 Jakarta",
    heroSummary:
      "I build websites, learn how networks work, and practice the basics of cyber security. Based in Jakarta.",
    ctaWhoAmI: "Get to Know Me",
    ctaProjects: "See Projects </>",
    heroCardLabel: "STUDENT ID",
    heroCardNumber: "PROFILE / 01",
    fullName: "FULL NAME",
    school: "SCHOOL",
    location: "LOCATION",
    focus: "Focus: Fullstack Web, Cyber Security & Networking",
    whoamiKicker: "01 / WHO I AM",
    whoamiTitle: "Get to Know Me",
    whoamiLead:
      "I'm a student who likes building websites and figuring out how networks and security work. These are the three areas I focus on.",
    verifCertif: "Certificates",
    coreTracks: "Focus Areas",
    expBlock: "What I Do",
    activeStack: "Tools I Use",
    viewCertif: "View Certificates",
    abtStat:
      "I'm Rezky Wildan Ifthikhar, a vocational high school (SMK) student majoring in Network Information Systems and Applications (SIJA) at SMKN 26 Jakarta. I'm interested in fullstack web development, cyber security, and networking, and I keep learning by working on projects and trying new things.",
    abtPill: "How Things Work",
    abtDesc:
      "I like knowing what happens behind a page, from the network to the code.",
    abtPill2: "Learning by Doing",
    abtDesc2:
      "I practice through coding camps, lab exercises, and projects on GitHub.",
    aboutKicker: "02 / BACKGROUND",
    aboutTitle: "About Me",
    eduKicker: "03 / ACADEMIC PATH",
    eduTitle: "Educational Background",
    eduSubtitle: "Click a stage to highlight it.",
    eduStage1: "01 / ELEMENTARY SCHOOL",
    eduStage2: "02 / JUNIOR HIGH SCHOOL",
    eduStage3: "03 / VOCATIONAL HIGH SCHOOL",
    eduNote1: "Learned the basics of reading, math, and using a computer.",
    eduNote2: "Started teaching myself the basics of web development.",
    eduNote3:
      "Majoring in Sistem Informasi Jaringan dan Aplikasi (SIJA), with a focus on networking, cyber security, and fullstack web development.",
    skillsKicker: "04 / TECHNICAL TOOLKIT",
    skillsTitle: "Skills",
    skillsSubtitle:
      "Click any tool to see how I use it. You can also drag the row.",
    programming:
      "HTML, CSS, JavaScript, and Python for responsive pages and basic logic.",
    networking:
      "Basic network setup, IP addressing, and troubleshooting connection problems.",
    cysec:
      "Basic security concepts, inspecting network traffic, and ways to defend a system.",
    cloud: "The basics of cloud platforms, deployment, and web services.",
    projectsKicker: "05 / SELECTED WORK",
    projectsTitle: "Projects",
    projectsSubtitle:
      "Filter by category or click a project to see the details.",
    boxKicker: "06 / COLLABORATE",
    boxTitle: "Project Box",
    boxIntro: "Share feedback, suggestions, or an idea for a future project.",
    quickTopic: "Quick topics:",
    feedback: "Feedback",
    suggestion: "Suggestion",
    projectIdea: "Project idea",
    quest1: "What would you like to share?",
    selectTopic: "Select a topic",
    name: "Name (optional)",
    optional: "(optional)",
    namePlaceholder: "Your name",
    messagePlaceholder:
      "Tell me what you think or describe your project idea...",
    message: "Your message",
    sendMessage: "Send Message",
    awardsKicker: "07 / CERTIFICATES",
    awardsTitle: "Certificates",
    awardsSubtitle:
      "Filter by category, or click the certificate to enlarge it.",
    contactKicker: "09 / CONNECT",
    contactTitle: "Contact Me",
    navHome: "Home",
    navIdentity: "Identity",
    navSkills: "Skills",
    navProjects: "Projects",
    navAwards: "Certs",
    navContact: "Contact",
    achievHint: "Click to enlarge",
    motivation: "08 / DAILY MOTIVATION",
    custMotivation: "Customize Quotes",
  },
  id: {
    personalizeBtn: "Personalisasi",
    personalizeTitle: "Personalisasi",
    prefTheme: "Tema",
    themeDark: "Gelap",
    themeLight: "Terang",
    prefLanguage: "Bahasa",
    prefWeight: "Ketebalan Font",
    weightRegular: "Normal",
    weightMedium: "Sedang",
    weightBold: "Tebal",
    prefSize: "Ukuran Teks",
    sizeCompact: "Ringkas",
    sizeDefault: "Normal",
    sizeLarge: "Besar",
    prefMotion: "Animasi",
    motionFull: "Aktif",
    motionReduced: "Minimal",
    prefReset: "Atur Ulang",
    landingKicker: "PORTOFOLIO // REZKY WILDAN IFTHIKHAR",
    landingTitle: "Bagaimana saya bekerja?",
    landingPrompt: "Gulir ke bawah",
    landingDesc:
      "Networking, web, dan cyber security adalah bidang yang saya pelajari dan latih. Gulir ke bawah untuk melihat karya saya.",
    landingStep1: "Rencanakan",
    landingStep2: "Bangun",
    landingStep3: "Uji",
    landingScrollBtn: "Lihat portofolio saya",
    heroGreeting: "Hai, saya Wildan",
    heroRole: "Siswa di SMKN 26 Jakarta",
    heroSummary:
      "Saya membuat website, belajar cara kerja jaringan, dan berlatih dasar-dasar cyber security. Tinggal di Jakarta.",
    ctaWhoAmI: "Kenali Saya",
    ctaProjects: "Lihat Proyek </>",
    heroCardLabel: "KARTU PELAJAR",
    heroCardNumber: "PROFIL / 01",
    fullName: "NAMA LENGKAP",
    school: "SEKOLAH",
    location: "LOKASI",
    focus: "Fokus: Fullstack Web, Cyber Security & Networking",
    whoamiKicker: "01 / SIAPA SAYA",
    whoamiTitle: "Kenali Saya",
    whoamiLead:
      "Saya siswa yang suka membuat website dan mencari tahu cara kerja jaringan dan keamanan. Ini tiga bidang yang saya dalami.",
    verifCertif: "Sertifikat",
    coreTracks: "Bidang Fokus",
    expBlock: "Yang Saya Kerjakan",
    activeStack: "Tools yang Saya Pakai",
    viewCertif: "Lihat Sertifikat",
    abtStat:
      "Saya Rezky Wildan Ifthikhar, siswa SMK jurusan Sistem Informasi Jaringan dan Aplikasi (SIJA) di SMKN 26 Jakarta. Saya tertarik pada fullstack web, cyber security, dan networking, dan terus belajar lewat proyek serta hal-hal baru yang saya coba.",
    abtPill: "Cara Kerja Sistem",
    abtDesc:
      "Saya suka tahu apa yang terjadi di balik sebuah halaman, dari jaringan sampai kodenya.",
    abtPill2: "Belajar sambil Praktik",
    abtDesc2:
      "Saya berlatih lewat coding camp, praktik di lab, dan proyek di GitHub.",
    aboutKicker: "02 / LATAR BELAKANG",
    aboutTitle: "Tentang Saya",
    eduKicker: "03 / RIWAYAT PENDIDIKAN",
    eduTitle: "Latar Belakang Pendidikan",
    eduSubtitle: "Klik salah satu tahap untuk menyorotnya.",
    eduStage1: "01 / SEKOLAH DASAR",
    eduStage2: "02 / SEKOLAH MENENGAH PERTAMA",
    eduStage3: "03 / SEKOLAH MENENGAH KEJURUAN",
    eduNote1: "Belajar dasar membaca, berhitung, dan menggunakan komputer.",
    eduNote2: "Mulai belajar dasar-dasar web secara mandiri.",
    eduNote3:
      "Jurusan Sistem Informasi Jaringan dan Aplikasi (SIJA), dengan fokus pada networking, cyber security, dan fullstack web.",
    skillsKicker: "04 / KEAHLIAN TEKNIS",
    skillsTitle: "Keahlian",
    skillsSubtitle:
      "Klik salah satu tool untuk melihat cara saya memakainya. Barisnya juga bisa digeser.",
    programming:
      "HTML, CSS, JavaScript, dan Python untuk halaman responsif dan logika dasar.",
    networking:
      "Pengaturan jaringan dasar, pengalamatan IP, dan mengatasi masalah koneksi.",
    cysec:
      "Konsep keamanan dasar, memeriksa lalu lintas jaringan, dan cara melindungi sistem.",
    cloud: "Dasar-dasar platform cloud, deployment, dan layanan web.",
    projectsKicker: "05 / HASIL KARYA",
    projectsTitle: "Proyek",
    projectsSubtitle:
      "Saring berdasarkan kategori atau klik proyek untuk melihat detailnya.",
    boxKicker: "06 / KOLABORASI",
    boxTitle: "Kotak Proyek",
    boxIntro: "Bagikan masukan, saran, atau ide untuk proyek mendatang.",
    quickTopic: "Topik cepat:",
    feedback: "Umpan balik",
    suggestion: "Saran",
    projectIdea: "Ide proyek",
    quest1: "Apa yang ingin kamu sampaikan?",
    selectTopic: "Pilih topik",
    name: "Nama (opsional)",
    optional: "(opsional)",
    namePlaceholder: "Namamu",
    messagePlaceholder: "Ceritakan pendapatmu atau jelaskan ide proyekmu...",
    message: "Pesanmu",
    sendMessage: "Kirim Pesan",
    awardsKicker: "07 / SERTIFIKAT",
    awardsTitle: "Sertifikat",
    awardsSubtitle:
      "Saring berdasarkan kategori, atau klik sertifikat untuk memperbesarnya.",
    contactKicker: "09 / KONTAK",
    contactTitle: "Hubungi Saya",
    navHome: "Beranda",
    navIdentity: "Profil",
    navSkills: "Keahlian",
    navProjects: "Proyek",
    navAwards: "Sertifikat",
    navContact: "Kontak",
    achievHint: "Klik untuk memperbesar",
    motivation: "08 / MOTIVASI HARIAN",
    custMotivation: "Atur Kutipan",
  },
};

function loadPrefs() {
  try {
    const raw = JSON.parse(localStorage.getItem(PREFS_STORAGE_KEY) || "null");
    if (raw && typeof raw === "object") {
      return { ...defaultPrefs, ...raw };
    }
  } catch {
    // ignore invalid storage
  }
  return { ...defaultPrefs };
}

let userPrefs = loadPrefs();
const settingsToggle = document.getElementById("settingsToggle");
const settingsClose = document.getElementById("settingsClose");
const personalizePanel = document.getElementById("personalizePanel");
const resetPrefsBtn = document.getElementById("resetPrefsBtn");
const segButtons = document.querySelectorAll(".seg-btn[data-pref]");

function applyLanguage(lang) {
  const dict = i18nDict[lang] || i18nDict.en;
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    if (dict[key]) {
      el.textContent = dict[key];
    }
  });
}

function applyPrefs(prefs) {
  userPrefs = { ...prefs };
  document.body.classList.toggle("whitemode", prefs.theme === "light");
  document.body.classList.toggle("reduce-motion", prefs.motion === "reduced");
  document.documentElement.style.setProperty("--body-weight", prefs.weight);

  const scaleMap = { compact: "0.93", default: "1", large: "1.08" };
  document.documentElement.style.setProperty(
    "--text-scale",
    scaleMap[prefs.size] || "1",
  );

  applyLanguage(prefs.lang);
  renderPillar(activePillar);

  document.dispatchEvent(new Event("portfolioLanguageChanged"));

  segButtons.forEach((btn) => {
    const prefKey = btn.dataset.pref;
    btn.classList.toggle("active", prefs[prefKey] === btn.dataset.value);
  });

  localStorage.setItem(PREFS_STORAGE_KEY, JSON.stringify(prefs));
}

function openSettingsPanel() {
  if (!personalizePanel || !settingsToggle) return;
  personalizePanel.removeAttribute("hidden");
  settingsToggle.setAttribute("aria-expanded", "true");
}

function closeSettingsPanel() {
  if (!personalizePanel || !settingsToggle) return;
  personalizePanel.setAttribute("hidden", "");
  settingsToggle.setAttribute("aria-expanded", "false");
}

settingsToggle?.addEventListener("click", (e) => {
  e.stopPropagation();
  const isHidden = personalizePanel.hasAttribute("hidden");
  if (isHidden) {
    openSettingsPanel();
  } else {
    closeSettingsPanel();
  }
});

settingsClose?.addEventListener("click", closeSettingsPanel);

document.addEventListener("click", (e) => {
  if (
    personalizePanel &&
    !personalizePanel.hasAttribute("hidden") &&
    !personalizePanel.contains(e.target) &&
    !settingsToggle.contains(e.target)
  ) {
    closeSettingsPanel();
  }
});

segButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const key = btn.dataset.pref;
    const val = btn.dataset.value;
    applyPrefs({ ...userPrefs, [key]: val });
  });
});

resetPrefsBtn?.addEventListener("click", () => {
  applyPrefs({ ...defaultPrefs });
});

// Smooth scroll cue on pre-portfolio landing page
document.getElementById("scrollCue")?.addEventListener("click", (e) => {
  const target = document.getElementById("home");
  if (!target) return;
  e.preventDefault();
  target.scrollIntoView({
    behavior:
      userPrefs.motion === "reduced" || prefersReducedMotion.matches
        ? "auto"
        : "smooth",
    block: "start",
  });
});

// ===== 2. Scroll Progress & Topbar Elevation =====
const topbar = document.getElementById("topbar");
const scrollProgress = document.getElementById("scrollProgress");

function updateScrollUI() {
  const scrollTop = window.scrollY;
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  const pct = maxScroll > 0 ? Math.min(100, (scrollTop / maxScroll) * 100) : 0;

  if (scrollProgress) {
    scrollProgress.style.width = `${pct.toFixed(2)}%`;
  }
  topbar?.classList.toggle("scrolled", scrollTop > 24);
}

window.addEventListener("scroll", updateScrollUI, { passive: true });
updateScrollUI();

// ===== 3. Live Jakarta Clock & Typewriter Logo =====
const clockEl = document.getElementById("clock");
const clockFormatter = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Jakarta",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hour12: false,
});

function updateClock() {
  if (clockEl) {
    clockEl.textContent = `${clockFormatter.format(new Date())} WIB`;
  }
}

updateClock();
setInterval(updateClock, 1000);

const logoEl = document.getElementById("logoText");
const logoStates = ["My Portfolio", "RWI"];
let logoIndex = 0;

function typeText(text, onDone) {
  let i = 0;
  const typer = setInterval(() => {
    logoEl.textContent = text.slice(0, i + 1);
    i++;
    if (i >= text.length) {
      clearInterval(typer);
      onDone?.();
    }
  }, 60);
}

function eraseText(onDone) {
  const current = logoEl.textContent;
  let i = current.length;
  const eraser = setInterval(() => {
    logoEl.textContent = current.slice(0, i - 1);
    i--;
    if (i <= 0) {
      clearInterval(eraser);
      onDone?.();
    }
  }, 35);
}

if (logoEl && !prefersReducedMotion.matches) {
  setInterval(() => {
    eraseText(() => {
      logoIndex = (logoIndex + 1) % logoStates.length;
      typeText(logoStates[logoIndex]);
    });
  }, 11000);
}

// ===== 4. Curved-Notch Floating Dock Navigation =====
const notchShell = document.getElementById("notchShell");
const notchSvg = document.getElementById("notchSvg");
const notchPath = document.getElementById("notchPath");
const notchIndicator = document.getElementById("notchIndicator");
const notchItems = Array.from(document.querySelectorAll(".notch-item"));

let activeNavIndex = 0;
let currentNotchX = 0;
let targetNotchX = 0;
let notchAnimFrame = 0;
let isManualScrolling = false;
let manualScrollTimer = null;

function buildNotchPath(width, height, centerX) {
  const isCompact = width < 480;
  const cornerR = isCompact ? 18 : 22;
  const notchHalf = isCompact ? 29 : 44;
  const notchDepth = isCompact ? 24 : 31;

  const minCenter = cornerR + notchHalf * 0.65;
  const maxCenter = width - cornerR - notchHalf * 0.65;
  const cx = Math.max(minCenter, Math.min(maxCenter, centerX));

  const xStart = Math.max(cornerR, cx - notchHalf);
  const xEnd = Math.min(width - cornerR, cx + notchHalf);
  const leftSpan = cx - xStart;
  const rightSpan = xEnd - cx;

  return [
    `M 0,${cornerR}`,
    `A ${cornerR},${cornerR} 0 0 1 ${cornerR},0`,
    `L ${xStart.toFixed(2)},0`,
    `C ${(cx - leftSpan * 0.55).toFixed(2)},0 ${(cx - leftSpan * 0.45).toFixed(2)},${notchDepth} ${cx.toFixed(2)},${notchDepth}`,
    `C ${(cx + rightSpan * 0.45).toFixed(2)},${notchDepth} ${(cx + rightSpan * 0.55).toFixed(2)},0 ${xEnd.toFixed(2)},0`,
    `L ${(width - cornerR).toFixed(2)},0`,
    `A ${cornerR},${cornerR} 0 0 1 ${width},${cornerR}`,
    `L ${width},${height - cornerR}`,
    `A ${cornerR},${cornerR} 0 0 1 ${width - cornerR},${height}`,
    `L ${cornerR},${height}`,
    `A ${cornerR},${cornerR} 0 0 1 0,${height - cornerR}`,
    "Z",
  ].join(" ");
}

function renderNotchGeometry(cx) {
  if (!notchShell || !notchSvg || !notchPath || !notchIndicator) return;
  const width = notchShell.clientWidth;
  const height = notchShell.clientHeight;
  if (!width || !height) return;

  notchSvg.setAttribute("viewBox", `0 0 ${width} ${height}`);
  notchPath.setAttribute("d", buildNotchPath(width, height, cx));
  notchIndicator.style.transform = `translate3d(${cx.toFixed(2)}px, 0, 0) translateX(-50%)`;
}

function getItemCenterX(index) {
  const item = notchItems[index];
  if (!item || !notchShell) return 0;
  return item.offsetLeft + item.offsetWidth / 2;
}

function animateNotch() {
  const delta = targetNotchX - currentNotchX;
  if (Math.abs(delta) < 0.4 || prefersReducedMotion.matches) {
    currentNotchX = targetNotchX;
    renderNotchGeometry(currentNotchX);
    notchAnimFrame = 0;
    return;
  }

  currentNotchX += delta * 0.22;
  renderNotchGeometry(currentNotchX);
  notchAnimFrame = window.requestAnimationFrame(animateNotch);
}

function setActiveNav(index, immediate = false) {
  if (index < 0 || index >= notchItems.length) return;
  activeNavIndex = index;

  notchItems.forEach((item, idx) => {
    const isActive = idx === index;
    item.classList.toggle("is-active", isActive);
    if (isActive) {
      item.setAttribute("aria-current", "page");
    } else {
      item.removeAttribute("aria-current");
    }
  });

  targetNotchX = getItemCenterX(index);

  if (immediate || prefersReducedMotion.matches) {
    currentNotchX = targetNotchX;
    renderNotchGeometry(currentNotchX);
  } else if (!notchAnimFrame) {
    notchAnimFrame = window.requestAnimationFrame(animateNotch);
  }
}

notchItems.forEach((item, index) => {
  item.addEventListener("click", (e) => {
    const href = item.getAttribute("href");
    const target = href ? document.querySelector(href) : null;
    if (target) {
      e.preventDefault();
      isManualScrolling = true;
      clearTimeout(manualScrollTimer);
      manualScrollTimer = setTimeout(() => {
        isManualScrolling = false;
      }, 900);

      setActiveNav(index);
      target.scrollIntoView({
        behavior: prefersReducedMotion.matches ? "auto" : "smooth",
        block: "start",
      });
    }
  });
});

window.addEventListener("load", () => setActiveNav(activeNavIndex, true));
window.addEventListener("resize", () => setActiveNav(activeNavIndex, true));
setActiveNav(0, true);

// Scroll-spy & landing visibility for dock navigation
const mainNav = document.getElementById("mainNav");
const homeSection = document.getElementById("home");
const trackedSections = notchItems
  .map((item, idx) => ({
    idx,
    el: document.getElementById(item.dataset.section),
  }))
  .filter((entry) => entry.el);

function updateDockVisibility() {
  if (!mainNav || !homeSection) return;
  const homeTop = homeSection.getBoundingClientRect().top;
  const shouldShow = homeTop <= window.innerHeight * 0.65;
  mainNav.classList.toggle("is-visible", shouldShow);
  mainNav.setAttribute("aria-hidden", String(!shouldShow));
}

function updateScrollSpy() {
  updateDockVisibility();
  if (isManualScrolling) return;

  const viewportAnchor = window.innerHeight * 0.36;
  const nearBottom =
    window.innerHeight + window.scrollY >=
    document.documentElement.scrollHeight - 60;

  if (nearBottom) {
    if (activeNavIndex !== notchItems.length - 1) {
      setActiveNav(notchItems.length - 1);
    }
    return;
  }

  let matchedIdx = 0;
  trackedSections.forEach(({ idx, el }) => {
    const rect = el.getBoundingClientRect();
    if (rect.top <= viewportAnchor) {
      matchedIdx = idx;
    }
  });

  if (matchedIdx !== activeNavIndex) {
    setActiveNav(matchedIdx);
  }
}

updateDockVisibility();
window.addEventListener("scroll", updateScrollSpy, { passive: true });

// ===== 5. Identity Card Subtle 3D Tilt =====
const identityCard = document.getElementById("identityCard");
const finePointer = window.matchMedia("(pointer: fine)");

if (identityCard && finePointer.matches && !prefersReducedMotion.matches) {
  identityCard.addEventListener("pointermove", (e) => {
    const rect = identityCard.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    identityCard.style.transform = `perspective(900px) rotateX(${(-y * 6).toFixed(2)}deg) rotateY(${(x * 7).toFixed(2)}deg) translateY(-3px)`;
  });

  identityCard.addEventListener("pointerleave", () => {
    identityCard.style.transform = "";
  });
}

// ===== 6. "Let's See Who I Am" Explorer & Photo Switcher =====
const whoamiPhoto = document.getElementById("whoamiPhoto");
const whoamiPhotoCaption = document.getElementById("whoamiPhotoCaption");
const photoSwitchBtns = document.querySelectorAll(
  ".whoami-photo-switch .chip-btn",
);

photoSwitchBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    photoSwitchBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    if (whoamiPhoto) whoamiPhoto.src = btn.dataset.photo;
    if (whoamiPhotoCaption)
      whoamiPhotoCaption.textContent = btn.dataset.caption;
  });
});

const capabilityPillars = {
  en: {
    fullstack: {
      code: "AREA / 01",
      title: "Fullstack Web Development",
      desc: "Building websites that work on phones and desktops, from the HTML structure to JavaScript interactions and forms.",
      deliverables: [
        "Layouts that adapt to different screen sizes",
        "Interactive parts like modals, tabs, and sliders",
        "Forms with input validation",
      ],
      tags: ["HTML5", "CSS3", "JavaScript", "Python", "Git & GitHub"],
      cred: "Certificates: Dasar Pemrograman Web (Dicoding), Coding Camp (RevoU), DSF 54.0 (Dibimbing)",
    },

    security: {
      code: "AREA / 02",
      title: "Cyber Security Basics",
      desc: "Learning how web apps get attacked and how to defend them: reading HTTP requests, testing inputs, and fixing common weaknesses.",
      deliverables: [
        "Reading HTTP traffic and request parameters",
        "Spotting basic vulnerabilities and fixing them",
        "Working in Linux and following a basic security workflow",
      ],
      tags: [
        "Kali Linux",
        "Python",
        "Burp Suite",
        "HTTP Analysis",
        "OPSWAT CIP",
      ],
      cred: "Certificates: Introduction to Cybersecurity (Cisco Networking Academy), Introduction to CIP (OPSWAT)",
    },

    networking: {
      code: "AREA / 03",
      title: "Networking Basics",
      desc: "Understanding how data moves between devices: IPv4 subnetting, switch topology, and troubleshooting connection problems.",
      deliverables: [
        "Planning small network topologies for a school or small office, with IPv4 addressing",
        "Configuring devices, checking gateways, and troubleshooting connections",
        "Basic awareness of how cloud services connect",
      ],
      tags: ["TCP/IP", "Subnetting", "Routing Basics", "Cloud Concepts"],
      cred: "Part of the SIJA curriculum at SMKN 26 Jakarta",
    },
  },

  id: {
    fullstack: {
      code: "BIDANG / 01",
      title: "Fullstack Web Development",
      desc: "Membuat website yang nyaman dibuka di ponsel maupun desktop, dari struktur HTML sampai interaksi JavaScript dan formulir.",
      deliverables: [
        "Layout yang menyesuaikan berbagai ukuran layar",
        "Komponen interaktif seperti modal, tab, dan slider",
        "Formulir dengan validasi input",
      ],
      tags: ["HTML5", "CSS3", "JavaScript", "Python", "Git & GitHub"],
      cred: "Sertifikat: Dasar Pemrograman Web (Dicoding), Coding Camp (RevoU), DSF 54.0 (Dibimbing)",
    },

    security: {
      code: "BIDANG / 02",
      title: "Dasar Cyber Security",
      desc: "Belajar bagaimana aplikasi web diserang dan cara melindunginya: membaca HTTP request, menguji input, dan memperbaiki celah yang umum.",
      deliverables: [
        "Membaca lalu lintas HTTP dan parameter request",
        "Mengenali kerentanan dasar dan memperbaikinya",
        "Bekerja di Linux dan mengikuti alur kerja keamanan dasar",
      ],
      tags: [
        "Kali Linux",
        "Python",
        "Burp Suite",
        "HTTP Analysis",
        "OPSWAT CIP",
      ],
      cred: "Sertifikat: Introduction to Cybersecurity (Cisco Networking Academy), Introduction to CIP (OPSWAT)",
    },

    networking: {
      code: "BIDANG / 03",
      title: "Dasar Networking",
      desc: "Memahami cara data berpindah antarperangkat: subnetting IPv4, topologi switch, dan mengatasi masalah koneksi.",
      deliverables: [
        "Merancang topologi jaringan kecil untuk sekolah atau kantor kecil dengan pengalamatan IPv4",
        "Mengonfigurasi perangkat, memeriksa gateway, dan mengatasi masalah koneksi",
        "Mengetahui dasar cara layanan cloud saling terhubung",
      ],
      tags: ["TCP/IP", "Subnetting", "Routing Basics", "Cloud Concepts"],
      cred: "Bagian dari kurikulum SIJA di SMKN 26 Jakarta",
    },
  },
};

const explorerTabs = document.querySelectorAll(".explorer-tab");
const whoamiPanel = document.getElementById("whoamiPanel");
const pillarCode = document.getElementById("pillarCode");
const pillarTitle = document.getElementById("pillarTitle");
const pillarDesc = document.getElementById("pillarDesc");
const pillarDeliverables = document.getElementById("pillarDeliverables");
const pillarTags = document.getElementById("pillarTags");
const pillarCred = document.getElementById("pillarCred");

let activePillar = "fullstack";

function renderPillar(key) {
  const data = capabilityPillars[userPrefs.lang]?.[key];
  if (!data) return;

  activePillar = key;

  pillarCode.textContent = data.code;
  pillarTitle.textContent = data.title;
  pillarDesc.textContent = data.desc;
  pillarCred.textContent = data.cred;

  pillarDeliverables.innerHTML = "";
  data.deliverables.forEach((line) => {
    const li = document.createElement("li");
    li.textContent = line;
    pillarDeliverables.appendChild(li);
  });

  pillarTags.innerHTML = "";
  data.tags.forEach((tag) => {
    const span = document.createElement("span");
    span.className = "explorer-tag";
    span.textContent = tag;
    pillarTags.appendChild(span);
  });

  if (whoamiPanel) {
    whoamiPanel.style.animation = "none";
    void whoamiPanel.offsetWidth;
    whoamiPanel.style.animation = "";
  }
}

explorerTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    explorerTabs.forEach((t) => {
      t.classList.remove("active");
      t.setAttribute("aria-selected", "false");
    });
    tab.classList.add("active");
    tab.setAttribute("aria-selected", "true");
    renderPillar(tab.dataset.pillar);
  });
});

renderPillar("fullstack");
applyPrefs(userPrefs);

// ===== 7. Education Timeline Interactive Highlight =====
const educationItems = document.querySelectorAll(".education-item");

educationItems.forEach((item) => {
  const card = item.querySelector(".education-card");
  if (!card) return;

  const activate = () => {
    educationItems.forEach((el) => el.classList.remove("is-highlighted"));
    item.classList.add("is-highlighted");
  };

  card.addEventListener("click", activate);
  card.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      activate();
    }
  });
});

// ===== 8. Skills Slider, Filter & Live Inspector =====
const skillDetails = {
  HTML: {
    tag: "WEB & CODE",
    desc: {
      en: "Writing semantic HTML5 for pages, forms, and accessible structure.",
      id: "Menulis HTML5 semantik untuk halaman, formulir, dan struktur yang mudah diakses.",
    },
  },

  CSS: {
    tag: "WEB & CODE",
    desc: {
      en: "Responsive layouts with Grid and Flexbox, CSS variables, and dark and light themes.",
      id: "Layout responsif dengan Grid dan Flexbox, variabel CSS, serta tema gelap dan terang.",
    },
  },

  JavaScript: {
    tag: "WEB & CODE",
    desc: {
      en: "Working with the DOM, saving settings in localStorage, sending forms with Fetch, and building modals and animations.",
      id: "Mengelola DOM, menyimpan pengaturan di localStorage, mengirim formulir dengan Fetch, serta membuat modal dan animasi.",
    },
  },

  Python: {
    tag: "WEB & CYBER SECURITY",
    desc: {
      en: "Writing small scripts to practice automation, solve logic problems, and try basic security tasks.",
      id: "Menulis skrip kecil untuk latihan otomatisasi, soal logika, dan tugas keamanan dasar.",
    },
  },

  "Kali Linux": {
    tag: "CYBER SECURITY",
    desc: {
      en: "Using the Linux command line, checking network connections, and running basic security tools.",
      id: "Memakai command line Linux, memeriksa koneksi jaringan, dan menjalankan tool keamanan dasar.",
    },
  },

  "Burp Suite": {
    tag: "CYBER SECURITY",
    desc: {
      en: "Intercepting, inspecting, and modifying HTTP/HTTPS requests to find weak spots in a web app.",
      id: "Mencegat, memeriksa, dan mengubah request HTTP/HTTPS untuk mencari celah di aplikasi web.",
    },
  },

  Wireshark: {
    tag: "CYBER SECURITY",
    desc: {
      en: "Capturing network packets and reading them to see what is being sent.",
      id: "Menangkap paket jaringan dan membacanya untuk melihat data yang dikirim.",
    },
  },

  Git: {
    tag: "WORKFLOW",
    desc: {
      en: "Tracking changes to my code and going back to an earlier version when something breaks.",
      id: "Melacak perubahan kode dan kembali ke versi sebelumnya kalau ada yang rusak.",
    },
  },

  GitHub: {
    tag: "WORKFLOW",
    desc: {
      en: "Hosting my repositories and sharing my projects.",
      id: "Menyimpan repositori dan membagikan proyek saya.",
    },
  },
};

const skillsSlider = document.getElementById("skillsSlider");
const skillsTrack = document.getElementById("skillsTrack");
const skillsPlayToggle = document.getElementById("skillsPlayToggle");
const skillFilterBtns = document.querySelectorAll("#skillFilters .chip-btn");
const skillInspectorTag = document.getElementById("skillInspectorTag");
const skillInspectorName = document.getElementById("skillInspectorName");
const skillInspectorDesc = document.getElementById("skillInspectorDesc");

if (skillsTrack && skillsSlider) {
  const originalSkills = Array.from(skillsTrack.children);
  const clonedSkills = originalSkills.map((skill) => {
    const clone = skill.cloneNode(true);
    clone.setAttribute("aria-hidden", "true");
    return clone;
  });
  skillsTrack.append(...clonedSkills);

  let skillsFrame = 0;
  let previousFrameTime = 0;
  let isDraggingSkills = false;
  let dragStartX = 0;
  let dragStartScroll = 0;
  let isHoveringSkills = false;
  let isSkillsPaused = false;
  let activeSkillFilter = "all";
  let activeSkillName = "HTML";

  function selectSkill(name) {
    const info = skillDetails[name];
    if (!info) return;
    activeSkillName = name;

    document.addEventListener("portfolioLanguageChanged", () => {
      selectSkill(activeSkillName);
    });

    skillInspectorTag.textContent = info.tag;
    skillInspectorName.textContent = name;
    skillInspectorDesc.textContent = info.desc[userPrefs.lang] || info.desc.en;

    skillsTrack.querySelectorAll(".skill-item").forEach((el) => {
      el.classList.toggle("is-selected", el.dataset.skill === name);
    });
  }

  skillsTrack.addEventListener("click", (e) => {
    const item = e.target.closest(".skill-item");
    if (!item) return;
    selectSkill(item.dataset.skill);
  });

  skillFilterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      activeSkillFilter = btn.dataset.filter;
      skillFilterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const matchesCategory = (item) =>
        item.dataset.category.split(" ").includes(activeSkillFilter);

      skillsTrack.querySelectorAll(".skill-item").forEach((item) => {
        const match = activeSkillFilter === "all" || matchesCategory(item);

        item.classList.toggle("is-dimmed", !match);
      });

      const firstMatch = originalSkills.find(
        (item) => activeSkillFilter === "all" || matchesCategory(item),
      );

      if (firstMatch) selectSkill(firstMatch.dataset.skill);
    });
  });

  skillsPlayToggle?.addEventListener("click", () => {
    isSkillsPaused = !isSkillsPaused;
    skillsPlayToggle.textContent = isSkillsPaused ? "Play" : "Pause";
  });

  function animateSkills(timestamp) {
    if (prefersReducedMotion.matches) {
      skillsFrame = 0;
      return;
    }
    if (previousFrameTime) {
      const elapsed = Math.min(timestamp - previousFrameTime, 50);
      const loopWidth = skillsTrack.scrollWidth / 2;

      if (!isHoveringSkills && !isDraggingSkills && !isSkillsPaused) {
        skillsSlider.scrollLeft += (22 * elapsed) / 1000;
      }
      if (loopWidth > 0 && skillsSlider.scrollLeft >= loopWidth) {
        skillsSlider.scrollLeft -= loopWidth;
      }
    }
    previousFrameTime = timestamp;
    skillsFrame = window.requestAnimationFrame(animateSkills);
  }

  function startSkillsAnimation() {
    if (!prefersReducedMotion.matches && !skillsFrame) {
      previousFrameTime = 0;
      skillsFrame = window.requestAnimationFrame(animateSkills);
    }
  }

  startSkillsAnimation();

  skillsSlider.addEventListener("pointerenter", () => {
    isHoveringSkills = true;
  });
  skillsSlider.addEventListener("pointerleave", () => {
    isHoveringSkills = false;
  });
  skillsSlider.addEventListener("pointerdown", (event) => {
    if (event.pointerType !== "mouse" || event.button !== 0) return;
    isDraggingSkills = true;
    dragStartX = event.clientX;
    dragStartScroll = skillsSlider.scrollLeft;
    skillsSlider.setPointerCapture(event.pointerId);
  });
  skillsSlider.addEventListener("pointermove", (event) => {
    if (!isDraggingSkills) return;
    skillsSlider.scrollLeft = dragStartScroll - (event.clientX - dragStartX);
  });
  const stopDrag = () => {
    isDraggingSkills = false;
  };
  skillsSlider.addEventListener("pointerup", stopDrag);

  skillsSlider.addEventListener("pointerup", (event) => {
    const item = document
      .elementFromPoint(event.clientX, event.clientY)
      ?.closest(".skill-item");

    if (!item || !skillsTrack.contains(item)) return;

    selectSkill(item.dataset.skill);
  });
  skillsSlider.addEventListener("pointercancel", stopDrag);

  selectSkill("HTML");
}

// ===== 9. Projects Grid, Filter & Detail Modal =====
const projectItems = [
  {
    id: "to-do-list-website",
    category: "Web",
    year: "2026",
    title: "LetsToDo!",

    desc: {
      en: "LetsToDo! is a lightweight, interactive, web-based task management application designed to help users plan, track, and complete their daily work without distractions. With a clean interface and a positive feel, LetsToDo! is built so that anyone can quickly record and set priorities for their activities in a matter of seconds.",
      id: "LetsToDo! adalah aplikasi manajemen tugas berbasis web yang ringan dan interaktif untuk membantu pengguna merencanakan, melacak, dan menyelesaikan pekerjaan harian tanpa gangguan. Dengan tampilan yang bersih serta nuansa yang positif, LetsToDo! dirancang agar siapa saja bisa langsung mencatat dan mengatur prioritas aktivitas mereka dalam hitungan detik.",
    },

    highlights: {
      en: [
        "A modern interface that users can customize to their preferences",
        "Responsive layout that works from 360px phone screens up to wide desktops",
        "Assignment uploads and a deadline list that works as a reminder",
      ],

      id: [
        "Tampilan modern yang bisa disesuaikan dengan preferensi pengguna",
        "Layout responsif untuk layar ponsel 360px sampai desktop lebar",
        "Unggah tugas dan daftar tenggat waktu sebagai pengingat",
      ],
    },

    stack: ["HTML5", "CSS3", "JavaScript"],
  },
  {
    id: "catat-pengeluaran",
    category: "Web",
    year: "2026",
    title: "AturKu",
    image: "../ASSETS/projectImg/AturKu.png",
    url: "https://aturku-catat.vercel.app/",

    desc: {
      en: "A daily expense tracker that runs entirely within your browser. Log your expenses, view totals and charts by category (Food, Transport, Entertainment), delete or undo entries at any time, and set a monthly budget based on your salary. Data is stored in Local Storage—no server and no account required.",
      id: "Pencatat pengeluaran harian yang berjalan sepenuhnya di browser. Catat pengeluaran, lihat total dan grafik per kategori (Makan, Transport, Hiburan), hapus atau urungkan catatan kapan saja, dan atur jatah bulanan dari gaji. Data disimpan di Local Storage, tanpa server dan tanpa akun.",
    },

    highlights: {
      en: [
        "Log expenses in seconds.",
        "Plan your monthly budget from your salary.",
        "Private, account-free, and comfortable to use.",
      ],

      id: [
        "Catat pengeluaran dengan cepat.",
        "Atur jatah bulanan dari gaji.",
        "Privat, tanpa akun, nyaman dipakai.",
      ],
    },
    stack: ["HTML5", "CSS3", "JavaScript vanilla"],
  },
];

const projectsGrid = document.getElementById("projectsGrid");
const projectFilterBtns = document.querySelectorAll(
  "#projectFilters .chip-btn",
);
const projectModal = document.getElementById("projectModal");
const projectModalClose = document.getElementById("projectModalClose");
const projectModalCategory = document.getElementById("projectModalCategory");
const projectModalTitle = document.getElementById("projectModalTitle");
const projectModalDesc = document.getElementById("projectModalDesc");
const projectModalHighlights = document.getElementById(
  "projectModalHighlights",
);
const projectModalStack = document.getElementById("projectModalStack");
const projectModalImage = document.getElementById("projectModalImage");
const projectModalLink = document.getElementById("projectModalLink");

let activeProject = null;

function openProjectModal(project) {
  if (!projectModal || !project) return;

  activeProject = project;

  const lang = userPrefs.lang || "en";

  const description = project.desc[lang] || project.desc.en;

  const highlights = project.highlights[lang] || project.highlights.en;

  projectModalCategory.textContent = `${project.category} // ${project.year}`;

  projectModalTitle.textContent = project.title;
  projectModalDesc.textContent = description;

  projectModalHighlights.innerHTML = "";

  highlights.forEach((point) => {
    const li = document.createElement("li");
    li.textContent = point;
    projectModalHighlights.appendChild(li);
  });

  projectModalStack.innerHTML = "";

  project.stack.forEach((tech) => {
    const span = document.createElement("span");
    span.className = "explorer-tag";
    span.textContent = tech;
    projectModalStack.appendChild(span);
  });

  if (project.image) {
    projectModalImage.src = project.image;
    projectModalImage.alt =
      lang === "id"
        ? `Tampilan web ${project.title}`
        : `Screenshot of ${project.title}`;
    projectModalImage.hidden = false;
  } else {
    projectModalImage.hidden = true;
  }

  if (project.url) {
    projectModalLink.href = project.url;
    projectModalLink.textContent = lang === "id" ? "Buka Web" : "Visit Website";
    projectModalLink.hidden = false;
  } else {
    projectModalLink.hidden = true;
  }
  projectModal.classList.add("open");
}

function closeProjectModal() {
  projectModal?.classList.remove("open");
}

projectModalClose?.addEventListener("click", (event) => {
  event.preventDefault();
  event.stopPropagation();
  closeProjectModal();
});

projectModal?.addEventListener("click", (event) => {
  if (event.target === projectModal) {
    closeProjectModal();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeProjectModal();
  }
});

let activeProjectFilter = "all";

function renderProjects(filter = activeProjectFilter) {
  if (!projectsGrid) return;

  activeProjectFilter = filter;

  const lang = userPrefs.lang || "en";

  const list =
    filter === "all"
      ? projectItems
      : projectItems.filter((item) => item.category === filter);

  projectsGrid.innerHTML = "";

  list.forEach((project) => {
    const description = project.desc[lang] || project.desc.en;

    const imageAlt =
      lang === "id"
        ? `Tampilan web ${project.title}`
        : `Screenshot of ${project.title}`;

    const imageHtml = project.image
      ? `<img class="project-card-img" src="${project.image}" alt="${imageAlt}" loading="lazy" />`
      : "";

    const card = document.createElement("article");

    card.className = "project-card";
    card.tabIndex = 0;
    card.setAttribute("role", "button");

    card.setAttribute("aria-label", `View ${project.title}`);

    card.innerHTML = `
      ${imageHtml}
      <div>
        <div class="project-card-top">
          <span class="project-cat-tag">${project.category}</span>
          <span class="project-year">${project.year}</span>
        </div>

        <h3>${project.title}</h3>

        <p>${description}</p>
      </div>

      <div class="project-card-foot">
        <span class="project-stack-mini">
          ${project.stack.slice(0, 3).join(" / ")}
        </span>

        <span class="project-open-label">
          ${lang === "id" ? "Lihat Detail" : "See Details"} &gt;
        </span>
      </div>
    `;

    card.addEventListener("click", () => {
      openProjectModal(project);
    });

    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openProjectModal(project);
      }
    });

    projectsGrid.appendChild(card);
  });
}

renderProjects("all");

document.addEventListener("portfolioLanguageChanged", () => {
  renderProjects(activeProjectFilter);

  if (projectModal?.classList.contains("open") && activeProject) {
    openProjectModal(activeProject);
  }
});

// ===== 10. Project Box Form & Quick Topic Sync =====
const projectSubmissionForm = document.getElementById("projectSubmissionForm");
const projectSubmissionType = document.getElementById("projectSubmissionType");
const projectSubmissionMessage = document.getElementById(
  "projectSubmissionMessage",
);
const messageCounter = document.getElementById("messageCounter");
const projectFormStatus = document.getElementById("projectFormStatus");
const quickTopicBtns = document.querySelectorAll("#quickTopics .chip-btn");

quickTopicBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    if (projectSubmissionType) {
      projectSubmissionType.value = btn.dataset.topic;
    }
    quickTopicBtns.forEach((b) => b.classList.toggle("active", b === btn));
  });
});

projectSubmissionType?.addEventListener("change", () => {
  quickTopicBtns.forEach((b) =>
    b.classList.toggle(
      "active",
      b.dataset.topic === projectSubmissionType.value,
    ),
  );
});

projectSubmissionMessage?.addEventListener("input", () => {
  if (messageCounter) {
    messageCounter.textContent = `${projectSubmissionMessage.value.length} / 2000`;
  }
});

projectSubmissionForm?.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!projectSubmissionForm.reportValidity()) return;

  const submitButton = projectSubmissionForm.querySelector(
    'button[type="submit"]',
  );
  const originalText = submitButton.textContent;
  const formData = new FormData(projectSubmissionForm);
  formData.set("_subject", `Portfolio ${formData.get("type")}`);
  const payload = Object.fromEntries(formData.entries());

  submitButton.disabled = true;
  submitButton.textContent = "Sending...";
  projectFormStatus.textContent = "Sending your message...";

  try {
    const response = await fetch(
      "https://formsubmit.co/ajax/dhanniftikhar@gmail.com",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(payload),
      },
    );
    const result = await response.json();
    if (
      !response.ok ||
      (result.success !== true && result.success !== "true")
    ) {
      throw new Error(result.message || "The message could not be sent.");
    }

    projectSubmissionForm.reset();
    quickTopicBtns.forEach((b) => b.classList.remove("active"));
    if (messageCounter) messageCounter.textContent = "0 / 2000";
    projectFormStatus.textContent = "Message sent. Thank you!";
  } catch (error) {
    console.error("Project Box message failed to send:", error);
    projectFormStatus.textContent =
      "Couldn't send your message. Please try again later or email me at dhanniftikhar@gmail.com.";
  } finally {
    submitButton.disabled = false;
    submitButton.textContent = originalText;
  }
});

// ===== 11. Achievement Certificate Vault & Modal =====
const allAchievements = [
  {
    title: "Coding Camp Software Engineer",
    desc: "Issued by RevoU",
    category: "web",
    badge: "Web & Code",
    image: "../ASSETS/Certificate-jpg/Coding-Camp-Software-Engineering.jpg",
  },
  {
    title: "Introduction to Cybersecurity",
    desc: "Issued by Cisco Networking Academy",
    category: "security",
    badge: "Cyber Security",
    image:
      "../ASSETS/Certificate-jpg/Introduction_to_Cybersecurity_certificate_dhannifthikhar-gmail-com_4da5e8ef-9acb-4ca8-b7d1-4368876e9a22_page-0001.jpg",
  },
  {
    title: "Dasar Pemrograman Web",
    desc: "Issued by Dicoding",
    category: "web",
    badge: "Web & Code",
    image:
      "../ASSETS/Certificate-jpg/Sertifikat Belajar Dasar Pemrograman Web - Rezky Wildan Ifthikhar-images-0.jpg",
  },
  {
    title: "DSF 54.0 - FWD, FE & BE",
    desc: "Issued by Dibimbing",
    category: "web",
    badge: "Web & Code",
    image:
      "../ASSETS/Certificate-jpg/Sertifikat DSF 54.0 - FWD, FE & BE - Rezky Wildan Ifthikhar.jpg",
  },
  {
    title: "Introduction to CIP",
    desc: "Issued by OPSWAT",
    category: "security",
    badge: "Cyber Security",
    image:
      "../ASSETS/Certificate-jpg/Sertifikat OPSWAT Introduction To CIP - Rezky Wildan Ifthikhar.jpg",
  },
  {
    title: "Gemini Untuk Siswa",
    desc: "Issued by Google for Education",
    category: "general",
    badge: "AI & Literacy",
    image:
      "../ASSETS/Certificate-jpg/Sertifikat Gemini Untuk Siswa - Rezky Wildan Ifthikhar.jpg",
  },
  {
    title: "Introduction to Financial Literacy",
    desc: "Issued by Dicoding",
    category: "general",
    badge: "AI & Literacy",
    image:
      "../ASSETS/Certificate-jpg/Sertifikat Financial Literacy - Rezky Wildan Ifthikhar-images-0.jpg",
  },
];

let filteredAchievements = [...allAchievements];
let certIndex = 0;

const achievementSlide = document.getElementById("achievementSlide");
const achievementImage = document.getElementById("achievementImage");
const achievementTitle = document.getElementById("achievementTitle");
const achievementDesc = document.getElementById("achievementDesc");
const achievementBadge = document.getElementById("achievementBadge");
const achievementDots = document.getElementById("achievementDots");
const achievementThumbs = document.getElementById("achievementThumbs");
const achievementPrev = document.getElementById("achievementPrev");
const achievementNext = document.getElementById("achievementNext");
const certFilterBtns = document.querySelectorAll(
  "#achievementFilters .chip-btn",
);

const certModal = document.getElementById("certModal");
const modalImage = document.getElementById("modalImage");
const modalCertTitle = document.getElementById("modalCertTitle");
const modalClose = document.getElementById("modalClose");
const modalCertPrev = document.getElementById("modalCertPrev");
const modalCertNext = document.getElementById("modalCertNext");

function renderCertificate(idx) {
  if (!filteredAchievements.length) return;
  certIndex = (idx + filteredAchievements.length) % filteredAchievements.length;
  const item = filteredAchievements[certIndex];

  achievementImage.src = item.image;
  achievementImage.alt = item.title;
  achievementTitle.textContent = item.title;
  achievementDesc.textContent = item.desc;
  achievementBadge.textContent = item.badge;
  achievementSlide.dataset.image = item.image;

  achievementDots
    .querySelectorAll(".quote-dot")
    .forEach((d, i) => d.classList.toggle("active", i === certIndex));

  achievementThumbs
    .querySelectorAll(".cert-thumb-btn")
    .forEach((t, i) => t.classList.toggle("active", i === certIndex));

  if (certModal.classList.contains("open")) {
    modalImage.src = item.image;
    modalImage.alt = item.title;
    modalCertTitle.textContent = `${item.title} (${item.desc})`;
  }
}

function buildCertControls() {
  achievementDots.innerHTML = "";
  achievementThumbs.innerHTML = "";

  filteredAchievements.forEach((item, i) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = "quote-dot" + (i === 0 ? " active" : "");
    dot.setAttribute("aria-label", `Go to certificate ${i + 1}`);
    dot.addEventListener("click", () => renderCertificate(i));
    achievementDots.appendChild(dot);

    const thumb = document.createElement("button");
    thumb.type = "button";
    thumb.className = "cert-thumb-btn" + (i === 0 ? " active" : "");
    thumb.setAttribute("aria-label", `Select ${item.title}`);
    thumb.innerHTML = `<img src="${item.image}" alt="" />`;
    thumb.addEventListener("click", () => renderCertificate(i));
    achievementThumbs.appendChild(thumb);
  });

  renderCertificate(0);
}

certFilterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    const filter = btn.dataset.certFilter;
    certFilterBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    filteredAchievements =
      filter === "all"
        ? [...allAchievements]
        : allAchievements.filter((c) => c.category === filter);
    buildCertControls();
  });
});

achievementPrev?.addEventListener("click", () =>
  renderCertificate(certIndex - 1),
);
achievementNext?.addEventListener("click", () =>
  renderCertificate(certIndex + 1),
);

function openCertModal() {
  const item = filteredAchievements[certIndex];
  if (!item) return;
  modalImage.src = item.image;
  modalImage.alt = item.title;
  modalCertTitle.textContent = `${item.title} (${item.desc})`;
  certModal.classList.add("open");
}

function closeCertModal() {
  certModal.classList.remove("open");
  modalImage.src = "";
}

achievementSlide?.addEventListener("click", openCertModal);
achievementSlide?.addEventListener("keydown", (e) => {
  if (e.key === "Enter" || e.key === " ") {
    e.preventDefault();
    openCertModal();
  }
});
modalClose?.addEventListener("click", closeCertModal);
modalCertPrev?.addEventListener("click", () =>
  renderCertificate(certIndex - 1),
);
modalCertNext?.addEventListener("click", () =>
  renderCertificate(certIndex + 1),
);
certModal?.addEventListener("click", (e) => {
  if (e.target === certModal) closeCertModal();
});

buildCertControls();

// ===== 12. Daily Motivation Engine (Freely Changeable Every Day) =====
const defaultQuotes = [
  {
    text: "The only way to do great work is to love what you do.",
    author: "Steve Jobs",
    image: "../ASSETS/figure-motivation/steve-jobs-apple.jpg",
    custom: false,
  },
  {
    text: "Success is not final, failure is not fatal: it is the courage to continue that counts.",
    author: "Winston Churchill",
    image: "../ASSETS/figure-motivation/winston-churchill.jpg",
    custom: false,
  },
  {
    text: "It always seems impossible until it's done.",
    author: "Nelson Mandela",
    image: "../ASSETS/figure-motivation/nelson-mandela.jpg",
    custom: false,
  },
  {
    text: "The only thing we have to fear is fear itself.",
    author: "Franklin D. Roosevelt",
    image: "../ASSETS/figure-motivation/franklin-d-roosevelt.jpg",
    custom: false,
  },
  {
    text: "The future belongs to those who believe in the beauty of their dreams.",
    author: "Eleanor Roosevelt",
    image: "../ASSETS/figure-motivation/eleanor-roosevelt.jpg",
    custom: false,
  },
  {
    text: "Do not wait to strike till the iron is hot; but make it hot by striking.",
    author: "William Butler Yeats",
    image: "../ASSETS/figure-motivation/william-butler-yeats.jpg",
    custom: false,
  },
  {
    text: "Simplicity is the soul of efficiency.",
    author: "Austin Freeman",
    image: "",
    custom: false,
  },
  {
    text: "First, solve the problem. Then, write the code.",
    author: "John Johnson",
    image: "",
    custom: false,
  },
  {
    text: "Security is not a product, but a process.",
    author: "Bruce Schneier",
    image: "",
    custom: false,
  },
  {
    text: "Small daily improvements over time lead to remarkable results.",
    author: "Robin Sharma",
    image: "",
    custom: false,
  },
];

const QUOTES_STORAGE_KEY = "wildan_custom_quotes_v1";
const DAILY_OVERRIDE_KEY = "wildan_daily_quote_override_v1";

function loadQuotePool() {
  try {
    const saved = JSON.parse(localStorage.getItem(QUOTES_STORAGE_KEY) || "[]");
    if (Array.isArray(saved) && saved.length) {
      return [...defaultQuotes, ...saved];
    }
  } catch {
    // ignore invalid storage
  }
  return [...defaultQuotes];
}

function getJakartaDateKey() {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Jakarta",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
}

function getDailySeedIndex(poolLength) {
  const dateKey = getJakartaDateKey();
  const numeric = dateKey
    .split("-")
    .reduce((acc, part) => acc * 31 + Number(part), 7);
  return Math.abs(numeric) % poolLength;
}

let quotePool = loadQuotePool();
let quoteIndex = getDailySeedIndex(quotePool.length);

// Check if user freely pinned a specific quote for today
try {
  const override = JSON.parse(
    localStorage.getItem(DAILY_OVERRIDE_KEY) || "null",
  );
  if (
    override &&
    override.date === getJakartaDateKey() &&
    Number.isInteger(override.index) &&
    override.index >= 0 &&
    override.index < quotePool.length
  ) {
    quoteIndex = override.index;
  }
} catch {
  // ignore
}

const quoteDayBadge = document.getElementById("quoteDayBadge");
const quotePhoto = document.getElementById("quotePhoto");
const quoteMonogram = document.getElementById("quoteMonogram");
const quoteText = document.getElementById("quoteText");
const quoteAuthor = document.getElementById("quoteAuthor");
const quoteSlide = document.getElementById("quoteSlide");
const quoteDots = document.getElementById("quoteDots");
const quotePrev = document.getElementById("quotePrev");
const quoteNext = document.getElementById("quoteNext");
const quoteShuffleBtn = document.getElementById("quoteShuffleBtn");
const quoteCustomizeToggle = document.getElementById("quoteCustomizeToggle");
const quoteEditor = document.getElementById("quoteEditor");
const quoteAddForm = document.getElementById("quoteAddForm");
const customQuoteText = document.getElementById("customQuoteText");
const customQuoteAuthor = document.getElementById("customQuoteAuthor");
const quotePoolCount = document.getElementById("quotePoolCount");
const quoteTodayBtn = document.getElementById("quoteTodayBtn");
const quoteDeleteBtn = document.getElementById("quoteDeleteBtn");
const quoteResetBtn = document.getElementById("quoteResetBtn");

function getAuthorInitials(name) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join("");
}

function saveTodayOverride(idx) {
  localStorage.setItem(
    DAILY_OVERRIDE_KEY,
    JSON.stringify({ date: getJakartaDateKey(), index: idx }),
  );
}

function renderQuote(idx, persistChoice = false) {
  if (!quotePool.length) return;
  quoteIndex = (idx + quotePool.length) % quotePool.length;
  const q = quotePool[quoteIndex];

  if (persistChoice) {
    saveTodayOverride(quoteIndex);
  }

  quoteText.textContent = `"${q.text}"`;
  quoteAuthor.textContent = `${q.author}${q.custom ? " (Custom)" : ""}`;

  if (q.image) {
    quotePhoto.style.backgroundImage = `url(${q.image})`;
    quoteMonogram.textContent = "";
  } else {
    quotePhoto.style.backgroundImage = "none";
    quoteMonogram.textContent = getAuthorInitials(q.author);
  }

  const dailyDefault = getDailySeedIndex(quotePool.length);
  const formattedDate = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Jakarta",
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(new Date());

  if (quoteDayBadge) {
    quoteDayBadge.textContent =
      quoteIndex === dailyDefault
        ? `Today's Pick, ${formattedDate}`
        : `Quote ${quoteIndex + 1}/${quotePool.length}, ${formattedDate}`;
  }

  if (quotePoolCount) {
    const customCount = quotePool.filter((item) => item.custom).length;
    quotePoolCount.textContent = `${quotePool.length} quotes (${customCount} custom)`;
  }

  if (quoteDeleteBtn) {
    quoteDeleteBtn.disabled = !q.custom;
    quoteDeleteBtn.style.opacity = q.custom ? "1" : "0.45";
  }

  quoteDots
    .querySelectorAll(".quote-dot")
    .forEach((dot, i) => dot.classList.toggle("active", i === quoteIndex));

  quoteSlide.style.animation = "none";
  void quoteSlide.offsetWidth;
  quoteSlide.style.animation = "";
}

function buildQuoteDots() {
  quoteDots.innerHTML = "";
  quotePool.forEach((_, i) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = "quote-dot" + (i === quoteIndex ? " active" : "");
    dot.setAttribute("aria-label", `Select quote ${i + 1}`);
    dot.addEventListener("click", () => renderQuote(i, true));
    quoteDots.appendChild(dot);
  });
}

quotePrev?.addEventListener("click", () => renderQuote(quoteIndex - 1, true));
quoteNext?.addEventListener("click", () => renderQuote(quoteIndex + 1, true));

quoteShuffleBtn?.addEventListener("click", () => {
  if (quotePool.length <= 1) return;
  let nextIdx = quoteIndex;
  while (nextIdx === quoteIndex) {
    nextIdx = Math.floor(Math.random() * quotePool.length);
  }
  renderQuote(nextIdx, true);
});

quoteCustomizeToggle?.addEventListener("click", () => {
  const isHidden = quoteEditor.hasAttribute("hidden");
  if (isHidden) {
    quoteEditor.removeAttribute("hidden");
    quoteCustomizeToggle.setAttribute("aria-expanded", "true");
    quoteCustomizeToggle.classList.add("active");
  } else {
    quoteEditor.setAttribute("hidden", "");
    quoteCustomizeToggle.setAttribute("aria-expanded", "false");
    quoteCustomizeToggle.classList.remove("active");
  }
});

quoteAddForm?.addEventListener("submit", (e) => {
  e.preventDefault();
  const text = customQuoteText.value.trim();
  const author = customQuoteAuthor.value.trim();
  if (!text || !author) return;

  const newEntry = { text, author, image: "", custom: true };
  const existingCustom = quotePool.filter((q) => q.custom);
  existingCustom.push(newEntry);
  localStorage.setItem(QUOTES_STORAGE_KEY, JSON.stringify(existingCustom));

  quotePool = loadQuotePool();
  const newIndex = quotePool.length - 1;
  buildQuoteDots();
  renderQuote(newIndex, true);
  quoteAddForm.reset();
});

quoteTodayBtn?.addEventListener("click", () => {
  localStorage.removeItem(DAILY_OVERRIDE_KEY);
  renderQuote(getDailySeedIndex(quotePool.length), false);
});

quoteDeleteBtn?.addEventListener("click", () => {
  const current = quotePool[quoteIndex];
  if (!current?.custom) return;

  const remainingCustom = quotePool.filter(
    (q, idx) => q.custom && idx !== quoteIndex,
  );
  localStorage.setItem(QUOTES_STORAGE_KEY, JSON.stringify(remainingCustom));
  quotePool = loadQuotePool();
  buildQuoteDots();
  renderQuote(getDailySeedIndex(quotePool.length), false);
});

quoteResetBtn?.addEventListener("click", () => {
  localStorage.removeItem(QUOTES_STORAGE_KEY);
  localStorage.removeItem(DAILY_OVERRIDE_KEY);
  quotePool = loadQuotePool();
  buildQuoteDots();
  renderQuote(getDailySeedIndex(quotePool.length), false);
});

buildQuoteDots();
renderQuote(quoteIndex, false);

// ===== 13. Copy Email Action =====
const copyEmailBtn = document.getElementById("copyEmailBtn");

copyEmailBtn?.addEventListener("click", async () => {
  const email = "dhanniftikhar@gmail.com";
  try {
    await navigator.clipboard.writeText(email);
    copyEmailBtn.textContent = "Copied!";
    setTimeout(() => {
      copyEmailBtn.textContent = "Copy Email";
    }, 2000);
  } catch {
    copyEmailBtn.textContent = email;
  }
});

// ===== 14. Section Scroll Reveal & Global Escape Handler =====
const revealSections = document.querySelectorAll(".reveal-section");
const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in-view");
        sectionObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 },
);

revealSections.forEach((section) => sectionObserver.observe(section));

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeCertModal();
    closeProjectModal();
    closeSettingsPanel();
  }
  if (certModal.classList.contains("open")) {
    if (e.key === "ArrowLeft") renderCertificate(certIndex - 1);
    if (e.key === "ArrowRight") renderCertificate(certIndex + 1);
  }
});
