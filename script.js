document.addEventListener("DOMContentLoaded", () => {
  const root = document.documentElement;
  const themeToggle = document.getElementById("theme-toggle");
  const mobileToggle = document.getElementById("mobile-menu-toggle");
  const mobileDrawer = document.getElementById("mobile-drawer");
  const printBtn = document.getElementById("print-btn");
  const vcardBtn = document.getElementById("download-vcard-btn");
  const yearEl = document.getElementById("year");
  const toastEl = document.getElementById("toast");
  const progressBar = document.getElementById("scroll-progress-bar");

  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Scroll Progress
  function updateScrollProgress() {
    if (!progressBar) return;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.min(100, (window.scrollY / docHeight) * 100) : 0;
    progressBar.style.width = `${pct}%`;
  }
  window.addEventListener("scroll", updateScrollProgress, { passive: true });
  updateScrollProgress();

  // Theme Toggle
  const savedTheme = localStorage.getItem("resume-theme");
  if (savedTheme === "light" || savedTheme === "dark") {
    root.setAttribute("data-theme", savedTheme);
  }

  function toggleTheme() {
    const current = root.getAttribute("data-theme") === "light" ? "light" : "dark";
    const next = current === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    localStorage.setItem("resume-theme", next);
    showToast(`Theme switched to ${next}`);
  }
  if (themeToggle) themeToggle.addEventListener("click", toggleTheme);

  // Mobile Menu
  if (mobileToggle && mobileDrawer) {
    mobileToggle.addEventListener("click", () => {
      const expanded = mobileToggle.getAttribute("aria-expanded") === "true";
      mobileToggle.setAttribute("aria-expanded", String(!expanded));
      mobileDrawer.hidden = expanded;
    });
    mobileDrawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mobileToggle.setAttribute("aria-expanded", "false");
        mobileDrawer.hidden = true;
      });
    });
  }

  // Toast
  let toastTimer;
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 2300);
  }

  // Clipboard Copy
  async function copyValue(value) {
    if (!value) return;
    try {
      await navigator.clipboard.writeText(value);
      showToast(`Copied: ${value}`);
    } catch {
      showToast(`Value: ${value}`);
    }
  }
  document.querySelectorAll("[data-copy]").forEach((btn) => {
    btn.addEventListener("click", () => copyValue(btn.getAttribute("data-copy")));
  });

  // vCard Download
  function downloadVCard() {
    const vcard = [
      "BEGIN:VCARD",
      "VERSION:3.0",
      "N:K V;Shashank;;;",
      "FN:Shashank K V",
      "ORG:Tata Consultancy Services (TCS)",
      "TITLE:Application Support Engineer | Production Support Engineer",
      "TEL;TYPE=CELL:+919902269678",
      "EMAIL;TYPE=INTERNET:Shashankgowda7214@gmail.com",
      "END:VCARD",
    ].join("\r\n");

    const blob = new Blob([vcard], { type: "text/vcard;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "Shashank_KV.vcf";
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast("Downloaded Shashank_KV.vcf");
  }
  if (vcardBtn) vcardBtn.addEventListener("click", downloadVCard);
  if (printBtn) printBtn.addEventListener("click", () => window.print());

  // Production Architecture Topology
  const topoData = {
    security: {
      kicker: "LAYER 01 // SECURITY & CONNECTIVITY",
      title: "SSL/TLS Certificates, Keystores & Secure Communication",
      desc: "Managed SSL/TLS certificates, WebLogic keystores, connectivity troubleshooting, and secure application communication across enterprise telecom services.",
      tags: ["SSL/TLS", "Certificate Management", "WebLogic Keystores", "Connectivity Troubleshooting", "Secure Application Communication"],
    },
    middleware: {
      kicker: "LAYER 02 // MIDDLEWARE & DEPLOYMENTS",
      title: "Oracle WebLogic Administration, JARVIS & Deployments",
      desc: "Handled WebLogic server administration, JARVIS monitoring, JAR file deployments, application configuration, and server health monitoring.",
      tags: ["WebLogic", "JARVIS", "JAR File Deployment", "Application Configuration", "Server Monitoring"],
    },
    os: {
      kicker: "LAYER 03 // OPERATING SYSTEMS & AUTOMATION",
      title: "Linux Administration, Oracle Linux Migration & Shell Scripting",
      desc: "Performed Linux, Oracle Linux, and Unix administration, Oracle Linux migration support, shell scripting, script execution, and process automation.",
      tags: ["Linux", "Oracle Linux", "Unix", "Shell Scripting", "Process Automation"],
    },
    database: {
      kicker: "LAYER 04 // DATABASES & BACKEND VALIDATION",
      title: "Oracle Database, PL/SQL Queries & Backend Troubleshooting",
      desc: "Executed PL/SQL and SQL queries for backend troubleshooting, query analysis, and production data validation.",
      tags: ["Oracle Database", "PL/SQL", "SQL", "Database Troubleshooting", "Query Analysis"],
    },
    observability: {
      kicker: "LAYER 05 // MONITORING, LOGGING & ITSM",
      title: "Dynatrace, Splunk Observability & ServiceNow SLA Operations",
      desc: "Monitored enterprise applications using Dynatrace, Splunk, and JARVIS while managing incidents, changes, service requests, and SLA targets in ServiceNow.",
      tags: ["Dynatrace", "Splunk", "ServiceNow", "SLA Monitoring", "Root Cause Analysis (RCA)"],
    },
  };

  const topoNodes = document.querySelectorAll(".topo-node");
  const topoKicker = document.getElementById("topo-kicker");
  const topoTitle = document.getElementById("topo-title");
  const topoDesc = document.getElementById("topo-desc");
  const topoTags = document.getElementById("topo-tags");

  topoNodes.forEach((node) => {
    node.addEventListener("click", () => {
      const layer = node.getAttribute("data-layer");
      const data = topoData[layer];
      if (!data) return;

      topoNodes.forEach((n) => {
        const active = n === node;
        n.classList.toggle("is-active", active);
        n.setAttribute("aria-selected", String(active));
      });

      if (topoKicker) topoKicker.textContent = data.kicker;
      if (topoTitle) topoTitle.textContent = data.title;
      if (topoDesc) topoDesc.textContent = data.desc;
      if (topoTags) {
        topoTags.innerHTML = "";
        data.tags.forEach((t) => {
          const span = document.createElement("span");
          span.textContent = t;
          topoTags.appendChild(span);
        });
      }
    });
  });

  // Skills Matrix Filter & Search
  const filterPills = document.querySelectorAll(".filter-pill");
  const skillCards = document.querySelectorAll(".skill-card");
  const skillSearch = document.getElementById("skill-search");
  const skillsCount = document.getElementById("skills-count");
  const skillsEmpty = document.getElementById("skills-empty");
  const resetSkillsBtn = document.getElementById("reset-skills-btn");
  let activeGroup = "all";

  function applySkillFilters() {
    const query = (skillSearch ? skillSearch.value : "").trim().toLowerCase();
    let visible = 0;

    skillCards.forEach((card) => {
      const group = card.getAttribute("data-group") || "";
      const groupOk = activeGroup === "all" || group === activeGroup;
      const title = (card.querySelector("h3")?.textContent || "").toLowerCase();
      let textOk = query === "" || title.includes(query);

      card.querySelectorAll(".tag").forEach((tag) => {
        const match = query !== "" && (tag.textContent || "").toLowerCase().includes(query);
        tag.classList.toggle("is-match", match);
        if (match) textOk = true;
      });

      const show = groupOk && textOk;
      card.hidden = !show;
      if (show) visible += 1;
    });

    if (skillsCount) skillsCount.textContent = `${visible} / ${skillCards.length} domains`;
    if (skillsEmpty) skillsEmpty.hidden = visible > 0;
  }

  filterPills.forEach((pill) => {
    pill.addEventListener("click", () => {
      filterPills.forEach((p) => p.classList.remove("is-active"));
      pill.classList.add("is-active");
      activeGroup = pill.getAttribute("data-filter") || "all";
      applySkillFilters();
    });
  });

  if (skillSearch) skillSearch.addEventListener("input", applySkillFilters);
  if (resetSkillsBtn) {
    resetSkillsBtn.addEventListener("click", () => {
      activeGroup = "all";
      if (skillSearch) skillSearch.value = "";
      filterPills.forEach((p) => p.classList.toggle("is-active", p.getAttribute("data-filter") === "all"));
      applySkillFilters();
    });
  }

  // Project Tabs
  const tabBtns = document.querySelectorAll(".tab-btn");
  const panels = {
    responsibilities: document.getElementById("panel-responsibilities"),
    summary: document.getElementById("panel-summary"),
    lifecycle: document.getElementById("panel-lifecycle"),
  };

  tabBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.getAttribute("data-tab");
      tabBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", String(active));
      });
      Object.entries(panels).forEach(([key, panel]) => {
        if (!panel) return;
        panel.hidden = key !== target;
        panel.classList.toggle("is-active", key === target);
      });
    });
  });

  // Interactive Ops CLI
  const cliOutput = document.getElementById("cli-output");
  const cliForm = document.getElementById("cli-form");
  const cliInput = document.getElementById("cli-input");
  const cliClearBtn = document.getElementById("cli-clear-btn");

  const cliCommands = {
    help: "Available commands: whoami, skills, experience, project, education, contact, clear",
    whoami: "Shashank K V — Application Support Engineer | Production Support Engineer (3.8 years experience)",
    skills: [
      "- Support & ITSM: Incident/Problem Management, RCA, ServiceNow, SLA Monitoring",
      "- OS & Scripting: Linux, Oracle Linux, Unix, Shell Scripting, Process Automation",
      "- Middleware: WebLogic, JARVIS, JAR File Deployment, Application Configuration",
      "- Databases: Oracle Database, PL/SQL, SQL, Query Analysis",
      "- Monitoring & Security: Dynatrace, Splunk, Log Analysis, SSL/TLS, Keystores",
    ].join("\n"),
    experience: [
      "Tata Consultancy Services (TCS) | Oct 2022 - July 01 2026",
      "Role: Application Support Engineer / Production Support Engineer",
      "Client: British Telecommunications (BT) — 24x7 Production Environment",
    ].join("\n"),
    project: "British Telecommunications (BT): Mission-critical telecom support with Dynatrace, Splunk, JARVIS, WebLogic, Oracle Linux, PL/SQL, ServiceNow & RCA.",
    education: "Bachelor of Engineering (Marine Engineering) — Srinivas Institute of Technology (2018-2022)",
    contact: "Phone: +91 9902269678 | Email: Shashankgowda7214@gmail.com | LinkedIn: Shashank K V",
  };

  function appendCli(cmd, response) {
    if (!cliOutput) return;
    const cmdLine = document.createElement("div");
    cmdLine.className = "cli-line-cmd";
    cmdLine.textContent = `shashank@bt-ops:~$ ${cmd}`;
    const resLine = document.createElement("div");
    resLine.className = "cli-line-res";
    resLine.textContent = response;
    cliOutput.append(cmdLine, resLine);
    cliOutput.scrollTop = cliOutput.scrollHeight;
  }

  function runCliCommand(raw) {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;
    if (cmd === "clear") {
      if (cliOutput) cliOutput.innerHTML = "";
      return;
    }
    const output = cliCommands[cmd] || `Command not found: '${cmd}'. Type 'help' for available commands.`;
    appendCli(cmd, output);
  }

  appendCli("whoami", cliCommands.whoami);

  if (cliForm && cliInput) {
    cliForm.addEventListener("submit", (e) => {
      e.preventDefault();
      runCliCommand(cliInput.value);
      cliInput.value = "";
    });
  }
  if (cliClearBtn && cliOutput) {
    cliClearBtn.addEventListener("click", () => {
      cliOutput.innerHTML = "";
    });
  }
  document.querySelectorAll(".cli-chip").forEach((chip) => {
    chip.addEventListener("click", () => runCliCommand(chip.getAttribute("data-cmd") || ""));
  });

  // PDF Preview Modal
  const pdfBackdrop = document.getElementById("pdf-backdrop");
  const closePdfBtn = document.getElementById("close-pdf-btn");
  const pdfTriggers = [
    document.getElementById("open-pdf-modal-btn"),
    document.getElementById("hero-pdf-btn"),
    document.getElementById("contact-pdf-btn"),
  ];

  function openPdfModal() {
    if (pdfBackdrop) pdfBackdrop.hidden = false;
  }
  function closePdfModal() {
    if (pdfBackdrop) pdfBackdrop.hidden = true;
  }
  pdfTriggers.forEach((el) => {
    if (el) el.addEventListener("click", openPdfModal);
  });
  if (closePdfBtn) closePdfBtn.addEventListener("click", closePdfModal);
  if (pdfBackdrop) {
    pdfBackdrop.addEventListener("click", (e) => {
      if (e.target === pdfBackdrop) closePdfModal();
    });
  }

  // Command Palette
  const paletteBackdrop = document.getElementById("palette-backdrop");
  const openPaletteBtn = document.getElementById("open-palette-btn");
  const closePaletteBtn = document.getElementById("close-palette-btn");
  const paletteSearch = document.getElementById("palette-search");
  const paletteItems = document.querySelectorAll("#palette-list li");

  function openPalette() {
    if (!paletteBackdrop) return;
    paletteBackdrop.hidden = false;
    if (paletteSearch) {
      paletteSearch.value = "";
      paletteItems.forEach((li) => {
        li.hidden = false;
      });
      paletteSearch.focus();
    }
  }
  function closePalette() {
    if (paletteBackdrop) paletteBackdrop.hidden = true;
  }

  if (openPaletteBtn) openPaletteBtn.addEventListener("click", openPalette);
  if (closePaletteBtn) closePaletteBtn.addEventListener("click", closePalette);
  if (paletteBackdrop) {
    paletteBackdrop.addEventListener("click", (e) => {
      if (e.target === paletteBackdrop) closePalette();
    });
  }
  if (paletteSearch) {
    paletteSearch.addEventListener("input", () => {
      const q = paletteSearch.value.trim().toLowerCase();
      paletteItems.forEach((li) => {
        li.hidden = q !== "" && !(li.textContent || "").toLowerCase().includes(q);
      });
    });
  }

  document.querySelectorAll("#palette-list button").forEach((btn) => {
    btn.addEventListener("click", () => {
      const action = btn.getAttribute("data-action") || "";
      closePalette();
      if (action.startsWith("nav:")) {
        const target = document.querySelector(action.slice(4));
        if (target) target.scrollIntoView({ behavior: "smooth" });
      } else if (action.startsWith("copy:")) {
        copyValue(action.slice(5));
      } else if (action === "pdf") {
        openPdfModal();
      } else if (action === "vcard") {
        downloadVCard();
      } else if (action === "theme") {
        toggleTheme();
      } else if (action === "print") {
        window.print();
      }
    });
  });

  document.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      if (paletteBackdrop?.hidden) openPalette();
      else closePalette();
    } else if (e.key === "Escape") {
      closePalette();
      closePdfModal();
    }
  });

  // Scroll Spy & Reveal
  const sections = document.querySelectorAll("main section[id]");
  const navLinks = document.querySelectorAll(".desktop-nav .nav-link");
  const secObs = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute("id");
          navLinks.forEach((l) => l.classList.toggle("is-active", l.getAttribute("href") === `#${id}`));
        }
      });
    },
    { rootMargin: "-35% 0px -55% 0px" }
  );
  sections.forEach((s) => secObs.observe(s));

  const revealObs = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08 }
  );
  document.querySelectorAll(".reveal").forEach((el) => revealObs.observe(el));
});
