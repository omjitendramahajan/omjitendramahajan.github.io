import * as THREE from './vendor/three.module.js';

// These little rooms share a 5.4 × 3.4 bay, with an unobstructed approach from +Z.
const oak = 0xd79b62, birch = 0xefd0a1, walnut = 0x955c3d, white = 0xfff9ee;
const ivory = 0xf0e3d2, sage = 0x789981, dark = 0x263a40, metal = 0x536269;
const rust = 0xd97a52, blue = 0x5886a2, leaf = 0x619147, lime = 0xa0bc53;
const books = [sage, rust, birch, blue, walnut, 0x9ec5c2, 0xf0bc58, ivory];

export function station(id, index) {
  const room = new THREE.Group();
  room.name = id + '-station-' + index;
  const cube = new THREE.BoxGeometry();
  const cylinders = new Map();
  const sphere = new THREE.SphereGeometry(1, 8, 5);
  const materials = new Map();
  const up = new THREE.Vector3(0, 1, 0);

  function mesh(geometry, color, x, y, z, w, h, d) {
    if (!materials.has(color)) {
      const material = new THREE.MeshStandardMaterial({ color, roughness: 0.8 });
      if (color === 0xffda91) material.emissive.setHex(0xffad48);
      materials.set(color, material);
    }
    const item = new THREE.Mesh(geometry, materials.get(color));
    item.position.set(x, y, z);
    item.scale.set(w, h, d);
    item.castShadow = item.receiveShadow = true;
    room.add(item);
    return item;
  }
  const box = (color, x, y, z, w, h, d) => mesh(cube, color, x, y, z, w, h, d);
  function cylinder(color, x, y, z, radius, h, taper = 1) {
    if (!cylinders.has(taper)) cylinders.set(taper, new THREE.CylinderGeometry(1, taper, 1, 12));
    return mesh(cylinders.get(taper), color, x, y, z, radius, h, radius);
  }
  function stem(color, a, b, radius) {
    const center = new THREE.Vector3(...a).lerp(new THREE.Vector3(...b), 0.5);
    const axis = new THREE.Vector3(...b).sub(new THREE.Vector3(...a));
    const pipe = cylinder(color, center.x, center.y, center.z, radius, axis.length());
    pipe.quaternion.setFromUnitVectors(up, axis.normalize());
    return pipe;
  }
  const oval = (color, x, y, z, w, h, d) => mesh(sphere, color, x, y, z, w, h, d);
  const hoop = new THREE.TorusGeometry(1, 0.12, 6, 22);
  function ring(color, x, y, z, radius, aspect = 1) {
    return mesh(hoop, color, x, y, z, radius, radius * aspect, radius);
  }
  function line(color, points, radius = 0.02) {
    for (let i = 1; i < points.length; i++) stem(color, points[i - 1], points[i], radius);
  }
  // Illustrations on the wall use the same cutaway behavior as the wall behind them.
  function panel(x, y, w, h, surface, illustrate) {
    const start = room.children.length;
    box(walnut, x, y, -1.335, w + 0.08, h + 0.08, 0.1);
    box(surface, x, y, -1.268, w, h, 0.046);
    illustrate(x, y, -1.225);
    for (const part of room.children.slice(start)) part.userData.backWall = true;
  }

  function plant(x, z, scale = 1, base = 0) {
    cylinder(white, x, base + 0.21 * scale, z, 0.25 * scale, 0.42 * scale, 0.74);
    cylinder(walnut, x, base + 0.425 * scale, z, 0.214 * scale, 0.012);
    for (let i = 0; i < 8; i++) {
      const a = i * 2.4, length = scale * (0.58 + (i % 3) * 0.18);
      const dx = Math.cos(a) * 0.32 * scale, dz = Math.sin(a) * 0.32 * scale;
      const frond = oval([leaf, lime, 0x39754c][i % 3], x + dx / 2,
        base + 0.39 * scale + length / 2, z + dz / 2, scale * 0.105, length * 0.55, scale * 0.09);
      frond.quaternion.setFromUnitVectors(up, new THREE.Vector3(dx, length, dz).normalize());
    }
  }

  // The open sides of the bays keep the displays visible from adjacent viewpoints.
  function frame(center, span) {
    const firstPiece=room.children.length;
    for (const x of [-2.51, 2.51]) box(ivory, x, 1.28, -1.49, 0.19, 2.56, 0.24);
    box(ivory, 0, 2.48, -1.42, 5.22, 0.2, 0.52);
    box(birch, center, 1.19, -1.5, span, 2.38, 0.12);
    const accent = id === 'projects' ? walnut : oak;
    for (const side of [-1, 1]) {
      for (let i = 0; i < 3; i++) {
        const x = center + side * (span / 2 - 0.05 - i * 0.11);
        box(accent, x, 1.19, -1.42, 0.072, 2.38, 0.11);
      }
    }
    box(0xffda91, center, 2.346, -1.226, span * 0.6, 0.058, 0.083);
    const openSide = center < 0 ? 1 : -1;
    const edge = center + openSide * span / 2;
    const spanLeft = Math.abs(2.48 * openSide - edge);
    const mid = edge + openSide * spanLeft / 2;
    box(metal, mid, 1.18, -1.52, 0.045, 2.36, 0.05);
    for (const y of [0.64, 1.92]) box(metal, mid, y, -1.52, spanLeft, 0.045, 0.05);
    // Only the back wall fades from behind. Equipment stays opaque.
    for (const part of room.children.slice(firstPiece)) part.userData.backWall=true;
    plant(openSide * 2.08, -0.95, 1.12);
  }
  function table(x, z, w, d, top = 0.7, finish = oak, legs = metal) {
    box(finish, x, top - 0.045, z, w, 0.09, d);
    for (const side of [-1, 1]) {
      for (const end of [-1, 1]) {
        box(legs, x + side * (w / 2 - 0.09), (top - 0.09) / 2, z + end * (d / 2 - 0.085),
          0.065, top - 0.09, 0.065);
      }
    }
  }
  function seat(x, z, color, floor = 0, office = false) {
    box(color, x, floor + 0.405, z, 0.43, 0.075, 0.39);
    box(color, x, floor + 0.61, z + 0.18, 0.43, 0.37, 0.065).rotation.x = 0.1;
    cylinder(metal, x, floor + 0.19, z, 0.048, 0.38);
    box(metal, x, floor + 0.037, z, 0.39, 0.065, 0.066);
    if (office) box(metal, x, floor + 0.037, z, 0.065, 0.065, 0.39);
  }
  function bookStack(x, y, z, count) {
    for (let i = 0; i < count; i++) {
      const tilt = Math.sin(i * 4.1) * 0.21;
      box(books[(i + 1) % books.length], x, y + 0.028 + i * 0.06, z, 0.36, 0.056, 0.265).rotation.y = tilt;
      box(white, x, y + 0.028 + i * 0.06, z + 0.008, 0.35, 0.036, 0.265).rotation.y = tilt;
    }
  }
  function lamp(x, z, base) {
    cylinder(metal, x, base + 0.027, z, 0.145, 0.054);
    stem(metal, [x, base + 0.05, z], [x, base + 0.54, z - 0.1], 0.022);
    stem(metal, [x, base + 0.54, z - 0.1], [x + 0.25, base + 0.62, z], 0.022);
    cylinder(sage, x + 0.25, base + 0.565, z, 0.075, 0.125, 2.15);
    cylinder(0xffda91, x + 0.25, base + 0.5, z, 0.115, 0.015);
  }
  function chart(x, y, z, width) {
    for (let i = 0; i < 5; i++) {
      const h = [0.13, 0.24, 0.17, 0.28, 0.35][i] * width;
      box(i < 3 ? sage : blue, x + (i - 2) * 0.165 * width, y + h / 2, z, 0.115 * width, h, 0.012);
    }
  }

  function classroom() {
    frame(-0.53, 3.65);
    box(walnut, -0.53, 1.53, -1.325, 2.83, 1.19, 0.09);
    box(0x355850, -0.53, 1.53, -1.265, 2.725, 1.085, 0.045);
    box(oak, -0.53, 0.94, -1.19, 2.86, 0.064, 0.22);
    const triangle = [[-1.61, 1.31, -1.233], [-1.25, 1.83, -1.233], [-0.91, 1.31, -1.233]];
    triangle.forEach((point, i) => stem(white, point, triangle[(i + 1) % 3], 0.025));
    for (let i = 0; i < 3; i++) box(white, -0.16, 1.78 - i * 0.15, -1.23, 1 - i * 0.15, 0.028, 0.018);
    for (const x of [-1.55, -0.28, 0.99]) {
      for (const z of [-0.365, 0.825]) {
        table(x, z, 0.99, 0.56, 0.65, birch);
        seat(x, z + 0.54, sage);
        bookStack(x - 0.15, 0.65, z, 1);
      }
    }
  }
  function lectureHall() {
    frame(0.52, 3.72);
    box(metal, 0.52, 1.53, -1.29, 2.95, 1.37, 0.09);
    box(white, 0.52, 1.53, -1.23, 2.82, 1.25, 0.04);
    chart(0.95, 1.125, -1.2, 1.86);
    for (let i = 0; i < 3; i++) box(i ? metal : rust, -0.39, 1.85 - i * 0.16, -1.2, i ? 0.44 : 0.61, 0.053, 0.015);
    box(walnut, -1.38, 0.403, -0.62, 0.52, 0.806, 0.48);
    box(oak, -1.38, 0.82, -0.62, 0.68, 0.08, 0.55).rotation.x = -0.15;
    for (const row of [0, 1]) {
      const height = 0.21 + row * 0.22, z = 0.18 + row * 0.88;
      box(ivory, 0.39, height / 2, z, 3.48, height, 0.91);
      box(birch, 0.39, height - 0.015, z, 3.51, 0.04, 0.92);
      for (let i = 0; i < 5; i++) seat(-0.87 + i * 0.635, z, row ? sage : 0x527471, height);
      box(ivory, -1.76, height / 3, z, 0.73, height * 0.66, 0.89);
    }
  }
  function honours() {
    frame(-0.53, 3.71);
    box(walnut, -0.54, 1.1, -1.31, 3.06, 2.2, 0.18);
    for (const x of [-2.05, -0.54, 0.97]) box(oak, x, 1.1, -1.16, 0.065, 2.2, 0.46);
    for (let row = 0; row < 5; row++) {
      const y = 0.13 + row * 0.5;
      box(birch, -0.54, y, -1.15, 3.12, 0.065, 0.49);
      if (row === 4) break;
      if (row === 2) continue;
      for (let i = 0; i < 18; i++) {
        const height = 0.26 + 0.055 * ((row * 3 + i * 7) % 4);
        box(books[(i * 3 + row) % books.length], -1.913 + i * 0.156 + (i > 8 ? 0.094 : 0),
          y + 0.033 + height / 2, -1.068, 0.139, height, 0.228);
      }
    }
    for (let i = 0; i < 4; i++) {
      const x = -1.66 + i * 0.741;
      for (const side of [-1, 1]) stem(i % 2 ? blue : rust, [x, 1.34, -1.013], [x + side * 0.16, 1.578, -1.013], 0.034);
      cylinder(0xf5b93c, x, 1.311, -1.006, 0.103, 0.055).rotation.x = Math.PI / 2;
    }
    for (const i of [-1, 0, 1]) {
      const x = i * 1.19, y = i === 0 ? 0.88 : 0.6;
      const cup = [0xd69a60, 0xeab438, 0xb7c8d4][i + 1];
      box(ivory, x, y / 2, 0.345, 1.027, y, 0.916);
      box(oak, x, y, 0.345, 1.071, 0.073, 0.963);
      box(dark, x, y + 0.108, 0.345, 0.451, 0.145, 0.389);
      cylinder(cup, x, y + 0.288, 0.345, 0.07, 0.26, 1.6);
      cylinder(cup, x, y + 0.548, 0.345, 0.267, 0.35, 0.44);
      for (const side of [-1, 1]) ring(cup, x + side * 0.23, y + 0.558, 0.345, 0.122, 1.08);
      ring(cup, x, y + 0.718, 0.345, 0.264).rotation.x = Math.PI / 2;
    }
  }

  function signal(x, y, z, w, color) {
    const values = [0, 0.03, -0.059, 0.169, -0.142, 0.039, 0, -0.014, 0.078, -0.074, 0.016, 0];
    line(color, values.map((v, i) => [x + w * (i / (values.length - 1) - 0.5), y + v * w, z]), 0.014 * w);
  }
  function brain(x, y, z, size, tracts) {
    for (const s of [-1, 1]) {
      oval(0x94acb7, x + s * 0.208 * size, y, z, 0.209 * size, 0.478 * size, 0.024);
      oval(0x536575, x + s * 0.198 * size, y, z + 0.025, 0.151 * size, 0.361 * size, 0.014);
      if (tracts) {
        for (let i = 0; i < 3; i++) {
          const coords = [[0.026,-0.29], [0.11, -0.042], [0.281, i * 0.095 + 0.027], [0.218 - i * 0.062, 0.354]];
          line([0xffb96b, 0x63edbc, 0x88c2ff][i], coords.map(([a,b]) =>
            [x + s * (a + i * 0.019) * size, y + b * size, z + 0.055]), size * 0.021);
        }
      } else {
        for (let i = 0; i < 3; i++) {
          oval([0xff7745, 0xffc150, 0x7bcbff][i], x + s * size * (i === 1 ? 0.276 : 0.137),
            y + size * (s * 0.036 + 0.19 * (i - 1)), z + 0.048, size * 0.075, size * 0.103, 0.017);
        }
      }
    }
  }

  function monitor(x, top, z, width, mode) {
    const y = top + 0.19 + 0.31 * width, front = z + 0.075;
    box(metal, x, top + 0.023, z, width * 0.41, 0.046, 0.25);
    box(metal, x, top + 0.18, z, 0.099, 0.36, 0.063);
    box(dark, x, y, z, width, width * 0.611, 0.096);
    box(0x17363c, x, y, z + 0.051, width * 0.924, width * 0.524, 0.016);
    if (mode === 'tracts' || mode === 'maps') {
      brain(x, y, front + 0.01, 0.51 * width, mode === 'tracts');
    } else if (mode === 'wave') {
      for (let i = 0; i < 15; i++) {
        const h = 0.03 + 0.357 * Math.abs(Math.sin(i * 0.89) * Math.sin(i * 0.224));
        box(i < 8 ? 0xfeae83 : 0xffd476, x + (i - 7) * width * 0.054, y, front, width * 0.035, h * width, 0.016);
      }
    } else if (mode === 'signal') {
      signal(x, y, front, width * 0.82, 0x70edba);
    } else if (mode === 'code') {
      for (let i = 0; i < 7; i++) {
        const w = (0.24 + ((3 * i) % 5) * 0.092) * width;
        box([0xf0bf75, 0x8ed5b7, 0x9dc3ed][i % 3], x + w / 2 - width * (0.38 - (i % 3) * 0.06),
          y + (3 - i) * width * 0.058, front, w, width * 0.026, 0.016);
      }
    }
  }
  function workstation(digital = false) {
    frame(0.51, 3.74);
    table(0.26, -0.235, 3.87, 1.23, 0.73, digital ? birch : oak);
    box(ivory, 1.68, 0.32, -0.24, 0.68, 0.64, 1.09);
    for (const y of [0.19, 0.41, 0.58]) box(metal, 1.68, y, 0.312, 0.25, 0.031, 0.046);
    monitor(-0.62, 0.73, -0.54, 1.31, 'code');
    monitor(0.801, 0.73, -0.54, 1.31, digital ? 'wave' : 'signal');
    box(dark, 0.067, 0.756, 0.107, 0.77, 0.045, 0.27);
    for (let i = 0; i < 3; i++) box(metal, 0.067, 0.785, 0.04 + i * 0.068, 0.713, 0.008, 0.036);
    oval(dark, 0.68, 0.76, 0.113, 0.081, 0.047, 0.12);
    seat(0.31, 0.918, digital ? rust : metal, 0, true);
    plant(1.822, -0.501, 0.523, 0.73);
    if (digital) {
      cylinder(dark, -1.14, 0.764, 0.134, 0.213, 0.067);
      cylinder(metal, -1.14, 0.97, 0.134, 0.034, 0.36);
      ring(rust, -1.14, 1.3, 0.134, 0.188, 1.19);
      oval(dark, -1.14, 1.409, 0.134, 0.123, 0.242, 0.132);
      cylinder(metal, -1.14, 1.385, 0.134, 0.132, 0.052);
    } else {
      bookStack(-1.267, 0.73, 0.047, 2);
      panel(0.486, 1.953, 2.93, 0.55, dark, (x, y, z) => {
        for (let i = 0; i < 3; i++) signal(x + (i - 1) * 0.87, y, z, 0.88, [0x77dcb6,0xffb86a,0x77dcb6][i]);
      });
    }
  }
  function cabinets(x, z, width) {
    box(metal, x, 0.355, z, width - 0.18, 0.71, 0.86);
    for (let i = 0; i < 4; i++) {
      const center = x + (i - 1.5) * (width - 0.14) / 4;
      box(white, center, 0.401, z, (width - 0.14) / 4 - 0.018, 0.658, 0.947);
      box(metal, center, 0.62, z + 0.502, 0.258, 0.028, 0.049);
    }
    box(ivory, x, 0.78, z, width, 0.102, 1.064);
  }
  function wetLab() {
    frame(-0.45, 3.95);
    cabinets(0, 0.328, 4.21);
    for (let layer = 0; layer < 2; layer++) {
      const y = 0.975 + layer * 0.628;
      box(white, -0.53, y, -1.1, 2.919, 0.078, 0.534);
      for (let i = 0; i < 6; i++) {
        const x = -1.729 + i * 0.481, h = i % 2 ? 0.26 : 0.34;
        cylinder([0xd0e0df, white, 0xccdfe8][i % 3], x, y + 0.04 + h / 2, -1.05, 0.128, h);
        cylinder(i % 3 ? blue : rust, x, y + h + 0.083, -1.05, 0.083, 0.086);
      }
    }
    box(metal, 1.378, 0.842, 0.421, 0.906, 0.027, 0.574);
    box(dark, 1.378, 0.862, 0.421, 0.789, 0.02, 0.463);
    stem(metal, [1.38, 0.83, 0.039], [1.38, 1.17, 0.039], 0.03);
    stem(metal, [1.38, 1.17, 0.039], [1.38, 1.17, 0.32], 0.03);
    box(blue, -0.042, 0.905, 0.486, 1.044, 0.124, 0.406);
    for (let i = 0; i < 6; i++) {
      cylinder(i % 2 ? rust : 0xf0bb64, -0.451 + i * 0.162, 1.011, 0.405, 0.059, 0.167);
    }
    box(dark, -1.269, 0.874, 0.331, 0.886, 0.081, 0.369);
    box(dark, -1.269, 1.074, 0.216, 0.086, 0.48, 0.086);
    box(dark, -1.269, 1.314, 0.295, 0.897, 0.059, 0.202);
    for (let i = 0; i < 4; i++) {
      const x = -1.599 + i * 0.217;
      stem(white, [x, 1.005, 0.559], [x, 1.543, 0.281], 0.039);
      stem(blue, [x, 1.316, 0.402], [x, 1.536, 0.287], 0.067);
    }
  }
  function microscopy() {
    frame(-0.48, 3.89);
    cabinets(-0.31, 0.122, 3.862);
    monitor(0.736, 0.831, -0.122, 1.404, 'tracts');
    box(metal, 0.746, 0.852, 0.402, 0.699, 0.047, 0.187);
    seat(1.293, 1.06, metal, 0, true);
    // Broad base, raked stand, stage and paired eyepieces create the microscope silhouette.
    box(white, -0.977, 0.915, 0.115, 1.018, 0.162, 0.761);
    box(dark, -0.98, 0.845, 0.12, 0.975, 0.036, 0.754);
    stem(white, [-1.217, 1, -0.024], [-1.388, 1.664, -0.035], 0.141);
    stem(white, [-1.388, 1.664, -0.035], [-0.875, 1.793, 0.109], 0.13);
    stem(dark, [-1.31, 1.253, 0.075], [-1.31, 1.253, 0.264], 0.122);
    box(dark, -0.906, 1.243, 0.132, 0.712, 0.084, 0.486);
    cylinder(0xffda91, -0.83, 1.043, 0.13, 0.185, 0.079);
    cylinder(metal, -0.849, 1.623, 0.12, 0.179, 0.119);
    for (const dx of [-0.14, 0, 0.14]) stem(dark, [-0.85 + dx, 1.567, 0.12], [-0.85 + 1.45 * dx, 1.398, 0.132], 0.054);
    cylinder(white, -0.851, 1.793, 0.124, 0.195, 0.232);
    for (const x of [-0.962, -0.745]) {
      stem(metal, [x, 1.855, 0.174], [x, 2.092, 0.364], 0.082);
      stem(dark, [x, 2.08, 0.355], [x, 2.198, 0.449], 0.098);
    }
  }
  function electronics() {
    frame(0.51, 3.74);
    table(0.32, 0.036, 3.97, 1.43, 0.746, birch, metal);
    seat(0.497, 1.147, blue, 0, true);
    box(ivory, -0.594, 1.216, -0.132, 1.751, 0.942, 0.801);
    box(dark, -0.825, 1.225, 0.286, 1.07, 0.74, 0.052);
    signal(-0.829, 1.218, 0.327, 0.979, 0x97ec86);
    for (let i = 0; i < 3; i++) {
      cylinder([blue, rust, metal][i], -0.042, 1.49 - i * 0.27, 0.313, 0.092, 0.098).rotation.x = Math.PI / 2;
    }
    box(0x34755d, 1.118, 0.79, 0.22, 1.335, 0.095, 0.791);
    box(dark, 1.01, 0.865, 0.227, 0.43, 0.094, 0.301);
    for (let i = 0; i < 5; i++) {
      box(0xd6b46d, 0.85 + i * 0.083, 0.84, 0.242, 0.04, 0.037, 0.55);
      cylinder(i % 2 ? blue : 0xf3b344, 1.516, 0.903, 0.012 + i * 0.115, 0.047, 0.153);
    }
    for (const s of [-1, 1]) line(s === 1 ? rust : dark, [[0.15, 0.9, 0.29], [0.29, 1.093, 0.447], [0.53, 1.085, 0.35 + s * 0.11], [0.773, 0.833, 0.263 + s * 0.11]], 0.021);
    panel(0.57, 1.668, 2.83, 1.128, 0x285455, (x, y, z) => {
      for (const i of [-1, 0, 1]) {
        line(white, [[x - 1.2, y + i * 0.28, z], [x + i * 0.422, y + i * 0.28, z], [x + i * 0.422 + 0.21, y + i * 0.28 + 0.154, z], [x + 1.2, y + i * 0.28 + 0.154, z]]);
        ring(0xf8c45a, x + i * 0.422, y + i * 0.28, z + 0.02, 0.081);
      }
    });
  }
  function scienceClass() {
    frame(-0.49, 3.801);
    panel(-0.48, 1.53, 3.044, 1.2, 0x295651, (x, y, z) => {
      for (const angle of [0,1.047,-1.047]) ring(white, x - 0.673, y, z, 0.487, 0.375).rotation.z = angle;
      oval(0xf5c979, x - 0.673, y, z + 0.015, 0.098, 0.098, 0.028);
      signal(x + 0.608, y, z, 1.18, white);
      for (const s of [-1, 1]) box(white, x + 0.621, y + s * 0.31, z, 0.918, 0.033, 0.019);
    });
    table(-0.219, -0.22, 3.318, 0.877, 0.755, oak);
    bookStack(-1.414, 0.755, -0.1, 3);
    for (let i = 0; i < 3; i++) {
      table(-1.405 + i * 1.431, 0.886, 1.038, 0.53, 0.629, birch);
      seat(-1.405 + i * 1.431, 1.35, rust);
    }
    const spheres = [[0.3,1.334,-0.177], [-0.219,1.054,-0.21], [0.849,1.052,-0.229], [0.322,1.777,-0.205]];
    for (const [i,p] of spheres.entries()) {
      if (i) stem(metal, spheres[0], p, 0.042);
      oval([blue, white, rust, white][i], ...p, 0.18, 0.18, 0.18);
    }
    cylinder(metal, 0.3, 0.954, -0.177, 0.051, 0.391);
  }
  function printer() {
    frame(0.483, 3.743);
    table(0.177, 0.055, 3.829, 1.461, 0.748, oak);
    box(dark, 0.473, 0.854, 0.081, 1.726, 0.212, 1.211);
    for (const s of [-1, 1]) {
      box(metal, 0.473 + s * 0.799, 1.578, 0.003, 0.098, 1.348, 0.167);
      box(rust, 0.473 + s * 0.799, 1.578, 0.096, 0.083, 0.251, 0.086);
    }
    box(dark, 0.473, 2.211, 0.003, 1.735, 0.096, 0.192);
    box(metal, 0.473, 1.598, 0.084, 1.668, 0.054, 0.062);
    box(rust, 0.507, 1.569, 0.158, 0.292, 0.232, 0.224);
    cylinder(dark, 0.507, 1.399, 0.158, 0.072, 0.129, 0.32);
    box(white, 0.473, 0.981, 0.147, 1.243, 0.061, 0.885);
    for (let i = 0; i < 6; i++) cylinder(0x389d9e, 0.475, 1.035 + 0.054 * i, 0.136, 0.281 - i * 0.028, 0.056);
    cylinder(blue, -1.056, 1.067, 0.054, 0.273, 0.416).rotation.x = Math.PI / 2;
    for (const z of [-0.172, 0.279]) {
      cylinder(metal, -1.056, 1.067, z, 0.325, 0.045).rotation.x = Math.PI / 2;
    }
    cylinder(white, -1.056, 1.067, 0.308, 0.095, 0.021).rotation.x = Math.PI / 2;
    bookStack(1.692, 0.748, 0.281, 3);
  }
  function microfluidics() {
    frame(-0.475, 3.825);
    cabinets(-0.093, 0.201, 4.241);
    panel(-0.506, 1.539, 2.968, 1.212, 0x254852, (x,y,z) => {
      for (const s of [-1,1]) {
        const c = s < 0 ? 0xf59c6b : 0x83dbdc;
        line(c, [[x-1.14,y+0.346*s,z],[x-0.568,y+0.346*s,z],[x-0.234,y,z]], 0.047);
        oval(c,x-1.14,y+0.346*s,z,0.11,0.11,0.022);
      }
      line(white, [[x-0.234,y,z], [x+0.177,y,z],[x+0.177,y+0.312,z],[x+0.523,y+0.312,z],[x+0.523,y-0.312,z],[x+0.899,y-0.312,z],[x+0.899,y,z],[x+1.181,y,z]], 0.042);
    });
    box(metal, 0.1, 0.927, 0.21, 1.938, 0.19, 0.86);
    box(0xbbdede, 0.1, 1.022, 0.21, 1.775, 0.084, 0.758);
    for (const s of [-1,1]) {
      const c = s < 0 ? 0xee8251 : 0x358fbb;
      cylinder(white, s*1.481, 1.159, 0.132, 0.236, 0.659);
      cylinder(c, s*1.481, 1.431, 0.132, 0.248, 0.159);
      line(c, [[s*1.481,1.494,0.132], [s*1.25,1.739,0.132], [s*0.638,1.577,0.191], [s*0.494,1.068,0.251], [0,1.068,0.251]], 0.031);
    }
  }
  function scanner() {
    frame(-0.48, 3.813);
    box(ivory,-0.533,0.312,-0.431,2.25,0.622,1.201);
    const disc = (c, r, z, d) => { cylinder(c, -0.533, 1.146, z, r, d).rotation.x = Math.PI / 2; };
    disc(white,1.156,-0.448,1.328);
    disc(0x7baeb4,0.84,0.254,0.105);
    disc(ivory,0.751,0.322,0.064);
    disc(dark,0.607,0.381,0.073);
    box(white, -0.533, 0.417, 0.908, 0.735, 0.832, 1.143);
    box(blue, -0.533, 0.846, 0.909, 0.804, 0.105, 1.314);
    box(white, -0.533, 0.947, 0.91, 0.91, 0.109, 1.48);
    box(0xa6cdcf,-0.533,1.039,0.891,0.805,0.094,1.462);
    table(1.543, 0.219, 1.35, 0.891, 0.741, white);
    monitor(1.531, 0.741, 0.148, 1.112, 'maps');
  }
  function recording() {
    frame(-0.485, 3.806);
    cabinets(-0.093, 0.047, 4.311);
    cylinder(metal, -0.832, 0.978, 0.107, 0.909, 0.293);
    cylinder(white, -0.832, 1.127, 0.107, 0.832, 0.04);
    cylinder(0xcbe1ce, -0.832, 1.149, 0.107, 0.758, 0.018);
    ring(blue, -0.83, 1.164, 0.107, 0.235).rotation.x = Math.PI / 2;
    for (const s of [-1, 1]) cylinder(dark, -0.829 + s * 0.964, 1.515, -0.217, 0.043, 1.37);
    box(metal, -0.829, 2.184, -0.217, 2.025, 0.086, 0.081);
    box(dark, -0.829, 2.073, -0.061, 0.388, 0.213, 0.492);
    cylinder(metal, -0.829, 1.867, 0.048, 0.109, 0.257);
    monitor(1.139, 0.831, -0.045, 1.421, 'signal');
  }
  function wearable() {
    frame(-.45,3.85);
    table(0,.08,4.24,1.4,.78,oak,walnut);
    lamp(-1.78,-.18,.78);
    panel(-.45,1.73,2.98,1.03,white,(x,y,z)=>{
      line(sage,[[x-1.15,y,z],[x-.66,y+.32,z],[x-.11,y,z],[x-.66,y-.32,z],[x-1.15,y,z]],.035);
      oval(dark,x-.66,y,z,.14,.14,.03);
      for(let i=0;i<4;i++) box([sage,rust,blue,birch][i],x+.27+i%2*.45,y+.19-Math.floor(i/2)*.4,z,.39,.34,.03);
    });
    // Oversized wearable and a companion display on the workbench.
    const x=-.56;
    cylinder(metal,x,.82,.04,.53,.08);
    cylinder(birch,x,1.16,.04,.36,.61,.82);
    oval(ivory,x,1.55,.04,.48,.59,.45);
    for(const s of [-1,1]) {
      ring(dark,x+s*.24,1.63,.46,.214,.82);
      box(metal,x+s*.45,1.63,.21,.04,.07,.52);
      oval(blue,x+s*.24,1.63,.45,.087,.08,.07);
    }
    box(dark,x,1.63,.47,.12,.042,.038);
    monitor(1.01,.78,-.16,1.32,'symbols');
    for(let i=0;i<3;i++) box([lime,rust,blue][i],.65+i*.36,1.37,-.08,.29,.31,.024);
    box(dark,1.01,.813,.51,.83,.061,.34);
  }

  function imaging() {
    frame(.46,3.73);
    panel(.45,1.702,3.18,1.31,dark,(x,y,z)=>{
      for(const i of [-1,0,1]) brain(x+i,y,z+.033,1.05,false);
    });
    table(-.28,.22,3.98,1.17,.745,birch);
    monitor(-1.14,.745,0,1.39,'maps');
    monitor(.35,.745,0,1.39,'signal');
    box(dark,-.47,.78,.55,.89,.062,.29);
    seat(-.54,1.16,blue,0,true);
    bookStack(1.41,.745,.34,2);
    plant(2.02,.32,.9);
  }

  function posture() {
    frame(-.49,3.8);
    panel(-.49,1.8,2.83,.91,white,(x,y,z)=>{
      for(let i=0;i<9;i++) box(i<6?sage:rust,x+(i-4)*.27,y,.0+z,.19,.32+.2*Math.sin(i),.04);
    });
    const x=-.98;
    for (const s of [-1,1]) {
      for(const t of [-1,1]) box(metal,x+s*.57,.4,.28+t*.52,.09,.8,.09);
      box(walnut,x+s*.66,1.06,.29,.12,.085,1.2);
      box(metal,x+s*.66,.84,.76,.07,.46,.07);
    }
    box(dark,x,.7,.29,1.37,.14,1.24);
    box(blue,x,1.315,-.27,1.28,1.31,.22).rotation.x=-.1;
    for(let i=0;i<16;i++) box([sage,sage,sage,rust][i%4],x+(i%4-1.5)*.304,.832,.31+(Math.floor(i/4)-1.5)*.274,.293,.116,.264);
    table(1.07,.04,1.99,1.23,.79,birch);
    monitor(1.12,.79,-.157,1.54,'signal');
    cylinder(metal,.51,.888,.43,.138,.18);
    oval(0xff7752,.51,1.02,.43,.129,.116,.129);
    bookStack(1.61,.79,.47,2);
  }

  function kiosk() {
    // The three forecourt stops sit beside the path, facing the visitor.
    if(index===3) {
      box(walnut,0,.08,0,1.32,.16,.89);
      box(oak,0,.575,0,.72,1.03,.54);
      box(walnut,0,1.11,0,1.59,.126,.97).rotation.x=.3;
      for(const side of [-1,1]){
        box(white,side*.312,1.206,.021,.606,.095,.76).rotation.x=.3;
        for(let k=0;k<5;k++) box(k?metal:sage,side*.31,1.273-k*.035,-.208+k*.11,.41,.015,.023).rotation.x=.3;
      }
    } else if(index===4) {
      cylinder(dark,0,.083,0,.46,.16);
      cylinder(metal,0,.621,0,.104,1.18);
      box(rust,0,1.32,0,1.03,.89,.81);
      box(walnut,0,1.791,0,1.145,.094,.92);
      box(dark,0,1.479,.41,.77,.086,.028);
      box(white,0,1.25,.419,.49,.255,.024);
      line(rust,[[-.24,1.37,.436],[0,1.228,.436],[.24,1.37,.436]],.015);
    } else {
      box(walnut,0,.7,0,1.72,1.4,.62);
      for(const y of [.11,.73]){
        for(let i=0;i<10;i++){
          const h=.29+((i*7)%4)*.06;
          box(books[(i+(y<.5?3:0))%books.length],(i-4.5)*.148,y+h/2,.152,.127,h,.426);
        }
        box(oak,0,y-.04,.043,1.72,.086,.697);
      }
      box(birch,0,1.42,0,1.82,.1,.76);
      plant(.494,0,.56,1.47);
      bookStack(-.399,1.47,.02,2);
    }
  }

  const stations = {
    hub: [null,null,null,kiosk,kiosk,kiosk],
    education: [classroom,lectureHall,electronics,scienceClass,printer,honours],
    research: [wetLab,workstation,microscopy,microfluidics,scanner,recording],
    projects: [wearable,() => workstation(true),imaging,posture]
  };
  stations[id][index]();
  return room;
}
