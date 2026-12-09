document.addEventListener("DOMContentLoaded", () => {
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const supportsHoverTilt = window.matchMedia("(hover: hover) and (pointer: fine)").matches && !prefersReducedMotion;
  const WHATSAPP_NUMBER = "918838055968";

  // 0. White / Dark Background Theme Switcher
  const initThemeSwitcher = () => {
    if (document.body.classList.contains("admin-page")) return;
    let btn = document.getElementById("btn-theme-switch");
    if (!btn) {
      const ctaGroup = document.querySelector(".header-cta-group");
      if (ctaGroup) {
        btn = document.createElement("button");
        btn.type = "button";
        btn.id = "btn-theme-switch";
        btn.className = "theme-switch-btn";
        btn.setAttribute("aria-label", "Switch background color between Dark and White");
        btn.title = "Switch White / Dark background";
        btn.innerHTML = '<span class="theme-switch-icon" aria-hidden="true">&#9728;&#65039;</span><span class="theme-switch-label">White</span>';
        const cartBtn = document.getElementById("btn-header-cart");
        const menuBtn = ctaGroup.querySelector(".mobile-menu-btn");
        ctaGroup.insertBefore(btn, cartBtn || menuBtn || null);
      }
    }

    const applyTheme = (theme) => {
      const isLight = theme === "light";
      document.documentElement.dataset.theme = isLight ? "light" : "dark";
      if (btn) {
        const iconEl = btn.querySelector(".theme-switch-icon");
        const labelEl = btn.querySelector(".theme-switch-label");
        if (iconEl) iconEl.innerHTML = isLight ? "&#127769;" : "&#9728;&#65039;";
        if (labelEl) labelEl.textContent = isLight ? "Dark" : "White";
        btn.setAttribute("aria-pressed", String(isLight));
      }
    };

    let savedTheme = "dark";
    try {
      const stored = localStorage.getItem("varun_theme");
      if (stored === "light" || stored === "dark") savedTheme = stored;
    } catch (e) {}
    applyTheme(savedTheme);

    if (btn) {
      btn.addEventListener("click", () => {
        const current = document.documentElement.dataset.theme === "light" ? "light" : "dark";
        const next = current === "light" ? "dark" : "light";
        applyTheme(next);
        try {
          localStorage.setItem("varun_theme", next);
        } catch (e) {}
      });
    }
  };
  initThemeSwitcher();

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

  // Close mobile drawer smoothly when clicking an in-page anchor link
  if (navDrawer) {
    navDrawer.querySelectorAll('a[href^="#"]').forEach((link) => {
      link.addEventListener("click", closeDrawer);
    });
  }

  // 2. Sticky Header Scroll Effect (Transparent -> Dark Glass on Scroll)
  const header = document.querySelector(".site-header");
  const updateHeaderScroll = () => {
    if (!header) return;
    if (window.scrollY > 24) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
  };
  updateHeaderScroll();
  window.addEventListener("scroll", updateHeaderScroll, { passive: true });

  // 3. Cinematic Hero Word Reveal & Ambient Water Particles
  const heroSection = document.querySelector(".hero-section");
  if (heroSection && !prefersReducedMotion) {
    const heroTitle = heroSection.querySelector(".hero-title");
    if (heroTitle && !heroTitle.dataset.wordsSplit) {
      let wordIdx = 0;
      const wrapWords = (text, extraClass = "") =>
        text
          .split(/(\s+)/)
          .map((token) => {
            if (!token.trim()) return token;
            const cls = extraClass ? `word-reveal ${extraClass}` : "word-reveal";
            return `<span class="${cls}" style="--word-idx:${wordIdx++}">${token}</span>`;
          })
          .join("");

      const rebuilt = Array.from(heroTitle.childNodes)
        .map((node) => {
          if (node.nodeType === Node.TEXT_NODE) {
            return wrapWords(node.textContent);
          }
          if (node.nodeType === Node.ELEMENT_NODE) {
            return wrapWords(node.textContent, node.className || "");
          }
          return "";
        })
        .join("");

      heroTitle.innerHTML = rebuilt;
      heroTitle.dataset.wordsSplit = "1";
    }

    if (!heroSection.querySelector(".hero-particles")) {
      const particleWrap = document.createElement("div");
      particleWrap.className = "hero-particles";
      particleWrap.setAttribute("aria-hidden", "true");
      const count = window.innerWidth < 768 ? 7 : 14;
      for (let i = 0; i < count; i++) {
        const dot = document.createElement("span");
        dot.className = "water-particle";
        const size = 4 + (i % 4) * 2.5;
        dot.style.width = `${size}px`;
        dot.style.height = `${size}px`;
        dot.style.left = `${(i * 7 + (i % 3) * 5) % 95}%`;
        dot.style.bottom = `${(i * 11) % 35}%`;
        dot.style.setProperty("--p-dur", `${8.5 + (i % 5) * 2}s`);
        dot.style.animationDelay = `${-(i * 1.1)}s`;
        particleWrap.appendChild(dot);
      }
      heroSection.prepend(particleWrap);
    }
  }

  // 4. Horizontal Marquee & Carousels (Continuous Smooth Auto-Scroll + Arrows, Mouse Drag & Touch Swipe)
  const setupServicesMarquee = () => {
    const host = document.getElementById("services-carousel");
    if (!host || host.dataset.marqueeBound) return;
    const originalCards = Array.from(host.querySelectorAll(".service-card"));
    if (!originalCards.length) return;
    host.dataset.marqueeBound = "1";

    const cardsHtml = originalCards.map((c) => c.outerHTML).join("");
    const duration = Math.max(18, originalCards.length * 3.1).toFixed(1);

    host.classList.remove("carousel-track", "services-grid", "services-carousel-track");
    host.classList.add("dual-lane-viewport", "services-marquee-viewport");
    host.innerHTML = `
      <div class="dual-lane-track lane-rtl services-marquee-track" style="--lane-duration: ${duration}s;">
        <div class="dual-lane-group">${cardsHtml}</div>
        <div class="dual-lane-group" aria-hidden="true">${cardsHtml}</div>
        <div class="dual-lane-group" aria-hidden="true">${cardsHtml}</div>
      </div>
    `;

    // Prevent tab focus & duplicate interaction confusion on cloned service links
    host.querySelectorAll('.dual-lane-group[aria-hidden="true"] a').forEach((a) => {
      a.setAttribute("tabindex", "-1");
    });

    const firstGroup = host.querySelector(".dual-lane-group");
    const prevBtn = document.getElementById("services-prev");
    const nextBtn = document.getElementById("services-next");
    let resumeTimer = null;
    let isPointerDown = false;
    let startX = 0;
    let startScroll = 0;

    requestAnimationFrame(() => {
      if (firstGroup && firstGroup.offsetWidth > 0) {
        host.scrollLeft = firstGroup.offsetWidth;
      }
    });

    const pause = () => {
      clearTimeout(resumeTimer);
      host.classList.add("is-paused");
    };

    const scheduleResume = (delay = 1100) => {
      clearTimeout(resumeTimer);
      resumeTimer = setTimeout(() => {
        if (!isPointerDown) host.classList.remove("is-paused");
      }, delay);
    };

    host.addEventListener("scroll", () => {
      const w = firstGroup ? firstGroup.offsetWidth : 0;
      if (!w) return;
      if (host.scrollLeft <= 12) {
        host.scrollLeft += w;
      } else if (host.scrollLeft >= w * 2 - 12) {
        host.scrollLeft -= w;
      }
    }, { passive: true });

    host.addEventListener("mouseenter", pause, { passive: true });
    host.addEventListener("mouseleave", () => scheduleResume(200), { passive: true });
    host.addEventListener("touchstart", pause, { passive: true });
    host.addEventListener("touchend", () => scheduleResume(1200), { passive: true });
    host.addEventListener("touchcancel", () => scheduleResume(800), { passive: true });

    host.addEventListener("pointerdown", (e) => {
      if (e.pointerType !== "mouse" || e.button !== 0) return;
      if (e.target.closest("button, a")) return;
      isPointerDown = true;
      startX = e.clientX;
      startScroll = host.scrollLeft;
      host.classList.add("is-dragging");
      pause();
    });

    window.addEventListener("pointermove", (e) => {
      if (!isPointerDown) return;
      const dx = e.clientX - startX;
      host.scrollLeft = startScroll - dx;
    }, { passive: true });

    const endDrag = () => {
      if (!isPointerDown) return;
      isPointerDown = false;
      host.classList.remove("is-dragging");
      scheduleResume(900);
    };
    window.addEventListener("pointerup", endDrag, { passive: true });
    window.addEventListener("pointercancel", endDrag, { passive: true });

    const nudge = (dir) => {
      pause();
      const step = (originalCards[0]?.getBoundingClientRect().width || 260) + 16;
      host.scrollBy({ left: dir * step, behavior: "smooth" });
      scheduleResume(1400);
    };
    if (prevBtn) prevBtn.addEventListener("click", () => nudge(-1));
    if (nextBtn) nextBtn.addEventListener("click", () => nudge(1));
  };

  window.refreshCarousels = () => {
    setupServicesMarquee();
  };
  window.refreshCarousels();

  // 5. Scroll-Triggered Reveal Animations (IntersectionObserver)
  const initScrollReveals = () => {
    if (prefersReducedMotion || !("IntersectionObserver" in window)) return;
    document.documentElement.classList.add("reveal-ready");

    const selectors = [
      ".section-header",
      ".section-header-flex",
      ".split-visual",
      ".split-content",
      ".stat-item",
      ".gallery-card",
      ".qpa-glass-card",
      ".location-info-card",
      ".google-profile-card",
      ".form-card",
      ".faq-item",
      ".step-card",
      ".segment-box",
      ".taluk-card"
    ];

    selectors.forEach((sel) => {
      document.querySelectorAll(sel).forEach((el, idx) => {
        el.classList.add("reveal-on-scroll");
        el.style.setProperty("--reveal-delay", `${Math.min((idx % 3) * 45, 90)}ms`);
      });
    });

    const revealEls = Array.from(document.querySelectorAll(".reveal-on-scroll"));

    const revealVisibleInView = () => {
      const vh = window.innerHeight || 900;
      revealEls.forEach((el) => {
        if (el.classList.contains("is-visible")) return;
        const rect = el.getBoundingClientRect();
        if (rect.top <= vh + 120 && rect.bottom >= -120) {
          el.classList.add("is-visible");
        }
      });
    };

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.01, rootMargin: "120px 0px 120px 0px" }
    );

    revealEls.forEach((el) => observer.observe(el));
    revealVisibleInView();

    let scrollRaf = null;
    window.addEventListener("scroll", () => {
      if (scrollRaf) return;
      scrollRaf = requestAnimationFrame(() => {
        scrollRaf = null;
        revealVisibleInView();
      });
    }, { passive: true });
  };
  initScrollReveals();

  // 6. Animated Trust Counters
  const initCounters = () => {
    const statNumbers = document.querySelectorAll(".stat-number");
    if (!statNumbers.length || prefersReducedMotion || !("IntersectionObserver" in window)) return;

    const animateValue = (el) => {
      if (el.dataset.counted) return;
      el.dataset.counted = "1";
      const raw = el.textContent.trim();
      const match = raw.match(/^([\d,]+)(.*)$/);
      if (!match || match[2].startsWith("/")) return;
      const target = parseInt(match[1].replace(/,/g, ""), 10);
      if (!target || isNaN(target)) return;

      const duration = 1100;
      const start = performance.now();
      const hadComma = match[1].includes(",");

      const step = (now) => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = Math.round(target * eased);
        el.textContent = (hadComma ? current.toLocaleString("en-IN") : current) + match[2];
        if (progress < 1) {
          requestAnimationFrame(step);
        } else {
          el.textContent = raw;
        }
      };
      requestAnimationFrame(step);
    };

    const obs = new IntersectionObserver(
      (entries, o) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            animateValue(e.target);
            o.unobserve(e.target);
          }
        });
      },
      { threshold: 0.3 }
    );
    statNumbers.forEach((el) => obs.observe(el));
  };
  initCounters();

  // 7. Interactive 3D Card Tilt & Cyan Spotlight Tracking (Desktop hover only)
  window.initInteractiveTiltCards = () => {
    if (!supportsHoverTilt) return;
    const cards = document.querySelectorAll(".custom-machine-card, .service-card");
    cards.forEach((card) => {
      if (card.dataset.tiltBound) return;
      card.dataset.tiltBound = "1";

      card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        const px = ((e.clientX - rect.left) / rect.width) * 100;
        const py = ((e.clientY - rect.top) / rect.height) * 100;
        const rx = ((e.clientY - rect.top) / rect.height - 0.5) * -4.5;
        const ry = ((e.clientX - rect.left) / rect.width - 0.5) * 4.5;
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

  // 8. Quick Problem Assist (Privacy-First In-Memory Photo Preview & WhatsApp / Web Share API)
  const initQuickProblemAssist = () => {
    const qpaForm = document.getElementById("quickAssistForm");
    if (!qpaForm) return;

    const cameraInput = document.getElementById("qpa-camera");
    const photoInput = document.getElementById("qpa-photo");
    const cameraBtn = document.getElementById("qpa-btn-camera");
    const galleryBtn = document.getElementById("qpa-btn-gallery");
    const uploadZone = document.getElementById("qpa-upload-zone");
    const previewBox = document.getElementById("qpa-preview-box");
    const previewImg = document.getElementById("qpa-preview-img");
    const filenameEl = document.getElementById("qpa-preview-filename");
    const shareNowBtn = document.getElementById("qpa-btn-share-now");
    const directWaBtn = document.getElementById("qpa-btn-direct-wa");
    const retakeBtn = document.getElementById("qpa-btn-retake");
    const replaceBtn = document.getElementById("qpa-btn-replace");
    const removeBtn = document.getElementById("qpa-btn-remove");
    const alertBox = document.getElementById("qpa-alert");

    // Held ONLY in volatile JS closure memory; never persisted anywhere
    let selectedPhotoFile = null;
    let tempObjectUrl = null;
    const MAX_FILE_BYTES = 10 * 1024 * 1024; // 10 MB
    const ALLOWED_TYPES = ["image/jpeg", "image/jpg", "image/png", "image/webp"];
    const ALLOWED_EXT = /\.(jpe?g|png|webp)$/i;

    const escapeHtml = (str) =>
      String(str || "").replace(/[&<>"']/g, (ch) => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
      }[ch]));

    const normalizeShareFile = (file) => {
      if (!file) return null;
      let mime = (file.type || "").toLowerCase();
      if (!mime || mime === "image/jpg") {
        if (/\.png$/i.test(file.name)) mime = "image/png";
        else if (/\.webp$/i.test(file.name)) mime = "image/webp";
        else mime = "image/jpeg";
      }
      let safeName = file.name && file.name.trim() ? file.name.trim() : "purifier-problem.jpg";
      if (!ALLOWED_EXT.test(safeName)) {
        const ext = mime === "image/png" ? ".png" : mime === "image/webp" ? ".webp" : ".jpg";
        safeName = `${safeName}${ext}`;
      }
      if (file.type === mime && file.name === safeName) return file;
      try {
        return new File([file], safeName, { type: mime, lastModified: file.lastModified || Date.now() });
      } catch (err) {
        return file;
      }
    };

    const showQpaAlert = (type, htmlMsg) => {
      if (!alertBox) return;
      alertBox.className = `qpa-alert ${type}`;
      alertBox.innerHTML = htmlMsg;
    };

    const clearQpaAlert = () => {
      if (!alertBox) return;
      alertBox.className = "qpa-alert";
      alertBox.innerHTML = "";
    };

    const clearPhotoMemory = () => {
      if (tempObjectUrl) {
        URL.revokeObjectURL(tempObjectUrl);
        tempObjectUrl = null;
      }
      selectedPhotoFile = null;
      if (cameraInput) cameraInput.value = "";
      if (photoInput) photoInput.value = "";
      if (previewImg) previewImg.removeAttribute("src");
      if (previewBox) previewBox.classList.remove("active");
    };

    const handlePhotoSelected = (file) => {
      clearQpaAlert();
      if (!file) return;

      const validType = (file.type && ALLOWED_TYPES.includes(file.type.toLowerCase())) || ALLOWED_EXT.test(file.name);
      if (!validType) {
        clearPhotoMemory();
        showQpaAlert("error", "Unsupported file format. Please choose a <strong>JPG, JPEG, PNG, or WEBP</strong> image.");
        return;
      }

      if (file.size > MAX_FILE_BYTES) {
        clearPhotoMemory();
        showQpaAlert("error", "The selected image exceeds <strong>10 MB</strong>. Please select a smaller photo.");
        return;
      }

      const preparedFile = normalizeShareFile(file);
      if (tempObjectUrl) URL.revokeObjectURL(tempObjectUrl);
      selectedPhotoFile = preparedFile;
      tempObjectUrl = URL.createObjectURL(preparedFile);

      if (previewImg) previewImg.src = tempObjectUrl;
      if (filenameEl) filenameEl.textContent = preparedFile.name;
      if (previewBox) previewBox.classList.add("active");
    };

    const triggerFileDownload = (file) => {
      if (!file) return;
      const dlUrl = URL.createObjectURL(file);
      const a = document.createElement("a");
      a.href = dlUrl;
      a.download = file.name || "purifier-problem.jpg";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(() => URL.revokeObjectURL(dlUrl), 1500);
    };

    // Reset input value before native label activation so retaking/re-selecting always fires change
    if (cameraBtn && cameraInput) {
      cameraBtn.addEventListener("click", () => {
        cameraInput.value = "";
      });
    }
    if (retakeBtn && cameraInput) {
      retakeBtn.addEventListener("click", () => {
        cameraInput.value = "";
      });
    }
    if (galleryBtn && photoInput) {
      galleryBtn.addEventListener("click", () => {
        photoInput.value = "";
      });
    }
    if (replaceBtn && photoInput) {
      replaceBtn.addEventListener("click", () => {
        photoInput.value = "";
      });
    }

    if (cameraInput) {
      cameraInput.addEventListener("change", (e) => {
        if (e.target.files && e.target.files[0]) {
          handlePhotoSelected(e.target.files[0]);
        }
      });
    }

    if (photoInput) {
      photoInput.addEventListener("change", (e) => {
        if (e.target.files && e.target.files[0]) {
          handlePhotoSelected(e.target.files[0]);
        }
      });
    }

    if (uploadZone) {
      uploadZone.addEventListener("dragover", (e) => {
        e.preventDefault();
        uploadZone.classList.add("dragover");
      });
      uploadZone.addEventListener("dragleave", () => uploadZone.classList.remove("dragover"));
      uploadZone.addEventListener("drop", (e) => {
        e.preventDefault();
        uploadZone.classList.remove("dragover");
        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
          handlePhotoSelected(e.dataTransfer.files[0]);
        }
      });
    }

    if (removeBtn) {
      removeBtn.addEventListener("click", () => {
        clearPhotoMemory();
        clearQpaAlert();
      });
    }

    window.addEventListener("pagehide", clearPhotoMemory);

    const bindAlertActionButtons = (photoFileRef) => {
      document.getElementById("qpa-btn-download-photo")?.addEventListener("click", () => {
        triggerFileDownload(photoFileRef);
      });
      document.getElementById("qpa-btn-copy-num")?.addEventListener("click", async (evt) => {
        try {
          await navigator.clipboard?.writeText("8838055968");
          evt.currentTarget.textContent = "Copied 8838055968";
        } catch (err) {}
      });
      document.getElementById("qpa-btn-clear-after")?.addEventListener("click", () => {
        clearPhotoMemory();
        clearQpaAlert();
        qpaForm.reset();
      });
    };

    const showManualFallbackAlert = (photoFileRef, whatsappUrl, autoDownloaded = false) => {
      const safeName = escapeHtml(photoFileRef.name || "purifier-problem.jpg");
      const leadNote = autoDownloaded
        ? `Your photo (<strong>${safeName}</strong>) was downloaded and WhatsApp (<strong>+91 88380 55968</strong>) opened with your details — please attach the downloaded image inside the WhatsApp chat.`
        : `WhatsApp click-to-chat links cannot attach a local image file automatically. We opened WhatsApp (<strong>+91 88380 55968</strong>) with your details prefilled — download your photo below and attach it manually in WhatsApp.`;

      showQpaAlert(
        "info",
        `<div>${leadNote}</div>` +
        `<div style="display:flex; flex-wrap:wrap; gap:0.5rem; margin-top:0.65rem;">` +
        `<button type="button" id="qpa-btn-download-photo" class="btn btn-primary btn-sm">&#11015;&#65039; Download Photo (${safeName})</button>` +
        `<a href="${whatsappUrl}" target="_blank" rel="noopener" class="btn btn-secondary btn-sm">&#128172; Open +91 88380 55968 Chat</a>` +
        `<button type="button" id="qpa-btn-copy-num" class="btn btn-secondary btn-sm">&#128203; Copy 8838055968</button>` +
        `<button type="button" id="qpa-btn-clear-after" class="btn btn-secondary btn-sm">Clear Photo</button>` +
        `</div>`
      );
      bindAlertActionButtons(photoFileRef);
    };

    const readFormFields = () => ({
      name: document.getElementById("qpa-name")?.value.trim() || "",
      phone: document.getElementById("qpa-phone")?.value.trim() || "",
      machine: document.getElementById("qpa-machine")?.value || "Domestic RO Purifier",
      problem: document.getElementById("qpa-problem")?.value || "Other Problem",
      desc: document.getElementById("qpa-desc")?.value.trim() || ""
    });

    const buildMessageText = ({ name, phone, machine, problem, desc }) =>
      `QUICK PROBLEM ASSIST REQUEST\n\n` +
      `Customer Name: ${name || "Not provided"}\n` +
      `Mobile Number: ${phone || "Not provided"}\n` +
      `Machine Type: ${machine}\n` +
      `Problem: ${problem}\n` +
      `Description: ${desc || "Not specified"}`;

    const sharePhotoOrFallback = async (photoFileRef, messageText, whatsappUrl, resetFormOnSuccess) => {
      const shareData = {
        title: "VARUN AQUA TECH - Quick Problem Assist",
        text: messageText,
        files: [photoFileRef]
      };

      const canNativeFileShare =
        typeof navigator.share === "function" &&
        typeof navigator.canShare === "function" &&
        (() => {
          try {
            return navigator.canShare({ files: [photoFileRef] });
          } catch (err) {
            return false;
          }
        })();

      if (canNativeFileShare) {
        try {
          // Invoke Web Share API directly inside the click/submit gesture so actual photo + text share together
          await navigator.share(shareData);
          showQpaAlert(
            "info",
            `<div>&#10003; Share completed with your captured photo and request details! In WhatsApp, send to <strong>VARUN AQUA TECH (+91 88380 55968)</strong>.</div>` +
            `<div style="display:flex; flex-wrap:wrap; gap:0.5rem; margin-top:0.65rem;">` +
            `<a href="${whatsappUrl}" target="_blank" rel="noopener" class="btn btn-secondary btn-sm">&#128172; Open +91 88380 55968 Chat</a>` +
            `<button type="button" id="qpa-btn-copy-num" class="btn btn-secondary btn-sm">&#128203; Copy 8838055968</button>` +
            `</div>`
          );
          bindAlertActionButtons(photoFileRef);
          clearPhotoMemory();
          if (resetFormOnSuccess) qpaForm.reset();
          return;
        } catch (err) {
          if (err && err.name === "AbortError") {
            const safeName = escapeHtml(photoFileRef.name || "purifier-problem.jpg");
            showQpaAlert(
              "info",
              `<div>Share cancelled. Your captured photo (<strong>${safeName}</strong>) is preserved above — tap <strong>1-Click Share Photo</strong> to try again, or open <strong>+91 88380 55968</strong> directly below.</div>` +
              `<div style="display:flex; flex-wrap:wrap; gap:0.5rem; margin-top:0.65rem;">` +
              `<button type="button" id="qpa-btn-download-photo" class="btn btn-secondary btn-sm">&#11015;&#65039; Download Photo</button>` +
              `<a href="${whatsappUrl}" target="_blank" rel="noopener" class="btn btn-secondary btn-sm">&#128172; Open +91 88380 55968 Chat</a>` +
              `<button type="button" id="qpa-btn-copy-num" class="btn btn-secondary btn-sm">&#128203; Copy 8838055968</button>` +
              `<button type="button" id="qpa-btn-clear-after" class="btn btn-secondary btn-sm">Clear Photo</button>` +
              `</div>`
            );
            bindAlertActionButtons(photoFileRef);
            return;
          }
          // Non-abort share error -> fall through cleanly to fallback
        }
      }

      // Fallback on browsers without file share (e.g. desktop): download photo & open +91 88380 55968 directly
      triggerFileDownload(photoFileRef);
      window.open(whatsappUrl, "_blank", "noopener");
      showManualFallbackAlert(photoFileRef, whatsappUrl, true);
    };

    if (shareNowBtn) {
      shareNowBtn.addEventListener("click", async () => {
        clearQpaAlert();
        if (!selectedPhotoFile) {
          showQpaAlert("error", "Please take or choose a photo first.");
          return;
        }
        const fields = readFormFields();
        const messageText = buildMessageText(fields);
        const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(messageText)}`;
        await sharePhotoOrFallback(selectedPhotoFile, messageText, whatsappUrl, false);
      });
    }

    if (directWaBtn) {
      directWaBtn.addEventListener("click", () => {
        clearQpaAlert();
        const fields = readFormFields();
        const messageText = buildMessageText(fields);
        const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(messageText)}`;
        if (selectedPhotoFile) {
          triggerFileDownload(selectedPhotoFile);
          window.open(whatsappUrl, "_blank", "noopener");
          showManualFallbackAlert(selectedPhotoFile, whatsappUrl, true);
          return;
        }
        window.open(whatsappUrl, "_blank", "noopener");
      });
    }

    qpaForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      clearQpaAlert();

      const fields = readFormFields();

      if (!fields.name) {
        showQpaAlert("error", "Please enter your <strong>Customer Name</strong>.");
        document.getElementById("qpa-name")?.focus();
        return;
      }

      const digitsOnly = fields.phone.replace(/\D/g, "");
      if (digitsOnly.length < 10) {
        showQpaAlert("error", "Please enter a valid <strong>10-digit Mobile Number</strong>.");
        document.getElementById("qpa-phone")?.focus();
        return;
      }

      const messageText = buildMessageText(fields);
      const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(messageText)}`;

      if (selectedPhotoFile) {
        await sharePhotoOrFallback(selectedPhotoFile, messageText, whatsappUrl, true);
        return;
      }

      // No photo attached: open WhatsApp directly with prefilled details
      window.open(whatsappUrl, "_blank", "noopener");
      showQpaAlert("info", "&#10003; WhatsApp chat <strong>+91 88380 55968</strong> opened directly with your Quick Problem Assist details.");
      qpaForm.reset();
    });
  };
  initQuickProblemAssist();

  // 9. Gallery Lightbox Modal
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
          <h3 id="vat-lightbox-title" style="color: var(--color-white); margin-bottom: 0.3rem;"></h3>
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

  // 10. Trouble Cards (Used on Service Subpages)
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
      if (formSection) formSection.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });

  // 11. FAQ Accordion Toggle
  const faqItems = document.querySelectorAll(".faq-item");
  faqItems.forEach((item) => {
    const question = item.querySelector(".faq-question");
    if (question) {
      question.addEventListener("click", () => {
        const isActive = item.classList.contains("active");
        faqItems.forEach((i) => i.classList.remove("active"));
        if (!isActive) item.classList.add("active");
      });
    }
  });

  // 12. Standard Contact Lead Form Submission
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
      const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;

      if (formSuccess) {
        formSuccess.style.display = "block";
        formSuccess.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }

      window.open(whatsappUrl, "_blank", "noopener");
      leadForm.reset();
    });
  }
});
