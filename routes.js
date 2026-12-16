// Coordinates use Y as elevation. Journeys can share the same hall or bridge
// before forking into separate destinations.
// The last point of each route is the character's stopping point at a door or desk.
export const slope = 0.76;
export const initialYaw = Math.PI / 9;
export const quarter = Math.PI / 2;
export const mod4 = n => ((n % 4) + 4) % 4;
export const yaw = turn => initialYaw + quarter * turn;
export const origin = [0,0,3];

function path(...parts) {
  const nodes=[{p:origin}];
  let offset=[0,0,0];
  for(const part of parts) {
    if(Array.isArray(part)) {
      nodes.push({p:part.map((v,i)=>v+offset[i])});
    } else {
      // Translation along the orthographic line of sight has zero screen length.
      // At any other quarter turn the two ends visibly separate again.
      const {turn,depth}=part;
      const shift=[Math.sin(yaw(turn))*depth, slope*depth, Math.cos(yaw(turn))*depth];
      offset=offset.map((v,i)=>v+shift[i]);
      nodes.push({p:nodes.at(-1).p.map((v,i)=>v+shift[i]),turn});
    }
  }
  return nodes;
}
const gap=(turn,depth=1.9)=>({turn,depth});

// A wing branches off a landing. Its last bend faces the station's open front.
// Allow the gallery to change height, or insert a perspective seam halfway.
function wing(hall,side,reach,{rise=0,bridge=false,approach=1.45}={}) {
  const [,y,z]=hall.at(-1) ?? origin;
  const route=[...hall];
  if(rise) route.push([side*1.17,y,z],[side*(1.17+rise*2),y+rise,z]);
  if(bridge) {
    const turn=side<0?3:1, depth=1.68;
    route.push([side*1.83,y,z],gap(turn,depth));
    // Keep the station aligned with its neighbours after the depth offset.
    reach-=Math.abs(Math.sin(yaw(turn))*depth);
    approach+=Math.cos(yaw(turn))*depth;
  }
  return path(...route,[side*reach,y+rise,z],[side*reach,y+rise,z-approach]);
}

export function layout(id) {
  switch(id) {
    case 'hub': {
      const promenade=[0,0,5.65];
      return [
        path([-6.8,0,3],[-6.8,0,1]),
        path([0,0,1.85],[0,1.05,-.15],[0,1.05,-1.15],gap(1),[0,1.05,-4.15]),
        path([6.8,0,3],[6.8,0,1]),
        path(promenade,[-4.7,0,5.65]),
        path(promenade,[4.7,0,5.65]),
        path(promenade,[0,0,7.35])
      ];
    }
    case 'education': {
      // A broad staircase divides two ground-floor classrooms. Twin bridges
      // open to opposite courtyards, then a second stair leads to the archive.
      const atrium=[[0,0,1.67],[0,1.55,-1.43],[0,1.55,-4.06]];
      const archive=[...atrium,[0,1.55,-5.06],[0,2.4,-6.76],
        [0,2.4,-7.52],gap(2,1.66),[0,2.4,-9.76]];
      return [
        wing([],-1,5.58),
        wing([],1,5.58,{rise:.78}),
        wing(atrium,-1,5.09,{bridge:true}),
        wing(atrium,1,5.09,{bridge:true}),
        wing(archive,-1,4.76),
        wing(archive,1,5.63,{rise:.68})
      ];
    }
    case 'research': {
      // The imaging level is set back from the bench and computing bays.
      // Two independent slides in perspective reveal the upper instruments.
      const imaging=[[0,0,1.65],[0,1.1,-.55],[0,1.1,-1.31],gap(2,1.72),[0,1.1,-2.72]];
      const upper=[...imaging,[0,1.1,-3.93],[0,2.85,-7.43],[0,2.85,-9.99]];
      return [
        wing([],-1,5.87),
        wing([],1,5.1,{bridge:true}),
        wing(imaging,1,5.89,{rise:.73}),
        wing(imaging,-1,4.68),
        wing(upper,-1,5.42,{bridge:true}),
        wing(upper,1,5.04)
      ];
    }
    case 'projects': {
      const gallery=[[0,0,1.75],[0,1.28,-.81],[0,1.28,-1.8],gap(2,1.78),[0,1.28,-3.27]];
      return [
        wing([],1,5.79),
        wing([],-1,5.12,{bridge:true}),
        wing(gallery,-1,4.78,{rise:.68}),
        wing(gallery,1,6.07,{bridge:true})
      ];
    }
    default: throw new Error('Unknown room');
  }
}

// Flatten the branches into a small walkable graph. Stairs and corridors are
// divided into single strides so that a quick key press never skips the puzzle.
export function mapPaths(paths) {
  const start={p:origin,edges:[]}, ends=[];
  const segments=[];
  const forks=new Map();
  for(const [index,branch] of paths.entries()) {
    let cursor=start;
    for(const [i,{p,turn}] of branch.entries()) {
      if(i===0) continue;
      // Reuse this entire stretch, including its subdivided strides. Storing
      // the unique segments here also keeps the scene and walk graph identical.
      if(!forks.has(cursor)) forks.set(cursor,new Map());
      const children=forks.get(cursor);
      const key=p.join(',');
      if(children.has(key)) {
        cursor=children.get(key);
        continue;
      }
      const from=cursor.p;
      segments.push({from,to:p,turn,before:branch[i-2]?.p});
      const length=Math.hypot(p[0]-from[0],p[2]-from[2]);
      const count=turn===undefined ? Math.max(1,Math.round(length/.84)) : 1;
      for(let n=1;n<=count;n++) {
        const next={p:from.map((v,i)=>v+(p[i]-v)*n/count),edges:[]};
        cursor.edges.push({to:next,turn});
        next.edges.push({to:cursor,turn});
        cursor=next;
      }
      children.set(key,cursor);
    }
    cursor.index=index;
    ends.push(cursor);
  }
  return {start,ends,segments};
}

export function walkTo(start,goal,previous=null) {
  if(start===goal) return [];
  for(const edge of start.edges) {
    if(edge.to===previous) continue;
    const rest=walkTo(edge.to,goal,start);
    if(rest) return [edge,...rest];
  }
}

// A connecting stair can point straight at the camera. Carry the incoming
// direction across the join so the same walk keys work at every elevation.
export function directionEdge(node,turn,dx,dz) {
  let best=null, score=.68;
  for(const edge of node.edges) {
    let x=edge.to.p[0]-node.p[0], z=edge.to.p[2]-node.p[2];
    if(edge.turn!==undefined) {
      const other=node.edges.find(e=>e!==edge).to;
      x=node.p[0]-other.p[0];
      z=node.p[2]-other.p[2];
    }
    const a=yaw(turn);
    const dot=((x*Math.cos(a)-z*Math.sin(a))*dx+(x*Math.sin(a)+z*Math.cos(a))*dz)/Math.hypot(x,z);
    if(dot>score) { best=edge; score=dot; }
  }
  return best;
}
