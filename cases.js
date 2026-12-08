import {watchVideo} from './media.js?v=20261031-interactions';
document.querySelectorAll('video').forEach(watchVideo);
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
const motionButton = document.querySelector('.case-motion');
function updateMotion(paused) {
  document.body.classList.toggle('motion-paused', paused);
  motionButton?.setAttribute('aria-pressed', String(paused));
  const label = motionButton?.dataset.motionLabel || 'motion';
  if (motionButton) motionButton.textContent = paused ? `▶ Resume ${label}` : `Ⅱ Pause ${label}`;
}
updateMotion(reduceMotion.matches);
motionButton?.addEventListener('click', () => updateMotion(!document.body.classList.contains('motion-paused')));
reduceMotion.addEventListener('change', () => updateMotion(reduceMotion.matches));

const compare = document.querySelector('.image-compare');
const range = compare?.querySelector('input');
function updateComparison() {
  compare.style.setProperty('--split', range.value + '%');
  range.setAttribute('aria-valuetext', `Divider at ${range.value}%`);
}
range?.addEventListener('input', updateComparison);
document.querySelector('.compare-reset')?.addEventListener('click', () => { range.value = 50; updateComparison(); });

const effects = {
  "water": {
    "index": "01 / WATER",
    "title": "Give a water block depth and movement.",
    "copy": "Animated normals, view-dependent edges, scene refraction, depth color and intersection foam form the water material. Per-face refraction controls define where it is applied.",
    "image": "spike-water.webp",
    "alt": "SpikeBall cubic water volume in the actual level",
    "caption": "SpikeBall water volume / Original in-engine capture"
  },
  "spawn": {
    "index": "02 / ARRIVAL",
    "title": "Make arrival a readable change of state.",
    "copy": "Procedural noise and a height scan form an emissive edge, combined with vertex displacement, particles, local light and post-processing. The effect is connected to scene loading and player spawning, with configuration assets organizing its parameters.",
    "image": "spike-spawn.webp",
    "alt": "SpikeBall player arrival with emissive edges and particles",
    "caption": "SpikeBall player arrival / Detail from original in-engine capture"
  },
  "outline": {
    "index": "03 / RECOGNITION",
    "title": "Keep a character readable within the world.",
    "copy": "A character mask and scene color are sampled to calculate a screen-space outline and retain color close to the character edge. This capture shows the actual effect inside the project level.",
    "image": "spike-outline.webp",
    "alt": "SpikeBall mechanical character outline in the level",
    "caption": "SpikeBall character outline / Detail from original in-engine capture"
  }
};
const tabs = [...document.querySelectorAll('[data-effect]')];
function selectEffect(button) {
  const effect = effects[button.dataset.effect];
  tabs.forEach(tab => { const active = tab === button; tab.setAttribute('aria-selected', String(active)); tab.tabIndex = active ? 0 : -1; });
  document.querySelector('#effect-panel').setAttribute('aria-labelledby', button.id);
  document.querySelector('#effect-image').src = 'assets/' + effect.image;
  document.querySelector('#effect-image').alt = effect.alt;
  document.querySelector('#effect-index').textContent = effect.index;
  document.querySelector('#effect-title').textContent = effect.title;
  document.querySelector('#effect-copy').textContent = effect.copy;
  const zoom = document.querySelector('.effect-zoom'); zoom.dataset.image = 'assets/' + effect.image; zoom.dataset.caption = effect.caption; zoom.setAttribute('aria-label', 'Enlarge: ' + effect.alt);
}
tabs.forEach((tab, index) => {
  tab.addEventListener('click', () => selectEffect(tab));
  tab.addEventListener('keydown', event => {
    let next;
    if (event.key === 'ArrowRight') next = (index + 1) % tabs.length;
    if (event.key === 'ArrowLeft') next = (index + tabs.length - 1) % tabs.length;
    if (event.key === 'Home') next = 0;
    if (event.key === 'End') next = tabs.length - 1;
    if (next !== undefined) { event.preventDefault(); tabs[next].focus(); selectEffect(tabs[next]); }
  });
});

const lens = document.querySelector('.detail-lens');
const glass=lens?.querySelector('.lens-glass');
let lensFrame=0,lensBounds=null,lensX=0,lensY=0,lensSize=0;
lens?.addEventListener('pointermove', event => {
  if (event.pointerType === 'touch' || reduceMotion.matches || document.body.classList.contains('motion-paused')) return;
  if(!lensBounds){lensBounds=lens.getBoundingClientRect();lensSize=glass.offsetWidth;}
  lensX=event.clientX;lensY=event.clientY;
  if(!lensFrame)lensFrame=requestAnimationFrame(()=>{
    lensFrame=0;const rect=lensBounds;
    const x=Math.min(1,Math.max(0,(lensX-rect.left)/rect.width)),y=Math.min(1,Math.max(0,(lensY-rect.top)/rect.height));
    lens.style.setProperty('--lens-x',x*100+'%');lens.style.setProperty('--lens-y',y*100+'%');
    glass.style.backgroundSize=`${rect.width*2}px ${rect.height*2}px`;
    glass.style.backgroundPosition=`${lensSize/2-x*rect.width*2}px ${lensSize/2-y*rect.height*2}px`;
    lens.classList.add('is-looking');
  });
},{passive:true});
function resetLens(){cancelAnimationFrame(lensFrame);lensFrame=0;lensBounds=null;lens?.classList.remove('is-looking');}
for(const type of ['pointerleave','pointercancel'])lens?.addEventListener(type,resetLens);
addEventListener('scroll',resetLens,{passive:true});addEventListener('resize',resetLens);
