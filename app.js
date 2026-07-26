const projects = [
  {
    id: "space",
    title: "Space Elevator Climber Systems",
    category: ["research", "energy"],
    signal: "IPMSM motor design, laser beaming, onboard energy storage",
    summary:
      "Research with ISEC on power optimization and energy transfer for a 20 tonne space elevator climber.",
    metrics: [
      ["+155%", "torque increase"],
      ["-23%", "mass reduction"],
      ["95%", "dual-beam FEL transmission efficiency"]
    ],
    detail:
      "Designed motor and power-system concepts for climber architectures where every kilogram and every watt matters. The work connects electrical machine design, high-efficiency energy transfer, and mission-scale reliability.",
    links: [
      ["ISEC certificate", "https://drive.google.com/file/d/101bijkXEBoFR0qqpF6gvSjCIlFBuIris/view?usp=drive_link"],
      ["Motor design report", "https://www.isec.org/s/ISEC2025-Intern-Efficient-Motor-Design-for-Space-Elevator-Climbers.pdf"],
      ["Energy transfer report", "https://www.isec.org/s/ISEC2025-Intern-Climber-Energy-Transfer-and-Storage-Methods.pdf"]
    ]
  },
  {
    id: "control",
    title: "Approximation-Free Nonlinear Control",
    category: ["research"],
    signal: "Constrained unknown nonlinear systems, PPC, Lyapunov stability",
    summary:
      "B.Tech thesis on controllers that handle prescribed performance constraints without approximation layers.",
    metrics: [
      ["2", "benchmark systems"],
      ["PPC", "constraint handling"],
      ["NIT", "Hamirpur thesis"]
    ],
    detail:
      "Built and validated a control strategy on magnetic levitation and artificial pancreas models, focusing on error minimization and constraint satisfaction under uncertainty.",
    links: [
      ["Presentation slides", "https://drive.google.com/file/d/1egAdxSm7kPTH5q5FvjZfMQQ-3sUM3W6x/view?usp=drive_link"],
      ["Full thesis report", "https://drive.google.com/file/d/1PFfMjps_P5NJa1NmKX790HMljlMCzKBy/view?usp=drive_link"]
    ]
  },
  {
    id: "jsw",
    title: "JSW Energy Hydro Systems",
    category: ["energy"],
    signal: "Electrical design, equipment selection, commissioning, O&M",
    summary:
      "Assistant Manager work across Bhavali PSP, Karcham Mini HEP, Tedong HEP, and Baspa-II HEP.",
    metrics: [
      ["1500 MW", "Bhavali PSP"],
      ["300 MW", "Baspa-II HEP"],
      ["150 MW", "Tedong HEP"]
    ],
    detail:
      "Work on electrical design, standards compliance, commissioning, shift operations, plant O&M, and hydro project reliability across JSW Energy sites.",
    links: [
      ["JSW Energy proof", "https://drive.google.com/file/d/1zgCPt2AtdUzhqB8Pxm-CpXL5S3UBzZYL/view?usp=drive_link"]
    ]
  },
  {
    id: "microbot",
    title: "Microbot Tracking + Magnetic Field Control",
    category: ["research", "robotics"],
    signal: "Video analysis, DAQ integration, three-coil magnetic manipulation",
    summary:
      "Software for live microbot analysis, tracking, recording, and magnetic actuation at Theranautilus.",
    metrics: [
      ["96.56%", "tracking accuracy"],
      ["83%", "movement reliability"],
      ["3", "coil manipulation system"]
    ],
    detail:
      "Developed a live analysis system that connected visual tracking to magnetic field control, enabling precise microbot movement experiments from recorded and live video data.",
    links: [
      ["Theranautilus proof", "https://drive.google.com/file/d/1FcE88VS51uns26j2CcEVm6IBV9Lge9S_/view?usp=sharing"],
      ["Related microbot paper", "https://ieeexplore.ieee.org/abstract/document/9870491"]
    ]
  },
  {
    id: "isro",
    title: "Robotic Arm for Propellant Bowl Cleaning",
    category: ["robotics", "ai"],
    signal: "Jetson Nano, ZED stereo camera, point clouds, segmentation",
    summary:
      "Industrial training at SDSC SHAR, ISRO, building a perception-guided robotic cleaning system.",
    metrics: [
      ["3D", "point cloud mapping"],
      ["ZED", "stereo vision"],
      ["Jetson", "edge processing"]
    ],
    detail:
      "Used real-time image processing to map propellant bowls and segment grey residue from clean surfaces, turning vision into an actionable robotic cleaning workflow.",
    links: [
      ["ISRO proof", "https://drive.google.com/file/d/1jns5Hd6oUJYqn4wIM5l14Y4MxVXbcv22/view?usp=drive_link"]
    ]
  },
  {
    id: "iisclia",
    title: "Digital Lock-In Amplifier",
    category: ["research", "energy"],
    signal: "FPGA DSP pipelines, 100 MHz extraction, MATLAB validation",
    summary:
      "IISc Bangalore research work for real-time multi-signal extraction and analysis.",
    metrics: [
      ["100 MHz", "analysis range"],
      ["95%", "correlation accuracy"],
      ["FPGA", "parallel DSP"]
    ],
    detail:
      "Built an FPGA-based digital lock-in amplifier for extracting weak signals in real time, adapted toward laser-based optical detection studies of nitrogen-vacancy centers in diamond.",
    links: [
      ["IISc proof", "https://drive.google.com/file/d/1sj-z0QhD62B70-nV3YDzph5N2ppAeQst/view?usp=drive_link"],
      ["Related IEEE paper", "https://ieeexplore.ieee.org/abstract/document/9870491"],
      ["Related AIP paper", "https://pubs.aip.org/aapt/ajp/article-abstract/86/3/225/1057241/Little-bits-of-diamond-Optically-detected-magnetic?redirectedFrom=fulltext"]
    ]
  },
  {
    id: "brain",
    title: "Brain Controlled Drone",
    category: ["robotics", "ai"],
    signal: "EEG, FFT features, MLP classification, drone commands",
    summary:
      "A drone control pipeline that turns filtered EEG brain signals into classified control commands.",
    metrics: [
      ["EEG", "signal acquisition"],
      ["FFT", "feature extraction"],
      ["MLP", "command classifier"]
    ],
    detail:
      "Captured raw EEG signals, filtered them with a digital bandpass Butterworth filter, extracted beta and gamma wave features, and trained an MLP to classify control intentions.",
    links: []
  },
  {
    id: "slam",
    title: "2D SLAM Mobile Robot",
    category: ["robotics"],
    signal: "ROS, Gazebo, LIDAR, IMU, wheel encoders, EKF, GMapping",
    summary:
      "Simulated mobile robot with multi-sensor fusion and real-time occupancy grid mapping.",
    metrics: [
      ["ROS", "simulation stack"],
      ["EKF", "pose estimation"],
      ["RViz", "map visualization"]
    ],
    detail:
      "Integrated sensor plugins and URDF models in Gazebo, fused LIDAR, IMU, and encoder data, optimized GMapping, and visualized robot localization and maps in RViz.",
    links: []
  },
  {
    id: "rollerball",
    title: "AI Bot for Rollerball",
    category: ["ai"],
    signal: "Minimax, alpha-beta pruning, heuristics, MCTS experiments",
    summary:
      "Game AI exploring advanced search and strategy optimization for efficient gameplay.",
    metrics: [
      ["Search", "adversarial planning"],
      ["MCTS", "experiments"],
      ["NN", "strategy exploration"]
    ],
    detail:
      "Implemented Minimax and Alpha-Beta Pruning with custom heuristic evaluation and a getBestMove function, then explored neural networks and Monte Carlo Tree Search for stronger play.",
    links: []
  },
  {
    id: "gesture",
    title: "Hand Gesture Presentation Software",
    category: ["robotics", "ai"],
    signal: "Computer vision, drawing, navigation, zoom, undo, highlighting",
    summary:
      "Real-time gesture recognition system for hands-free control and live annotation of presentations.",
    metrics: [
      ["97.5%", "hand tracking accuracy"],
      ["Live", "annotation"],
      ["CV", "gesture detection"]
    ],
    detail:
      "Created a gesture interface for drawing, annotating, navigating slides, highlighting, underlining, zooming, and undoing drawings during presentations.",
    links: [
      ["Related citation", "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=wsMAWL0AAAAJ&citation_for_view=wsMAWL0AAAAJ:Se3iqnhoufwC"]
    ]
  },
  {
    id: "quad",
    title: "Sprawling-Type Quadruped Bot",
    category: ["robotics"],
    signal: "IK, PID, IMU feedback, rough terrain testing",
    summary:
      "Four-legged exploration robot designed for stable walking and balance across uneven surfaces.",
    metrics: [
      ["90%", "rough surface success"],
      ["IK", "leg control"],
      ["IMU", "balance feedback"]
    ],
    detail:
      "Implemented inverse kinematics and PID control with IMU orientation feedback to improve locomotion efficiency and stability across real-world terrain tests.",
    links: [
      ["Project link", "https://drive.google.com/drive/folders/14D4R6pUI8pmhhOCqf5zuYVOEk6r8G1Km"]
    ]
  },
  {
    id: "robosoc",
    title: "ROBOSOC Leadership + RoboWeek 2.0",
    category: ["robotics"],
    signal: "Workshops, mentoring, competition demos, event execution",
    summary:
      "Core Coordinator at Robotics Society, NIT Hamirpur, leading workshops and large technical events.",
    metrics: [
      ["800+", "workshop participants"],
      ["4,000+", "RoboWeek participants"],
      ["1st", "Nimbus exhibition prize"]
    ],
    detail:
      "Mentored juniors, conducted robotics workshops, led public demonstrations, coordinated RoboWeek 2.0, and won first prize at Nimbus for a facial and voice cloning system demo.",
    links: [
      ["Nimbus proof", "https://drive.google.com/file/d/1Xrt5WvYF94ymWopPi3C2LHYcAUk3IbZT/view?usp=drive_link"]
    ]
  }
];

