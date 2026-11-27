(() => {
  const menuButton = document.querySelector(".menu-toggle");
  const navLinks = document.querySelector(".nav-links");
  menuButton.addEventListener("click", () => {
    const open = navLinks.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(open));
    menuButton.textContent = open ? "✕" : "☰";
  });
  document.querySelectorAll(".nav-links a").forEach((link) =>
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.textContent = "☰";
    }),
  );
  const themeButton = document.getElementById("theme-toggle");
  const savedTheme = localStorage.getItem("portfolio-theme");
  if (savedTheme === "light") document.body.classList.add("light");
  const updateThemeIcon = () =>
    (themeButton.textContent = document.body.classList.contains("light")
      ? "☾"
      : "☀");
  updateThemeIcon();
  themeButton.addEventListener("click", () => {
    document.body.classList.toggle("light");
    localStorage.setItem(
      "portfolio-theme",
      document.body.classList.contains("light") ? "light" : "dark",
    );
    updateThemeIcon();
  });
  document.getElementById("year").textContent = new Date().getFullYear();
  const observer = new IntersectionObserver(
    (entries) =>
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      }),
    { threshold: 0.12 },
  );
  document
    .querySelectorAll("main section, .experience-card, .project-card")
    .forEach((el) => {
      el.classList.add("reveal");
      observer.observe(el);
    });
  const sections = [
    ...document.querySelectorAll("header[id], main section[id]"),
  ];
  const links = [...document.querySelectorAll(".nav-links a")];
  const activeObserver = new IntersectionObserver(
    (entries) =>
      entries.forEach((entry) => {
        if (entry.isIntersecting)
          links.forEach((link) =>
            link.classList.toggle(
              "active",
              link.getAttribute("href") === "#" + entry.target.id,
            ),
          );
      }),
    { rootMargin: "-35% 0px -55% 0px" },
  );
  sections.forEach((section) => activeObserver.observe(section));
})();
