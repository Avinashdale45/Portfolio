const root = document.documentElement;
const header = document.querySelector(".site-header");
const progress = document.querySelector(".scroll-progress");
const backToTop = document.querySelector(".back-to-top");
const menuToggle = document.querySelector(".menu-toggle");
const mobileNav = document.querySelector(".mobile-nav");

const savedTheme = localStorage.getItem("portfolio-theme");
if (savedTheme === "dark") root.setAttribute("data-theme", "dark");

document.querySelector(".theme-toggle").addEventListener("click", () => {
  const isDark = root.getAttribute("data-theme") === "dark";
  root.toggleAttribute("data-theme", !isDark);
  if (!isDark) root.setAttribute("data-theme", "dark");
  localStorage.setItem("portfolio-theme", isDark ? "light" : "dark");
});

menuToggle.addEventListener("click", () => {
  const open = mobileNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.textContent = open ? "×" : "☰";
  document.body.classList.toggle("menu-open", open);
});

mobileNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mobileNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
    document.body.classList.remove("menu-open");
  });
});

const updateScroll = () => {
  const top = window.scrollY;
  const height = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.width = `${height > 0 ? (top / height) * 100 : 0}%`;
  backToTop.classList.toggle("show", top > 600);

  let current = "";
  document.querySelectorAll("main section[id]").forEach((section) => {
    if (top >= section.offsetTop - 180) current = section.id;
  });
  document.querySelectorAll(".desktop-nav .nav-link").forEach((link) => {
    link.classList.toggle("active", link.getAttribute("href") === `#${current}`);
  });
};

window.addEventListener("scroll", updateScroll, { passive: true });
updateScroll();

backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: .12 });

document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));

document.querySelectorAll(".filter").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".filter").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    const filter = button.dataset.filter;
    document.querySelectorAll(".project-card").forEach((card) => {
      const show = filter === "all" || card.dataset.category === filter;
      card.style.display = show ? "" : "none";
    });
  });
});

document.querySelector(".copy-phone").addEventListener("click", async (event) => {
  const button = event.currentTarget;
  await navigator.clipboard.writeText(button.dataset.copy);
  const label = button.querySelector("span");
  label.textContent = "Copied";
  setTimeout(() => { label.textContent = "Copy"; }, 1600);
});

document.getElementById("year").textContent = new Date().getFullYear();
