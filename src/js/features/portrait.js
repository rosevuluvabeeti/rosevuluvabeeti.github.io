export function initPortrait() {
  const portraitFlip = document.getElementById("portrait-flip");
  portraitFlip.addEventListener("click", () => {
    const flipped = portraitFlip.getAttribute("aria-pressed") !== "true";
    portraitFlip.setAttribute("aria-pressed", String(flipped));
    portraitFlip.setAttribute(
      "aria-label",
      flipped
        ? "Flip portrait back to the university photo"
        : "Flip portrait to see the other side",
    );
    portraitFlip
      .querySelector(".portrait-front")
      .setAttribute("aria-hidden", String(flipped));
    portraitFlip
      .querySelector(".portrait-back")
      .setAttribute("aria-hidden", String(!flipped));
  });
}
