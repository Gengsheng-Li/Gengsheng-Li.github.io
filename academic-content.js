// A language switch replaces the news panel. Release its observer and timer first.
let releaseNewsScroller;
function setupNewsScroller(panel, button, previous, label) {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  let enabled = previous == null ? !reduced.matches : previous === "true";
  let hovered = false;
  let focused = false;
  let visible = !("IntersectionObserver" in window);
  let timer;
  let holdUntil = Date.now() + 5000;

  function update() {
    button.textContent = enabled ? label("Pause scroll", "暂停滚动") : label("Auto-scroll", "自动滚动");
    button.setAttribute("aria-pressed", String(enabled));
    clearInterval(timer);
    button.hidden = panel.scrollHeight <= panel.clientHeight + 1;
    if (button.hidden || !enabled || hovered || focused || !visible || document.hidden) return;
    timer = setInterval(() => {
      if (Date.now() < holdUntil) return;
      const end = panel.scrollHeight - panel.clientHeight;
      if (panel.scrollTop + 1 >= end) { pause(); return; }
      panel.scrollTop += 1;
    }, 85);
  }
  function pause() { enabled = false; update(); }
  button.addEventListener("click", () => {
    enabled = !enabled;
    if (enabled && panel.scrollTop >= panel.scrollHeight - panel.clientHeight - 1) panel.scrollTop = 0;
    holdUntil = Date.now() + 700;
    update();
  });
  panel.addEventListener("pointerenter", () => { hovered = true; update(); });
  panel.addEventListener("pointerleave", () => { hovered = false; update(); });
  panel.addEventListener("focusin", () => { focused = true; update(); });
  panel.addEventListener("focusout", e => { focused = panel.contains(e.relatedTarget); update(); });
  panel.addEventListener("wheel", pause, {passive:true});
  panel.addEventListener("touchstart", pause, {passive:true});
  panel.addEventListener("keydown", e => {
    if (["ArrowDown", "ArrowUp", "PageDown", "PageUp", "Home", "End", " "].includes(e.key)) pause();
  });
  const stopOnReduced = () => { if (reduced.matches) pause(); };
  reduced.addEventListener("change", stopOnReduced);
  document.addEventListener("visibilitychange", update);
  const observer = visible ? null : new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    update();
  });
  observer?.observe(panel);
  const resize = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(update);
  resize?.observe(panel);
  update();
  return () => {
    observer?.disconnect();
    resize?.disconnect();
    reduced.removeEventListener("change", stopOnReduced);
    document.removeEventListener("visibilitychange", update);
    clearInterval(timer);
  };
}

