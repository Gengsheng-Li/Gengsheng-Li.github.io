// Original schematics. The marks illustrate method structure, not measured results.
const PAPER_SCHEMATICS = {
  "r-diverse": {
    title: "R-Diverse",
    description: {
      en: "History-aware exploration. The memory-augmented penalty compares new candidates with past examples.",
      zh: "历史感知探索。记忆增强惩罚将当前候选问题与历史样本进行比较。",
    },
    draw: (zh) => `
      <g class="pf-paper">
        <rect x="22" y="32" width="29" height="32" rx="3"/>
        <rect x="19" y="36" width="29" height="32" rx="3"/>
        <rect x="16" y="40" width="29" height="32" rx="3"/>
      </g>
      <path class="pf-route" d="M22 48h16m-16 6h10m-10 6h13 M49 56h20 M108 56h12q5 0 9-5l8-9m-17 14h18m-18 0q5 0 9 5l8 9"/>
      <rect class="pf-active" x="69" y="44" width="39" height="24" rx="5"/>
      <text class="pf-label" x="88.5" y="60.5">MAP</text>
      <circle class="pf-paper" cx="144" cy="41" r="5"/>
      <circle class="pf-paper" cx="144" cy="56" r="5"/>
      <circle class="pf-node" cx="144" cy="71" r="5"/>
      <text class="pf-label" x="34" y="90">${zh ? "历史" : "History"}</text>
      <text class="pf-label" x="139" y="90">${zh ? "探索" : "Explore"}</text>`,
  },
  srpo: {
    title: "SRPO",
    description: {
      en: "Sample routing. Failed trajectories with teacher information go to SDPO, and other trajectories go to GRPO.",
      zh: "样本路由。有教师信息的失败轨迹交由 SDPO 纠错，其余轨迹由 GRPO 优化。",
    },
    draw: (zh) => `
      <path class="pf-route" d="M21 53h40m-43 6h43m-35 6h35 M66 59h9q7 0 11-8l4-8q2-4 8-4h5 M75 59q7 0 11 8l4 8q2 4 8 4h5"/>
      <circle class="pf-active" cx="64" cy="59" r="6"/>
      <rect class="pf-paper" x="102" y="28" width="61" height="23" rx="5"/>
      <rect class="pf-active" x="102" y="68" width="61" height="23" rx="5"/>
      <text class="pf-label" x="132.5" y="44">GRPO</text>
      <text class="pf-label" x="132.5" y="84">SDPO</text>
      <text x="14" y="88">${zh ? "轨迹" : "Trajectories"}</text>`,
  },
  "guided-opd": {
    title: "Guided-OPD",
    description: {
      en: "Teacher and student turns are mixed early. As training progresses, guidance fades and the student acts on-policy. T denotes teacher and S denotes student.",
      zh: "训练前期混合教师和学生动作，后期教师指导逐渐退出，由学生自行执行。T 为教师，S 为学生。",
    },
    draw: (zh) => `
      <text x="12" y="47">${zh ? "前期" : "Early"}</text>
      <text x="12" y="80">${zh ? "后期" : "Late"}</text>
      <path class="pf-route" d="M56 43h92m-92 33h92"/>
      <g class="pf-paper"><circle cx="67" cy="43" r="11"/><circle cx="145" cy="43" r="11"/></g>
      <g class="pf-active"><circle cx="106" cy="43" r="11"/><circle cx="67" cy="76" r="11"/><circle cx="106" cy="76" r="11"/><circle cx="145" cy="76" r="11"/></g>
      <g class="pf-label">
        <text x="67" y="47">T</text><text x="106" y="47">S</text><text x="145" y="47">T</text>
        <text x="67" y="80">S</text><text x="106" y="80">S</text><text x="145" y="80">S</text>
      </g>`,
  },
  "data-free": {
    title: "Data-Free OPD",
    description: {
      en: "A teacher generates prompts for on-policy student distillation without an external training set.",
      zh: "教师自行生成问题，为学生提供在策略蒸馏所需的提示，无需外部训练集。",
    },
    draw: (zh) => `
      <path class="pf-route" d="M45 57h21m-4-3 4 3-4 3 M111 57h22m-4-3 4 3-4 3"/>
      <circle class="pf-active" cx="30" cy="57" r="12"/>
      <circle class="pf-active" cx="148" cy="57" r="12"/>
      <text class="pf-label" x="30" y="61.5">T</text>
      <text class="pf-label" x="148" y="61.5">S</text>
      <g class="pf-paper"><rect x="76" y="36" width="28" height="33" rx="3"/><rect x="72" y="41" width="28" height="33" rx="3"/></g>
      <text class="pf-label pf-title" x="86" y="63">?</text>
      <text class="pf-label" x="30" y="90">${zh ? "教师" : "Teacher"}</text>
      <text class="pf-label" x="88" y="90">${zh ? "生成问题" : "Prompts"}</text>
      <text class="pf-label" x="147" y="90">${zh ? "学生" : "Student"}</text>`,
  },
};

function paperFigure(key, lang = "en") {
  if (!Object.prototype.hasOwnProperty.call(PAPER_SCHEMATICS, key)) return "";
  const diagram = PAPER_SCHEMATICS[key];
  const chinese = String(lang).toLowerCase().startsWith("zh");
  const description = diagram.description[chinese ? "zh" : "en"];
  return `<figure class="paper-figure paper-figure--${key}">
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 104" role="img" aria-label="${description}">
      <text class="pf-title" x="12" y="21">${diagram.title}</text>
      ${diagram.draw(chinese)}
    </svg>
  </figure>`;
}
