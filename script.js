const PROJECTS = {
  "task-board": {
    category: "Web App",
    title: "Minimal Task Board",
    description:
      "A distraction-free workspace for organizing daily goals, sprints, and quick notes. Built with zero external frameworks for instant load times and keyboard-first navigation.",
    tags: ["HTML5", "CSS Grid", "Vanilla JS", "LocalStorage"],
  },
  "obsidian-ui": {
    category: "Design System",
    title: "Obsidian UI Kit",
    description:
      "A dark-first component library focused on high-contrast readability, subtle glass surfaces, and consistent spacing tokens across desktop and mobile viewports.",
    tags: ["UI/UX", "Design Tokens", "Accessibility"],
  },
  "shader-canvas": {
    category: "Experiment",
    title: "Ambient Shader Canvas",
    description:
      "Interactive gradient and particle experiments exploring smooth 60fps motion and mouse-reactive lighting directly in the browser.",
    tags: ["HTML Canvas", "Motion", "Creative Coding"],
  },
  "snippet-vault": {
    category: "Tool",
    title: "Snippet Vault",
    description:
      "A fast, searchable collection of reusable CSS layouts, utilities, and starter templates designed to speed up building new static sites.",
    tags: ["JavaScript", "Search", "Developer Tool"],
  },
};

document.addEventListener("DOMContentLoaded", () => {
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  initMobileNav();
  initFilters();
  initProjectModal();
  initCopyEmail();
  initScrollReveal();
});

function initMobileNav() {
  const toggle = document.querySelector(".nav-toggle");
  const menu = document.getElementById("nav-menu");
  if (!toggle || !menu) return;

  toggle.addEventListener("click", () => {
    const isOpen = menu.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });

  menu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      menu.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });
}

function initFilters() {
  const buttons = document.querySelectorAll(".filter-btn");
  const cards = document.querySelectorAll(".project-card");
  if (!buttons.length || !cards.length) return;

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;

      buttons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", String(active));
      });

      cards.forEach((card) => {
        const match = filter === "all" || card.dataset.category === filter;
        card.classList.toggle("is-hidden", !match);
      });
    });
  });
}

function initProjectModal() {
  const modal = document.getElementById("project-modal");
  const badgeEl = document.getElementById("modal-badge");
  const titleEl = document.getElementById("modal-title");
  const descEl = document.getElementById("modal-desc");
  const tagsEl = document.getElementById("modal-tags");
  if (!modal || !badgeEl || !titleEl || !descEl || !tagsEl) return;

  const openModal = (projectId) => {
    const project = PROJECTS[projectId];
    if (!project) return;

    badgeEl.textContent = project.category;
    titleEl.textContent = project.title;
    descEl.textContent = project.description;
    tagsEl.innerHTML = "";
    project.tags.forEach((tag) => {
      const span = document.createElement("span");
      span.textContent = tag;
      tagsEl.appendChild(span);
    });

    modal.hidden = false;
    document.body.style.overflow = "hidden";
  };

  const closeModal = () => {
    modal.hidden = true;
    document.body.style.overflow = "";
  };

  document.querySelectorAll("[data-project]").forEach((btn) => {
    btn.addEventListener("click", () => openModal(btn.dataset.project));
  });

  modal.querySelectorAll("[data-close-modal]").forEach((el) => {
    el.addEventListener("click", closeModal);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !modal.hidden) {
      closeModal();
    }
  });
}

function initCopyEmail() {
  const btn = document.getElementById("copy-email-btn");
  const label = document.getElementById("copy-email-label");
  if (!btn || !label) return;

  const originalText = label.textContent;
  let resetTimer = null;

  btn.addEventListener("click", async () => {
    const email = btn.dataset.email || "hello@roshan.infinityfree.io";
    try {
      await navigator.clipboard.writeText(email);
      label.textContent = `Copied: ${email}`;
    } catch {
      label.textContent = email;
    }

    clearTimeout(resetTimer);
    resetTimer = setTimeout(() => {
      label.textContent = originalText;
    }, 2400);
  });
}

function initScrollReveal() {
  const elements = document.querySelectorAll(".reveal");
  if (!elements.length) return;

  if (!("IntersectionObserver" in window)) {
    elements.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  elements.forEach((el) => observer.observe(el));
}
