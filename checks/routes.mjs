import assert from 'node:assert/strict';
import {makeWorld,markEdges} from '../world.js';
import {Raycaster,Vector3} from '../vendor/three.module.js';
import {walkTo,directionEdge,yaw,slope} from '../routes.js';
import {sections} from '../content.js';

let routes=0, gaps=0;
for (const id of ['hub', ...Object.keys(sections)]) {
  const world=makeWorld(id);
  const {map,rooms,seams}=world;
  assert.equal(rooms.length, id==='hub' ? Object.keys(sections).length+3 : sections[id].items.length);
  assert.equal(seams.length,map.segments.filter(edge=>edge.turn!==undefined).length);
  assert.equal(map.ends.length,rooms.length);
  assert(rooms.every((room,i)=>room.model.children.length && map.ends[i].index===i));
  gaps+=seams.length;
  for(let turn=0;turn<4;turn++) {
    markEdges(world,turn);
    for(const {turn:required,bridge,ends} of seams) {
      assert.equal(bridge.visible,required===turn,id+' stair must follow the horizontal turn');
      if(!bridge.visible) continue;
      // A higher camera exposes the space between the formerly overlapping
      // edges. Check for a continuous walkable surface between both ends.
      bridge.updateMatrixWorld();
      for(let i=0;i<24;i++) {
        const p=ends[0].position.clone().lerp(ends[1].position,(i+.5)/24);
        const probe=new Raycaster(new Vector3(p.x,p.y+1,p.z),new Vector3(0,-1,0));
        const hit=probe.intersectObject(bridge,true)[0];
        assert(hit && Math.abs(hit.point.y-p.y)<.22,id+' has a hole in a connecting stair');
      }
    }
  }
  const stops=[map.start,...map.ends];
  for (const start of stops) for (const end of stops) {
    if(start===end) continue;
    let node=start;
    for (const edge of walkTo(start,end)) {
      const [x,y,z]=edge.to.p.map((c,i)=>c-node.p[i]);
      for(let turn=0;turn<4;turn++){
        const a=yaw(turn);
        const screenX=x*Math.cos(a)-z*Math.sin(a);
        const screenY=(y-slope*(x*Math.sin(a)+z*Math.cos(a)))/Math.hypot(1,slope);
        const overlaps=Math.hypot(screenX,screenY)<1e-5;
        assert.equal(overlaps,edge.turn===turn, id+' has an incorrect bridge at turn '+turn);
        const buttons=[[1,0],[0,1],[-1,0],[0,-1]];
        assert(buttons.some(([dx,dz])=>directionEdge(node,turn,dx,dz)===edge), id+' has an unreachable keyboard step');
      }
      node=edge.to;
    }
    assert.equal(node,end);
    routes++;
  }
}
console.log('Verified '+routes+' routes, '+gaps+' bridge alignments and all four viewpoints.');
