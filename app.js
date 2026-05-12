/* Dudes — JSON-driven routing for project subpages.
 *
 * To add or update a project:
 *   1. Open content.json
 *   2. Add a new entry under "projects" with a unique "id"
 *   3. Push images into ./assets/ and reference them by relative path
 *   4. Commit & push — GitHub Pages handles the rest.
 *
 * Link format from the homepage:
 *   project-template.html?id=<your-project-id>
 */

(function () {
  const CONTENT_URL = "content.json";

  async function loadContent() {
    const res = await fetch(CONTENT_URL, { cache: "no-store" });
    if (!res.ok) throw new Error("Failed to load content.json");
    return res.json();
  }

  function escapeHtml(str) {
    return String(str ?? "").replace(/[&<>"']/g, (c) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    }[c]));
  }

  async function renderCategoryGrid(elementId) {
    const root = document.getElementById(elementId);
    if (!root) return;
    try {
      const data = await loadContent();
      const projects = data.projects || [];
      root.innerHTML = projects.map((p) => `
        <a class="cat-card" href="project-template.html?id=${encodeURIComponent(p.id)}">
          <div class="cat-thumb" style="${p.cover ? `background-image:url('${escapeHtml(p.cover)}')` : ""}">
            <span class="cat-tag">${escapeHtml(p.tag || "Project")}</span>
          </div>
          <div class="cat-body">
            <h3>${escapeHtml(p.title)}</h3>
            <p>${escapeHtml(p.summary || "")}</p>
            <span class="cat-cta">Open →</span>
          </div>
        </a>
      `).join("");
    } catch (e) {
      root.innerHTML = `<p class="error">Could not load projects. ${escapeHtml(e.message)}</p>`;
    }
  }

  async function renderProjectPage(elementId) {
    const root = document.getElementById(elementId);
    if (!root) return;
    const id = new URLSearchParams(window.location.search).get("id");
    if (!id) {
      root.innerHTML = `<h1>Project not specified</h1><p>Add <code>?id=&lt;project-id&gt;</code> to the URL.</p>`;
      return;
    }
    try {
      const data = await loadContent();
      const project = (data.projects || []).find((p) => p.id === id);
      if (!project) {
        root.innerHTML = `<h1>Project not found</h1><p>No project with id <code>${escapeHtml(id)}</code> in content.json.</p>`;
        return;
      }
      document.title = `${project.title} — Dudes`;

      const sections = (project.sections || []).map((s) => {
        if (s.type === "text") {
          return `<section class="proj-section"><h2>${escapeHtml(s.heading || "")}</h2><p>${escapeHtml(s.body || "")}</p></section>`;
        }
        if (s.type === "image") {
          return `<figure class="proj-figure"><img src="${escapeHtml(s.src)}" alt="${escapeHtml(s.alt || "")}" loading="lazy" />${s.caption ? `<figcaption>${escapeHtml(s.caption)}</figcaption>` : ""}</figure>`;
        }
        if (s.type === "list") {
          const items = (s.items || []).map((i) => `<li>${escapeHtml(i)}</li>`).join("");
          return `<section class="proj-section"><h2>${escapeHtml(s.heading || "")}</h2><ul>${items}</ul></section>`;
        }
        if (s.type === "file") {
          return `<section class="proj-section"><h2>${escapeHtml(s.heading || "Download")}</h2><a class="btn primary" href="${escapeHtml(s.src)}" download>${escapeHtml(s.label || "Download file")}</a></section>`;
        }
        return "";
      }).join("");

      root.innerHTML = `
        <header class="proj-header">
          <p class="eyebrow">${escapeHtml(project.tag || "Project")}</p>
          <h1>${escapeHtml(project.title)}</h1>
          <p class="lead">${escapeHtml(project.summary || "")}</p>
          ${project.contributors ? `<p class="proj-meta">By ${project.contributors.map(escapeHtml).join(", ")}</p>` : ""}
        </header>
        ${project.cover ? `<figure class="proj-cover"><img src="${escapeHtml(project.cover)}" alt="${escapeHtml(project.title)}" /></figure>` : ""}
        ${sections}
      `;
    } catch (e) {
      root.innerHTML = `<p class="error">Could not load project. ${escapeHtml(e.message)}</p>`;
    }
  }

  window.Dudes = { renderCategoryGrid, renderProjectPage };
})();