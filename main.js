/* ============================================================================
 *  EDIT YOUR INFO HERE  —  你只需要修改下面这个 SITE 对象即可更新整个主页
 * ============================================================================
 *  - 加新论文：在 publications 数组最前面加一项即可
 *  - 加链接：把 links 里对应字段填上 URL（留空 "" 则不显示该按钮）
 *  - 换头像：把 avatar 设为图片路径，例如 "assets/photo.jpg"（留空不显示照片）
 * ========================================================================== */
const SITE = {
  name: "Gengsheng Li",
  nameCn: "李庚晟",
  role: "Ph.D. student",
  affiliationHtml:
    'Institute of Automation, Chinese Academy of Sciences | University of Chinese Academy of Sciences',
  tagline:
    "Post-training of large language and vision-language models, with a focus on on-policy distillation and self-evolution.",
  avatar: "",                       // 例如 "assets/photo.jpg"；留空不显示照片

  // 自己名字的所有写法，用于在作者列表里自动加粗
  meNames: ["Gengsheng Li", "G Li"],

  links: {
    email: "ligengchengucd@163.com",
    scholar: "https://scholar.google.com/citations?user=uvBL9UMAAAAJ",
    github: "",
    arxiv: "",                        // 例如 "https://arxiv.org/a/li_g_1"
    orcid: "",                        // 例如 "https://orcid.org/0000-0000-0000-0000"
    twitter: "",                      // 例如 "https://x.com/yourname"
    linkedin: "",
    cv: "",                           // 例如 "assets/CV.pdf"
  },

  // Google Scholar 指标（会变化，记得偶尔更新；不想显示就把 showScholarStats 设为 false）
  showScholarStats: true,
  scholarStats: { citations: 227, hIndex: 7, i10Index: 6 },

  bio: [
    "I study post-training " +
    "for large language models (LLMs) and vision-language models (VLMs), with a focus on " +
    "on-policy distillation, self-evolution, and reinforcement learning.",
    "I am currently an intern at Tencent Hunyuan, working on on-policy (self-)distillation for LLM post-training. " +
    "Next, I plan to explore efficient merging of multiple expert models’ capabilities and recursive self-improvement.",
  ],

  interests: [
    "On-Policy Distillation",
    "On-Policy Self-Distillation",
    "Multi-Teacher OPD",
    "Self-Evolution",
    "Recursive Self-Improvement",
    "Reinforcement Learning",
    "Post-training",
  ],

  news: [
    { date: "2026.12", html: '<em>HI-OPD</em> is accepted at <strong>AAAI 2027</strong>.' },
    { date: "2026.09", html: '<em>Visual-Advantage On-Policy Distillation for Vision-Language Models</em> (VA-OPD) is accepted at <strong>NeurIPS 2026</strong>.' },
    { date: "2026.09.20", html: 'Released <em>Distill What You Trust: Reliability-Aware Multi-Teacher On-Policy Distillation</em> on <a href="https://arxiv.org/abs/2609.23697">arXiv</a>.' },
    { date: "2026.09.12", html: 'Released <em>Data-Free On-Policy Distillation: How Far Can We Go Without External Data?</em> on <a href="https://arxiv.org/abs/2609.14193">arXiv</a>.' },
    { date: "2026.08.06", html: 'Released <em>DASH: Divergence-Adaptive Supervision Horizons for On-Policy Self-Distillation of Reasoning Models</em> on <a href="https://arxiv.org/abs/2608.06243">arXiv</a>.' },
    { date: "2026.08", html: '<em>On-Policy Distillation with Curriculum Turn-level Guidance for Multi-turn Agents</em> is accepted at <strong>EMNLP 2026</strong>.' },
    { date: "2026.07.13", html: 'Released <em>EasyOPD: An Easy-to-use On-Policy Distillation Framework for Large Language Models</em> on <a href="https://arxiv.org/abs/2607.11012">arXiv</a>.' },
    { date: "2026.07", html: '<em>Unifying Group-Relative and Self-Distillation Policy Optimization via Sample Routing</em> (SRPO) is accepted at <strong>COLM 2026</strong>.' },
    { date: "2026.06.14", html: 'Released <em>On-Policy Distillation with Curriculum Turn-level Guidance for Multi-turn Agents</em> on <a href="https://arxiv.org/abs/2606.15912">arXiv</a>.' },
    { date: "2026.05.21", html: 'Released <em>Visual-Advantage On-Policy Distillation for Vision-Language Models</em> on <a href="https://arxiv.org/abs/2605.21924">arXiv</a>.' },
    { date: "2026.05", html: '<em>Rubric-based On-policy Distillation</em> (ROPD) reached <strong>#2</strong> on the global alphaXiv trending list.' },
    { date: "2026.05.08", html: 'Released <em>Rubric-based On-policy Distillation</em> on <a href="https://arxiv.org/abs/2605.07396">arXiv</a>.' },
    { date: "2026.05", html: '<em>R-Diverse: Mitigating Diversity Illusion in Self-Play LLM Training</em> is accepted at <strong>ICML 2026</strong>.' },
    { date: "2026.04", html: '<em>Unifying Group-Relative and Self-Distillation Policy Optimization via Sample Routing</em> (SRPO) reached <strong>#5</strong> on the global alphaXiv trending list.' },
    { date: "2026.04.02", html: 'Released <em>Unifying Group-Relative and Self-Distillation Policy Optimization via Sample Routing</em> on <a href="https://arxiv.org/abs/2604.02288">arXiv</a>.' },
    { date: "2026.03", html: 'Started my internship at <strong>Tencent Hunyuan</strong> (Tencent Project Up / 青云计划).' },
    { date: "2026.02.13", html: 'Released <em>R-Diverse: Mitigating Diversity Illusion in Self-Play LLM Training</em> on <a href="https://arxiv.org/abs/2602.13103">arXiv</a>.' },
  ],

  // 论文：authors 里出现的 meNames 会自动加粗。citations 填 0 则不显示徽章。
  // note 可选（如共同一作说明）；links 里的第一个会成为标题的链接。
  // status 可选：会显示为彩色徽章。常见写法：
  //   "Preprint" / "Accepted" / "Published"
  // 含 accept/publish 显示绿色，含 review/submit 显示橙色，其余灰色。
  publications: [
    {
      domain: "OPD",
      figure: "trustmopd",
      image: "https://arxiv.org/html/2609.23697v4/teaser_figure_v6.png",
      imageAlt: "TrustMOPD, Figure 1: token-level teacher weighting by reliability",
      imageAltZh: "TrustMOPD 图 1，根据教师可靠性逐词元分配监督权重",
      title: "Distill What You Trust: Reliability-Aware Multi-Teacher On-Policy Distillation",
      authors: "Jie Sun*, Mao Zheng*, Mingyang Song*, Zeyuan Liu, Gengsheng Li*, Houcheng Jiang, Yilin Cheng, Bichuan Feng, Yuchen Cai, Junfeng Fang, Xiang Wang",
      note: "* Equal contribution",
      venue: "arXiv preprint",
      status: "Preprint",
      year: 2026,
      citations: 10,
      links: { Paper: "https://arxiv.org/abs/2609.23697" },
    },
    {
      domain: "OPD",
      figure: "data-free",
      image: "https://raw.githubusercontent.com/Ryuki661/DF-OPD/main/assets/dfopd_workflow.png",
      imageAlt: "Data-Free OPD, Figure 5: distillation with self-generated prompts",
      imageAltZh: "Data-Free OPD 图 5，使用自生成问题进行蒸馏",
      title: "Data-Free On-Policy Distillation: How Far Can We Go Without External Data?",
      authors: "Gengsheng Li*, Mao Zheng*, Mingyang Song*, Jie Sun, Zeyuan Liu, Ruiqi Liu, Qiyong Zhong, Haiyun Guo, Junfeng Fang, Jinqiao Wang",
      note: "* Equal contribution",
      venue: "arXiv preprint",
      status: "Preprint",
      year: 2026,
      citations: 2,
      links: { Paper: "https://arxiv.org/abs/2609.14193" },
    },
    {
      domain: "OPD",
      title: "DASH: Divergence-Adaptive Supervision Horizons for On-Policy Self-Distillation of Reasoning Models",
      authors: "ZhiYan Hou*, Xinyu Tang*, Hongyan An, Jianjin Zhang, Weizhen Wang, Yunyun Han, Gengsheng Li, Xiangzhao Hao, Haiyun Guo, Wenbin Hu, Jinqiao Wang, Yafeng Deng",
      note: "* Equal contribution",
      venue: "arXiv preprint",
      status: "Preprint",
      year: 2026,
      citations: 7,
      links: { Paper: "https://arxiv.org/abs/2608.06243", Code: "https://github.com/DBtxy/DASH-OPSD" },
    },
    {
      domain: "OPD",
      title: "EasyOPD: An Easy-to-use On-Policy Distillation Framework for Large Language Models",
      authors: "Jie Sun*, Mao Zheng*, Mingyang Song*, Qiyong Zhong*, Gengsheng Li*, Zhepei Hong, Chang Wu, Pengfei Liu, Junfeng Fang, Xiang Wang",
      note: "* Equal contribution",
      venue: "arXiv preprint",
      status: "Preprint",
      year: 2026,
      citations: 0,
      links: { Paper: "https://arxiv.org/abs/2607.11012", Code: "https://github.com/lds-ustc/EasyOPD" },
    },
    {
      domain: "OPD",
      figure: "guided-opd",
      image: "https://arxiv.org/html/2606.15912v3/figure2.png",
      imageAlt: "Guided-OPD, Figure 2: curriculum turn-level guidance",
      imageAltZh: "Guided-OPD 图 2，基于课程学习的逐轮指导",
      title: "On-Policy Distillation with Curriculum Turn-level Guidance for Multi-turn Agents",
      authors: "Gengsheng Li*, Mao Zheng*, Mingyang Song*, Ruiqi Liu*, Tianyu Yang, Jie Sun, Qiyong Zhong, Haiyun Guo, Junfeng Fang, Dan Zhang, Jinqiao Wang",
      note: "* Equal contribution",
      venue: "EMNLP",
      status: "Accepted",
      year: 2026,
      citations: 40,
      links: { Paper: "https://arxiv.org/abs/2606.15912", Code: "https://github.com/Zzzz-166/Guided-OPD" },
    },
    {
      domain: "OPD",
      figure: "va-opd",
      image: "https://arxiv.org/html/2605.21924v1/method.png",
      imageAlt: "VA-OPD, Figure 3: rollout reweighting and token-level grouped KL",
      imageAltZh: "VA-OPD 图 3，轨迹加权与按词元分组计算 KL 散度",
      title: "Visual-Advantage On-Policy Distillation for Vision-Language Models",
      authors: "Ruiqi Liu*, Xiaolei Lv*, Gengsheng Li, Ximo Zhu, Zhiheng Wang, Zhengbo Zhang, Junkai Chen, Zhiheng Li, Bo Li, Jun Gao, Shu Wu",
      note: "* Equal contribution",
      venue: "NeurIPS",
      status: "Accepted",
      year: 2026,
      citations: 43,
      links: { Paper: "https://arxiv.org/abs/2605.21924" },
    },
    {
      domain: "OPD",
      alphaRank: 2,
      title: "Rubric-based On-policy Distillation",
      authors: "Junfeng Fang*, Zhepei Hong*, Mao Zheng, Mingyang Song, Gengsheng Li, Houcheng Jiang, Dan Zhang, Haiyun Guo, Xiang Wang, Tat-Seng Chua",
      note: "* Equal contribution",
      venue: "arXiv preprint",
      status: "Preprint",
      year: 2026,
      citations: 22,
      links: { Paper: "https://arxiv.org/abs/2605.07396", Code: "https://github.com/Peregrine123/ROPD_official" },
    },
    {
      domain: "OPD",
      figure: "srpo",
      image: "https://arxiv.org/html/2604.02288v1/method.png",
      imageAlt: "SRPO, Figure 2: sample routing between GRPO and SDPO",
      imageAltZh: "SRPO 图 2，GRPO 与 SDPO 之间的样本路由",
      alphaRank: 5,
      title: "Unifying Group-Relative and Self-Distillation Policy Optimization via Sample Routing",
      authors: "Gengsheng Li*, Tianyu Yang*, Junfeng Fang, Mingyang Song, Mao Zheng, Haiyun Guo, Dan Zhang, Jinqiao Wang, Tat-Seng Chua",
      note: "* Equal contribution",
      venue: "COLM",
      status: "Accepted",
      year: 2026,
      citations: 86,
      links: { Paper: "https://arxiv.org/abs/2604.02288" },
    },
    {
      domain: "RSI",
      figure: "r-diverse",
      image: "https://arxiv.org/html/2602.13103v2/figure1_sam.png",
      imageAlt: "R-Diverse, Figure 1: diversity in self-play training",
      imageAltZh: "R-Diverse 图 1，自博弈训练中的多样性",
      title: "R-Diverse: Mitigating Diversity Illusion in Self-Play LLM Training",
      authors: "Gengsheng Li*, Jinghan He*, Shijie Wang, Dan Zhang, Ruiqi Liu, Renrui Zhang, Zijun Yao, Junfeng Fang, Haiyun Guo, Jinqiao Wang",
      note: "* Equal contribution",
      venue: "ICML",
      status: "Accepted",
      year: 2026,
      citations: 11,
      links: { Paper: "https://arxiv.org/abs/2602.13103", Code: "https://github.com/Gengsheng-Li/R-Diverse" },
    },
    {
      domain: "Federated learning",
      title: "Optimizing Federated Learning on Non-IID Data with Clustering and Model Sharing",
      authors: "Qufei Zhang*, Yunshuang Wang*, Gengsheng Li, Barry Cardiff, Pasika Ranaweera",
      note: "* Equal contribution",
      venue: "EuCNC",
      status: "Accepted",
      year: 2025,
      citations: 4,
      links: { Paper: "https://ieeexplore.ieee.org/document/11037111" },
    },
  ],

  education: [
    {
      school: "Institute of Automation, Chinese Academy of Sciences (CASIA) | University of Chinese Academy of Sciences (UCAS)",
      degree: "Artificial Intelligence",
      period: "Aug 2024 – Present",
      detail: [
        "Admitted via recommendation · GPA 3.85",
        "Advised by Prof. Haiyun Guo and Prof. Jinqiao Wang",
      ],
    },
    {
      school: "University College Dublin (UCD) & Beijing University of Technology (BJUT)",
      degree: "Internet of Things Engineering",
      period: "Sep 2020 – Jul 2024",
      detail: "GPA 3.91 · First Class Honours (UCD)",
    },
    {
      school: "North Carolina State University (NC State)",
      degree: "GEARS Summer Research Intern",
      period: "Jun 2022 – Aug 2022",
      detail: "Advised by Prof. Huaiyu Dai",
    },
  ],

  experience: [
    {
      org: "Tencent · Hunyuan, Foundation Model Department",
      role: "Post-training Algorithm Intern (Tencent Project Up / 青云计划)",
      period: "Mar 2026 – Present",
      detail: "On-policy RL and distillation for LLM post-training.",
    },
    {
      org: "ModelBest (面壁智能), Applied Algorithms Department",
      role: "MLLM Algorithm Intern",
      period: "May 2025 – Jul 2025",
      detail: "Adaptive GRPO for cross-distribution generalization of VLMs in in-cabin passenger recognition.",
    },
  ],

  honors: [
    { year: "2026", text: "National Scholarship for Graduate Students, CASIA" },
    { year: "2026", text: "Merit Student, CASIA" },
    { year: "2025", text: "Merit Student, UCAS" },
    { year: "2024", text: "Beijing Municipality Outstanding Graduate" },
    { year: "2024", text: "First Class Honours Degree, University College Dublin" },
    { year: "2024", text: "Honors Bachelor's Degree, Beijing University of Technology" },
    { year: "2024", text: "Outstanding Final Year Project, UCD" },
  ],

  scholarUpdated: "2026-12-07",
  lastUpdated: "2026-12-07",
};

