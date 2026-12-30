"use strict";

const profile = "https://github.com/jtuongdang/";
const projects = [
  {
    name: "CarbonLedger VN", repo: "carbon-ledger-vn", category: "systems",
    stack: ["C#", "React", "TypeScript"],
    summary: "An offline desktop ledger for Scope 1 and 2 emissions at facilities in Vietnam.",
    detail: [
      "CarbonLedger VN uses fuel and electricity invoice data to track Scope 1 and Scope 2 emissions.",
      "The desktop app works offline and supports print preview and draft exports to PDF, Word and Excel."
    ]
  },
  {
    name: "Sentinel", repo: "agent-governance-gateway", category: "ai",
    stack: ["C#", "ASP.NET Core"],
    summary: "A gatekeeper for AI tool calls, with human approvals and an auditable event log.",
    detail: [
      "Sentinel checks policy when an AI agent requests a tool. Larger refunds in the demo require human approval.",
      "Hash-chained audit events support integrity checks. The demo uses simulated orders and payments."
    ]
  },
  {
    name: "SkyBattle 3D", repo: "jiexiang-skybattle-3d", category: "game",
    stack: ["Godot", "C#", "Multiplayer"],
    release: true,
    summary: "An online aerial combat game with 15 aircraft and a dedicated match server.",
    detail: [
      "SkyBattle 3D is an aerial combat game with 15 aircraft for macOS, Windows and iPhone.",
      "The dedicated server resolves hits and damage. The desktop playtest is available from GitHub Releases."
    ]
  },
  {
    name: "FieldService VN", repo: "field-service-VN", category: "systems",
    stack: ["C#", "React", "Offline-first"],
    summary: "Field service for HVAC teams, from dispatch to customer acceptance and accounting handoff.",
    detail: [
      "Dispatchers assign jobs from the office. Technicians can capture checks, photos, voice notes and materials on a phone while offline.",
      "The internal test version demonstrates on-site sign-off and an accounting handoff after sync. The extraction demo uses sample data."
    ]
  },
  {
    name: "Clinic Desktop", repo: "clinic_desktop", category: "systems",
    stack: ["Java", "Spring Boot", "React"],
    summary: "A clinic operations suite with a desktop app, web portals and an iOS app.",
    detail: [
      "Clinic Desktop combines a Java Swing application, patient and staff web portals, an iOS app and an X-ray service.",
      "The interfaces support different roles in clinic operations."
    ]
  },
  {
    name: "AgentForge", repo: "agentforge", category: "ai",
    stack: ["Python", "Git worktree"],
    summary: "Runs coding agents side by side in isolated Git worktrees.",
    detail: [
      "AgentForge gives each coding agent a separate Git worktree to work on the same repository in parallel.",
      "Each task must pass the project checks, and changes require user approval before being pushed."
    ]
  },
  {
    name: "VietTour", repo: "web_manage_booking_tour_travel", category: "systems",
    stack: ["ASP.NET Core", "React"],
    summary: "Tour booking and operations with time-limited reservations and seat capacity checks.",
    detail: [
      "VietTour uses ASP.NET Core 10 and React to support tour booking and trip operations.",
      "Seat reservations expire after a limited period, and capacity checks prevent overselling departures."
    ]
  },
  {
    name: "Chest X-ray Detection", repo: "yolo-unet-cxr-segmentation", category: "ai",
    stack: ["Python", "YOLO11", "U-Net++"],
    summary: "A research experiment in abnormality detection and lung segmentation on chest X-rays.",
    detail: [
      "The research project uses YOLO11 to detect abnormal regions and U-Net++ to segment lung regions.",
      "See the repository for datasets and experimental results. This project is intended for research."
    ]
  },
  {
    name: "ChessMaster Royal Edition", repo: "jiexiangtech-royal-chess", category: "game",
    stack: ["Java", "Chess AI"],
    summary: "A Java desktop chess game with four AI levels and game analysis.",
    detail: [
      "The desktop chess application includes four AI levels and tools for analyzing games.",
      "Online play is in an invite-only beta."
    ]
  }
];

