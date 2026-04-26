const capabilities = [
  {
    id: "agent-systems",
    name: "AI Agent 系统设计",
    level: "Core",
    position: { x: 17, y: 18 },
    summary: "能把模糊任务拆成可执行、可恢复、可验证的 agent 工作流。",
    evidence: [
      "把内容工作站拆成 Source Inbox、Topic、PlatformContent、Agent Backend 等边界清晰的模块。",
      "为抓取类 skill 设计 session lifecycle 和 self-healing 机制，减少人工介入。",
      "在复杂任务中把 LLM 自由发挥收束为 checkpoint 和模板化输出。"
    ],
    talk: "我比较强的是把 AI 从一次性对话变成可持续运行的系统：先定义数据边界，再定义 agent 的动作边界，最后用 checkpoint 和验证把不稳定性收住。"
  },
  {
    id: "data-pipelines",
    name: "数据管道与自动化",
    level: "Core",
    position: { x: 23, y: 36 },
    summary: "能把外部信号采集、清洗、分析、推送做成稳定链路。",
    evidence: [
      "搭过日常化情报管道：抓取、分析、主题生成、Obsidian 推送。",
      "在数据源不稳定时做分层降级，并通过实测返回值决定接口选型。",
      "能把一次性脚本演化成可调度、可观测、可恢复的流程。"
    ],
    talk: "我的管道思路不是只把数据拉下来，而是先定义消费场景，再反推数据结构、失败处理和自动化入口。"
  },
  {
    id: "research",
    name: "研究与信息综合",
    level: "Strong",
    position: { x: 16, y: 56 },
    summary: "能把碎片信息整理成可判断、可复用的研究框架。",
    evidence: [
      "做过产业、Web3、量化、内容增长等主题的多源调研和结构化整理。",
      "习惯区分一手证据、市场预期、二手观点，避免把弱信号当结论。",
      "能把研究结果沉淀成后续系统可调用的知识库。"
    ],
    talk: "我做研究会先分清事实、解释和预测，输出不是资料堆砌，而是能支撑下一步产品或投资动作的判断框架。"
  },
  {
    id: "product-judgment",
    name: "产品判断与取舍",
    level: "Core",
    position: { x: 27, y: 74 },
    summary: "能从真实工作流里识别瓶颈，做小而关键的产品化取舍。",
    evidence: [
      "把内容系统的核心问题从能力不足重新定位为交互摩擦和日常化不足。",
      "优先做 XHS + X 两个平台，而不是一开始扩到所有平台。",
      "把项目原子单位从单篇草稿调整为 Topic + PlatformContent。"
    ],
    talk: "我做产品判断时会先问真实瓶颈在哪里，再决定做什么。很多时候不是加功能，而是重新定义对象和工作流。"
  },
  {
    id: "automation-ops",
    name: "工程化运维意识",
    level: "Useful",
    position: { x: 39, y: 23 },
    summary: "能把个人工具做成长期可维护的本地系统。",
    evidence: [
      "用 launchd、CLI、日志和状态字段把日常流程自动跑起来。",
      "设计过 reauth、audit、fallback 等机制来处理外部平台失效。",
      "会用 progress 文档、session log 和 schema 迁移保持项目连续性。"
    ],
    talk: "我不太喜欢只做 demo，我会顺手把失败路径、状态恢复和长期维护成本一起考虑进去。"
  },
  {
    id: "frontend-product",
    name: "前端产品表达",
    level: "Growing",
    position: { x: 42, y: 59 },
    summary: "能把复杂信息组织成可探索、可判断的界面。",
    evidence: [
      "做过内容工作台 Dashboard、Topic Context 展开、三栏工作台规划。",
      "能根据使用对象选择信息密度，而不是套通用 landing page。",
      "当前这个能力-项目地图就是把简历转成可交互产品的尝试。"
    ],
    talk: "我做前端更关注信息结构：这个页面要帮助别人更快理解复杂经历，而不是只看起来像作品集。"
  }
];