const panel = document.querySelector("#projectPanel");
const grid = document.querySelector("#projectGrid");
const vaultGrid = document.querySelector("#vaultGrid");
const modal = document.querySelector("#modal");
const modalBody = document.querySelector("#modalBody");
const closeModal = document.querySelector("#closeModal");
const nodeButtons = [...document.querySelectorAll(".map-node")];
const missionMap = document.querySelector(".mission-map");
const randomMission = document.querySelector("#randomMission");
const pulseMode = document.querySelector("#pulseMode");
const consoleReadout = document.querySelector("#consoleReadout");
const powerLevel = document.querySelector("#powerLevel");
let activeProjectId = "space";

function tagsFor(project) {
  return project.category.map((tag) => `<span class="tag">${tag}</span>`).join("");
}

function linksFor(project) {
  if (!project.links.length) {
    return '<span class="tag">More media can be added here</span>';
  }
  return project.links
    .map(([label, href]) => `<a class="button ghost" href="${href}" target="_blank" rel="noreferrer">${label}</a>`)
    .join("");
}

function renderPanel(project) {
  activeProjectId = project.id;
  panel.innerHTML = `
    <div class="tag-row">${tagsFor(project)}</div>
    <h3>${project.title}</h3>
    <p>${project.signal}</p>
    <div class="metric-board">
      ${project.metrics
        .map(([value, label]) => `<div class="metric"><strong>${value}</strong><span>${label}</span></div>`)
        .join("")}
    </div>
    <p>${project.detail}</p>
    <div class="link-row">${linksFor(project)}</div>
  `;
  nodeButtons.forEach((button) => button.classList.toggle("active", button.dataset.project === project.id));
  consoleReadout.textContent = `${project.title} loaded: ${project.signal}.`;
  powerLevel.style.width = `${Math.min(96, 38 + project.metrics.length * 16 + project.title.length)}%`;
}

