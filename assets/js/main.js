document.addEventListener("DOMContentLoaded", () => {
  // Reading progress bar & scroll-to-top button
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
      scrollTopBtn.classList.toggle("visible", scrollTop > 220);
    }
  };

  window.addEventListener("scroll", updateScrollUI, { passive: true });
  updateScrollUI();

  if (scrollTopBtn) {
    scrollTopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // Mobile navigation drawer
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

  // Count-up animation for hero stats (respects prefers-reduced-motion)
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const countEls = document.querySelectorAll("[data-count]");
  if (countEls.length && !reduceMotion && "IntersectionObserver" in window) {
    const animateCount = (el) => {
      const target = parseInt(el.getAttribute("data-count"), 10);
      const suffix = el.getAttribute("data-suffix") || "";
      if (Number.isNaN(target)) return;
      const start = Math.max(0, target - Math.min(target, 60));
      const duration = 700;
      const startTime = performance.now();

      const tick = (now) => {
        const progress = Math.min(1, (now - startTime) / duration);
        const val = Math.round(start + (target - start) * progress);
        el.textContent = `${val}${suffix}`;
        if (progress < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCount(entry.target);
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.3 }
    );
    countEls.forEach((el) => observer.observe(el));
  }

  // Accessible Lightbox Dialog with focus management
  const lightbox = document.getElementById("site-lightbox");
  const lightboxImg = document.getElementById("site-lightbox-img");
  const lightboxCaption = document.getElementById("site-lightbox-caption");
  const lightboxClose = document.getElementById("site-lightbox-close");
  let lastTrigger = null;

  if (lightbox && lightboxImg) {
    const openLightbox = (trigger) => {
      const img = trigger.querySelector("img") || trigger;
      lastTrigger = trigger;
      lightboxImg.src = img.getAttribute("src");
      lightboxImg.alt = img.getAttribute("alt") || "Image preview";
      if (lightboxCaption) {
        lightboxCaption.textContent =
          trigger.getAttribute("data-caption") || img.getAttribute("alt") || "";
      }
      lightbox.classList.add("open");
      if (lightboxClose) lightboxClose.focus();
    };

    const closeLightbox = () => {
      if (!lightbox.classList.contains("open")) return;
      lightbox.classList.remove("open");
      lightboxImg.src = "";
      if (lastTrigger && typeof lastTrigger.focus === "function") {
        lastTrigger.focus();
      }
    };

    document.querySelectorAll("[data-lightbox]").forEach((el) => {
      el.addEventListener("click", () => openLightbox(el));
    });

    if (lightboxClose) {
      lightboxClose.addEventListener("click", closeLightbox);
    }

    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) closeLightbox();
    });

    document.addEventListener("keydown", (e) => {
      if (!lightbox.classList.contains("open")) return;
      if (e.key === "Escape") {
        closeLightbox();
      } else if (e.key === "Tab" && lightboxClose) {
        e.preventDefault();
        lightboxClose.focus();
      }
    });
  }

  // Bilingual EN / हिन्दी toggle (supports data-en / data-hi attributes)
  const langToggleBtn = document.getElementById("lang-toggle-btn");
  const applyLanguage = (lang) => {
    const isHi = lang === "hi";
    document.documentElement.lang = isHi ? "hi" : "en-US";
    document.querySelectorAll("[data-en][data-hi]").forEach((el) => {
      el.textContent = el.getAttribute(isHi ? "data-hi" : "data-en");
    });
    if (langToggleBtn) {
      langToggleBtn.textContent = isHi ? "EN" : "हिन्दी";
      langToggleBtn.setAttribute(
        "aria-label",
        isHi ? "Switch language to English" : "भाषा हिन्दी में बदलें"
      );
      langToggleBtn.setAttribute("aria-pressed", String(isHi));
    }
  };

  const savedLang = localStorage.getItem("deep_lang") || "en";
  if (savedLang === "hi") applyLanguage("hi");

  if (langToggleBtn) {
    langToggleBtn.addEventListener("click", () => {
      const next = document.documentElement.lang === "hi" ? "en" : "hi";
      localStorage.setItem("deep_lang", next);
      applyLanguage(next);
    });
  }

  // Contact Form: progressive enhancement for Formspree/Web3Forms with email/WhatsApp fallback
  const contactForm = document.getElementById("deep-contact-form");
  const formStatus = document.getElementById("contact-form-status");
  if (contactForm && formStatus) {
    contactForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const firstName = contactForm.firstName.value.trim();
      const lastName = contactForm.lastName.value.trim();
      const email = contactForm.email.value.trim();
      const message = contactForm.message.value.trim();

      if (!firstName || !email || !message) {
        formStatus.className = "form-status error";
        formStatus.textContent = "Please complete all required fields.";
        return;
      }

      const endpoint = (contactForm.getAttribute("data-endpoint") || "").trim();
      if (endpoint) {
        try {
          const resp = await fetch(endpoint, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Accept: "application/json",
            },
            body: JSON.stringify({
              name: `${firstName} ${lastName}`.trim(),
              email,
              message,
            }),
          });
          if (resp.ok) {
            formStatus.className = "form-status success";
            formStatus.textContent = `Thank you, ${firstName}. Your enquiry has been sent to DEEP.`;
            contactForm.reset();
            return;
          }
        } catch (_) {
          // Fall through to direct email/WhatsApp guidance
        }
      }

      const subject = encodeURIComponent(
        `Website Enquiry from ${firstName} ${lastName}`.trim()
      );
      const body = encodeURIComponent(
        `Name: ${firstName} ${lastName}\nEmail: ${email}\n\nMessage:\n${message}`
      );
      const waText = encodeURIComponent(
        `Hello DEEP, my name is ${firstName} ${lastName} (${email}). ${message}`.trim()
      );
      formStatus.className = "form-status success";
      formStatus.innerHTML =
        `Thank you, <strong>${firstName}</strong>. Send directly via ` +
        `<a href="https://wa.me/919431427533?text=${waText}" target="_blank" rel="noopener noreferrer">WhatsApp</a> ` +
        `or <a href="mailto:deepngo@gmail.com?subject=${subject}&body=${body}">Email (deepngo@gmail.com)</a>.`;
    });
  }
});
