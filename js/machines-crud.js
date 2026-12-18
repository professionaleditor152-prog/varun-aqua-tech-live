/**
 * VARUN AQUA TECH - Custom Machines E-Commerce Catalog & Shopping Cart System
 * Founder & Proprietor: Selvam .V
 * Direct WhatsApp: +91 88380 55968
 */

const DEFAULT_MACHINES = [
  {
    id: "cm-1791305258309",
    name: "PUROFLO",
    saleTitle: "Special Sale Edition • Custom Built",
    category: "Domestic",
    price: 11999,
    mrp: 16999,
    rating: 4.9,
    reviewCount: 1,
    capacity: "15 LPH (12L Tank)",
    stages: "8-Stage RO + UV + Alkaline + Active Copper",
    idealFor: "Dharmapuri Borewell / Overhead Tank (Up to 2500 TDS)",
    warranty: "1 Year Comprehensive Onsite Warranty",
    badge: "Festive Offer • Free Installation",
    freeDelivery: true,
    freeInstall: true,
    image: "assets/uploads/5_20261006_222950.png",
    description: "Custom-assembled by Selvam .V with high-grade booster pump and genuine high-rejection TFC membrane."
  },
  {
    id: "cm-domestic-alkaline",
    name: "Varun Pro Alkaline Copper RO Purifier",
    saleTitle: "Dharmapuri High-TDS Borewell Special • 8-Stage Mineralizer",
    category: "Domestic",
    price: 11999,
    mrp: 16999,
    rating: 4.9,
    reviewCount: 142,
    capacity: "15 LPH (12L Tank)",
    stages: "8-Stage RO + UV + UF + Alkaline + Active Copper",
    idealFor: "Borewell, Well & Kaveri Water (Up to 2500 TDS)",
    warranty: "1 Year Comprehensive Onsite Warranty",
    badge: "Bestseller • 29% OFF",
    freeDelivery: true,
    freeInstall: true,
    image: "assets/uploads/ChatGPT_Image_Oct_4__2026__09_32_18_AM_20261006_222914.png",
    description: "Specially engineered for Dharmapuri groundwater with 80 GPD high-rejection TFC membrane and natural mineral cartridge for sweet, alkaline water (pH 7.5 - 8.5)."
  },
  {
    id: "cm-bluetech-commercial",
    name: "BlueTech Smart Commercial RO Unit (50 LPH)",
    saleTitle: "Heavy-Duty Continuous Flow • Dual Pressure Gauge Cabinet",
    category: "Commercial",
    price: 24500,
    mrp: 32000,
    rating: 4.9,
    reviewCount: 88,
    capacity: "50 Litres/Hour Flow Rate",
    stages: "5-Stage High-Flow Commercial Filtration",
    idealFor: "Offices, Clinics, Schools, Bakeries & Commercial Kitchens",
    warranty: "1 Year Onsite Commercial Warranty",
    badge: "Commercial Grade • 23% OFF",
    freeDelivery: true,
    freeInstall: true,
    image: "assets/bluetech-smart.jpg",
    description: "Commercial 50 LPH water purification cabinet with dual pressure meters, high-pressure diaphragm pump, and wall/tabletop mounting frame for high daily consumption."
  },
  {
    id: "cm-countertop-dispenser",
    name: "Varun Touch Countertop Instant RO Dispenser",
    saleTitle: "Smart Modular Kitchen Edition • Touch Dispense",
    category: "Domestic",
    price: 14499,
    mrp: 19999,
    rating: 4.8,
    reviewCount: 64,
    capacity: "15 LPH Instant Flow",
    stages: "6-Stage Mineral RO + UV-C LED + Carbon Block",
    idealFor: "Modern Modular Kitchens, Dining Counters & Apartments",
    warranty: "1 Year Onsite Warranty + 2 Free PM Services",
    badge: "Instant Touch • 28% OFF",
    freeDelivery: true,
    freeInstall: true,
    image: "assets/premium-ro-dispenser.jpg",
    description: "Sleek tabletop water purifier with digital LED indicator, child lock dispense, instant pure water flow, and zero wall drilling required."
  },
  {
    id: "cm-industrial-plant",
    name: "Varun Heavy-Duty Skid RO Plant (250 LPH)",
    saleTitle: "Full 304 Stainless Steel Skid • Automated Backwash",
    category: "Industrial",
    price: 68000,
    mrp: 85000,
    rating: 5.0,
    reviewCount: 35,
    capacity: "250 to 500 LPH (Expandable)",
    stages: "FRP Sand & Carbon Media + 4040 TFC Membrane + CRI Pump",
    idealFor: "Hospitals, Hostels, Manufacturing Units & Commercial Buildings",
    warranty: "1 Year Comprehensive Industrial Warranty",
    badge: "SS 304 Skid • 20% OFF",
    freeDelivery: true,
    freeInstall: true,
    image: "assets/commercial-plant.jpg",
    description: "Custom fabricated by Selvam .V on 304 stainless steel frame with digital flow meters, automated multiport valves, high pressure pump, and low pressure safety cut-off."
  },
  {
    id: "cm-undersink-system",
    name: "Varun Compact Under-Sink Mineral RO System",
    saleTitle: "Hidden Under-Counter Design • Designer Gooseneck Faucet",
    category: "Domestic",
    price: 13200,
    mrp: 17500,
    rating: 4.8,
    reviewCount: 52,
    capacity: "15 LPH (8L Hydrostatic Tank)",
    stages: "7-Stage RO + Mineralizer + Post-Carbon",
    idealFor: "Island Kitchens, Quartz Countertops & Modular Cabinets",
    warranty: "1 Year Comprehensive Onsite Warranty",
    badge: "Concealed Fit • 25% OFF",
    freeDelivery: true,
    freeInstall: true,
    image: "assets/benchtop-filtration.jpg",
    description: "Concealed under-counter filtration system that keeps kitchen platforms 100% clean, delivering pure mineral water through a sleek chrome gooseneck faucet."
  },
  {
    id: "cm-black-bronze-alkaline",
    name: "Varun Black Bronze Digital Alkaline RO Purifier",
    saleTitle: "Luxury Dark Glass Cabinet • Tri-Temp & Pure Dispense",
    category: "Domestic",
    price: 15499,
    mrp: 20999,
    rating: 4.9,
    reviewCount: 41,
    capacity: "18 LPH (10L Stainless Tank)",
    stages: "9-Stage RO + UV + Alkaline + Active Copper",
    idealFor: "Modern Villas, Modular Kitchens & Borewell Supply (Up to 2500 TDS)",
    warranty: "1 Year Comprehensive Onsite Warranty",
    badge: "Luxury Series • 26% OFF",
    freeDelivery: true,
    freeInstall: true,
    image: "assets/varun-alkaline-hot-black.jpg",
    description: "Matte-black and bronze flagship domestic purifier featuring digital filter telemetry, multi-tap dispensing, and food-grade mineral enhancement."
  },
  {
    id: "cm-ss-25lph-cooler",
    name: "Varun SS-304 25 LPH Commercial RO Dispenser",
    saleTitle: "Compact Stainless Body • Digital Control Panel",
    category: "Commercial",
    price: 18500,
    mrp: 24000,
    rating: 4.9,
    reviewCount: 47,
    capacity: "25 Litres/Hour Continuous Flow",
    stages: "6-Stage Commercial RO + UV + Heavy Carbon Block",
    idealFor: "Showrooms, Boutiques, Dental Clinics, Tuitions & Offices",
    warranty: "1 Year Onsite Commercial Warranty",
    badge: "SS Body • 23% OFF",
    freeDelivery: true,
    freeInstall: true,
    image: "assets/varun-ss-25lph-cooler.jpg",
    description: "Compact brushed stainless-steel 25 LPH purifier built for daily commercial footfall with heavy-duty booster pump and digital TDS monitoring."
  },
  {
    id: "cm-commercial-100lph",
    name: "Varun Aqua Pro 100 LPH Commercial RO Plant",
    saleTitle: "Dual Digital Meter Cabinet • Triple Pre-Filter Window",
    category: "Commercial",
    price: 38000,
    mrp: 48000,
    rating: 4.9,
    reviewCount: 29,
    capacity: "100 Litres/Hour Heavy Flow",
    stages: "7-Stage Dual Membrane + 20-Inch Jumbo Pre-Filters",
    idealFor: "Hotels, Messes, Bakeries, Tea Shops & High-Footfall Offices",
    warranty: "1 Year Comprehensive Commercial Warranty",
    badge: "Hotel Choice • 21% OFF",
    freeDelivery: true,
    freeInstall: true,
    image: "assets/varun-commercial-100lph.jpg",
    description: "Enclosed stainless steel 100 LPH commercial RO cabinet featuring twin digital TDS displays, visible triple jumbo housings, and lockable service panel."
  },
  {
    id: "cm-industrial-1000lph",
    name: "Varun Industrial SS-304 1000 LPH RO Plant",
    saleTitle: "Turnkey Stainless Steel Skid • Dual Vessel & Control Panel",
    category: "Industrial",
    price: 145000,
    mrp: 185000,
    rating: 5.0,
    reviewCount: 19,
    capacity: "1000 Litres/Hour Industrial Flow",
    stages: "Dual SS Sand & Carbon Vessels + 8040 Membranes + Vertical SS Pump",
    idealFor: "Factories, Colleges, Wedding Halls, Packaged Water & Apartments",
    warranty: "1 Year Turnkey Industrial Onsite Warranty",
    badge: "Turnkey 1000 LPH • 22% OFF",
    freeDelivery: true,
    freeInstall: true,
    image: "assets/reverse-osmosis-system.jpg",
    description: "High-output 1000 LPH stainless-steel RO plant engineered for continuous industrial operation with automated pressure switches, flow rotameters, and vertical multistage pumps."
  }
];

