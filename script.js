// Small enhancements for the portfolio.
document.querySelectorAll(".year").forEach((element) => {
  element.textContent = new Date().getFullYear();
});

// Highlight the navigation link for the section currently in view.
const sections = document.querySelectorAll("header[id], main section[id]");
const navLinks = document.querySelectorAll(".nav-pill a");

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    navLinks.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
    });
  });
}, { rootMargin: "-35% 0px -55% 0px" });

sections.forEach((section) => observer.observe(section));

// A gentle reveal as content enters the viewport.
const revealItems = document.querySelectorAll(
  ".skill-card, .project-card, .about-content, .journey-copy"
);
revealItems.forEach((item) => item.classList.add("reveal"));

const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

revealItems.forEach((item) => revealObserver.observe(item));
