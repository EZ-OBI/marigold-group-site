// Runs before the page is drawn, so on large screens the menu is already in place
// (or already folded away) when you move from page to page.
(() => {
  let folded = false;
  try { folded = localStorage.getItem("menu") === "folded"; } catch {}
  const wide = window.matchMedia("(min-width: 1024px)").matches;
  document.documentElement.classList.toggle("menu-open", wide && !folded);
})();
