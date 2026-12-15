function initMainNav() {
  const items = document.querySelectorAll(".nav-item.has-panel");
  const overlay = document.getElementById("nav-overlay");
  if (!items.length || !overlay) return false;

  const updateOverlay = () => {
    const anyOpen = [...items].some((item) =>
      item.matches(":is(:hover, :focus-within, .open)"),
    );
    overlay.classList.toggle("show", anyOpen);
  };

  const closeAll = () => {
    items.forEach((item) => item.classList.remove("open"));
    updateOverlay();
  };

  items.forEach((item) => {
    item.addEventListener("mouseenter", updateOverlay);
    item.addEventListener("mouseleave", updateOverlay);
    item.addEventListener("focusin", updateOverlay);
    item.addEventListener("focusout", () => setTimeout(updateOverlay, 0));

    item.querySelector(".nav-link").addEventListener("click", (event) => {
      const noHover = window.matchMedia("(hover: none)").matches;
      if (!noHover || item.classList.contains("open")) return;
      event.preventDefault();
      closeAll();
      item.classList.add("open");
      updateOverlay();
    });
  });

  overlay.addEventListener("click", closeAll);
  return true;
}

const waitNav = setInterval(() => {
  if (initMainNav()) clearInterval(waitNav);
}, 50);
