/* ============================================================
   Fundación Ángeles de la Guarda — JavaScript (vanilla)
   ============================================================ */
(function () {
  "use strict";

  /* ---------- 1. Navbar sticky con sombra al hacer scroll ---------- */
  const navbar = document.getElementById("navbar");
  const onScroll = () => navbar.classList.toggle("scrolled", window.scrollY > 20);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- 2. Menú hamburguesa (móvil) ---------- */
  const hamburger = document.getElementById("hamburger");
  const navMenu = document.getElementById("navMenu");

  const closeMenu = () => {
    navMenu.classList.remove("open");
    hamburger.classList.remove("open");
    hamburger.setAttribute("aria-expanded", "false");
    hamburger.setAttribute("aria-label", "Abrir menú");
  };
  const toggleMenu = () => {
    const open = navMenu.classList.toggle("open");
    hamburger.classList.toggle("open", open);
    hamburger.setAttribute("aria-expanded", String(open));
    hamburger.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
  };

  hamburger.addEventListener("click", toggleMenu);
  // Cerrar al pulsar un enlace del menú
  navMenu.querySelectorAll("a").forEach((a) => a.addEventListener("click", closeMenu));
  // Cerrar con Escape
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeMenu();
  });

  /* ---------- 3. Animaciones reveal con IntersectionObserver ---------- */
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -50px 0px" }
    );
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("visible"));
  }

  /* ---------- 4. Modal Ángel Guardián ---------- */
  const modal = document.getElementById("guardianModal");
  const openBtn = document.getElementById("openGuardian");
  const closeBtn = document.getElementById("closeGuardian");

  const openModal = () => {
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    closeBtn.focus();
  };
  const closeModal = () => {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  };

  openBtn.addEventListener("click", openModal);
  closeBtn.addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("open")) closeModal();
  });

  /* ---------- 5. Formulario de contacto ---------- */
  const form = document.getElementById("contactForm");
  const note = document.getElementById("formNote");

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    const nombre = form.nombre.value.trim().split(" ")[0] || "";
    note.textContent = `¡Gracias${nombre ? ", " + nombre : ""}! Hemos recibido tu mensaje. Te contactaremos muy pronto.`;
    note.classList.add("ok");
    form.reset();
    setTimeout(() => {
      note.textContent = "";
      note.classList.remove("ok");
    }, 7000);
  });

  /* ---------- 6. Parallax sutil de las tarjetas satélite (hero) ---------- */
  const heroMedia = document.getElementById("heroMedia");
  const satellites = heroMedia ? heroMedia.querySelectorAll(".satellite") : [];
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (heroMedia && satellites.length && finePointer && !reduceMotion) {
    heroMedia.addEventListener("mousemove", (e) => {
      const r = heroMedia.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;  // -0.5 .. 0.5
      const y = (e.clientY - r.top) / r.height - 0.5;
      satellites.forEach((s) => {
        const depth = parseFloat(s.dataset.depth || "2");
        s.style.transform = `translate(${x * depth * 14}px, ${y * depth * 14}px)`;
      });
    });
    heroMedia.addEventListener("mouseleave", () => {
      satellites.forEach((s) => (s.style.transform = ""));
    });
  }

  /* ---------- 7. Lightbox de la galería ---------- */
  const gallery = document.getElementById("gallery");
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxClose = document.getElementById("lightboxClose");

  if (gallery && lightbox) {
    const openLightbox = (src, alt) => {
      lightboxImg.src = src;
      lightboxImg.alt = alt || "";
      lightbox.classList.add("open");
      lightbox.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
    };
    const closeLightbox = () => {
      lightbox.classList.remove("open");
      lightbox.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
    };
    gallery.querySelectorAll(".gallery-item").forEach((fig) => {
      fig.addEventListener("click", () => {
        const img = fig.querySelector("img");
        if (img) openLightbox(img.currentSrc || img.src, img.alt);
      });
    });
    lightboxClose.addEventListener("click", closeLightbox);
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) closeLightbox();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && lightbox.classList.contains("open")) closeLightbox();
    });
  }

  /* ---------- 8. Año dinámico en el footer (por si cambia) ---------- */
  // Mantiene el copyright actualizado automáticamente.
  const yearTargets = document.querySelectorAll(".footer-bottom p");
  yearTargets.forEach((p) => {
    p.innerHTML = p.innerHTML.replace(/©\s*\d{4}/, "© " + new Date().getFullYear());
  });
})();
