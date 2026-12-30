/* ==========================================================================
   MUSHRABI M — Portfolio Interactions
   ========================================================================== */

(function () {
  "use strict";

  /* ------------------------------------------------------------------------
     1. Project Detail Data (Directly aligned with Resume Credentials)
     ------------------------------------------------------------------------ */
  const PROJECTS = {
    "educational-building": {
      category: "Academic Capstone Project",
      title: "Design and Analysis of a B+G+1 Storey Educational Building Using STAAD.Pro",
      meta: "B.Tech Civil Engineering • SNGCET Payyanur (KTU)",
      summary:
        "End-to-end structural modeling, analysis, manual validation, drafting, and 3D visualization of a B+G+1 reinforced concrete educational building in accordance with Indian Standard design codes.",
      highlights: [
        "Modelled and analyzed a B+G+1 RCC educational building using STAAD.Pro following IS 456, IS 875, and IS 1893 codes.",
        "Performed gravity and seismic load calculations, structural analysis, and design of beams, columns, slabs, staircase, and foundations.",
        "Conducted manual design verification and structural validation against journal reference data.",
        "Prepared site plans, key plans, and detailed structural drawings using AutoCAD.",
        "Developed a 3D building model in SketchUp for visualization and project presentation."
      ],
      tags: ["STAAD.Pro", "AutoCAD", "SketchUp", "IS 456", "IS 875", "IS 1893", "Manual Verification"],
      topic: "RCC Structural Analysis & Design"
    },
    "commercial-rcc": {
      category: "Professional Experience • Structural Design",
      title: "Commercial Building RCC Structural Modeling & Reinforcement Detailing",
      meta: "Ababi and Associates, Kannur • May 2026 – Present",
      summary:
        "Hands-on commercial structural design internship supporting structural modeling, code-compliant RCC member design, detailing, and spreadsheet verification.",
      highlights: [
        "Assisted in RCC structural modeling and analysis of commercial buildings using ETABS.",
        "Performed load analysis, member design, and interpretation of structural results (Bending Moment, Shear Force, and Axial Forces).",
        "Prepared and updated structural drawings and reinforcement detailing using AutoCAD.",
        "Supported beam, column, slab, and tie beam design in accordance with relevant design codes.",
        "Utilized Microsoft Excel for design calculations, verification, and project documentation."
      ],
      tags: ["ETABS", "AutoCAD", "Microsoft Excel", "BM / SF / Axial", "RCC Detailing", "Commercial Buildings"],
      topic: "RCC Structural Analysis & Design"
    },
    "ulccs-site": {
      category: "Construction Site Internship",
      title: "Site Execution, Foundation Works & Construction Coordination",
      meta: "Uralungal Labour Contract Cooperative Society Ltd (ULCCS), Thrissur • July 2024",
      summary:
        "Practical field internship observing large-scale construction execution, foundation engineering practices, drawing interpretation, and on-site safety standards.",
      highlights: [
        "Gained hands-on exposure at construction sites, observing foundation work and structural processes.",
        "Assisted in reading project drawings and translating design documentation into site execution.",
        "Learned site safety practices and basic concrete material & placement requirements.",
        "Developed practical knowledge of site workflow and construction coordination."
      ],
      tags: ["Foundation Work", "Drawing Reading", "Concrete QA", "Site Safety", "Workflow Coordination"],
      topic: "Site Engineering & Coordination"
    },
    "kwa-visit": {
      category: "Technical Infrastructure Site Visit",
      title: "Water Supply Infrastructure & Pipeline Execution Study",
      meta: "Kerala Water Authority (KWA), Iritty, Kannur",
      summary:
        "Focused technical field study examining public water supply infrastructure, pipeline installation, structural components, and site coordination protocols.",
      highlights: [
        "Attended a structured site visit to understand public water supply infrastructure works.",
        "Observed pipeline installation techniques, supporting structural elements, and field execution methods.",
        "Learned basic site safety practices and operational workflow coordination."
      ],
      tags: ["Water Supply Infrastructure", "Pipeline Installation", "Structural Elements", "Site Safety"],
      topic: "Site Engineering & Coordination"
    }
  };

  /* ------------------------------------------------------------------------
     2. Theme Toggle (Persisted in localStorage)
     ------------------------------------------------------------------------ */
  const htmlEl = document.documentElement;
  const themeToggle = document.getElementById("themeToggle");
  const savedTheme = localStorage.getItem("mushrabi-theme-v3");

  if (savedTheme === "light" || savedTheme === "dark") {
    htmlEl.setAttribute("data-theme", savedTheme);
  }

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const next = htmlEl.getAttribute("data-theme") === "dark" ? "light" : "dark";
      htmlEl.setAttribute("data-theme", next);
      localStorage.setItem("mushrabi-theme-v3", next);
    });
  }

  /* ------------------------------------------------------------------------
     3. Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  const menuToggle = document.getElementById("menuToggle");
  const mobileNav = document.getElementById("mobileNav");

  function closeMobileNav() {
    if (!menuToggle || !mobileNav) return;
    menuToggle.setAttribute("aria-expanded", "false");
    mobileNav.hidden = true;
  }

  if (menuToggle && mobileNav) {
    menuToggle.addEventListener("click", () => {
      const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-expanded", String(!isExpanded));
      mobileNav.hidden = isExpanded;
    });

    mobileNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMobileNav);
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 960) {
        closeMobileNav();
      }
    });
  }

  /* ------------------------------------------------------------------------
     4. Scroll Progress Bar & Active Navigation Highlight
     ------------------------------------------------------------------------ */
  const progressBar = document.getElementById("scrollProgressBar");
  const navLinks = Array.from(document.querySelectorAll(".primary-nav .nav-link"));
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  function updateScrollState() {
    const scrollTop = window.scrollY;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    if (progressBar && maxScroll > 0) {
      progressBar.style.width = `${Math.min(100, (scrollTop / maxScroll) * 100)}%`;
    }

    let currentId = "";
    const offset = 130;
    for (const sec of sections) {
      if (scrollTop >= sec.offsetTop - offset) {
        currentId = `#${sec.id}`;
      }
    }

    navLinks.forEach((link) => {
      link.classList.toggle("is-active", link.getAttribute("href") === currentId);
    });
  }

  window.addEventListener("scroll", updateScrollState, { passive: true });
  updateScrollState();

  /* ------------------------------------------------------------------------
     5. Scroll Reveal Animations
     ------------------------------------------------------------------------ */
  const revealEls = document.querySelectorAll("[data-reveal]");

  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  /* ------------------------------------------------------------------------
     6. Project Category Filters
     ------------------------------------------------------------------------ */
  const filterTabs = document.querySelectorAll(".filter-tab");
  const projectCards = document.querySelectorAll(".project-card");

  filterTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const selected = tab.getAttribute("data-filter");

      filterTabs.forEach((btn) => {
        const active = btn === tab;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-selected", String(active));
      });

      projectCards.forEach((card) => {
        const categories = (card.getAttribute("data-category") || "").split(" ");
        const shouldShow = selected === "all" || categories.includes(selected);
        card.classList.toggle("is-hidden", !shouldShow);
      });
    });
  });

  /* ------------------------------------------------------------------------
     7. Project Detail Modal
     ------------------------------------------------------------------------ */
  const modal = document.getElementById("projectModal");
  const modalCategory = document.getElementById("modalCategory");
  const modalTitle = document.getElementById("modalTitle");
  const modalMeta = document.getElementById("modalMeta");
  const modalSummary = document.getElementById("modalSummary");
  const modalHighlights = document.getElementById("modalHighlights");
  const modalTags = document.getElementById("modalTags");
  const modalContactBtn = document.getElementById("modalContactBtn");
  const inquiryTopic = document.getElementById("inquiryTopic");

  let lastFocusedTrigger = null;

  function openProjectModal(projectId, triggerEl) {
    const data = PROJECTS[projectId];
    if (!modal || !data) return;

    lastFocusedTrigger = triggerEl || null;
    modalCategory.textContent = data.category;
    modalTitle.textContent = data.title;
    modalMeta.textContent = data.meta;
    modalSummary.textContent = data.summary;

    modalHighlights.innerHTML = "";
    data.highlights.forEach((item) => {
      const li = document.createElement("li");
      li.textContent = item;
      modalHighlights.appendChild(li);
    });

    modalTags.innerHTML = "";
    data.tags.forEach((tag) => {
      const span = document.createElement("span");
      span.textContent = tag;
      modalTags.appendChild(span);
    });

    if (modalContactBtn) {
      modalContactBtn.setAttribute("data-topic", data.topic || "General Inquiry");
    }

    modal.hidden = false;
    document.body.style.overflow = "hidden";
    const closeBtn = modal.querySelector(".modal__close");
    if (closeBtn) closeBtn.focus();
  }

  function closeProjectModal() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = "";
    if (lastFocusedTrigger) lastFocusedTrigger.focus();
  }

  document.querySelectorAll("[data-project-id]").forEach((btn) => {
    btn.addEventListener("click", () => {
      openProjectModal(btn.getAttribute("data-project-id"), btn);
    });
  });

  if (modal) {
    modal.querySelectorAll("[data-close-modal]").forEach((el) => {
      el.addEventListener("click", closeProjectModal);
    });
  }

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeProjectModal();
      closeMobileNav();
    }
  });

  /* Pre-select Inquiry Topic from Capability CTAs & Modal CTA */
  function selectTopic(topicValue) {
    if (!inquiryTopic || !topicValue) return;
    const match = Array.from(inquiryTopic.options).find((opt) => opt.value === topicValue);
    if (match) inquiryTopic.value = topicValue;
  }

  document.querySelectorAll("[data-topic]").forEach((el) => {
    el.addEventListener("click", () => {
      selectTopic(el.getAttribute("data-topic"));
      if (el.id === "modalContactBtn") {
        closeProjectModal();
      }
    });
  });

  /* ------------------------------------------------------------------------
     8. Copy-to-Clipboard Buttons
     ------------------------------------------------------------------------ */
  document.querySelectorAll(".copy-btn").forEach((btn) => {
    const originalLabel = btn.textContent;
    btn.addEventListener("click", async () => {
      const value = btn.getAttribute("data-copy");
      if (!value) return;

      try {
        await navigator.clipboard.writeText(value);
        btn.textContent = "Copied!";
      } catch {
        const temp = document.createElement("textarea");
        temp.value = value;
        document.body.appendChild(temp);
        temp.select();
        document.execCommand("copy");
        document.body.removeChild(temp);
        btn.textContent = "Copied!";
      }

      setTimeout(() => {
        btn.textContent = originalLabel;
      }, 1800);
    });
  });

  /* ------------------------------------------------------------------------
     9. Contact Form (Client-Side Validation + mailto Launch)
     ------------------------------------------------------------------------ */
  const contactForm = document.getElementById("contactForm");
  const formStatus = document.getElementById("formStatus");

  if (contactForm && formStatus) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();

      const name = contactForm.elements.name.value.trim();
      const email = contactForm.elements.email.value.trim();
      const topic = contactForm.elements.topic.value;
      const message = contactForm.elements.message.value.trim();

      formStatus.classList.remove("is-error", "is-success");

      if (!name || !email || !message) {
        formStatus.textContent = "Please fill in your name, email address, and message.";
        formStatus.classList.add("is-error");
        return;
      }

      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(email)) {
        formStatus.textContent = "Please enter a valid email address.";
        formStatus.classList.add("is-error");
        return;
      }

      const subject = encodeURIComponent(`[Portfolio Inquiry] ${topic} — ${name}`);
      const body = encodeURIComponent(
        `Hello Mushrabi,\n\nName: ${name}\nEmail: ${email}\nTopic: ${topic}\n\nMessage:\n${message}\n`
      );

      window.location.href = `mailto:mushrabi786@gmail.com?subject=${subject}&body=${body}`;
      formStatus.textContent = "Opening your email client to send the message to mushrabi786@gmail.com.";
      formStatus.classList.add("is-success");
    });
  }
})();
