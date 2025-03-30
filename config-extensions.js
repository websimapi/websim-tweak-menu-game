/* @tweakable Curve editor points (allows editing a curve by control points) */
export const curveEditorPoints = [
  {x: 0, y: 0},
  {x: 0.25, y: 0.1},
  {x: 0.5, y: 0.9},
  {x: 0.75, y: 0.6},
  {x: 1, y: 1}
];

/* @tweakable Vector4 value (4D vector) */
export const vector4Value = {x: 1.0, y: 2.0, z: 3.0, w: 4.0};

/* @tweakable Color gradient (multiple color stops with positions) */
export const colorGradient = [
  {position: 0, color: "#FF0000"},
  {position: 0.3, color: "#FFFF00"},
  {position: 0.6, color: "#00FF00"},
  {position: 1, color: "#0000FF"}
];

/* @tweakable Runtime code expression (JavaScript expression) */
export const codeExpression = "Math.sin(time) * amplitude";

/* @tweakable Mask selection (bitmap mask using powers of 2) */
export const bitmaskValue = 6; // 110 in binary (bits 1 and 2 set)

/* @tweakable Color palette (collection of colors) */
export const colorPalette = ["#264653", "#2A9D8F", "#E9C46A", "#F4A261", "#E76F51"];

/* @tweakable Spring physics properties */
export const springPhysics = {
  stiffness: 100,
  damping: 10,
  mass: 1,
  restLength: 20,
  initialVelocity: 0
};

/* @tweakable Text formatting properties */
export const textFormatting = {
  font: "Arial",
  size: 16,
  lineHeight: 1.4,
  letterSpacing: 0.5,
  bold: true,
  italic: false,
  underline: false,
  alignment: "left", // "left", "center", "right", "justify"
  textTransform: "none" // "none", "uppercase", "lowercase", "capitalize"
};

/* @tweakable Mesh deformation weights */
export const meshDeformWeights = [0.2, 0.5, 0.8, 0.3, 0.1];

/* @tweakable Timeline keyframes */
export const timelineKeyframes = [
  {time: 0, value: 0, easing: "linear"},
  {time: 1.5, value: 0.8, easing: "easeInOut"},
  {time: 3, value: 0.2, easing: "easeOut"},
  {time: 5, value: 1, easing: "bounce"}
];

/* @tweakable Noise settings for procedural generation */
export const noiseSettings = {
  seed: 12345,
  octaves: 4,
  persistence: 0.5,
  lacunarity: 2.0,
  frequency: 0.05
};

/* @tweakable Shader uniform variables */
export const shaderUniforms = {
  time: 0.0,
  resolution: {x: 1920, y: 1080},
  mousePosition: {x: 0.5, y: 0.5},
  intensity: 0.8
};

/* @tweakable Hierarchical tree structure */
export const hierarchyTree = {
  id: "root",
  name: "Root Node",
  enabled: true,
  children: [
    {
      id: "group1",
      name: "Group 1",
      enabled: true,
      children: [
        {id: "item1", name: "Item 1", enabled: true, children: []},
        {id: "item2", name: "Item 2", enabled: false, children: []}
      ]
    },
    {
      id: "group2",
      name: "Group 2",
      enabled: false,
      children: [
        {id: "item3", name: "Item 3", enabled: true, children: []}
      ]
    }
  ]
};

/* @tweakable Pattern generator settings */
export const patternSettings = {
  type: "cellular", // "cellular", "voronoi", "maze", "dots"
  cellSize: 12,
  irregularity: 0.4,
  density: 0.7,
  colorA: "#000000",
  colorB: "#FFFFFF"
};

/* @tweakable Image filter settings */
export const imageFilters = {
  brightness: 1.1,
  contrast: 1.2,
  saturation: 0.9,
  hue: 0,
  blur: 2,
  sepia: 0.2,
  invert: false,
  grayscale: false
};

/* @tweakable Geographic coordinates (latitude/longitude) */
export const geoCoordinates = {
  latitude: 37.7749,
  longitude: -122.4194
};

/* @tweakable Complex number */
export const complexNumber = {
  real: 3,
  imaginary: 4
};

/* @tweakable AI behavior parameters */
export const aiBehaviorParams = {
  aggressiveness: 0.7,
  curiosity: 0.5,
  sociability: 0.3,
  caution: 0.8,
  intelligence: 0.6,
  memory: 0.4,
  speed: 0.5,
  stamina: 0.9
};