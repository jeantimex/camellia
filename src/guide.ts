import { petalPoint } from "./petals";
import { setMacro } from "./views";

const guide = document.querySelector<HTMLDialogElement>("#guide")!;
const count = document.querySelector<HTMLInputElement>("#count")!;
const diagram = document.querySelector<SVGSVGElement>("#layers")!;
const total = guide.querySelector("output")!;

// Sample the same root-to-rim function as the mesh, then project it at
// a fixed tilt. The guide needs only outlines, so it can run without a
// second WebGPU pipeline or a new render of the full arrangement.
function drawLayers() {
  const visible = count.valueAsNumber;
  total.value = visible + " / " + count.max;
  diagram.replaceChildren();

  for (let i = 0; i < visible; i++) {
    const points: string[] = [];

    function addPoint(u: number, v: number) {
      const [x, y, z] = petalPoint(i, u, v);
      points.push(
        (160 + 132 * x).toFixed(2) +
          "," +
          (119 - 132 * (0.55 * y + 0.835 * z)).toFixed(2),
      );
    }

    // Trace one shoulder out from the root, the entire margin, then the opposite
    // shoulder back to the root. Sampling the margin more densely preserves the
    // small scallops at the tip.
    for (let j = 0; j < 20; j++) addPoint(-1, j / 20);
    for (let j = 0; j <= 80; j++) addPoint(j / 40 - 1, 1);
    for (let j = 19; j >= 0; j--) addPoint(1, j / 20);

    const path = document.createElementNS(
      "http://www.w3.org/2000/svg",
      "polygon",
    );
    path.setAttribute("points", points.join(" "));
    path.setAttribute("fill", i < 8 ? "#f6d4cd" : "#ffefeb");
    path.setAttribute("fill-opacity", ".76");
    path.setAttribute("stroke", "#985953");
    path.setAttribute("stroke-width", ".9");
    diagram.append(path);
  }
}

count.oninput = drawLayers;

document.querySelector<HTMLButtonElement>("#info")!.onclick = () => {
  drawLayers();
  guide.showModal();
  guide.scrollTop = 0;
};

document.querySelector<HTMLButtonElement>("#inspect")!.onclick = () => {
  guide.close();
  setMacro(true);
};

guide.addEventListener("keydown", (event) => event.stopPropagation());
guide.addEventListener("click", (event) => {
  if (event.target !== guide) return;
  const bounds = guide.getBoundingClientRect();
  if (
    event.clientX < bounds.left ||
    event.clientX > bounds.right ||
    event.clientY < bounds.top ||
    event.clientY > bounds.bottom
  )
    guide.close();
});
