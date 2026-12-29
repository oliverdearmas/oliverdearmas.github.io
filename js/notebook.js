// Builds the notebook on the home page from the list in entries.js.
// You shouldn't need to edit this file.

const list = document.querySelector("#entries");

function make(tag, text, className) {
  const element = document.createElement(tag);
  if (text) element.textContent = text;
  if (className) element.className = className;
  return element;
}

const newestFirst = ENTRIES.filter((entry) => !entry.draft).sort((a, b) => b.date.localeCompare(a.date));

newestFirst.forEach((entry) => {
  const article = make("article", "", "notebook-entry");

  // Noon keeps the date from slipping a day in US time zones
  const day = new Date(entry.date + "T12:00:00");
  const time = make("time", "Week of " + day.toLocaleDateString("en-US", { dateStyle: "long" }));
  time.dateTime = entry.date;
  article.append(time, make("h3", entry.title));

  entry.text.trim().split(/\n\s*\n/).forEach((paragraph) => {
    const lines = paragraph.split("\n");
    if (lines.every((line) => line.startsWith("- "))) {
      const bullets = make("ul");
      lines.forEach((line) => bullets.append(make("li", line.slice(2))));
      article.append(bullets);
    } else {
      article.append(make("p", paragraph));
    }
  });

  const images = entry.images || (entry.image ? [{
    src: entry.image,
    alt: entry.caption || entry.title,
  }] : []);

  images.forEach((image) => {
    const figure = make("figure");
    figure.style.maxWidth = "480px";
    const img = make("img");
    img.alt = image.alt;
    if (image.width && image.height) {
      img.width = image.width;
      img.height = image.height;
    }
    img.loading = "lazy";
    img.decoding = "async";
    img.onerror = () => img.replaceWith(make("div", "Missing photo: " + image.src, "ph"));
    img.src = image.src;
    figure.append(img);
    if (!entry.images && entry.caption) figure.append(make("figcaption", entry.caption));
    article.append(figure);
  });

  function addLink(url, label) {
    const paragraph = make("p");
    const anchor = make("a", label);
    anchor.href = url;
    paragraph.append(anchor);
    article.append(paragraph);
  }
  if (entry.video) addLink(entry.video, "Watch the video" + (entry.caption && !entry.image ? ": " + entry.caption : ""));
  if (entry.link) addLink(entry.link, entry.linkText || "Open file");

  list.append(article);
});