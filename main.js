const side = document.querySelector(".side");
const menuBtn = document.querySelector(".menu-btn");
const shade = document.querySelector(".shade");
const page = document.querySelector("main");

// ---------- Menu ----------
// Large screens: open beside the page, and the three-line button folds it away.
// Small screens: closed at first, and slides over the page.
const wide = window.matchMedia("(min-width: 1024px)");
const memory = { // remembers on this device if the visitor folded the menu away
  get folded() { try { return localStorage.getItem("menu") === "folded"; } catch { return false; } },
  set folded(yes) { try { localStorage.setItem("menu", yes ? "folded" : "open"); } catch {} },
};
function setMenu(open) {
  const over = open && !wide.matches; // the menu is covering the page
  document.documentElement.classList.toggle("menu-open", open);
  menuBtn.setAttribute("aria-expanded", open);
  shade.hidden = !over;
  side.inert = !open; // a hidden menu must not be reachable with Tab
  page.inert = over;  // and the page behind an open menu must not be either
}
const closeIfOver = () => { if (!wide.matches) setMenu(false); };
menuBtn.addEventListener("click", () => {
  const open = menuBtn.getAttribute("aria-expanded") !== "true";
  if (wide.matches) memory.folded = !open;
  setMenu(open);
});
shade.addEventListener("click", closeIfOver);
side.addEventListener("click", (e) => { if (e.target.closest("a")) closeIfOver(); });
document.querySelector(".top-brand").addEventListener("click", closeIfOver);
document.querySelector(".top-cta").addEventListener("click", closeIfOver);
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !shade.hidden) { setMenu(false); menuBtn.focus(); }
});
const startMenu = () => setMenu(wide.matches && !memory.folded);
wide.addEventListener("change", startMenu);
startMenu();

// ---------- "Our companies" dropdown inside the menu ----------
const drop = side.querySelector(".side-drop");
drop.addEventListener("click", () => {
  const open = drop.getAttribute("aria-expanded") !== "true";
  drop.setAttribute("aria-expanded", open);
  document.getElementById("companies").hidden = !open;
});

// ---------- Enquiry form (contact page): opens WhatsApp with the message written out ----------
const form = document.querySelector("#enquiry");
form?.addEventListener("submit", (e) => {
  e.preventDefault();
  const note = form.querySelector(".form-note");
  const number = form.dataset.whatsapp; // set in contact.html
  if (!number) { note.textContent = "Not sent. The WhatsApp number still has to be added in contact.html."; return; }
  const d = new FormData(form);
  const text = `Hello, my name is ${d.get("name")}. This is for ${d.get("company")}.\n\n${d.get("message")}`;
  window.open(`https://wa.me/${number}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
  note.textContent = "WhatsApp is opening. Press send there to finish.";
});

document.querySelector("[data-year]").textContent = new Date().getFullYear();
