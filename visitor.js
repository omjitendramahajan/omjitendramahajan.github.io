import * as THREE from './vendor/three.module.js';

// Batch the coloured details into a single mesh per joint. Only joints move.
function sculpt(joint, material, draw) {
  const positions = [], normals = [], colors = [], indices = [];
  function add(shape, color, x, y, z, tilt = 0) {
    const rgb = new THREE.Color(color);
    shape.rotateZ(tilt).translate(x, y, z);
    const start = positions.length / 3;
    const {position, normal} = shape.attributes;
    positions.push(...position.array);
    normals.push(...normal.array);
    for (let i = 0; i < position.count; i++) colors.push(rgb.r, rgb.g, rgb.b);
    for (const index of shape.index.array) indices.push(start + index);
    shape.dispose();
  }
  function oval(color, x, y, z, rx, ry, rz, tilt, arc = Math.PI) {
    const shape = new THREE.SphereGeometry(1, 16, 10, 0, Math.PI * 2, 0, arc);
    add(shape.scale(rx, ry, rz), color, x, y, z, tilt);
  }
  function block(color, x, y, z, w, h, d, radius, tilt) {
    const shape = new THREE.BoxGeometry(w, h, d, 4, 4, 4);
    const {position, normal} = shape.attributes;
    const point = new THREE.Vector3(), core = new THREE.Vector3();
    const hi = new THREE.Vector3(w/2 - radius, h/2 - radius, d/2 - radius);
    const lo = hi.clone().negate();
    for (let i = 0; i < position.count; i++) {
      point.fromBufferAttribute(position, i);
      core.copy(point).clamp(lo, hi);
      point.sub(core).normalize();
      normal.setXYZ(i, point.x, point.y, point.z);
      point.multiplyScalar(radius).add(core);
      position.setXYZ(i, point.x, point.y, point.z);
    }
    add(shape, color, x, y, z, tilt);
  }
  draw(oval, block);
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
  geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  geometry.setIndex(indices);
  const mesh = new THREE.Mesh(geometry, material);
  mesh.castShadow = true;
  joint.add(mesh);
}

function joint(parent, x, y, z) {
  const pivot = new THREE.Group();
  pivot.position.set(x, y, z);
  parent.add(pivot);
  return pivot;
}

