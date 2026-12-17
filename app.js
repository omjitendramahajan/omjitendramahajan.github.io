import {profile, sections, historyItems, skills} from './content.js';

const $ = selector => document.querySelector(selector);
const homeTitle = document.title;
const reading = $('#reading');
const help = $('#instructions');
const names = Object.keys(sections);
import {projectArt, fibrePlate, setupDemo} from './illustrations.js';

const icons = {
  arrow: 'M3 12h17m-7-7 7 7-7 7',
  external: 'M5 19 19 5M5 5h14v14',
  step:'M5 15l7-7 7 7',
  book: 'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
  cube: 'M12 2 3 7v10l9 5 9-5V7L12 2ZM3 7l9 5 9-5M12 22V12M7.5 4.5l9 5',
  grid: 'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
  switch: 'M2 9h18l-4-4M22 15H4l4 4',
  close: 'M5 5l14 14M5 19 19 5',
  help: 'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM9 9a3 3 0 1 1 5 2.2Q12 12 12 14M12 17h.01',
  left: 'M7 5 2 10l5 5M2 10h13a5 5 0 0 1 0 10h-3',
  right:'M17 5l5 5-5 5M22 10H9a5 5 0 0 0 0 10h3',
  drag: 'M6 12V7a1.6 1.6 0 0 1 3.2 0v4-7a1.6 1.6 0 1 1 3.2 0v7-5a1.6 1.6 0 0 1 3.2 0v6-3a1.6 1.6 0 0 1 3.2 0v7c0 8-10 8-13 4l-4-6a1.6 1.6 0 0 1 2.5-2l1.7 2z',
  download:'M12 2v13m-5-5 5 5 5-5M4 15v5h16v-5',
  more:'M12 5v14M5 12h14'
};
function drawIcons(root=document) {
  root.querySelectorAll('i[data-icon]').forEach(i => {
    i.setAttribute('aria-hidden', 'true');
    i.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="${icons[i.dataset.icon]}"/></svg>`;
  });
}
const contact = [[profile.email, 'mailto:'+profile.email], ['LinkedIn',profile.linkedin],
  ['GitHub',profile.github], ['Medium',profile.medium]];
const cvLink = `<a href="${profile.cv}" download><i data-icon="download"></i>Download CV</a>`;
const contacts = () => `<div class="contact-links">${contact.map(([label,url])=>
  `<a href="${url}">${label}<i data-icon="external"></i></a>`).join('')}</div>`;
const extras = [
  {name:'CV',title:'Curriculum vitae',summary:profile.discipline,details:skills},
  {name:'Contact',title:'Get in touch',summary:'Find me by email or on these platforms.',details:[]},
  {name:'My story',title:'Leadership and experience',summary:'Before Imperial, I worked in public service in Singapore.',
    details:historyItems.map(item=>[item.title+' ('+item.dates+')',item.summary+' '+item.details[0][1]])}
];
const heading = (id,i)=>id==='education' ? (i<2?'Education':i===5?'Awards and training':'Teaching') :
  id==='history'?'Additional experience':id==='hub'?'Main campus':sections[id].title;
const entries = id=>id==='history'?historyItems:id==='hub'?extras:sections[id].items;
const pairs = details=>details.map(([label,text])=>`<div><dt>${label}</dt><dd>${text}</dd></div>`).join('');
const external = item=>item.url?`<a class="text-action" href="${item.url}" target="_blank" rel="noopener">${item.linkLabel}<i data-icon="external"></i></a>`:'';
function entry(id,i) {
  const item=entries(id)[i];
  return `<article class="entry">
    ${id==='projects'?projectArt(i):''}
    <span class="entry-date">${item.dates}</span>
    <span class="entry-copy">
      <button type="button" class="entry-title" data-entry="${id}" data-index="${i}" aria-haspopup="dialog">${item.title}</button>
      <span class="subline">${item.role}</span>
      <span class="entry-summary">${item.summary}</span>
      ${external(item)}
    </span>
    <span class="open"><i data-icon="more"></i></span>
  </article>`;
}
function listing(id,label,indices,source=id) {
  return `<section class="entry-section" id="${id}"><h2>${label}</h2>
    <div class="list">${indices.map(i=>entry(source,i)).join('')}</div>
    ${names.includes(id)?`<a class="text-action topic-link" href="/${id}/">Read all ${id} details<i data-icon="arrow"></i></a>`:''}</section>`;
}

function portfolio() {
  const honours=sections.education.items[5];
  $('#portfolio').innerHTML=`<header class="nav wrap">
    <a class="brand" href="#welcome" aria-label="Choose a view"><img src="assets/mark.svg" alt="">Om Mahajan</a>
    <nav aria-label="Portfolio sections">
      <a href="#research">Research</a><a href="#education">Education</a><a href="#projects">Projects</a>
      <a href="#teaching">Teaching</a><a href="#contact">Contact</a>
    </nav>
    <a class="small-btn" href="#campus"><i data-icon="cube"></i>Puzzle world</a>
  </header>
  <main class="wrap">
    <section class="hero" aria-label="About me">
      <div>
        <h1>${profile.name}</h1>
        <p class="discipline">${profile.discipline}</p>
        <p class="bio">${profile.focus}</p><p class="bio">${profile.introduction}</p>
        <div class="action-row">${cvLink.replace('<a ','<a class="btn" ')}
          <a class="text-action" href="#contact">Get in touch<i data-icon="arrow"></i></a>
        </div>
      </div>
      <a class="plate" href="#research" data-entry="research" data-index="2" aria-haspopup="dialog">
        ${fibrePlate()}<span>Fibre pathways <span>Read my MEng thesis overview <i data-icon="arrow"></i></span></span>
      </a>
    </section>
    ${listing('research','Research experience',[5,2,1,3,0,4])}
    ${listing('education','Education',[1,0])}
    ${listing('projects','Selected projects',[1,3,2,0])}
    ${listing('teaching','Teaching',[2,4,3],'education')}
    <section class="entry-section compact" id="awards">
      <h2>Awards and training</h2>
      <div><dl>${pairs(honours.details)}</dl>${external(honours)}</div>
    </section>
    <section class="entry-section compact" id="skills">
      <h2>Technical skills</h2><dl>${pairs(skills)}</dl>
    </section>
    ${listing('history','Leadership and experience',[0,1])}
  </main>
  <footer id="contact">
    <div class="wrap">
      <h2>Get in touch</h2>${contacts()}
      <div class="contact-foot">${cvLink}<a href="#welcome">Choose view</a><a href="#portfolio">Back to top</a></div>
    </div>
  </footer>`;
  $('#portfolio').querySelectorAll('[data-entry]').forEach(el=>el.onclick=e=>{
    e.preventDefault();
    openItem(el.dataset.entry,+el.dataset.index);
  });
}

function openItem(id,index,fromGame=false) {
  const i=id==='hub'?index-3:index;
  const item=entries(id)[i];
  const returnTo=fromGame?(sections[id]?.location.toLowerCase()||'campus'):'portfolio';
  reading.classList.toggle('in-game',fromGame);
  reading.innerHTML=`<div class="detail-top"><span>${heading(id,i)}</span>
    <button class="close" aria-label="Close"><i data-icon="close"></i></button></div>
    <div class="reading-body">
      <h2 id="item-title" tabindex="-1">${item.title}</h2>
      <p class="byline">${item.role?item.role+'<br>'+item.dates:item.summary}</p>
      ${id==='projects'?projectArt(i,true):''}
      ${item.thesis?`<p class="thesis">${item.thesis}</p>`:''}
      ${id==='hub'&&i===0?`<div class="action-row">${cvLink}</div><h3>Technical skills</h3>`:''}
      ${id==='hub'&&i===1?contacts():''}
      ${id==='history'?`<p>${item.summary}</p>`:''}
      ${item.details.map(([label,text])=>`<section class="detail-part"><h3>${label}</h3><p>${text}</p></section>`).join('')}
      ${item.tags?`<p class="tags">${item.tags.join(' / ')}</p>`:''}
      ${external(item)}
      <button class="btn close-detail">Back to ${returnTo}</button>
    </div>`;
  drawIcons(reading);
  reading.querySelectorAll('.close,.close-detail').forEach(b=>b.onclick=()=>reading.close());
  if(id==='projects') setupDemo(reading,i);
  reading.showModal();
  reading.scrollTop=0;
  reading.querySelector('#item-title').focus({preventScroll:true});
}
[reading,help].forEach(dialog=>{
  dialog.onclick=e=>{
    if (e.target!==dialog) return;
    const r=dialog.getBoundingClientRect();
    if(e.clientX<r.left || e.clientX>r.right || e.clientY<r.top || e.clientY>r.bottom) dialog.close();
  };
  dialog.onclose=()=>{if(!$('#play').hidden) $('#scene').focus({preventScroll:true})};
});
$('#help').onclick=()=>help.showModal();
help.querySelector('.close').onclick=$('#got-it').onclick=()=>help.close();

let game, loading;
const routes = ['campus', ...names.map(id=>'campus/'+id)];
async function route() {
  const path = location.hash.slice(1);
  const playing=routes.includes(path);
  const regular=['portfolio','contact','teaching','skills','awards','history',...names].includes(path);
  reading.close();
  help.close();
  $('#welcome').hidden=regular||playing;
  $('#portfolio').hidden=!regular;
  $('#play').hidden=!playing;
  game?.pause();
  window.scrollTo(0,0);
  document.title = playing ? 'Interactive campus | Om Mahajan' : homeTitle;
  if (regular && path!=='portfolio') $('#'+path).scrollIntoView();
  if (!playing) return;
  const id=path.split('/')[1] || 'hub';
  $('#place').textContent=sections[id]?.location || 'Main campus';
  $('#back-hub').href=id==='hub'?'#welcome':'#campus';
  $('#back-hub span').textContent=id==='hub'?'Home':'Campus';
  $('#back-hub').setAttribute('aria-label',id==='hub'?'Home':'Campus');
  try {
    loading ??= import('./game.js').then(({createGame})=>createGame({openItem,sections,extras}));
    game=await loading;
    if (location.hash !== '#'+path) return;
    game.show(id);
    $('#loading').hidden=true;
    $('#scene').focus({preventScroll:true});
  } catch(error) {
    console.error(error);
    $('#loading').innerHTML='Couldn’t open the 3D campus. Try a browser with WebGL enabled or <a href="#portfolio">browse the portfolio</a>.';
    $('#loading').hidden=false;
  }
}

$('[data-name]').textContent=profile.name;
$('[data-cv]').href=profile.cv;
$('[data-quick]').innerHTML=cvLink+'<a href="#contact">Contact<i data-icon="external"></i></a>';
portfolio();
drawIcons();
window.addEventListener('hashchange',route);
route();