const PRESET_IMAGES = [
  { label: "Varun Black Bronze Digital RO", path: "assets/varun-alkaline-hot-black.jpg" },
  { label: "SS-304 25 LPH Commercial RO", path: "assets/varun-ss-25lph-cooler.jpg" },
  { label: "Aqua Pro 100 LPH Commercial RO", path: "assets/varun-commercial-100lph.jpg" },
  { label: "Domestic Alkaline RO (Wall-Mounted)", path: "assets/bele-water-purifier.jpg" },
  { label: "Commercial 50 LPH Purifier Cabinet", path: "assets/bluetech-smart.jpg" },
  { label: "Smart Countertop RO Dispenser", path: "assets/premium-ro-dispenser.jpg" },
  { label: "Commercial RO Plant (50-5000 LPH)", path: "assets/commercial-plant.jpg" },
  { label: "Compact Under-Sink Filtration Unit", path: "assets/benchtop-filtration.jpg" },
  { label: "Genuine Spare Parts & Assembly Kits", path: "assets/ro-spare-parts.jpg" },
  { label: "Heavy-Duty Multi-Stage Skid RO", path: "assets/reverse-osmosis-system.jpg" },
  { label: "Water Quality Testing & TDS Meter", path: "assets/water-tds-testing.jpg" },
  { label: "Showroom & Customer Experience Center", path: "assets/storefront-showroom.jpg" },
  { label: "RO Technician Doorstep Service & Filters", path: "assets/ro-service-technician-filters.jpg" },
  { label: "Filter Cartridges & RO Membrane Pack", path: "assets/service-filters.jpg" },
  { label: "RO Booster Pump & Electronics Repair", path: "assets/service-repair.jpg" },
  { label: "Doorstep Wall Mounting Installation", path: "assets/service-installation.jpg" },
  { label: "Kitchen Counter Tap Installation", path: "assets/modern-kitchen-tap.jpg" }
];

const WHATSAPP_PHONE = "918838055968";

class MachineManager {
  constructor() {
    this.machines = [];
    this.cart = [];
    this.currentFilter = "All";
    this.searchQuery = "";
    this.assetPrefix = this.detectAssetPrefix();
    this.activeTab = "upload";
    this.blobUrlCache = new Map();
    this.init();
  }

  detectAssetPrefix() {
    const path = window.location.pathname;
    const cleanPath = path.replace(/^\/|\/$/g, "");
    if (!cleanPath || cleanPath === "index.html") {
      return "";
    }
    if (cleanPath.includes("/") || cleanPath.startsWith("custom-machines") || cleanPath.startsWith("about") || cleanPath.startsWith("ro-") || cleanPath.startsWith("contact") || cleanPath.startsWith("dharmapuri") || cleanPath.startsWith("commercial-ro")) {
      return "../";
    }
    return "";
  }

  resolveImagePath(imgPath) {
    if (!imgPath) return this.assetPrefix + "assets/bele-water-purifier.jpg";
    if (imgPath.startsWith("data:")) {
      if (this.blobUrlCache.has(imgPath)) {
        return this.blobUrlCache.get(imgPath);
      }
      try {
        const commaIdx = imgPath.indexOf(",");
        if (commaIdx !== -1) {
          const header = imgPath.slice(0, commaIdx);
          const mimeMatch = header.match(/data:([^;]+)/);
          const mime = mimeMatch ? mimeMatch[1] : "image/jpeg";
          const b64 = imgPath.slice(commaIdx + 1);
          const bin = atob(b64);
          const bytes = new Uint8Array(bin.length);
          for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
          const blobUrl = URL.createObjectURL(new Blob([bytes], { type: mime }));
          this.blobUrlCache.set(imgPath, blobUrl);
          return blobUrl;
        }
      } catch (e) {}
      return imgPath;
    }
    if (imgPath.startsWith("http://") || imgPath.startsWith("https://") || imgPath.startsWith("blob:")) {
      return imgPath;
    }
    const clean = imgPath.replace(/^(\.\.\/|\.\/)/, "");
    return this.assetPrefix + clean;
  }

  renderResponsivePicture(imgPath, opts = {}) {
    const resolved = this.resolveImagePath(imgPath);
    const alt = opts.alt || "VARUN AQUA TECH RO Water Purifier";
    const clsAttr = opts.className ? ` class="${opts.className}"` : "";
    const widthAttr = opts.width ? ` width="${opts.width}"` : "";
    const heightAttr = opts.height ? ` height="${opts.height}"` : "";
    const loadingAttr = ` loading="${opts.loading || "lazy"}"`;
    const fetchAttr = opts.fetchpriority ? ` fetchpriority="${opts.fetchpriority}"` : "";
    const decodingAttr = ` decoding="${opts.decoding || "async"}"`;
    const fallbackImg = this.resolveImagePath("assets/bele-water-purifier.jpg");
    const onerrorAttr = ` onerror="this.onerror=null;this.src='${fallbackImg}';"`;

    const isLocalRaster = /^(assets\/|\.\.\/assets\/)/.test(resolved) && !/\.svg(\?|$)/i.test(resolved);
    if (!isLocalRaster) {
      return `<img src="${resolved}" alt="${alt}"${clsAttr}${widthAttr}${heightAttr}${loadingAttr}${fetchAttr}${decodingAttr}${onerrorAttr}>`;
    }

    const baseNoQuery = resolved.split("?")[0];
    const dotIdx = baseNoQuery.lastIndexOf(".");
    if (dotIdx === -1) {
      return `<img src="${resolved}" alt="${alt}"${clsAttr}${widthAttr}${heightAttr}${loadingAttr}${fetchAttr}${decodingAttr}${onerrorAttr}>`;
    }
    const stem = baseNoQuery.slice(0, dotIdx);
    const fileName = stem.slice(stem.lastIndexOf("/") + 1);
    const singleSizeSet = new Set([
      "founder-selvam",
      "logo",
      "varun-alkaline-hot-black",
      "varun-commercial-100lph",
      "varun-ss-25lph-cooler"
    ]);
    const isBanner760 = fileName === "hero-desktop" || fileName.startsWith("newyear-2027-");
    const smallW = singleSizeSet.has(fileName) ? 0 : (isBanner760 ? 760 : 480);
    const fullW = isBanner760 ? (fileName === "hero-desktop" ? 1024 : 1280) : 960;
    const sizes = opts.sizes || (smallW ? `(max-width: 640px) ${smallW}px, ${fullW}px` : "");

    const avifSrcset = smallW ? `${stem}-${smallW}.avif ${smallW}w, ${stem}.avif ${fullW}w` : `${stem}.avif`;
    const webpSrcset = smallW ? `${stem}-${smallW}.webp ${smallW}w, ${stem}.webp ${fullW}w` : `${stem}.webp`;
    const sizesAttr = sizes ? ` sizes="${sizes}"` : "";

    return `<picture><source type="image/avif" srcset="${avifSrcset}"${sizesAttr}><source type="image/webp" srcset="${webpSrcset}"${sizesAttr}><img src="${resolved}" alt="${alt}"${clsAttr}${widthAttr}${heightAttr}${loadingAttr}${fetchAttr}${decodingAttr}${onerrorAttr}></picture>`;
  }

  async init() {
    this.loadCart();
    await this.loadMachines();
    this.renderCatalog();
    this.setupEventListeners();
    this.renderPresetGrid();
    this.updateCartUI();
  }

