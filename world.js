import * as T from './vendor/three.module.js';
import {building} from './buildings.js';
import {station} from './stations.js';
import {tree,bed,lamp,bench} from './garden.js';
import {layout,mapPaths,mod4} from './routes.js';

const stone=0xeee2d2, edge=0xd3bfaa, trim=0xfff6e7, pathColor=0x508465;
const cube=new T.BoxGeometry();
const circle=new T.CylinderGeometry(1,1,1,48);

function add(parent,obj,x,y,z,angle=0) {
  obj.position.set(x,y,z);
  obj.rotation.y=angle;
  parent.add(obj);
  return obj;
}
function block(parent,color,x,y,z,w,h,d,shape=cube) {
  const m=new T.Mesh(shape,new T.MeshStandardMaterial({color,roughness:.88}));
  m.scale.set(w,h,d);
  return add(parent,m,x,y,z);
}

// Bake the many little architectural primitives into just a few vertex-coloured
// meshes per room. Keep illuminated accents and glazing in separate passes.
function batch(root) {
  const result=new T.Group(), batches=new Map();
  root.updateMatrixWorld(true);
  const v=new T.Vector3(), nm=new T.Matrix3();
  root.traverse(obj=>{
    if (!obj.isMesh) return;
    const {geometry:g, material:m}=obj;
    const key=obj.userData.backWall?'wall':m.transparent?'glass':m.emissive.getHex()?'light':'stone';
    if(!batches.has(key)) batches.set(key,{material:m,positions:[],normals:[],colors:[],indices:[]});
    const {positions,normals,colors,indices}=batches.get(key);
    const {position,normal}=g.attributes;
    const offset=positions.length/3;
    nm.getNormalMatrix(obj.matrixWorld);
    for(let i=0;i<position.count;i++) {
      v.fromBufferAttribute(position,i).applyMatrix4(obj.matrixWorld);
      positions.push(v.x,v.y,v.z);
      v.fromBufferAttribute(normal,i).applyMatrix3(nm).normalize();
      normals.push(v.x,v.y,v.z);
      colors.push(m.color.r,m.color.g,m.color.b);
    }
    if(g.index) for(const i of g.index.array) indices.push(i+offset);
    else for(let i=0;i<position.count;i++) indices.push(offset+i);
  });
  for(const [type,b] of batches) {
    const geo=new T.BufferGeometry();
    for(const [name,array] of [['position',b.positions],['normal',b.normals],['color',b.colors]]) {
      geo.setAttribute(name,new T.Float32BufferAttribute(array,3));
    }
    geo.setIndex(b.indices);
    const material=b.material.clone();
    material.vertexColors=true;
    material.color.set(0xffffff);
    const mesh=new T.Mesh(geo,material);
    mesh.name=type;
    mesh.castShadow=mesh.receiveShadow=type!=='glass';
    result.add(mesh);
  }
  return result;
}

function terrace(root,x,y,z,w,d) {
  block(root,edge,x,y-.33,z,w-.15,.36,d-.15);
  block(root,stone,x,y-.133,z,w,.26,d);
  const nx=Math.ceil(w/1.07),nz=Math.ceil(d/1.07);
  for(let i=0;i<nx;i++) for(let j=0;j<nz;j++) {
    block(root,(i+j)%3===0?0xf4e9da:0xf8eddf,x-w/2+(i+.5)*w/nx,y-.02,z-d/2+(j+.5)*d/nz,w/nx-.016,.04,d/nz-.016);
  }
}

function walkway(root,from,to) {
  const [x,y,z]=from;
  const dx=to[0]-x,dz=to[2]-z,h=to[1]-y;
  const len=Math.hypot(dx,dz);
  const g=add(root,new T.Group(),x,y,z,Math.atan2(dx,dz));
  const steps=h?Math.ceil(h/.16):1;
  for(let n=1;n<=steps;n++){
    const top=n*h/steps, center=(n-.5)*len/steps, depth=len/steps;
    const t=h ? .36 : .27;
    block(g,stone,0,top-t/2-.008,center,1.52,t,depth+.002);
    block(g,trim,0,top-.03,center,1.56,.085,depth);
    block(g,pathColor,0,top+.024,center,.53,.028,depth+.002);
    if(h) block(g,0x678f76,0,top-h/steps/2+.01,center-depth/2-.004,.53,h/steps+.042,.012);
  }
}

