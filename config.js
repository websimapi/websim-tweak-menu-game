// Showcasing different tweakable data types
/* @tweakable Basic number value (positive integer) */
export const integerValue = 42;

/* @tweakable Decimal/floating point value */
export const floatValue = 3.14159;

/* @tweakable Boolean toggle (true/false) */
export const booleanToggle = true;

/* @tweakable Text/string value */
export const stringValue = "Hello World";

/* @tweakable Color selection (hex format) */
export const colorHex = "#4CAF50";

/* @tweakable Color selection (RGB format) */
export const colorRGB = { r: 76, g: 175, b: 80 };

/* @tweakable Simple object with multiple properties */
export const objectValue = { x: 10, y: 20, z: 30 };

/* @tweakable Array of values */
export const arrayValue = [1, 2, 3, 4, 5];

/* @tweakable Range selection (min: 0, max: 100) */
export const rangeValue = 50;

/* @tweakable Dropdown/selection from options (0: Small, 1: Medium, 2: Large) */
export const dropdownValue = 1;

/* @tweakable Angle in degrees (0-360) */
export const angleValue = 45;

/* @tweakable 2D coordinate/position */
export const position2D = { x: 150, y: 150 };

/* @tweakable 3D coordinate/position */
export const position3D = { x: 0, y: 10, z: 5 };

/* @tweakable Time value in seconds */
export const timeValue = 5.5;

/* @tweakable Percentage value (0-100) */
export const percentageValue = 75;

/* @tweakable Speed/velocity value */
export const velocityValue = 10;

/* @tweakable Scale/size multiplier */
export const scaleValue = 1.5;

/* @tweakable Multiple selection flags */
export const flags = { option1: true, option2: false, option3: true };

/* @tweakable Trigger button (change to activate) */
export const triggerButton = 0;

/* @tweakable 3D rotation (Euler angles in degrees) */
export const rotation3D = { x: 45, y: 30, z: 15 };

/* @tweakable 3D model scale */
export const modelScale3D = { x: 1.0, y: 1.2, z: 0.8 };

/* @tweakable Camera position in 3D space */
export const cameraPosition = { x: 0, y: 5, z: 10 };

/* @tweakable Field of view (FOV) for camera (in degrees) */
export const fieldOfView = 75;

/* @tweakable Light position in 3D scene */
export const lightPosition = { x: 5, y: 10, z: 5 };

/* @tweakable Light intensity (0-100) */
export const lightIntensity = 80;

/* @tweakable Light color */
export const lightColor = "#FFFFAA";

/* @tweakable Material properties */
export const material = { 
  roughness: 0.5, 
  metalness: 0.3, 
  opacity: 1.0 
};

/* @tweakable Animation curve (0: Linear, 1: Ease, 2: Ease-In, 3: Ease-Out, 4: Bounce) */
export const animationCurve = 2;

/* @tweakable Animation duration in seconds */
export const animationDuration = 2.5;

/* @tweakable Environment map intensity */
export const envMapIntensity = 0.65;

/* @tweakable Shadow properties */
export const shadowSettings = { 
  enabled: true, 
  radius: 3, 
  blur: 2, 
  darkness: 0.5 
};

/* @tweakable Model preset (0: Cube, 1: Sphere, 2: Torus, 3: Character) */
export const modelPreset = 1;

/* @tweakable Particle system settings */
export const particleSystem = {
  count: 1000,
  size: 0.1,
  speed: 0.5,
  color: "#00AAFF",
  spread: 10
};

/* @tweakable Page background color */
export const pageBackgroundColor = "#121212";

/* @tweakable Content background color */
export const contentBackgroundColor = "#1e1e1e";

/* @tweakable Primary text color */
export const primaryTextColor = "#ffffff";

/* @tweakable Primary accent color */
export const primaryAccentColor = "#4CAF50";

/* @tweakable Secondary accent color */
export const secondaryAccentColor = "#2196F3";