  applyPromoBanner(promoState) {
    const section = document.getElementById("promo-banner-section");
    const slidesWrap = document.getElementById("promo-slides");
    if (!section || !slidesWrap) return;

    if (this.promoTimer) {
      clearInterval(this.promoTimer);
      this.promoTimer = null;
    }

    const defaults = [
      "assets/newyear-2027-desktop.jpg",
      "assets/newyear-2027-mobile.jpg",
      "assets/newyear-2027-slide3.jpg",
      "assets/newyear-2027-slide4.jpg"
    ];

    const hasMeta = promoState && promoState.meta && typeof promoState.meta === "object";
    const enabled = hasMeta ? promoState.meta.enabled !== false : true;
    const isDesktop = window.innerWidth >= 901;

    // Resolve all 4 slots (preserving empty removed slots cleanly once Admin saves custom config)
    const resolved = [1, 2, 3, 4].map((slotIdx, idx) => {
      const slotVal = promoState && promoState.slots && promoState.slots[slotIdx];
      if (slotVal !== undefined) {
        const raw = String(slotVal || "").trim();
        return raw ? this.resolveImagePath(raw) : "";
      }
      if (hasMeta && slotIdx === 1 && promoState.meta.desktopImage !== undefined) {
        const raw = String(promoState.meta.desktopImage || "").trim();
        return raw ? this.resolveImagePath(raw) : "";
      }
      if (hasMeta && slotIdx === 2 && promoState.meta.mobileImage !== undefined) {
        const raw = String(promoState.meta.mobileImage || "").trim();
        return raw ? this.resolveImagePath(raw) : "";
      }
      return this.resolveImagePath(defaults[idx]);
    });

    // Prioritize Slot 1 first on Desktop, Slot 2 first on Mobile
    const ordered = isDesktop
      ? [resolved[0], resolved[2], resolved[3], resolved[1]]
      : [resolved[1], resolved[2], resolved[3], resolved[0]];
    const activeImages = ordered.filter(Boolean);

    if (!enabled || activeImages.length === 0) {
      section.style.display = "none";
      return;
    }

    section.style.display = "block";
    const defaultOrdered = isDesktop
      ? [defaults[0], defaults[2], defaults[3], defaults[1]].map(p => this.resolveImagePath(p))
      : [defaults[1], defaults[2], defaults[3], defaults[0]].map(p => this.resolveImagePath(p));
    const matchesStaticDefault =
      activeImages.length === defaultOrdered.length &&
      activeImages.every((src, i) => src === defaultOrdered[i]);

    // Preserve static SSR <picture> markup when defaults are active to avoid duplicate downloads & repaint
    if (!matchesStaticDefault) {
      slidesWrap.innerHTML = activeImages.map((src, idx) => `
        <div class="promo-slide${idx === 0 ? " is-active" : ""}">
          ${this.renderResponsivePicture(src, {
            alt: `VARUN AQUA TECH New Year 2027 Promotional Banner ${idx + 1}`,
            className: "promo-slide-img",
            width: 1280,
            height: 222,
            sizes: "(max-width: 900px) 94vw, 1240px",
            loading: idx === 0 ? "eager" : "lazy",
            fetchpriority: idx === 0 ? "high" : "",
            decoding: "async"
          })}
        </div>
      `).join("");
    }

    const slides = slidesWrap.querySelectorAll(".promo-slide");
    const prefersReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!prefersReduced && slides.length > 1) {
      let current = 0;
      this.promoTimer = setInterval(() => {
        slides[current].classList.remove("is-active");
        current = (current + 1) % slides.length;
        slides[current].classList.add("is-active");
      }, 3800);
    }
  }

  decodeFirestoreValue(val) {
    if (!val || typeof val !== "object") return val;
    if ("stringValue" in val) return val.stringValue;
    if ("booleanValue" in val) return val.booleanValue;
    if ("integerValue" in val) return Number(val.integerValue);
    if ("doubleValue" in val) return Number(val.doubleValue);
    if ("timestampValue" in val) return val.timestampValue;
    if ("nullValue" in val) return null;
    if ("arrayValue" in val) return (val.arrayValue.values || []).map(v => this.decodeFirestoreValue(v));
    if ("mapValue" in val) {
      const obj = {};
      for (const [k, v] of Object.entries(val.mapValue.fields || {})) {
        obj[k] = this.decodeFirestoreValue(v);
      }
      return obj;
    }
    return undefined;
  }

  async fetchFirestoreDocs(promoState) {
    const rawDocs = [];
    if (window.db) {
      const snapshot = await window.db.collection("products").get();
      snapshot.forEach(doc => rawDocs.push({ id: doc.id, data: doc.data() }));
      return rawDocs;
    }
    const restUrl = "https://firestore.googleapis.com/v1/projects/varun-aqua-tech/databases/(default)/documents/products?pageSize=100";
    const res = await fetch(restUrl, { headers: { Accept: "application/json" } });
    if (!res.ok) throw new Error(`Firestore REST ${res.status}`);
    const json = await res.json();
    for (const doc of (json.documents || [])) {
      const id = doc.name ? doc.name.split("/").pop() : "";
      const data = {};
      for (const [k, v] of Object.entries(doc.fields || {})) {
        data[k] = this.decodeFirestoreValue(v);
      }
      if (id) rawDocs.push({ id, data });
    }
    return rawDocs;
  }

  async loadMachines() {
    let loaded = [];
    const promoState = { meta: null, slots: {} };

    // Retrieve active products & promo config from Cloud Firestore ("products" collection via SDK or lightweight REST API)
    try {
      const docs = await this.fetchFirestoreDocs(promoState);
      if (docs.length > 0) {
        const firestoreProducts = [];
        for (const { id, data: d } of docs) {
          if (id === "__promo_banner_2027__") {
            promoState.meta = d;
            continue;
          }
          const slotMatch = id.match(/^__promo_banner_2027_slot_([1-4])__$/);
          if (slotMatch || d.isPromoBanner === true) {
            const slotNum = slotMatch ? Number(slotMatch[1]) : Number(d.slotIndex);
            if (slotNum >= 1 && slotNum <= 4) {
              promoState.slots[slotNum] = d.image != null ? String(d.image) : "";
            }
            continue;
          }
          if (d.active !== false) {
            const salePrice = Number(d.salePrice != null ? d.salePrice : (d.price != null ? d.price : 11999));
            const origPrice = Number(d.originalPrice != null ? d.originalPrice : (d.mrp != null ? d.mrp : Math.round(salePrice * 1.35)));
            const discountText = d.discount || (origPrice > salePrice ? `${Math.round(((origPrice - salePrice) / origPrice) * 100)}% OFF` : "");

            firestoreProducts.push({
              id,
              name: d.name || "Custom RO Purifier",
              saleTitle: d.saleTitle || "",
              category: d.category || "Domestic",
              price: salePrice,
              salePrice: salePrice,
              mrp: origPrice,
              originalPrice: origPrice,
              discount: discountText,
              badge: d.badge || discountText || "Special Offer",
              rating: d.rating || 4.9,
              reviewCount: d.reviewCount || 1,
              capacity: d.capacity || "15 LPH (12L Tank)",
              stages: d.stages || "8-Stage RO + UV + Alkaline + Active Copper",
              idealFor: d.idealFor || "Dharmapuri Groundwater (Up to 2500 TDS)",
              warranty: d.warranty || "1 Year Comprehensive Onsite Warranty",
              freeDelivery: d.freeDelivery !== false,
              freeInstall: d.freeInstall !== false,
              image: d.image || "assets/bele-water-purifier.jpg",
              description: d.description || "",
              ctaLink: d.ctaLink || d.buyLink || "",
              buyLink: d.ctaLink || d.buyLink || "",
              active: true,
              createdAt: d.createdAt || null
            });
          }
        }
        loaded = firestoreProducts;
      }
    } catch (firestoreErr) {
      console.warn("[Firestore] Could not retrieve products from Firestore:", firestoreErr);
    }

    this.applyPromoBanner(promoState);
    this.machines = loaded;
    try {
      localStorage.removeItem("varun_custom_machines");
    } catch (e) {}
  }

  persistLocalOnly() {
    // Public catalog no longer caches fallback machine lists in localStorage
  }

  async persist() {
    this.persistLocalOnly();
    try {
      await fetch("/api/machines", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(this.machines)
      });
    } catch (e) {
      // Offline fallback
    }
  }

  /* ============================================================
     SHOPPING CART SYSTEM
     ============================================================ */
  loadCart() {
    const saved = localStorage.getItem("varun_cart");
    if (saved) {
      try {
        this.cart = JSON.parse(saved);
      } catch (e) {
        this.cart = [];
      }
    } else {
      this.cart = [];
    }
  }

  persistCart() {
    localStorage.setItem("varun_cart", JSON.stringify(this.cart));
    this.updateCartUI();
  }

  addToCart(machineId) {
    const machine = this.getById(machineId);
    if (!machine) return;

    const existing = this.cart.find(item => item.id === machineId);
    if (existing) {
      existing.qty = (existing.qty || 1) + 1;
    } else {
      this.cart.push({
        id: machine.id,
        name: machine.name,
        price: machine.price || 11999,
        category: machine.category,
        image: machine.image,
        qty: 1
      });
    }

    this.persistCart();
    this.showToast(`🛒 "${machine.name}" added to cart!`);
    this.openCartDrawer();
  }

  removeFromCart(machineId) {
    this.cart = this.cart.filter(item => item.id !== machineId);
    this.persistCart();
  }

  updateCartQty(machineId, delta) {
    const item = this.cart.find(i => i.id === machineId);
    if (!item) return;

    item.qty = (item.qty || 1) + delta;
    if (item.qty <= 0) {
      this.removeFromCart(machineId);
    } else {
      this.persistCart();
    }
  }

  clearCart() {
    this.cart = [];
    this.persistCart();
  }

  getCartCount() {
    return this.cart.reduce((sum, item) => sum + (item.qty || 1), 0);
  }

  getCartTotal() {
    return this.cart.reduce((sum, item) => sum + ((item.price || 0) * (item.qty || 1)), 0);
  }

  updateCartUI() {
    const count = this.getCartCount();
    const total = this.getCartTotal();

    // Floating button badge
    const badge = document.getElementById("cart-badge-count");
    if (badge) badge.innerText = count;

    // Header nav cart count
    const navCount = document.getElementById("nav-cart-count");
    if (navCount) navCount.innerText = count;

    // Header cart badge (Mobile & Desktop Header icon)
    const headerCartBadge = document.getElementById("header-cart-badge");
    if (headerCartBadge) {
      headerCartBadge.innerText = count;
      headerCartBadge.style.display = count > 0 ? "inline-flex" : "none";
    }

    // Sticky Mobile Cart Bar (visible when cart has items)
    const stickyCartBar = document.getElementById("sticky-mobile-cart-bar");
    if (stickyCartBar) {
      if (count > 0) {
        stickyCartBar.style.display = "flex";
        const itemsEl = document.getElementById("sticky-cart-items-text");
        if (itemsEl) itemsEl.innerText = `${count} ${count === 1 ? 'Item' : 'Items'}`;
        const priceEl = document.getElementById("sticky-cart-price-text");
        if (priceEl) priceEl.innerText = `₹${total.toLocaleString('en-IN')}`;
      } else {
        stickyCartBar.style.display = "none";
      }
    }

    // Drawer header count
    const drawerCount = document.getElementById("cart-drawer-count");
    if (drawerCount) drawerCount.innerText = `${count} ${count === 1 ? 'item' : 'items'}`;

    // Subtotal and Total
    const subtotalEl = document.getElementById("cart-subtotal-val");
    if (subtotalEl) subtotalEl.innerText = `₹${total.toLocaleString('en-IN')}`;

    const totalEl = document.getElementById("cart-total-val");
    if (totalEl) totalEl.innerText = `₹${total.toLocaleString('en-IN')}`;

    const checkoutBtn = document.getElementById("btn-checkout-whatsapp");
    if (checkoutBtn) {
      checkoutBtn.innerHTML = `<span>💬</span> Order Cart on WhatsApp (${total > 0 ? '₹' + total.toLocaleString('en-IN') : 'Empty'})`;
      checkoutBtn.disabled = count === 0;
    }

    this.renderCartItems();
  }

  renderCartItems() {
    const container = document.getElementById("cart-items-container");
    if (!container) return;

    if (this.cart.length === 0) {
      container.innerHTML = `
        <div class="cart-empty-state">
          <span class="cart-empty-icon">🛒</span>
          <h4 style="color: var(--color-navy); margin-bottom: 0.35rem; font-size: 1.15rem;">Your Cart is Empty</h4>
          <p style="color: var(--color-text-muted); font-size: 0.88rem; margin-bottom: 1.25rem;">
            Browse our custom-built RO water purifiers and add them to your cart for doorstep delivery in Dharmapuri.
          </p>
          <button class="btn btn-secondary btn-sm" onclick="machineManager.closeCartDrawer()">Browse Machines</button>
        </div>
      `;
      return;
    }

    container.innerHTML = this.cart.map(item => {
      const imgSrc = this.resolveImagePath(item.image);
      const lineTotal = (item.price || 0) * (item.qty || 1);

      return `
        <div class="cart-item">
          <div class="cart-item-thumb">
            ${this.renderResponsivePicture(item.image, {
            alt: item.name,
            width: 80,
            height: 80,
            sizes: "80px",
            loading: "lazy"
          })}
          </div>
          <div class="cart-item-info">
            <h4 class="cart-item-name">${item.name}</h4>
            <div class="cart-item-price">₹${(item.price || 0).toLocaleString('en-IN')}</div>
            <div class="cart-item-qty-row">
              <div class="cart-qty-ctrls">
                <button type="button" class="cart-qty-btn" onclick="machineManager.updateCartQty('${item.id}', -1)">−</button>
                <span class="cart-qty-num">${item.qty || 1}</span>
                <button type="button" class="cart-qty-btn" onclick="machineManager.updateCartQty('${item.id}', 1)">+</button>
              </div>
              <button type="button" class="cart-item-remove-btn" onclick="machineManager.removeFromCart('${item.id}')">Remove</button>
            </div>
          </div>
        </div>
      `;
    }).join("");
  }

  openCartDrawer() {
    const overlay = document.getElementById("cart-drawer-overlay");
    if (overlay) overlay.classList.add("active");
  }

  closeCartDrawer() {
    const overlay = document.getElementById("cart-drawer-overlay");
    if (overlay) overlay.classList.remove("active");
  }

  checkoutCartWhatsApp() {
    if (this.cart.length === 0) {
      alert("Your cart is empty! Please add a custom RO machine first.");
      return;
    }

    const nameInput = document.getElementById("cart-customer-name");
    const areaInput = document.getElementById("cart-customer-area");
    const customerName = nameInput ? nameInput.value.trim() : "";
    const customerArea = areaInput ? areaInput.value.trim() : "";

    const itemsSummary = this.cart.map((item, idx) => {
      const total = (item.price || 0) * (item.qty || 1);
      return `${idx + 1}. *${item.name}* (Qty: ${item.qty}) - ₹${total.toLocaleString('en-IN')}`;
    }).join("\n");

    const grandTotal = this.getCartTotal().toLocaleString('en-IN');

    let text = `🛒 *NEW RO MACHINE ORDER - VARUN AQUA TECH*\n`;
    text += `Founder: Selvam .V | Dharmapuri\n\n`;
    if (customerName) text += `👤 *Customer Name:* ${customerName}\n`;
    if (customerArea) text += `📍 *Delivery Location:* ${customerArea}\n`;
    text += `\n*SELECTED MACHINES:*\n${itemsSummary}\n\n`;
    text += `💰 *Total Amount:* ₹${grandTotal}\n`;
    text += `🚚 *Delivery & Installation:* FREE in Dharmapuri\n`;
    text += `🛡️ *Warranty:* 1 Year Comprehensive Onsite\n\n`;
    text += `Please confirm availability and schedule my doorstep installation!`;

    const url = `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(text)}`;
    window.open(url, "_blank");
  }

  /* ============================================================
     CATALOG & FILTERING
     ============================================================ */
  getFilteredMachines() {
    return this.machines.filter(m => {
      const matchCategory = this.currentFilter === "All" || m.category.toLowerCase() === this.currentFilter.toLowerCase();
      const q = this.searchQuery.toLowerCase().trim();
      const matchSearch = !q || 
        (m.name && m.name.toLowerCase().includes(q)) || 
        (m.saleTitle && m.saleTitle.toLowerCase().includes(q)) ||
        (m.capacity && m.capacity.toLowerCase().includes(q)) || 
        (m.stages && m.stages.toLowerCase().includes(q)) ||
        (m.idealFor && m.idealFor.toLowerCase().includes(q));
      return matchCategory && matchSearch;
    });
  }

  redirectToWhatsApp(machine) {
    if (!machine) return;
    const priceText = machine.price ? `₹${machine.price.toLocaleString('en-IN')}` : "Contact for Best Quote";
    const mrpText = machine.mrp ? ` (MRP: ₹${machine.mrp.toLocaleString('en-IN')})` : "";
    const text = `Hello VARUN AQUA TECH (Founder: Selvam .V),\n\nI would like to order / inquire about this custom-built machine:\n• *Model:* ${machine.name}\n• *Offer Price:* ${priceText}${mrpText}\n• *Category:* ${machine.category} RO\n• *Capacity:* ${machine.capacity}\n• *Filtration Stages:* ${machine.stages}\n• *Ideal For:* ${machine.idealFor}\n• *Warranty:* ${machine.warranty || '1 Year Onsite'}\n\nPlease share availability, payment options, and doorstep delivery schedule in Dharmapuri.`;
    const url = `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(text)}`;
    window.open(url, "_blank");
  }

  shareMachine(machineId) {
    const m = this.getById(machineId);
    if (!m) return;
    const price = m.price || 11999;
    const shareTitle = `${m.name} — VARUN AQUA TECH`;
    const shareText = `${m.name} (${m.category} RO • ${m.capacity || "15 LPH"}) — Offer Price: ₹${price.toLocaleString("en-IN")} at VARUN AQUA TECH, Dharmapuri. Call/WhatsApp: +91 88380 55968`;
    const shareUrl = window.location.href.split("#")[0] + "#custom-machines";

    if (navigator.share) {
      navigator.share({ title: shareTitle, text: shareText, url: shareUrl }).catch(() => {});
      return;
    }

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(`${shareText} ${shareUrl}`).then(() => {
        this.showToast("Product details copied — ready to share!");
      }).catch(() => {
        window.open(`https://wa.me/?text=${encodeURIComponent(shareText + " " + shareUrl)}`, "_blank", "noopener");
      });
    } else {
      window.open(`https://wa.me/?text=${encodeURIComponent(shareText + " " + shareUrl)}`, "_blank", "noopener");
    }
  }

  renderMachineCard(m, isClone = false) {
    const imgSrc = this.resolveImagePath(m.image);
    const price = m.price || 11999;
    const mrp = m.mrp || Math.round(price * 1.35);
    const savings = mrp - price;
    const discountPercent = Math.max(10, Math.round((savings / mrp) * 100));
    const badgeText = m.badge || `${discountPercent}% OFF`;
    const tabAttr = isClone ? ' tabindex="-1"' : "";

    return `
      <article class="custom-machine-card lane-card" data-id="${m.id}">
        <div class="machine-card-image-wrap" onclick="if(!this.closest('.dual-lane-viewport')?.dataset.justDragged) machineManager.openDetailSheet('${m.id}')">
          <span class="machine-card-badge">${badgeText}</span>
          <button type="button" class="machine-card-share-btn"${tabAttr} aria-label="Share ${m.name}" title="Share" onclick="event.stopPropagation(); machineManager.shareMachine('${m.id}')">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="18" cy="5" r="3"></circle><circle cx="6" cy="12" r="3"></circle><circle cx="18" cy="19" r="3"></circle><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"></line><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"></line></svg>
          </button>
          ${this.renderResponsivePicture(m.image, {
            alt: `${m.name} - VARUN AQUA TECH`,
            width: 240,
            height: 160,
            sizes: "(max-width: 600px) 220px, 240px",
            loading: "lazy",
            decoding: "async"
          })}
        </div>

        <div class="machine-card-body">
          <div class="machine-card-meta">
            <span class="machine-card-cat">${m.category} RO</span>
            <span class="machine-card-rating">★ ${m.rating || '4.9'}</span>
          </div>

          <h3 class="machine-card-title" onclick="if(!this.closest('.dual-lane-viewport')?.dataset.justDragged) machineManager.openDetailSheet('${m.id}')">${m.name}</h3>

          <div class="machine-card-specs-simple">
            ${m.capacity ? `<div class="machine-spec-line"><span class="machine-spec-dot">&bull;</span><span>${m.capacity}</span></div>` : ""}
          </div>

          <div class="machine-card-price-row">
            <span class="machine-card-price">₹${price.toLocaleString('en-IN')}</span>
            <span class="machine-card-mrp"><del>₹${mrp.toLocaleString('en-IN')}</del></span>
          </div>

          <div class="machine-card-actions">
            <button type="button" class="btn btn-secondary"${tabAttr} onclick="event.stopPropagation(); machineManager.openDetailSheet('${m.id}')">View Details</button>
            <button type="button" class="btn btn-primary"${tabAttr} onclick="event.stopPropagation(); machineManager.addToCart('${m.id}'); var b=this; b.innerText='✓ Added'; setTimeout(function(){ b.innerText='Add to Cart'; }, 1200);">Add to Cart</button>
          </div>
        </div>
      </article>
    `;
  }

  buildLaneBaseList(items, minCards = 8) {
    if (!items || !items.length) return [];
    const out = [];
    while (out.length < minCards) {
      items.forEach(item => {
        if (out.length < Math.max(minCards, items.length)) out.push(item);
      });
      if (items.length >= minCards) break;
    }
    return out;
  }

  bindDualLaneInteractions(container) {
    const viewports = Array.from(container.querySelectorAll(".dual-lane-viewport"));
    const laneData = [];

    viewports.forEach(vp => {
      const firstGroup = vp.querySelector(".dual-lane-group");
      const entry = { vp, firstGroup, cachedGroupWidth: 0 };
      laneData.push(entry);

      if ("ResizeObserver" in window && firstGroup) {
        new ResizeObserver((entries) => {
          const w = entries[0]?.contentRect?.width;
          if (w > 0) entry.cachedGroupWidth = w;
        }).observe(firstGroup);
      }

      let resumeTimer = null;
      let isPointerDown = false;
      let startX = 0;
      let startScroll = 0;

      const pause = () => {
        clearTimeout(resumeTimer);
        vp.classList.add("is-paused");
      };

      const scheduleResume = (delay = 1100) => {
        clearTimeout(resumeTimer);
        resumeTimer = setTimeout(() => {
          if (!isPointerDown) vp.classList.remove("is-paused");
        }, delay);
      };

      // Infinite seamless manual scroll wrap around Group 1..3
      vp.addEventListener("scroll", () => {
        const w = entry.cachedGroupWidth;
        if (!w) return;
        if (vp.scrollLeft <= 12) {
          vp.scrollLeft += w;
        } else if (vp.scrollLeft >= w * 2 - 12) {
          vp.scrollLeft -= w;
        }
      }, { passive: true });

      // Touch & hover interactions
      vp.addEventListener("mouseenter", pause, { passive: true });
      vp.addEventListener("mouseleave", () => scheduleResume(180), { passive: true });
      vp.addEventListener("touchstart", pause, { passive: true });
      vp.addEventListener("touchend", () => scheduleResume(1200), { passive: true });
      vp.addEventListener("touchcancel", () => scheduleResume(800), { passive: true });

      // Manual mouse drag support on desktop
      vp.addEventListener("pointerdown", (e) => {
        if (e.pointerType !== "mouse" || e.button !== 0) return;
        if (e.target.closest("button, a")) return;
        isPointerDown = true;
        startX = e.clientX;
        startScroll = vp.scrollLeft;
        vp.classList.add("is-dragging");
        pause();
      });

      const onMove = (e) => {
        if (!isPointerDown) return;
        const dx = e.clientX - startX;
        if (Math.abs(dx) > 5) vp.dataset.justDragged = "1";
        vp.scrollLeft = startScroll - dx;
      };

      const onEnd = () => {
        if (!isPointerDown) return;
        isPointerDown = false;
        vp.classList.remove("is-dragging");
        setTimeout(() => { delete vp.dataset.justDragged; }, 90);
        scheduleResume(900);
      };

      window.addEventListener("pointermove", onMove, { passive: true });
      window.addEventListener("pointerup", onEnd, { passive: true });
      window.addEventListener("pointercancel", onEnd, { passive: true });
    });
  }

  renderCatalog() {
    const container = document.getElementById("custom-machines-grid");
    if (!container) return;

    const badgeEl = document.getElementById("catalog-models-badge");
    if (badgeEl && this.machines.length > 0) {
      const count = this.machines.length;
      badgeEl.innerHTML = `💧 Pure Drinking Water &bull; ${count} Custom Built Model${count === 1 ? "" : "s"}`;
    }

    if (this.machines.length === 0) {
      if (badgeEl) {
        badgeEl.innerHTML = `💧 Pure Drinking Water &bull; Custom Built Models`;
      }
      container.innerHTML = `
        <div class="crud-empty-card" style="width: 100%; text-align: center; padding: 3.5rem 1.5rem; border-radius: var(--radius-xl); box-shadow: var(--shadow-md);">
          <div style="font-size: 2.8rem; margin-bottom: 0.75rem;">⚙️</div>
          <h3 style="color: var(--color-white); margin-bottom: 0.5rem; font-size: 1.4rem;">Custom RO Machines Ready</h3>
          <p style="color: var(--color-text-muted); max-width: 600px; margin: 0 auto 1.5rem auto; font-size: 0.95rem; line-height: 1.6;">
            Looking for a custom RO capacity machine for your home, commercial kitchen, clinic, or industry in Dharmapuri? Contact Selvam .V directly for customized specifications and fast delivery.
          </p>
          <div style="display: flex; gap: 0.75rem; justify-content: center; flex-wrap: wrap;">
            <a href="tel:+918838055968" class="btn btn-primary btn-md">📞 Call Selvam .V</a>
            <a href="https://wa.me/918838055968?text=Hello%20Varun%20Aqua%20Tech%2C%20I%20am%20looking%20for%20custom%20RO%20water%20purifier%20pricing" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-md">💬 WhatsApp Inquiry</a>
          </div>
        </div>
      `;
      return;
    }

    const filtered = this.getFilteredMachines();

    if (filtered.length === 0) {
      container.innerHTML = `
        <div class="crud-empty-state" style="width: 100%; text-align: center; padding: 2.5rem; border-radius: var(--radius-lg);">
          <div style="font-size: 2.2rem; margin-bottom: 0.5rem;">🔍</div>
          <h3 style="color: var(--color-white);">No Matching Machines Found</h3>
          <p style="color: var(--color-text-muted); font-size: 0.95rem;">No machines matched "${this.searchQuery}" in category "${this.currentFilter}".</p>
          <button class="btn btn-secondary btn-sm" onclick="machineManager.resetFilters()">Clear Filters</button>
        </div>
      `;
      return;
    }

    // Build TWO independent opposite-direction horizontal lanes
    const lane1Source = filtered.length >= 4
      ? filtered.filter((_, i) => i % 2 === 0)
      : filtered;
    const lane2Source = filtered.length >= 4
      ? filtered.filter((_, i) => i % 2 === 1)
      : (filtered.length > 1 ? [...filtered.slice(1), filtered[0]] : filtered);

    const lane1Base = this.buildLaneBaseList(lane1Source, 5);
    const lane2Base = this.buildLaneBaseList(lane2Source, 5);

    const lane1Group = lane1Base.map((m, idx) => this.renderMachineCard(m, idx >= lane1Source.length)).join("");
    const lane2Group = lane2Base.map((m, idx) => this.renderMachineCard(m, idx >= lane2Source.length)).join("");

    const lane1Duration = Math.max(16, lane1Base.length * 2.4).toFixed(1);
    const lane2Duration = Math.max(18, lane2Base.length * 2.6).toFixed(1);

    container.innerHTML = `
      <div class="dual-lanes-catalogue">
        <div class="dual-lane-viewport" data-lane="ltr" aria-label="Product lane moving left to right">
          <div class="dual-lane-track lane-ltr" style="--lane-duration: ${lane1Duration}s;">
            <div class="dual-lane-group">${lane1Group}</div>
            <div class="dual-lane-group" aria-hidden="true">${lane1Group}</div>
            <div class="dual-lane-group" aria-hidden="true">${lane1Group}</div>
          </div>
        </div>

        <div class="dual-lane-viewport" data-lane="rtl" aria-label="Product lane moving right to left">
          <div class="dual-lane-track lane-rtl" style="--lane-duration: ${lane2Duration}s;">
            <div class="dual-lane-group">${lane2Group}</div>
            <div class="dual-lane-group" aria-hidden="true">${lane2Group}</div>
            <div class="dual-lane-group" aria-hidden="true">${lane2Group}</div>
          </div>
        </div>
      </div>
    `;

    this.bindDualLaneInteractions(container);
    this.updateProductJsonLd();

    if (typeof window.initInteractiveTiltCards === "function") {
      window.initInteractiveTiltCards();
    }
    if (typeof window.refreshCarousels === "function") {
      window.refreshCarousels();
    }
  }

  updateProductJsonLd() {
    if (typeof document === "undefined") return;
    const baseUrl = "https://www.varunaquatech.in";
    const activeMachines = Array.isArray(this.machines) ? this.machines : [];
    const scriptId = "dynamic-products-jsonld";
    let scriptEl = document.getElementById(scriptId);

    if (activeMachines.length === 0) {
      if (scriptEl) scriptEl.remove();
      return;
    }

    const resolveUrl = (urlStr) => {
      if (!urlStr || typeof urlStr !== "string") return "";
      const clean = urlStr.trim();
      if (/^https?:\/\//i.test(clean)) return clean;
      if (clean.startsWith("data:")) return "";
      const normalized = clean.replace(/^(\.\.\/)+/, "").replace(/^\.\//, "").replace(/^\/+/, "");
      return `${baseUrl}/${normalized}`;
    };

    const itemList = activeMachines.slice(0, 20).map((machine, idx) => {
      const product = {
        "@type": "Product",
        name: machine.name || "RO Water Purifier",
        description: machine.shortDesc || machine.description || "Custom RO Water Purifier by VARUN AQUA TECH, Dharmapuri.",
        category: machine.category || "RO Water Purifier",
        brand: {
          "@type": "Brand",
          name: "VARUN AQUA TECH"
        }
      };

      const imgUrl = resolveUrl(machine.image);
      if (imgUrl) product.image = imgUrl;

      const numericPrice = Number(String(machine.price ?? "").replace(/[^0-9.]/g, ""));
      if (Number.isFinite(numericPrice) && numericPrice > 0) {
        product.offers = {
          "@type": "Offer",
          priceCurrency: "INR",
          price: String(numericPrice),
          availability: "https://schema.org/InStock",
          url: window.location.href.split("#")[0],
          seller: { "@id": `${baseUrl}/#business` }
        };
      }

      return {
        "@type": "ListItem",
        position: idx + 1,
        item: product
      };
    });

    const schema = {
      "@context": "https://schema.org",
      "@type": "ItemList",
      "@id": `${baseUrl}/#product-catalog`,
      name: "VARUN AQUA TECH RO Machines & Water Purifiers",
      numberOfItems: itemList.length,
      itemListElement: itemList
    };

    if (!scriptEl) {
      scriptEl = document.createElement("script");
      scriptEl.id = scriptId;
      scriptEl.type = "application/ld+json";
      document.head.appendChild(scriptEl);
    }
    scriptEl.textContent = JSON.stringify(schema);
  }

  openDetailSheet(machineId) {
    const m = this.getById(machineId);
    if (!m) return;

    this.activeDetailId = machineId;
    const sheet = document.getElementById("product-detail-sheet");
    const content = document.getElementById("sheet-body-content");
    const catPill = document.getElementById("sheet-category-pill");
    if (!sheet || !content) return;

    const imgSrc = this.resolveImagePath(m.image);
    const price = m.price || 11999;
    const mrp = m.mrp || Math.round(price * 1.35);
    const savings = mrp - price;
    const discountPercent = Math.max(10, Math.round((savings / mrp) * 100));
    const badgeText = m.badge || `${discountPercent}% OFF`;

    if (catPill) catPill.innerText = `${m.category} RO Purifier`;

    content.innerHTML = `
      <div class="sheet-image-hero">
        <span class="sheet-offer-badge">${badgeText}</span>
        ${this.renderResponsivePicture(m.image, {
          alt: m.name,
          width: 480,
          height: 320,
          sizes: "(max-width: 600px) 90vw, 460px",
          loading: "eager"
        })}
      </div>

      <div class="sheet-info-block">
        <h2 class="sheet-title" id="sheet-product-title">${m.name}</h2>
        ${m.saleTitle ? `<div class="sheet-tagline">${m.saleTitle}</div>` : ''}

        <div class="sheet-rating-row">
          <span class="sheet-stars">★★★★★</span>
          <span class="sheet-rating-num">${m.rating || '4.9'}</span>
          <span class="sheet-reviews">(${m.reviewCount || '140'} reviews)</span>
          <span class="sheet-verified-badge">✓ Verified Genuine</span>
        </div>

        <!-- Price Box -->
        <div class="sheet-price-card">
          <div class="sheet-price-row">
            <span class="sheet-deal-price">₹${price.toLocaleString('en-IN')}</span>
            <span class="sheet-mrp"><del>₹${mrp.toLocaleString('en-IN')}</del></span>
            <span class="sheet-save-tag">Save ₹${savings.toLocaleString('en-IN')} (${discountPercent}% OFF)</span>
          </div>
          <div class="sheet-perks-row">
            <span>🚚 FREE Delivery</span>
            <span>•</span>
            <span>🔧 FREE Installation in Dharmapuri</span>
          </div>
        </div>

        <!-- Technical Specifications -->
        <div class="sheet-specs-section">
          <h4 class="sheet-section-heading">Technical Specifications</h4>
          <div class="sheet-specs-grid">
            <div class="sheet-spec-item">
              <span class="sheet-spec-icon" aria-hidden="true">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg>
              </span>
              <div>
                <div class="sheet-spec-label">Capacity / Flow</div>
                <div class="sheet-spec-val">${m.capacity}</div>
              </div>
            </div>
            <div class="sheet-spec-item">
              <span class="sheet-spec-icon" aria-hidden="true">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>
              </span>
              <div>
                <div class="sheet-spec-label">Purification Stages</div>
                <div class="sheet-spec-val">${m.stages}</div>
              </div>
            </div>
            <div class="sheet-spec-item">
              <span class="sheet-spec-icon" aria-hidden="true">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"></path></svg>
              </span>
              <div>
                <div class="sheet-spec-label">Ideal Water Source</div>
                <div class="sheet-spec-val">${m.idealFor}</div>
              </div>
            </div>
            <div class="sheet-spec-item">
              <span class="sheet-spec-icon" aria-hidden="true">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="7"></circle><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"></polyline></svg>
              </span>
              <div>
                <div class="sheet-spec-label">Warranty Coverage</div>
                <div class="sheet-spec-val">${m.warranty || '1 Year Comprehensive Onsite Warranty'}</div>
              </div>
            </div>
          </div>
        </div>

        <!-- Description -->
        <div class="sheet-desc-section">
          <h4 class="sheet-section-heading">Product Overview</h4>
          <p class="sheet-desc-text">${m.description || 'Custom assembled by Selvam .V with heavy-duty components specifically calibrated for Dharmapuri groundwater.'}</p>
        </div>
      </div>
    `;

    // Hook up bottom action buttons
    const addCartBtn = document.getElementById("sheet-btn-add-cart");
    if (addCartBtn) {
      addCartBtn.onclick = () => {
        this.addToCart(m.id);
        this.closeDetailSheet();
      };
    }

    const waBtn = document.getElementById("sheet-btn-whatsapp");
    if (waBtn) {
      if (m.ctaLink && m.ctaLink.trim() && m.ctaLink !== "#") {
        waBtn.innerHTML = `<span>⚡</span> Buy / Order Now`;
        waBtn.onclick = () => {
          window.open(m.ctaLink, "_blank");
        };
      } else {
        waBtn.innerHTML = `<span>💬</span> WhatsApp Order`;
        waBtn.onclick = () => {
          this.redirectToWhatsApp(m);
        };
      }
    }

    sheet.classList.add("active");
    document.body.classList.add("sheet-open");
  }

  closeDetailSheet() {
    const sheet = document.getElementById("product-detail-sheet");
    if (sheet) sheet.classList.remove("active");
    document.body.classList.remove("sheet-open");
  }

  resetToDefaults() {
    this.machines = [...DEFAULT_MACHINES];
    this.persist();
    this.renderCatalog();
    this.showToast("Catalog restored with recommended models!");
  }

  getById(id) {
    return this.machines.find(m => m.id === id);
  }

  resetFilters() {
    this.currentFilter = "All";
    this.searchQuery = "";
    const searchInput = document.getElementById("machine-search-input");
    if (searchInput) searchInput.value = "";
    document.querySelectorAll(".crud-filter-btn").forEach(b => {
      b.classList.toggle("active", b.getAttribute("data-filter") === "All");
    });
    this.renderCatalog();
  }

  renderPresetGrid() {
    const grid = document.getElementById("preset-photo-grid");
    if (!grid) return;

    grid.innerHTML = PRESET_IMAGES.map((p) => {
      const resolved = this.resolveImagePath(p.path);
      return `
        <div class="preset-photo-item" data-path="${p.path}" onclick="machineManager.selectPreset('${p.path}', '${p.label}')" title="${p.label}">
          <div class="preset-photo-check">✓</div>
          <img src="${resolved}" alt="${p.label}" loading="lazy">
          <span>${p.label}</span>
        </div>
      `;
    }).join("");
  }

  selectPreset(path, label) {
    const customImgInput = document.getElementById("m-form-image-custom");
    if (customImgInput) customImgInput.value = path;

    document.querySelectorAll(".preset-photo-item").forEach(item => {
      item.classList.toggle("selected", item.getAttribute("data-path") === path);
    });

    this.updateImagePreview(path, label || path.split("/").pop(), "Gallery Preset");
  }

  setupEventListeners() {
    // Filter buttons
    document.querySelectorAll(".crud-filter-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".crud-filter-btn").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        this.currentFilter = btn.getAttribute("data-filter");
        this.renderCatalog();
      });
    });

    // Search input
    const searchInput = document.getElementById("machine-search-input");
    if (searchInput) {
      searchInput.addEventListener("input", (e) => {
        this.searchQuery = e.target.value;
        this.renderCatalog();
      });
    }

    // Cart Drawer triggers
    const floatingCart = document.getElementById("floating-cart-btn");
    if (floatingCart) {
      floatingCart.addEventListener("click", () => this.openCartDrawer());
    }

    const navCartBtn = document.getElementById("btn-view-cart-nav");
    if (navCartBtn) {
      navCartBtn.addEventListener("click", () => this.openCartDrawer());
    }

    const cartCloseBtn = document.getElementById("cart-close-btn");
    if (cartCloseBtn) {
      cartCloseBtn.addEventListener("click", () => this.closeCartDrawer());
    }

    const cartOverlay = document.getElementById("cart-drawer-overlay");
    if (cartOverlay) {
      cartOverlay.addEventListener("click", (e) => {
        if (e.target === cartOverlay) this.closeCartDrawer();
      });
    }

    // Checkout WhatsApp button
    const checkoutBtn = document.getElementById("btn-checkout-whatsapp");
    if (checkoutBtn) {
      checkoutBtn.addEventListener("click", () => this.checkoutCartWhatsApp());
    }

    // Clear cart button
    const clearCartBtn = document.getElementById("btn-clear-cart");
    if (clearCartBtn) {
      clearCartBtn.addEventListener("click", () => {
        if (confirm("Are you sure you want to clear your cart?")) {
          this.clearCart();
        }
      });
    }

    // Modal submit
    const form = document.getElementById("machine-crud-form");
    if (form) {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        this.handleFormSubmit();
      });
    }

    // Modal close buttons and backdrop click
    document.querySelectorAll(".crud-modal-close, #btn-cancel-modal").forEach(btn => {
      btn.addEventListener("click", () => this.closeModal());
    });

    const modalOverlay = document.getElementById("machine-crud-modal");
    if (modalOverlay) {
      modalOverlay.addEventListener("click", (e) => {
        if (e.target === modalOverlay) this.closeModal();
      });
    }

    // Product Detail Sheet close buttons and backdrop click
    const sheetCloseBtn = document.getElementById("sheet-close-btn");
    if (sheetCloseBtn) {
      sheetCloseBtn.addEventListener("click", () => this.closeDetailSheet());
    }

    const sheetOverlay = document.getElementById("product-detail-sheet");
    if (sheetOverlay) {
      sheetOverlay.addEventListener("click", (e) => {
        if (e.target === sheetOverlay) this.closeDetailSheet();
      });
    }

    // Header Cart Button
    const headerCartBtn = document.getElementById("btn-header-cart");
    if (headerCartBtn) {
      headerCartBtn.addEventListener("click", () => this.openCartDrawer());
    }

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        this.closeModal();
        this.closeCartDrawer();
        this.closeDetailSheet();
      }
    });

    // Media Switcher Tabs
    document.querySelectorAll(".img-tab-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const tab = btn.getAttribute("data-tab");
        this.switchImageTab(tab);
      });
    });

    // Drag and Drop Upload Zone
    const dropzone = document.getElementById("media-dropzone");
    const fileInput = document.getElementById("m-form-image-file");

    if (dropzone && fileInput) {
      dropzone.addEventListener("click", (e) => {
        if (e.target !== fileInput) fileInput.click();
      });

      dropzone.addEventListener("dragover", (e) => {
        e.preventDefault();
        dropzone.classList.add("dragover");
      });

      dropzone.addEventListener("dragleave", () => {
        dropzone.classList.remove("dragover");
      });

      dropzone.addEventListener("drop", (e) => {
        e.preventDefault();
        dropzone.classList.remove("dragover");
        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
          this.processImageFile(e.dataTransfer.files[0]);
        }
      });

      fileInput.addEventListener("change", (e) => {
        if (e.target.files && e.target.files[0]) {
          this.processImageFile(e.target.files[0]);
        }
      });
    }

    // Custom URL Input
    const customImgInput = document.getElementById("m-form-image-custom");
    if (customImgInput) {
      customImgInput.addEventListener("input", () => {
        const val = customImgInput.value.trim();
        if (val) {
          this.updateImagePreview(val, val.split("/").pop() || "Custom URL", "Web URL");
        }
      });
    }

    // Clear / Change button
    const clearBtn = document.getElementById("btn-clear-img");
    if (clearBtn) {
      clearBtn.addEventListener("click", () => {
        this.switchImageTab("upload");
        if (fileInput) fileInput.click();
      });
    }
  }

  switchImageTab(tabName) {
    this.activeTab = tabName;
    document.querySelectorAll(".img-tab-btn").forEach(btn => {
      btn.classList.toggle("active", btn.getAttribute("data-tab") === tabName);
    });

    const panels = {
      upload: document.getElementById("tab-content-upload"),
      presets: document.getElementById("tab-content-presets"),
      url: document.getElementById("tab-content-url")
    };

    Object.keys(panels).forEach(key => {
      if (panels[key]) {
        panels[key].style.display = key === tabName ? "block" : "none";
        panels[key].classList.toggle("active", key === tabName);
      }
    });
  }

  compressImage(file, maxWidth = 1200, maxHeight = 1200, quality = 0.85) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        const img = new Image();
        img.onload = () => {
          let width = img.width;
          let height = img.height;
          if (width > maxWidth || height > maxHeight) {
            if (width / height > maxWidth / maxHeight) {
              height = Math.round((height * maxWidth) / width);
              width = maxWidth;
            } else {
              width = Math.round((width * maxHeight) / height);
              height = maxHeight;
            }
          }
          const canvas = document.createElement("canvas");
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext("2d");
          ctx.drawImage(img, 0, 0, width, height);
          resolve(canvas.toDataURL("image/jpeg", quality));
        };
        img.onerror = reject;
        img.src = e.target.result;
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  }

  async processImageFile(file) {
    if (!file || !file.type.startsWith("image/")) {
      alert("Please select a valid image file (JPG, PNG, WEBP).");
      return;
    }

    const statusEl = document.getElementById("dropzone-status");
    if (statusEl) {
      statusEl.innerText = "⏳ Optimizing and uploading photo...";
      statusEl.style.display = "block";
    }

    try {
      const compressedDataUrl = await this.compressImage(file, 1200, 1200, 0.85);

      let finalPath = compressedDataUrl;
      try {
        const res = await fetch("/api/upload", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            filename: file.name,
            data: compressedDataUrl
          })
        });
        if (res.ok) {
          const json = await res.json();
          if (json.success && json.filePath) {
            finalPath = json.filePath;
          }
        }
      } catch (err) {
        console.log("Server upload unavailable, saved as optimized local image", err);
      }

      const customImgInput = document.getElementById("m-form-image-custom");
      if (customImgInput) customImgInput.value = finalPath;

      this.updateImagePreview(finalPath, file.name, "Uploaded Photo");

      if (statusEl) {
        statusEl.innerText = "✓ Photo successfully attached!";
        statusEl.style.color = "var(--color-success)";
      }
    } catch (err) {
      console.error("Error processing image file", err);
      if (statusEl) {
        statusEl.innerText = "Failed to process image. Please try again.";
        statusEl.style.color = "red";
      }
    }
  }

  updateImagePreview(url, filename = "", badgeText = "Selected Photo") {
    const preview = document.getElementById("m-form-image-preview");
    if (preview) {
      preview.src = this.resolveImagePath(url);
    }

    const badge = document.getElementById("preview-status-badge");
    if (badge) {
      badge.innerText = badgeText;
    }

    const nameEl = document.getElementById("preview-filename");
    if (nameEl) {
      if (filename) {
        nameEl.innerText = filename;
      } else {
        nameEl.innerText = url.startsWith("data:") ? "Uploaded local photo" : (url.split("/").pop() || "Image");
      }
    }
  }

  openAddModal() {
    window.location.href = this.detectAssetPrefix() + "admin/";
  }

  openEditModal(id) {
    window.location.href = this.detectAssetPrefix() + "admin/";
  }

  closeModal() {
    const modal = document.getElementById("machine-crud-modal");
    if (modal) modal.classList.remove("active");
  }

  async handleFormSubmit() {
    const id = document.getElementById("machine-id").value;
    const name = document.getElementById("m-form-name").value.trim();
    const saleTitle = document.getElementById("m-form-sale-title").value.trim();
    const category = document.getElementById("m-form-category").value;
    const price = parseInt(document.getElementById("m-form-price").value.trim(), 10) || 11999;
    const mrp = parseInt(document.getElementById("m-form-mrp").value.trim(), 10) || Math.round(price * 1.35);
    const capacity = document.getElementById("m-form-capacity").value.trim();
    const stages = document.getElementById("m-form-stages").value.trim();
    const idealFor = document.getElementById("m-form-ideal").value.trim();
    const warranty = document.getElementById("m-form-warranty").value.trim();
    const badge = document.getElementById("m-form-badge").value.trim();
    const image = document.getElementById("m-form-image-custom").value.trim() || "assets/bele-water-purifier.jpg";
    const description = document.getElementById("m-form-desc").value.trim();
    const discount = badge || `${Math.round(((mrp - price) / mrp) * 100)}% OFF`;

    if (!name) {
      alert("Please enter machine name");
      return;
    }

    const firestoreData = {
      name,
      description,
      image,
      originalPrice: mrp,
      salePrice: price,
      discount,
      ctaLink: "",
      active: true,
      category,
      saleTitle,
      capacity,
      stages,
      idealFor,
      warranty,
      rating: 4.9,
      reviewCount: 1,
      freeDelivery: true,
      freeInstall: true,
      updatedAt: new Date().toISOString()
    };

    if (id) {
      const index = this.machines.findIndex(m => m.id === id);
      if (index !== -1) {
        this.machines[index] = {
          ...this.machines[index],
          name, saleTitle, category, price, salePrice: price, mrp, originalPrice: mrp, discount, capacity, stages, idealFor, warranty, badge, image, description, active: true
        };
        this.showToast(`Updated "${name}" successfully!`);
      }
      if (window.db) {
        try {
          await window.db.collection("products").doc(id).set(firestoreData, { merge: true });
        } catch (err) {
          console.warn("[Firestore] Error updating product:", err);
        }
      }
    } else {
      const targetId = "cm-" + Date.now();
      const newMachine = {
        id: targetId,
        name, saleTitle, category, price, salePrice: price, mrp, originalPrice: mrp, discount, rating: 4.9, reviewCount: 1, capacity, stages, idealFor, warranty, badge, image, description, active: true
      };
      this.machines.unshift(newMachine);
      this.showToast(`Added "${name}" with e-commerce pricing!`);

      if (window.db) {
        try {
          await window.db.collection("products").doc(targetId).set({ ...firestoreData, createdAt: new Date().toISOString() });
        } catch (err) {
          console.warn("[Firestore] Error creating product:", err);
        }
      }
    }

    await this.persist();
    this.closeModal();
    this.renderCatalog();
  }

  async deleteMachine(id) {
    const m = this.getById(id);
    if (!m) return;

    if (confirm(`Are you sure you want to delete "${m.name}"?`)) {
      this.machines = this.machines.filter(item => item.id !== id);
      if (window.db) {
        try {
          await window.db.collection("products").doc(id).delete();
        } catch (err) {
          console.warn("[Firestore] Error deleting product:", err);
        }
      }
      await this.persist();
      this.showToast(`Deleted "${m.name}"`);
      this.renderCatalog();
    }
  }

  showToast(msg) {
    let toast = document.getElementById("crud-toast");
    if (!toast) {
      toast = document.createElement("div");
      toast.id = "crud-toast";
      toast.className = "crud-toast";
      document.body.appendChild(toast);
    }
    toast.innerText = msg;
    toast.classList.add("show");
    setTimeout(() => {
      toast.classList.remove("show");
    }, 3000);
  }
}

