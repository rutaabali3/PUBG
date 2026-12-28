(() => {
  const entries = window.PUBG_ENTRIES;
  const key = new URLSearchParams(location.search).get("topic");
  const entry = Object.prototype.hasOwnProperty.call(entries, key) ? entries[key] : null;
  const container = document.getElementById("entry-content");
  function element(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }
  function link(text, href, className) {
    const node = element("a", className, text);
    node.href = href;
    return node;
  }
  if (!entry) {
    document.title = "Entry not found | PUBG Showcase";
    const box = element("section", "missing-entry");
    box.append(element("h1", "", "Entry not found"), element("p", "", "This detail page could not be found."), link("Browse all cards →", "index.html#content", "hero-cta"));
    container.append(box);
    return;
  }
  document.title = entry.title + " | PUBG Showcase";
  const crumbs = element("nav", "breadcrumbs");
  crumbs.setAttribute("aria-label", "Breadcrumb");
  crumbs.append(link("Showcase", "index.html#home"), element("span", "", "/"),
    link(entry.category, "index.html#" + ({ Maps: "maps", Players: "players", Achievements: "achievements", Cosmetics: "skins" }[entry.category] || "content")),
    element("span", "", "/"), element("span", "crumb-current", entry.title));
  const layout = element("div", "detail-layout");
  const article = element("article", "detail-article");
  article.append(element("p", "eyebrow", entry.kicker), element("h1", "detail-title", entry.title),
    element("p", "detail-intro", entry.intro));
  const figure = element("figure", "detail-lead");
  const leadButton = element("button", "lead-image");
  leadButton.type = "button";
  leadButton.setAttribute("aria-label", "Enlarge " + entry.images[0].caption);
  const leadImage = element("img");
  leadImage.src = entry.images[0].src;
  leadImage.alt = entry.images[0].caption;
  leadButton.append(leadImage);
  figure.append(leadButton, element("figcaption", "", entry.images[0].caption));
  article.append(figure);
  entry.sections.forEach(([title, body], i) => {
    const section = element("section", "article-section");
    section.id = "section-" + i;
    section.append(element("h2", "", title), element("p", "", body));
    article.append(section);
  });
  const gallery = element("section", "article-section");
  gallery.id = "gallery";
  gallery.append(element("h2", "", "Image gallery"));
  const grid = element("div", "gallery-grid");
  entry.images.forEach((image, i) => {
    const item = element("figure", "gallery-item");
    const button = element("button", "gallery-image");
    button.type = "button";
    button.setAttribute("aria-label", "Enlarge " + image.caption);
    const img = element("img");
    img.src = image.src;
    img.alt = image.caption;
    img.loading = "lazy";
    button.append(img);
    button.addEventListener("click", () => openViewer(i));
    item.append(button, element("figcaption", "", image.caption));
    grid.append(item);
  });
  gallery.append(grid);
  article.append(gallery);
  const sources = element("section", "article-section sources-section");
  sources.id = "sources";
  sources.append(element("h2", "", "Sources"));
  const sourceList = element("ol");
  entry.sources.forEach(([name, url]) => {
    const item = element("li");
    const anchor = link(name + " ↗", url);
    anchor.target = "_blank";
    anchor.rel = "noopener noreferrer";
    item.append(anchor);
    sourceList.append(item);
  });
  sources.append(sourceList, element("p", "source-note", "Images belong to their respective owners. Gallery images are credited in their captions and source links."));
  article.append(sources);
  const aside = element("aside", "detail-sidebar");
  aside.setAttribute("aria-label", "Entry information");
  const info = element("section", "info-panel");
  info.append(element("div", "info-heading", "At a glance"));
  const thumb = element("img", "info-image");
  thumb.src = entry.images[0].src;
  thumb.alt = "";
  info.append(thumb);
  const facts = element("dl", "facts");
  entry.facts.forEach(([label, value]) => {
    const row = element("div", "fact-row");
    row.append(element("dt", "", label), element("dd", "", value));
    facts.append(row);
  });
  info.append(facts);
  aside.append(info);
  const toc = element("nav", "contents-panel");
  toc.setAttribute("aria-label", "On this page");
  toc.append(element("h2", "", "On this page"));
  entry.sections.forEach(([title], i) => toc.append(link(title, "#section-" + i)));
  toc.append(link("Image gallery", "#gallery"), link("Sources", "#sources"));
  aside.append(toc);
  layout.append(article, aside);
  container.append(crumbs, layout);
  const collectionIds = {
    "explore-maps": ["erangel", "miramar", "sanhok"],
    "more-battlegrounds": ["vikendi", "deston", "taego"]
  };
  const related = collectionIds[key]
    ? collectionIds[key].map(id => [id, entries[id]])
    : Object.entries(entries).filter(([id, item]) => id !== key && item.category === entry.category).slice(0, 3);
  if (related.length) {
    const section = element("section", "related-section");
    section.append(element("p", "eyebrow", "Keep exploring"), element("h2", "", "Related entries"));
    const list = element("div", "related-grid");
    related.forEach(([id, item]) => {
      const anchor = link("", "detail.html?topic=" + encodeURIComponent(id), "related-card");
      const img = element("img");
      img.src = item.images[0].src;
      img.alt = "";
      img.loading = "lazy";
      anchor.append(img, element("span", "", item.title + " →"));
      list.append(anchor);
    });
    section.append(list);
    container.append(section);
  }
  const viewer = document.getElementById("image-viewer");
  let active = 0;
  function renderViewer() {
    const image = entry.images[active];
    const img = document.getElementById("viewer-image");
    img.src = image.src;
    img.alt = image.caption;
    document.getElementById("viewer-caption").textContent = (active + 1) + " / " + entry.images.length + " · " + image.caption;
  }
  function openViewer(i) {
    active = i;
    renderViewer();
    viewer.showModal();
  }
  function step(delta) {
    active = (active + delta + entry.images.length) % entry.images.length;
    renderViewer();
  }
  leadButton.addEventListener("click", () => openViewer(0));
  document.querySelector(".viewer-close").addEventListener("click", () => viewer.close());
  document.getElementById("viewer-prev").addEventListener("click", () => step(-1));
  document.getElementById("viewer-next").addEventListener("click", () => step(1));
  viewer.addEventListener("click", event => { if (event.target === viewer) viewer.close(); });
  viewer.addEventListener("keydown", event => {
    if (event.key === "ArrowLeft") { event.preventDefault(); step(-1); }
    if (event.key === "ArrowRight") { event.preventDefault(); step(1); }
  });
})();
