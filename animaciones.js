// Crear partículas dinámicas
function createParticles() {
  const background = document.getElementById("dynamicBackground");
  const particleCount = 30;

  for (let i = 0; i < particleCount; i++) {
    const particle = document.createElement("div");
    particle.classList.add("particle");

    const size = Math.random() * 4 + 1;
    particle.style.width = `${size}px`;
    particle.style.height = `${size}px`;
    particle.style.left = `${Math.random() * 100}%`;
    particle.style.top = `${Math.random() * 100}%`;
    particle.style.animationDelay = `${Math.random() * 6}s`;

    background.appendChild(particle);
  }

  for (let i = 0; i < 5; i++) {
    const line = document.createElement("div");
    line.classList.add("tech-line");
    line.style.top = `${Math.random() * 100}%`;
    line.style.width = `${Math.random() * 50 + 20}%`;
    line.style.animationDelay = `${Math.random() * 4}s`;
    background.appendChild(line);
  }

  const silhouettes = [
    { class: "silhouette-1", element: document.createElement("div") },
    { class: "silhouette-2", element: document.createElement("div") },
    { class: "silhouette-3", element: document.createElement("div") },
  ];

  silhouettes.forEach((silhouette) => {
    silhouette.element.classList.add("tech-silhouette", silhouette.class);
    background.appendChild(silhouette.element);
  });
}

// Controlar visibilidad del navbar
function toggleNavbar() {
  const navbar = document.getElementById("mainNavbar");
  const homeSection = document.getElementById("home");
  
  // Usar Intersection Observer para mejor detección
  const homeObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navbar.classList.add("hidden");
      } else {
        navbar.classList.remove("hidden");
      }
    });
  }, { threshold: 0.5 });
  
  homeObserver.observe(homeSection);
}

// Smooth scroll para los enlaces
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  });
});

// Inicializar cuando el DOM esté listo
document.addEventListener("DOMContentLoaded", function () {
  createParticles();
  toggleNavbar(); // Estado inicial

  // Actualizar navbar al hacer scroll
  window.addEventListener("scroll", toggleNavbar);
  window.addEventListener("resize", toggleNavbar);
});

// Asegurar que solo un toggle esté abierto a la vez
document.querySelectorAll('.toggle-btn').forEach(btn => {
    btn.addEventListener('click', function () {
      const target = document.querySelector(this.dataset.bsTarget);
      // Si el toggle ya está abierto, no hagas nada
      if (target.classList.contains('show')) return;
      // Cierra todos los toggles
      document.querySelectorAll('.collapse.show').forEach(open => {
        if (open !== target) {
          open.classList.remove('show');
        }
      });
    });
  });
