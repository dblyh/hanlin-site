// hanlin.jp — renders /content/*.json into the page.
// The JSON files are the source of truth and keep the schema of the previous site.
import { t, getLang, onLangChange, langHref } from "./i18n.js";

const CONTENT_DIR = new URL("../../../content/", import.meta.url);
const PHOTO_DIR = "/site/assets/img/properties/";
const NEWS_IMG_DIR = "/site/assets/img/news/";
const MAIL = "hanlin@hanlin.jp";
const TEL = "tel:0676505103";
const DAYS = ["sun", "mon", "tue", "wed", "thu", "fri", "sat"];

const cache = new Map();
export function loadContent(name) {
  if (!cache.has(name)) {
    cache.set(name, fetch(new URL(`${name}.json`, CONTENT_DIR), { cache: "no-cache" }).then((res) => {
      if (!res.ok) throw new Error(`${name}.json: HTTP ${res.status}`);
      return res.json();
    }));
  }
  return cache.get(name);
}

export const publishedEntries = (data) =>
  (Array.isArray(data?.entries) ? data.entries : []).filter((e) => e && typeof e === "object" && e.published === true);

/* ---------- helpers ---------- */
function h(tag, props, ...kids) {
  const el = document.createElement(tag);
  if (props) {
    for (const [k, v] of Object.entries(props)) {
      if (v == null || v === false) continue;
      if (k === "class") el.className = v;
      else if (k === "text") el.textContent = v;
      else el.setAttribute(k, v === true ? "" : v);
    }
  }
  for (const kid of kids.flat()) if (kid != null && kid !== false && kid !== "") el.append(kid);
  return el;
}
const ICON = {
  arr: '<svg class="arr" viewBox="0 0 16 10" aria-hidden="true"><path d="M1 5h14M11 1l4 4-4 4"/></svg>',
  zoom: '<svg viewBox="0 0 14 14" aria-hidden="true"><circle cx="6" cy="6" r="4.5"/><path d="M9.3 9.3 13 13M4 6h4M6 4v4"/></svg>',
  house: '<svg viewBox="0 0 48 48" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2"><path d="M7 26 24 9l17 17M13 20v20h22V20M20 40V30h8v10"/></svg>',
};
function icon(name) {
  const tpl = document.createElement("template");
  tpl.innerHTML = ICON[name];
  return tpl.content.firstChild;
}
const pad = (n) => String(n).padStart(2, "0");
const str = (v) => (v == null ? "" : String(v)).trim();

function parseDate(value) {
  const m = /^(\d{4})-(\d{1,2})(?:-(\d{1,2}))?/.exec(str(value));
  return m ? { y: +m[1], m: +m[2], d: m[3] ? +m[3] : null } : null;
}
function timeEl(value, cls) {
  const p = parseDate(value);
  if (!p) return h("span", { class: cls, text: str(value) });
  return h("time", {
    class: cls,
    datetime: p.d ? `${p.y}-${pad(p.m)}-${pad(p.d)}` : `${p.y}-${pad(p.m)}`,
    text: p.d ? t("date", p) : t("yearMonth", p),
  });
}
function loadError(target) {
  target.replaceChildren(h(target.tagName === "UL" || target.tagName === "OL" ? "li" : "p", { class: "load-error", text: t("loadError") }));
  target.removeAttribute("aria-busy");
}

export function mailto(subject, body) {
  return `mailto:${MAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body.replace(/\n/g, "\r\n"))}`;
}

/* ---------- company profile ---------- */
const FIELDS = ["name", "englishName", "established", "capital", "representative", "address", "license", "licenseDate", "association", "guarantee", "business", "phone", "email", "languages"];

function formatCapital(n) {
  if (n >= 10000 && n % 10000 === 0) return t("capitalMan", { n: (n / 10000).toLocaleString("ja-JP") });
  return t("capitalYen", { n: n.toLocaleString("ja-JP") });
}

