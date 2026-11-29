import { interests, skies } from "../content/interests.js";

function selectInterest(key) {
  const interest = interests[key];
  document.getElementById("interest-doodle").dataset.interest = key;
  document
    .querySelectorAll("[data-curiosity]")
    .forEach((peer) =>
      peer.setAttribute("aria-pressed", String(peer.dataset.curiosity === key)),
    );
  const photo = document.getElementById("interest-image");
  photo.src = interest.image;
  photo.alt = interest.alt;
  photo.classList.remove("illustration");
  document.getElementById("interest-caption").textContent = interest.caption;
  document.getElementById("interest-kicker").textContent = interest.kicker;
  document.getElementById("curiosity-copy").textContent = interest.copy;
  document.getElementById("spotify-link").hidden = key !== "music";
  document.getElementById("sky-choices").hidden = key !== "skies";
  document.getElementById("music-favorites").hidden = key !== "music";
  document
    .querySelector(".everyday-layout")
    .classList.toggle("music-open", key === "music");
  document
    .querySelectorAll("[data-sky]")
    .forEach((button, index) =>
      button.setAttribute("aria-pressed", String(index === 0)),
    );
}

export function initInterests() {
  document
    .querySelectorAll("[data-curiosity]")
    .forEach((button) =>
      button.addEventListener("click", () =>
        selectInterest(button.dataset.curiosity),
      ),
    );
  document.querySelectorAll("[data-sky]").forEach((button, index) => {
    button.dataset.sky = index === 0 ? "evening" : "trees";
    button.addEventListener("click", () => {
      document
        .querySelectorAll("[data-sky]")
        .forEach((peer) =>
          peer.setAttribute("aria-pressed", String(peer === button)),
        );
      const photo = skies[button.dataset.sky];
      document.getElementById("interest-image").src = photo.src;
      document.getElementById("interest-image").alt = photo.alt;
    });
  });
}
