window.addEventListener("keydown", (event) => {
  if (event.altKey || event.ctrlKey || event.metaKey || event.repeat) return;
  if (event.key.toLowerCase() === "z") {
    setMacro(!document.body.classList.contains("macro"));
  } else if (event.key === "Escape") {
    setMacro(false);
  }
});

// These IDs match petalTint in WGSL, independent of the swatch order.
const colors = ["Pink", "Yellow", "White", "Red"];
const swatches = document.querySelectorAll<HTMLButtonElement>("[data-hue]");
const age = document.querySelector<HTMLButtonElement>("#age")!;

let hue = colors.indexOf("White");
const crystal = document.querySelector<HTMLButtonElement>("#crystal")!;
const daylight = document.querySelector<HTMLButtonElement>("#daylight")!;
let extraLight = daylight.getAttribute("aria-pressed") === "true";
let crystalline = false;
const aging = colors.map(() => false);

// Match the petals uniform in flower.wgsl. Glass and daylight apply to all
// hues, while each hue remembers its own half-strength aging treatment.
export function appearance() {
  return [hue, Number(crystalline), aging[hue] ? 0.5 : 0, Number(extraLight)];
}

daylight.onclick = () => {
  extraLight = !extraLight;
  daylight.setAttribute("aria-pressed", String(extraLight));
  window.dispatchEvent(new Event("appearance"));
};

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

swatches.forEach((button) => {
  const colorId = colors.indexOf(button.dataset.hue!);
  if (colorId < 0)
    throw new Error(`Unknown petal color: ${button.dataset.hue}`);
  button.addEventListener("click", () => {
    hue = colorId;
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
