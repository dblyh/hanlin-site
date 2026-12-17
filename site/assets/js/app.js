// hanlin.jp — page behaviour. No dependencies, no build step.
import { initI18n, onLangChange, t } from "./i18n.js";
import { initContent } from "./content.js";

const root = document.documentElement;
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)");
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const run = (fn) => { try { fn(); } catch (err) { console.error(err); } };

/* ---------- reveal on scroll (hidden only once this script is running) ---------- */
function initReveal() {
  const items = $$(".rv");
  if (!("IntersectionObserver" in window)) { items.forEach((el) => el.classList.add("is-in")); return; }
  const groups = new Map();
  for (const el of items) {
    const parent = el.parentElement;
    const i = groups.get(parent) ?? 0;
    groups.set(parent, i + 1);
    if (i) el.style.setProperty("--d", `${Math.min(i, 5) * 80}ms`);
  }
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      e.target.classList.add("is-in");
      io.unobserve(e.target);
    }
  }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
  items.forEach((el) => io.observe(el));
}

/* ---------- header: transparent over the navy hero, paper elsewhere ---------- */
function initHeader() {
  const hd = $("#hd");
  const hero = $(".hero, .page-hero");
  if (!hd) return;
  if (!hero || !("IntersectionObserver" in window)) { hd.classList.add("is-solid"); return; }
  const io = new IntersectionObserver(([e]) => hd.classList.toggle("is-solid", !e.isIntersecting), {
    rootMargin: `-${hd.offsetHeight}px 0px 0px 0px`,
  });
  io.observe(hero);
  // inside the hero, give the bar a navy ground as soon as content slides under it
  const onScroll = () => hd.classList.toggle("is-scrolled", scrollY > 8);
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // current section in the desktop nav
  const links = new Map($$(".hd-nav a[href^='#']").map((a) => [a.getAttribute("href").slice(1), a]));
  const sections = [...links.keys()].map((id) => document.getElementById(id)).filter(Boolean);
  if (!sections.length) return;
  const visible = new Set();
  const spy = new IntersectionObserver((entries) => {
    for (const e of entries) e.isIntersecting ? visible.add(e.target.id) : visible.delete(e.target.id);
    const current = sections.find((s) => visible.has(s.id));
    links.forEach((a, id) => (id === current?.id ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current")));
  }, { rootMargin: "-40% 0px -55% 0px" });
  sections.forEach((s) => spy.observe(s));
}

/* ---------- mobile menu ---------- */
function initMenu() {
  const burger = $(".hd-burger");
  const menu = $("#menu");
  if (!burger || !menu) return;
  const outside = $$("main, footer");
  const set = (open, { focus = true } = {}) => {
    menu.classList.toggle("is-open", open);
    menu.inert = !open;
    outside.forEach((el) => (el.inert = open));
    burger.setAttribute("aria-expanded", String(open));
    root.classList.toggle("menu-open", open);
    if (focus) (open ? $("a", menu) : burger)?.focus({ preventScroll: true });
  };
  burger.addEventListener("click", () => set(burger.getAttribute("aria-expanded") !== "true"));
  menu.addEventListener("click", (e) => { if (e.target.closest("a")) set(false, { focus: false }); });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && menu.classList.contains("is-open")) set(false);
  });
  matchMedia("(min-width: 1041px)").addEventListener("change", (e) => { if (e.matches) set(false, { focus: false }); });
}

/* ---------- 一字成家: highlight a stroke of the mark ---------- */
function initStory() {
  const mark = $("[data-story-mark]");
  const buttons = $$(".strokes button[data-part]");
  if (!mark || !buttons.length) return;
  let touched = false;
  let timer = 0;
  const show = (part) => {
    mark.dataset.active = part;
    buttons.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.part === part)));
  };
  const stop = () => { clearInterval(timer); timer = 0; };
  for (const b of buttons) {
    const pick = () => { touched = true; stop(); show(b.dataset.part); };
    b.addEventListener("pointerenter", pick);
    b.addEventListener("focus", pick);
    b.addEventListener("click", pick);
  }
  if (reduceMotion.matches || !("IntersectionObserver" in window)) return;
  let i = 0;
  const parts = buttons.map((b) => b.dataset.part);
  new IntersectionObserver(([e]) => {
    if (touched) return;
    if (e.isIntersecting && !timer) {
      show(parts[i]);
      timer = setInterval(() => { i = (i + 1) % parts.length; show(parts[i]); }, 2200);
    } else if (!e.isIntersecting) stop();
  }, { threshold: 0.45 }).observe(mark);
}