function renderGrid(filter = "all") {
  grid.innerHTML = projects
    .map(
      (project) => `
        <button class="project-card" data-project="${project.id}" data-category="${project.category.join(" ")}"
          ${filter !== "all" && !project.category.includes(filter) ? "hidden" : ""}>
          <div class="card-tags">${tagsFor(project)}</div>
          <strong>${project.title}</strong>
          <p>${project.summary}</p>
        </button>
      `
    )
    .join("");
}

function renderVault() {
  const links = projects.flatMap((project) =>
    project.links.map(([label, href]) => ({ label, href, project: project.title }))
  );
  vaultGrid.innerHTML = links
    .map(
      (link) => `
        <a class="vault-item" href="${link.href}" target="_blank" rel="noreferrer">
          <span>${link.project}</span>
          <strong>${link.label}</strong>
        </a>
      `
    )
    .join("");
}

function openProject(project) {
  modalBody.innerHTML = `
    <div class="tag-row">${tagsFor(project)}</div>
    <h2 id="modalTitle">${project.title}</h2>
    <p>${project.detail}</p>
    <div class="metric-board">
      ${project.metrics
        .map(([value, label]) => `<div class="metric"><strong>${value}</strong><span>${label}</span></div>`)
        .join("")}
    </div>
    <div class="link-row">${linksFor(project)}</div>
  `;
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
}

