import { loadContent, make, publishedEntries } from "../site/assets/js/content-data.js";

const legacyPages = new Map([
  ["year-end-safety", "notices/year-end-safety.html"],
  ["iwamoto-living", "notices/iwamoto-living.html"],
]);
const attachmentFolder = "/residents/attachments/";

function attachmentUrl(value) {
  if (typeof value !== "string" || !value.startsWith(attachmentFolder)) return null;
  const url = new URL(value, location.href);
  return url.origin === location.origin && url.pathname.startsWith(attachmentFolder) &&
    /\.pdf$/i.test(url.pathname) && !url.search && !url.hash ? url.href : null;
}

function documentLink(title, href) {
  const link = make("a");
  link.href = href;
  link.target = "_blank";
  link.rel = "noopener";
  const icon = make("span", "↗", "residents-link-icon");
  icon.setAttribute("aria-hidden", "true");
  link.append(make("span", title), icon, make("span", "（新しいタブで開きます）", "residents-sr"));
  return link;
}

function noticeItem(entry) {
  const item = make("li");
  const heading = make("h3");
  const existing = legacyPages.get(entry.legacyPage);
  if (existing) heading.append(documentLink(entry.title, existing));
  else heading.textContent = entry.title;
  const date = /^(\d{4})-(\d{2})-(\d{2})$/.exec(entry.date);
  if (date) {
    const time = make("time", `${date[1]}年${Number(date[2])}月${Number(date[3])}日`);
    time.dateTime = date[0];
    item.append(time);
  }
  item.append(heading);
  if (entry.body) item.append(make("p", entry.body, "residents-notice-body"));
  const pdf = attachmentUrl(entry.attachment);
  if (pdf) item.append(documentLink("添付PDFを開く", pdf));
  return item;
}

{
  const gate = document.getElementById("resident-gate");
  const password = document.getElementById("resident-password");
  const error = document.getElementById("resident-error");
  const notices = document.getElementById("resident-notices");
  const heading = document.getElementById("notices-title");
  const list = document.getElementById("notice-list");
  const status = document.getElementById("notice-status");
  const retry = document.getElementById("notice-retry");

  async function showNotices() {
    retry.hidden = true;
    status.textContent = "お知らせを読み込んでいます。";
    try {
      const entries = publishedEntries(await loadContent("resident-notices"))
        .sort((a, b) => String(b.date || "").localeCompare(String(a.date || "")));
      list.replaceChildren(...entries.map(noticeItem));
      list.hidden = entries.length === 0;
      status.textContent = entries.length ? "" : "現在表示中のお知らせはありません。";
    } catch (error) {
      console.error(error);
      status.textContent = "お知らせを読み込めませんでした。";
      retry.hidden = false;
    }
  }

  retry.addEventListener("click", () => {
    heading.focus();
    showNotices();
  });

  password.addEventListener("input", () => {
    password.removeAttribute("aria-invalid");
    error.textContent = "";
  });

  gate.addEventListener("submit", (event) => {
    event.preventDefault();
    const correct = password.value.normalize("NFKC").trim() === "0676505103";
    gate.reset();
    if (!correct) {
      password.setAttribute("aria-invalid", "true");
      error.textContent = "パスワードが正しくありません。";
      password.focus();
      return;
    }
    gate.hidden = true;
    notices.hidden = false;
    heading.focus();
    showNotices();
  });

  gate.hidden = false;
}
