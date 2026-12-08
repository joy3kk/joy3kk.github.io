import {watchVideo} from './media.js?v=20261031-interactions';
document.querySelectorAll('video').forEach(watchVideo);
const grid=document.querySelector('#project-grid');
if(grid){
  const cards=[...grid.querySelectorAll('.archive-card')];
  document.querySelectorAll('[data-filter]').forEach(button=>button.addEventListener('click',()=>{
    const category=button.dataset.filter;let count=0;
    cards.forEach(card=>{const show=category==='all'||card.dataset.group===category;card.hidden=!show;if(show)count++;});
    grid.dataset.category=category;
    document.querySelectorAll('[data-filter]').forEach(n=>n.setAttribute('aria-pressed',String(n===button)));
    document.querySelector('[data-result-count]').textContent=String(count).padStart(2,'0');
  }));
}
const dialog=document.querySelector('#evidence-dialog');
if(dialog){
  const image=dialog.querySelector('img'),caption=dialog.querySelector('p');
  document.querySelectorAll('[data-zoom]').forEach(button=>button.addEventListener('click',()=>{
    image.src=button.dataset.zoom;image.alt=button.dataset.caption||'';caption.textContent=button.dataset.caption||'';dialog.showModal();
  }));
  dialog.querySelector('[data-close]').addEventListener('click',()=>dialog.close());
  dialog.addEventListener('click',event=>{if(event.target===dialog){const r=dialog.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)dialog.close();}});
  dialog.addEventListener('close',()=>{if(!dialog.open)image.removeAttribute('src');});
}
