const TRANSLATIONS = {
  en: {
    "nav.home": "Home",
    "nav.about": "About Me",
    "nav.education": "Education",
    "nav.projects": "Projects",
    "nav.contact": "Contact",
    "nav.cta": "Let's Talk",
    "theme.toDark": "Switch to dark mode",
    "theme.toLight": "Switch to light mode",
    "hero.eyebrow": "✦ SOFTWARE DEVELOPMENT STUDENT",
    "hero.greeting": "Hi, I'm",
    "hero.role": "Fullstack Developer in Training",
    "hero.desc":
      "I'm Monica Velasco Soto, an IT & Software Development student at UTC and Back End Developer intern, focused on high-performance web & mobile apps, AWS cloud architectures, and STEM community leadership.",
    "hero.btnProjects": "Explore Projects ↗",
    "hero.btnAbout": "About Me",
    "hero.terminal": "Building pretty & functional things with code.",
    "about.index": "01 — ABOUT ME",
    "about.title": "Get to know me",
    "about.whoBadge": "Who I Am",
    "about.whoText":
      "I am Monica Velasco Soto, a Software Engineer in training experienced in leading Scrum teams and building end-to-end web, mobile, and AWS cloud systems. Beyond code, I actively lead STEM initiatives like TECNOLOchicas to empower more women and youth in tech.",
    "about.goalBadge": "Who I Want to Be",
    "about.goalText":
      "I aspire to become a skilled full-stack developer and work for big companies like Google, Pinterest, or Microsoft. I want to travel and also want to have a cozy home with my future family and pets.",
    "about.likesBadge": "Things I Like",
    "about.like1": "Coding",
    "about.like2": "Pink",
    "about.like3": "Cats",
    "about.like4": "Books (Percy Jackson, Better Off Friends)",
    "about.like5": "Music (Gracie Abrams, Sabrina Carpenter, The Neighbourhood)",
    "about.like6": "Minecraft & cozy games",
    "about.hobbiesBadge": "Hobbies",
    "about.hobby1": "Binge-watching series",
    "about.hobby2": "Cross-stitch",
    "about.hobby3": "Reading",
    "about.hobby4": "Puzzles & block assembly",
    "about.hobby5": "Gym",
    "edu.index": "02 — BACKGROUND",
    "edu.title": "Education & Toolbox",
    "edu.academicTitle": "Experience & Education",
    "edu.expDate": "Feb 2026 — Present · Internship",
    "edu.expTitle": "Back End Developer",
    "edu.utcDate": "Sept 2024 — Dec 2027",
    "edu.utcTitle": "B.Eng. in IT & Digital Innovation (TSU Software Dev)",
    "edu.cbtaTitle": "Office Automation",
    "edu.coursesTitle": "Courses & Certificates",
    "edu.courseTecno": "Educational Leaders (Líderes Educativos)",
    "edu.courseLlama": "Llama Ecosystem AI Development Bootcamp",
    "edu.courseAi": "AI Agents & Intelligent Systems",
    "edu.courseMendix": "Mendix Rapid Dev & Systems Thinking",
    "edu.progTitle": "Tech Stack & Cloud",
    "edu.softTitle": "Soft Skills",
    "edu.soft1": "Scrum & Agile Leadership",
    "edu.soft2": "Youth STEM Mentoring",
    "edu.soft3": "Problem-solving",
    "edu.soft4": "Teamwork & Communication",
    "edu.langTitle": "Languages",
    "edu.lang1": "Spanish — Native",
    "edu.lang2": "English — Intermediate B1",
    "edu.lang3": "Italian — Basic",
    "proj.index": "03 — SELECTED WORK",
    "proj.title": "Projects",
    "proj.p1Desc":
      "Full-stack platform for optimizing agricultural irrigation with ESP32 IoT sensors, AI predictions, and a REST API in Python.",
    "proj.p2Desc":
      "Comprehensive clinical & business management system with POS, multi-branch inventory control, audit logs, and CFDI support.",
    "proj.p3Desc":
      "Cross-platform web and mobile application built with Angular, Ionic, and Capacitor to explore local tourism and experiences.",
    "proj.p4Desc":
      "Led as Scrum Master & Fullstack Dev: virtual/in-person appointments and e-prescriptions built with Ionic, Angular, Flask, and MongoDB.",
    "proj.cta": "View on GitHub ↗",
    "contact.index": "04 — CONTACT",
    "contact.title": "Get in touch",
    "contact.subtitle": "Let's connect",
    "contact.desc":
      "If you'd like to collaborate, chat about tech, or just say hi, you can reach me through any of these platforms:",
    "footer.copy": "© 2026 Monica Velasco (Mon) · Built with ♥",
    "footer.top": "Back to top ↑",
  },
  es: {
    "nav.home": "Inicio",
    "nav.about": "Sobre mí",
    "nav.education": "Educación",
    "nav.projects": "Proyectos",
    "nav.contact": "Contacto",
    "nav.cta": "Hablemos",
    "theme.toDark": "Cambiar a modo oscuro",
    "theme.toLight": "Cambiar a modo claro",
    "hero.eyebrow": "✦ ESTUDIANTE DE DESARROLLO DE SOFTWARE",
    "hero.greeting": "Hola, soy",
    "hero.role": "Desarrolladora Fullstack en Formación",
    "hero.desc":
      "Soy Mónica Velasco Soto, estudiante de Ingeniería en TI en la UTC y practicante de Back End Developer, enfocada en apps web y móviles, arquitecturas en AWS e impulso a mujeres y jóvenes en STEM.",
    "hero.btnProjects": "Ver Proyectos ↗",
    "hero.btnAbout": "Sobre mí",
    "hero.terminal": "Creando cosas bonitas y funcionales con código.",
    "about.index": "01 — SOBRE MÍ",
    "about.title": "Conóceme un poco",
    "about.whoBadge": "Quién soy",
    "about.whoText":
      "Soy Mónica Velasco Soto, Ingeniera de Software en formación con experiencia liderando equipos Scrum y construyendo sistemas web, móviles y en la nube con AWS. Más allá del código, lidero iniciativas STEM como TECNOLOchicas para abrir espacios a más mujeres y jóvenes.",
    "about.goalBadge": "Quién quiero ser",
    "about.goalText":
      "Aspiro a convertirme en una desarrolladora full-stack y trabajar en grandes empresas como Google, Pinterest o Microsoft. Quiero viajar y tener un hogar acogedor con mi futura familia y mascotas.",
    "about.likesBadge": "Cosas que me gustan",
    "about.like1": "Programar",
    "about.like2": "Color rosa",
    "about.like3": "Gatos",
    "about.like4": "Libros (Percy Jackson, Better Off Friends)",
    "about.like5": "Música (Gracie Abrams, Sabrina Carpenter, The Neighbourhood)",
    "about.like6": "Minecraft y juegos cozy",
    "about.hobbiesBadge": "Pasatiempos",
    "about.hobby1": "Maratonear series",
    "about.hobby2": "Punto de cruz",
    "about.hobby3": "Leer",
    "about.hobby4": "Rompecabezas y bloques",
    "about.hobby5": "Gimnasio",
    "edu.index": "02 — TRAYECTORIA",
    "edu.title": "Educación y Habilidades",
    "edu.academicTitle": "Experiencia y Educación",
    "edu.expDate": "Feb 2026 — Actualidad · Prácticas",
    "edu.expTitle": "Back End Developer",
    "edu.utcDate": "Sept 2024 — Dic 2027",
    "edu.utcTitle": "Ing. en TI e Innovación Digital (TSU Desarrollo de Software)",
    "edu.cbtaTitle": "Ofimática",
    "edu.coursesTitle": "Cursos y Certificados",
    "edu.courseTecno": "Líderes Educativos",
    "edu.courseLlama": "Bootcamp Ecosistema Llama para desarrollo de IA",
    "edu.courseAi": "Agentes de IA y Sistemas Inteligentes",
    "edu.courseMendix": "Mendix Rapid Dev y Pensamiento Sistémico",
    "edu.progTitle": "Stack Técnico y Cloud",
    "edu.softTitle": "Habilidades Blandas",
    "edu.soft1": "Liderazgo Scrum y Agile",
    "edu.soft2": "Mentoría STEM para jóvenes",
    "edu.soft3": "Resolución de problemas",
    "edu.soft4": "Comunicación y trabajo en equipo",
    "edu.langTitle": "Idiomas",
    "edu.lang1": "Español — Nativo",
    "edu.lang2": "Inglés — Intermedio B1",
    "edu.lang3": "Italiano — Básico",
    "proj.index": "03 — PORTAFOLIO",
    "proj.title": "Proyectos",
    "proj.p1Desc":
      "Plataforma full-stack para optimizar riegos agrícolas con sensores IoT ESP32, predicciones con IA y API REST en Python.",
    "proj.p2Desc":
      "Sistema integral de gestión clínica y punto de venta (POS) con inventario multi-sucursal, auditoría y soporte CFDI.",
    "proj.p3Desc":
      "Aplicación web y móvil multiplataforma creada con Angular, Ionic y Capacitor para explorar turismo y experiencias locales.",
    "proj.p4Desc":
      "Liderado como Scrum Master y Fullstack Dev: citas médicas virtuales/presenciales y recetas electrónicas con Ionic, Angular, Flask y MongoDB.",
    "proj.cta": "Ver en GitHub ↗",
    "contact.index": "04 — CONTACTO",
    "contact.title": "Ponte en contacto",
    "contact.subtitle": "Conectemos",
    "contact.desc":
      "Si quieres colaborar, platicar de tecnología o simplemente saludar, puedes escribirme por cualquiera de estas plataformas:",
    "footer.copy": "© 2026 Mónica Velasco (Mon) · Hecho con ♥",
    "footer.top": "Volver arriba ↑",
  },
};