/* @tweakable Status indicator color */
export const statusColor = "#FFC107";

/* @tweakable Card background color */
export const cardBackgroundColor = "#333";

/* @tweakable Card hover shadow size (px) */
export const cardShadowSize = 15;

/* @tweakable Section spacing (px) */
export const sectionSpacing = 20;

/* @tweakable Animation speed (s) */
export const uiAnimationSpeed = 0.2;

/* @tweakable Font size scale (1.0 = normal) */
export const fontSizeScale = 1.0;

/* @tweakable Border radius size (px) */
export const borderRadiusSize = 8;

/* @tweakable Enable hover effects */
export const enableHoverEffects = true;

/* @tweakable Grid layout columns (min width in px) */
export const gridColumnWidth = 300;

/* @tweakable CSS gradient with multiple color stops */
export const gradientColors = {
  start: "#FF5722",
  middle: "#FFC107",
  end: "#4CAF50"
};

/* @tweakable Map with key-value pairs */
export const configMap = new Map([
  ["resolution", "1080p"],
  ["quality", "high"],
  ["antialiasing", true]
]);

/* @tweakable Set of unique values */
export const uniqueLabels = new Set(["important", "urgent", "pending"]);

/* @tweakable Quaternion rotation (w,x,y,z) */
export const quaternionRotation = { w: 1, x: 0, y: 0, z: 0 };

/* @tweakable Date and time selection */
export const dateTimeValue = new Date("2023-11-15T14:30:00");

/* @tweakable Custom enumeration with named values */
export const renderMode = {
  value: 1,
  options: ["wireframe", "solid", "textured", "realistic"]
};

/* @tweakable Physics body settings */
export const physicsBody = {
  mass: 10.5,
  restitution: 0.7,
  friction: 0.3,
  isStatic: false,
  collisionGroup: 2
};

/* @tweakable Audio settings with frequency spectrum */
export const audioSettings = {
  volume: 0.8,
  pitch: 1.0,
  bass: 0.7,
  treble: 0.5,
  reverbLevel: 0.3,
  equalizerBands: [0.6, 0.7, 0.5, 0.3, 0.4, 0.6, 0.7, 0.8]
};

/* @tweakable Complex nested structure */
export const characterStats = {
  baseAttributes: {
    strength: 15,
    dexterity: 12,
    intelligence: 18,
    constitution: 14
  },
  skills: [
    { name: "Stealth", level: 7, masteryLevel: 2 },
    { name: "Persuasion", level: 5, masteryLevel: 1 },
    { name: "Arcana", level: 10, masteryLevel: 3 }
  ],
  equipment: {
    weapon: { name: "Staff of Power", damage: 12, properties: ["magic", "two-handed"] },
    armor: { name: "Mage Robes", protection: 5, properties: ["light", "enchanted"] }
  }
};

/* @tweakable Texture tiling properties */
export const textureTiling = { u: 2.0, v: 2.0, offsetU: 0.25, offsetV: 0.1 };

/* @tweakable Custom color with alpha */
export const colorWithAlpha = { r: 120, g: 80, b: 200, a: 0.7 };

/* @tweakable Bezier curve control points */
export const bezierControls = [
  { x: 0, y: 0 },   // Start point
  { x: 25, y: 75 },  // Control point 1
  { x: 75, y: 25 },  // Control point 2
  { x: 100, y: 100 } // End point
];

/* @tweakable Spline path with multiple points */
export const pathPoints = [
  { x: 10, y: 10 },
  { x: 50, y: 80 },
  { x: 90, y: 30 },
  { x: 120, y: 120 }
];

/* @tweakable Weather effects configuration */
export const weatherEffects = {
  rain: { intensity: 0.6, direction: { x: 0.1, y: 1.0 }, size: 0.8 },
  fog: { density: 0.3, color: "#AAAACC" },
  wind: { speed: 5.2, gustiness: 0.4 }
};