import { loadContent, make, publishedEntries } from "../site/assets/js/content-data.js";

const fields = [
  ["name", "商号", "公司名稱", "公司名称"],
  ["englishName", "英文表記", "英文名稱", "英文名称"],
  ["established", "設立", "成立日期", "成立日期"],
  ["capital", "資本金", "資本金", "资本金"],
  ["representative", "代表者", "公司代表", "公司代表"],
  ["address", "本店所在地", "總公司地址", "总公司地址"],
  ["license", "宅地建物取引業免許", "不動產交易業許可", "不动产交易业许可"],
  ["licenseDate", "免許取得日", "取得許可日期", "取得许可日期"],
  ["association", "所属団体", "所屬團體", "所属团体"],
  ["guarantee", "保証協会", "保證協會", "保证协会"],
  ["business", "主な事業内容", "主要業務", "主要业务"],
  ["phone", "TEL・FAX", "電話・傳真", "电话・传真"],
  ["email", "E-mail", "電子郵件", "电子邮件"],
  ["languages", "対応言語", "服務語言", "服务语言"],
];
const labels = {
  ja: ["会社概要", "会社沿革", "お知らせ", "← ホーム", "お問い合わせ", "事業分野", "現在公開中のお知らせはありません。", "情報を読み込めませんでした。"],
  "zh-Hant": ["公司概要", "公司沿革", "公告", "← 返回首頁", "聯絡我們", "業務領域", "目前沒有公告。", "無法讀取資料。"],
  "zh-Hans": ["公司概要", "公司沿革", "公告", "← 返回首页", "联系我们", "业务领域", "目前没有公告。", "无法读取资料。"],
};
const queryLang = new URLSearchParams(location.search).get("lang");
const lang = queryLang === "zh-Hant" || queryLang === "zh-Hans" ? queryLang : "ja";
const words = labels[lang];
const labelIndex = lang === "zh-Hant" ? 2 : lang === "zh-Hans" ? 3 : 1;
document.documentElement.lang = lang;
document.title = `${words.slice(0, 3).join("・")}｜翰林斉家株式会社`;
["profile", "history", "news"].forEach((key, index) => {
  document.querySelectorAll(`[data-label="${key}"]`).forEach((node) => node.textContent = words[index]);
});
document.querySelectorAll("[data-home-link]").forEach((link, index) => {
  link.textContent = words[index + 3];
  if (lang !== "ja") {
    const target = new URL(link.href);
    target.searchParams.set("lang", lang);
    link.href = target.href;
  }
});

function dateParts(value) {
  return /^(\d{4})-(\d{2})(?:-(\d{2}))?(?:T.*)?$/.exec(value);
}

function timeElement(value) {
  const parts = dateParts(value);
  if (!parts) return make("span", value);
  const [, year, month, day] = parts;
  const time = make("time", `${year}年${Number(month)}月${day ? `${Number(day)}日` : ""}`);
  time.dateTime = day ? `${year}-${month}-${day}` : `${year}-${month}`;
  return time;
}

function profile(data) {
  const list = make("dl", null, "company-profile");
  for (const field of fields) {
    const [key] = field;
    const value = data[key];
    if (value == null || value === "") continue;
    const row = make("div");
    const detail = make("dd");
    if (key === "established" || key === "licenseDate") detail.append(timeElement(value));
    else if (key === "capital" && Number.isFinite(Number(value))) {
      const currency = lang === "ja" ? "円" : lang === "zh-Hant" ? "日圓" : "日元";
      detail.textContent = `${Number(value).toLocaleString("ja-JP")} ${currency}`;
    } else if ((key === "email" && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) || (key === "phone" && /^[+\d()-][\d() -]+$/.test(value))) {
      const link = make("a", value);
      link.href = key === "email" ? `mailto:${value}` : `tel:${value.replace(/[^+\d]/g, "")}`;
      detail.append(link);
    } else detail.textContent = value;
    row.append(make("dt", field[labelIndex]), detail);
    list.append(row);
  }
  return list;
}

function history(data) {
  const list = make("ol", null, "company-history");
  list.lang = "ja";
  for (const entry of (data.entries ?? []).slice().sort((a, b) => String(a.month).localeCompare(String(b.month)))) {
    const row = make("li");
    row.append(timeElement(entry.month), make("span", entry.description));
    list.append(row);
  }
  return list;
}

function news(data) {
  const container = document.createDocumentFragment();
  const entries = publishedEntries(data).sort((a, b) => String(b.date).localeCompare(String(a.date)));
  if (!entries.length) container.append(make("p", words[6]));
  for (const entry of entries) {
    const article = make("article", null, "company-news");
    article.lang = "ja";
    article.append(timeElement(entry.date), make("h3", entry.title), make("p", entry.body));
    if (entry.businessAreas?.length) {
      const table = make("table");
      const heading = make("th", words[5]);
      heading.scope = "col";
      heading.lang = lang;
      table.createTHead().insertRow().append(heading);
      const body = table.createTBody();
      for (const value of entry.businessAreas) body.insertRow().append(make("td", value));
      article.append(table);
    }
    container.append(article);
  }
  return container;
}

const sections = { profile: ["company", profile], history: ["history", history], news: ["news", news] };
const initialAnchor = location.hash;
await Promise.all(Object.entries(sections).map(async ([key, [file, render]]) => {
  const target = document.querySelector(`[data-content="${key}"]`);
  try {
    target.replaceChildren(render(await loadContent(file)));
  } catch (error) {
    console.error(error);
    target.textContent = words[7];
  } finally {
    target.removeAttribute("aria-busy");
  }
}));
if (location.hash === initialAnchor && /^#(profile|history|news)$/.test(initialAnchor)) {
  document.getElementById(initialAnchor.slice(1)).scrollIntoView({ behavior: "instant" });
}