function seam(root,p,q,direction,turn) {
  const ends=[];
  const material=new T.MeshStandardMaterial({color:0xffb45c,emissive:0xc26717,emissiveIntensity:.4});
  for(const [pos,sign] of [[p,-1],[q,1]]) {
    const part=add(root,new T.Group(),...pos,direction);
    const cap=new T.Mesh(cube,material);
    cap.scale.set(1.54,.092,.14);
    add(part,cap,0,.026,.065*sign);
    for(const side of [-1,1]) {
      const inset=new T.Mesh(cube,material);
      inset.scale.set(.085,.065,.38);
      add(part,inset,.72*side,.025,.19*sign);
    }
    ends.push(part);
  }
  // At a higher pitch the original perspective join has visible depth.
  // Fill it with real treads that exist only at the matching quarter turn.
  const steps=new T.Group();
  walkway(steps,p,q);
  const bridge=batch(steps);
  bridge.visible=false;
  bridge.traverse(part=>{part.castShadow=false});
  root.add(bridge);
  return {turn,material,ends,bridge};
}

export function markEdges(world,turn,crossing=null) {
  for(const seam of world.seams) {
    const open=seam.turn===mod4(turn) || seam.turn===crossing;
    seam.bridge.visible=open;
    seam.material.color.setHex(open?0x92ebb0:0xffad44);
    seam.material.emissive.setHex(open?0x23ad55:0xd44f00);
  }
}

function plaza(root,hub) {
  const size=hub?2.84:2.65;
  block(root,edge,0,-.335,3,size-.12,.36,size-.12,circle);
  block(root,stone,0,-.144,3,size,.267,size,circle);
  block(root,trim,0,-.035,3,size-.13,.07,size-.13,circle);
  for(const side of [-1,1]) {
    if(hub) {
      add(root,bench(),side*1.48,0,4.34,Math.PI+side*.67);
      add(root,bed(1.72,side+2),side*1.79,0,4.65,side*.74);
      add(root,lamp(),side*.64,0,4.94);
    } else {
      add(root,bench(),side*1.34,0,4.36,Math.PI+side*.68);
      block(root,0xb3875b,side*.5,.015,5.1,.82,.04,.09);
    }
    add(root,hub?tree(side+5):bed(1.12,side+1),side*1.65,0,1.81,side*.37);
  }
  block(root,0x4f8062,0,.038,3,.85,.025,.85,circle);
  block(root,0xe4ecda,0,.056,3,.73,.016,.73,circle);
  block(root,0x8db099,0,.066,3,.67,.014,.67,circle);
}

// The three interiors share a cutaway construction. Daylight comes through
// full-height windows on one side, leaving the arrival pad and path open.
function studioFrame(room,id,side) {
  const wall=side===1?1:-1;
  const frameColor=id==='research'?0xb8c7c2:id==='projects'?0x886849:0xa3917e;
  const glass=new T.MeshStandardMaterial({color:0x92c1ca,transparent:true,opacity:.21,depthWrite:false});
  const windowX=wall*2.77;
  for(const z of [-1.51,1.47]) block(room,stone,windowX,1.31,z,.24,2.62,.22);
  block(room,trim,windowX,2.54,0,.29,.19,3.24);
  const pane=block(room,0xffffff,windowX,1.2,0,.024,2.4,2.84);
  pane.material=glass;
  for(const z of [-.51,.51]) block(room,frameColor,windowX,1.2,z,.063,2.4,.055);
  for(const y of [.35,1.82]) block(room,frameColor,windowX,y,0,.065,.045,2.83);
  if(id==='projects') {
    for(let i=0;i<6;i++) block(room,frameColor,i-2.5,2.56,-.98,.06,.065,1.18);
    const skylight=block(room,0xffffff,0,2.545,-.98,5.14,.02,1.17);
    skylight.material=glass;
    block(room,trim,0,2.55,-.41,5.25,.12,.12);
  }
  for (const s of [-1,1]) {
    const x=s*1.91;
    const rail=block(room,0xffffff,x,.32,2.75,2.17,.61,.04);
    rail.material=glass;
    block(room,frameColor,x,.645,2.75,2.22,.045,.064);
    for(const dx of [-1.07,1.07]) block(room,frameColor,x+dx,.32,2.75,.045,.65,.055);
  }
}

