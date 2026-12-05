// Show the current year in the footer
document.getElementById("year").textContent = new Date().getFullYear();

// Highlight the nav link of the section you're viewing
const links = document.querySelectorAll(".nav nav a");
const sections = [...links].map((a) => document.querySelector(a.getAttribute("href")));

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        links.forEach((a) => {
          const active = a.getAttribute("href") === "#" + entry.target.id;
          a.style.color = active ? "var(--accent)" : "";
        });
      }
    });
  },
  { rootMargin: "-40% 0px -55% 0px" }
);

sections.forEach((s) => s && observer.observe(s));
