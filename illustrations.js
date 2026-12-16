// Original schematic drawings. These don't load or represent participant data.
const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
const glyph=(d,extra='')=>`<path d="${d}" ${extra}/>`;

export function fibrePlate() {
  // Mirror hand-drawn Bézier bundles around a small central commissure.
  const bundle=repeat(39,i=>{
    const t=i/38;
    return glyph(`M${3+8*t} ${108+34*t} C${16+t*58} ${108-12*t} ${13+104*t} ${-17+t*46} ${30+112*t} ${-88+t*24} S${78+t*101} ${-117+69*t} ${100+80*t} ${-103+87*t}`);
  });
  const fan=repeat(36,i=>{
    const t=i/35;
    return glyph(`M${-7-t*26} ${-25+t*35} C${62+t*35} ${-32+t*99} ${75+t*100} ${-115+93*t} ${18+t*145} ${-137+t*210}`);
  });
  const arc=repeat(30,i=>{
    const t=i/29;
    return glyph(`M${-6-t*14} ${39+t*36} C${28+t*59} ${-62+t*209} ${155-t*42} ${-81+t*89} ${180-t*78} ${5+t*102}`);
  });
  return `<svg viewBox="0 0 470 347" role="img" aria-label="An illustration of crossing fibre pathways, inspired by my work in tractography">
    <defs>
      <pattern id="grid" width="14" height="14" patternUnits="userSpaceOnUse"><circle cx="7" cy="7" r=".7" fill="currentColor" opacity=".25"/></pattern>
      <g id="fibre-half" fill="none" stroke-width="1.12" stroke-linecap="round">
        <g stroke="var(--sage)" opacity=".77">${bundle}</g>
        <g stroke="var(--pine)" opacity=".78">${fan}</g>
        <g stroke="var(--rust)" opacity=".74">${arc}</g>
      </g>
    </defs>
    <rect width="470" height="347" fill="url(#grid)"/>
    <g transform="translate(235,174)">
      <g fill="none" stroke="var(--line)" stroke-width=".85"><circle r="161"/><circle r="141"/>
      <path d="M-216 0H216M0-170V170" stroke-dasharray="3 5"/></g>
      <use href="#fibre-half"/><use href="#fibre-half" transform="scale(-1 1)"/>
    </g>
  </svg>`;
}

const demos=[
  ['Select a symbol', ['Water','Food','Home']],
  ['Voice input', ['Listening','Paused']],
  ['Illustrative maps', ['Reward','Loss','Neutral']],
  ['Time seated', ['5 min','15 min','20 min']]
];

function drawing(index) {
  switch(index){
    case 0: return `<g transform="translate(40 25)">
      <path d="M115 32Q170-14 225 32Q170 78 115 32Z"/><circle cx="170" cy="32" r="16"/>
      <circle cx="170" cy="32" r="6" class="solid"/>
      ${['M0-19Q-26 12 0 15Q26 12 0-19Z','M-13-17V-3Q-7 4-1-3V-17M-7-17V16M13 16V-17Q2-10 10 2H13','M-18 0 0-16 18 0M-13-4V15H13V-4M-4 15V4H4V15'].map((path,i)=>`<g class="symbol option${i}" transform="translate(${86+i*84} 118)"><rect x="-33" y="-33" width="66" height="66" rx="12"/>${glyph(path)}</g>`).join('')}</g>`;
    case 1: return `<g transform="translate(101 91)">
      <rect x="-24" y="-40" width="48" height="77" rx="24"/><path d="M-38 7C-38 67 38 67 38 7M0 52V72M-23 72H23"/>
      ${repeat(4,i=>glyph(`M-23 ${-17+i*10}h15M8 ${-17+i*10}h15`))}
      <g transform="translate(70 10)">${repeat(30,i=>{
        const h=6+Math.abs(Math.sin(i*.54)*Math.sin(i*.12))*90;
        return `<path class="wave" style="animation-delay:-${i*.14}s" d="M${i*6} ${-h/2}v${h}"/>`;
      })}</g></g>`;
    case 2: return `<g transform="translate(210 102) scale(.94)">
      ${[1,-1].map(side=>`<g transform="scale(${side} 1)">
        <path d="M4-74C23-112 98-54 87-3S31 117 4 70Z M9-43Q34-26 45-54M29-33Q40-3 73-21M8 38C37 25 11-10 45-10M39 24Q83 18 68-12M12 67Q52 56 49 25"/>
        ${repeat(3,i=>`<circle class="activation option${i}" cx="${[24,61,39][i]}" cy="${[-58,2,41][i]+side*5}" r="${[14,11,9][i]}"/>`)}
      </g>`).join('')}</g>`;
    default:return `<g transform="translate(96 15)">
      <path d="M26 14V104H117M33 105V166M109 105V166M33 140H109" stroke-width="7"/>
      <circle cx="66" cy="20" r="18"/><path d="M58 48V83Q58 89 67 89H124V156H144M60 51 89 72H123" stroke-width="12"/>
      <rect x="164" y="26" width="69" height="119" rx="10"/>
      ${repeat(3,i=>`<circle class="bulb option${i}" cx="198" cy="${116-i*31}" r="10"/>`)}
    </g>`;
  }
}

export function projectArt(index,interactive=false) {
  const [name,options]=demos[index];
  const svg=`<svg viewBox="0 0 420 205" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">${drawing(index)}</svg>`;
  const image=`<span class="drawing diagram-${index}" data-state="0">${svg}</span>`;
  if(!interactive) return image;
  return `<figure class="demo">${image}
    <figcaption>${name}</figcaption>
    <div role="group" aria-label="${name}">${options.map((o,i)=>`<button class="sample-switch" aria-pressed="${i===0}" type="button">${o}</button>`).join('')}</div>
    <p role="status"></p>
  </figure>`;
}
export function setupDemo(container,i) {
  const captions=[
    ['“I’d like water.”','“I’m hungry.”','“I want to go home.”'],
    ['Simulated speech waveform. No microphone access.','The simulated voice input is paused.'],
    ['Reward','Loss','Neutral'].map(trial=>trial+' condition. The highlights are illustrative, without participant data.'),
    ['The timer has started.','Five minutes until the alert.','The 20-minute alert is active.']
  ];
  const toggles=container.querySelectorAll('.sample-switch');
  const select=n=>{
    toggles.forEach((el,k)=>el.setAttribute('aria-pressed',String(n===k)));
    container.querySelector('.drawing').dataset.state=n;
    container.querySelector('[role=status]').textContent=captions[i][n];
  };
  toggles.forEach((button,n)=>button.onclick=()=>select(n));
  select(0);
}
