// Keys use the corresponding English field so new entries can fall back to English.
function chineseNews() {
  const release = (title, arxivId) => {
    const paper = `<em>${title}</em>`;
    const link = `<a href="https://arxiv.org/abs/${arxivId}">arXiv</a>`;
    return [`Released ${paper} on ${link}.`, `${paper} 预印本已发布在 ${link}。`];
  };
  const acceptance = (title, venue, abbreviation = "") => {
    const paper = `<em>${title}</em>`;
    const conference = `<strong>${venue}</strong>`;
    return [
      `${paper}${abbreviation ? ` (${abbreviation})` : ""} is accepted at ${conference}.`,
      `${paper}${abbreviation ? `（${abbreviation}）` : ""} 获 ${conference} 录用。`,
    ];
  };
  const trending = (title, abbreviation, rank) => {
    const paper = `<em>${title}</em>`;
    return [
      `${paper} (${abbreviation}) reached <strong>#${rank}</strong> on the global alphaXiv trending list.`,
      `${paper}（${abbreviation}）登上 alphaXiv 全球趋势榜<strong>第 ${rank} 名</strong>。`,
    ];
  };
  const guided = "On-Policy Distillation with Curriculum Turn-level Guidance for Multi-turn Agents";
  const va = "Visual-Advantage On-Policy Distillation for Vision-Language Models";
  const srpo = "Unifying Group-Relative and Self-Distillation Policy Optimization via Sample Routing";
  const rubric = "Rubric-based On-policy Distillation";
  const diverse = "R-Diverse: Mitigating Diversity Illusion in Self-Play LLM Training";
  return Object.fromEntries([
    acceptance("HI-OPD", "AAAI 2027"),
    acceptance(va, "NeurIPS 2026", "VA-OPD"),
    release("Distill What You Trust: Reliability-Aware Multi-Teacher On-Policy Distillation", "2609.23697"),
    release("Data-Free On-Policy Distillation: How Far Can We Go Without External Data?", "2609.14193"),
    release("DASH: Divergence-Adaptive Supervision Horizons for On-Policy Self-Distillation of Reasoning Models", "2608.06243"),
    acceptance(guided, "EMNLP 2026"),
    release("EasyOPD: An Easy-to-use On-Policy Distillation Framework for Large Language Models", "2607.11012"),
    acceptance(srpo, "COLM 2026", "SRPO"),
    release(guided, "2606.15912"),
    release(va, "2605.21924"),
    trending(rubric, "ROPD", 2),
    release(rubric, "2605.07396"),
    acceptance(diverse, "ICML 2026"),
    trending(srpo, "SRPO", 5),
    release(srpo, "2604.02288"),
    [
      "Started my internship at <strong>Tencent Hunyuan</strong> (Tencent Project Up / 青云计划).",
      "通过青云计划加入<strong>腾讯混元</strong>实习。",
    ],
    release(diverse, "2602.13103"),
  ]);
}

const ZH = {
  bio: [
    "我研究大语言模型和视觉语言模型的后训练，主要关注同策略蒸馏（OPD）、模型自进化和强化学习。",
    "目前我在腾讯混元实习，研究如何将同策略蒸馏和自蒸馏用于大语言模型后训练。接下来，我想探索如何高效融合多个专家模型的能力，以及如何让模型递归地改进自身。",
  ],
  interests: {
    "On-Policy Distillation": "同策略蒸馏",
    "On-Policy Self-Distillation": "同策略自蒸馏",
    "Multi-Teacher OPD": "多教师同策略蒸馏",
    "Self-Evolution": "自进化",
    "Recursive Self-Improvement": "递归自我改进",
    "Reinforcement Learning": "强化学习",
    "Post-training": "后训练",
  },
  news: chineseNews(),
  education: {
    "Institute of Automation, Chinese Academy of Sciences (CASIA) | University of Chinese Academy of Sciences (UCAS)": {
      school: "中国科学院自动化研究所（CASIA）与中国科学院大学（UCAS）",
      degree: "人工智能",
      period: "2024 年 8 月至今",
      detail: ["推免入学，GPA 3.85", "导师为郭海云、王金桥"],
    },
    "University College Dublin (UCD) & Beijing University of Technology (BJUT)": {
      school: "都柏林大学（UCD）与北京工业大学（BJUT）",
      degree: "物联网工程",
      period: "2020 年 9 月至 2024 年 7 月",
      detail: "GPA 3.91，获都柏林大学一等荣誉学位",
    },
    "North Carolina State University (NC State)": {
      school: "北卡罗来纳州立大学（NC State）",
      degree: "GEARS Summer Research Intern",
      period: "2022 年 6 月至 8 月",
      detail: "导师为 Prof. Huaiyu Dai",
    },
  },
  experience: {
    "Tencent · Hunyuan, Foundation Model Department": {
      org: "腾讯混元基础模型部",
      role: "后训练算法实习生（腾讯青云计划）",
      period: "2026 年 3 月至今",
      detail: "研究大语言模型后训练中的同策略强化学习与蒸馏，参与 SRPO 和 Guided-OPD。",
    },
    "ModelBest (面壁智能), Applied Algorithms Department": {
      org: "面壁智能应用算法部",
      role: "多模态大模型算法实习生",
      period: "2025 年 5 月至 7 月",
      detail: "研究自适应 GRPO，以提升视觉语言模型在车内乘员识别任务中的跨分布泛化能力。",
    },
  },
  honors: {
    "National Scholarship for Graduate Students, CASIA": "研究生国家奖学金（中国科学院自动化研究所）",
    "Merit Student, CASIA": "中国科学院自动化研究所三好学生",
    "Merit Student, UCAS": "中国科学院大学三好学生",
    "Beijing Municipality Outstanding Graduate": "北京市优秀毕业生",
    "First Class Honours Degree, University College Dublin": "都柏林大学一等荣誉学位",
    "Honors Bachelor's Degree, Beijing University of Technology": "北京工业大学荣誉学士学位",
    "Outstanding Final Year Project, UCD": "都柏林大学优秀毕业设计",
  },
};
