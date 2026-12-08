import {seekVideo} from './media.js?v=20261031-interactions';
import {createFlowArtwork} from './case-flow.js?v=20261031-interactions';

document.querySelectorAll('[data-flow-image]').forEach(host=>{
  createFlowArtwork(host).catch(error=>{host.dataset.flowReady='fallback';console.warn('Using the static project image fallback',error);});
});

const views=[...document.querySelectorAll('[data-view]')];
function selectView(button){
  views.forEach(item=>{const active=item===button;item.setAttribute('aria-selected',String(active));item.tabIndex=active?0:-1;document.getElementById(item.getAttribute('aria-controls')).hidden=!active;});
}
views.forEach((button,index)=>{
  button.addEventListener('click',()=>selectView(button));
  button.addEventListener('keydown',event=>{
    let next;
    if(event.key==='ArrowRight')next=(index+1)%views.length;
    if(event.key==='ArrowLeft')next=(index+views.length-1)%views.length;
    if(event.key==='Home')next=0;
    if(event.key==='End')next=views.length-1;
    if(next!==undefined){event.preventDefault();selectView(views[next]);views[next].focus();}
  });
});
const film=document.querySelector('#timeline-film');
document.querySelectorAll('[data-seek]').forEach(button=>button.addEventListener('click',()=>{
  seekVideo(film,Number(button.dataset.seek)).catch(()=>{});
}));

const opening=document.querySelector('.case-art-hero');
const header=document.querySelector('header.nav'),chapters=document.querySelector('.case-chapters');
function measureNavigation(){
  const navHeight=header?.getBoundingClientRect().height||0,chapterHeight=chapters?.getBoundingClientRect().height||0;
  const rootPadding=parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop)||0;
  document.body.style.setProperty('--case-nav-height',`${navHeight}px`);
  document.body.style.setProperty('--case-anchor-margin',`${Math.max(0,navHeight+chapterHeight+16-rootPadding)}px`);
  document.querySelectorAll('main>section[id]').forEach(section=>{
    const padding=parseFloat(getComputedStyle(section).paddingTop)||0;
    section.style.scrollMarginTop=`${navHeight+chapterHeight+16-rootPadding-padding}px`;
  });
}
const navigationObserver=new ResizeObserver(measureNavigation);
if(header)navigationObserver.observe(header);
if(chapters)navigationObserver.observe(chapters);
measureNavigation();
const motion=matchMedia('(prefers-reduced-motion: reduce)');
let openingFrame=0;
function updateOpening(){
  openingFrame=0;
  if(!opening)return;
  if(innerWidth<=650||motion.matches){opening.style.setProperty('--opening-progress','0');return;}
  if(document.body.classList.contains('motion-paused'))return;
  const bounds=opening.getBoundingClientRect();
  const distance=bounds.height-innerHeight;
  const progress=innerWidth>650 && !motion.matches ? Math.max(0,Math.min(1,-bounds.top/Math.max(1,distance))) : 0;
  opening.style.setProperty('--opening-progress',progress.toFixed(4));
}
function scheduleOpening(){if(!openingFrame)openingFrame=requestAnimationFrame(updateOpening);}
addEventListener('scroll',()=>{if(innerWidth>650&&!motion.matches)scheduleOpening();},{passive:true});
addEventListener('resize',scheduleOpening);
motion.addEventListener('change',scheduleOpening);
document.querySelector('.case-motion')?.addEventListener('click',scheduleOpening);
updateOpening();
