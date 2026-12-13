/* Expandable "Responsibilities" panels for the experience timeline. */
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".tl-toggle").forEach(button => {
    const panel = document.getElementById(button.getAttribute("aria-controls"));
    if (!panel) return;
    button.addEventListener("click", () => {
      const open = button.getAttribute("aria-expanded") === "true";
      button.setAttribute("aria-expanded", String(!open));
      panel.classList.toggle("is-open", !open);
    });
  });
});
