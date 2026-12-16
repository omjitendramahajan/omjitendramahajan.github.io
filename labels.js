import {Vector3,MathUtils} from './vendor/three.module.js';

// Rank the four edges of each room in screen space. Keep the route clear
// for the whole walk, so labels don't chase the character as it moves.
export function placeLabels(world,camera,w,h,scale) {
  const v=new Vector3();
  const project=(x,y,z)=>{
    v.set(x,y,z).project(camera);
    return {x:(1+v.x)*w/2,y:(1-v.y)*h/2};
  };
  const routes=[];
  for(const {from,to} of world.map.segments) {
    const n=Math.ceil(Math.hypot(...to.map((p,i)=>p-from[i]))/.5);
    for(let i=0;i<=n;i++) {
      const [x,y,z]=from.map((p,k)=>MathUtils.lerp(p,to[k],i/n));
      const foot=project(x,y,z);
      routes.push({x:foot.x,top:project(x,y+1.96,z).y-scale*.26,bottom:foot.y+scale*.57});
    }
  }
  const rooms=world.rooms.map(({bounds:{min,max},button})=>{
    const corners=[];
    for(const x of [min.x,max.x]) for(const y of [min.y,max.y])
      for(const z of [min.z,max.z]) corners.push(project(x,y,z));
    const xs=corners.map(c=>c.x),ys=corners.map(c=>c.y);
    return {left:Math.min(...xs),right:Math.max(...xs),top:Math.min(...ys),bottom:Math.max(...ys),
      button,bw:button.offsetWidth,bh:button.offsetHeight};
  });
  const placed=[];
  const overlap=(a,b,pad)=>a.left<b.right+pad && a.right>b.left-pad && a.top<b.bottom+pad && a.bottom>b.top-pad;
  for(const room of rooms) {
    const {button,bw,bh,left,right,top,bottom}=room;
    const cx=(left+right)/2, cy=(top+bottom)/2;
    let best;
    function consider(x,y,side,cost) {
      const l=MathUtils.clamp(x-bw/2,5,w-bw-5),t=MathUtils.clamp(y-bh/2,5,h-bh-5);
      const box={left:l,right:l+bw,top:t,bottom:t+bh,side};
      cost+=Math.hypot(l+bw/2-x,t+bh/2-y);
      for(const prev of placed) if(overlap(box,prev,5)) cost+=10000;
      for(const p of routes) {
        if(p.x>l-scale*.55 && p.x<box.right+scale*.55 && p.top<box.bottom && p.bottom>t) cost+=100;
      }
      // A slight overlap with a distant corner is preferable to putting one
      // room's name across the middle of another room.
      for(const other of rooms) if(other!==room && overlap(box,other,0)) {
        const dx=Math.min(box.right,other.right)-Math.max(box.left,other.left);
        const dy=Math.min(box.bottom,other.bottom)-Math.max(box.top,other.top);
        cost+=150*dx*dy/(bw*bh);
      }
      if(!best||cost<best.cost) best={...box,cost};
    }
    for(const shift of [0,-.16,.16,-.35,.35,-.55,.55]) {
      const extra=Math.abs(shift)*36;
      consider(cx+shift*bw,top-bh/2+3,'top',extra);
      consider(cx+shift*bw,bottom+bh/2-3,'bottom',extra+6);
      consider(left-bw/2+4,cy+shift*bh,'left',extra+(cx<w/2?9:22));
      consider(right+bw/2-4,cy+shift*bh,'right',extra+(cx>w/2?9:22));
    }
    placed.push(best);
    button.dataset.side=best.side;
    button.style.setProperty('--stem-offset',Math.round(MathUtils.clamp(cx-best.left,18,bw-18))+'px');
    button.style.transform='translate('+Math.round(best.left)+'px,'+Math.round(best.top)+'px)';
  }
}
