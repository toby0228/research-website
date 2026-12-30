// Turns the entries in content.js into page elements. No content is stored here.
(() => {
  const content = window.CSI_CONTENT;
  const $ = (id) => document.getElementById(id);

  // Build an element. Text is always inserted as text, never as HTML.
  function el(tag, props = {}, ...children) {
    const node = Object.assign(document.createElement(tag), props);
    node.append(...children.filter(Boolean));
    return node;
  }

  function icon(viewBox, path, className) {
    const holder = document.createElement("div");
    holder.innerHTML = `<svg viewBox="${viewBox}" class="${className || ""}" aria-hidden="true" focusable="false">${path}</svg>`;
    return holder.firstChild;
  }

  const person = (x, y, scale, opacity) =>
    `<g transform="translate(${x} ${y}) scale(${scale})" opacity="${opacity}"><circle cy="-34" r="19"/><path d="M-38 36c0-27 16-42 38-42s38 15 38 42z"/></g>`;

  function link(text, url) {
    const a = el("a", { href: url }, text);
    if (/^https?:/i.test(url)) {
      a.append(icon("0 0 10 10", '<path d="M2 1h7v7M9 1L1 9" fill="none" stroke="currentColor" stroke-width="1.5"/>', "external"));
    }
    return a;
  }

  // A photo, or a labeled placeholder when the photo is missing or fails to load.
  function photo(src, alt, isTeam) {
    const box = el("div", { className: isTeam ? "photo team" : "photo" });
    const placeholder = () => {
      const art = isTeam
        ? icon("0 0 320 150", person(105, 100, 1, 0.55) + person(215, 100, 1, 0.55) + person(50, 110, 1.1, 1) + person(160, 110, 1.1, 1) + person(270, 110, 1.1, 1))
        : icon("0 0 80 92", person(40, 55, 1, 1));
      box.replaceChildren(art, el("span", {}, isTeam ? "Team photo placeholder" : "Photo placeholder"));
    };
    if (src) {
      const img = el("img", { alt });
      img.addEventListener("error", placeholder);
      img.src = src;
      box.append(img);
    } else {
      placeholder();
    }
    return box;
  }

  function setText(id, text) {
    const node = $(id);
    if (!node) return;
    node.textContent = text || "";
    node.hidden = !text;
  }

  function newsItem(item, full) {
    const [year, month, day] = item.date.split("-").map(Number);
    const date = new Date(year, month - 1, day).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" });
    const url = item.link || (full ? "" : `news.html#${item.id}`);
    const heading = el(full ? "h2" : "h3", {}, url ? link(item.title, url) : item.title);
    return el("article", { className: "news-item", id: full ? item.id : "" },
      el("time", { dateTime: item.date }, date),
      el("div", {}, heading, el("p", {}, item.summary),
        full && item.body && el("p", { className: "body" }, item.body),
        full && item.image && el("img", { src: item.image, alt: item.imageDescription || "" })));
  }

  function memberCard(m, headingTag) {
    const extras = [
      m.email && ["Email", `mailto:${m.email}`],
      m.publications && ["Publications", m.publications],
      m.scholar && ["Google Scholar", m.scholar],
    ].filter(Boolean).map(([label, url]) => {
      const a = link(label, url);
      a.setAttribute("aria-label", `${label}, ${m.name}`);
      return a;
    });
    return el("article", { className: "member" },
      photo(m.photo, `Photo of ${m.name}`),
      el(headingTag, {}, m.website ? link(m.name, m.website) : m.name),
      el("p", { className: "role" }, m.role),
      m.affiliation && el("p", {}, m.affiliation),
      m.interests && el("p", {}, m.interests),
      extras.length && el("p", { className: "links" }, ...extras));
  }

  const news = [...content.news].sort((a, b) => b.date.localeCompare(a.date));

  setText("intro-text", content.intro.text);
  setText("intro-note", content.intro.note);
  setText("news-note", content.notes.news);
  setText("people-note", content.notes.people);
  setText("research-note", content.notes.research);
  setText("preview-note", content.previewNote);

  if (content.contact.email) {
    $("contact-email").replaceChildren(link(content.contact.email, `mailto:${content.contact.email}`));
  }

  if ($("news-archive")) $("news-archive").append(...news.map((n) => newsItem(n, true)));

  if ($("news-list")) {
    $("team-photo").append(photo(content.intro.photo, content.intro.photoDescription, true));

    $("news-list").append(...news.slice(0, 3).map((n) => newsItem(n, false)));
    if (news.length > 3) $("news-list").append(el("p", { className: "more" }, link("All news", "news.html")));

    // Members without a recognized group come first, with no group heading.
    const groups = content.memberGroups || [];
    const ungrouped = content.members.filter((m) => !groups.includes(m.group));
    if (ungrouped.length) $("people-list").append(el("div", { className: "grid" }, ...ungrouped.map((m) => memberCard(m, "h3"))));
    for (const name of groups) {
      const members = content.members.filter((m) => m.group === name);
      if (members.length) {
        $("people-list").append(el("h3", { className: "group-title" }, name),
          el("div", { className: "grid" }, ...members.map((m) => memberCard(m, "h4"))));
      }
    }

    $("research-list").append(el("div", { className: "grid" }, ...content.research.map((r) =>
      el("article", { className: "area" }, el("h3", {}, r.link ? link(r.title, r.link) : r.title), el("p", {}, r.summary)))));
  }

  // Content is added after the page loads, so jump to the requested section now.
  if (location.hash.length > 1) $(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView();
})();
