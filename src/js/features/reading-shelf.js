import { shelfCopy, readings } from "../content/readings.js";
import { wireTabKeyboard } from "../shared/tab-keyboard.js";

function showReading(key) {
  const reading = readings[key];
  document
    .querySelectorAll("[data-reading]")
    .forEach((peer) =>
      peer.setAttribute("aria-pressed", String(peer.dataset.reading === key)),
    );
  document.getElementById("reading-meta").textContent = reading.meta;
  document.getElementById("reading-name").textContent = reading.title;
  document.getElementById("reading-description").textContent =
    reading.description;
  document.getElementById("reading-citation").textContent =
    reading.fullTitle || "";
  document.getElementById("reading-citation").hidden = !reading.fullTitle;
  const anchor = document.getElementById("reading-link");
  anchor.href = reading.url;
  anchor.textContent = reading.action;
}
function selectShelf(button) {
  document.querySelectorAll("[data-shelf]").forEach((peer) => {
    const selected = peer === button;
    peer.setAttribute("aria-selected", String(selected));
    peer.tabIndex = selected ? 0 : -1;
  });
  const category = button.dataset.shelf;
  document.querySelectorAll("[data-shelf-doodle]").forEach((doodle) => {
    doodle.toggleAttribute("hidden", doodle.dataset.shelfDoodle !== category);
  });
  document.getElementById("reading-title").innerHTML =
    shelfCopy[category].title;
  document.getElementById("shelf-description").innerHTML =
    shelfCopy[category].copy;
  const list = document.getElementById("reading-list");
  list.replaceChildren();
  list.setAttribute(
    "aria-label",
    category === "courses"
      ? "Select a course"
      : category === "talks"
        ? "Select a talk"
        : "Select a reading",
  );
  document
    .getElementById("shelf-panel")
    .setAttribute("aria-labelledby", button.id);
  document.getElementById("paper-thread-control").hidden =
    category !== "papers";
  const thread = document.getElementById("paper-thread").value;
  const entries = Object.entries(readings).filter(
    ([, entry]) =>
      entry.category === category &&
      (category !== "papers" || entry.thread === thread),
  );
  entries.forEach(([key, entry]) => {
    const choice = document.createElement("button");
    choice.dataset.reading = key;
    const label = document.createElement("span");
    label.textContent = entry.label;
    choice.append(label, document.createTextNode(entry.title));
    choice.addEventListener("click", () => showReading(key));
    list.append(choice);
  });
  showReading(entries[0][0]);
}

export function initReadingShelf() {
  document
    .querySelectorAll("[data-shelf]")
    .forEach((button) =>
      button.addEventListener("click", () => selectShelf(button)),
    );
  wireTabKeyboard(document.querySelector(".shelf-switch"), selectShelf);
  document
    .getElementById("paper-thread")
    .addEventListener("change", () =>
      selectShelf(document.getElementById("papers-tab")),
    );
  selectShelf(document.getElementById("papers-tab"));
}
