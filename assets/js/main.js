document.addEventListener("DOMContentLoaded", () => {
  // Reading progress bar
  const progressBar = document.querySelector(".reading-progress-bar");
  const scrollTopBtn = document.querySelector(".scroll-top-btn");

  const updateScrollUI = () => {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight =
      document.documentElement.scrollHeight -
      document.documentElement.clientHeight;

    if (progressBar) {
      const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      progressBar.style.width = `${Math.min(100, Math.max(0, pct))}%`;
    }

    if (scrollTopBtn) {
      if (scrollTop > 220) {
        scrollTopBtn.classList.add("visible");
      } else {
        scrollTopBtn.classList.remove("visible");
      }
    }
  };

  window.addEventListener("scroll", updateScrollUI, { passive: true });
  updateScrollUI();

  if (scrollTopBtn) {
    scrollTopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // Mobile navigation toggle
  const navToggle = document.querySelector(".nav-toggle");
  const mainNav = document.querySelector(".main-nav");
  const siteHeader = document.querySelector(".site-header");
  if (navToggle && mainNav) {
    const closeNav = () => {
      mainNav.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
      navToggle.textContent = "☰";
    };

    navToggle.addEventListener("click", () => {
      const expanded = mainNav.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(expanded));
      navToggle.textContent = expanded ? "✕" : "☰";
    });

    mainNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeNav);
    });

    document.addEventListener("click", (e) => {
      if (siteHeader && !siteHeader.contains(e.target)) {
        closeNav();
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeNav();
    });
  }

  // Highlight active navigation link
  const currentFile =
    window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav-link").forEach((link) => {
    const href = link.getAttribute("href");
    if (href === currentFile) {
      link.classList.add("active");
    }
  });

  // Certificate image lightbox
  const lightbox = document.getElementById("cert-lightbox");
  const lightboxImg = document.getElementById("cert-lightbox-img");
  const lightboxClose = document.getElementById("cert-lightbox-close");

  if (lightbox && lightboxImg) {
    document.querySelectorAll("[data-lightbox]").forEach((img) => {
      img.addEventListener("click", () => {
        lightboxImg.src = img.getAttribute("src");
        lightboxImg.alt = img.getAttribute("alt") || "Certificate Preview";
        lightbox.classList.add("open");
      });
    });

    const closeLightbox = () => lightbox.classList.remove("open");
    if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) closeLightbox();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeLightbox();
    });
  }

  // Contact form handler (static mailto fallback + confirmation message)
  const contactForm = document.getElementById("deep-contact-form");
  const formStatus = document.getElementById("contact-form-status");
  if (contactForm && formStatus) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const firstName = contactForm.firstName.value.trim();
      const lastName = contactForm.lastName.value.trim();
      const email = contactForm.email.value.trim();
      const message = contactForm.message.value.trim();

      if (!firstName || !email || !message) {
        formStatus.className = "form-status";
        formStatus.style.display = "block";
        formStatus.style.background = "#fef2f2";
        formStatus.style.color = "#991b1b";
        formStatus.textContent = "Please complete all required fields.";
        return;
      }

      const subject = encodeURIComponent(
        `Website Enquiry from ${firstName} ${lastName}`.trim()
      );
      const body = encodeURIComponent(
        `Name: ${firstName} ${lastName}\nEmail: ${email}\n\nMessage:\n${message}`
      );
      formStatus.className = "form-status success";
      formStatus.innerHTML =
        `Thank you, <strong>${firstName}</strong>. Your message is ready to send via your email client to <a href="mailto:deepngo@gmail.com?subject=${subject}&body=${body}">deepngo@gmail.com</a>.`;
      window.location.href = `mailto:deepngo@gmail.com?subject=${subject}&body=${body}`;
    });
  }
});
