window.addEventListener("keydown", (event) => {
  if (event.altKey || event.ctrlKey || event.metaKey || event.repeat) return;
  if (event.key.toLowerCase() === "z") {
    setMacro(!document.body.classList.contains("macro"));
  } else if (event.key === "Escape") {
    setMacro(false);
  }
});

function openLinkedView() {
  document.body.dataset.view = ["#render", "#flower"].includes(location.hash)
    ? "render"
    : "morning";
  document.body.classList.remove("macro");
  syncPalette();
}

const colors = ["Pink", "Yellow", "White", "Red", "Original"];
const original = colors.indexOf("Original");
const swatches = document.querySelectorAll<HTMLButtonElement>("[data-hue]");
const age = document.querySelector<HTMLButtonElement>("#age")!;
const selections = { morning: 2, render: original };
const crystal = document.querySelector<HTMLButtonElement>("#crystal")!;
let crystalline = false;
const aging = colors.map(() => false);
function currentScene() {
  return document.body.dataset.view === "morning" ? "morning" : "render";
}
export function appearance() {
  const hue = selections[currentScene()];
  return [hue, Number(crystalline), aging[hue] ? 0.5 : 0, 0];
}
function syncPalette() {
  const hue = selections[currentScene()];
  const name = colors[hue];
  age.setAttribute("aria-pressed", String(aging[hue]));
  swatches.forEach((button) => {
    const active = button.dataset.hue === name;
    button.setAttribute("aria-pressed", String(active));
  });
  document
    .querySelector("canvas")!
    .setAttribute(
      "aria-label",
      name +
        (currentScene() === "morning"
          ? " camellias in window light"
          : " camellia branch") +
        " in a water-filled glass bottle",
    );
}
swatches.forEach((button, i) => {
  button.addEventListener("click", () => {
    const scene = currentScene();
    selections[scene] =
      scene === "render" && selections.render === i ? original : i;
    syncPalette();
    window.dispatchEvent(new Event("appearance"));
  });
});
crystal.onclick = () => {
  crystalline = !crystalline;
  crystal.setAttribute("aria-pressed", String(crystalline));
  window.dispatchEvent(new Event("appearance"));
};
age.onclick = () => {
  const hue = selections[currentScene()];
  aging[hue] = !aging[hue];
  syncPalette();
  window.dispatchEvent(new Event("appearance"));
};
openLinkedView();
window.addEventListener("hashchange", openLinkedView);
function setMacro(enabled: boolean) {
  document.body.classList.toggle("macro", enabled);
  window.dispatchEvent(new Event("magnification"));
}
