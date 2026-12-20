/* ==========================================================================
   MyStudyLife UI Redesign — Interactive Prototype Script
   Handles: Sticky header state, Mobile menu, Preview tabs, Sample task toggle,
            Audience clarity switcher, FAQ accordion + Expand All,
            Non-obstructive cookie consent, and Prototype entry modal.
   ========================================================================== */

(function () {
  "use strict";

  /* 1. Sticky Header Scroll Elevation */
  const header = document.getElementById("site-header");
  if (header) {
    const updateHeaderShadow = () => {
      header.classList.toggle("is-scrolled", window.scrollY > 8);
    };
    window.addEventListener("scroll", updateHeaderShadow, { passive: true });
    updateHeaderShadow();
  }

  /* 2. Mobile Navigation Menu */
  const menuToggle = document.getElementById("mobile-menu-toggle");
  const mobileDrawer = document.getElementById("mobile-nav-drawer");

  const closeMobileMenu = () => {
    if (!menuToggle || !mobileDrawer) return;
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation menu");
    mobileDrawer.hidden = true;
  };

  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener("click", () => {
      const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-expanded", String(!isExpanded));
      menuToggle.setAttribute(
        "aria-label",
        isExpanded ? "Open navigation menu" : "Close navigation menu"
      );
      mobileDrawer.hidden = isExpanded;
    });

    mobileDrawer.querySelectorAll("a, button").forEach((el) => {
      el.addEventListener("click", closeMobileMenu);
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 820) closeMobileMenu();
    });
  }

  /* 3. Interactive Product Preview Tabs */
  const previewTabs = document.querySelectorAll("[data-preview-tab]");
  const previewPanels = {
    timetable: document.getElementById("panel-timetable"),
    assignments: document.getElementById("panel-assignments"),
    overview: document.getElementById("panel-overview"),
  };

  previewTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const target = tab.getAttribute("data-preview-tab");
      previewTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle("is-active", active);
        t.setAttribute("aria-selected", String(active));
      });

      Object.entries(previewPanels).forEach(([key, panel]) => {
        if (panel) panel.hidden = key !== target;
      });
    });
  });

  /* 4. Interactive Sample Task Toggle inside Preview */
  const taskList = document.getElementById("sample-task-list");
  const progressLabel = document.getElementById("assignment-progress-label");

  if (taskList && progressLabel) {
    const updateTaskProgress = () => {
      const checkboxes = taskList.querySelectorAll(".task-checkbox");
      let completedCount = 0;
      checkboxes.forEach((box) => {
        const item = box.closest(".sample-task-item");
        const pill = item ? item.querySelector(".due-pill") : null;
        if (box.checked) {
          completedCount += 1;
          if (item) item.classList.add("is-done");
          if (pill) {
            if (!pill.dataset.originalText) {
              pill.dataset.originalText = pill.textContent;
              pill.dataset.originalUrgent = pill.classList.contains("is-urgent") ? "1" : "0";
            }
            pill.textContent = "Completed";
            pill.classList.remove("is-urgent");
            pill.classList.add("is-completed");
          }
        } else {
          if (item) item.classList.remove("is-done");
          if (pill && pill.dataset.originalText) {
            pill.textContent = pill.dataset.originalText;
            pill.classList.remove("is-completed");
            if (pill.dataset.originalUrgent === "1") {
              pill.classList.add("is-urgent");
            }
          }
        }
      });
      progressLabel.textContent = `${completedCount} of ${checkboxes.length} completed`;
    };

    taskList.addEventListener("change", updateTaskProgress);
  }

  /* 5. Audience Clarity Switcher (HE-05) */
  const audienceChips = document.querySelectorAll("[data-audience]");
  const audienceNote = document.getElementById("audience-detail-note");
  const audienceCopy = {
    students:
      "<strong>For Students:</strong> Free core planner (up to 5 active tasks) for managing class timetables, assignments, and exams across web, iOS, and Android, with optional MSL+ upgrades.",
    parents:
      "<strong>For Parents &amp; Guardians:</strong> Separate Family Connect companion app and plans allow parents to stay informed without cluttering the student-focused landing experience.",
    schools:
      "<strong>For Schools &amp; Districts:</strong> Separate institutional pathways explain privacy compliance and student-owned accounts without mixing admin messaging into student onboarding.",
  };

  if (audienceChips.length && audienceNote) {
    audienceChips.forEach((chip) => {
      chip.addEventListener("click", () => {
        const key = chip.getAttribute("data-audience");
        audienceChips.forEach((c) => {
          const isSelected = c === chip;
          c.classList.toggle("is-active", isSelected);
          c.setAttribute("aria-selected", String(isSelected));
        });
        if (audienceCopy[key]) {
          audienceNote.innerHTML = audienceCopy[key];
        }
      });
    });
  }

  /* 6. Accessible FAQ Accordion + Expand/Collapse All (HE-06) */
  const faqTriggers = document.querySelectorAll(".faq-trigger");
  const toggleAllBtn = document.getElementById("faq-toggle-all");

  const syncToggleAllButton = () => {
    if (!toggleAllBtn || !faqTriggers.length) return;
    const allExpanded = Array.from(faqTriggers).every(
      (btn) => btn.getAttribute("aria-expanded") === "true"
    );
    toggleAllBtn.textContent = allExpanded ? "Collapse All" : "Expand All";
    toggleAllBtn.setAttribute("aria-pressed", String(allExpanded));
  };

  faqTriggers.forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const panelId = trigger.getAttribute("aria-controls");
      const panel = panelId ? document.getElementById(panelId) : null;
      const expanded = trigger.getAttribute("aria-expanded") === "true";
      trigger.setAttribute("aria-expanded", String(!expanded));
      if (panel) panel.hidden = expanded;
      syncToggleAllButton();
    });
  });

  if (toggleAllBtn) {
    toggleAllBtn.addEventListener("click", () => {
      const shouldExpand = toggleAllBtn.getAttribute("aria-pressed") !== "true";
      faqTriggers.forEach((trigger) => {
        const panelId = trigger.getAttribute("aria-controls");
        const panel = panelId ? document.getElementById(panelId) : null;
        trigger.setAttribute("aria-expanded", String(shouldExpand));
        if (panel) panel.hidden = !shouldExpand;
      });
      syncToggleAllButton();
    });
    syncToggleAllButton();
  }

  /* 7. Non-Obstructive Cookie Consent Banner (HE-01) */
  const cookieBanner = document.getElementById("cookie-banner");
  const cookieAccept = document.getElementById("cookie-accept");
  const cookieEssential = document.getElementById("cookie-essential");
  const reopenCookieBtn = document.getElementById("reopen-cookie-btn");
  const COOKIE_KEY = "msl_redesign_cookie_pref";

  const hideCookieBanner = (choice) => {
    try {
      window.localStorage.setItem(COOKIE_KEY, choice);
    } catch (_e) {
      // Ignore storage errors in restricted environments
    }
    if (cookieBanner) cookieBanner.hidden = true;
  };

  try {
    if (window.localStorage.getItem(COOKIE_KEY) && cookieBanner) {
      cookieBanner.hidden = true;
    }
  } catch (_e) {
    // Keep banner visible if storage is unavailable
  }

  if (cookieAccept) {
    cookieAccept.addEventListener("click", () => hideCookieBanner("all"));
  }
  if (cookieEssential) {
    cookieEssential.addEventListener("click", () => hideCookieBanner("essential"));
  }
  if (reopenCookieBtn && cookieBanner) {
    reopenCookieBtn.addEventListener("click", () => {
      cookieBanner.hidden = false;
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* 8. Prototype Sign In / Get Started Modal */
  const modal = document.getElementById("prototype-modal");
  const modalTitle = document.getElementById("modal-title");
  const modalDesc = document.getElementById("modal-desc");
  const modalSubmitBtn = document.getElementById("modal-submit-btn");
  const termField = document.getElementById("term-field");
  const modalFeedback = document.getElementById("modal-feedback");
  const modalCloseBtn = document.getElementById("modal-close-btn");
  const prototypeForm = document.getElementById("prototype-form");
  let lastFocusedEl = null;

  const openModal = (mode) => {
    if (!modal) return;
    lastFocusedEl = document.activeElement;
    const isSignIn = mode === "signin";

    if (modalTitle) modalTitle.textContent = isSignIn ? "Sign In" : "Get Started Free";
    if (modalDesc) {
      modalDesc.textContent = isSignIn
        ? "Simulated prototype interaction for the student sign-in dialog. No real authentication backend is connected."
        : "Simulated prototype interaction for student onboarding. No real account data is submitted or stored.";
    }
    if (modalSubmitBtn) {
      modalSubmitBtn.textContent = isSignIn ? "Preview Sign In State" : "Continue to Planner Preview";
    }
    if (termField) termField.hidden = isSignIn;
    if (modalFeedback) {
      modalFeedback.hidden = true;
      modalFeedback.textContent = "";
    }
    modal.hidden = false;
    if (modalCloseBtn) modalCloseBtn.focus();
  };

  const closeModal = () => {
    if (!modal) return;
    modal.hidden = true;
    if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
      lastFocusedEl.focus();
    }
  };

  document.querySelectorAll("[data-open-modal]").forEach((btn) => {
    btn.addEventListener("click", () => {
      openModal(btn.getAttribute("data-open-modal"));
    });
  });

  if (modalCloseBtn) modalCloseBtn.addEventListener("click", closeModal);
  if (modal) {
    modal.addEventListener("click", (event) => {
      if (event.target === modal) closeModal();
    });
  }

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      if (modal && !modal.hidden) closeModal();
      closeMobileMenu();
    }
  });

  if (prototypeForm && modalFeedback) {
    prototypeForm.addEventListener("submit", (event) => {
      event.preventDefault();
      modalFeedback.textContent =
        "Prototype interaction confirmed: In the full application, this action routes to the student planner dashboard.";
      modalFeedback.hidden = false;
    });
  }
})();