function renderProfile(dl, data) {
  const spec = dl.dataset.profile;
  const keys = spec === "all" ? FIELDS : spec.split(",").map((s) => s.trim());
  const rows = [];
  for (const key of keys) {
    const value = data[key];
    if (value == null || value === "") continue;
    const dd = h("dd");
    if (key === "established" || key === "licenseDate") dd.append(timeEl(value));
    else if (key === "capital" && Number.isFinite(Number(value))) dd.textContent = formatCapital(Number(value));
    else if (key === "email" && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) dd.append(h("a", { href: `mailto:${value}`, text: value }));
    else if (key === "phone" && /^[+\d()][\d() -]+$/.test(value)) dd.append(h("a", { href: `tel:${value.replace(/[^+\d]/g, "")}`, text: value }));
    else {
      dd.lang = "ja";
      dd.textContent = str(value);
      if (key === "name" && data.englishName && !keys.includes("englishName")) {
        dd.append(h("br"), h("span", { class: "en", lang: "en", text: str(data.englishName) }));
      }
    }
    rows.push(h("div", null, h("dt", { text: t(`f_${key}`) }), dd));
  }
  dl.replaceChildren(...rows);
  dl.removeAttribute("aria-busy");
}

/* ---------- history (grouped by year) ---------- */
function renderHistory(ol, data) {
  const entries = (Array.isArray(data?.entries) ? data.entries : [])
    .filter((e) => e && parseDate(e.month) && str(e.description))
    .sort((a, b) => str(a.month).localeCompare(str(b.month)));
  const years = new Map();
  for (const e of entries) {
    const p = parseDate(e.month);
    if (!years.has(p.y)) years.set(p.y, []);
    years.get(p.y).push([p, str(e.description)]);
  }
  ol.replaceChildren(...[...years].map(([year, items]) =>
    h("li", null,
      h("span", { class: "tl-y", text: String(year) }),
      h("ul", { class: "tl-items" }, items.map(([p, text], i) =>
        h("li", null,
          h("time", { datetime: `${p.y}-${pad(p.m)}`, class: i && items[i - 1][0].m === p.m ? "is-repeat" : null, text: t("month", p) }),
          h("span", { lang: "ja", text }))))
    )));
  ol.removeAttribute("aria-busy");
}

/* ---------- news ---------- */
function newsItems(data) {
  const entries = publishedEntries(data)
    .filter((e) => parseDate(e.date) && str(e.title))
    .sort((a, b) => str(b.date).localeCompare(str(a.date)));
  const seen = new Map();
  return entries.map((e) => {
    const base = `news-${str(e.date).slice(0, 10)}`;
    const n = (seen.get(base) ?? 0) + 1;
    seen.set(base, n);
    return { ...e, id: n > 1 ? `${base}-${n}` : base };
  });
}

function renderNewsList(ul, data) {
  const limit = Number(ul.dataset.news) || 3;
  const items = newsItems(data).slice(0, limit);
  if (!items.length) ul.replaceChildren(h("li", { class: "load-error", text: t("newsEmpty") }));
  else ul.replaceChildren(...items.map((e) =>
    h("li", null,
      h("a", { href: langHref(`/company/#${e.id}`) },
        timeEl(e.date),
        h("span", { class: "news-t", lang: "ja", text: str(e.title) }),
        icon("arr")))));
  ul.removeAttribute("aria-busy");
}

function renderNewsPill(a, data) {
  const [latest] = newsItems(data);
  if (!latest) { a.hidden = true; return; }
  const time = timeEl(latest.date);
  a.querySelector("time").replaceWith(time);
  a.querySelector(".news-pill-title").textContent = str(latest.title);
  a.setAttribute("href", langHref(`/company/#${latest.id}`));
  a.hidden = false;
}

