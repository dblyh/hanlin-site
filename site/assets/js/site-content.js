import { loadContent, make, publishedEntries } from "./content-data.js";

const copy = {
  ja: ["募集中 — NOW LEASING", "募集停止中", "屋上スペース（此花区）", "現在公開中の物件はありません。", "この物件について聞く", "電話受付時間", "休"],
  "zh-Hant": ["招租中 — NOW LEASING", "暫停招租", "屋頂空間（此花區）", "目前沒有公開物件。", "詢問這個物件", "電話接聽時間", "休"],
  "zh-Hans": ["招租中 — NOW LEASING", "暂停招租", "屋顶空间（此花区）", "目前没有公开物件。", "询问这个物件", "电话接听时间", "休"],
};
const weekdays = ["sun", "mon", "tue", "wed", "thu", "fri", "sat"];
const photoFolder = "/site/assets/img/properties/";
const photoLabels = {
  ja: ["写真", "新しいタブで開く"],
  "zh-Hant": ["照片", "在新分頁開啟"],
  "zh-Hans": ["照片", "在新标签页打开"],
};
let propertyData;
let hoursData;

function propertyGallery(entry, lang) {
  if (!Array.isArray(entry.photos)) return null;
  const urls = new Set();
  for (const path of entry.photos) {
    if (typeof path !== "string" || !path.startsWith(photoFolder)) continue;
    const url = new URL(path, location.href);
    if (url.origin === location.origin && url.pathname.startsWith(photoFolder) &&
        /\.(?:jpe?g|png|webp)$/i.test(url.pathname) && !url.search && !url.hash) {
      urls.add(url.href);
    }
  }
  if (!urls.size) return null;
  const [photo, opensInNewTab] = photoLabels[lang] ?? photoLabels.ja;
  const gallery = make("ul", null, "site-property-photos");
  for (const [index, url] of [...urls].slice(0, 8).entries()) {
    const item = make("li");
    const link = make("a");
    link.href = url;
    link.target = "_blank";
    link.rel = "noopener";
    link.lang = lang;
    const label = `${entry.title} ${photo} ${index + 1}`;
    link.setAttribute("aria-label", `${label} (${opensInNewTab})`);
    const image = make("img");
    image.alt = label;
    image.loading = "lazy";
    image.decoding = "async";
    image.src = url;
    link.append(image);
    item.append(link);
    gallery.append(item);
  }
  return gallery;
}

function showProperties(data, lang, words) {
  const featured = document.querySelector("[data-featured-property]");
  const featuredStat = document.querySelector("[data-featured-stat]");
  const paused = data.featuredStatus === "paused";
  const hidden = data.featuredStatus === "hidden";
  featured.hidden = featuredStat.hidden = hidden;
  featured.classList.toggle("is-paused", paused);
  featured.querySelector("[data-featured-status]").textContent = words[paused ? 1 : 0];
  if (paused) featuredStat.querySelector(".num-cap").textContent = words[2];
  const note = featured.querySelector(".prop-note");
  const translated = data[lang === "zh-Hant" ? "featuredNoteHant" : "featuredNoteHans"];
  note.textContent = (lang !== "ja" && translated) || data.featuredNote || "";
  note.hidden = !note.textContent;

  const list = document.querySelector("[data-property-list]");
  const entries = publishedEntries(data);
  list.replaceChildren(...entries.map((entry) => {
    const item = make("article");
    item.lang = "ja";
    item.append(make("h3", entry.title));
    const details = [entry.location, entry.price].filter(Boolean).join(" / ");
    if (details) item.append(make("p", details));
    if (entry.description) item.append(make("p", entry.description));
    const gallery = propertyGallery(entry, lang);
    if (gallery) item.append(gallery);
    const inquiry = make("a", words[4], "site-property-inquiry");
    inquiry.lang = lang;
    inquiry.href = "#contact";
    item.append(inquiry);
    return item;
  }));
  list.hidden = entries.length === 0;
  const empty = document.querySelector("[data-property-empty]");
  empty.textContent = words[3];
  empty.hidden = !hidden || entries.length > 0;
}

function showHours(data, words) {
  const schedule = document.querySelector(".hours");
  schedule.setAttribute("aria-label", words[5]);
  schedule.querySelectorAll(".hours-day").forEach((cell, index) => {
    const value = data[weekdays[index]];
    if (typeof value !== "string" && value != null) return;
    const range = String(value ?? "").trim();
    const closed = !range;
    cell.classList.toggle("is-closed", closed);
    const time = cell.querySelector("i");
    time.classList.add("hours-time");
    if (closed) time.textContent = words[6];
    else if (/^\d{1,2}:00-\d{1,2}:00$/.test(range)) time.textContent = range.replaceAll(":00", "");
    else {
      const [start, end] = range.split("-");
      time.textContent = start;
      if (end) time.append(make("br"), document.createTextNode(end));
    }
    cell.setAttribute("aria-label", `${cell.querySelector("b").textContent} ${range || words[6]}`);
  });
  const notice = document.querySelector("[data-hours-notice]");
  notice.textContent = data.notice || "";
  notice.hidden = !notice.textContent;
}

function render() {
  const lang = document.documentElement.lang;
  const words = copy[lang] ?? copy.ja;
  if (propertyData) showProperties(propertyData, lang, words);
  if (hoursData) showHours(hoursData, words);
  document.dispatchEvent(new Event("site-content-change"));
}

document.addEventListener("site-language-change", render);
loadContent("properties").then((data) => { propertyData = data; render(); }).catch(console.error);
loadContent("hours").then((data) => { hoursData = data; render(); }).catch(console.error);
