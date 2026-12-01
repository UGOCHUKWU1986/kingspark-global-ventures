const ADMIN_PASS = "K7@vR9#pL2$x";

const EXACT_MANIFEST = [
  // Hero & Corporate
  { prefix: "hero", count: 1, ext: "png", service: "solutions", serviceName: "KINGSPARK Corporate Flagship", title: "Global Business & Digital Excellence", caption: "Official corporate showcase of KINGSPARK GLOBAL VENTURES LIMITED (RC 9706992) — operating nationwide and globally." },
  { prefix: "brand-poster", count: 1, ext: "jpg", service: "solutions", serviceName: "Official Corporate Poster", title: "Your One-Stop Business & Digital Solutions Partner", caption: "Trust • Integrity • Excellence — comprehensive creator training, international accounts, virtual numbers, and merchant loan guidance." },
  { prefix: "cac-certificate", count: 1, ext: "jpg", service: "solutions", serviceName: "CAC Verification • RC 9706992", title: "Certificate of Incorporation (CAMA 2020)", caption: "Legally incorporated in Nigeria on 23rd July, 2026 • RC 9706992 • TIN 2621656650075." },

  // Content Creation & Training (6)
  { prefix: "content", count: 6, ext: "png", service: "content", serviceName: "Content Creation & Training",
    titles: [
      "Viral Short-Form Storytelling & Hooks",
      "Audience Retention & Algorithm Mastery",
      "Creator Monetization & Brand Deals Blueprint",
      "Smartphone Production & Lighting Setup",
      "High-Converting Scriptwriting Workshop",
      "Digital Skills & Online Income Coaching"
    ],
    captions: [
      "Practical training on crafting scroll-stopping openings and high-retention video narratives.",
      "Step-by-step systems to grow organic reach and turn casual viewers into loyal subscribers.",
      "Proven monetization pathways for digital creators, educators, and online entrepreneurs.",
      "Studio-grade mobile content production techniques for crisp visuals and clear audio.",
      "Structured scripting templates designed to boost watch time, saves, and shares.",
      "Hands-on mentorship equipping individuals and brands for sustainable digital growth."
    ]
  },

  // International TikTok Accounts (6)
  { prefix: "tiktok", count: 6, ext: "png", service: "tiktok", serviceName: "International TikTok Accounts",
    titles: [
      "Verified UK TikTok Account Setup",
      "Global Supported Region Account Configuration",
      "Creator Rewards & Monetization Eligibility",
      "International Audience Reach Optimization",
      "Cross-Border Brand & Creator Onboarding",
      "Secure Account Structuring & Support"
    ],
    captions: [
      "Authentic UK TikTok account setup tailored for creators seeking international visibility.",
      "Properly configured TikTok accounts for supported global regions without location barriers.",
      "Structured account readiness for international creator programs and global monetization.",
      "Expand your content distribution beyond local borders to high-value global markets.",
      "Dedicated onboarding for brands, coaches, and media creators scaling worldwide.",
      "Guided setup and best-practice security configuration by Kingspark specialists."
    ]
  },

  // WhatsApp Virtual Numbers (12)
  { prefix: "whatsapp", count: 12, ext: "png", service: "whatsapp", serviceName: "WhatsApp Virtual Numbers",
    titles: [
      "International Business WhatsApp Line",
      "UK & US Virtual Number Activation",
      "Dedicated Client Support Desk Number",
      "Cross-Border E-Commerce Verification Line",
      "Privacy-Protected Business Communication",
      "Multi-Region Virtual Number Provisioning",
      "WhatsApp Business Profile Verification",
      "Global Team & Remote Desk Connectivity",
      "Instant SMS & Call Verification Line",
      "Enterprise Customer Care Number Setup",
      "International Sales & Lead Capture Line",
      "24/7 Global Messaging Infrastructure"
    ],
    captions: [
      "Establish an instant international presence with a dedicated virtual WhatsApp number.",
      "Reliable foreign virtual numbers for seamless WhatsApp and WhatsApp Business registration.",
      "Separate personal calls from client inquiries with a clean, professional business line.",
      "Connect effortlessly with international buyers, partners, and global platforms.",
      "Keep your personal SIM private while operating globally across time zones.",
      "Fast provisioning across multiple supported countries for creators and businesses.",
      "Build client trust with a verified, always-reachable international WhatsApp identity.",
      "Equip sales reps and support agents with dedicated virtual communication lines.",
      "Smooth activation workflow with full guidance from the Kingspark technical desk.",
      "Scale customer response speed with structured WhatsApp Business tools.",
      "Capture global leads directly into your WhatsApp sales funnel.",
      "Dependable international digital connectivity backed by Kingspark support."
    ]
  },

  // Moniepoint Business Loan Assistance (41)
  { prefix: "moniepoint", count: 41, ext: "png", service: "moniepoint", serviceName: "Moniepoint Business Loan Assistance",
    titles: Array.from({ length: 41 }, (_, i) => `Moniepoint POS Merchant Loan Guidance #${i + 1}`),
    captions: Array.from({ length: 41 }, (_, i) =>
      `Case Highlight #${i + 1}: Structured loan assistance for eligible Moniepoint POS merchants through a Moniepoint Business Relationship Manager, subject to assessment and approval.`
    )
  },

  // Pillar 5: Cars (2), Lands (5), Buildings (5), Engineers (5), Digital Solutions (4)
  { prefix: "cars", count: 2, ext: "png", service: "solutions", serviceName: "Cars for Sale • Business Solutions",
    titles: ["Verified Executive Automobile Listing #1", "Clean Tokunbo & Nigerian-Used Vehicle Deal #2"],
    captions: [
      "Inspected vehicle opportunity facilitated through KINGSPARK GLOBAL VENTURES LIMITED.",
      "Transparent automobile sourcing and buyer-seller connection nationwide."
    ]
  },
  { prefix: "lands", count: 5, ext: "png", service: "solutions", serviceName: "Lands & Real Estate • Business Solutions",
    titles: [
      "Prime Dry Land Plot Opportunity #1",
      "Developing Estate Layout & Investment Plot #2",
      "Commercial & Residential Land Allocation #3",
      "Verified Title Land Investment #4",
      "Strategic Growth Corridor Land Listing #5"
    ],
    captions: [
      "Strategically located land parcel with clear documentation and strong appreciation potential.",
      "Secure residential or commercial plots in fast-developing neighborhoods.",
      "Guided site inspection and transparent land acquisition support.",
      "High-value real estate land opportunity vetted for discerning buyers.",
      "Build your future home or commercial project on verified land."
    ]
  },
  { prefix: "buildings", count: 5, ext: "png", service: "solutions", serviceName: "Buildings for Sale • Business Solutions",
    titles: [
      "Modern Residential Building for Sale #1",
      "Completed Duplex & Family Residence #2",
      "Commercial Plaza & Income Property #3",
      "Newly Built Contemporary Home #4",
      "Prime Real Estate Building Investment #5"
    ],
    captions: [
      "Move-in-ready residential building constructed to modern structural standards.",
      "Spacious architecture with quality finishing in a secure environment.",
      "High-yield commercial building opportunity for investors and enterprises.",
      "Turnkey property available for immediate inspection and acquisition.",
      "Verified building listing handled with integrity by Kingspark Global Ventures."
    ]
  },
  { prefix: "engineers", count: 5, ext: "png", service: "solutions", serviceName: "Building Engineers & Contractors",
    titles: [
      "Structural Engineering & Site Supervision #1",
      "Residential & Commercial Construction Execution #2",
      "Foundation & Reinforced Concrete Works #3",
      "Architectural Planning & Project Management #4",
      "Qualified Building Contractor Delivery #5"
    ],
    captions: [
      "Experienced building engineers ensuring structural integrity from foundation to roof.",
      "End-to-end construction supervision by qualified engineering professionals.",
      "Precision structural engineering and quality material compliance on site.",
      "Professional project planning, costing, and disciplined site execution.",
      "Trusted building contractors delivering durable residential and commercial structures."
    ]
  },
  { prefix: "solutions", count: 4, ext: "png", service: "solutions", serviceName: "Other Business & Digital Solutions",
    titles: [
      "Corporate Strategy & Digital Transformation #1",
      "Enterprise Brand Positioning & Growth #2",
      "Online Earning & Business Advisory #3",
      "Nationwide & Global Venture Consulting #4"
    ],
    captions: [
      "Tailored digital infrastructure and business advisory for modern enterprises.",
      "Strategic consulting to scale revenue, visibility, and operational efficiency.",
      "Practical digital business pathways backed by verified corporate support.",
      "Comprehensive commercial and digital solutions from KINGSPARK GLOBAL VENTURES LIMITED."
    ]
  }
];