const projects = [
  {
    id: "content-studio",
    name: "Content Studio",
    year: "2026",
    position: { x: 67, y: 18 },
    summary: "一人 MCN 工作站：从外部信号采集到选题、出稿、多平台适配的完整系统。",
    evidence: [
      "覆盖 raw data、intel、topic、platform content 多层对象。",
      "支持 propose、outline、draft、refine 四个生产 checkpoint。",
      "从单次内容工具演化为持续生产系统。"
    ],
    talk: "这个项目最能说明我能把 AI 创作从 prompt 变成产品化工作流：它不是一个生成器，而是一套从信号到发布的生产系统。"
  },
  {
    id: "skill-lifecycle",
    name: "Skill Lifecycle",
    year: "2026",
    position: { x: 79, y: 32 },
    summary: "让依赖登录态的平台 skill 具备检测、重登、审计和自动恢复能力。",
    evidence: [
      "把 session 捕获、验证、过期处理抽成通用 broker。",
      "将用户介入压缩到扫码瞬间，其余 lifecycle 由 agent 承担。",
      "把一次性抓取工具变成可持续维护的工具层。"
    ],
    talk: "这个项目体现的是我处理不稳定外部系统的方式：不是每个 skill 各修各的，而是抽一层 lifecycle 基建。"
  },
  {
    id: "web3-arb",
    name: "Web3 套利研究",
    year: "2025",
    position: { x: 67, y: 47 },
    summary: "围绕资金费率、市场结构和实盘可行性的套利研究与验证。",
    evidence: [
      "关注策略从回测到实盘之间的执行、滑点、风控和资金约束。",
      "研究对象覆盖交易所、资金费率、持仓和市场微结构。",
      "把策略判断放在真实约束里验证，而不是停留在收益曲线。"
    ],
    talk: "这个方向能说明我对策略系统的理解：重点不是发现一个漂亮因子，而是验证它在真实交易约束下能不能活。"
  },
  {
    id: "quant-lab",
    name: "Quant Research Lab",
    year: "2025",
    position: { x: 82, y: 62 },
    summary: "围绕因子、回测、行业轮动和未来函数问题的研究实验。",
    evidence: [
      "关注 per-window ref_date、same-day leak、再平衡语义等细节。",
      "能识别训练记忆和接口能力边界，要求用实测数据做判断。",
      "把量化研究拆成假设、数据、验证和失败归因。"
    ],
    talk: "这个项目更能体现严谨性：我会主动找未来函数、接口假设和回测语义里的坑，而不是只优化结果。"
  },
  {
    id: "feishu-os",
    name: "飞书自动化工作流",
    year: "2026",
    position: { x: 64, y: 76 },
    summary: "围绕文档、知识库、消息、权限和归档的自动化操作层。",
    evidence: [
      "把 AI 产出物自动归档到对应空间和目录结构。",
      "通过 CLI 封装文档创建、读取、导出、权限和消息动作。",
      "让研究报告、内容草稿和项目资料进入统一工作流。"
    ],
    talk: "这个项目说明我会把工具接进真实办公流程，而不是让人手工搬运 AI 的输出。"
  },
  {
    id: "profile-map",
    name: "经历可视化地图",
    year: "Prototype",
    position: { x: 84, y: 82 },
    summary: "把个人能力、项目和经历证据组织成可点击的面试展示页面。",
    evidence: [
      "从线性简历转为能力和项目的双向浏览。",
      "支持面试官按能力、项目或时间线进入材料。",
      "后续可以由结构化文档直接驱动前端展示。"
    ],
    talk: "这个原型本身就是一个产品判断：面试不只是展示内容，更是降低对方理解复杂经历的成本。"
  }
];

