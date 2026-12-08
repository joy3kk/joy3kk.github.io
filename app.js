const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const fine = matchMedia('(pointer: fine)');
const cursor = document.querySelector('.custom-cursor');
let pointerX=0,pointerY=0,cursorFrame=0;
function placeCursor(){cursorFrame=0;if(cursor?.classList.contains('active'))cursor.style.transform=`translate3d(${pointerX}px,${pointerY}px,0) translate(-50%,-50%)`;}
if(cursor)document.addEventListener('pointermove',e=>{
 if(e.pointerType==='touch'||!fine.matches||reduced.matches)return;
 pointerX=e.clientX;pointerY=e.clientY;
 if(cursor.classList.contains('active')&&!cursorFrame)cursorFrame=requestAnimationFrame(placeCursor);
},{passive:true});

// Native vertical panning owns touch scrolling; artwork resumes after momentum settles.
const coarse=matchMedia('(pointer:coarse)');
let scrollTimer=0,touchStart=null;
function scrolling(active){
 clearTimeout(scrollTimer);
 if(document.body.classList.contains('touch-scrolling')!==active){
  document.body.classList.toggle('touch-scrolling',active);
  document.dispatchEvent(new CustomEvent('portfolio-scroll',{detail:active}));
 }
 if(active)scrollTimer=setTimeout(()=>scrolling(false),160);
}
addEventListener('scroll',()=>{cursor?.classList.remove('active');if(coarse.matches)scrolling(true);},{passive:true});
addEventListener('scrollend',()=>scrolling(false),{passive:true});
document.addEventListener('pointerdown',e=>{if(e.pointerType==='touch'&&e.isPrimary!==false)touchStart={id:e.pointerId,x:e.clientX,y:e.clientY,axis:null};},{passive:true});
document.addEventListener('pointermove',e=>{
 if(e.pointerId!==touchStart?.id)return;
 const x=Math.abs(e.clientX-touchStart.x),y=Math.abs(e.clientY-touchStart.y);
 if(!touchStart.axis){
  if(x>=8&&x>=y*1.15)touchStart.axis='horizontal';
  else if(y>8&&y>x)touchStart.axis='vertical';
  if(touchStart.axis)document.dispatchEvent(new CustomEvent('portfolio-gesture',{detail:touchStart.axis}));
 }
 if(touchStart.axis==='vertical')scrolling(true);
},{passive:true});
for(const type of ['pointerup','pointercancel'])document.addEventListener(type,e=>{if(e.pointerId===touchStart?.id)touchStart=null;},{passive:true});
document.addEventListener('visibilitychange',()=>{if(document.hidden){cursor?.classList.remove('active');touchStart=null;scrolling(false);}},{passive:true});

document.querySelectorAll('.tilt').forEach(el=>{
 let bounds=null,frame=0,x=0,y=0;
 const reset=()=>{cursor?.classList.remove('active');if(!bounds&&!frame)return;cancelAnimationFrame(frame);frame=0;bounds=null;el.style.setProperty('--rx','0deg');el.style.setProperty('--ry','0deg');};
 el.addEventListener('pointermove',e=>{
  if(e.pointerType==='touch'||!fine.matches||reduced.matches||document.body.classList.contains('motion-paused'))return;
  // The optical layer samples a stable page projection while the water moves.
  if(!document.body.classList.contains('home-flow-ready')||!el.classList.contains('work-visual')){
   bounds??=el.getBoundingClientRect();x=e.clientX;y=e.clientY;
   if(!frame)frame=requestAnimationFrame(()=>{frame=0;el.style.setProperty('--rx',(-(y-bounds.top)/bounds.height+.5)*7+'deg');el.style.setProperty('--ry',((x-bounds.left)/bounds.width-.5)*11+'deg');});
  }
  if(cursor&&!el.classList.contains('phone-stage')&&!el.classList.contains('editorial-stage'))cursor.classList.add('active');
 },{passive:true});
 for(const type of ['pointerleave','pointercancel'])el.addEventListener(type,reset);
 addEventListener('scroll',reset,{passive:true});addEventListener('resize',reset);
});
document.querySelectorAll('.magnetic').forEach(el=>{
 let bounds=null,frame=0,x=0,y=0;
 const reset=()=>{if(!bounds&&!frame)return;cancelAnimationFrame(frame);frame=0;bounds=null;el.style.transform='';};
 el.addEventListener('pointermove',e=>{if(e.pointerType==='touch'||!fine.matches||reduced.matches)return;bounds??=el.getBoundingClientRect();x=e.clientX;y=e.clientY;if(!frame)frame=requestAnimationFrame(()=>{frame=0;el.style.transform=`translate3d(${(x-bounds.left-bounds.width/2)*.13}px,${(y-bounds.top-bounds.height/2)*.2}px,0)`});},{passive:true});
 for(const type of ['pointerleave','pointercancel'])el.addEventListener(type,reset);
 addEventListener('scroll',reset,{passive:true});addEventListener('resize',reset);
});
const imageDialog=document.querySelector('#image-dialog');
document.querySelectorAll('[data-image]').forEach(b=>b.addEventListener('click',()=>{const img=document.querySelector('#lightbox-image');img.src=b.dataset.image;img.alt=b.dataset.caption;document.querySelector('#lightbox-caption').textContent=b.dataset.caption;imageDialog.showModal()}));
document.querySelectorAll('dialog').forEach(d=>{d.querySelector('.dialog-close').addEventListener('click',()=>d.close());d.addEventListener('click',e=>{if(e.target===d){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()}})});
const stage=document.querySelector('#sculpture');
if(stage)import('./sculpture.js?v=20261029-monhualisa').then(({createSculpture})=>createSculpture(stage,reduced)).catch(error=>console.warn('Using the static sculpture fallback',error));
