document.documentElement.classList.add("js");

const projects = [
  {
    title: "个人博客",
    description: "把技术笔记和学习复盘放在一个固定地方，以后回看时能找到当时的想法。",
    tags: ["HTML", "CSS", "写作"],
    status: "整理中",
    link: "#about",
    image: "assets/project-blog-notes.png",
  },
  {
    title: "项目展示页",
    description: "把散落的小作品收起来，先做成能翻看的首页，再慢慢补真实链接。",
    tags: ["JavaScript", "响应式", "作品集"],
    status: "待替换",
    link: "#contact",
    image: "assets/project-gallery-board.png",
  },
  {
    title: "实验作品",
    description: "放一些还不成熟的小交互、小页面和工具想法。先试出来，再决定要不要继续做大。",
    tags: ["Prototype", "UI", "实验"],
    status: "进行中",
    link: "#recent",
    image: "assets/project-experiment-sketch.png",
  },
];

const projectGrid = document.querySelector("#project-grid");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function escapeHtml(value) {
  const span = document.createElement("span");
  span.textContent = value;
  return span.innerHTML;
}

function createProjectCard(project, index) {
  const article = document.createElement("article");
  article.className = "project-card reveal magnet";
  article.style.setProperty("--tilt", index === 0 ? "-1.8deg" : index === 1 ? "1.6deg" : "-0.8deg");
  article.style.setProperty("--delay", `${index * 90}ms`);

  const tags = project.tags
    .map((tag) => `<span class="tag">${escapeHtml(tag)}</span>`)
    .join("");

  article.innerHTML = `
    <a class="project-image" href="${project.link}" aria-label="查看 ${escapeHtml(project.title)}">
      <img
        src="${project.image}"
        alt="${escapeHtml(project.title)} 项目日记插图"
        loading="lazy"
        width="627"
        height="627"
      >
    </a>
    <div class="project-content">
      <div class="project-meta">
        <span>${escapeHtml(project.status)}</span>
        <span>${escapeHtml(project.tags[0])}</span>
      </div>
      <h3>${escapeHtml(project.title)}</h3>
      <p>${escapeHtml(project.description)}</p>
      <div class="tag-list" aria-label="${escapeHtml(project.title)} 标签">${tags}</div>
      <a class="project-link" href="${project.link}" aria-label="翻看 ${escapeHtml(project.title)}">翻看这一页</a>
    </div>
  `;

  return article;
}

if (projectGrid) {
  const fragment = document.createDocumentFragment();
  projects.forEach((project, index) => {
    fragment.append(createProjectCard(project, index));
  });
  projectGrid.append(fragment);
}

const statusWords = ["整理入口", "试新交互", "写点笔记", "修一处细节"];
const statusWord = document.querySelector("[data-status-word]");

if (statusWord && !reducedMotion) {
  let statusIndex = 0;
  window.setInterval(() => {
    statusIndex = (statusIndex + 1) % statusWords.length;
    statusWord.classList.add("is-switching");
    window.setTimeout(() => {
      statusWord.textContent = statusWords[statusIndex];
      statusWord.classList.remove("is-switching");
    }, 180);
  }, 2200);
}

const playground = document.querySelector("[data-playground]");

if (playground && !reducedMotion && window.matchMedia("(pointer: fine)").matches) {
  playground.addEventListener("pointermove", (event) => {
    const rect = playground.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    playground.style.setProperty("--mx", x.toFixed(3));
    playground.style.setProperty("--my", y.toFixed(3));
  });

  playground.addEventListener("pointerleave", () => {
    playground.style.setProperty("--mx", "0");
    playground.style.setProperty("--my", "0");
  });
}

if (!reducedMotion && window.matchMedia("(pointer: fine)").matches) {
  document.querySelectorAll(".magnet").forEach((item) => {
    item.addEventListener("pointermove", (event) => {
      const rect = item.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      item.style.setProperty("--dx", `${(x * 10).toFixed(2)}px`);
      item.style.setProperty("--dy", `${(y * 10).toFixed(2)}px`);
    });

    item.addEventListener("pointerleave", () => {
      item.style.setProperty("--dx", "0px");
      item.style.setProperty("--dy", "0px");
    });
  });
}

const revealItems = document.querySelectorAll(".reveal");

if (reducedMotion) {
  revealItems.forEach((item) => item.classList.add("is-visible"));
} else {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.16 }
  );

  revealItems.forEach((item) => observer.observe(item));
}