const edges = [
  { capability: "agent-systems", project: "content-studio", weight: 3, signal: "Agent 工作流", detail: "把创作流程拆成可执行 checkpoint。" },
  { capability: "agent-systems", project: "skill-lifecycle", weight: 3, signal: "自恢复能力", detail: "让平台 skill 自己处理 session 生命周期。" },
  { capability: "agent-systems", project: "feishu-os", weight: 2, signal: "工具编排", detail: "把文档、消息、权限纳入统一动作层。" },
  { capability: "data-pipelines", project: "content-studio", weight: 3, signal: "生产管道", detail: "采集、分析、选题、出稿、推送形成链路。" },
  { capability: "data-pipelines", project: "quant-lab", weight: 2, signal: "验证管道", detail: "把假设和数据窗口拆开验证。" },
  { capability: "data-pipelines", project: "web3-arb", weight: 2, signal: "行情链路", detail: "围绕资金费率和持仓数据做策略验证。" },
  { capability: "research", project: "quant-lab", weight: 3, signal: "严谨验证", detail: "识别未来函数、接口边界和回测语义差异。" },
  { capability: "research", project: "web3-arb", weight: 3, signal: "市场结构", detail: "把策略放进真实交易约束里看。" },
  { capability: "research", project: "content-studio", weight: 2, signal: "信息综合", detail: "把多源情报转成可写作选题。" },
  { capability: "product-judgment", project: "content-studio", weight: 3, signal: "对象重定义", detail: "从草稿工具转为 Topic + PlatformContent 工作台。" },
  { capability: "product-judgment", project: "profile-map", weight: 3, signal: "阅读成本", detail: "把简历转成面试官可探索的地图。" },
  { capability: "product-judgment", project: "skill-lifecycle", weight: 2, signal: "共性抽象", detail: "把多个平台的同类失败路径抽到一层处理。" },
  { capability: "automation-ops", project: "skill-lifecycle", weight: 3, signal: "长期维护", detail: "提供 validate、reauth、audit 的闭环。" },
  { capability: "automation-ops", project: "feishu-os", weight: 3, signal: "办公流集成", detail: "把 AI 产出归档和权限动作自动化。" },
  { capability: "automation-ops", project: "content-studio", weight: 2, signal: "日常调度", detail: "把内容管道变成每日可运行系统。" },
  { capability: "frontend-product", project: "profile-map", weight: 3, signal: "交互叙事", detail: "用能力、项目、时间线三种入口组织经历。" },
  { capability: "frontend-product", project: "content-studio", weight: 2, signal: "工作台表达", detail: "用 Dashboard 和 Topic Context 展示生产状态。" },
  { capability: "frontend-product", project: "feishu-os", weight: 1, signal: "输出承接", detail: "让内容在工作流里有稳定落点。" }
];

const phases = [
  {
    time: "阶段 01",
    title: "把想法做成能跑的工具",
    text: "从单点脚本和自动化开始，证明自己能独立把重复劳动产品化。",
    tags: ["自动化", "CLI", "数据采集"]
  },
  {
    time: "阶段 02",
    title: "把工具升级成工作流",
    text: "开始关注对象建模、状态推进、失败恢复和真实使用摩擦。",
    tags: ["数据模型", "工作流", "状态机"]
  },
  {
    time: "阶段 03",
    title: "把工作流变成系统能力",
    text: "将多个项目里重复出现的问题抽象成 agent、skill、broker 和知识库层。",
    tags: ["Agent", "抽象层", "长期维护"]
  },
  {
    time: "阶段 04",
    title: "把系统能力讲给别人听",
    text: "用交互式经历地图降低理解成本，让面试官从自己的关注点进入材料。",
    tags: ["叙事", "前端表达", "面试材料"]
  }
];

const briefCards = [
  {
    title: "能力一句话",
    text: "每个能力都需要一句可被复述的话，而不是形容词列表。"
  },
  {
    title: "项目证据",
    text: "每个项目只保留最能证明能力的 2-3 个动作和结果。"
  },
  {
    title: "关系权重",
    text: "一条项目经历可以证明多个能力，但要区分核心证明和辅助证明。"
  },
  {
    title: "面试讲法",
    text: "每个节点附一个 30 秒版本，避免现场临时组织语言。"
  },
  {
    title: "时间线",
    text: "时间线不是流水账，而是展示问题复杂度如何升级。"
  },
  {
    title: "替换数据",
    text: "最终可以用 Markdown、JSON 或 CMS 管理内容，前端只负责展示。"
  }
];

const state = {
  selected: { type: "capability", id: "agent-systems" },
  view: "map"
};

const byId = {
  capability: Object.fromEntries(capabilities.map((item) => [item.id, item])),
  project: Object.fromEntries(projects.map((item) => [item.id, item]))
};