// Global helper to seed default products into Firestore products collection
window.seedProductsToFirestore = async function() {
  if (!window.db) {
    throw new Error("Cloud Firestore is not initialized.");
  }
  const defaultItems = typeof DEFAULT_MACHINES !== "undefined" ? DEFAULT_MACHINES : [];
  let count = 0;
  for (const item of defaultItems) {
    const origPrice = Number(item.mrp || Math.round(item.price * 1.35));
    const salePrice = Number(item.price || 11999);
    const disc = item.badge || `${Math.round(((origPrice - salePrice) / origPrice) * 100)}% OFF`;

    await window.db.collection("products").doc(item.id).set({
      name: item.name,
      description: item.description || "",
      image: item.image || "assets/bele-water-purifier.jpg",
      originalPrice: origPrice,
      salePrice: salePrice,
      discount: disc,
      ctaLink: "",
      active: true,
      category: item.category || "Domestic",
      saleTitle: item.saleTitle || "",
      capacity: item.capacity || "15 LPH",
      stages: item.stages || "Multi-Stage RO",
      idealFor: item.idealFor || "Dharmapuri Groundwater",
      warranty: item.warranty || "1 Year Comprehensive Onsite Warranty",
      rating: item.rating || 4.9,
      reviewCount: item.reviewCount || 10,
      freeDelivery: true,
      freeInstall: true,
      createdAt: new Date().toISOString()
    }, { merge: true });
    count++;
  }
  return count;
};

// Global instance
let machineManager;
document.addEventListener("DOMContentLoaded", () => {
  if (document.getElementById("custom-machines-grid")) {
    machineManager = new MachineManager();
  }
});
