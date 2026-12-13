/**
 * Portfolio Application Controller
 * Hydrates UI from PORTFOLIO_DATA, manages theme/accent tokens, filtering,
 * search, Grid/Index view toggle, 3D card tilt, certification filters,
 * modal deck navigation, Ctrl/Cmd+K command palette, and scroll progress ring.
 */
(function () {
  const data = window.PORTFOLIO_DATA;
  if (!data) return;

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(pointer: fine)").matches;

  const state = {
    theme: localStorage.getItem("portfolio-theme") || "dark",
    accent: localStorage.getItem("portfolio-accent") || "amber",
    activeFilter: "All",
    searchQuery: "",
    viewMode: "grid", // "grid" | "compact"
    activeCertIssuer: "All",
    activeFocus: "ai",
    currentModalIndex: -1,
    cmdSelectedIndex: 0,
    lastFocusedElement: null,
  };

  /* ------------------------------------------------------------------------
     Helpers
     ------------------------------------------------------------------------ */
  function el(tag, className, textContent) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (textContent !== undefined) node.textContent = textContent;
    return node;
  }

  let toastTimer = null;
  function showToast(message) {
    const toast = $("#toast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 2600);
  }

  async function copyEmail() {
    const email = data.profile.email;
    try {
      await navigator.clipboard.writeText(email);
      showToast(`Copied ${email} to clipboard`);
    } catch {
      showToast(`Email: ${email}`);
    }
  }

  /* ------------------------------------------------------------------------
     Theme & Accent Management
     ------------------------------------------------------------------------ */
  const ACCENT_HEX = {
    dark: {
      amber: "#e6b87a",
      cyan: "#6ee7f9",
      emerald: "#5eead4",
      coral: "#fb8a70",
    },
    light: {
      amber: "#b86b1b",
      cyan: "#0284c7",
      emerald: "#0d9488",
      coral: "#c84b31",
    },
  };

  function applyTheme(theme) {
    state.theme = theme;
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("portfolio-theme", theme);
    updateTokenReadout();
  }

  function applyAccent(accent) {
    state.accent = accent;
    document.documentElement.setAttribute("data-accent", accent);
    localStorage.setItem("portfolio-accent", accent);
    $$(".swatch").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.accent === accent);
    });
    updateTokenReadout();
  }

  function updateTokenReadout() {
    const readout = $("#token-readout");
    if (!readout) return;
    const hex = ACCENT_HEX[state.theme]?.[state.accent] || "#e6b87a";
    readout.textContent = `--accent: ${hex} (${state.theme})`;
  }

  /* ------------------------------------------------------------------------
     Hydrate Profile, Metrics & Focus Card
     ------------------------------------------------------------------------ */
  function hydrateProfile() {
    const { profile, education } = data;
    $("#brand-name").textContent = profile.shortName || profile.name;
    $("#hero-status").textContent = profile.status;
    $("#hero-bio").textContent = profile.bio;
    $("#hero-email-label").textContent = profile.email;
    $("#contact-email-text").textContent = profile.email;
    if ($("#contact-phone-text")) $("#contact-phone-text").textContent = profile.phone;
    if ($("#contact-location-text")) $("#contact-location-text").textContent = profile.location;
    $("#card-name").textContent = profile.name;
    $("#card-role").textContent = profile.role;
    $("#about-narrative").textContent = profile.narrative;
    $("#footer-copy").textContent = `© ${new Date().getFullYear()} ${profile.name} · ${profile.location}`;

    if (education) {
      $("#edu-degree").textContent = education.degree;
      $("#edu-institution").textContent = `${education.institution} · ${education.period} · CGPA: ${education.cgpa}`;
    }

    const monogramEl = $(".monogram-avatar");
    if (monogramEl) monogramEl.textContent = profile.monogram;

    const metricsRoot = $("#hero-metrics");
    metricsRoot.replaceChildren(
      ...profile.metrics.map((m) => {
        const item = el("div", "metric-item");
        item.append(el("strong", "", m.value), el("span", "", m.label));
        return item;
      })
    );
  }

  function renderFocusPanel(key) {
    state.activeFocus = key;
    const info = data.focusAreas[key];
    if (!info) return;

    $$(".focus-tab").forEach((tab) => {
      const active = tab.dataset.focus === key;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-selected", String(active));
    });

    const panel = $("#focus-panel");
    const header = el("div", "focus-panel-header");
    header.append(el("span", "focus-badge", info.badge), el("span", "mono-tag", info.metric));

    const h3 = el("h3", "", info.headline);
    const ul = el("ul", "focus-bullets");
    info.bullets.forEach((b) => ul.append(el("li", "", b)));

    panel.replaceChildren(header, h3, ul);
  }

  /* ------------------------------------------------------------------------
     Skills & Filterable Certifications
     ------------------------------------------------------------------------ */
  function renderSkills() {
    const skillRoot = $("#skill-groups-grid");
    if (!skillRoot || !data.skillGroups) return;
    skillRoot.replaceChildren(
      ...data.skillGroups.map((group) => {
        const box = el("div", "skill-group-box");
        box.append(el("div", "skill-group-title", group.category));
        const pills = el("div", "stack-pills");
        group.items.forEach((item) => pills.append(el("span", "stack-pill", item)));
        box.append(pills);
        return box;
      })
    );
  }

  function renderCertFilters() {
    const bar = $("#cert-filters");
    if (!bar || !data.certifications) return;
    const issuers = ["All", ...new Set(data.certifications.map((c) => c.issuer))];
    bar.replaceChildren(
      ...issuers.map((issuer) => {
        const count =
          issuer === "All"
            ? data.certifications.length
            : data.certifications.filter((c) => c.issuer === issuer).length;
        const btn = el("button", "filter-btn", `${issuer} (${count})`);
        btn.type = "button";
        btn.setAttribute("role", "tab");
        const active = issuer === state.activeCertIssuer;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-selected", String(active));
        btn.addEventListener("click", () => {
          state.activeCertIssuer = issuer;
          renderCertFilters();
          renderCerts();
        });
        return btn;
      })
    );
  }

  function renderCerts() {
    const certsRoot = $("#certs-grid");
    if (!certsRoot || !data.certifications) return;
    const filtered =
      state.activeCertIssuer === "All"
        ? data.certifications
        : data.certifications.filter((c) => c.issuer === state.activeCertIssuer);

    certsRoot.replaceChildren(
      ...filtered.map((cert) => {
        const card = el("div", "cert-card");
        card.append(el("div", "cert-name", cert.name), el("div", "cert-issuer", cert.issuer));
        return card;
      })
    );
  }

  /* ------------------------------------------------------------------------
     Experience & Socials
     ------------------------------------------------------------------------ */
  function renderExperience() {
    const root = $("#experience-timeline");
    root.replaceChildren(
      ...data.experience.map((item) => {
        const card = el("article", "spotlight-card timeline-item reveal is-visible");

        const left = el("div");
        left.append(
          el("div", "timeline-period", item.period),
          el("span", "timeline-location", item.location)
        );

        const right = el("div");
        right.append(
          el("h3", "timeline-role", item.role),
          el("div", "timeline-company", item.company),
          el("p", "timeline-summary", item.summary)
        );

        const tags = el("div", "project-tags");
        item.highlights.forEach((h) => tags.append(el("span", "tag-chip", h)));
        right.append(tags);

        card.append(left, right);
        return card;
      })
    );
  }

  function renderSocials() {
    const root = $("#social-links");
    root.replaceChildren(
      ...data.socials.map((s) => {
        const a = el("a", "social-pill", s.label);
        a.href = s.url;
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        return a;
      })
    );
  }

  /* ------------------------------------------------------------------------
     Projects: Filtering, Search, Flagship Grid & Compact Index View
     ------------------------------------------------------------------------ */
  function getFilteredProjects() {
    const q = state.searchQuery.trim().toLowerCase();
    return data.projects.filter((p) => {
      const catMatch = state.activeFilter === "All" || p.category === state.activeFilter;
      if (!catMatch) return false;
      if (!q) return true;
      const haystack = [p.title, p.tagline, p.category, ...p.stack].join(" ").toLowerCase();
      return haystack.includes(q);
    });
  }

  function renderFilters() {
    const categories = ["All", ...new Set(data.projects.map((p) => p.category))];
    const bar = $("#project-filters");
    bar.replaceChildren(
      ...categories.map((cat) => {
        const count =
          cat === "All"
            ? data.projects.length
            : data.projects.filter((p) => p.category === cat).length;
        const btn = el("button", "filter-btn", `${cat} (${count})`);
        btn.type = "button";
        btn.setAttribute("role", "tab");
        const active = cat === state.activeFilter;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-selected", String(active));
        btn.addEventListener("click", () => {
          state.activeFilter = cat;
          renderFilters();
          renderProjects();
        });
        return btn;
      })
    );
  }

  function createLivePill(url) {
    const a = el("a", "live-pill", "● Live ↗");
    a.href = url;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    a.setAttribute("aria-label", "Open live deployment");
    a.addEventListener("click", (e) => e.stopPropagation());
    return a;
  }

  function renderProjects() {
    const grid = $("#projects-grid");
    const items = getFilteredProjects();
    const countLabel = $("#projects-count-label");
    if (countLabel) {
      countLabel.textContent = `Showing ${items.length} of ${data.projects.length}`;
    }

    grid.classList.toggle("is-compact", state.viewMode === "compact");

    if (!items.length) {
      const empty = el("div", "empty-state");
      empty.append(el("p", "", `No projects match "${state.searchQuery}". Try another keyword or reset filters.`));
      grid.replaceChildren(empty);
      return;
    }

    const useFeatured =
      state.viewMode === "grid" && state.activeFilter === "All" && !state.searchQuery.trim();

    if (state.viewMode === "compact") {
      grid.replaceChildren(
        ...items.map((proj) => {
          const row = el("article", "spotlight-card project-row");
          row.tabIndex = 0;
          row.setAttribute("role", "button");
          row.setAttribute("aria-label", `Open case study for ${proj.title}`);

          const main = el("div", "project-row-main");
          const titleLine = el("div", "project-row-title");
          titleLine.append(el("span", "", proj.title), el("span", "mono-tag", proj.category));
          if (proj.stars > 0) titleLine.append(el("span", "star-badge", `★ ${proj.stars}`));
          if (proj.isFork) titleLine.append(el("span", "mono-tag", "Collab"));
          main.append(titleLine, el("div", "project-row-tagline", proj.tagline));

          const stack = el("div", "project-row-stack");
          proj.stack.slice(0, 3).forEach((s) => stack.append(el("span", "tag-chip", s)));

          const actions = el("div", "project-footer-actions");
          if (proj.liveUrl) actions.append(createLivePill(proj.liveUrl));
          actions.append(el("span", "project-cta", "Case Study →"));

          row.append(main, stack, actions);

          const open = () => openProjectModal(proj, items);
          row.addEventListener("click", open);
          row.addEventListener("keydown", (e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              open();
            }
          });
          return row;
        })
      );
      attachSpotlightAndTiltListeners();
      return;
    }

    grid.replaceChildren(
      ...items.map((proj, idx) => {
        const isFeatured = useFeatured && idx < 2;
        const card = el(
          "article",
          isFeatured ? "spotlight-card project-card project-card--featured" : "spotlight-card project-card"
        );
        card.tabIndex = 0;
        card.setAttribute("role", "button");
        card.setAttribute("aria-label", `Open case study for ${proj.title}`);

        const visual = el("div", "project-visual");
        visual.innerHTML = proj.artwork;

        const body = el("div", "project-body");
        const meta = el("div", "project-meta");
        const rightMeta = el("div", "project-meta-right");
        if (isFeatured) rightMeta.append(el("span", "focus-badge", "Flagship"));
        if (proj.stars > 0) rightMeta.append(el("span", "star-badge", `★ ${proj.stars}`));
        if (proj.isFork) rightMeta.append(el("span", "mono-tag", "Collab"));
        rightMeta.append(el("span", "mono-tag", proj.year));
        meta.append(el("span", "mono-tag", proj.category), rightMeta);

        const title = el("h3", "project-title", proj.title);
        const tagline = el("p", "project-tagline", isFeatured ? proj.summary : proj.tagline);

        const tags = el("div", "project-tags");
        proj.stack.slice(0, isFeatured ? 6 : 4).forEach((s) => tags.append(el("span", "tag-chip", s)));

        const footer = el("div", "project-footer");
        const footerActions = el("div", "project-footer-actions");
        if (proj.liveUrl) footerActions.append(createLivePill(proj.liveUrl));
        footerActions.append(el("span", "project-cta", "Read Case Study →"));
        footer.append(el("span", "muted-sm", proj.impact[0] || "Case Study"), footerActions);

        body.append(meta, title, tagline, tags, footer);
        card.append(visual, body);

        const open = () => openProjectModal(proj, items);
        card.addEventListener("click", open);
        card.addEventListener("keydown", (e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            open();
          }
        });

        return card;
      })
    );

    attachSpotlightAndTiltListeners();
  }

  /* ------------------------------------------------------------------------
     Project Case Study Modal (with Prev / Next Deck Navigation)
     ------------------------------------------------------------------------ */
  let modalDeck = data.projects;

  function openProjectModal(proj, deck = data.projects) {
    if (!document.body.style.overflow) {
      state.lastFocusedElement = document.activeElement;
    }
    modalDeck = deck.length ? deck : data.projects;
    state.currentModalIndex = Math.max(0, modalDeck.findIndex((p) => p.id === proj.id));

    const modal = $("#project-modal");
    const content = $("#modal-content");

    const eyebrow = el("span", "section-eyebrow", `${proj.category} · ${proj.year}`);
    const title = el("h2", "section-title", proj.title);
    title.id = "modal-title";
    title.style.marginBottom = "0.75rem";

    const summary = el("p", "muted-sm", proj.summary);
    summary.style.fontSize = "1rem";
    summary.style.marginBottom = "1.25rem";

    const visualWrap = el("div");
    visualWrap.innerHTML = proj.artwork;

    const grid = el("div", "modal-grid");
    const challengeBox = el("div", "modal-box");
    challengeBox.append(el("h4", "", "The Problem"), el("p", "", proj.challenge));
    const solutionBox = el("div", "modal-box");
    solutionBox.append(el("h4", "", "Architecture & Build"), el("p", "", proj.solution));
    grid.append(challengeBox, solutionBox);

    const impactWrap = el("div", "impact-list");
    proj.impact.forEach((imp) => impactWrap.append(el("span", "impact-pill", imp)));

    const stackWrap = el("div", "project-tags");
    proj.stack.forEach((s) => stackWrap.append(el("span", "tag-chip", s)));

    const actions = el("div", "modal-actions");
    if (proj.liveUrl) {
      const liveLink = el("a", "btn btn-primary", "Live Demo ↗");
      liveLink.href = proj.liveUrl;
      liveLink.target = "_blank";
      liveLink.rel = "noopener noreferrer";
      actions.append(liveLink);
    }

    if (proj.repoUrl) {
      const repoLink = el("a", proj.liveUrl ? "btn btn-ghost" : "btn btn-primary", "GitHub Repo");
      repoLink.href = proj.repoUrl;
      repoLink.target = "_blank";
      repoLink.rel = "noopener noreferrer";
      actions.append(repoLink);
    }

    const navBar = el("div", "modal-nav-bar");
    const prevBtn = el("button", "btn btn-ghost", "← Prev Project");
    prevBtn.type = "button";
    prevBtn.addEventListener("click", () => stepModal(-1));

    const counter = el("span", "mono-tag", `${state.currentModalIndex + 1} / ${modalDeck.length}`);

    const nextBtn = el("button", "btn btn-ghost", "Next Project →");
    nextBtn.type = "button";
    nextBtn.addEventListener("click", () => stepModal(1));

    navBar.append(prevBtn, counter, nextBtn);

    content.replaceChildren(eyebrow, title, summary, visualWrap, grid, impactWrap, stackWrap, actions, navBar);

    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    $("#modal-close").focus();
  }

  function stepModal(delta) {
    if (!modalDeck.length) return;
    const nextIdx = (state.currentModalIndex + delta + modalDeck.length) % modalDeck.length;
    openProjectModal(modalDeck[nextIdx], modalDeck);
  }

  function closeProjectModal() {
    const modal = $("#project-modal");
    if (!modal.classList.contains("is-open")) return;
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    state.lastFocusedElement?.focus();
  }

  /* ------------------------------------------------------------------------
     Command Palette (Ctrl+K / Cmd+K)
     ------------------------------------------------------------------------ */
  function getCommands() {
    const navCommands = [
      { label: "Jump to Featured Projects", group: "Navigate", action: () => (location.hash = "#work") },
      { label: "Jump to Skills, Education & Certs", group: "Navigate", action: () => (location.hash = "#about") },
      { label: "Jump to Experience & Leadership", group: "Navigate", action: () => (location.hash = "#experience") },
      { label: "Jump to Contact", group: "Navigate", action: () => (location.hash = "#contact") },
    ];

    const projectCommands = data.projects.map((p) => ({
      label: `Open Project: ${p.title}`,
      group: "Projects",
      action: () => openProjectModal(p, data.projects),
    }));

    const actionCommands = [
      {
        label: "Toggle Dark / Light Theme",
        group: "Preferences",
        action: () => applyTheme(state.theme === "dark" ? "light" : "dark"),
      },
      {
        label: "Print / Save Portfolio as PDF",
        group: "Action",
        action: () => window.print(),
      },
      {
        label: `Copy Email (${data.profile.email})`,
        group: "Action",
        action: copyEmail,
      },
      {
        label: "Accent: Champagne Amber",
        group: "Accent",
        action: () => applyAccent("amber"),
      },
      {
        label: "Accent: Electric Cyan",
        group: "Accent",
        action: () => applyAccent("cyan"),
      },
      {
        label: "Accent: Mint Emerald",
        group: "Accent",
        action: () => applyAccent("emerald"),
      },
      {
        label: "Accent: Terracotta Coral",
        group: "Accent",
        action: () => applyAccent("coral"),
      },
    ];

    return [...navCommands, ...projectCommands, ...actionCommands];
  }

  function renderCommandList(query = "") {
    const list = $("#cmd-list");
    const q = query.trim().toLowerCase();
    const filtered = getCommands().filter(
      (cmd) => cmd.label.toLowerCase().includes(q) || cmd.group.toLowerCase().includes(q)
    );

    state.cmdSelectedIndex = Math.min(state.cmdSelectedIndex, Math.max(0, filtered.length - 1));

    if (!filtered.length) {
      list.replaceChildren(el("li", "cmd-item", "No matching commands found."));
      return;
    }

    list.replaceChildren(
      ...filtered.map((cmd, idx) => {
        const li = el("li", "cmd-item");
        li.setAttribute("role", "option");
        if (idx === state.cmdSelectedIndex) li.classList.add("is-selected");
        li.append(el("span", "", cmd.label), el("span", "cmd-item-group", cmd.group));
        li.addEventListener("click", () => {
          closeCommandPalette();
          cmd.action();
        });
        return li;
      })
    );
  }

  function openCommandPalette() {
    state.lastFocusedElement = document.activeElement;
    const backdrop = $("#cmd-palette");
    const input = $("#cmd-input");
    backdrop.classList.add("is-open");
    backdrop.setAttribute("aria-hidden", "false");
    input.value = "";
    state.cmdSelectedIndex = 0;
    renderCommandList("");
    input.focus();
  }

  function closeCommandPalette() {
    const backdrop = $("#cmd-palette");
    if (!backdrop.classList.contains("is-open")) return;
    backdrop.classList.remove("is-open");
    backdrop.setAttribute("aria-hidden", "true");
    state.lastFocusedElement?.focus();
  }

  /* ------------------------------------------------------------------------
     Spotlight Hover, Subtle 3D Tilt, Scroll Ring, Clock & Reveal Observer
     ------------------------------------------------------------------------ */
  function attachSpotlightAndTiltListeners() {
    $$(".spotlight-card").forEach((card) => {
      if (card.dataset.spotlightBound) return;
      card.dataset.spotlightBound = "1";

      const allowTilt =
        finePointer &&
        !reducedMotion &&
        (card.classList.contains("project-card") || card.classList.contains("showcase-card"));

      card.addEventListener("pointermove", (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        card.style.setProperty("--mouse-x", `${x}px`);
        card.style.setProperty("--mouse-y", `${y}px`);

        if (allowTilt && rect.width > 0 && rect.height > 0) {
          const rx = ((y / rect.height) - 0.5) * -4.2;
          const ry = ((x / rect.width) - 0.5) * 4.2;
          card.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-3px)`;
        }
      });

      if (allowTilt) {
        card.addEventListener("pointerleave", () => {
          card.style.transform = "";
        });
      }
    });
  }

  function startClock() {
    const clockEl = $("#live-clock");
    if (!clockEl) return;
    function tick() {
      try {
        const now = new Date();
        const formatted = new Intl.DateTimeFormat("en-US", {
          timeZone: data.profile.locationTimezone || "UTC",
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        }).format(now);
        clockEl.textContent = `${data.profile.locationLabel} · ${formatted}`;
      } catch {
        clockEl.textContent = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
      }
    }
    tick();
    setInterval(tick, 15000);
  }

  function setupScrollEffects() {
    const progress = $("#scroll-progress");
    const ringBtn = $("#scroll-top-ring");
    const ringFill = $("#progress-ring-fill");
    const circumference = 119.38;
    const navLinks = $$(".nav-link");
    const sections = ["work", "about", "experience", "contact"].map((id) => document.getElementById(id));

    window.addEventListener(
      "scroll",
      () => {
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const ratio = docHeight > 0 ? Math.min(1, Math.max(0, window.scrollY / docHeight)) : 0;
        if (progress) progress.style.width = `${ratio * 100}%`;

        if (ringBtn && ringFill) {
          ringBtn.classList.toggle("is-visible", window.scrollY > 360);
          ringFill.style.strokeDashoffset = `${circumference * (1 - ratio)}`;
        }

        const offset = window.scrollY + 140;
        let currentId = "";
        sections.forEach((sec) => {
          if (sec && sec.offsetTop <= offset) currentId = sec.id;
        });
        navLinks.forEach((link) => {
          link.classList.toggle("is-active", link.getAttribute("href") === `#${currentId}`);
        });
      },
      { passive: true }
    );

    ringBtn?.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" });
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const delay = Number(entry.target.dataset.delay || 0);
            setTimeout(() => entry.target.classList.add("is-visible"), delay);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    $$(".reveal").forEach((node) => observer.observe(node));
  }

  /* ------------------------------------------------------------------------
     Event Bindings & Initialization
     ------------------------------------------------------------------------ */
  function bindEvents() {
    $("#theme-toggle")?.addEventListener("click", () => {
      applyTheme(state.theme === "dark" ? "light" : "dark");
    });

    $$(".swatch").forEach((btn) => {
      btn.addEventListener("click", () => applyAccent(btn.dataset.accent));
    });

    $$(".focus-tab").forEach((tab) => {
      tab.addEventListener("click", () => renderFocusPanel(tab.dataset.focus));
    });

    $("#project-search")?.addEventListener("input", (e) => {
      state.searchQuery = e.target.value;
      renderProjects();
    });

    $$(".view-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.viewMode = btn.dataset.view;
        $$(".view-btn").forEach((b) => {
          const active = b === btn;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-pressed", String(active));
        });
        renderProjects();
      });
    });

    $("#copy-email-hero")?.addEventListener("click", copyEmail);
    $("#copy-email-contact")?.addEventListener("click", copyEmail);

    $("#modal-close")?.addEventListener("click", closeProjectModal);
    $("#project-modal")?.addEventListener("click", (e) => {
      if (e.target.id === "project-modal") closeProjectModal();
    });

    $("#cmd-trigger")?.addEventListener("click", openCommandPalette);
    $("#cmd-palette")?.addEventListener("click", (e) => {
      if (e.target.id === "cmd-palette") closeCommandPalette();
    });

    const cmdInput = $("#cmd-input");
    cmdInput?.addEventListener("input", (e) => {
      state.cmdSelectedIndex = 0;
      renderCommandList(e.target.value);
    });

    cmdInput?.addEventListener("keydown", (e) => {
      const q = cmdInput.value.trim().toLowerCase();
      const filtered = getCommands().filter(
        (cmd) => cmd.label.toLowerCase().includes(q) || cmd.group.toLowerCase().includes(q)
      );
      if (!filtered.length) return;

      if (e.key === "ArrowDown") {
        e.preventDefault();
        state.cmdSelectedIndex = (state.cmdSelectedIndex + 1) % filtered.length;
        renderCommandList(cmdInput.value);
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        state.cmdSelectedIndex = (state.cmdSelectedIndex - 1 + filtered.length) % filtered.length;
        renderCommandList(cmdInput.value);
      } else if (e.key === "Enter") {
        e.preventDefault();
        const chosen = filtered[state.cmdSelectedIndex];
        closeCommandPalette();
        chosen?.action();
      }
    });

    document.addEventListener("keydown", (e) => {
      const modalOpen = $("#project-modal")?.classList.contains("is-open");
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        const isOpen = $("#cmd-palette").classList.contains("is-open");
        isOpen ? closeCommandPalette() : openCommandPalette();
      } else if (e.key === "Escape") {
        closeProjectModal();
        closeCommandPalette();
      } else if (modalOpen && e.key === "ArrowRight") {
        e.preventDefault();
        stepModal(1);
      } else if (modalOpen && e.key === "ArrowLeft") {
        e.preventDefault();
        stepModal(-1);
      }
    });

    // Mobile drawer
    const mobileBtn = $("#mobile-menu-btn");
    const mobileDrawer = $("#mobile-drawer");
    function setMobileOpen(open) {
      mobileDrawer.classList.toggle("is-open", open);
      mobileDrawer.setAttribute("aria-hidden", String(!open));
      mobileBtn.setAttribute("aria-expanded", String(open));
    }
    mobileBtn?.addEventListener("click", () => {
      const open = !mobileDrawer.classList.contains("is-open");
      setMobileOpen(open);
    });
    $$(".mobile-nav-link").forEach((link) => {
      link.addEventListener("click", () => setMobileOpen(false));
    });
    $("#mobile-cmd-open")?.addEventListener("click", () => {
      setMobileOpen(false);
      openCommandPalette();
    });

    // Contact Form
    $("#contact-form")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const form = e.currentTarget;
      const name = $("#sender-name").value.trim();
      const email = $("#sender-email").value.trim();
      const message = $("#sender-message").value.trim();
      const feedback = $("#form-feedback");

      if (!name || !email || !email.includes("@") || !message) {
        feedback.textContent = "Please fill in your name, a valid email, and a short message.";
        return;
      }

      feedback.textContent = `Thanks ${name}! Your message is ready — you can also reach me directly at ${data.profile.email}.`;
      showToast("Message validated & ready");
      form.reset();
    });
  }

  function init() {
    applyTheme(state.theme);
    applyAccent(state.accent);
    hydrateProfile();
    renderFocusPanel(state.activeFocus);
    renderFilters();
    renderProjects();
    renderSkills();
    renderCertFilters();
    renderCerts();
    renderExperience();
    renderSocials();
    attachSpotlightAndTiltListeners();
    startClock();
    setupScrollEffects();
    bindEvents();
  }

  init();
})();