const notes = [
  {
    name: "Sentinel", repo: "agent-governance-gateway",
    title: "Put approvals at the tool boundary",
    detail: [
      "Sentinel evaluates policy at the tool gateway. A refund over the threshold waits for a person to approve it.",
      "The audit trail ties the action to a request and approval. The example uses simulated orders and payments."
    ]
  },
  {
    name: "AgentForge", repo: "agentforge",
    title: "One Git worktree per coding agent",
    detail: [
      "Separate worktrees keep one agent's working files out of another agent's concurrent task.",
      "AgentForge runs project checks on each task and leaves the decision to push with the user."
    ]
  },
  {
    name: "SkyBattle 3D", repo: "jiexiang-skybattle-3d",
    title: "Let the server resolve hits",
    detail: [
      "SkyBattle 3D uses its match server to resolve hits and damage. Players receive their results from the same source.",
      "A dedicated server owns match outcomes. See the repository for the project and its desktop playtest."
    ]
  }
];

const categoryLabels = {
  systems: "Backend & Desktop",
  ai: "Applied AI",
  game: "Games"
};

const grid = document.querySelector("#project-grid");
const noteList = document.querySelector("#note-list");
const filters = document.querySelector("#filters");
const dialog = document.querySelector("#detail");
const close = document.querySelector("#close-detail");
const status = document.querySelector("#project-status");
let selectedFilter = "all";
function element(tag, className, text) {
  const item = document.createElement(tag);
  if (className) item.className = className;
  if (text !== undefined) item.textContent = text;
  return item;
}

function link(label, href, className) {
  const anchor = element("a", className, label);
  anchor.href = href;
  const arrow = element("span", "", "↗");
  arrow.setAttribute("aria-hidden", "true");
  anchor.append(arrow);
  return anchor;
}

function openDetail(item, isNote = false) {
  document.querySelector("#detail-category").textContent = isNote ? item.name : categoryLabels[item.category];
  document.querySelector("#detail-title").textContent = isNote ? item.title : item.name;
  document.querySelector("#detail-body").replaceChildren(...item.detail.map((line) => element("p", "", line)));
  const links = document.querySelector("#detail-links");
  links.replaceChildren(link("View on GitHub", profile + item.repo, "button primary"));
  if (item.release) links.append(link("Desktop playtest", profile + item.repo + "/releases", "text-link"));
  dialog.showModal();
}

function renderProjects() {
  grid.replaceChildren(...projects.map((project) => {
    const card = element("article", "project-card");
    card.dataset.category = project.category;
    const title = element("h3");
    const button = element("button", "open-project", project.name);
    button.type = "button";
    const arrow = element("span", "project-arrow", "↗");
    arrow.setAttribute("aria-hidden", "true");
    button.append(arrow);
    button.addEventListener("click", () => openDetail(project));
    title.append(button);
    const stack = element("ul", "stack");
    stack.append(...project.stack.map((technology) => element("li", "", technology)));
    card.append(
      element("p", "category", categoryLabels[project.category]), title,
      element("p", "summary", project.summary), stack
    );
    return card;
  }));
  applyFilter();
}

function applyFilter() {
  let visible = 0;
  for (const card of grid.children) {
    card.hidden = selectedFilter !== "all" && card.dataset.category !== selectedFilter;
    if (!card.hidden) visible++;
  }
  for (const button of filters.querySelectorAll("button")) {
    button.setAttribute("aria-pressed", String(button.dataset.filter === selectedFilter));
  }
  status.textContent = visible === 1 ? "1 project shown" : visible + " projects shown";
}

function renderNotes() {
  noteList.replaceChildren(...notes.map((note) => {
    const button = element("button", "note-link");
    button.type = "button";
    const arrow = element("span", "", "↗");
    arrow.setAttribute("aria-hidden", "true");
    button.append(element("span", "category", note.name), element("span", "", note.title), arrow);
    button.addEventListener("click", () => openDetail(note, true));
    return button;
  }));
}

filters.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-filter]");
  if (!button) return;
  selectedFilter = button.dataset.filter;
  applyFilter();
});

close.addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});

renderProjects();
renderNotes();
