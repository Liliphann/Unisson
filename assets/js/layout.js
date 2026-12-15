async function load(selector, url) {
  const el = document.querySelector(selector);
  if (!el) return; // pas de placeholder = pas de header (cas du login)
  el.innerHTML = await (await fetch(url)).text();
}
load("#site-header", "header.html");
load("#site-footer", "footer.html");