// Render the page's own research records in the compact academic layout.
function renderAcademicContent(lang) {
  const zh = lang === "zh";
  const label = (en, cn) => zh ? cn : en;
  const esc = escapeHtml;
  const get = id => document.getElementById(id);
  const outside = 'target="_blank" rel="noopener noreferrer"';
  const heading = (icon, title, action = "") =>
    `<div class="section-heading"><h2><span class="heading-icon" aria-hidden="true">${icon}</span>${esc(title)}</h2>${action}</div>`;

  const institute = `<a href="https://www.ia.cas.cn/" ${outside}>${label("Institute of Automation, Chinese Academy of Sciences (CASIA)", "中国科学院自动化研究所")}</a>`;
  const introduction = zh
    ? `你好，我是<strong>${esc(SITE.nameCn || SITE.name)}</strong>，目前在${institute}攻读博士，导师为郭海云和王金桥。`
    : `Hi, I’m <strong>${esc(SITE.name)}</strong>, a Ph.D. student at the ${institute}, advised by Prof. Haiyun Guo and Prof. Jinqiao Wang.`;
  const interests = [
    ["On-Policy Distillation", ["On-Policy Self-Distillation", "Multi-Teacher OPD"],
      label("Transfer expertise through self-distillation and guidance from multiple teachers.",
            "通过同策略自蒸馏与多教师指导，将专家模型的能力迁移给学生模型。")],
    ["Recursive Self-Improvement", ["Self-Evolution"],
      label("Study how models evolve by generating new tasks and learning through self-play.",
            "研究模型如何通过自生成任务与自博弈训练持续提升自身能力。")],
    ["Reinforcement Learning", ["Post-training"],
      label("Improve reasoning during language and vision-language model post-training.",
            "在语言和视觉语言模型的后训练阶段，通过强化学习提升推理能力。")],
  ];
  const displayed = interests.filter(([name]) => SITE.interests.includes(name));
  const represented = new Set(displayed.flatMap(([name, children]) => [name, ...children]));
  SITE.interests.filter(item => !represented.has(item)).forEach(item => displayed.push([item, [], ""]));
  const bio = zh ? ZH.bio : SITE.bio;
  const works = label(
    "My first-author papers have been accepted at <strong>ICML 2026</strong>, <strong>COLM 2026</strong>, and <strong>EMNLP 2026 Main</strong>.",
    "我的三篇第一作者论文分别获 <strong>ICML 2026</strong>、<strong>COLM 2026</strong> 和 <strong>EMNLP 2026 主会</strong>录用。");
  const emailLink = SITE.links.email ? `<p class="contact-note">${label(
    `If you work on these topics, feel free to <a href="mailto:${esc(SITE.links.email)}">get in touch</a>.`,
    `欢迎对这些方向感兴趣的研究者<a href="mailto:${esc(SITE.links.email)}">通过邮件与我交流</a>。`)}</p>` : "";
  get("about").innerHTML = heading("👋", label("About me", "关于我")) +
    `<p class="intro">${introduction}</p>` +
    (bio.length > 1 ? bio.slice(1) : bio).map(x => `<p>${esc(x)}</p>`).join("") +
    `<p class="publication-summary">${works}</p>
    <p class="interests-lead">${label("My research interests include:", "我的研究方向包括：")}</p>
    <ul class="research-interests">${displayed.map(([name, , text]) =>
      `<li><span class="interest-mark" aria-hidden="true"></span><div><strong>${esc(zh ? ZH.interests[name] || name : name)}</strong>${
        text ? `<p>${esc(text)}</p>` : ""
      }</div></li>`).join("")}</ul>${emailLink}`;

  const highlightNames = {
    "Visual-Advantage On-Policy Distillation for Vision-Language Models": "VA-OPD",
    "On-Policy Distillation with Curriculum Turn-level Guidance for Multi-turn Agents": "Guided-OPD",
    "Unifying Group-Relative and Self-Distillation Policy Optimization via Sample Routing": "SRPO",
    "R-Diverse: Mitigating Diversity Illusion in Self-Play LLM Training": "R-Diverse",
  };
  const acceptances = SITE.news.filter(n => n.html.includes("accepted at")).map(n => {
    const title = n.html.match(/<em>(.*?)<\/em>/)?.[1];
    const venue = n.html.match(/<strong>(.*?)<\/strong>/)?.[1];
    const text = highlightNames[title] || title;
    if (!text || !venue) return {date:n.date, html:zh ? ZH.news[n.html] || n.html : n.html};
    const meeting = venue === "EMNLP 2026" ? label("EMNLP 2026 Main", "EMNLP 2026 主会") : venue;
    const short = `<strong>${esc(text)}</strong>`, conference = `<strong>${esc(meeting)}</strong>`;
    return {date:n.date, html:label(`${short} accepted at ${conference}.`, `${short} 获 ${conference} 录用。`)};
  });
  let fullNews = get("news").querySelector("#news-view")?.getAttribute("aria-expanded") === "true" || !acceptances.length;
  function newsPanel(keepScroll) {
    const previousScroll = keepScroll ? get("news").querySelector(".news-scroll")?.scrollTop || 0 : 0;
    const oldSetting = get("news").querySelector("#news-toggle")?.getAttribute("aria-pressed");
    if (releaseNewsScroller) releaseNewsScroller();
    const rows = fullNews ? SITE.news.map(n => ({date:n.date, html:zh ? ZH.news[n.html] || n.html : n.html})) : acceptances;
    const changeList = fullNews ? label("Acceptance highlights", "只看录用动态") : label(`All news (${SITE.news.length})`, `全部动态（${SITE.news.length}）`);
    get("news").innerHTML = heading("🎉", fullNews ? label("News", "学术动态") : label("Congrats", "录用动态"),
      '<button id="news-toggle" aria-controls="news-scroll" type="button"></button>') +
      `<div class="news-scroll" id="news-scroll" tabindex="0" role="region" aria-label="${fullNews ? label("Research news", "学术动态") : label("Acceptance highlights", "录用动态")}">
      <ul class="news-list${fullNews ? " news-list--all" : ""}">${rows.map(n => `<li class="news-item"><time class="news-date" datetime="${esc(n.date.replaceAll(".", "-"))}">${esc(n.date)}</time><p>${
        !fullNews ? '<span aria-hidden="true">🎉</span> ' : ""
      }${n.html}</p></li>`).join("")}</ul></div>` +
      (acceptances.length && SITE.news.length > acceptances.length ? `<p class="news-hint"><button class="section-link" id="news-view" type="button" aria-controls="news-scroll" aria-expanded="${fullNews}">${changeList}</button></p>` : "");
    const scroller = get("news-scroll");
    scroller.scrollTop = previousScroll;
    releaseNewsScroller = setupNewsScroller(scroller, get("news-toggle"), oldSetting, label);
    get("news-view")?.addEventListener("click", () => {
      fullNews = !fullNews;
      newsPanel(false);
      get("news-view")?.focus({preventScroll:true});
    });
  }
  newsPanel(true);

  const translatedEntries = (kind, key) => SITE[kind].map(entry =>
    zh ? ZH[kind][entry[key]] || entry : entry);
  const details = entry => (Array.isArray(entry.detail) ? entry.detail : [entry.detail]).filter(Boolean);
  get("experience").innerHTML = heading("💻", label("Internship experience", "实习经历")) +
    `<div class="experiences">${translatedEntries("experience", "org").map(entry =>
      `<article class="experience-item"><h3 class="experience-title"><span class="period">${esc(entry.period)}</span>｜<strong>${esc(entry.org)}</strong></h3>
      <ul class="experience-points"><li><span class="position">${esc(entry.role)}</span>${
        details(entry).map(item => ` — ${esc(item)}`).join("")
      }</li></ul></article>`).join("")}</div>`;

  const selectedIds = ["r-diverse", "srpo", "guided-opd", "data-free"];
  const selected = selectedIds.map(id => SITE.publications.find(p => p.figure === id)).filter(Boolean);
  const other = SITE.publications.filter(p => !selected.includes(p));
  const previousView = get("publications").querySelector("#other-publications");
  let showAll = Boolean(previousView && !previousView.hidden);

  function paperMarkup(p) {
    const links = Object.entries(p.links || {}).filter(([, value]) => value);
    const titleUrl = p.links?.Paper || links[0]?.[1];
    const title = titleUrl ? `<a href="${esc(titleUrl)}" ${outside}>${esc(p.title)}</a>` : esc(p.title);
    const preprint = p.status === "Preprint";
    const conference = p.venueLabel || (p.venue === "arXiv preprint" ? label("arXiv Preprint", "arXiv 预印本") : p.venue);
    const authors = p.authors.split(", ").map(author =>
      SITE.meNames.includes(author.replace(/\*+$/, "")) ? `<strong><u>${esc(author)}</u></strong>` : esc(author)
    ).join(", ");
    const imageSource = p.image;
    const imageText = (zh && p.imageAltZh) || p.imageAlt || label("Method figure for ", "方法图：") + p.title;
    const thumbnail = imageSource ? `<div class="paper-box-image"><a class="figure-button" href="${esc(imageSource)}" data-full-figure
      aria-label="${esc(label("Enlarge figure: ", "放大图片：") + imageText)}" ${outside}>
      <span class="venue-ribbon${preprint ? " preprint" : ""}">${esc(preprint ? label("Preprint", "预印本") : conference)} · ${p.year}</span>
      <img src="${esc(imageSource)}" alt="${esc(imageText)}" loading="lazy" referrerpolicy="no-referrer"></a></div>` : "";
    const topic = zh && p.domain === "Federated learning" ? "联邦学习" : p.domain;
    const note = p.note === "* Equal contribution" ? label(p.note, "* 同等贡献") : p.note;
    const buttons = links.map(([key,url]) => {
      const code = key === "Code";
      const icon = code ? '<path d="m8 5-6 7 6 7m8-14 6 7-6 7M14 3l-4 18"/>' : '<path d="M6 2h8l4 4v16H6zM14 2v6h6M9 12h6M9 16h6"/>';
      return `<a class="resource-button ${code ? "resource-code" : "resource-paper"}" href="${esc(url)}" ${outside}>
        <svg viewBox="0 0 24 24" aria-hidden="true">${icon}</svg>${esc(zh ? {Paper:"论文",Code:"代码"}[key] || key : key)}</a>`;
    }).join("");
    const cite = p.citations ? `<span class="paper-citations">${esc(label(p.citations + (p.citations === 1 ? " citation" : " citations"), p.citations + " 次引用"))}</span>` : "";
    const rank = p.alphaRank ? `<span class="paper-rank">alphaXiv #${esc(p.alphaRank)}</span>` : "";
    return `<article class="publication paper-box${imageSource ? "" : " publication--text"}">${thumbnail}<div class="paper-box-text">
      <h3>${title}</h3><p class="authors"><span class="detail-icon" aria-hidden="true">🧑‍💻</span> ${authors}</p>
      ${note ? `<p class="author-note">${esc(note)}</p>` : ""}
      <p class="paper-conference${preprint ? " preprint" : ""}"><span class="detail-icon" aria-hidden="true">🏛️</span> ${esc(conference)}, ${p.year}</p>
      ${topic ? `<div class="paper-topics"><span class="topic-tag">${esc(topic)}</span></div>` : ""}
      <div class="paper-links">${buttons}${cite}${rank}</div></div></article>`;
  }

  const toggleLabel = () => showAll
    ? label("Selected publications", "只看代表作") : label("All publications", "全部论文");
  const button = other.length
    ? `<button type="button" id="publications-toggle" class="section-link" aria-controls="other-publications" aria-expanded="${showAll}">${toggleLabel()}</button>` : "";
  get("publications").innerHTML = heading("✍️", label("Selected Publications", "代表论文"), button) +
    `<div class="publications">${selected.map(paperMarkup).join("")}</div>
     <div class="publications" id="other-publications"${showAll ? "" : " hidden"}>${other.map(paperMarkup).join("")}</div>`;
  get("publications-toggle")?.addEventListener("click", event => {
    showAll = !showAll;
    get("other-publications").hidden = !showAll;
    event.currentTarget.setAttribute("aria-expanded", String(showAll));
    event.currentTarget.textContent = toggleLabel();
  });
  const thumbnails = get("publications").querySelectorAll("[data-full-figure]");
  for (const link of thumbnails) {
    const img = link.querySelector("img");
    const omitUnavailableFigure = () => {
      link.closest("article").classList.add("publication--text");
      link.parentElement.hidden = true;
    };
    img.addEventListener("error", omitUnavailableFigure, {once:true});
    if (img.complete && !img.naturalWidth) omitUnavailableFigure();
  }
  if (thumbnails.length && typeof HTMLDialogElement !== "undefined") {
    const dialog = document.createElement("dialog");
    dialog.setAttribute("aria-labelledby", "figure-caption");
    dialog.innerHTML = `<div class="dialog-header"><p id="figure-caption"></p><button type="button">${label("Close", "关闭")}</button></div><img id="figure-full" alt="">`;
    get("publications").appendChild(dialog);
    const enlarged = dialog.querySelector("img");
    thumbnails.forEach(link => link.addEventListener("click", event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      if (typeof dialog.showModal !== "function") return;
      event.preventDefault();
      const thumbnail = link.querySelector("img");
      enlarged.src = link.href;
      enlarged.alt = thumbnail.alt;
      get("figure-caption").textContent = thumbnail.alt;
      dialog.showModal();
    }));
    dialog.querySelector("button").addEventListener("click", () => dialog.close());
    dialog.addEventListener("click", event => {
      if (event.target !== dialog) return;
      const box = dialog.getBoundingClientRect();
      if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) dialog.close();
    });
  }

  get("education").innerHTML = heading("🎓", label("Education", "教育经历")) +
    `<div class="education-list">${translatedEntries("education", "school").map(entry =>
      `<article class="education-item"><p class="education-title"><span class="period">${esc(entry.period)}</span>｜<strong class="school-name">${esc(entry.school)}</strong></p>
      <ul class="education-points">${[entry.degree,...details(entry)].map(item => `<li>${esc(item)}</li>`).join("")}</ul></article>`).join("")}</div>`;
  get("honors").innerHTML = heading("🏅", label("Honors", "荣誉与奖项")) +
    SITE.honors.map(h => `<p><strong>${esc(h.year)}</strong> · ${esc(zh ? ZH.honors[h.text] || h.text : h.text)}</p>`).join("");
}