function getConnected(selected) {
  if (!selected) return { nodes: new Set(), edges: [] };
  const activeEdges = edges.filter((edge) =>
    selected.type === "capability"
      ? edge.capability === selected.id
      : edge.project === selected.id
  );
  const nodes = new Set([`${selected.type}:${selected.id}`]);
  activeEdges.forEach((edge) => {
    nodes.add(`capability:${edge.capability}`);
    nodes.add(`project:${edge.project}`);
  });
  return { nodes, edges: activeEdges };
}

function select(type, id) {
  state.selected = { type, id };
  render();
}

function renderList(containerId, items, type, active) {
  const container = document.getElementById(containerId);
  const { nodes } = getConnected(active);
  container.innerHTML = items
    .map((item) => {
      const key = `${type}:${item.id}`;
      const activeClass = active && active.type === type && active.id === item.id ? " is-active" : "";
      const mutedClass = active && !nodes.has(key) ? " is-muted" : "";
      const count = edges.filter((edge) =>
        type === "capability" ? edge.capability === item.id : edge.project === item.id
      ).length;
      const meta = type === "capability" ? item.level : item.year;
      return `
        <button class="list-card${activeClass}${mutedClass}" data-type="${type}" data-id="${item.id}">
          <span class="meta"><span>${meta}</span><span>${count} links</span></span>
          <span class="name">${item.name}</span>
          <p class="desc">${item.summary}</p>
        </button>
      `;
    })
    .join("");
}

function renderGraph(active) {
  const lineLayer = document.getElementById("relation-lines");
  const nodeLayer = document.getElementById("graph-nodes");
  const { nodes, edges: activeEdges } = getConnected(active);
  const activeEdgeKeys = new Set(activeEdges.map((edge) => `${edge.capability}:${edge.project}`));

  lineLayer.innerHTML = edges
    .map((edge) => {
      const cap = byId.capability[edge.capability];
      const project = byId.project[edge.project];
      const x1 = cap.position.x;
      const y1 = cap.position.y;
      const x2 = project.position.x;
      const y2 = project.position.y;
      const mid = (x1 + x2) / 2;
      const key = `${edge.capability}:${edge.project}`;
      const activeClass = activeEdgeKeys.has(key) || !active ? " is-active" : "";
      return `<path class="relation-line weight-${edge.weight}${activeClass}" d="M ${x1} ${y1} C ${mid} ${y1}, ${mid} ${y2}, ${x2} ${y2}" />`;
    })
    .join("");

  const capabilityNodes = capabilities.map((item) => graphNode(item, "capability", active, nodes)).join("");
  const projectNodes = projects.map((item) => graphNode(item, "project", active, nodes)).join("");
  nodeLayer.innerHTML = capabilityNodes + projectNodes;
}

function graphNode(item, type, active, connectedNodes) {
  const key = `${type}:${item.id}`;
  const activeClass = active && active.type === type && active.id === item.id ? " is-active" : "";
  const mutedClass = active && !connectedNodes.has(key) ? " is-muted" : "";
  return `
    <button
      class="graph-node${activeClass}${mutedClass}"
      data-type="${type}"
      data-id="${item.id}"
      style="left:${item.position.x}%; top:${item.position.y}%"
    >${item.name}</button>
  `;
}

