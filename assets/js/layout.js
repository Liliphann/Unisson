async function load(selector, url) {
  const el = document.querySelector(selector);
  if (!el) return;
  el.innerHTML = await (await fetch(el.dataset.src || url)).text();
}
load("#site-header", "header.html");
load("#site-footer", "footer.html");
load("#login-modal", "login.html");
load("#cookie-modal", "cookie.html");

function afficherVue(vue) {
  document.getElementById("login-view").hidden = vue !== "login";
  document.getElementById("register-view").hidden = vue !== "register";
}
document.addEventListener("click", (e) => {
  const dialog = document.getElementById("login-dialog");
  if (!dialog) return;

  const dialogCookie = document.getElementById("cookie-dialog");
  if (!dialogCookie) return;

  if (e.target.closest("#open-login-dialog")) {
    afficherVue("login");
    dialog.showModal();
  }
  if (e.target.closest("#close-login-dialog")) {
    dialog.close();
  }
  if (e.target.closest("#show-register")) {
    afficherVue("register");
  }
  if (e.target.closest("#show-login")) {
    afficherVue("login");
  }
  if (e.target === dialog) {
    dialog.close();
  }
  if (e.target.closest("#cookies-open-dialog")) {
    dialogCookie.showModal();
  }
  if (e.target.closest("#close-cookie-dialog")) {
    dialogCookie?.close();
  }
  if (e.target === dialogCookie) {
    dialogCookie.close();
  }
});

document.addEventListener("submit", (e) => {
  if (e.target.id === "login-form") {
    e.preventDefault();
  }
  if (e.target.id === "register-form") {
    e.preventDefault();

    const password = document.getElementById("register-password");
    const confirm = document.getElementById("register-password-confirm");
    if (password.value !== confirm.value) {
      confirm.setCustomValidity("Les mots de passe ne correspondent pas.");
      confirm.reportValidity();
      return;
    }
  }
});

document.addEventListener("input", (e) => {
  if (e.target.id === "register-password-confirm") {
    e.target.setCustomValidity("");
  }
});
