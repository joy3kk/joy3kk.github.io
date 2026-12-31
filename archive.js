import {watchVideo} from './media.js?v=20261031-interactions';
document.querySelectorAll('video').forEach(watchVideo);
const grid=document.querySelector('#project-grid');
if(grid){
  const cards=[...grid.querySelectorAll('.archive-card')];
  const state={category:'all',query:''};
  const countNode=document.querySelector('[data-result-count]');
  const apply=()=>{
    let count=0;
    cards.forEach(card=>{
      const text=card.textContent.toLowerCase();
      const show=(state.category==='all'||card.dataset.group===state.category)&&(!state.query||text.includes(state.query));
      card.hidden=!show;
      if(show) count++;
    });
    grid.dataset.category=state.category;
    if(countNode) countNode.textContent=String(count).padStart(2,'0');
  };
  document.querySelectorAll('[data-filter]').forEach(button=>button.addEventListener('click',()=>{
    state.category=button.dataset.filter;
    document.querySelectorAll('[data-filter]').forEach(n=>n.setAttribute('aria-pressed',String(n===button)));
    apply();
  }));
  const search=document.querySelector('#archive-search');
  search?.addEventListener('input',()=>{state.query=search.value.trim().toLowerCase();apply();});
  apply();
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
