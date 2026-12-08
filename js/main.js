document.addEventListener("DOMContentLoaded", () => {
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const supportsHoverTilt = window.matchMedia("(hover: hover) and (pointer: fine)").matches && !prefersReducedMotion;

  // 1. Mobile Navigation Drawer
  const menuBtn = document.querySelector(".mobile-menu-btn");
  const navDrawer = document.querySelector(".mobile-nav-drawer");
  const overlay = document.querySelector(".mobile-nav-overlay");
  const closeBtn = document.querySelector(".drawer-close-btn");

  const openDrawer = () => {
    if (navDrawer && overlay) {
      navDrawer.classList.add("active");
      overlay.classList.add("active");
      document.body.style.overflow = "hidden";
    }
  };

  const closeDrawer = () => {
    if (navDrawer && overlay) {
      navDrawer.classList.remove("active");
      overlay.classList.remove("active");
      document.body.style.overflow = "";
    }
  };

  if (menuBtn) menuBtn.addEventListener("click", openDrawer);
  if (closeBtn) closeBtn.addEventListener("click", closeDrawer);
  if (overlay) overlay.addEventListener("click", closeDrawer);

  // 2. Sticky Header Scroll Effect
  const header = document.querySelector(".site-header");
  const updateHeaderScroll = () => {
    if (!header) return;
    if (window.scrollY > 20) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
  };
  updateHeaderScroll();
  window.addEventListener("scroll", updateHeaderScroll, { passive: true });

  // 3. Cinematic Hero Enhancements (Particles, Word Reveal, Scroll Cue)
  const heroSection = document.querySelector(".hero-section");
  if (heroSection && !prefersReducedMotion) {
    // Word-by-word headline reveal
    const heroTitle = heroSection.querySelector(".hero-title");
    if (heroTitle && !heroTitle.dataset.wordsSplit) {
      const text = heroTitle.textContent.trim();
      const words = text.split(/\s+/);
      heroTitle.innerHTML = words
        .map((w, i) => `<span class="word-reveal" style="--word-idx:${i}">${w}</span>`)
        .join(" ");
      heroTitle.dataset.wordsSplit = "1";
    }

    // Subtle floating cyan water particles
    if (!heroSection.querySelector(".hero-particles")) {
      const particleWrap = document.createElement("div");
      particleWrap.className = "hero-particles";
      particleWrap.setAttribute("aria-hidden", "true");
      const count = window.innerWidth < 768 ? 8 : 15;
      for (let i = 0; i < count; i++) {
        const dot = document.createElement("span");
        dot.className = "water-particle";
        const size = 4 + (i % 4) * 3;
        dot.style.width = `${size}px`;
        dot.style.height = `${size}px`;
        dot.style.left = `${(i * 7 + (i % 3) * 4) % 96}%`;
        dot.style.bottom = `${(i * 11) % 38}%`;
        dot.style.setProperty("--p-dur", `${8 + (i % 5) * 2.2}s`);
        dot.style.animationDelay = `${-(i * 1.1)}s`;
        particleWrap.appendChild(dot);
      }
      heroSection.prepend(particleWrap);
    }

    // Smooth scroll indicator
    if (!heroSection.querySelector(".hero-scroll-indicator")) {
      const indicator = document.createElement("a");
      indicator.href = "#custom-machines";
      indicator.className = "hero-scroll-indicator";
      indicator.setAttribute("aria-label", "Scroll to Explore Machines");
      indicator.innerHTML = `
        <span class="scroll-mouse"><span class="scroll-wheel"></span></span>
        <span>Explore</span>
      `;
      heroSection.appendChild(indicator);
    }
  }

  // 4. Global Scroll-Triggered Reveal Animations (IntersectionObserver)
  const initScrollReveals = () => {
    if (prefersReducedMotion || !("IntersectionObserver" in window)) return;

    document.documentElement.classList.add("reveal-ready");

    const staggerGroups = [
      ".services-grid",
      ".trouble-grid",
      ".stats-grid",
      ".steps-grid",
      ".gallery-grid",
      ".taluk-grid",
      ".faq-list"
    ];

    staggerGroups.forEach((groupSel) => {
      document.querySelectorAll(groupSel).forEach((group) => {
        Array.from(group.children).forEach((child, idx) => {
          child.classList.add("reveal-on-scroll");
          child.style.setProperty("--reveal-delay", `${Math.min(idx * 75, 450)}ms`);
        });
      });
    });

    const singleSelectors = [
      ".section-header",
      ".owner-spotlight-card",
      ".split-visual",
      ".split-content",
      ".segment-box",
      ".location-info-card",
      ".google-profile-card",
      ".form-card",
      ".trouble-action-box"
    ];

    singleSelectors.forEach((sel) => {
      document.querySelectorAll(sel).forEach((el) => {
        el.classList.add("reveal-on-scroll");
        if (el.classList.contains("split-visual") || el.classList.contains("owner-spotlight-card")) {
          el.classList.add("reveal-scale");
        }
      });
    });

    const revealObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
    );

    document.querySelectorAll(".reveal-on-scroll").forEach((el) => {
      revealObserver.observe(el);
    });
  };
  initScrollReveals();

  // 5. Animated Technical / Trust Counters
  const initCounters = () => {
    const statNumbers = document.querySelectorAll(".stat-number");
    if (!statNumbers.length || prefersReducedMotion || !("IntersectionObserver" in window)) return;

    const animateValue = (el) => {
      if (el.dataset.counted) return;
      el.dataset.counted = "1";
      const raw = el.textContent.trim();
      const match = raw.match(/^([\d,]+)(.*)$/);
      if (!match) return;
      const suffix = match[2];
      if (suffix.startsWith("/")) return; // Skip ratios like 24/7
      const target = parseInt(match[1].replace(/,/g, ""), 10);
      if (!target || isNaN(target)) return;

      const duration = 1200;
      const start = performance.now();
      const hadComma = match[1].includes(",");

      const step = (now) => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = Math.round(target * eased);
        el.textContent = (hadComma ? current.toLocaleString("en-IN") : current) + suffix;
        if (progress < 1) {
          requestAnimationFrame(step);
        } else {
          el.textContent = raw;
        }
      };
      requestAnimationFrame(step);
    };

    const statsObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateValue(entry.target);
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.3 }
    );

    statNumbers.forEach((el) => statsObserver.observe(el));
  };
  initCounters();

  // 6. Interactive 3D Card Tilt & Cyan Spotlight Tracking (Desktop hover only)
  window.initInteractiveTiltCards = () => {
    if (!supportsHoverTilt) return;
    const cards = document.querySelectorAll(".custom-machine-card, .service-card");
    cards.forEach((card) => {
      if (card.dataset.tiltBound) return;
      card.dataset.tiltBound = "1";

      card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const px = (x / rect.width) * 100;
        const py = (y / rect.height) * 100;
        const rx = ((y / rect.height) - 0.5) * -5;
        const ry = ((x / rect.width) - 0.5) * 5;
        card.style.setProperty("--mx", `${px.toFixed(1)}%`);
        card.style.setProperty("--my", `${py.toFixed(1)}%`);
        card.style.setProperty("--rx", `${rx.toFixed(2)}deg`);
        card.style.setProperty("--ry", `${ry.toFixed(2)}deg`);
      });

      card.addEventListener("mouseleave", () => {
        card.style.setProperty("--rx", "0deg");
        card.style.setProperty("--ry", "0deg");
      });
    });
  };
  window.initInteractiveTiltCards();

  // 7. Gallery Lightbox Modal
  const galleryCards = document.querySelectorAll(".gallery-card");
  let lightbox = null;

  const closeLightbox = () => {
    if (lightbox) {
      lightbox.classList.remove("active");
      document.body.style.overflow = "";
    }
  };

  if (galleryCards.length > 0) {
    lightbox = document.createElement("div");
    lightbox.id = "vat-lightbox";
    lightbox.className = "vat-lightbox";
    lightbox.setAttribute("role", "dialog");
    lightbox.setAttribute("aria-modal", "true");
    lightbox.innerHTML = `
      <div class="vat-lightbox-card">
        <button type="button" class="vat-lightbox-close" aria-label="Close gallery preview">&times;</button>
        <img class="vat-lightbox-img" src="" alt="">
        <div class="vat-lightbox-caption">
          <h3 id="vat-lightbox-title" style="color: var(--color-white); margin-bottom: 0.35rem;"></h3>
          <p id="vat-lightbox-desc" style="color: var(--color-text-muted); font-size: 0.9rem; margin: 0;"></p>
        </div>
      </div>
    `;
    document.body.appendChild(lightbox);

    lightbox.querySelector(".vat-lightbox-close").addEventListener("click", closeLightbox);
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) closeLightbox();
    });

    galleryCards.forEach((card) => {
      card.addEventListener("click", () => {
        const img = card.querySelector("img");
        const title = card.querySelector(".gallery-card-title")?.textContent || "";
        const desc = card.querySelector(".gallery-card-desc")?.textContent || "";
        if (!img) return;
        const lbImg = lightbox.querySelector(".vat-lightbox-img");
        lbImg.src = img.src;
        lbImg.alt = img.alt || title;
        lightbox.querySelector("#vat-lightbox-title").textContent = title;
        lightbox.querySelector("#vat-lightbox-desc").textContent = desc;
        lightbox.classList.add("active");
        document.body.style.overflow = "hidden";
      });
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (navDrawer && navDrawer.classList.contains("active")) closeDrawer();
      if (lightbox && lightbox.classList.contains("active")) closeLightbox();
    }
  });

  // 8. Problem/Trouble Selection Interaction
  const troubleCards = document.querySelectorAll(".trouble-card");
  const serviceSelect = document.getElementById("service-select");
  const messageInput = document.getElementById("form-message");

  troubleCards.forEach((card) => {
    card.addEventListener("click", () => {
      troubleCards.forEach((c) => c.classList.remove("selected"));
      card.classList.add("selected");

      const issueName = card.getAttribute("data-issue") || card.querySelector(".trouble-name")?.textContent.trim();

      if (serviceSelect && issueName) {
        if (issueName.includes("leakage") || issueName.includes("flow") || issueName.includes("not working") || issueName.includes("performance")) {
          serviceSelect.value = "RO Repair";
        } else if (issueName.includes("Filter")) {
          serviceSelect.value = "Filter Replacement";
        } else if (issueName.includes("Membrane")) {
          serviceSelect.value = "Membrane Replacement";
        } else if (issueName.includes("Maintenance")) {
          serviceSelect.value = "RO Maintenance";
        }
      }

      if (messageInput && issueName) {
        messageInput.value = `Issue reported: ${issueName}. Please assist with inspection/service in Dharmapuri.`;
      }

      const formSection = document.getElementById("contact-lead-section") || document.getElementById("service-form");
      if (formSection) {
        formSection.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });

  // 9. FAQ Accordion Toggle
  const faqItems = document.querySelectorAll(".faq-item");
  faqItems.forEach((item) => {
    const question = item.querySelector(".faq-question");
    if (question) {
      question.addEventListener("click", () => {
        const isActive = item.classList.contains("active");
        faqItems.forEach((i) => i.classList.remove("active"));
        if (!isActive) {
          item.classList.add("active");
        }
      });
    }
  });

  // 10. Contact Lead Form Submission
  const leadForm = document.getElementById("leadForm");
  const formSuccess = document.getElementById("form-success-box");

  if (leadForm) {
    leadForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const name = document.getElementById("form-name")?.value.trim() || "";
      const phone = document.getElementById("form-phone")?.value.trim() || "";
      const service = document.getElementById("service-select")?.value || "RO Service";
      const location = document.getElementById("form-location")?.value.trim() || "Dharmapuri";
      const notes = document.getElementById("form-message")?.value.trim() || "";

      if (!name || !phone) {
        alert("Please enter your name and phone number.");
        return;
      }

      const text = `Hello VARUN AQUA TECH,\n\nName: ${name}\nPhone: ${phone}\nService Required: ${service}\nLocation: ${location}\nNotes: ${notes || "Need RO service support."}`;
      const encoded = encodeURIComponent(text);
      const whatsappUrl = `https://wa.me/918838055968?text=${encoded}`;

      if (formSuccess) {
        formSuccess.style.display = "block";
        formSuccess.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }

      window.open(whatsappUrl, "_blank");
      leadForm.reset();
    });
  }
});
