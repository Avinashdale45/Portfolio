document.addEventListener("DOMContentLoaded", () => {
  // 1. Scroll Progress, Active Nav Highlighting & Back-to-Top Visibility
  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll(".nav-link");
  const progressBar = document.getElementById("scroll-progress");
  const backToTopBtn = document.getElementById("back-to-top");

  window.addEventListener("scroll", () => {
    const scrollTop = document.documentElement.scrollTop || window.scrollY;
    const docHeight =
      document.documentElement.scrollHeight - document.documentElement.clientHeight;

    if (progressBar && docHeight > 0) {
      progressBar.style.width = (scrollTop / docHeight) * 100 + "%";
    }

    if (backToTopBtn) {
      backToTopBtn.classList.toggle("show", scrollTop > 400);
    }

    let current = "";
    sections.forEach((sec) => {
      if (scrollTop >= sec.offsetTop - 160) {
        current = sec.getAttribute("id");
      }
    });

    navLinks.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === `#${current}`);
    });
  });

  if (backToTopBtn) {
    backToTopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // 2. Typing Role Animation
  const roles = [
    "Data Analyst & Data Scientist",
    "Machine Learning Practitioner",
    "Power BI & SQL Developer",
    "Python & Streamlit Builder"
  ];
  let roleIdx = 0;
  let charIdx = 0;
  let deleting = false;
  const roleEl = document.getElementById("typing-role");

  function typeLoop() {
    if (!roleEl) return;
    const currentRole = roles[roleIdx];

    roleEl.textContent = deleting
      ? currentRole.substring(0, charIdx--)
      : currentRole.substring(0, charIdx++);

    if (!deleting && charIdx === currentRole.length + 1) {
      deleting = true;
      setTimeout(typeLoop, 1600);
      return;
    }

    if (deleting && charIdx === 0) {
      deleting = false;
      roleIdx = (roleIdx + 1) % roles.length;
    }

    setTimeout(typeLoop, deleting ? 45 : 85);
  }
  typeLoop();

  // 3. Toggle Extra Certifications
  const toggleCertsBtn = document.getElementById("toggle-certs-btn");
  if (toggleCertsBtn) {
    toggleCertsBtn.addEventListener("click", () => {
      const hiddenCerts = document.querySelectorAll(".hidden-cert");
      const isHidden = hiddenCerts[0].style.display !== "list-item";

      hiddenCerts.forEach((item) => {
        item.style.display = isHidden ? "list-item" : "none";
      });

      toggleCertsBtn.textContent = isHidden
        ? "- Show fewer"
        : "+ Show 2 more certifications";
    });
  }

    const toggleexperienceBtn = document.getElementById("toggle-experience-btn");
  if (toggleexperienceBtn) {
    toggleexperienceBtn.addEventListener("click", () => {
      const hiddenExperiences = document.querySelectorAll(".hidden-experience");
      const isHidden = hiddenExperiences[0].style.display !== "list-item";

      hiddenExperiences.forEach((item) => {
        item.style.display = isHidden ? "list-item" : "none";
      });

      toggleexperienceBtn.textContent = isHidden
        ? "- Show fewer"
        : "+ Show more info";
    });
  }
  // 4. Project Category Filter
  const filterBtns = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const filter = btn.dataset.filter;
      projectCards.forEach((card) => {
        const matches = filter === "all" || card.dataset.category === filter;
        card.style.display = matches ? "flex" : "none";
      });
    });
  });

  // 5. One-Click Copy to Clipboard
  document.querySelectorAll(".copy-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const textToCopy = btn.dataset.copy;
      navigator.clipboard.writeText(textToCopy);

      const originalLabel = btn.textContent;
      btn.textContent = "Copied!";
      setTimeout(() => {
        btn.textContent = originalLabel;
      }, 1500);
    });
  });

  // 6. Mailto Form Handler
  const contactForm = document.getElementById("contact-form");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("sender-name").value;
      const msg = document.getElementById("sender-msg").value;
      const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
      const body = encodeURIComponent(msg);

      window.location.href = `mailto:daleavinash1@gmail.com?subject=${subject}&body=${body}`;
    });
  }

  // 7. Dark / Light Theme Toggle with Persistence
  const themeToggleBtn = document.getElementById("theme-toggle");
  const rootElement = document.documentElement;

  const savedTheme = localStorage.getItem("portfolio-theme");
  if (savedTheme === "light") {
    rootElement.setAttribute("data-theme", "light");
    if (themeToggleBtn) themeToggleBtn.innerHTML = "&#9728;";
  }

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener("click", () => {
      const isLight = rootElement.getAttribute("data-theme") === "light";
      if (isLight) {
        rootElement.removeAttribute("data-theme");
        localStorage.setItem("portfolio-theme", "dark");
        themeToggleBtn.innerHTML = "&#9680;";
      } else {
        rootElement.setAttribute("data-theme", "light");
        localStorage.setItem("portfolio-theme", "light");
        themeToggleBtn.innerHTML = "&#9728;";
      }
    });
  }

  // 8. Mobile Hamburger Menu Toggle
  const menuToggleBtn = document.getElementById("menu-toggle");
  const mobileMenu = document.getElementById("mobile-menu");

  if (menuToggleBtn && mobileMenu) {
    menuToggleBtn.addEventListener("click", () => {
      const isOpen = mobileMenu.classList.toggle("open");
      menuToggleBtn.innerHTML = isOpen ? "&#10005;" : "&#9776;";
      menuToggleBtn.setAttribute("aria-expanded", String(isOpen));
    });

    document.querySelectorAll(".mobile-link").forEach((link) => {
      link.addEventListener("click", () => {
        mobileMenu.classList.remove("open");
        menuToggleBtn.innerHTML = "&#9776;";
        menuToggleBtn.setAttribute("aria-expanded", "false");
      });
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 768 && mobileMenu.classList.contains("open")) {
        mobileMenu.classList.remove("open");
        menuToggleBtn.innerHTML = "&#9776;";
        menuToggleBtn.setAttribute("aria-expanded", "false");
      }
    });
  }

  // 9. Scroll-Reveal Fade-In Animations
  const revealTargets = document.querySelectorAll(
    ".stat-card, .card, .section-title, .section-subtitle, .copy-row, #contact-form"
  );

  revealTargets.forEach((el, index) => {
    el.classList.add("reveal");
    if (el.classList.contains("card") || el.classList.contains("stat-card")) {
      const stagger = (index % 4) * 90;
      el.style.transitionDelay = `${stagger}ms`;
    }
  });

  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          setTimeout(() => {
            entry.target.style.transitionDelay = "0ms";
          }, 700);
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: "0px 0px -40px 0px"
    }
  );

  revealTargets.forEach((el) => revealObserver.observe(el));

  // 10. Dynamic Footer Year
  const yearEl = document.getElementById("current-year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // 11. Hero Portrait Slider
  const portrait = document.querySelector(".hero-portrait");
  const portraitTrack = document.querySelector(".portrait-slider-track");
  const portraitSlides = Array.from(document.querySelectorAll(".portrait-slide"));
  const portraitDots = Array.from(document.querySelectorAll(".portrait-dot"));
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  if (portrait && portraitTrack && portraitSlides.length === portraitDots.length) {
    let portraitIndex = 0;
    let portraitTimer = null;

    const showPortrait = (index) => {
      portraitIndex = (index + portraitSlides.length) % portraitSlides.length;
      portraitTrack.style.transform = `translateX(-${portraitIndex * 50}%)`;

      portraitSlides.forEach((slide, slideIndex) => {
        slide.setAttribute("aria-hidden", String(slideIndex !== portraitIndex));
      });

      portraitDots.forEach((dot, dotIndex) => {
        const active = dotIndex === portraitIndex;
        dot.classList.toggle("active", active);
        dot.setAttribute("aria-current", String(active));
      });
    };

    const stopPortraitTimer = () => {
      if (portraitTimer !== null) {
        window.clearInterval(portraitTimer);
        portraitTimer = null;
      }
    };

    const startPortraitTimer = () => {
      stopPortraitTimer();
      if (!reduceMotion.matches) {
        portraitTimer = window.setInterval(() => {
          showPortrait(portraitIndex + 1);
        }, 4000);
      }
    };

    portraitDots.forEach((dot) => {
      dot.addEventListener("click", () => {
        showPortrait(Number(dot.dataset.slide));
        startPortraitTimer();
      });
    });

    portrait.addEventListener("mouseenter", stopPortraitTimer);
    portrait.addEventListener("mouseleave", startPortraitTimer);
    portrait.addEventListener("focusin", stopPortraitTimer);
    portrait.addEventListener("focusout", (event) => {
      if (!portrait.contains(event.relatedTarget)) startPortraitTimer();
    });

    reduceMotion.addEventListener("change", startPortraitTimer);
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) stopPortraitTimer();
      else startPortraitTimer();
    });

    showPortrait(0);
    startPortraitTimer();
  }
});
