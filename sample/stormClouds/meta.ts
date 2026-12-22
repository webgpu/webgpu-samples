export default {
  name: 'WebGPU storm clouds',
  description: `Renders one of six strips of volumetric clouds per frame and draws lightning every frame. Contains flashes. If the speed check averages over 15 ms per frame in either test, turn off Speed check to try the animation. View WGSL works without WebGPU.`,
  filename: __DIRNAME__,
  external: {
    url: 'https://anriku-ventures.github.io/webgpu-storm-clouds/',
    sourceURL: 'https://github.com/anriku-ventures/webgpu-storm-clouds',
  },
  sources: [],
};