/* ============================================================================
 *  Rendering logic — 一般不需要改下面的内容
 * ========================================================================== */
const ICONS = {
  email: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 6-10 7L2 6"/></svg>',
  scholar: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10 12 5 2 10l10 5 10-5Z"/><path d="M6 12v5c0 1.66 2.69 3 6 3s6-1.34 6-3v-5"/></svg>',
  github: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 .5C5.73.5.5 5.73.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.27-.01-1-.02-1.96-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 5.79 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.8 1.19 1.83 1.19 3.09 0 4.42-2.69 5.39-5.25 5.68.41.36.78 1.06.78 2.14 0 1.55-.01 2.8-.01 3.18 0 .31.21.68.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.73 18.27.5 12 .5Z"/></svg>',
  arxiv: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><path d="M14 2v6h6"/><path d="M16 13H8M16 17H8M10 9H8"/></svg>',
  orcid: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.37 0 0 5.37 0 12s5.37 12 12 12 12-5.37 12-12S18.63 0 12 0ZM7.37 4.38a.95.95 0 1 1 0 1.9.95.95 0 0 1 0-1.9Zm-.72 3.04h1.45v10.04H6.65V7.42Zm3.56 0h3.9c3.71 0 5.34 2.65 5.34 5.02 0 2.58-2.02 5.02-5.32 5.02h-3.92V7.42Zm1.45 1.3v7.44h2.3c2.36 0 3.59-1.44 3.59-3.72 0-2.02-1.09-3.72-3.72-3.72h-2.17Z"/></svg>',
  twitter: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M18.24 2.25h3.31l-7.23 8.26 8.5 11.24h-6.66l-5.21-6.82-5.97 6.82H1.68l7.73-8.84L1.25 2.25h6.83l4.71 6.23 5.45-6.23Zm-1.16 17.52h1.83L7.08 4.13H5.12l11.96 15.64Z"/></svg>',
  linkedin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6Z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>',
  cv: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><path d="M14 2v6h6"/><path d="M16 13H8M16 17H8M10 9H8"/></svg>',
  sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>',
  moon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79Z"/></svg>',
  link: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>',
};

