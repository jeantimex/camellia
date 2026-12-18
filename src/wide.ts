import { IDENTITY_TRANSFORM, SceneTrees, traceModuleWgsl } from "@pmndrs/bvh";
import bridge from "./wide.wgsl?raw";

// Declare the layout once so the shader and GPU builder can compile in
// parallel without a risk of interpreting the same buffer in different ways.
const layout = { nodeFormat: "cwbvh8", triangleLeaves: "records" } as const;
const firstBinding = 15;
export const shader =
  traceModuleWgsl({
    ...layout,
    traceSlot: { group: 0, firstBinding },
  }) +
  "\n" +
  bridge;

export async function prepare(device: GPUDevice) {
  // One static mesh keeps the original triangle IDs. No later worker
  // refinement can replace buffers after we create the bind groups.
  const trees = await SceneTrees.create(device, {
    ...layout,
    mergeStaticInstances: false,
    refine: false,
  });

  function update() {
    const encoder = device.createCommandEncoder();
    trees.update(encoder);
    device.queue.submit([encoder.finish()]);
  }

  async function build(vertices: Float32Array, indices: Uint32Array) {
    // The model interleaves position, normal and material coordinates.
    // H-PLOC only needs the positions to cluster triangles on the GPU.
    const positions = new Float32Array(vertices.length / 3);
    for (let i = 0; i < positions.length; i += 3) {
      positions[i] = vertices[3 * i];
      positions[i + 1] = vertices[3 * i + 1];
      positions[i + 2] = vertices[3 * i + 2];
    }
    const mesh = trees.addMesh({ positions, indices });
    trees.addInstance({ mesh, objectToWorld: IDENTITY_TRANSFORM });

    // The first submit starts construction. The second installs the finished
    // tree and its top-level instance before either lighting pass reads it.
    update();
    await trees.whenBuilt();
    update();
    const { nodes, triangles, topLevel } = trees.buffers;
    return [nodes, triangles, topLevel].map((buffer, i) => ({
      binding: firstBinding + i,
      resource: { buffer },
    }));
  }

  return build;
}
