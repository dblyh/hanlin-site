export async function loadContent(name) {
  const url = new URL(`../../../content/${name}.json`, import.meta.url);
  const response = await fetch(url, { cache: "no-cache" });
  if (!response.ok) throw new Error(`Could not load ${name}: ${response.status}`);
  return response.json();
}

export function make(tag, value, className) {
  const element = document.createElement(tag);
  if (value != null) element.textContent = value;
  if (className) element.className = className;
  return element;
}

export function publishedEntries(data) {
  return (data.entries ?? []).filter((entry) => entry?.published === true);
}
