document.querySelectorAll('[data-model]').forEach(model=>{
  const image=model.querySelector('img'),zoom=model.querySelector('[data-image]');
  const name=model.querySelector('figcaption>span').textContent;
  model.querySelectorAll('[data-model-angle]').forEach(button=>button.addEventListener('click',()=>{
    const view=button.dataset.modelAngle;
    model.querySelectorAll('[data-model-angle]').forEach(item=>item.setAttribute('aria-pressed',String(item===button)));
    const finished=view==='finished';
    image.src=finished?`assets/study-finished-${model.dataset.model}.png`:`assets/study-${model.dataset.model}-${view}.jpg`;
    image.alt=finished?`${name}, finished material render by Lin Zhuona`:`${name}, clay model render by Lin Zhuona, view ${view}`;
    zoom.dataset.image=image.src;
    zoom.dataset.caption=finished?`${name} / Finished material render / Modeling and material work by Lin Zhuona`:`${name} / Clay model render by Lin Zhuona / View 0${view}`;
    model.querySelector('.model-view-label').textContent=finished?'FINISHED MATERIAL RENDER':`CLAY MODEL / VIEW 0${view}`;
  }));
});

document.querySelector('a[href="#lion-process"]')?.addEventListener('click',()=>{
  document.querySelector('#lion-process').open=true;
});
