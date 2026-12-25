'use strict';
const byId = id => document.getElementById(id);
const tabs = Array.from(document.querySelectorAll('.tabs button[data-example]'));
const descriptions = [
  'The first frame shows both backpacks but leaves out the window. Overlapping frames connect the bag by the bed to the window, making the distance comparison possible.',
  'The trash cans are visible beside both doors. The stitched photographs show the light floor through door 14. The floor behind door 13 remains out of sight.',
  'The same two doors, a different question. A new viewpoint places both doors, the trash cans and folding tables 16 and 17 in one image.',
  'Monitor 2 looked like the rightmost screen in a close-up. The rendered view reveals two rows of desks. Monitor 42 is on the right end of the front desk.'
];
const names = ['Backpack','Door','Door','Monitor'];
const questions = [
  'Is this the backpack farthest from the window?',
  'Does this door lead to a room with white flooring?',
  'Is this door between the trash can and the folding tables?',
  'Is this the rightmost monitor in the front row?'
];
const labels = {yes:'Supported',no:'Contradicted',uncertain:'Unresolved'};
const strip = document.createElement('div');
strip.id='frames';
const caption = document.createElement('span');
caption.textContent='Source frames';
strip.append(caption);
for (const [frame,subject] of [['assets/02340.jpg','Both backpacks, with the window out of view'],['assets/02420.jpg','The window and the bag next to the bed'],['assets/00180.jpg','The bed and the second backpack']]) {
  const button=document.createElement('button');
  button.type='button';
  button.className='zoom';
  button.setAttribute('aria-label','Enlarge source frame: '+subject);
  const photo=document.createElement('img');
  photo.src=frame;
  photo.alt=subject;
  button.append(photo);
  strip.append(button);
}
byId('why').after(strip);
function show(tab) {
  // The two door cases are adjacent on the page but have distinct source indices.
  const i=Number(tab.dataset.example);
  strip.hidden=i!==0;
  const e=examples[i];
  tabs.forEach(item=>item.setAttribute('aria-pressed',String(item===tab)));
  const img=byId('scene');
  const [,top,width,bottom]=e.crop;
  const view=byId('viewport');
  view.style.aspectRatio=width+' / '+(bottom-top);
  view.style.maxWidth=Math.min(570,455*width/(bottom-top))+'px';
  img.src=e.image;
  img.alt=e.note;
  byId('source').textContent=[e.dataset,e.scene,e.tool==='Stitch'?'Stitched photographs':'Rendered view'].join('  ·  ');
  byId('query').textContent='“'+e.question.replace(/ \./g,'.').replace(/^./,s=>s.toUpperCase())+'”';
  byId('why').textContent=descriptions[i];
  byId('claim').textContent=questions[i];
  byId('object').textContent=names[i];
  const rows=byId('rows');
  rows.replaceChildren();
  for (const [id,before,after] of e.rows) {
    const row=rows.insertRow();
    const heading=document.createElement('th');
    heading.scope='row';
    heading.textContent=id;
    row.append(heading);
    for(const status of [before,after]) {
      const cell=row.insertCell();
      cell.className=status;
      cell.textContent=labels[status];
    }
  }
  byId('note').textContent=e.note;
  const next=byId('paired');
  const pairedTab=tab.id==='door-floor'?byId('door-position'):tab.id==='door-position'?byId('door-floor'):null;
  next.hidden=!pairedTab;
  next.textContent=tab.id==='door-floor'?'Compare the same doors by position →':'← Compare the same doors by floor color';
  next.onclick=pairedTab?()=>{
    show(pairedTab);
    pairedTab.focus({preventScroll:true});
    byId('examples').scrollIntoView({block:'start'});
  }:null;
}
tabs.forEach(tab=>tab.onclick=()=>show(tab));
show(tabs.find(tab=>tab.getAttribute('aria-pressed')==='true'));
byId('compare-doors').addEventListener('click',()=>show(byId('door-floor')));
const dialog=document.querySelector('dialog');
document.querySelectorAll('.zoom').forEach(button=>{
  button.onclick=()=>{
    const img=button.querySelector('img');
    const frame=byId('zoom-frame');
    frame.classList.toggle('oet-window',button.closest('.oet-figure')!==null);
    dialog.classList.toggle('paper-wide',button.closest('.paper-figure')!==null);
    byId('large').classList.toggle('diagram', button.closest('.view-diagram')!==null);
    byId('large').src=img.src;
    byId('large').alt=img.alt;
    dialog.showModal();
    frame.scrollLeft=0;
    dialog.scrollTop=0;
  };
});
byId('close').onclick=()=>dialog.close();
dialog.onclick=e=>{if(e.target===dialog)dialog.close()};
byId('copy').onclick=async()=>{
  const button=byId('copy');
  try {
    await navigator.clipboard.writeText(byId('bib').textContent);
    button.textContent='Copied';
  } catch(error) {
    console.warn('Clipboard unavailable. Selecting BibTeX for manual copying.',error);
    const selection=window.getSelection();
    selection.selectAllChildren(byId('bib'));
    button.textContent='Selected · Ctrl/Cmd+C';
  }
  setTimeout(()=>button.textContent='Copy',2500);
};

