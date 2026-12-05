(() => {
  const menuButton = document.querySelector(".menu-toggle");
  const navLinks = document.querySelector(".nav-links");

  if (menuButton && navLinks) {
    menuButton.addEventListener("click", () => {
      const open = navLinks.classList.toggle("open");
      menuButton.setAttribute("aria-expanded", String(open));
      menuButton.textContent = open ? "✕" : "☰";
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.textContent = "☰";
      });
    });
  }

  const themeButton = document.getElementById("theme-toggle");
  if (themeButton) {
    const savedTheme = localStorage.getItem("portfolio-theme");
    if (savedTheme === "light") document.body.classList.add("light");

    const updateThemeIcon = () => {
      themeButton.textContent = document.body.classList.contains("light") ? "☾" : "☀";
    };

    updateThemeIcon();
    themeButton.addEventListener("click", () => {
      document.body.classList.toggle("light");
      localStorage.setItem(
        "portfolio-theme",
        document.body.classList.contains("light") ? "light" : "dark",
      );
      updateThemeIcon();
    });
  }

  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  if ("IntersectionObserver" in window) {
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
      .forEach((element) => {
        element.classList.add("reveal");
        observer.observe(element);
      });
  }

  const progressBar = document.getElementById("reading-progress-bar");
  const backToTopButton = document.getElementById("back-to-top");

  if (progressBar && backToTopButton) {
    const updateScrollProgress = () => {
      const scrollableHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const scrollPosition =
        window.scrollY || document.documentElement.scrollTop;
      const progress =
        scrollableHeight > 0
          ? Math.min((scrollPosition / scrollableHeight) * 100, 100)
          : 0;

      progressBar.style.width = `${progress}%`;
      backToTopButton.classList.toggle("visible", scrollPosition > 300);
    };

    window.addEventListener("scroll", updateScrollProgress, { passive: true });
    window.addEventListener("resize", updateScrollProgress);
    updateScrollProgress();

    backToTopButton.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  const form = document.getElementById("contact-form");
  if (form) {
    const fields = {
      nom: form.elements.nom,
      prenom: form.elements.prenom,
      email: form.elements.email,
      objet: form.elements.objet,
      message: form.elements.message,
    };

    const showError = (name, message) => {
      const input = fields[name];
      input.closest(".field").classList.toggle("invalid", Boolean(message));
      input.setAttribute("aria-invalid", String(Boolean(message)));
      document.getElementById(`${name}-error`).textContent = message;
    };

    const validate = (name) => {
      const value = fields[name].value.trim();
      if (!value) {
        showError(name, "Ce champ est obligatoire.");
        return false;
      }
      if (name === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) {
        showError(name, "Veuillez saisir une adresse email valide.");
        return false;
      }
      if (name === "message" && value.length < 20) {
        showError(name, "Le message doit contenir au moins 20 caractères.");
        return false;
      }
      showError(name, "");
      return true;
    };

    Object.keys(fields).forEach((name) => {
      fields[name].addEventListener("blur", () => validate(name));
      fields[name].addEventListener("input", () => {
        if (fields[name].closest(".field").classList.contains("invalid")) {
          validate(name);
        }
      });
    });

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const isValid = Object.keys(fields).map(validate).every(Boolean);
      const confirmation = document.getElementById("form-success");
      if (!isValid) {
        confirmation.textContent = "";
        return;
      }

      confirmation.textContent = "Votre message a été validé avec succès.";
      form.reset();
      Object.keys(fields).forEach((name) => showError(name, ""));
    });
  }
})();
