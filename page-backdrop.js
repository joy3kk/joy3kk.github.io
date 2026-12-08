import './assets/html-to-image.min.js';

// Cache actual page pixels only after layout settles. The animated shader reads
// this texture; pointer movement never clones the DOM or reads pixels back.
export function createPageBackdrop(host,onCapture){
 const main=document.querySelector('main');
 let timer=0,busy=false,revision=0,captures=0,cached=null;
 const margin=160,namespace='http://www.w3.org/2000/svg';
 const properties=('display position top right bottom left width height min-width min-height max-width max-height box-sizing margin padding border-top border-right border-bottom border-left border-radius background color opacity visibility z-index font font-kerning line-height letter-spacing word-spacing text-align text-transform text-decoration white-space text-shadow writing-mode vertical-align overflow overflow-x overflow-y flex flex-direction flex-wrap align-items align-self align-content justify-content justify-items justify-self gap grid-template-columns grid-template-rows grid-template-areas grid-auto-flow grid-auto-columns grid-auto-rows grid-column grid-row order transform transform-origin translate rotate scale perspective filter box-shadow object-fit object-position clip-path').split(' ');
 const stable='[data-flow-text]';
 async function capture(){
  timer=0;
  if(busy||document.hidden)return;
  const covered=cached&&cached.width===document.documentElement.clientWidth&&scrollY>=cached.top&&scrollY+innerHeight<=cached.top+cached.height;
  if((host.dataset.renderState==='active'&&covered)||document.body.classList.contains('touch-scrolling')){schedule();return;}
  busy=true;const token=revision,start=performance.now();
  const width=document.documentElement.clientWidth,height=innerHeight+margin*2;
  const top=scrollY-margin,mainTop=main.getBoundingClientRect().top+scrollY;
  const ratio=Math.min(devicePixelRatio,matchMedia('(pointer:coarse)').matches?1.5:2,Math.sqrt(8000000/(width*height)));
  host.dataset.pageRefraction='capturing';
  try{
   // Let the native image request establish the current cache entry first.
   // Embedding then reuses those bytes, including after an image update.
   const images=[...main.querySelectorAll('img')].filter(node=>{const b=node.getBoundingClientRect();return b.bottom>-margin&&b.top<innerHeight+margin;});
   if(images.some(node=>!node.complete)){host.dataset.pageRefraction='waiting-images';return;}
   const svgUrl=await globalThis.htmlToImage.toSvg(main,{width,height:main.offsetHeight,fontEmbedCSS:'',includeStyleProperties:properties,fetchRequestInit:{cache:'force-cache'},filter:node=>{
    if(!(node instanceof Element))return true;
    if(node.matches('canvas,script,style,.sculpture-fallback'))return false;
    // Offscreen blocks retain their measured boxes; their descendants need no
    // rasterization or image fetch until that block enters the capture window.
    const parent=node.parentElement;
    if(parent&&parent!==main){const b=parent.getBoundingClientRect();if(b.bottom<-margin||b.top>innerHeight+margin)return false;}
    if(node instanceof HTMLImageElement){const b=node.getBoundingClientRect();return node.naturalWidth>0&&b.bottom>-margin&&b.top<innerHeight+margin;}
    return true;
   }});
   if(token!==revision)return;
   const svg=new DOMParser().parseFromString(decodeURIComponent(svgUrl.slice(svgUrl.indexOf(',')+1)),'image/svg+xml').documentElement;
   svg.setAttribute('width',width);svg.setAttribute('height',height);
   svg.setAttribute('viewBox',`0 ${top-mainTop} ${width} ${height}`);
   svg.querySelector('foreignObject').setAttribute('height',main.offsetHeight);
   const style=document.createElementNS(namespace,'style');
   style.textContent=`${stable.split(',').flatMap(s=>[s,s+' *']).join(',')}{visibility:hidden!important}.hero{background:#e8e7f0!important}*{animation:none!important;transition:none!important}`;
   svg.prepend(style);
   const image=new Image();image.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(new XMLSerializer().serializeToString(svg));await image.decode();
   if(token!==revision)return;
   const canvas=document.createElement('canvas');canvas.width=Math.round(width*ratio);canvas.height=Math.round(height*ratio);
   const context=canvas.getContext('2d');context.fillStyle='#f7f6f2';context.fillRect(0,0,canvas.width,canvas.height);context.drawImage(image,0,0,canvas.width,canvas.height);
   cached={top,width,height};onCapture(canvas,cached);
   host.dataset.pageRefraction='cached';host.dataset.pageCaptureCount=String(++captures);
   host.dataset.pageCaptureMs=(performance.now()-start).toFixed(1);host.dataset.pageCaptureSize=`${canvas.width}x${canvas.height}`;
   host.dataset.pageCaptureRect=[top,width,height].join(',');
  }catch(error){host.dataset.pageRefraction='unavailable';host.dataset.pageCaptureError=error.name;}
  finally{busy=false;if(token!==revision)schedule();}
 }
 function schedule(){revision++;clearTimeout(timer);timer=setTimeout(capture,220);}
 addEventListener('scroll',schedule,{passive:true});addEventListener('resize',schedule,{passive:true});
 function imageReady(event){
  if(!(event.target instanceof HTMLImageElement)||!main.contains(event.target))return;
  const b=event.target.getBoundingClientRect();
  if(b.bottom>-margin&&b.top<innerHeight+margin){cached=null;schedule();}
 }
 document.addEventListener('load',imageReady,true);document.addEventListener('error',imageReady,true);
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)schedule();});
 document.fonts.ready.then(schedule);new ResizeObserver(schedule).observe(main);
 schedule();
 return {refresh:schedule};
}