// Related work remains reachable with a pointer, keyboard or touch.
const works = byId('works');
const trigger = works.querySelector('summary');
let hovering = false;
let closeTimer;
function closeWorks() {
  clearTimeout(closeTimer);
  hovering = false;
  works.open = false;
}
works.addEventListener('pointerenter', e=>{
  clearTimeout(closeTimer);
  if (e.pointerType==='mouse' && !works.open && matchMedia('(hover:hover)').matches) {
    works.open=true;
    hovering=true;
  }
});
works.addEventListener('pointerleave',()=>{
  if (hovering && !works.contains(document.activeElement)) closeTimer=setTimeout(closeWorks,180);
});
trigger.addEventListener('click', e=>{
  if(hovering && works.open && e.detail) e.preventDefault();
  hovering=false;
});
document.addEventListener('pointerdown',e=>{ if(!works.contains(e.target)) closeWorks(); });
document.addEventListener('focusin',e=>{ if(!works.contains(e.target)) closeWorks(); });
document.addEventListener('keydown',e=>{
  if(e.key==='Escape' && works.open) { closeWorks(); trigger.focus(); }
});

// Synchronize the tabs with native horizontal touch scrolling.
const viewTrack=document.querySelector('.views-grid');
const switches=Array.from(document.querySelectorAll('.view-switch [role=tab]'));
const panels=switches.map(tab=>byId(tab.getAttribute('aria-controls')));
const reduceMotion=matchMedia('(prefers-reduced-motion: reduce)');
let currentView=switches.findIndex(tab=>tab.getAttribute('aria-selected')==='true');
function activateView(index) {
  currentView=index;
  for(const [n,tab] of switches.entries()){
    tab.setAttribute('aria-selected',String(n===index));
    tab.tabIndex=n===index?0:-1;
    panels[n].inert=n!==index;
  }
}
function viewPosition(index) {
  return panels[index].getBoundingClientRect().left-viewTrack.getBoundingClientRect().left+viewTrack.scrollLeft;
}
function selectView(index,animated=true) {
  activateView(index);
  viewTrack.scrollTo({left:viewPosition(index),behavior:animated&&!reduceMotion.matches?'smooth':'instant'});
}
for(const [i,tab] of switches.entries()){
  tab.addEventListener('click',()=>selectView(i));
  tab.addEventListener('keydown',event=>{
    const next={ArrowLeft:(i+2)%3,ArrowRight:(i+1)%3,Home:0,End:2}[event.key];
    if(next===undefined)return;
    event.preventDefault();
    switches[next].focus({preventScroll:true});
    selectView(next);
  });
}
viewTrack.addEventListener('scroll',()=>{
  const snapped=panels.findIndex((_,i)=>Math.abs(viewPosition(i)-viewTrack.scrollLeft)<2);
  if(snapped>=0 && snapped!==currentView)activateView(snapped);
},{passive:true});
selectView(currentView,false);
new ResizeObserver(()=>selectView(currentView,false)).observe(viewTrack);

// A short final section may never reach the usual reading line.
const outline = document.querySelector('.outline');
const anchors = Array.from(outline.querySelectorAll('a'));
const destinations = anchors.map(link=>byId(link.hash.slice(1)));
const canvasLink = document.querySelector('.canvas-link');
if(location.protocol==='file:' && canvasLink.getAttribute('href')==='beta/') canvasLink.href='beta/index.html';
let selectedAnchor = anchors[0];
let outlineFrame;
function syncOutline() {
  outlineFrame = null;
  const bottom = scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
  const line = Math.min(170,innerHeight * .25);
  let current = 0;
  destinations.forEach((section,index)=>{
    if(section.getBoundingClientRect().top <= line) current=index;
  });
  const active = bottom ? anchors.at(-1) : anchors[current];
  if(active!==selectedAnchor) {
    selectedAnchor.removeAttribute('aria-current');
    active.setAttribute('aria-current','location');
    canvasLink.hash=active===anchors[0]?'':active.hash;
    selectedAnchor=active;
  }
}
function queueOutline() {
  if (outlineFrame==null) outlineFrame=requestAnimationFrame(syncOutline);
}
addEventListener('scroll',queueOutline,{passive:true});
addEventListener('resize',queueOutline);
new ResizeObserver(queueOutline).observe(document.querySelector('main'));
syncOutline();