/* ---------- intro video: play once, muted, when it comes into view ---------- */
function initVideo() {
  const video = $("video[data-play-once]");
  if (!video || reduceMotion.matches || navigator.connection?.saveData || !("IntersectionObserver" in window)) return;
  const io = new IntersectionObserver(([e]) => {
    if (!e.isIntersecting) return;
    io.disconnect();
    video.preload = "auto";
    video.muted = true;
    video.play().catch(() => {});
  }, { threshold: 0.6 });
  io.observe(video);
}

/* ---------- toast + copy ---------- */
let toastTimer = 0;
function toast(message) {
  const el = $(".toast");
  if (!el) return;
  el.textContent = message;
  el.classList.add("is-show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("is-show"), 2400);
}
async function copyText(text) {
  try { await navigator.clipboard.writeText(text); return true; } catch (e) { /* fall through */ }
  const area = Object.assign(document.createElement("textarea"), { value: text, readOnly: true });
  area.style.cssText = "position:fixed;opacity:0;pointer-events:none";
  document.body.append(area);
  area.select();
  let ok = false;
  try { ok = document.execCommand("copy"); } catch (e) { ok = false; }
  area.remove();
  return ok;
}
function initCopy() {
  document.addEventListener("click", async (e) => {
    const btn = e.target.closest("[data-copy]");
    if (!btn) return;
    toast(t((await copyText(btn.dataset.copy)) ? "copied" : "copyFail"));
  });
}

/* ---------- photo viewer ---------- */
function initViewer() {
  const dialog = $("#viewer");
  if (!dialog || typeof dialog.showModal !== "function") {
    // no <dialog>: open the photo itself
    document.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-photos]");
      if (btn) window.open(JSON.parse(btn.dataset.photos)[0], "_blank", "noopener");
    });
    return;
  }
  const img = $(".viewer-fig img", dialog);
  const count = $(".viewer-count", dialog);
  const open = $(".viewer-open", dialog);
  let list = [];
  let index = 0;
  let alt = "";
  let opener = null;
  const show = (i) => {
    index = (i + list.length) % list.length;
    img.src = list[index];
    img.alt = alt.replace(/\d+$/, String(index + 1));
    open.href = list[index];
    count.textContent = t("viewerCount", { i: index + 1, n: list.length });
  };
  document.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-photos]");
    if (!btn) return;
    try { list = JSON.parse(btn.dataset.photos); } catch (err) { return; }
    if (!list.length) return;
    alt = $("img", btn)?.alt ?? "";
    opener = btn;
    dialog.classList.toggle("is-single", list.length < 2);
    show(Number(btn.dataset.index) || 0);
    dialog.showModal();
    root.classList.add("viewer-on");
  });
  $(".viewer-close", dialog).addEventListener("click", () => dialog.close());
  $(".viewer-prev", dialog).addEventListener("click", () => show(index - 1));
  $(".viewer-next", dialog).addEventListener("click", () => show(index + 1));
  dialog.addEventListener("click", (e) => { if (e.target === dialog || e.target.classList.contains("viewer-fig")) dialog.close(); });
  dialog.addEventListener("keydown", (e) => {
    if (list.length < 2) return;
    if (e.key === "ArrowLeft") show(index - 1);
    if (e.key === "ArrowRight") show(index + 1);
  });
  dialog.addEventListener("close", () => {
    root.classList.remove("viewer-on");
    opener?.focus({ preventScroll: true });
  });
  onLangChange(() => { if (dialog.open) show(index); });
}

/* ---------- deep links: content above (or the target itself) arrives from JSON
   after the browser has jumped, so settle on the anchor again until the visitor moves ---------- */
function initDeepLinks() {
  const id = decodeURIComponent(location.hash.slice(1));
  if (!id) return;
  let done = false;
  const settle = () => {
    const target = !done && document.getElementById(id);
    if (target) target.scrollIntoView({ block: "start", behavior: "instant" });
  };
  // any change in page height (JSON, fonts, images) re-aligns the anchor before it is painted
  const ro = "ResizeObserver" in window ? new ResizeObserver(settle) : null;
  const stop = () => { done = true; ro?.disconnect(); document.removeEventListener("content:ready", settle); };
  for (const type of ["wheel", "touchstart", "keydown", "mousedown"]) addEventListener(type, stop, { once: true, passive: true });
  setTimeout(stop, 8000);
  ro?.observe(document.body);
  document.addEventListener("content:ready", settle);
}

root.classList.add("rv-on");
run(initReveal);
window.__hanlinReady = true;
run(initI18n);
run(initContent);
run(initHeader);
run(initMenu);
run(initStory);
run(initVideo);
run(initCopy);
run(initViewer);
run(initDeepLinks);
