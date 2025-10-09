document.addEventListener("DOMContentLoaded", () => {
  const revealContact = document.querySelector("#contact");
  function revealOnScroll() {
    const rect = revealContact.getBoundingClientRect();
    if (rect.top < window.innerHeight - 100) {
      revealContact.classList.add("active");
    }
  }
  window.addEventListener("scroll", revealOnScroll);
  revealOnScroll();

  // TESTIMONIAL animation
  const testimonials = document.querySelectorAll(".testimonial-card");
  const observer = new IntersectionObserver(entries => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("active");
        entry.target.style.transitionDelay = `${i * 0.2}s`;
      }
    });
  }, { threshold: 0.2 });
  testimonials.forEach(card => observer.observe(card));

  // PORTFOLIO FILTER FUNCTIONALITY
  const filterButtons = document.querySelectorAll(".filter-btn");
  const projects = document.querySelectorAll(".project");

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const filter = btn.getAttribute("data-filter");

      projects.forEach((project) => {
        if (filter === "all" || project.classList.contains(filter)) {
          project.style.display = "block";
          project.style.opacity = "1";
          project.style.transform = "scale(1)";
        } else {
          project.style.opacity = "0";
          project.style.transform = "scale(0.95)";
          setTimeout(() => {
            project.style.display = "none";
          }, 300);
        }
      });
    });
  });
});