const LINK_META = {
  email: { label: "Email", icon: "email", href: (v) => "mailto:" + v },
  scholar: { label: "Google Scholar", icon: "scholar" },
  github: { label: "GitHub", icon: "github" },
  arxiv: { label: "arXiv", icon: "arxiv" },
  orcid: { label: "ORCID", icon: "orcid" },
  twitter: { label: "X", icon: "twitter" },
  linkedin: { label: "LinkedIn", icon: "linkedin" },
  cv: { label: "CV", icon: "cv" },
};

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  }[c]));
}
function preference(key, value, storageName = "localStorage") {
  try {
    const storage = window[storageName];
    if (value !== undefined) storage.setItem(key, value);
    else return storage.getItem(key);
  } catch { /* The controls work even if storage is unavailable. */ }
}

let pageLanguage = preference("homepage-language", undefined, "sessionStorage") === "zh" ? "zh" : "en";
const root = document.documentElement;
const languageButton = document.getElementById("language-toggle");
// Use the template's white appearance on first visit, respecting explicit prior choices.
root.dataset.theme = preference("theme") === "dark" ? "dark" : "light";

function renderSidebar(chinese) {
  const profile = document.getElementById("hero");
  profile.classList.toggle("profile--no-portrait", !SITE.avatar);
  profile.setAttribute("aria-label", chinese ? "个人资料与联系方式" : "Profile and contact");
  const ext = 'target="_blank" rel="noopener noreferrer"';
  const contacts = Object.entries(LINK_META).filter(([key]) => SITE.links[key]).map(([key, meta]) => {
    const url = meta.href ? meta.href(SITE.links[key]) : SITE.links[key];
    const label = chinese ? ({email:"邮箱",scholar:"谷歌学术"}[key] || meta.label) : meta.label;
    return `<a href="${escapeHtml(url)}" ${key==="email" ? "" : ext}>${ICONS[meta.icon]}<span>${escapeHtml(label)}</span></a>`;
  }).join("");
  const s = SITE.scholarStats;
  const name = chinese && SITE.nameCn ? SITE.nameCn : SITE.name;
  const other = chinese ? SITE.name : SITE.nameCn;
  profile.innerHTML = `${SITE.avatar ? `<img class="portrait" src="${escapeHtml(SITE.avatar)}" alt="${escapeHtml(name)}">` : ""}
    <div class="profile-info"><h1>${escapeHtml(name)}${other ? ` <small lang="${chinese?"en":"zh-CN"}">${escapeHtml(other)}</small>` : ""}</h1>
    <p class="profile-role">${ICONS.scholar}<span>${chinese?"博士研究生 · CASIA":"Ph.D. @ CASIA"}</span></p>
    <p class="profile-institute">${chinese?"中国科学院大学（UCAS）":"University of Chinese Academy of Sciences"}</p>
    <div class="social-links">${contacts}</div>
    ${SITE.showScholarStats ? `<p class="profile-metrics"><strong>${s.citations}</strong> ${chinese?"次引用":"citations"}<br>
      h-index <strong>${s.hIndex}</strong> · i10-index <strong>${s.i10Index}</strong><br>
      <small>${chinese?"统计于":"As of"} <time datetime="${SITE.scholarUpdated}">${SITE.scholarUpdated}</time></small></p>` : ""}</div>`;
}

