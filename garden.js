import * as THREE from './vendor/three.module.js';

const cube = new THREE.BoxGeometry();
const tuft = new THREE.IcosahedronGeometry(1, 0);
const leaf = new THREE.OctahedronGeometry(1);
const branch = new THREE.CylinderGeometry(0.69, 1, 1, 7);
const up = new THREE.Vector3(0, 1, 0);
const surface = new Map();
const stone = 0xe4d7c4, ivory = 0xf6e7d1, bronze = 0x655342;
const foliage = [0x536e3b, 0x6b8a42, 0x88a448, 0x9eb44b, 0xb7c45f];
const glow = new THREE.MeshStandardMaterial({ color: 0xffefc3, emissive: 0xffcc76, emissiveIntensity: 1.3 });

function add(group, geometry, color, x, y, z, w, h, d) {
  if (!color.isMaterial && !surface.has(color)) {
    surface.set(color, new THREE.MeshStandardMaterial({ color, roughness: 0.84 }));
  }
  const mesh = new THREE.Mesh(geometry, color.isMaterial ? color : surface.get(color));
  mesh.position.set(x, y, z);
  mesh.scale.set(w, h, d);
  mesh.castShadow = mesh.receiveShadow = true;
  group.add(mesh);
  return mesh;
}

// Keep the planting identical when returning to the hub.
function randomSequence(seed) {
  let state = (Math.floor(seed * 7919) ^ 0x906e7ba) >>> 0;
  return () => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

function planter(length, depth) {
  const group = new THREE.Group();
  add(group, cube, 0xa49279, 0, 0.027, 0, length-0.09, 0.054, depth-0.09);
  add(group, cube, stone, 0, 0.146, 0, length-0.015, 0.198, depth-0.015);
  add(group, cube, ivory, 0, 0.257, 0, length, 0.037, depth);
  add(group, cube, 0x524d2f, 0, 0.277, 0, length-0.112, 0.012, depth-0.112);
  return group;
}

export function tree(seed = 0) {
  const group = planter(0.94, 0.94);
  const rand = randomSequence(seed);
  const angle = rand()*Math.PI*2;
  const lean = (rand()-0.5)*0.13;
  function limb(start, end, radius) {
    const delta = end.clone().sub(start);
    const mid = start.clone().lerp(end, 0.5);
    const stem = add(group, branch, 0x795133, mid.x, mid.y, mid.z, radius, delta.length(), radius);
    stem.quaternion.setFromUnitVectors(up, delta.normalize());
  }
  const root = new THREE.Vector3(0, 0.27, 0);
  const fork = new THREE.Vector3(lean, 1.07, -0.057);
  const top = new THREE.Vector3(-lean, 1.59, 0.046);
  limb(root, fork, 0.099);
  limb(fork, top, 0.073);
  for (let i=0; i<10; i++) {
    const a = angle + i*2.4;
    const r = i<6 ? 0.48+rand()*0.062 : i<9 ? 0.3 : 0.056;
    const x = Math.sin(a)*r, z = Math.cos(a)*r;
    const y = (i<6 ? 1.69 : i<9 ? 1.94 : 2.16)+rand()*0.113;
    const base = i<6 ? fork : top;
    const bend = new THREE.Vector3(x*0.77, y-0.296, z*0.77);
    limb(base, bend, i<6 ? 0.048 : 0.034);
    limb(bend, new THREE.Vector3(x, y, z), 0.031);
    const shade = (i<6 ? 0 : 1)+Math.floor(rand()*2);
    add(group, tuft, foliage[shade], x, y, z, 0.33, 0.19, 0.318).rotation.y = a;
    for (let j=0; j<4; j++) {
      const b = a+j*Math.PI/2;
      const lx = x+Math.sin(b)*0.169, lz = z+Math.cos(b)*0.169;
      const ly = y+0.039+rand()*0.067;
      const lobes = add(group, tuft, foliage[shade+1+(j%2)], lx, ly, lz, 0.192, 0.108, 0.164);
      lobes.rotation.set(0.14, b, rand()*0.3-0.15);
    }
  }
  for (let i=0; i<10; i++) {
    const a = angle+i*0.628;
    const shrub = add(group, tuft, foliage[i%3], 0.283*Math.cos(a), 0.319, 0.283*Math.sin(a), 0.161, 0.075+rand()*0.061, 0.161);
    shrub.rotation.y = a;
  }
  return group;
}

export function bed(length = 2, seed = 0) {
  const group = planter(length, 0.55);
  const rand = randomSequence(seed);
  const count = Math.ceil(length*4.5);
  for (let i=0; i<count; i++) {
    const x = count === 1 ? 0 : (i/(count-1)-0.5)*Math.max(0, length-0.365);
    const z = (rand()-0.5)*0.092;
    const h = 0.083+rand()*0.084;
    const shade = Math.floor(rand()*3);
    add(group, tuft, foliage[shade], x, 0.31, z, 0.16, h, 0.206);
    for (let j=0; j<4; j++) {
      const a = j*Math.PI*0.5+rand()*0.79;
      const sprig = add(group, leaf, foliage[shade+1+j%2], x+Math.sin(a)*0.085, 0.344+h*0.24,
        z+Math.cos(a)*0.1, 0.059, h*0.94, 0.059);
      sprig.rotation.set(0.62*Math.cos(a), 0, -0.62*Math.sin(a));
    }
    if (i%3 !== 1) {
      for (let j=0; j<3; j++) {
        const a = j*2.09 + rand();
        const color = (i+j)%4 === 0 ? 0xf3b34b : 0xfff4da;
        add(group, tuft, color, x+Math.cos(a)*0.078, 0.319+h+rand()*0.036,
          z+Math.sin(a)*0.074, 0.042, 0.04, 0.042);
      }
    }
  }
  return group;
}

export function bench() {
  const group = new THREE.Group();
  for (const x of [-0.58, 0.58]) {
    add(group, cube, stone, x, 0.153, 0, 0.165, 0.306, 0.417);
    add(group, cube, bronze, x, 0.329, 0, 0.179, 0.053, 0.442);
    add(group, cube, bronze, x, 0.527, -0.192, 0.049, 0.431, 0.05).rotation.x = -0.122;
  }
  for (let i=0; i<4; i++) {
    add(group, cube, i%2 ? 0xcc8c52 : 0xd99d5d, 0, 0.39, i*0.116-0.174, 1.6, 0.07, 0.099);
  }
  for (let i=0; i<2; i++) {
    add(group, cube, i ? 0xd99d5d : 0xc98b4f, 0, 0.579+i*0.121, -0.155-i*0.015,
      1.6, 0.107, 0.054).rotation.x = -0.122;
  }
  return group;
}

export function lamp() {
  const group = new THREE.Group();
  add(group, cube, bronze, 0, 0.032, 0, 0.21, 0.064, 0.21);
  add(group, cube, 0x8f7756, 0, 0.292, 0, 0.16, 0.476, 0.16);
  add(group, cube, glow, 0, 0.63, 0, 0.149, 0.208, 0.149);
  add(group, cube, bronze, 0, 0.755, 0, 0.181, 0.05, 0.181);
  return group;
}