function createParticles() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const background = document.getElementById("dynamicBackground");
  if (!background) return;

  const particleCount = 18;
  for (let i = 0; i < particleCount; i++) {
    const particle = document.createElement("div");
    particle.classList.add("particle");

    const size = Math.random() * 4 + 2;
    particle.style.width = `${size}px`;
    particle.style.height = `${size}px`;
    particle.style.left = `${Math.random() * 100}%`;
    particle.style.top = `${Math.random() * 100}%`;
    particle.style.animationDelay = `${Math.random() * 6}s`;

    background.appendChild(particle);
  }
}

function initThemeToggle() {
  const meta = document.querySelector('meta[name="color-scheme"]');
  const toggleBtn = document.getElementById("themeToggle");
  if (!meta || !toggleBtn) return;

  const getCurrentTheme = () =>
    meta.content === "dark" ? "dark" : "light";

  toggleBtn.addEventListener("click", () => {
    const nextTheme = getCurrentTheme() === "dark" ? "light" : "dark";
    meta.content = nextTheme;
    try {
      localStorage.setItem("color-scheme", nextTheme);
    } catch {
      // Ignore storage errors in restricted contexts
    }
  });

  window.addEventListener("storage", (event) => {
    if (event.key === "color-scheme") {
      meta.content =
        event.newValue === "dark" || event.newValue === "light"
          ? event.newValue
          : "light";
    }
  });
}