export function makeWorld(id) {
  const hub=id==='hub', paths=layout(id), map=mapPaths(paths);
  const scene=new T.Group(), base=new T.Group(), rooms=[], seams=[];
  plaza(base,hub);
  for (const {from,to,turn,before} of map.segments) {
    if(turn===undefined) walkway(base,from,to);
    else seams.push(seam(scene,from,to,Math.atan2(from[0]-before[0],from[2]-before[2]),turn));
  }
  for (const [index,branch] of paths.entries()) {
    const [x,y,z]=branch.at(-1).p;
    if(hub && index>=3) {
      const angle=index===5?Math.PI:0;
      const model=add(scene,batch(station(id,index)),x,y,z-Math.cos(angle)*1.05,angle);
      const plinth=new T.Group();
      terrace(plinth,0,0,-.57,3.19,2.82);
      block(plinth,0x63856a,0,.039,.06,.49,.053,.49,circle);
      add(plinth,bed(.97,index),index===3?-1.19:1.19,0,-.8,Math.PI/2);
      const floorModel=add(scene,batch(plinth),x,y,z,angle);
      rooms.push({index,model,floorModel,angle,small:true,
        anchor:new T.Vector3(x,y+2.22,model.position.z),floor:new T.Vector3(x,y,z)});
      continue;
    }
    const side=Math.abs(x)>4?Math.sign(x):0;
    const angle=-side*.16;
    const dest=hub?building(['education','research','projects'][index]):station(id,index);
    if(!hub) studioFrame(dest,id,side);
    const model=batch(dest);
    add(scene,model,x-Math.sin(angle)*2.29,y,z-Math.cos(angle)*2.29,angle);
    const platform=new T.Group();
    terrace(platform,0,0,-1.87,6.85,5.2);
    block(platform,0x50765e,0,.044,0,.59,.04,.59,circle);
    block(platform,0xd0e0b4,0,.067,0,.49,.015,.49,circle);
    for(const s of [-1,1]) {
      if(!hub) {
        add(platform,bed(1.21,index+s+4),s*2.31,0,.02);
        continue;
      }
      add(platform,bed(1.63,index+s+5),s*2.02,0,.29);
      add(platform,lamp(),s*.91,0,.32);
      add(platform,tree(3+index+s),s*2.91,0,-.99);

    }
    // A courtyard and shallow gardens tie each entry to its platform.
    if(side) {
      const corner=branch.at(-2).p;
      terrace(base,x,y,(corner[2]+z+.8)/2,3.95,corner[2]-z+1.68);
      add(base,bed(2,index+4),x+side*1.62,y,corner[2]-.58,Math.PI/2);
      if(hub) add(base,bench(),x,y,corner[2]+.78,Math.PI);
    }
    const floorModel=add(scene,batch(platform),x,y,z,angle);
    rooms.push({model,floorModel,anchor:new T.Vector3(model.position.x,y+(hub?4.85:3.42),model.position.z),
      floor:new T.Vector3(x,y,z),angle,index});
  }
  const pathsModel=batch(base);
  scene.add(pathsModel);
  return {scene,map,rooms,seams,pathsModel};
}
