(function () {
  "use strict";

  const STORAGE_KEY = "home_iai_lang";
  const doc = document.documentElement;
  const body = document.body;
  const DOCS_PORTAL = {
    hub: "https://docs.iai.one/",
    home: "https://docs.iai.one/home-surface/",
    registry: "https://docs.iai.one/service-registry/",
    ecosystem: "https://docs.iai.one/ecosystem/",
    architecture: "https://docs.iai.one/architecture/",
    gettingStarted: "https://docs.iai.one/getting-started/",
    iaiOne: "https://docs.iai.one/iai-one/",
    owner: "https://docs.iai.one/owner-checklist/",
    flow: "https://docs.iai.one/flow/",
    app: "https://docs.iai.one/app/",
    mail: "https://docs.iai.one/mail/",
    dash: "https://docs.iai.one/dash/",
    developer: "https://docs.iai.one/developer/",
    api: "https://docs.iai.one/api/",
    noos: "https://docs.iai.one/noos/",
    cios: "https://docs.iai.one/cios/"
  };

  const i18n = {
    vi: {
      heroEyebrow: "SYSTEM PORTAL",
      heroTitle: "Cổng điều hướng trung tâm cho toàn bộ hệ IAI.",
      heroLead:
        "HOME.IAI.ONE là portal để nhìn thấy toàn bộ hệ IAI theo đúng lớp: Charter ở iai.one, portal ở home, knowledge hub ở docs, product surfaces như app và flow, API layers, strategic layers như NOOS và CIOS, cùng các hạ tầng delivery và automation đang được theo dõi.",
      heroPrimary: "Xem toàn hệ",
      heroSecondary: "Đọc Charter",
      metric1: "Vùng hệ thống chính",
      metric2: "Surface đang được theo dõi",
      metric3: "Cửa vào ưu tiên",
      statusLabel1: "Role",
      statusLabel2: "Knowledge Hub",
      statusLabel3: "Runtime Flagship"
    },
    en: {
      heroEyebrow: "SYSTEM PORTAL",
      heroTitle: "The central navigation gateway for the full IAI system.",
      heroLead:
        "HOME.IAI.ONE is the portal for seeing the full IAI system in the right layers: Charter at iai.one, portal routing at home, the knowledge hub at docs, product surfaces such as app and flow, API layers, strategic layers such as NOOS and CIOS, and the delivery and automation infrastructure being tracked.",
      heroPrimary: "See the full system",
      heroSecondary: "Read the Charter",
      metric1: "Primary system zones",
      metric2: "Tracked surfaces",
      metric3: "Priority entry paths",
      statusLabel1: "Role",
      statusLabel2: "Knowledge Hub",
      statusLabel3: "Runtime Flagship"
    }
  };

  const header = document.querySelector("[data-header]");
  const menuToggle = document.querySelector("[data-menu-toggle]");
  const mobileMenu = document.querySelector("[data-mobile-menu]");
  const langToggle = document.querySelector("[data-lang-toggle]");

  function getSavedLang() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved === "en" ? "en" : "vi";
    } catch (_) {
      return "vi";
    }
  }

  function saveLang(lang) {
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (_) {}
  }

  function setLang(lang) {
    const nextLang = lang === "en" ? "en" : "vi";
    const dict = i18n[nextLang];

    doc.lang = nextLang;
    saveLang(nextLang);

    const labelText = nextLang === "vi" ? "🇻🇳 Tiếng Việt" : "🇺🇸 English";
    const switchAria =
      nextLang === "vi"
        ? "Chuyển sang tiếng Anh / Switch to English"
        : "Chuyển sang tiếng Việt / Switch to Vietnamese";

    document.querySelectorAll("[data-lang-label]").forEach((el) => {
      el.textContent = labelText;
    });

    document.querySelectorAll("[data-lang-toggle]").forEach((btn) => {
      btn.setAttribute("aria-label", switchAria);
    });

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (!key || !Object.prototype.hasOwnProperty.call(dict, key)) return;
      el.textContent = dict[key];
    });

    updateHomeMeta(nextLang);
    syncDocsSupport(nextLang);
  }

  function updateHomeMeta(lang) {
    if ((body.dataset.page || "").toLowerCase() !== "home") return;

    const title = "HOME.IAI.ONE — Portal for the Full IAI System";

    const description =
      lang === "en"
        ? "HOME.IAI.ONE is the portal for the full IAI system, routing people across charter, docs, app, flow, APIs, dashboard, developer, NOOS, CIOS, mail, and planned infrastructure surfaces."
        : "HOME.IAI.ONE là portal cho toàn bộ hệ IAI, điều hướng người dùng qua charter, docs, app, flow, API, dashboard, developer, NOOS, CIOS, mail và các surface hạ tầng đang được theo dõi.";

    document.title = title;

    const metaDescription = document.querySelector('meta[name="description"]');
    const ogTitle = document.querySelector('meta[property="og:title"]');
    const ogDescription = document.querySelector('meta[property="og:description"]');
    const twitterTitle = document.querySelector('meta[name="twitter:title"]');
    const twitterDescription = document.querySelector('meta[name="twitter:description"]');

    if (metaDescription) metaDescription.setAttribute("content", description);
    if (ogTitle) ogTitle.setAttribute("content", title);
    if (ogDescription) ogDescription.setAttribute("content", description);
    if (twitterTitle) twitterTitle.setAttribute("content", title);
    if (twitterDescription) twitterDescription.setAttribute("content", description);
  }

  function updateHeaderState() {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 10);
  }

  function toggleMenu(forceState) {
    if (!menuToggle || !mobileMenu) return;

    const isOpen =
      typeof forceState === "boolean"
        ? forceState
        : !mobileMenu.classList.contains("is-open");

    mobileMenu.classList.toggle("is-open", isOpen);
    menuToggle.classList.toggle("is-active", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    body.style.overflow = isOpen ? "hidden" : "";
  }

  function initMenu() {
    if (!menuToggle || !mobileMenu) return;

    menuToggle.addEventListener("click", function () {
      toggleMenu();
    });

    mobileMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", function () {
        toggleMenu(false);
      });
    });

    window.addEventListener("keydown", function (event) {
      if (event.key === "Escape") toggleMenu(false);
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 860) toggleMenu(false);
    });
  }

  function animateCounter(el) {
    const target = Number(el.getAttribute("data-count"));
    if (!Number.isFinite(target)) return;

    const duration = 1200;
    const start = performance.now();

    function frame(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const value = Math.round(target * eased);
      el.textContent = String(value);

      if (progress < 1) {
        requestAnimationFrame(frame);
      } else {
        el.textContent = String(target);
      }
    }

    requestAnimationFrame(frame);
  }

  function initCounters() {
    const counters = Array.from(document.querySelectorAll("[data-count]"));
    if (!counters.length) return;

    if (!("IntersectionObserver" in window)) {
      counters.forEach(animateCounter);
      return;
    }

    const observer = new IntersectionObserver(
      function (entries, obs) {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          animateCounter(entry.target);
          obs.unobserve(entry.target);
        });
      },
      {
        threshold: 0.35,
        rootMargin: "0px 0px -10% 0px"
      }
    );

    counters.forEach((counter) => observer.observe(counter));
  }

  function initReveal() {
    const revealEls = Array.from(document.querySelectorAll(".reveal"));
    if (!revealEls.length) return;

    if (!("IntersectionObserver" in window)) {
      revealEls.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      function (entries, obs) {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -8% 0px"
      }
    );

    revealEls.forEach((el) => observer.observe(el));
  }

  function initInternalAnchorOffset() {
    document.querySelectorAll('a[href^="#"]').forEach((link) => {
      link.addEventListener("click", function (event) {
        const href = link.getAttribute("href");
        if (!href || href === "#") return;

        const target = document.querySelector(href);
        if (!target) return;

        event.preventDefault();

        const headerOffset = header ? header.offsetHeight : 0;
        const top = target.getBoundingClientRect().top + window.scrollY - headerOffset - 10;

        window.scrollTo({
          top,
          behavior: "smooth"
        });

        if (mobileMenu && mobileMenu.classList.contains("is-open")) {
          toggleMenu(false);
        }
      });
    });
  }

  function initActiveNav() {
    const currentPath = window.location.pathname.split("/").pop() || "index.html";

    document.querySelectorAll(".desktop-nav a, .mobile-nav a").forEach((link) => {
      const href = link.getAttribute("href");
      if (!href) return;

      const normalized = href.replace("./", "");
      if (
        normalized === currentPath ||
        (currentPath === "" && normalized === "index.html")
      ) {
        link.setAttribute("aria-current", "page");
      }
    });
  }

  function initExternalLinks() {
    document.querySelectorAll('a[target="_blank"]').forEach((link) => {
      const rel = (link.getAttribute("rel") || "").trim();
      if (!/\bnoopener\b/.test(rel)) {
        link.setAttribute("rel", (rel ? rel + " " : "") + "noopener");
      }
    });
  }

  function syncDocsSupport(lang) {
    upsertNavLink(document.querySelector(".desktop-nav"), {
      key: "desktop-docs",
      href: DOCS_PORTAL.hub,
      label: lang === "en" ? "Docs" : "Docs"
    });

    upsertNavLink(document.querySelector(".mobile-nav"), {
      key: "mobile-docs",
      href: DOCS_PORTAL.hub,
      label: lang === "en" ? "Docs" : "Docs"
    });

    upsertHeaderDocsAction(lang);
    upsertHeroDocsAction(lang);
    syncFooterDocsLinks(lang);
  }

  function getCurrentPage() {
    return (body.dataset.page || "").toLowerCase();
  }

  function getPrimaryDocsUrl() {
    switch (getCurrentPage()) {
      case "home":
        return DOCS_PORTAL.home;
      case "why":
        return DOCS_PORTAL.home;
      case "layers":
        return DOCS_PORTAL.architecture;
      case "paths":
        return DOCS_PORTAL.gettingStarted;
      case "platforms":
        return DOCS_PORTAL.registry;
      case "ecosystem":
        return DOCS_PORTAL.ecosystem;
      case "boundaries":
        return DOCS_PORTAL.owner;
      case "about":
        return DOCS_PORTAL.iaiOne;
      default:
        return DOCS_PORTAL.hub;
    }
  }

  function upsertNavLink(container, options) {
    if (!container || !options) return;

    let link = container.querySelector(`[data-docs-slot="${options.key}"]`);
    if (!link) {
      link = document.createElement("a");
      link.setAttribute("data-docs-slot", options.key);
      container.appendChild(link);
    }

    link.href = options.href;
    link.target = "_blank";
    link.rel = "noopener";
    link.textContent = options.label;
  }

  function upsertHeaderDocsAction(lang) {
    const container = document.querySelector(".header-actions");
    const menuButton = document.querySelector("[data-menu-toggle]");
    if (!container) return;

    let link = container.querySelector('[data-docs-slot="header-docs"]');
    if (!link) {
      link = document.createElement("a");
      link.className = "button button-ghost desktop-only";
      link.setAttribute("data-docs-slot", "header-docs");
      if (menuButton) {
        container.insertBefore(link, menuButton);
      } else {
        container.appendChild(link);
      }
    }

    link.href = getPrimaryDocsUrl();
    link.target = "_blank";
    link.rel = "noopener";
    link.textContent =
      getCurrentPage() === "home"
        ? lang === "en"
          ? "Home Docs"
          : "Docs của Home"
        : lang === "en"
          ? "Open Docs"
          : "Mở Docs";
  }

  function upsertHeroDocsAction(lang) {
    if ((body.dataset.page || "").toLowerCase() !== "home") return;

    const actions = document.querySelector(".hero-actions");
    if (!actions) return;

    let link = actions.querySelector('[data-docs-slot="hero-docs"]');
    if (!link) {
      link = document.createElement("a");
      link.className = "button button-ghost";
      link.setAttribute("data-docs-slot", "hero-docs");
      actions.appendChild(link);
    }

    link.href = DOCS_PORTAL.registry;
    link.target = "_blank";
    link.rel = "noopener";
    link.textContent = lang === "en" ? "Open System Docs" : "Mở Docs toàn hệ";
  }

  function syncFooterDocsLinks(lang) {
    document.querySelectorAll(".footer-bottom .footer-links").forEach((group) => {
      upsertFooterLink(group, {
        key: "footer-docs",
        href: DOCS_PORTAL.hub,
        label: "docs.iai.one"
      });
      upsertFooterLink(group, {
        key: "footer-registry",
        href: DOCS_PORTAL.registry,
        label: lang === "en" ? "system registry" : "service registry"
      });
      upsertFooterLink(group, {
        key: "footer-owner",
        href: DOCS_PORTAL.owner,
        label: lang === "en" ? "owner checklist" : "owner checklist"
      });
    });
  }

  function upsertFooterLink(container, options) {
    if (!container || !options) return;

    let link = container.querySelector(`[data-docs-slot="${options.key}"]`);
    if (!link) {
      link = document.createElement("a");
      link.setAttribute("data-docs-slot", options.key);
      container.appendChild(link);
    }

    link.href = options.href;
    link.target = "_blank";
    link.rel = "noopener";
    link.textContent = options.label;
  }

  function initYear() {
    document.querySelectorAll("#year").forEach((el) => {
      el.textContent = String(new Date().getFullYear());
    });
  }

  function initLanguage() {
    setLang(getSavedLang());

    if (!langToggle) return;

    langToggle.addEventListener("click", function () {
      const next = getSavedLang() === "vi" ? "en" : "vi";
      setLang(next);
    });
  }

  function boot() {
    initLanguage();
    initMenu();
    initReveal();
    initCounters();
    initInternalAnchorOffset();
    initActiveNav();
    initExternalLinks();
    initYear();
    updateHeaderState();

    window.addEventListener("scroll", updateHeaderState, { passive: true });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
