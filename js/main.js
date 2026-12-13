(function () {
  "use strict";

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  }

  function formatViews(n) {
    if (!n) return "";
    if (n >= 1e6) return (n / 1e6).toFixed(1).replace(/\.0$/, "") + "M views";
    if (n >= 1e3) return (n / 1e3).toFixed(1).replace(/\.0$/, "") + "K views";
    return n + " views";
  }

  // Image with a plain logo tile if the file is missing.
  function media(src, alt, ratioClass) {
    const wrap = el("div", "media " + ratioClass);
    const fallback = el("span", "media-fallback");
    fallback.setAttribute("aria-hidden", "true");
    wrap.appendChild(fallback);
    if (src) {
      const img = new Image();
      img.alt = alt;
      img.onload = function () { wrap.appendChild(img); wrap.classList.add("has-img"); };
      img.src = src;
    }
    return wrap;
  }

  // Stats
  const stats = document.getElementById("stats");
  SITE.stats.forEach(function (s) {
    const item = el("div", "stat");
    item.appendChild(el("strong", null, s.value));
    item.appendChild(el("span", null, s.label));
    stats.appendChild(item);
  });

  // Top views
  const topGrid = document.getElementById("top-grid");
  TOP_VIEWS.slice()
    .sort(function (a, b) { return (b.views || 0) - (a.views || 0); })
    .forEach(function (post, i) {
      const card = el("a", "reel");
      card.href = post.link;
      card.target = "_blank";
      card.rel = "noopener";
      const m = media(post.image, post.title, "ratio-reel");
      m.appendChild(el("span", "rank", "#" + (i + 1)));
      card.appendChild(m);
      const views = formatViews(post.views);
      if (views) card.appendChild(el("p", "reel-views", views));
      card.appendChild(el("p", "reel-title", post.title));
      topGrid.appendChild(card);
    });

  // Brand projects
  const brandGrid = document.getElementById("brand-grid");
  BRANDS.forEach(function (b) {
    const card = el("article", "brand");
    card.appendChild(media(b.image, b.name, "ratio-square"));
    const body = el("div", "brand-body");
    body.appendChild(el("p", "brand-type", b.type));
    body.appendChild(el("h3", null, b.name));
    body.appendChild(el("p", "brand-summary", b.summary));
    const link = el("a", "text-link", "View post →");
    link.href = b.link;
    link.target = "_blank";
    link.rel = "noopener";
    body.appendChild(link);
    card.appendChild(body);
    brandGrid.appendChild(card);
  });

  // Areas
  const areas = document.getElementById("areas");
  SITE.areas.forEach(function (a) { areas.appendChild(el("li", null, a)); });

  // Contact links
  const links = document.getElementById("contact-links");
  [
    ["Instagram", SITE.instagram],
    ["@foodstuff.menu", SITE.menuPage],
    ["Threads", SITE.threads],
    ["Facebook", SITE.facebook],
    [SITE.email, SITE.email ? "mailto:" + SITE.email : ""],
  ].forEach(function (pair) {
    if (!pair[1]) return;
    const li = el("li");
    const a = el("a", null, pair[0]);
    a.href = pair[1];
    if (!pair[1].startsWith("mailto:")) { a.target = "_blank"; a.rel = "noopener"; }
    li.appendChild(a);
    links.appendChild(li);
  });

  document.getElementById("year").textContent = new Date().getFullYear();
})();
