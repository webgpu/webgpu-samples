export default {
  name: 'Instance Segmentation',
  description: `Run Sparrow on WebGPU with ONNX Runtime Web. Switch between Mask and Cutout to inspect the bird’s wings. In Skater, select the person and the board separately. Choose CPU to compare with WebAssembly.`,
  filename: __DIRNAME__,
  external: {
    url: 'https://solenvo-sparrow.static.hf.space/?device=webgpu',
    sourceURL: 'https://github.com/Solenvo/sparrow/tree/main/offline',
  },
  sources: [],
};