function renderDetail(active) {
  const typeEl = document.getElementById("detail-type");
  const titleEl = document.getElementById("detail-title");
  const summaryEl = document.getElementById("detail-summary");
  const evidenceEl = document.getElementById("detail-evidence");
  const linksEl = document.getElementById("detail-links");
  const talkEl = document.getElementById("detail-talk");

  if (!active) {
    typeEl.textContent = "Overview";
    titleEl.textContent = "全局能力地图";
    summaryEl.textContent = "默认视角展示所有能力、项目和关系强弱。点击任意节点进入对应叙事。";
    evidenceEl.innerHTML = [
      "能力不是抽象标签，需要被项目证据证明。",
      "项目不是经历堆叠，需要反推出可迁移能力。",
      "关系权重帮助面试官快速识别核心证明材料。"
    ].map((item) => `<li>${item}</li>`).join("");
    linksEl.innerHTML = capabilities.slice(0, 4).map((item) => linkPill("capability", item.id, item.name)).join("");
    talkEl.textContent = "这张图的目标是把简历从线性阅读变成探索式阅读：对方可以从能力、项目或时间线任何一个入口理解候选人。";
    return;
  }

  const item = byId[active.type][active.id];
  const activeEdges = getConnected(active).edges;
  const linkedType = active.type === "capability" ? "project" : "capability";
  const linkedItems = activeEdges.map((edge) =>
    active.type === "capability" ? byId.project[edge.project] : byId.capability[edge.capability]
  );

  typeEl.textContent = active.type === "capability" ? "Capability" : "Project";
  titleEl.textContent = item.name;
  summaryEl.textContent = item.summary;
  evidenceEl.innerHTML = item.evidence.map((evidence) => `<li>${evidence}</li>`).join("");
  linksEl.innerHTML = linkedItems.map((linked) => linkPill(linkedType, linked.id, linked.name)).join("");
  talkEl.textContent = item.talk;
}

function linkPill(type, id, label) {
  return `<button class="link-pill" data-type="${type}" data-id="${id}">${label}</button>`;
}

function renderSignals(active) {
  const strip = document.getElementById("signal-strip");
  const activeEdges = active ? getConnected(active).edges : edges.slice().sort((a, b) => b.weight - a.weight).slice(0, 3);
  strip.innerHTML = activeEdges
    .slice()
    .sort((a, b) => b.weight - a.weight)
    .slice(0, 3)
    .map((edge) => {
      const cap = byId.capability[edge.capability];
      const project = byId.project[edge.project];
      return `
        <div class="signal">
          <strong>${edge.signal}</strong>
          ${cap.name} × ${project.name}<br />${edge.detail}
        </div>
      `;
    })
    .join("");
}

function renderTimeline() {
  document.getElementById("timeline-list").innerHTML = phases
    .map((phase) => `
      <article class="timeline-item">
        <time>${phase.time}</time>
        <div>
          <h3>${phase.title}</h3>
          <p>${phase.text}</p>
        </div>
        <div class="mini-tags">
          ${phase.tags.map((tag) => `<span>${tag}</span>`).join("")}
        </div>
      </article>
    `)
    .join("");

  document.getElementById("timeline-focus").innerHTML = [
    linkPill("project", "content-studio", "系统化项目"),
    linkPill("capability", "product-judgment", "产品判断"),
    linkPill("capability", "automation-ops", "长期维护")
  ].join("");
}

function renderBrief() {
  document.getElementById("brief-grid").innerHTML = briefCards
    .map((card, index) => `
      <article class="brief-card">
        <span class="number">${String(index + 1).padStart(2, "0")}</span>
        <h3>${card.title}</h3>
        <p>${card.text}</p>
      </article>
    `)
    .join("");
}

function setView(view) {
  state.view = view;
  document.querySelectorAll("[data-view-panel]").forEach((panel) => {
    panel.hidden = panel.dataset.viewPanel !== view;
  });
  document.querySelectorAll(".mode-button").forEach((button) => {
    button.classList.toggle("is-active", button.dataset.view === view);
  });
}

function attachClickHandlers() {
  document.body.addEventListener("click", (event) => {
    const node = event.target.closest("[data-type][data-id]");
    if (node) {
      select(node.dataset.type, node.dataset.id);
      setView("map");
      return;
    }

    const viewButton = event.target.closest("[data-view]");
    if (viewButton) {
      setView(viewButton.dataset.view);
      return;
    }

    if (event.target.closest("#reset-selection")) {
      state.selected = null;
      render();
    }
  });
}

function render() {
  const active = state.selected;
  document.getElementById("capability-count").textContent = capabilities.length;
  document.getElementById("project-count").textContent = projects.length;
  document.getElementById("active-title").textContent = active
    ? byId[active.type][active.id].name
    : "全局关系";
  renderList("capability-list", capabilities, "capability", active);
  renderList("project-list", projects, "project", active);
  renderGraph(active);
  renderSignals(active);
  renderDetail(active);
  renderTimeline();
  renderBrief();
}

attachClickHandlers();
render();
