(() => {
  const slides = [
    { title: ["Welcome to", "Battlegrounds"], description: "Explore iconic maps, esports stories and the world of PUBG.", image: "assets/images/banner-hero.webp", link: "#maps", action: "Explore maps" },
    { title: ["Discover", "Erangel"], description: "Explore the classic island battleground and its open landscapes.", image: "assets/images/pubg-erangel.webp", link: "#maps", action: "View maps" },
    { title: ["Esports", "Spotlight"], description: "Meet the players and revisit the championship moments of 4Thrives.", image: "assets/images/4t-champions.jpg", link: "#players", action: "Meet the players" }
  ];
  const byId = id => document.getElementById(id);
  const art = byId("hero-art");
  const dots = [...document.querySelectorAll(".slide-dot")];
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let index = 0;
  let playing = !reducedMotion.matches;
  let timer;
  let hovering = false;
  let focused = false;

  function schedule() {
    window.clearTimeout(timer);
    if (playing && !hovering && !focused && !document.hidden) {
      timer = window.setTimeout(() => showSlide(index + 1), 7000);
    }
  }
  function updatePause() {
    byId("pause-slide").textContent = playing ? "Ⅱ" : "▶";
    byId("pause-slide").setAttribute("aria-label", playing ? "Pause slideshow" : "Play slideshow");
  }
  function showSlide(next) {
    index = (next + slides.length) % slides.length;
    const slide = slides[index];
    const title = byId("hero-title");
    title.replaceChildren(document.createTextNode(slide.title[0]), document.createElement("br"), document.createTextNode(slide.title[1]));
    byId("hero-description").textContent = slide.description;
    const link = byId("hero-link");
    link.replaceChildren(document.createTextNode(slide.action + " "), Object.assign(document.createElement("span"), { textContent: "→" }));
    link.lastChild.setAttribute("aria-hidden", "true");
    link.href = slide.link;
    art.style.backgroundImage = 'url("' + slide.image + '")';
    art.classList.remove("entering");
    void art.offsetWidth;
    art.classList.add("entering");
    dots.forEach((dot, n) => {
      dot.classList.toggle("selected", n === index);
      if (n === index) dot.setAttribute("aria-current", "true");
      else dot.removeAttribute("aria-current");
    });
    byId("slide-count").textContent = String(index + 1).padStart(2, "0") + " / 03";
    schedule();
  }
  byId("prev-slide").addEventListener("click", () => showSlide(index - 1));
  byId("next-slide").addEventListener("click", () => showSlide(index + 1));
  dots.forEach((dot, n) => dot.addEventListener("click", () => showSlide(n)));
  byId("pause-slide").addEventListener("click", () => { playing = !playing; updatePause(); schedule(); });
  const hero = byId("home");
  hero.addEventListener("mouseenter", () => { hovering = true; schedule(); });
  hero.addEventListener("mouseleave", () => { hovering = false; schedule(); });
  hero.addEventListener("focusin", () => { focused = true; schedule(); });
  hero.addEventListener("focusout", event => { if (!hero.contains(event.relatedTarget)) { focused = false; schedule(); } });
  document.addEventListener("visibilitychange", schedule);
  reducedMotion.addEventListener("change", () => { playing = !reducedMotion.matches; updatePause(); schedule(); });
  updatePause();
  schedule();
  slides.slice(1).forEach(slide => { const image = new Image(); image.src = slide.image; });

  const menu = document.querySelector(".menu-toggle");
  const nav = byId("site-nav");
  function closeMenu() { nav.classList.remove("open"); menu.setAttribute("aria-expanded", "false"); }
  menu.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    menu.setAttribute("aria-expanded", String(open));
  });
  const navLinks = [...nav.querySelectorAll("a")];
  navLinks.forEach(link => link.addEventListener("click", () => {
    navLinks.forEach(item => item.classList.toggle("current", item === link));
    closeMenu();
  }));

  const searchToggle = document.querySelector(".search-toggle");
  const panel = byId("search-panel");
  const input = byId("site-search");
  const results = byId("search-results");
  const cards = [...document.querySelectorAll("main .card")].map(card => ({
    title: card.querySelector(".card-title").textContent.trim(),
    text: card.querySelector(".card-text").textContent.trim(),
    href: card.querySelector(".btn-solid").getAttribute("href")
  }));
  document.querySelectorAll(".update-card").forEach(card => {
    const href = card.getAttribute("href");
    if (!cards.some(item => item.href === href)) {
      cards.push({
        title: card.querySelector("h3").textContent.trim(),
        text: card.querySelector("p").textContent.trim(),
        href
      });
    }
  });
  function closeSearch() {
    panel.hidden = true;
    searchToggle.setAttribute("aria-expanded", "false");
  }
  searchToggle.addEventListener("click", () => {
    if (!panel.hidden) { closeSearch(); return; }
    closeMenu();
    panel.hidden = false;
    searchToggle.setAttribute("aria-expanded", "true");
    input.focus();
  });
  input.addEventListener("input", () => {
    const query = input.value.trim().toLowerCase();
    results.replaceChildren();
    if (!query) return;
    const matches = cards.filter(card => (card.title + " " + card.text).toLowerCase().includes(query));
    if (!matches.length) { const p = document.createElement("p"); p.textContent = "No matching entries."; results.append(p); }
    matches.forEach(card => {
      const link = document.createElement("a");
      link.href = card.href;
      link.textContent = card.title;
      link.addEventListener("click", closeSearch);
      results.append(link);
    });
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      if (!panel.hidden) { closeSearch(); searchToggle.focus(); }
      closeMenu();
    }
  });
  document.addEventListener("click", event => {
    if (!panel.contains(event.target) && !searchToggle.contains(event.target)) closeSearch();
    if (!nav.contains(event.target) && !menu.contains(event.target)) closeMenu();
  });
})();
