"use strict";

/* ==========================================
   SANCHIT BUILDS — MASTER FINAL JAVASCRIPT
   HTML + CSS + Vanilla JavaScript
========================================== */

document.addEventListener("DOMContentLoaded", () => {
  // ========================================
  // 1. ELEMENTS
  // ========================================

  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  const themeToggle = document.getElementById("themeToggle");
  const contactForm = document.getElementById("contactForm");
  const formMessage = document.getElementById("formMessage");
  const currentYear = document.getElementById("currentYear");

  // IMPORTANT:
  // Replace this with your real public email address.
  // Example: const CONTACT_EMAIL = "yourname@gmail.com";
  const CONTACT_EMAIL = "sanchoolol12@gmail.com";

  // ========================================
  // 2. AUTOMATIC FOOTER YEAR
  // ========================================

  if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
  }

  // ========================================
  // 3. MOBILE NAVIGATION
  // ========================================

  function closeMobileMenu() {
    if (!menuToggle || !navLinks) return;

    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open menu");
    menuToggle.textContent = "☰";
  }

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");

      menuToggle.setAttribute("aria-expanded", String(isOpen));
      menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close menu" : "Open menu",
      );
      menuToggle.textContent = isOpen ? "✕" : "☰";
    });

    // Close the menu after selecting a navigation link.
    navLinks.querySelectorAll('a[href^="#"]').forEach((link) => {
      link.addEventListener("click", closeMobileMenu);
    });

    // Close the menu when clicking outside it.
    document.addEventListener("click", (event) => {
      const clickedMenu = navLinks.contains(event.target);
      const clickedButton = menuToggle.contains(event.target);

      if (!clickedMenu && !clickedButton) {
        closeMobileMenu();
      }
    });

    // Close the menu with the Escape key.
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && navLinks.classList.contains("open")) {
        closeMobileMenu();
        menuToggle.focus();
      }
    });

    // Close mobile menu when moving back to desktop width.
    window.addEventListener("resize", () => {
      if (window.innerWidth > 760) {
        closeMobileMenu();
      }
    });
  }

  // ========================================
  // 4. DARK / LIGHT THEME
  // ========================================

  const THEME_STORAGE_KEY = "sanchit-builds-theme";

  function readSavedTheme() {
    try {
      const saved = localStorage.getItem(THEME_STORAGE_KEY);

      if (saved === "dark" || saved === "light") {
        return saved;
      }
    } catch (error) {
      // The theme switch will still work if storage is unavailable.
    }

    return null;
  }

  function applyTheme(theme, save = false) {
    const isLight = theme === "light";

    document.body.classList.toggle("light-theme", isLight);

    if (themeToggle) {
      themeToggle.textContent = isLight ? "☾" : "☼";

      themeToggle.setAttribute(
        "aria-label",
        isLight ? "Switch to dark theme" : "Switch to light theme",
      );

      themeToggle.title = isLight
        ? "Switch to dark theme"
        : "Switch to light theme";
    }

    const themeMeta = document.querySelector('meta[name="theme-color"]');

    if (themeMeta) {
      themeMeta.setAttribute("content", isLight ? "#f5f7fc" : "#070a11");
    }

    if (save) {
      try {
        localStorage.setItem(THEME_STORAGE_KEY, theme);
      } catch (error) {
        // Theme still changes for the current page session.
      }
    }
  }

  const savedTheme = readSavedTheme();

  const prefersLight =
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-color-scheme: light)").matches;

  applyTheme(savedTheme || (prefersLight ? "light" : "dark"));

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const currentTheme = document.body.classList.contains("light-theme")
        ? "light"
        : "dark";

      const nextTheme = currentTheme === "dark" ? "light" : "dark";

      applyTheme(nextTheme, true);
    });
  }

  // ========================================
  // 5. ACTIVE NAVIGATION
  // ========================================

  const navigationLinks = navLinks
    ? Array.from(navLinks.querySelectorAll('a[href^="#"]'))
    : [];

  const pageSections = Array.from(
    document.querySelectorAll("main section[id]"),
  );

  function setActiveLink(sectionId) {
    navigationLinks.forEach((link) => {
      const isActive = link.getAttribute("href") === `#${sectionId}`;

      if (isActive) {
        link.classList.add("active");
      } else {
        link.classList.remove("active");
      }
    });
  }

  if ("IntersectionObserver" in window && pageSections.length) {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visibleSections.length) {
          setActiveLink(visibleSections[0].target.id);
        }
      },
      {
        rootMargin: "-18% 0px -62% 0px",
        threshold: [0, 0.15, 0.3, 0.5],
      },
    );

    pageSections.forEach((section) => {
      sectionObserver.observe(section);
    });
  }

  // Set the correct link when a navigation item is clicked.
  navigationLinks.forEach((link) => {
    link.addEventListener("click", () => {
      const targetId = link.getAttribute("href").slice(1);
      setActiveLink(targetId);
    });
  });

  // ========================================
  // 6. CONTACT FORM VALIDATION
  // ========================================

  function showFormMessage(message, type = "info") {
    if (!formMessage) return;

    formMessage.textContent = message;

    if (type === "success") {
      formMessage.style.color = "#35d99a";
    } else if (type === "error") {
      formMessage.style.color = "#ff8585";
    } else {
      formMessage.style.color = "var(--muted)";
    }
  }

  if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();

      // Use the browser's built-in validation.
      if (!contactForm.reportValidity()) {
        showFormMessage(
          "Please check the form and complete all required fields.",
          "error",
        );
        return;
      }

      const formData = new FormData(contactForm);

      const name = String(formData.get("name") || "").trim();
      const email = String(formData.get("email") || "").trim();
      const subject = String(formData.get("subject") || "").trim();
      const message = String(formData.get("message") || "").trim();

      if (!name || !email || !subject || !message) {
        showFormMessage("Please complete every field.", "error");
        return;
      }

      // Check email format.
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!emailPattern.test(email)) {
        showFormMessage("Please enter a valid email address.", "error");
        return;
      }

      // The owner must configure a real email address.
      if (!CONTACT_EMAIL || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(CONTACT_EMAIL)) {
        showFormMessage(
          "The form is ready, but the website owner must add a real contact email in script.js.",
          "error",
        );
        return;
      }

      const emailSubject = encodeURIComponent(`Portfolio enquiry: ${subject}`);

      const emailBody = encodeURIComponent(
        `Hello Sanchit,\n\n` +
          `Name: ${name}\n` +
          `Email: ${email}\n\n` +
          `Message:\n${message}\n\n` +
          `Sent from the Sanchit Builds portfolio.`,
      );

      const mailtoURL =
        `mailto:${CONTACT_EMAIL}` +
        `?subject=${emailSubject}` +
        `&body=${emailBody}`;

      showFormMessage(
        "Opening your email application. Please review and send the email there.",
        "info",
      );

      // Opens the visitor's configured email application.
      window.location.href = mailtoURL;
    });
  }

  // ========================================
  // 7. EXTERNAL LINKS SAFETY
  // ========================================

  document.querySelectorAll('a[target="_blank"]').forEach((link) => {
    link.setAttribute("rel", "noopener noreferrer");
  });

  // ========================================
  // 8. SMOOTH INTERNAL NAVIGATION FALLBACK
  // ========================================

  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (event) => {
      const targetId = link.getAttribute("href");

      if (!targetId || targetId === "#") return;

      const target = document.querySelector(targetId);

      if (!target) return;

      event.preventDefault();

      target.scrollIntoView({
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "auto"
          : "smooth",
        block: "start",
      });

      // Update the address bar without causing an abrupt jump.
      if (window.history && window.history.replaceState) {
        window.history.replaceState(null, "", targetId);
      }
    });
  });

  // ========================================
  // 9. PROJECT / SOCIAL LINK REMINDER
  // ========================================

  // Replace generic social profile URLs in index.html with your own.
  // Add real project demo and GitHub repository URLs before publishing.
  // No fake project links or fabricated contact details are added here.

  console.info("Sanchit Builds portfolio initialized successfully.");
});



document.addEventListener("contextmenu", function (event) {
  event.preventDefault();
});

document.addEventListener("keydown", function (event) {
  const key = event.key.toLowerCase();

  const blocked =
    event.key === "F12" ||
    (event.ctrlKey && event.shiftKey &&
      ["i", "j", "c", "k"].includes(key)) ||
    (event.ctrlKey && ["u", "s"].includes(key));

  if (blocked) {
    event.preventDefault();
    event.stopPropagation();
  }
}, true);
