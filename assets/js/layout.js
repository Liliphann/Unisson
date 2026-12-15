async function load(selector, url) {
  const el = document.querySelector(selector);
  if (!el) return; // pas de placeholder = pas de header (cas du login)
  // data-src permet à une page de choisir un autre fichier (ex. header-main.html)
  el.innerHTML = await (await fetch(el.dataset.src || url)).text();
}
load("#site-header", "header.html");
load("#site-footer", "footer.html");
