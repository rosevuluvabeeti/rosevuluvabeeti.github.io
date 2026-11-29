import { projects } from "../content/projects.js";

export function initDialogs() {
  const dialog = document.getElementById("project-dialog");
  let dialogTrigger;
  document.querySelectorAll("[data-project]").forEach((button) =>
    button.addEventListener("click", () => {
      dialogTrigger = button;
      document.getElementById("dialog-content").innerHTML =
        projects[button.dataset.project];
      dialog.classList.toggle(
        "workspace-dialog",
        button.classList.contains("desk-photo-button"),
      );
      dialog.showModal();
      dialog.scrollTop = 0;
      document.body.classList.add("modal-open");
      dialog.querySelector(".close-dialog").focus();
    }),
  );
  dialog
    .querySelector(".close-dialog")
    .addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (event) => {
    const rect = dialog.getBoundingClientRect();
    if (
      event.target === dialog &&
      (event.clientX < rect.left ||
        event.clientX > rect.right ||
        event.clientY < rect.top ||
        event.clientY > rect.bottom)
    )
      dialog.close();
  });
  dialog.addEventListener("close", () => {
    document.body.classList.remove("modal-open");
    if (dialogTrigger) dialogTrigger.focus({ preventScroll: true });
  });
}