function applyLanguage(lang) {
  const dict = TRANSLATIONS[lang] || TRANSLATIONS.en;
  document.documentElement.lang = lang;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    if (dict[key]) {
      el.textContent = dict[key];
    }
  });

  const langCode = document.getElementById("langCode");
  const langToggle = document.getElementById("langToggle");
  if (langCode && langToggle) {
    const nextLang = lang === "en" ? "es" : "en";
    langCode.textContent = nextLang.toUpperCase();
    langToggle.setAttribute(
      "aria-label",
      nextLang === "es"
        ? "Switch language to Spanish"
        : "Cambiar idioma a inglés"
    );
  }
}

function initLanguageToggle() {
  const langToggle = document.getElementById("langToggle");
  if (!langToggle) return;

  let currentLang = "en";
  try {
    const saved = localStorage.getItem("site-lang");
    if (saved === "es" || saved === "en") {
      currentLang = saved;
    }
  } catch {
    // Ignore storage errors
  }

  applyLanguage(currentLang);

  langToggle.addEventListener("click", () => {
    currentLang = currentLang === "en" ? "es" : "en";
    applyLanguage(currentLang);
    try {
      localStorage.setItem("site-lang", currentLang);
    } catch {
      // Ignore storage errors
    }
  });
}

function initMobileMenu() {
  const menuBtn = document.getElementById("navMenuBtn");
  const navLinks = document.getElementById("navLinks");
  if (!menuBtn || !navLinks) return;

  menuBtn.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("is-open");
    menuBtn.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("is-open");
      menuBtn.setAttribute("aria-expanded", "false");
    });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  createParticles();
  initThemeToggle();
  initLanguageToggle();
  initMobileMenu();
});
