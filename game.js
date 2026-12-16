import * as T from './vendor/three.module.js';
import {makeWorld,markEdges} from './world.js';
import {createVisitor} from './visitor.js';
import {yaw,slope,mod4,walkTo,directionEdge} from './routes.js';
import {placeLabels} from './labels.js';

const $=s=>document.querySelector(s);
const point=p=>new T.Vector3(...p);
const keys={arrowleft:[-1,0],a:[-1,0],arrowright:[1,0],d:[1,0],
  arrowup:[0,-1],w:[0,-1],arrowdown:[0,1],s:[0,1]};
const storageKey='portfolio-campus/visited-cv-v2';
function progress() {
  try {return new Set(JSON.parse(localStorage.getItem(storageKey)||'[]'))}
  catch {return new Set()}
}
function setup(container) {
  const renderer=new T.WebGLRenderer({antialias:true,alpha:true,powerPreference:'low-power'});
  renderer.setPixelRatio(Math.min(devicePixelRatio,2));
  renderer.shadowMap.enabled=true;
  renderer.shadowMap.type=T.PCFSoftShadowMap;
  renderer.shadowMap.autoUpdate=false;
  container.prepend(renderer.domElement);
  const scene=new T.Scene(),camera=new T.OrthographicCamera(-12,12,8,-8,.1,110);
  const sun=new T.DirectionalLight(0xffefd4,2.15);
  sun.position.set(-8,17,9);
  sun.castShadow=true;
  Object.assign(sun.shadow.camera,{left:-15,right:15,top:15,bottom:-15,near:.1,far:50});
  sun.shadow.mapSize.set(2048,2048);
  sun.shadow.normalBias=.024;
  sun.shadow.bias=-.00014;
  const fill=new T.DirectionalLight(0xfff9ed,.75);
  fill.position.set(7,5,-6);
  const sky=new T.HemisphereLight(0xfffcf6,0xf9e3c6,1.62);
  scene.add(sky,sun,fill);
  for(const light of [sky,sun,fill]) light.layers.enable(1);
  const ground=new T.Mesh(new T.PlaneGeometry(120,120),new T.ShadowMaterial({opacity:.115,color:0x493b30}));
  ground.rotation.x=-Math.PI/2;
  ground.position.y=-1.2;
  ground.receiveShadow=true;
  scene.add(ground);
  return {renderer,scene,camera};
}

// Include platform undersides and rooflines so the full map fits at any pitch.
function framePoints(world) {
  const pts=[];
  for(const room of world.rooms) {
    const {x,y,z}=room.floor;
    const dxs=room.small ? [-1.7,1.7] : [-3.8,3.8];
    const dzs=room.small ? [-2,2] : [-5.05,.95];
    for(const dx of dxs) for(const dz of dzs) {
      pts.push(new T.Vector3(x+dx,y-.45,z+dz));
    }
    const bounds=new T.Box3().setFromObject(room.model);
    room.bounds=bounds;
    for(const x of [bounds.min.x,bounds.max.x]) for(const z of [bounds.min.z,bounds.max.z]) {
      pts.push(new T.Vector3(x,bounds.max.y,z));
    }
    pts.push(room.anchor);
  }
  for (const x of [-2.85,2.85]) pts.push(new T.Vector3(x,-.5,5.85));
  for(const x of [-8.75,8.75]) pts.push(new T.Vector3(x,-.5,4.2));
  return pts;
}

