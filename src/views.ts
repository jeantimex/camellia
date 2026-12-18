window.addEventListener("keydown", (event) => {
  if (event.altKey || event.ctrlKey || event.metaKey || event.repeat) return;
  if (event.key.toLowerCase() === "z") {
    setMacro(!document.body.classList.contains("macro"));
  } else if (event.key === "Escape") {
    setMacro(false);
  }
});

const colors = ["Pink", "Yellow", "White", "Red"];
const swatches = document.querySelectorAll<HTMLButtonElement>("[data-hue]");
const age = document.querySelector<HTMLButtonElement>("#age")!;

let hue = colors.indexOf("White");
const crystal = document.querySelector<HTMLButtonElement>("#crystal")!;
let crystalline = false;
const aging = colors.map(() => false);

// This is the four-float layout of the petals uniform in flower.wgsl. The glass
// toggle is shared across hues. Each hue remembers whether its half-strength
// aging treatment was enabled.
export function appearance() {
  return [hue, Number(crystalline), aging[hue] ? 0.5 : 0, 0];
}

function syncPalette() {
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
      name + " camellias in window light in a water-filled glass bottle",
    );
}

swatches.forEach((button, i) => {
  button.addEventListener("click", () => {
    hue = i;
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
  aging[hue] = !aging[hue];
  syncPalette();
  window.dispatchEvent(new Event("appearance"));
};

syncPalette();

document.querySelector<HTMLButtonElement>("#exit-macro")!.onclick = () =>
  setMacro(false);

export function setMacro(enabled: boolean) {
  document.body.classList.toggle("macro", enabled);
  window.dispatchEvent(new Event("magnification"));
}
