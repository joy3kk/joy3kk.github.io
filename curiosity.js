import './site-optimization.js?v=20261227-mobilefix';
import './portfolio-upgrades.js?v=20270101-p1';
import './notes-polish.js?v=20270101-notes-clean';

const KEY='lin-zhuona-curiosity-v1';
export function cleanClicks(value){return Number.isSafeInteger(value)&&value>=0?Math.min(value,1e12):0;}
export function parseClicks(raw){try{return cleanClicks(JSON.parse(raw)?.clicks);}catch{return 0;}}
export function progressFor(value){
  const total=cleanClicks(value);let xp=total,level=0,goal=10;
  while(xp>=goal){xp-=goal;level++;goal=Math.floor(goal*1.5);}
  return {total,level,xp,goal,ratio:xp/goal,remaining:goal-xp};
}
if(typeof document!=='undefined'){
  let clicks=0;
  const read=()=>{try{return parseClicks(localStorage.getItem(KEY));}catch{return clicks;}};
  const names=['Passing by','Curious visitor','Scene wanderer','World finder','Kindred maker'];
  function paint(previousLevel=-1){
    const p=progressFor(clicks);
    document.querySelectorAll('[data-xp-level]').forEach(n=>n.textContent='Lv '+p.level);
    document.querySelectorAll('[data-xp-total]').forEach(n=>n.textContent=p.total.toLocaleString('en'));
    document.querySelectorAll('[data-xp-current]').forEach(n=>n.textContent=p.xp);
    document.querySelectorAll('[data-xp-goal]').forEach(n=>n.textContent=p.goal);
    document.querySelectorAll('[data-xp-name]').forEach(n=>n.textContent=names[Math.min(4,Math.floor(p.level/2))]);
    document.querySelectorAll('[data-xp-progress]').forEach(n=>{n.max=p.goal;n.value=p.xp;n.setAttribute('aria-valuetext',p.xp+' of '+p.goal+' experience');});
    document.querySelectorAll('[data-xp-mark]').forEach(n=>n.setAttribute('aria-label','Open curiosity notebook, level '+p.level));
    const message=document.querySelector('[data-xp-message]');
    if(message&&previousLevel>=0)message.textContent=p.level>previousLevel?'A new level of curiosity. Level '+p.level+'.':'+1 experience';
    const orb=document.querySelector('[data-xp-trigger]');
    if(orb){orb.style.setProperty('--xp-turn',p.total*7+'deg');orb.style.setProperty('--xp-hue',260+(p.level%8)*9);}
  }
  clicks=read();paint();
  document.addEventListener('click',event=>{
    if(!event.isTrusted||event.button!==0)return;
    const previous=progressFor(clicks).level;
    clicks=cleanClicks(Math.max(clicks,read())+1);
    try{localStorage.setItem(KEY,JSON.stringify({v:1,clicks}));}catch{/* A restricted browser keeps this visit's progress in memory. */}
    paint(previous);
    const orb=document.querySelector('[data-xp-trigger]');
    if(orb&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
      orb.animate([{scale:'1'},{scale:'1.045',offset:.3},{scale:'1'}],{duration:400,easing:'ease-out'});
    }
  },{capture:true,passive:true});
  addEventListener('storage',event=>{if(event.key===KEY){clicks=read();paint();}});
  addEventListener('pageshow',()=>{clicks=read();paint();});
}