document.addEventListener("click", (event) => {
  const filterButton = event.target.closest(".filter");
  const card = event.target.closest(".project-card");
  const node = event.target.closest(".map-node, .signal");
  const timeCard = event.target.closest(".time-card");

  if (filterButton) {
    document.querySelectorAll(".filter").forEach((button) => button.classList.remove("active"));
    filterButton.classList.add("active");
    renderGrid(filterButton.dataset.filter);
  }

  if (card) {
    const project = projects.find((item) => item.id === card.dataset.project);
    renderPanel(project);
    openProject(project);
  }

  if (node) {
    const project = projects.find((item) => item.id === node.dataset.project || item.id === node.dataset.target);
    if (project) {
      renderPanel(project);
      document.querySelector("#missions").scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  if (timeCard) {
    timeCard.animate(
      [
        { transform: "translateX(0)", borderColor: "rgba(246, 241, 232, 0.15)" },
        { transform: "translateX(8px)", borderColor: "rgba(79, 227, 193, 0.75)" },
        { transform: "translateX(0)", borderColor: "rgba(246, 241, 232, 0.15)" }
      ],
      { duration: 440, easing: "ease-out" }
    );
  }

  if (!event.target.closest("a")) {
    makeBurst(event.clientX, event.clientY);
  }
});

randomMission.addEventListener("click", () => {
  const currentIndex = projects.findIndex((project) => project.id === activeProjectId);
  const offset = Math.floor(Math.random() * (projects.length - 1)) + 1;
  const project = projects[(currentIndex + offset) % projects.length];
  renderPanel(project);
  const card = document.querySelector(`[data-project="${project.id}"]`);
  card?.animate(
    [
      { transform: "scale(1)" },
      { transform: "scale(1.035)" },
      { transform: "scale(1)" }
    ],
    { duration: 520, easing: "ease-out" }
  );
});

pulseMode.addEventListener("click", () => {
  missionMap.classList.toggle("pulse-mode");
  pulseMode.textContent = missionMap.classList.contains("pulse-mode") ? "Calm Map" : "Pulse Map";
  consoleReadout.textContent = missionMap.classList.contains("pulse-mode")
    ? "Pulse mode engaged. Nodes are broadcasting."
    : "Pulse mode disengaged. Map returned to scan mode.";
});

function makeBurst(x, y) {
  if (!x && !y) return;
  for (let i = 0; i < 9; i += 1) {
    const dot = document.createElement("span");
    const angle = (Math.PI * 2 * i) / 9;
    const distance = 22 + Math.random() * 32;
    dot.className = "burst";
    dot.style.left = `${x}px`;
    dot.style.top = `${y}px`;
    dot.style.setProperty("--dx", `${Math.cos(angle) * distance}px`);
    dot.style.setProperty("--dy", `${Math.sin(angle) * distance}px`);
    document.body.append(dot);
    dot.addEventListener("animationend", () => dot.remove(), { once: true });
  }
}

document.addEventListener("pointermove", (event) => {
  const card = event.target.closest(".project-card");
  if (!card) return;
  const rect = card.getBoundingClientRect();
  const x = (event.clientX - rect.left) / rect.width - 0.5;
  const y = (event.clientY - rect.top) / rect.height - 0.5;
  card.style.transform = `rotateX(${-y * 5}deg) rotateY(${x * 7}deg) translateY(-2px)`;
});

document.addEventListener("pointerout", (event) => {
  const card = event.target.closest(".project-card");
  if (card) card.style.transform = "";
});

closeModal.addEventListener("click", () => {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
});

modal.addEventListener("click", (event) => {
  if (event.target === modal) closeModal.click();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && modal.classList.contains("open")) closeModal.click();
});

const canvas = document.querySelector("#starfield");
const ctx = canvas.getContext("2d");
let stars = [];
let pointer = { x: 0.5, y: 0.5 };

function resizeCanvas() {
  const ratio = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = window.innerWidth * ratio;
  canvas.height = window.innerHeight * ratio;
  canvas.style.width = `${window.innerWidth}px`;
  canvas.style.height = `${window.innerHeight}px`;
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  stars = Array.from({ length: Math.floor(window.innerWidth / 8) }, () => ({
    x: Math.random() * window.innerWidth,
    y: Math.random() * window.innerHeight,
    z: Math.random() * 1 + 0.2,
    hue: Math.random() > 0.72 ? 168 : 39
  }));
}

function animateStars() {
  ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
  for (const star of stars) {
    star.y += star.z * 0.28;
    star.x += (pointer.x - 0.5) * star.z * 0.35;
    if (star.y > window.innerHeight + 8) star.y = -8;
    if (star.x < -8) star.x = window.innerWidth + 8;
    if (star.x > window.innerWidth + 8) star.x = -8;
    ctx.beginPath();
    ctx.fillStyle = `hsla(${star.hue}, 95%, 70%, ${0.2 + star.z * 0.42})`;
    ctx.arc(star.x, star.y, star.z * 1.6, 0, Math.PI * 2);
    ctx.fill();
  }
  requestAnimationFrame(animateStars);
}

window.addEventListener("resize", resizeCanvas);
window.addEventListener("pointermove", (event) => {
  pointer = { x: event.clientX / window.innerWidth, y: event.clientY / window.innerHeight };
});

resizeCanvas();
animateStars();
renderGrid();
renderVault();
renderPanel(projects[0]);