export function createVisitor() {
  const group = new THREE.Group();
  group.name = 'Visitor';
  const material = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .83 });
  const skin = 0xc78454, hair = 0x302124, ink = 0x221921, linen = 0xfff2d9;
  const pants = 0x293144, shoe = 0xfffbf0, leather = 0x964521, orange = 0xe47626;
  const hips = joint(group, 0, .539, 0);
  const torso = joint(hips, 0, 0, 0);
  const head = joint(torso, 0, .568, .015);

  sculpt(torso, material, (oval, block) => {
    block(pants, 0,.017,0, .32,.14,.216,.057);
    block(linen, 0,.19,0, .36,.38,.27,.08);
    oval(skin, 0,.383,0, .089,.078,.085);
    oval(0xe1d3b7, 0,.373,.01, .118,.028,.105);
    // Padded pack, front pocket, flap and small sewn-on patch.
    block(leather, 0,.204,-.163, .324,.348,.136,.063);
    block(orange, 0,.21,-.192, .31,.341,.151,.065);
    block(0xee933d, 0,.15,-.264, .25,.138,.056,.027);
    block(leather, 0,.201,-.292, .208,.013,.009,.004);
    block(0xf8a94e, 0,.298,-.254, .29,.104,.05,.024);
    block(linen, 0,.289,-.281, .069,.033,.007,.003);
    for (const s of [-1, 1]) {
      block(orange, s*.132,.261,.123, .042,.241,.043,.018,-s*.08);
      block(orange, s*.135,.373,.002, .045,.043,.277,.021);
      block(leather, s*.139,.197,.144, .047,.035,.014,.007);
    }
  });
  sculpt(head, material, (oval) => {
    oval(skin, 0,0,.008, .206,.201,.191);
    for (const s of [-1, 1]) {
      oval(skin, s*.199,-.014,0, .038,.047,.029);
      oval(ink, s*.077,-.015,.186, .015,.024,.011);
      oval(shoe, s*.077-.003,-.009,.197, .004,.005,.003);
      oval(0xac593e, s*.113,-.056,.163, .023,.009,.006);
    }
    oval(0x874730, 0,-.08,.182, .025,.006,.004);
    oval(hair, 0,.025,-.016, .221,.212,.214, 0, 1.65);
    oval(hair, 0,.018,-.071, .212,.192,.163);
    oval(0x3b2927, -.069,.133,.116, .154,.075,.087,.36);
    oval(hair, .127,.119,.108, .105,.069,.081,-.64);
    oval(leather, 0,.118,-.176, .094,.059,.067);
    oval(hair, 0,.135,-.217, .115,.096,.105);
  });

  const limbs = [-1, 1].map(side => {
    const thigh = joint(hips, side*.087, 0, 0);
    const shin = joint(thigh, 0, -.22, 0);
    const foot = joint(shin, 0, -.22, 0);
    const arm = joint(torso, side*.206, .312, 0);
    const elbow = joint(arm, 0, -.176, 0);
    sculpt(thigh, material, (_, block) => {
      block(pants, 0,-.104,0, .148,.302,.172,.071);
    });
    sculpt(shin, material, (_, block) => {
      block(pants, 0,-.08,0, .13,.285,.149,.061);
      block(0x3d475b, 0,-.177,0, .135,.041,.15,.018);
      block(linen, 0,-.216,0, .11,.06,.123,.02);
    });
    sculpt(foot, material, (_, block) => {
      block(shoe, 0,-.047,.039, .144,.09,.245,.043);
      block(0xdccdaf, 0,-.082,.039, .148,.034,.252,.016);
      block(0xb06639, side*.071,-.041,.018, .009,.023,.089,.004);
    });
    sculpt(arm, material, (_, block) => {
      block(linen, 0,-.078,0, .128,.275,.151,.062);
    });
    sculpt(elbow, material, (oval, block) => {
      block(linen, 0,-.059,0, .115,.219,.134,.055);
      block(0xe3d6bd, 0,-.148,0, .113,.04,.118,.019);
      oval(skin, 0,-.194,0, .051,.068,.055);
    });
    return { side, thigh, shin, foot, arm, elbow };
  });

  let previous, stride = 0, phase = 0;
  function update(elapsedSeconds, isWalking) {
    const dt = Math.max(0, Math.min(.1, elapsedSeconds - (previous ?? elapsedSeconds)));
    previous = elapsedSeconds;
    stride = THREE.MathUtils.damp(stride, isWalking ? 1 : 0, 18, dt);
    phase += dt * 11.8 * stride;
    const step = Math.sin(phase) * stride;
    const breath = Math.sin(elapsedSeconds * 2.6) * (1 - stride);
    hips.position.y = .539 - .044 * step * step;
    torso.position.y = .006 * breath;
    torso.rotation.y = -.094 * step;
    head.rotation.y = .05 * step + .053 * breath;
    head.rotation.x = .027 * breath;
    for (const {side, thigh, shin, foot, arm, elbow} of limbs) {
      // Solve the two leg segments to keep the supporting sole on the floor.
      const reach = side * step * .19;
      const lift = Math.max(0, side * Math.cos(phase)) * .085 * stride;
      const drop = hips.position.y - .099 - lift;
      const bend = Math.acos(Math.min(1, Math.hypot(reach, drop) / .44));
      thigh.rotation.x = -Math.atan2(reach, drop) - bend;
      shin.rotation.x = 2 * bend;
      foot.rotation.x = -thigh.rotation.x - shin.rotation.x;
      arm.rotation.x = .09 + side * step * .54;
      arm.rotation.z = side * (.12 + .018 * breath);
      elbow.rotation.x = -.19 - .28 * stride;
    }
  }
  update(0, false);
  return { group, update };
}