// optional image picked in Pages CMS; only files from our own news image folder are shown
function newsFigure(entry) {
  const url = localImage(entry.image, NEWS_IMG_DIR);
  if (!url) return null;
  const alt = str(entry.imageAlt) || str(entry.title);
  const img = h("img", { src: url, alt, loading: "lazy", decoding: "async" });
  const figure = h("figure", { class: "news-figure" },
    h("a", { href: url, target: "_blank", rel: "noopener" }, img));
  img.addEventListener("error", () => figure.remove(), { once: true });
  return figure;
}

function renderNewsFull(box, data) {
  const items = newsItems(data);
  const nodes = [];
  if (getLang() !== "ja" && items.length) nodes.push(h("p", { class: "news-orig", text: t("originalNote") }));
  if (!items.length) nodes.push(h("p", { class: "load-error", text: t("newsEmpty") }));
  for (const e of items) {
    const article = h("article", { class: "news-article", id: e.id, lang: "ja" },
      timeEl(e.date),
      h("h3", { text: str(e.title) }),
      newsFigure(e),
      str(e.body) ? h("p", { class: "news-body", text: str(e.body) }) : null);
    const areas = Array.isArray(e.businessAreas) ? e.businessAreas.map(str).filter(Boolean) : [];
    if (areas.length) {
      article.append(h("table", { class: "news-areas" },
        h("thead", null, h("tr", null, h("th", { scope: "col", lang: getLang(), text: t("businessAreas") }))),
        h("tbody", null, areas.map((v) => h("tr", null, h("td", { text: v }))))));
    }
    nodes.push(article);
  }
  box.replaceChildren(...nodes);
  box.removeAttribute("aria-busy");
}

/* ---------- hours ---------- */
function parseRange(value) {
  const m = /^\s*(\d{1,2}):(\d{2})\s*[-–—~〜～]\s*(\d{1,2}):(\d{2})\s*$/.exec(str(value));
  if (!m) return null;
  return { start: +m[1] * 60 + +m[2], end: +m[3] * 60 + +m[4], s: `${+m[1]}:${m[2]}`, e: `${+m[3]}:${m[4]}` };
}
function jstNow() {
  const parts = {};
  for (const p of new Intl.DateTimeFormat("en-US", { timeZone: "Asia/Tokyo", weekday: "short", hour: "numeric", minute: "numeric", hourCycle: "h23" }).formatToParts(new Date())) parts[p.type] = p.value;
  return { day: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(parts.weekday), min: (+parts.hour % 24) * 60 + +parts.minute };
}
const dayName = (i) => t("wdLong", { d: t("wdShort")[i] });

function renderHours(data) {
  const table = document.querySelector("[data-hours]");
  const statusEl = document.querySelector("[data-hours-status]");
  const noticeEl = document.querySelector("[data-hours-notice]");
  const now = jstNow();
  const ranges = DAYS.map((d) => ({ raw: str(data?.[d]), range: parseRange(data?.[d]) }));

  if (table) {
    const short = t("wdShort");
    const head = h("tr", null, DAYS.map((_, i) => h("th", { scope: "col", class: i === now.day ? "is-today" : null, text: short[i] })));
    const body = h("tr", null, ranges.map(({ raw, range }, i) => {
      const today = i === now.day ? " is-today" : "";
      if (!raw) return h("td", { class: `is-closed${today}`, "aria-label": t("closedDay", { d: dayName(i) }), text: t("closedCell") });
      const td = h("td", { class: today.trim() || null, "aria-label": t("hoursAria", { d: dayName(i), range: raw }) });
      if (range) td.append(range.s, h("br"), range.e);
      else td.textContent = raw;
      return td;
    }));
    table.tHead.replaceChildren(head);
    table.tBodies[0].replaceChildren(body);
  }

  if (statusEl) {
    const today = ranges[now.day]?.range;
    let msg = "";
    let state = "closed";
    const nextOpen = () => {
      for (let k = 1; k <= 7; k++) {
        const i = (now.day + k) % 7;
        const r = ranges[i].range;
        if (r) return k === 1 ? t("nextTomorrow", { start: r.s }) : t("nextDay", { day: dayName(i), start: r.s });
      }
      return "";
    };
    if (today && now.min >= today.start && now.min < today.end) { msg = t("hoursOpen", { end: today.e }); state = "open"; }
    else if (today && now.min < today.start) { msg = t("hoursBefore", { start: today.s }); state = "soon"; }
    else {
      const next = nextOpen();
      if (next) msg = t(today || ranges[now.day]?.raw ? "hoursAfter" : "hoursClosed", { next });
    }
    // only claim a status when the data is in the expected shape
    const usable = ranges.some((r) => r.range) && ranges.every((r) => !r.raw || r.range);
    statusEl.textContent = usable ? msg : "";
    statusEl.dataset.state = state;
    statusEl.hidden = !usable || !msg;
  }

  if (noticeEl) {
    noticeEl.textContent = str(data?.notice);
    noticeEl.hidden = !noticeEl.textContent;
  }
}

