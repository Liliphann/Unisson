async function load(selector, url) {
  const el = document.querySelector(selector);
  if (!el) return;
  el.innerHTML = await (await fetch(el.dataset.src || url)).text();
}
load("#site-header", "header.html");
load("#site-footer", "footer.html");
load("#login-modal", "login.html");
load("#cookie-modal", "cookie.html");
load("#cart-modal", "cart-modal.html");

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

document.addEventListener("click", (e) => {
  const dialogCart = document.getElementById("cart-dialog");
  if (!dialogCart) return;

  if (e.target.closest("#open-cart-dialog")) {
    dialogCart.showModal();
  }
  if (
    e.target.closest("#close-cart-dialog") ||
    e.target.closest("#cart-continue")
  ) {
    dialogCart.close();
  }
  if (e.target.closest("#cart-open-login")) {
    dialogCart.close();
    const dialogLogin = document.getElementById("login-dialog");
    if (dialogLogin) {
      afficherVue("login");
      dialogLogin.showModal();
    }
  }
  if (e.target === dialogCart) {
    dialogCart.close();
  }
});

document.addEventListener("submit", (e) => {
  if (e.target.id === "login-form") {
    e.preventDefault();
  }
  if (e.target.id === "search-form") {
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

function majCookies(accepte) {
  document
    .querySelectorAll("#cookie-dialog .cookies-infos i")
    .forEach((icone) => {
      icone.classList.toggle("fa-check", accepte);
      icone.classList.toggle("fa-xmark", !accepte);
    });
}

document.addEventListener("change", (e) => {
  if (e.target.id !== "cookie-switch") return;
  majCookies(e.target.checked);
  localStorage.setItem("cookies", e.target.checked);
});

function fermerRecherche() {
  const formulaire = document.getElementById("search-form");
  const bouton = document.getElementById("open-search");
  if (!formulaire || !formulaire.classList.contains("open")) return;
  formulaire.classList.remove("open");
  bouton.setAttribute("aria-expanded", "false");
}

document.addEventListener("click", (e) => {
  const formulaire = document.getElementById("search-form");
  if (!formulaire) return;

  const bouton = e.target.closest("#open-search");
  if (bouton) {
    const ouvert = formulaire.classList.toggle("open");
    bouton.setAttribute("aria-expanded", ouvert);
    if (ouvert) document.getElementById("search-input").focus();
    return;
  }

  // clic en dehors de la barre : on la ferme
  if (!e.target.closest("#search-form")) fermerRecherche();
});

function fermerMenu() {
  const nav = document.getElementById("nav");
  const bouton = document.getElementById("open-nav");
  if (!nav || !nav.classList.contains("menu-open")) return;
  nav.classList.remove("menu-open");
  bouton.setAttribute("aria-expanded", "false");
}

document.addEventListener("click", (e) => {
  const nav = document.getElementById("nav");
  if (!nav) return;

  const bouton = e.target.closest("#open-nav");
  if (bouton) {
    const ouvert = nav.classList.toggle("menu-open");
    bouton.setAttribute("aria-expanded", ouvert);
    return;
  }

  // clic en dehors des liens : on referme le menu
  if (!e.target.closest("#nav-links")) fermerMenu();
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    fermerRecherche();
    fermerMenu();
  }
});
