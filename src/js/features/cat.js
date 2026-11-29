const petPoses = ["purr", "stretch", "lick"];
const petMessages = {
  purr: "Purring. A very positive review.",
  stretch: "Stretching. Thinking is hard work.",
  lick: "Licking a paw. A little revision.",
};
function setPetPose(pose) {
  document.getElementById("pet").dataset.pose = pose;
  document.getElementById("pet-message").textContent = petMessages[pose];
}

export function initCat() {
  document.getElementById("pet").addEventListener("click", () => {
    const current = petPoses.indexOf(
      document.getElementById("pet").dataset.pose,
    );
    setPetPose(petPoses[(current + 1) % petPoses.length]);
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
      document
        .getElementById("pet")
        .animate(
          [
            { transform: "translateY(0) rotate(0)" },
            { transform: "translateY(-10px) rotate(-4deg)", offset: 0.4 },
            { transform: "translateY(0) rotate(2deg)", offset: 0.75 },
            { transform: "translateY(0) rotate(0)" },
          ],
          { duration: 550, easing: "ease-out" },
        );
    }
  });
}