/* ---------- properties ---------- */
// a same-origin jpg/png/webp path inside `dir`, or "" for anything else
function localImage(path, dir) {
  if (typeof path !== "string" || !path.startsWith(dir)) return "";
  const url = new URL(path, location.href);
  return url.origin === location.origin && url.pathname.startsWith(dir) &&
    /\.(?:jpe?g|png|webp)$/i.test(url.pathname) && !url.search && !url.hash ? url.pathname : "";
}

function photoUrls(entry) {
  if (!Array.isArray(entry.photos)) return [];
  const urls = new Set();
  for (const path of entry.photos) {
    const url = localImage(path, PHOTO_DIR);
    if (url) urls.add(url);
  }
  return [...urls].slice(0, 8);
}

function splitPair(line) {
  const m = /^([^：:]{1,16})[：:]\s*(.+)$/.exec(line);
  return m ? [m[1].trim(), m[2].trim()] : null;
}

function propertyCard(entry, index) {
  const lang = getLang();
  const title = str(entry.title);
  const loc = str(entry.location);
  const urls = photoUrls(entry);

  let media;
  if (urls.length) {
    const img = h("img", { src: urls[0], alt: t("propPhoto", { title, n: 1 }), loading: "lazy", decoding: "async" });
    media = h("button", { class: "prop-media", type: "button", "data-photos": JSON.stringify(urls), "data-index": "0", "aria-label": `${t("propPhoto", { title, n: 1 })} — ${t("propZoom")}` },
      img,
      h("span", { class: "prop-zoom", lang, "aria-hidden": "true" }, icon("zoom"), t("propZoom")));
    img.addEventListener("error", () => {
      const missing = h("div", { class: "prop-media is-missing" }, h("div", { class: "prop-missing", lang }, icon("house"), t("propNoPhoto")));
      media.replaceWith(missing);
    }, { once: true });
  } else {
    media = h("div", { class: "prop-media is-missing" }, h("div", { class: "prop-missing", lang }, icon("house"), t("propNoPhoto")));
  }

  const price = str(entry.price);
  const pricePair = price ? splitPair(price) : null;
  const specs = [];
  const text = [];
  for (const raw of str(entry.description).split(/\r?\n/)) {
    const line = raw.trim();
    if (!line) continue;
    const pair = splitPair(line);
    if (pair) specs.push(h("div", null, h("dt", { text: pair[0] }), h("dd", { text: pair[1] })));
    else text.push(line);
  }

  const name = [title, loc && `（${loc}）`].filter(Boolean).join("");
  const body = h("div", { class: "prop-body" },
    h("h3", { class: "prop-title", id: `prop-${index}`, text: title }),
    loc ? h("p", { class: "prop-loc", text: loc }) : null,
    price ? h("p", { class: "prop-price" }, h("span", { text: pricePair ? pricePair[0] : t("priceLabel") }), h("b", { text: pricePair ? pricePair[1] : price })) : null,
    specs.length ? h("dl", { class: "prop-specs" }, specs) : null,
    text.length ? h("p", { class: "prop-text", text: text.join("\n") }) : null,
    h("div", { class: "prop-actions", lang },
      h("a", { class: "btn btn-ai", href: mailto(t("mailSubjProp", { name }), t("mailBodyProp", { name })) }, t("propAsk")),
      h("a", { class: "btn btn-ghost", href: TEL }, t("propCall"))));

  return h("article", { class: "prop", lang: "ja", "aria-labelledby": `prop-${index}` }, media, body);
}

