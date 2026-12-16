import * as THREE from './vendor/three.module.js';

// Building origins are at the centre of the floor. The double doors face +Z.
const stone = 0xe4d7c4, trim = 0xfff1db, oak = 0xbb7842, maple = 0xe2ac6d;
const cedar = 0x885538, bronze = 0x645347, shadow = 0x8f806d, ink = 0x374744;
const green = [0x536e3b, 0x8ca444, 0x698a3c, 0x9cb751];
const floors = { education: 3.58, research: 3.08, projects: 2.85 };

export function building(id) {
  const group = new THREE.Group();
  group.name = id;
  const school = id === 'education', lab = id === 'research';
  const eave = floors[id];
  const mat = new Map();
  const glass = new THREE.MeshStandardMaterial({
    color: 0xaddce1, opacity: 0.19, transparent: true, depthWrite: false, roughness: 0.2,
  });
  const light = new THREE.MeshStandardMaterial({color: 0xffedbf, emissive: 0xffc26d, emissiveIntensity: 1.2});
  const unit = new THREE.BoxGeometry();
  const leaf = new THREE.IcosahedronGeometry(1, 0);
  const disc = new THREE.CylinderGeometry(1, 1, 1, 12);

  function part(shape, color, x, y, z, w, h, d) {
    if (!color.isMaterial && !mat.has(color)) {
      mat.set(color, new THREE.MeshStandardMaterial({color, roughness: 0.81}));
    }
    const obj = new THREE.Mesh(shape, color.isMaterial ? color : mat.get(color));
    obj.position.set(x, y, z);
    obj.scale.set(w, h, d);
    obj.castShadow = obj.receiveShadow = !obj.material.transparent;
    group.add(obj);
    return obj;
  }
  const box = (...args) => part(unit, ...args);
  function stroke(color, z, thickness, x1, y1, x2, y2) {
    const length = Math.hypot(x2 - x1, y2 - y1);
    const line = box(color, (x1 + x2) / 2, (y1 + y2) / 2, z, length + thickness / 2, thickness, 0.018);
    line.rotation.z = Math.atan2(y2 - y1, x2 - x1);
  }

  function planter(x, y, z, width, depth) {
    box(stone, x, y + 0.09, z, width, 0.18, depth);
    box(0x504630, x, y + 0.18, z, width - 0.07, 0.025, depth - 0.07);
    const n = Math.ceil(width * 6);
    for (let i = 0; i < n; i++) {
      const h = 0.13 + 0.055 * Math.cos(i * 4);
      part(leaf, green[i % 4], x - width / 2 + (i + 0.5) * width / n,
        y + 0.21, z + 0.06 * Math.cos(i * 3), 0.185, h, depth * 0.45).rotation.z = i * 2.3;
    }
  }
  function vine(x, y, z, count) {
    for (let i = 0; i < count; i++) {
      part(leaf, green[i % 4], x + 0.048 * (i % 2 ? 1 : -1), y - i * 0.086, z,
        0.105 - i * 0.004, 0.052, 0.077).rotation.z = i % 2 ? -0.71 : 0.71;
    }
  }

  // A white line drawing on the green tile above each entrance.
  function emblem() {
    const y = school ? 2.74 : lab ? 2.46 : 2.35;
    const color = school ? 0x668057 : lab ? 0x46786a : 0x667859;
    box(color, 0, y, 1.49, 0.98, 0.92, 0.065);
    const draw = (...pts) => pts.slice(1).forEach(([x2,y2], i) => {
      const [x1,y1] = pts[i];
      stroke(0xfffee6, 1.53, 0.029, x1, y+y1, x2, y+y2);
    });
    if (school) {
      for (const s of [-1, 1]) {
        draw([0,0.14],[s*0.13,0.2],[s*0.27,0.2],[s*0.27,-0.15],[s*0.13,-0.15],[0,-0.21]);
        draw([s*0.33,0.14],[s*0.33,-0.21],[s*0.15,-0.21],[0,-0.26]);
      }
      draw([0,0.14],[0,-0.21]);
    } else if (lab) {
      draw([-0.12,0.255],[0.12,0.255]);
      draw([-0.078,0.255],[-0.078,0.08],[-0.26,-0.21],[-0.24,-0.25],[0.24,-0.25],[0.26,-0.21],[0.078,0.08],[0.078,0.255]);
      draw([-0.165,-0.065],[0.165,-0.065]);
    } else {
      draw([0,0.28],[-0.25,0.14],[-0.25,-0.14],[0,-0.28],[0.25,-0.14],[0.25,0.14],[0,0.28]);
      draw([-0.25,0.14],[0,0],[0.25,0.14]);
      draw([0,0],[0,-0.28]);
    }
  }

  function entrance() {
    box(cedar, 0, 0.9, 1.425, 1.3, 1.8, 0.2);
    for (const s of [-1, 1]) {
      box(oak, s*0.28, 0.86, 1.54, 0.53, 1.65, 0.06);
      box(0x596e68, s*0.28, 0.91, 1.58, 0.44, 1.42, 0.034);
      box(0x88a59d, s*0.28, 1.34, 1.6, 0.44, 0.56, 0.008);
      box(maple, s*0.07, 0.86, 1.625, 0.035, 0.34, 0.045);
      box(stone, s*0.678, 0.92, 1.45, 0.166, 1.84, 0.26);
      box(light, s*0.675, 1.03, 1.603, 0.06, 0.47, 0.04);
    }
    box(trim, 0, 1.857, 1.41, 1.68, 0.11, 0.58);
    box(light, 0, 1.767, 1.585, 1.077, 0.067, 0.045);
    box(stone, 0, 0.035, 1.53, 1.22, 0.07, 0.25);
    emblem();
  }

  function shell() {
    box(stone, 0, 0.046, 0, 5.3, 0.092, 3.28);
    box(0xead2ac, 0, 0.097, 0, 5.13, 0.031, 3);
    box(0xd9b284, 0, eave/2, -1.498, 5.08, eave, 0.16);
    // Rear service windows keep all orbit angles finished.
    for (let i = -2; i <= 2; i++) {
      box(0x7c9892, i, eave*0.56, -1.585, 0.86, eave*0.56, 0.04);
      box(maple, i, eave*0.56, -1.613, 0.037, eave*0.56, 0.045);
      box(bronze, i, eave*0.57, -1.616, 0.86, 0.045, 0.045);
    }
    box(trim, 0, eave*0.28, -1.608, 5, 0.08, 0.11);
    for (const s of [-1, 1]) {
      for (const z of [-1.5,1.5]) box(stone, 2.53*s, eave/2, z, 0.21, eave, 0.22);
      box(stone, s*2.52, eave/2, -1.13, 0.16, eave, 0.59);
      box(glass, s*2.497, eave/2, 0.28, 0.022, eave-0.22, 2.25);
      for (const z of [-0.8,-0.06,0.68,1.365]) box(bronze, s*2.506, eave/2, z, 0.062, eave, 0.046);
      box(bronze, s*2.51, school ? 1.85 : 2.02, 0.28, 0.05, 0.054, 2.3);
      box(glass, s*1.58, eave/2, 1.393, 1.75, eave-0.2, 0.03);
      for (const x of [0.76,1.31,1.89,2.42]) box(bronze, s*x, eave/2, 1.418, 0.041, eave, 0.068);
      box(bronze, s*1.6, school ? 1.46 : 2.03, 1.424, 1.69, 0.052, 0.048);
      box(stone, s*1.6, 0.19, 1.45, 1.72, 0.23, 0.14);
      box(light, s*1.58, eave-0.195, 1.21, 1.52, 0.054, 0.06);
    }
    if (!school) box(oak, 0, (eave+1.84)/2, 1.33, 1.5, eave-1.84, 0.2);
    entrance();
  }

  function desk(x, floor, z, w, d, bright = false) {
    box(bright ? trim : maple, x, floor+0.61, z, w, 0.076, d);
    for (const s of [-1, 1]) {
      box(bright ? stone : cedar, x+s*(w/2-0.07), floor+0.29, z, 0.08, 0.58, d-0.07);
    }
  }
  function monitor(x, y, z) {
    box(ink, x, y+0.28, z, 0.69, 0.428, 0.06);
    box(0x2f5552, x, y+0.284, z+0.034, 0.621, 0.36, 0.016);
    box(ink, x, y+0.053, z, 0.081, 0.104, 0.075);
    box(ink, x, y+0.014, z, 0.33, 0.028, 0.18);
    for (let i=0; i<5; i++) {
      const h = [0.1,0.07,0.19,0.128,0.24][i];
      box(i%2 ? 0xf7bb70 : 0x9bd3b5, x-0.225+i*0.102, y+0.15+h/2, z+0.048, 0.057,h,0.008);
    }
  }
  function fins(x, y, z, h, count) {
    for (let i=0; i<count; i++) {
      box(oak, x+i*0.155, y, z, 0.075, h, 0.23);
      box(maple, x+i*0.155, y, z+0.116, 0.075, h, 0.016);
    }
  }
  function classroom() {
    box(stone, 0, 1.893, 0, 5.26, 0.153, 3.24);
    box(oak, 0, 2.75, 1.34, 1.1, 1.61, 0.12);
    for (const s of [-1,1]) {
      box(bronze, s*1.575, 3.145, 1.424, 1.69, 0.045, 0.048);
      box(light, s*1.58, 1.677, 1.19, 1.52, 0.052, 0.059);
    }
    for (const floor of [0.11,1.98]) {
      box(cedar, 0.44, floor+0.86, -1.335, 2.76, 0.97, 0.09);
      box(0x446150, 0.44, floor+0.86, -1.276, 2.64, 0.85, 0.04);
      for (const x of [-1.93,-1.15,1.11,1.93]) {
        for (const z of [-0.43,0.754]) {
          desk(x, floor, z, 0.629, 0.42);
          box(0x667e5b, x, floor+0.607, z+0.493, 0.39, 0.263, 0.065);
          box(oak, x, floor+0.39, z+0.37, 0.39, 0.077, 0.315);
          box(bronze, x, floor+0.18, z+0.37, 0.07, 0.36, 0.07);
        }
      }
    }
    fins(-2.31, 2.74, 1.52, 1.54, 5);
    fins(1.95, 0.96, 1.52, 1.72, 4);
    box(stone, 0, 3.61, 0, 5.38, 0.235, 3.35);
    box(shadow, 0, 3.731, 0, 4.99, 0.01, 2.99);
    for (const s of [-1,1]) {
      box(trim, s*2.58, 3.79, 0, 0.2, 0.133, 3.32);
      box(trim, 0, 3.79, s*1.57, 5, 0.133, 0.18);
    }
    box(stone, 0.24, 3.795, -0.065, 2.64, 0.13, 1.54);
    for (let i=0; i<4; i++) box(0xa3bebf, -0.695+i*0.621, 3.877, -0.065, 0.56, 0.038, 1.4);
    planter(-1.69, 3.73, -0.06, 1.04, 2.04);
    planter(1.38, 3.73, 1.161, 2.15, 0.63);
    vine(1.75, 3.94, 1.59, 8);
    vine(2.02, 3.94, 1.59, 5);
  }
  function laboratory() {
    desk(-1.44, 0.11, 0.79, 1.78, 0.66, true);
    box(stone, -1.45, 0.395, 0.79, 1.6, 0.57, 0.53);
    // Benchtop microscope and imaging screen seen through the front glazing.
    box(ink, -1.92, 0.82, 0.815, 0.43, 0.096, 0.31);
    box(trim, -2.052, 1.105, 0.815, 0.1, 0.55, 0.167).rotation.z = -0.15;
    box(ink, -1.874, 1.002, 0.822, 0.32, 0.06, 0.23);
    box(trim, -1.928, 1.377, 0.817, 0.31, 0.16, 0.169);
    part(disc, bronze, -1.84, 1.222, 0.817, 0.063, 0.159, 0.063);
    part(disc, ink, -1.932, 1.551, 0.817, 0.065, 0.259, 0.065).rotation.z = -0.55;
    monitor(-1.107, 0.758, 0.665);
    desk(1.49, 0.11, 0.455, 1.74, 0.76, true);
    for (let i=0; i<5; i++) {
      const x = 0.98+i*0.224, h = 0.2+(i%3)*0.081;
      part(disc, 0xa0c4cb, x, 0.76+h/2, 0.536, 0.085,h,0.085);
      part(disc, 0x486676, x, 0.785+h, 0.536, 0.062,0.052,0.062);
    }
    for (let i=0; i<3; i++) {
      box(trim, -1.36+i*1.47, 1.061, -1.104, 1.42, 1.9, 0.57);
      box(0x74918e, -1.36+i*1.47, 1.438, -0.811, 1.31, 0.94, 0.037);
    }
    box(stone, 0, 3.123, 0, 5.36, 0.21, 3.32);
    box(0xbab5a3, 0, 3.236, 0, 5, 0.026, 3.04);
    box(0x779899, -0.38, 3.524, -0.372, 3.522, 0.557, 1.99);
    for (let i=0; i<6; i++) box(bronze, -2.12+i*0.697, 3.531, 0.626, 0.059, 0.563, 0.061);
    box(stone, -0.38, 3.862, -0.372, 3.765, 0.17, 2.19);
    box(light, -0.38, 3.744, 0.655, 3.47, 0.038, 0.06);
    fins(1.68, 1.56, 1.511, 2.94, 5);
    planter(1.994, 3.23, 0.043, 0.86, 2.35);
    planter(-1.455, 3.23, 1.164, 2.02, 0.734);
    vine(-1.87, 3.42, 1.58, 9);
    vine(-2.15, 3.42, 1.58, 6);
    vine(2.41, 3.43, 1.54, 14);
  }
  function studio() {
    desk(1.52, 0.11, 0.8, 1.77, 0.68);
    desk(-1.5, 0.11, 0.33, 1.61, 0.85);
    monitor(1.21, 0.76, 0.72);
    box(maple, 1.52, 1.377, -0.807, 1.755, 1.16, 0.123);
    for (let i=0; i<5; i++) {
      const x = 0.88 + i*0.299;
      box(cedar, x, 1.34, -0.715, 0.043, 0.4, 0.073);
      box(ink, x, 1.55, -0.715, 0.181, 0.07, 0.078);
    }
    for (let i=0; i<3; i++) {
      const h = i===1 ? 0.505 : 0.271;
      box(i===0 ? stone : maple, -1.83+i*0.325, 0.76+h/2, 0.422, 0.319,h,0.366);
    }
    part(leaf, 0xdf9150, 1.981, 0.975, 0.811, 0.24, 0.24, 0.24);
    fins(-2.42, 1.44, 1.517, 2.74, 6);
    // A sloping glass roof with a clerestory at the back.
    const angle = 0.241, slope = Math.tan(angle);
    box(0x759592, 0, 3.249, -1.51, 5.14, 0.821, 0.161);
    for (const s of [-1,1]) {
      for (let i=0; i<6; i++) {
        const z = -1.25+i*0.5;
        const height = 0.414-z*slope;
        box(0x99b6b5, s*2.506, 2.833+height/2, z, 0.065, height, 0.502);
        box(bronze, s*2.506, 2.85+height/2, z-0.237, 0.08, height+0.061, 0.042);
      }
      box(stone, s*2.566, 3.293, 0, 0.231, 0.275, 3.41).rotation.x=angle;
      box(stone, 0, 3.293-s*1.54*slope, s*1.54, 5.12, 0.275, 0.254).rotation.x=angle;
    }
    for (let i=0; i<6; i++) {
      const x=-2.028+i*0.81;
      box(i%2 ? 0x91b1bc : 0xa2bec7, x, 3.273, 0, 0.806, 0.1, 3.024).rotation.x=angle;
      box(0x62706d, x-0.388, 3.341, 0, 0.052, 0.083, 3.047).rotation.x=angle;
      box(0xbfd3d1, x, 3.349-0.68*slope, 0.68, 0.711, 0.016, 0.34).rotation.x=angle;
    }
    box(0x62706d, 0, 3.341, 0, 4.92, 0.083, 0.062).rotation.x=angle;
    planter(1.925, 0.105, 1.387, 0.881, 0.39);
    vine(-2.39, 2.973, 1.569, 6);
  }
  shell();
  if (school) classroom();
  else if (lab) laboratory();
  else studio();
  return group;
}