function themeLabel(chinese) {
  if (root.dataset.theme === "dark") return chinese ? "浅色模式" : "Light mode";
  return chinese ? "深色模式" : "Dark mode";
}

function renderPage() {
  const chinese = pageLanguage === "zh";
  root.lang = chinese ? "zh-CN" : "en";
  root.dataset.lang = pageLanguage;
  document.querySelectorAll("[data-en][data-zh]").forEach(node => node.textContent = node.dataset[pageLanguage]);
  const label = document.getElementById("langLabel");
  label.textContent = chinese ? "English" : "中文";
  label.lang = chinese ? "en" : "zh-CN";
  languageButton.setAttribute("aria-pressed", String(chinese));
  languageButton.setAttribute("aria-label", chinese ? "Switch to English" : "切换到中文");
  document.getElementById("navMenu").setAttribute("aria-label", chinese ? "主导航" : "Main navigation");
  renderSidebar(chinese);
  renderAcademicContent(pageLanguage);
  document.getElementById("footer").innerHTML = `<span>© ${SITE.lastUpdated.slice(0,4)} ${escapeHtml(SITE.name)} · ${chinese?"更新于":"Updated"} <time>${SITE.lastUpdated}</time></span>
    <span><a href="https://handsome-rich.github.io/" target="_blank" rel="noopener noreferrer">${chinese?"主页模板":"Homepage template"}</a> ·
    <button type="button" id="themeToggle">${themeLabel(chinese)}</button> · <a href="#about">${chinese?"回到顶部":"Back to top"}</a></span>`;
  document.getElementById("themeToggle").addEventListener("click",event=>{
    root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
    preference("theme",root.dataset.theme);
    event.currentTarget.textContent=themeLabel(chinese);
  });
}

const navLinks = Array.from(document.querySelectorAll("#navMenu a"));
function updateNavigation() {
  const threshold = document.querySelector(".site-header").getBoundingClientRect().height + 40;
  let current = navLinks[0];
  for (const link of navLinks) {
    if (document.getElementById(link.hash.slice(1)).getBoundingClientRect().top <= threshold) current=link;
  }
  for (const link of navLinks) {
    link.classList.toggle("active",link === current);
    if(link === current) link.setAttribute("aria-current","location");
    else link.removeAttribute("aria-current");
  }
}
languageButton.addEventListener("click",()=>{
  pageLanguage=pageLanguage==="en"?"zh":"en";
  preference("homepage-language",pageLanguage,"sessionStorage");
  renderPage();
  updateNavigation();
});
window.addEventListener("scroll",updateNavigation,{passive:true});
window.addEventListener("resize",updateNavigation);
languageButton.hidden=false;
renderPage();
updateNavigation();
