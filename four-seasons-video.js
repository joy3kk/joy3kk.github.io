import {seekVideo} from './media.js?v=20261031-interactions';

const video=document.querySelector('#seasons-demo');
const hero=document.querySelector('.film-hero');
const chapters=[...document.querySelectorAll('.film-chapters [data-demo-time]')];
video.controls=false;
video.addEventListener('play',()=>{hero.classList.add('has-started');video.controls=true;});
document.querySelector('[data-play-film]').addEventListener('click',()=>{
  video.controls=true;
  video.play().then(()=>video.focus()).catch(()=>{});
});
document.querySelectorAll('[data-demo-time]').forEach(button=>button.addEventListener('click',async()=>{
  button.disabled=true;
  video.controls=true;
  try{await seekVideo(video,Number(button.dataset.demoTime));await video.play();}
  catch{/* The shared media helper presents loading and retry status. */}
  finally{button.disabled=false;}
}));
video.addEventListener('timeupdate',()=>{
  const active=chapters.findLast(button=>video.currentTime>=Number(button.dataset.demoTime));
  chapters.forEach(button=>button.setAttribute('aria-pressed',String(button===active)));
});

const seasons={
  spring:{name:'Spring',label:'Spring — mist and soft light.',description:'Mist settles between the trees, softening the distance and the light.'},
  summer:{name:'Summer',label:'Summer — clear weather and a drying surface.',description:'Clear skies. Rain stops, the ground dries slowly, and accumulated snow begins to recede.'},
  autumn:{name:'Autumn',label:'Autumn — rain and wet ground.',description:'Rain moves through the courtyard. Surfaces grow wet, and droplets slide over the windows.'},
  winter:{name:'Winter',label:'Winter — snowfall and accumulating surface snow.',description:'Snow gradually covers the ground. Contact leaves a persistent trail through the courtyard.'}
};
const tabs=[...document.querySelectorAll('[data-season]')];
const panel=document.querySelector('#season-panel');
const image=document.querySelector('#season-image');
const zoom=panel.querySelector('[data-zoom]');
function selectSeason(button){
  const key=button.dataset.season,season=seasons[key];
  tabs.forEach(tab=>{const selected=tab===button;tab.setAttribute('aria-selected',String(selected));tab.tabIndex=selected?0:-1;});
  image.src=`assets/four-seasons/${key}.webp`;image.alt=season.label;
  zoom.dataset.zoom=image.getAttribute('src');zoom.dataset.caption=season.label;zoom.setAttribute('aria-label',`Enlarge the ${key} capture`);
  document.querySelector('#season-name').textContent=season.name;
  document.querySelector('#season-description').textContent=season.description;
  panel.setAttribute('aria-labelledby',button.id);
}
tabs.forEach((button,index)=>{
  button.addEventListener('click',()=>selectSeason(button));
  button.addEventListener('keydown',event=>{
    let next;
    if(event.key==='ArrowRight')next=(index+1)%tabs.length;
    else if(event.key==='ArrowLeft')next=(index-1+tabs.length)%tabs.length;
    else if(event.key==='Home')next=0;
    else if(event.key==='End')next=tabs.length-1;
    else return;
    event.preventDefault();selectSeason(tabs[next]);tabs[next].focus();
  });
});