function buildDefaultPortfolio() {
  const list = [];
  EXACT_MANIFEST.forEach(group => {
    for (let i = 1; i <= group.count; i++) {
      const filename = group.count === 1 && !["cars", "lands", "buildings", "engineers", "solutions", "content", "tiktok", "whatsapp", "moniepoint"].includes(group.prefix)
        ? `images/${group.prefix}.${group.ext}`
        : `images/${group.prefix}${i}.${group.ext}`;
      const title = group.titles ? group.titles[i - 1] : group.title;
      const caption = group.captions ? group.captions[i - 1] : group.caption;
      list.push({
        id: `${group.prefix}-${i}`,
        service: group.service,
        serviceName: group.serviceName,
        title,
        caption,
        img: filename
      });
    }
  });
  return list;
}

const DEFAULT_PORTFOLIO = buildDefaultPortfolio();

function getPortfolioItems() {
  try {
    const saved = localStorage.getItem("kingspark_portfolio_v5");
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch (e) {}
  return DEFAULT_PORTFOLIO;
}

function savePortfolioItems(items) {
  localStorage.setItem("kingspark_portfolio_v5", JSON.stringify(items));
}

function renderPortfolio(filter = "all") {
  const grid = document.getElementById("portfolioGrid");
  if (!grid) return;
  const items = getPortfolioItems();
  const filtered = filter === "all" ? items : items.filter(i => i.service === filter);

  ["content", "tiktok", "whatsapp", "moniepoint", "solutions"].forEach(key => {
    const badge = document.getElementById("count-" + key);
    if (badge) {
      const count = items.filter(i => i.service === key).length;
      badge.textContent = count + " Verified Visuals";
    }
  });

  grid.innerHTML = filtered.map(item => `
    <div class="portfolio-item" onclick="openLightbox('${item.id}')">
      <img src="${item.img}" alt="${item.title}" loading="lazy">
      <div class="portfolio-overlay">
        <span class="portfolio-cat">${item.serviceName}</span>
        <div class="portfolio-title">${item.title}</div>
        <p class="portfolio-desc">${item.caption}</p>
      </div>
    </div>
  `).join("");
}

function filterGallery(category, btn) {
  document.querySelectorAll(".filter-tab").forEach(t => t.classList.remove("active"));
  if (btn) btn.classList.add("active");
  renderPortfolio(category);
}

function openLightbox(id) {
  const item = getPortfolioItems().find(i => i.id === id);
  if (!item) return;
  const modal = document.getElementById("lightboxModal");
  document.getElementById("lbImg").src = item.img;
  document.getElementById("lbCat").textContent = item.serviceName;
  document.getElementById("lbTitle").textContent = item.title;
  document.getElementById("lbCaption").textContent = item.caption || "";
  modal.classList.add("open");
}

function openCertLightbox() {
  const modal = document.getElementById("lightboxModal");
  document.getElementById("lbImg").src = document.getElementById("cacCertImg").src;
  document.getElementById("lbCat").textContent = "CORPORATE AFFAIRS COMMISSION • FEDERAL REPUBLIC OF NIGERIA";
  document.getElementById("lbTitle").textContent = "Certificate of Incorporation — RC 9706992";
  document.getElementById("lbCaption").textContent = "KINGSPARK GLOBAL VENTURES LIMITED • Incorporated under CAMA 2020 on 23rd July, 2026 • TIN: 2621656650075.";
  modal.classList.add("open");
}

function closeModal(id) {
  document.getElementById(id).classList.remove("open");
}

function openAdminModal() {
  document.getElementById("adminModal").classList.add("open");
}

function unlockAdmin() {
  const input = document.getElementById("adminPassInput").value;
  if (input === ADMIN_PASS) {
    document.getElementById("adminLoginView").style.display = "none";
    document.getElementById("adminPanelView").style.display = "block";
    renderAdminList();
  } else {
    alert("Incorrect Studio Admin password.");
  }
}

function handleBulkUpload(event) {
  const files = Array.from(event.target.files || []);
  if (!files.length) return;
  const service = document.getElementById("uploadServiceSelect").value;
  const serviceMap = {
    content: "Content Creation & Training",
    tiktok: "International TikTok Accounts",
    whatsapp: "WhatsApp Virtual Numbers",
    moniepoint: "Moniepoint Business Loan Assistance",
    solutions: "Other Business & Digital Solutions"
  };
  const titleBase = document.getElementById("uploadTitleInput").value.trim() || serviceMap[service];
  const caption = document.getElementById("uploadCaptionInput").value.trim() || "Official portfolio showcase by KINGSPARK GLOBAL VENTURES LIMITED.";

  const items = getPortfolioItems();
  let processed = 0;

  files.forEach((file, idx) => {
    const reader = new FileReader();
    reader.onload = function(e) {
      const img = new Image();
      img.onload = function() {
        const canvas = document.createElement("canvas");
        const maxW = 900;
        const scale = Math.min(1, maxW / img.width);
        canvas.width = img.width * scale;
        canvas.height = img.height * scale;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        const compressed = canvas.toDataURL("image/jpeg", 0.82);

        items.unshift({
          id: "item-" + Date.now() + "-" + idx,
          service,
          serviceName: serviceMap[service],
          title: files.length > 1 ? `${titleBase} #${idx + 1}` : titleBase,
          caption,
          img: compressed
        });

        processed++;
        if (processed === files.length) {
          savePortfolioItems(items);
          renderPortfolio("all");
          renderAdminList();
          alert(processed + " image(s) added! Click 'Export Updated Website (.html)' to save your permanent file for Netlify.");
        }
      };
      img.src = e.target.result;
    };
    reader.readAsDataURL(file);
  });
}

function renderAdminList() {
  const box = document.getElementById("adminManageList");
  if (!box) return;
  const items = getPortfolioItems();
  box.innerHTML = items.map(item => `
    <div style="display:flex; align-items:center; justify-content:space-between; gap:12px; padding:10px; border-bottom:1px solid rgba(212,175,55,0.18);">
      <div style="display:flex; align-items:center; gap:12px;">
        <img src="${item.img}" style="width:48px; height:48px; object-fit:cover; border-radius:8px;">
        <div>
          <div style="font-size:0.88rem; font-weight:600; color:#f4f1ea;">${item.title}</div>
          <div style="font-size:0.74rem; color:#d4af37;">${item.serviceName}</div>
        </div>
      </div>
      <button onclick="deletePortfolioItem('${item.id}')" style="background:rgba(239,68,68,0.15); border:1px solid rgba(239,68,68,0.45); color:#fca5a5; padding:6px 12px; border-radius:8px; cursor:pointer; font-size:0.76rem;">Remove</button>
    </div>
  `).join("");
}

function deletePortfolioItem(id) {
  const updated = getPortfolioItems().filter(i => i.id !== id);
  savePortfolioItems(updated);
  renderPortfolio("all");
  renderAdminList();
}

function exportStandaloneHtml() {
  const currentItems = JSON.stringify(getPortfolioItems());
  let docHtml = "<!DOCTYPE html>\n" + document.documentElement.outerHTML;
  docHtml = docHtml.replace(/const DEFAULT_PORTFOLIO = [\s\S]*?;/, "const DEFAULT_PORTFOLIO = " + currentItems + ";");
  const blob = new Blob([docHtml], { type: "text/html;charset=utf-8" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "index.html";
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
}

/* Cinematic Full-Hero Ambient Slideshow of All 90 Images */
function initHeroAmbientMotion() {
  const hero = document.querySelector(".hero");
  if (!hero) return;

  // Inject logo.png into navbar brand crest
  document.querySelectorAll(".brand-crest").forEach(crest => {
    crest.innerHTML = `<img src="images/logo.png" alt="KINGSPARK Logo" style="width:100%;height:100%;object-fit:cover;border-radius:12px;" onerror="this.parentElement.textContent='K'">`;
  });

  const slides = getPortfolioItems();
  const stage = document.createElement("div");
  stage.className = "hero-ambient-stage";
  stage.innerHTML = `
    <div class="hero-ambient-slide active" id="heroSlideA" style="background-image:url('images/hero.png')"></div>
    <div class="hero-ambient-slide" id="heroSlideB"></div>
    <div class="hero-ambient-vignette"></div>
    <div class="hero-ambient-caption" id="heroSlideCaption">
      <span class="ambient-pill">KINGSPARK GLOBAL SHOWCASE</span>
      <strong id="heroSlideTitle">Global Business &amp; Digital Excellence</strong>
    </div>
  `;
  hero.insertBefore(stage, hero.firstChild);

  let idx = 0;
  let useA = true;
  const slideA = document.getElementById("heroSlideA");
  const slideB = document.getElementById("heroSlideB");
  const capTitle = document.getElementById("heroSlideTitle");
  const capWrap = document.getElementById("heroSlideCaption");

  setInterval(() => {
    idx = (idx + 1) % slides.length;
    const item = slides[idx];
    const incoming = useA ? slideB : slideA;
    const outgoing = useA ? slideA : slideB;

    incoming.style.backgroundImage = `url('${item.img}')`;
    incoming.classList.remove("ken-burns");
    void incoming.offsetWidth;
    incoming.classList.add("active", "ken-burns");
    outgoing.classList.remove("active");

    if (capWrap && capTitle) {
      capWrap.classList.remove("visible");
      setTimeout(() => {
        capTitle.textContent = `${item.serviceName} — ${item.title}`;
        capWrap.classList.add("visible");
      }, 450);
    }

    useA = !useA;
  }, 5200);
}

document.addEventListener("DOMContentLoaded", () => {
  renderPortfolio("all");
  initHeroAmbientMotion();
});