export function createGame({sections,openItem,extras}) {
  const viewport=$('#scene'), labels=$('#markers'), hint=$('#hint');
  const tilt=$('#tilt');
  const {renderer,scene,camera}=setup(viewport);
  const visitor=createVisitor(), visited=progress(), cache=new Map();
  const ring=new T.Mesh(new T.RingGeometry(.41,.48,48),new T.MeshBasicMaterial({color:0xfffaf0,side:T.DoubleSide}));
  ring.rotation.x=-Math.PI/2;
  ring.position.y=.018;
  visitor.group.add(ring);
  const border=new T.Mesh(new T.RingGeometry(.47,.54,48),new T.MeshBasicMaterial({color:0x23503b,side:T.DoubleSide}));
  border.rotation.x=-Math.PI/2;
  border.position.y=.018;
  visitor.group.add(border);
  scene.add(visitor.group);
  const contact=new T.Mesh(new T.CircleGeometry(.34,28),new T.MeshBasicMaterial({color:0x493025,opacity:.23,transparent:true}));
  contact.rotation.x=-Math.PI/2;
  contact.position.y=.01;
  visitor.group.add(contact);
  // Draw the visitor in a second depth pass. The character can pass behind a
  // tall building without disappearing, while its limbs still occlude each other.
  visitor.group.traverse(obj=>{obj.castShadow=false;obj.layers.set(1)});
  renderer.autoClear=false;
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const categories=Object.keys(sections);
  const ray=new T.Raycaster();
  const pressed=new Set();
  let id,world,node,step,plan=[],target=null,active=false;
  let angle=0,turn=0,drag=null,rotation=null,queuedTurn=0,lastWheel=0;
  let w,h,frame,previous=0,keyboardStep=null,lastDraw=0,needsFrame=true;
  let focusedRoom=null;
  let elevation=Number(tilt.defaultValue);
  function setTilt(degrees) {
    elevation=T.MathUtils.clamp(degrees,Number(tilt.min),Number(tilt.max));
    tilt.value=String(Math.round(elevation));
    tilt.setAttribute('aria-valuetext',tilt.value+' degrees');
    needsFrame=true;
  }
  setTilt(elevation);
  tilt.oninput=()=>setTilt(tilt.valueAsNumber);
  const blocked=()=>!active || !!document.querySelector('dialog[open]');
  const isHub=()=>id==='hub';
  const title=i=>isHub()?(sections[categories[i]]?.location??extras[i-3].name):sections[id].items[i].name;
  const stamp=i=>id+'/'+i;
  const say=text=>{if(hint.textContent!==text) hint.textContent=text};

  function updateLabels() {
    needsFrame=true;
    const places=isHub()?categories:[id];
    let total=0, count=0;
    for(const place of places) for(const i of sections[place].items.keys()) {
      total++;
      if(visited.has(place+'/'+i)) count++;
    }
    const progress=$('#progress');
    progress.textContent=count+' / '+total;
    progress.setAttribute('aria-label',count+' of '+total+' stations discovered');
    progress.title=progress.getAttribute('aria-label');
    for(const room of world.rooms) {
      const i=room.index;
      const done=visited.has(stamp(i));
      room.button.textContent=(done?'✓  ':'')+title(i);
      room.button.classList.toggle('done',done);
      room.button.classList.toggle('chosen',target===i || node.index===i);
    }
  }
  function resize() {
    if(!active) return;
    w=renderer.domElement.clientWidth;
    h=renderer.domElement.clientHeight;
    if(!w||!h) return;
    renderer.setSize(w,h,false);
    needsFrame=true;
  }
  new ResizeObserver(resize).observe(renderer.domElement);

  function frameWorld() {
    const a=focusedRoom?yaw(0)+focusedRoom.angle:yaw(angle);
    const pitch=focusedRoom?Math.atan(slope):T.MathUtils.degToRad(elevation);
    camera.position.setFromSphericalCoords(48,Math.PI/2-pitch,a);
    camera.lookAt(0,0,0);
    camera.updateMatrixWorld();
    let top=-Infinity,bottom=Infinity,left=Infinity,right=-Infinity;
    for(const pt of focusedRoom?focusedRoom.frame:world.frame) {
      const {x,y}=pt.clone().applyMatrix4(camera.matrixWorldInverse);
      top=Math.max(top,y);bottom=Math.min(bottom,y);
      left=Math.min(left,x);right=Math.max(right,x);
    }
    const docked=getComputedStyle(labels).display==='grid';
    const reserve=focusedRoom||docked?32:92;
    const scale=Math.min((w-Math.min(w*.07,74))/(right-left),(h-Math.min(reserve,h*.24))/(top-bottom));
    const cx=(right+left)/2,cy=(top+bottom)/2;
    camera.left=cx-w/scale/2;camera.right=cx+w/scale/2;
    camera.top=cy+h/scale/2;camera.bottom=cy-h/scale/2;
    camera.updateProjectionMatrix();

    // Keep the visitor legible on small screens and when viewed from above.
    visitor.group.scale.setScalar(focusedRoom?1:T.MathUtils.clamp(26/scale,1.14,1.4));
    if(!focusedRoom && !docked) placeLabels(world,camera,w,h,scale);
    for (const room of world.rooms) {
      if(docked) room.button.style.removeProperty('transform');
      // A cutaway keeps the route visible when the back wall faces the viewer.
      const facing=Math.cos(a-room.angle);
      const fade=T.MathUtils.smoothstep(-facing,.06,.72);
      for(const mesh of room.model.children) {
        const m=mesh.material;
        const base=m.userData.base??=m.opacity;
        if(room.small || !isHub() && mesh.name!=='wall') continue;
        m.opacity=base*(1-(isHub() ? .64 : .94)*fade);
        const transparent=m.opacity<.999;
        if(m.transparent!==transparent) {
          m.transparent=transparent;
          m.depthWrite=!transparent;
          m.needsUpdate=true;
        }
      }
    }
    needsFrame=false;
  }

  // Keep the solved orientation intact while showing a close view of the
  // chosen station next to its story. Closing restores the exact playing view.
  function focusStation(room) {
    focusedRoom=room;
    $('#play').classList.toggle('reading-mode',!!room);
    world.pathsModel.visible=!room;
    for(const seam of world.seams) {
      for(const end of seam.ends) end.visible=!room;
      seam.bridge.visible=!room && seam.turn===mod4(turn);
    }
    for(const r of world.rooms) r.model.visible=r.floorModel.visible=!room||room===r;
    if(room&&!room.frame) {
      const box=new T.Box3().setFromObject(room.floorModel).expandByObject(room.model);
      room.frame=[];
      for(const x of [box.min.x,box.max.x]) for(const y of [box.min.y,box.max.y])
        for(const z of [box.min.z,box.max.z]) room.frame.push(new T.Vector3(x,y,z));
    }
    renderer.shadowMap.needsUpdate=true;
    needsFrame=true;
  }
  $('#reading').addEventListener('close',()=>{if(focusedRoom) focusStation(null)});

  function pause() {
    if(focusedRoom) focusStation(null);
    active=false;
    cancelAnimationFrame(frame);
    resetInput();
    drag=null;
    viewport.classList.remove('dragging');
  }

  function show(next) {
    pause();
    if(world) scene.remove(world.scene);
    id=next;
    if(!cache.has(id)) {
      const instance=makeWorld(id);
      instance.frame=framePoints(instance);
      cache.set(id,instance);
    }
    world=cache.get(id);
    scene.add(world.scene);
    renderer.shadowMap.needsUpdate=true;
    node=world.map.start;
    angle=turn=queuedTurn=0;
    rotation=step=target=null;
    plan=[];
    labels.replaceChildren();
    for(const room of world.rooms) {
      const b=document.createElement('button');
      b.className='label';
      b.onclick=()=>choose(room.index);
      labels.append(b);
      room.button=b;
    }
    visitor.group.position.copy(point(node.p));
    visitor.group.position.y+=.08;
    visitor.group.rotation.y=Math.PI;
    updateLabels();
    markEdges(world,turn);
    say(isHub()?'Walk to a building or select its name.':'Visit a station. Rotate to connect the gold edges.');
    active=true;
    previous=performance.now();
    resize();
    frame=requestAnimationFrame(tick);
  }

  function choose(index) {
    if(blocked()||rotation||drag) return;
    resetInput();
    target=index;
    plan=walkTo(step?.to??node,world.map.ends[index]);
    updateLabels();
    if(!plan.length&&!step) arrive();
    else say('Walking to '+title(index)+'…');
  }

  function arrive() {
    const index=node.index;
    if(index===undefined) return;
    visited.add(stamp(index));
    try {localStorage.setItem(storageKey,JSON.stringify([...visited]))} catch {}
    target=null;
    plan=[];
    resetInput();
    visitor.group.rotation.y=Math.PI+world.rooms[index].angle;
    updateLabels();
    if(isHub() && categories[index]) location.hash='campus/'+categories[index];
    else {
      say(isHub()?'Select a building or visit another stop.':'Choose another station or return to campus.');
      focusStation(world.rooms[index]);
      openItem(id,index,true);
    }
  }

  function checkSeam(edge) {
    if(edge.turn===undefined || edge.turn===mod4(turn)) return true;
    const turns=mod4(edge.turn-turn);
    const tip=turns===2?'Rotate twice':turns===1?'Rotate right':'Rotate left';
    say(tip+' to line up the gold edges.');
    return false;
  }
  function advance(now) {
    const key=keyboardStep || [...pressed].at(-1);
    keyboardStep=null;
    let edge=plan[0];
    if(key) edge=directionEdge(node,turn,...keys[key]);
    if(!edge) return;
    if(!checkSeam(edge)) return;
    if(plan.length) plan.shift();
    const from=point(node.p),to=point(edge.to.p),delta=to.clone().sub(from);
    visitor.group.rotation.y=Math.atan2(delta.x,delta.z);
    step={from,dest:to,to:edge.to,crossing:edge.turn,time:now,duration:reduced.matches?40:Math.max(100,delta.length()*196)};
    if(step.crossing!==undefined) say('Crossing the stairs…');
    if(node.index!==undefined) world.rooms[node.index].button.classList.remove('chosen');
    if(key && step.crossing===undefined) say('Walk along the green paths.');
  }

  function resetInput() {pressed.clear();keyboardStep=null}
  function walk(key) {
    if(blocked() || rotation || drag) return;
    plan=[];target=null;updateLabels();
    pressed.add(key);keyboardStep=key;
  }
  for(const button of document.querySelectorAll('[data-walk]')) {
    const key=button.dataset.walk;
    button.onpointerdown=e=>{
      button.setPointerCapture(e.pointerId);
      walk(key);
    };
    button.onlostpointercapture=()=>pressed.delete(key);
    button.onclick=e=>{if(!e.detail){walk(key);pressed.delete(key)}};
  }
  function rotate(delta) {
    if(blocked() || drag || !delta) return;
    if(rotation) {queuedTurn=Math.sign(delta);return}
    resetInput();
    turn+=delta;
    rotation={from:angle,start:performance.now()};
    say('Rotating…');
  }

  function finishRotation() {
    angle=turn;
    rotation=null;
    markEdges(world,turn,step?.crossing);
    const nearest=plan[0] || node.edges.find(e=>e.turn!==undefined);
    if(!nearest || checkSeam(nearest)) {
      const aligned=world.seams.some(s=>s.turn===mod4(turn));
      say(aligned?'Path connected. Walk across the green stairs.':'Turn until the gold edges line up.');
    }
    if(queuedTurn) {
      const n=queuedTurn;
      queuedTurn=0;
      rotate(n);
    }
  }
  function tick(now) {
    if(!active) return;
    frame=requestAnimationFrame(tick);
    if(!w||!h||document.hidden) return;
    const moving=step||rotation||pressed.size||keyboardStep||drag;
    const waiting=plan[0]?.turn!==undefined && plan[0].turn!==mod4(turn);
    if(blocked()&&!needsFrame) return;
    if(!needsFrame&&!moving&&(!plan.length||waiting)&&(reduced.matches||now-lastDraw<48)) return;
    lastDraw=now;
    const dt=Math.min(70,now-previous);
    previous=now;
    if(blocked()) {
      resetInput();
      if(step) step.time+=dt;
      if(rotation) rotation.start+=dt;
    } else if(rotation) {
      const t=reduced.matches?1:T.MathUtils.clamp((now-rotation.start)/450,0,1);
      angle=T.MathUtils.lerp(rotation.from,turn,t*t*(3-2*t));
      needsFrame=true;
      if(t===1) finishRotation();
      if(step) step.time+=dt;
    } else if(!drag) {
      if(step) {
        const f=Math.min(1,(now-step.time)/step.duration);
        visitor.group.position.lerpVectors(step.from,step.dest,f);
        visitor.group.position.y+=.08;
        if(f>=1) {
          node=step.to;
          if(step.crossing!==undefined) {
            markEdges(world,turn);
            say('Keep walking along the green path.');
          }
          step=null;
          if(node.index!==undefined && !plan.length) arrive();
          else if(node.edges.length===2 && node.edges.some(e=>e.turn!==undefined)) checkSeam(node.edges.find(e=>e.turn!==undefined));
        }
      }
      if(!step&&!blocked()) advance(now);
    } else if(step) step.time+=dt;
    if(needsFrame) frameWorld();
    visitor.update(reduced.matches?0:now/1000,!!step&&!rotation&&!drag);
    renderer.clear();
    camera.layers.set(0);
    renderer.render(scene,camera);
    renderer.clearDepth();
    camera.layers.set(1);
    renderer.render(scene,camera);
    camera.layers.set(0);
  }

  function onKey(e) {
    if(blocked()||e.metaKey||e.ctrlKey||e.altKey) return;
    const key=e.key.toLowerCase();
    if(key==='pageup'||key==='pagedown'||key==='home') {
      e.preventDefault();
      setTilt(key==='home'?Number(tilt.defaultValue):elevation+(key==='pageup'?5:-5));
      return;
    }
    if(e.target===tilt && key.startsWith('arrow')) return;
    if(key in keys) {
      e.preventDefault();
      if(!e.repeat) walk(key);
    } else if(!e.repeat && (key==='q'||key==='e')) {
      rotate(key==='e'?1:-1);
    } else if(key==='escape') {
      location.hash=isHub()?'welcome':'campus';
    } else if(key==='enter' && e.target===viewport && !step && node.index!==undefined) {
      arrive();
    }
  }
  window.addEventListener('keydown',onKey);
  window.addEventListener('keyup',e=>pressed.delete(e.key.toLowerCase()));
  window.addEventListener('blur',resetInput);
  $('#ccw').onclick=()=>rotate(-1);
  $('#cw').onclick=()=>rotate(1);

  viewport.onpointerdown=e=>{
    if(blocked()||rotation||drag||e.target.closest('button')||e.button!==0) return;
    drag={id:e.pointerId,x:e.clientX,y:e.clientY,pitch:elevation,moved:false};
    viewport.setPointerCapture(e.pointerId);
    viewport.classList.add('dragging');
    resetInput();
  };
  viewport.onpointermove=e=>{
    if(drag?.id!==e.pointerId) return;
    const dx=drag.x-e.clientX,dy=drag.y-e.clientY;
    if(!drag.moved && Math.hypot(dx,dy)<6) return;
    drag.moved=true;
    const delta=dx/Math.min(320,w*.54);
    angle=turn+T.MathUtils.clamp(delta,-1,1);
    setTilt(drag.pitch+dy*(tilt.max-tilt.min)/T.MathUtils.clamp(h*.47,135,290));
  };
  function release(e) {
    if(drag?.id!==e.pointerId) return;
    const dx=drag.x-e.clientX,dy=drag.y-e.clientY,moved=drag.moved;
    drag=null;
    viewport.classList.remove('dragging');
    if(e.type==='pointerup'&&Math.abs(dx)>Math.max(Math.min(42,w*.1),Math.abs(dy)*.44)) rotate(Math.sign(dx));
    else {
      angle=turn;
      needsFrame=true;
      if(e.type==='pointerup' && !moved && Math.hypot(dx,dy)<6) {
        const rect=renderer.domElement.getBoundingClientRect();
        ray.setFromCamera(new T.Vector2(2*(e.clientX-rect.left)/w-1,1-2*(e.clientY-rect.top)/h),camera);
        const hit=ray.intersectObjects(world.rooms.map(r=>r.model),true)[0];
        if(hit) choose(world.rooms.findIndex(r=>r.model===hit.object.parent));
      }
    }
  }
  viewport.onpointerup=viewport.onpointercancel=viewport.onlostpointercapture=release;
  viewport.addEventListener('wheel',e=>{
    if(blocked()||e.ctrlKey||e.metaKey||drag) return;
    e.preventDefault();
    if(Math.abs(e.deltaY)>Math.abs(e.deltaX)) {
      const units=e.deltaMode===1?16:e.deltaMode===2?h:1;
      setTilt(elevation-e.deltaY*units*.06);
      return;
    }
    const now=performance.now();
    if(now-lastWheel>240 && Math.abs(e.deltaX)>2) rotate(Math.sign(e.deltaX));
    if(Math.abs(e.deltaX)>2) lastWheel=now;
  },{passive:false});
  return {show,pause};
}