function renderProperties(data) {
  const featured = document.querySelector("[data-featured]");
  const list = document.querySelector("[data-props]");
  const empty = document.querySelector("[data-props-empty]");
  const status = data?.featuredStatus;
  const hidden = status === "hidden";
  const paused = status === "paused";

  if (featured) {
    featured.hidden = hidden;
    featured.classList.toggle("is-paused", paused);
    const st = featured.querySelector("[data-status]");
    st.dataset.status = paused ? "paused" : "open";
    st.querySelector("[data-status-label]").textContent = t(paused ? "statusPaused" : "statusOpen");
    const note = featured.querySelector("[data-featured-note]");
    const lang = getLang();
    const translated = lang === "zh-Hant" ? str(data?.featuredNoteHant) : lang === "zh-Hans" ? str(data?.featuredNoteHans) : "";
    note.textContent = translated || str(data?.featuredNote);
    note.lang = translated ? lang : "ja";
    note.hidden = !note.textContent;
  }

  const entries = publishedEntries(data);
  if (list) {
    list.replaceChildren(...entries.map(propertyCard));
    list.classList.toggle("props--single", entries.length === 1);
  }
  if (empty) {
    empty.textContent = t("propsEmpty");
    empty.hidden = !(hidden && entries.length === 0);
  }
}

/* featured block mail link (static content, localised by i18n) */
function updateMailLinks() {
  document.querySelectorAll('a[data-mail="general"]').forEach((a) => {
    a.href = mailto(t("mailSubjGeneral"), t("mailBodyGeneral"));
  });
  const feat = document.querySelector("[data-featured]");
  if (feat) {
    const name = [feat.querySelector(".feat-name")?.textContent, t("featTitle")].filter(Boolean).join(" ");
    feat.querySelectorAll('a[data-mail="featured"]').forEach((a) => {
      a.href = mailto(t("mailSubjProp", { name }), t("mailBodyFeat", { name }));
    });
  }
}

/* ---------- wiring ---------- */
function bind(name, targets, render, onFail) {
  if (!targets.length) return;
  let data = null;
  const draw = () => { if (data) targets.forEach((el) => render(el, data)); };
  loadContent(name)
    .then((d) => { data = d; draw(); document.dispatchEvent(new CustomEvent("content:ready", { detail: name })); })
    .catch((err) => { console.error(err); onFail?.(targets); });
  onLangChange(draw);
}

export function initContent() {
  const $$ = (s) => [...document.querySelectorAll(s)];
  bind("company", $$("[data-profile]"), renderProfile, (els) => els.forEach(loadError));
  bind("history", $$("[data-history]"), renderHistory, (els) => els.forEach(loadError));
  bind("news", $$("[data-news]"), renderNewsList, (els) => els.forEach(loadError));
  bind("news", $$("[data-news-pill]"), renderNewsPill);
  bind("news", $$("[data-news-full]"), renderNewsFull, (els) => els.forEach(loadError));
  if (document.querySelector("[data-hours]")) {
    let hours = null;
    loadContent("hours").then((d) => { hours = d; renderHours(d); }).catch(console.error);
    onLangChange(() => hours && renderHours(hours));
    setInterval(() => hours && renderHours(hours), 60_000);
  }
  if (document.querySelector("[data-featured], [data-props]")) {
    bind("properties", [document.body], (_, d) => renderProperties(d), () => {
      const empty = document.querySelector("[data-props-empty]");
      if (empty) { empty.hidden = true; }
    });
  }
  updateMailLinks();
  onLangChange(updateMailLinks);
}
