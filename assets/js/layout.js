async function load(selector, url) {
  const el = document.querySelector(selector);
  if (!el) return;
  el.innerHTML = await (await fetch(el.dataset.src || url)).text();
}
load("#site-header", "header.html");
load("#site-footer", "footer.html");
load("#login-modal", "login.html");

function afficherVue(vue) {
  document.getElementById("login-view").hidden = vue !== "login";
  document.getElementById("register-view").hidden = vue !== "register";
}
document.addEventListener("click", (e) => {
  const dialog = document.getElementById("login-dialog");
  if (!dialog) return;

  if (e.target.closest("#open-login-modal")) {
    afficherVue("login");
    dialog.showModal();
  }
  if (e.target.closest("#close-login-modal")) {
    dialog.close();
  }
  if (e.target.closest("#show-register")) {
    afficherVue("register");
  }
});
