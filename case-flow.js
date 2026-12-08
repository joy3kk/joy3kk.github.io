import * as THREE from './assets/three.module.min.js';

const vertex = 'varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}';
export const simulation = /* glsl */`
precision highp float;
varying vec2 vUv;
uniform sampler2D uField;
uniform vec2 uTexel,uMouse,uPrevious;
uniform float uDt,uActive,uAspect,uNeutral,uInputScale,uBrushRadius;
void main(){
  vec2 velocity=(texture2D(uField,vUv).xy-uNeutral)*2.;
  vec2 back=vUv-velocity*uDt*.65;
  vec3 field=texture2D(uField,back).rgb;
  vec2 diffuse=(texture2D(uField,back+vec2(uTexel.x,0.)).xy+
    texture2D(uField,back-vec2(uTexel.x,0.)).xy+
    texture2D(uField,back+vec2(0.,uTexel.y)).xy+
    texture2D(uField,back-vec2(0.,uTexel.y)).xy)*.25;
  velocity=(mix(field.xy,diffuse,.08)-uNeutral)*2.*exp(-uDt*1.7);
  float dye=field.z*exp(-uDt*2.1);
  vec2 p=vUv*vec2(uAspect,1.), a=uPrevious*vec2(uAspect,1.), b=uMouse*vec2(uAspect,1.);
  vec2 segment=b-a;
  float amount=clamp(dot(p-a,segment)/(dot(segment,segment)+.00001),0.,1.);
  float distanceToStroke=length(p-a-segment*amount);
  vec2 force=clamp((uMouse-uPrevious)*3.,vec2(-.35),vec2(.35));
  float speed=length(segment)*uInputScale;
  float radius=uBrushRadius+min(speed,.10)*.11;
  float ink=exp(-distanceToStroke*distanceToStroke/(radius*radius))*uActive;
  velocity+=force*ink;
  dye=max(dye,ink*min(1.,speed*45.));
  gl_FragColor=vec4(clamp(velocity,-.8,.8)*.5+uNeutral,dye,1.);
}`;
const refraction = /* glsl */`
precision highp float;
varying vec2 vUv;
uniform sampler2D uImage,uField;
uniform float uRatio,uImageRatio,uNeutral;
uniform vec2 uTexel;
void main(){
  vec3 field=texture2D(uField,vUv).rgb;
  vec2 velocity=(field.xy-uNeutral)*2.;
  float left=texture2D(uField,vUv-vec2(uTexel.x,0.)).z;
  float right=texture2D(uField,vUv+vec2(uTexel.x,0.)).z;
  float bottom=texture2D(uField,vUv-vec2(0.,uTexel.y)).z;
  float top=texture2D(uField,vUv+vec2(0.,uTexel.y)).z;
  vec2 normal=vec2(right-left,top-bottom);
  vec2 displacement=velocity*.48+normal*.022;
  vec2 uv=vUv-displacement;
  float ratio=uRatio/uImageRatio;
  vec2 crop=ratio>1.?vec2(1.,1./ratio):vec2(ratio,1.);
  uv=(uv-.5)*crop+.5;
  vec2 dispersion=(normal*.009+velocity*.045)*crop;
  vec3 color;
  color.r=texture2D(uImage,clamp(uv+dispersion,.001,.999)).r;
  color.g=texture2D(uImage,clamp(uv,.001,.999)).g;
  color.b=texture2D(uImage,clamp(uv-dispersion,.001,.999)).b;
  color+=vec3(.025,.032,.04)*length(normal);
  color*=1.-field.z*.045;
  gl_FragColor=vec4(color,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

export async function createFlowArtwork(host) {
  // Keep the last frame visible while rendering is paused or the canvas is off screen.
  const renderer=new THREE.WebGLRenderer({antialias:false,alpha:false,powerPreference:'low-power',preserveDrawingBuffer:true});

  renderer.domElement.setAttribute('aria-hidden','true');
  const texture=await new THREE.TextureLoader().loadAsync(host.dataset.flowImage);
  texture.colorSpace=THREE.SRGBColorSpace;
  const resolution=192;
  const options={type:renderer.extensions.has('EXT_color_buffer_float')?THREE.HalfFloatType:THREE.UnsignedByteType,minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter,depthBuffer:false};
  const neutral=options.type===THREE.UnsignedByteType?128/255:.5;
  let current=new THREE.WebGLRenderTarget(resolution,resolution,options);
  let next=current.clone();
  for(const target of [current,next]){
    renderer.setRenderTarget(target);
    renderer.setClearColor(new THREE.Color(neutral,neutral,0),1);
    renderer.clear();
  }
  renderer.setRenderTarget(null);
  const texel=new THREE.Vector2(1/resolution,1/resolution);
  const mouse=new THREE.Vector2(-2,-2),previous=new THREE.Vector2(-2,-2);
  const simUniforms={uField:{value:current.texture},uTexel:{value:texel},uMouse:{value:mouse},uPrevious:{value:previous},uDt:{value:0},uActive:{value:0},uAspect:{value:1},uNeutral:{value:neutral},uInputScale:{value:1},uBrushRadius:{value:.014}};
  const imageUniforms={uImage:{value:texture},uField:{value:current.texture},uRatio:{value:1},uImageRatio:{value:texture.image.width/texture.image.height},uTexel:{value:texel},uNeutral:{value:neutral}};
  const geometry=new THREE.PlaneGeometry(2,2),camera=new THREE.Camera();
  const simScene=new THREE.Scene(),imageScene=new THREE.Scene();
  simScene.add(new THREE.Mesh(geometry,new THREE.ShaderMaterial({uniforms:simUniforms,vertexShader:vertex,fragmentShader:simulation})));
  imageScene.add(new THREE.Mesh(geometry,new THREE.ShaderMaterial({uniforms:imageUniforms,vertexShader:vertex,fragmentShader:refraction})));
  const reduce=matchMedia('(prefers-reduced-motion: reduce)');
  let raf=0,visible=true,last=0,inject=false,inside=false,settleUntil=0,renderClock=0,scrolling=false,bounds=null,touch=null;
  const paused=()=>reduce.matches||document.body.classList.contains('motion-paused');
  function draw(now){
    raf=0;
    if(scrolling||document.hidden)return;
    const interval=1000/60;
    if(!paused()&&now-renderClock<interval-.2){raf=requestAnimationFrame(draw);return;}
    renderClock=now-(now-renderClock)%interval;
    if(!paused()){
      simUniforms.uDt.value=Math.min(Math.max((now-last)/1000,0),.032);
      simUniforms.uActive.value=inject?1:0;
      simUniforms.uField.value=current.texture;
      renderer.setRenderTarget(next);renderer.render(simScene,camera);
      [current,next]=[next,current];imageUniforms.uField.value=current.texture;
      previous.copy(mouse);inject=false;
    }
    renderer.setRenderTarget(null);renderer.render(imageScene,camera);last=now;
    host.dataset.flowReady='true';
    host.dataset.renderState=paused()?'paused':now<settleUntil?'active':'idle';
    if(visible&&!paused()&&!document.hidden&&now<settleUntil)raf=requestAnimationFrame(draw);
  }
  function wake(){if(!raf&&visible&&!scrolling&&!document.hidden){last=performance.now();raf=requestAnimationFrame(draw);}}
  function resize(){bounds=null;const w=host.clientWidth,h=host.clientHeight;renderer.setPixelRatio(Math.min(devicePixelRatio,1.25,Math.sqrt(800000/Math.max(1,w*h))));renderer.setSize(w,h,false);imageUniforms.uRatio.value=simUniforms.uAspect.value=w/h;wake();}
  new ResizeObserver(resize).observe(host);
  new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;if(visible)wake();else{cancelAnimationFrame(raf);raf=0;}},{rootMargin:'80px'}).observe(host);
  new MutationObserver(()=>{inject=false;previous.copy(mouse);wake();}).observe(document.body,{attributes:true,attributeFilter:['class']});
  reduce.addEventListener('change',wake);
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)wake();else{cancelAnimationFrame(raf);raf=0;}});
  addEventListener('scroll',()=>bounds=null,{passive:true});
  document.addEventListener('portfolio-scroll',event=>{
    scrolling=event.detail;inject=false;inside=false;bounds=null;
    if(scrolling){cancelAnimationFrame(raf);raf=0;host.dataset.renderState='scrolling';}
    else wake();
  });
  function stroke(x,y,tap=false){
    if(paused()||scrolling)return;
    bounds??=host.getBoundingClientRect();
    mouse.set((x-bounds.left)/bounds.width,1-(y-bounds.top)/bounds.height);
    if(!inside){previous.copy(mouse);inside=true;}
    if(tap)previous.set(mouse.x-.018,mouse.y-.008);
    inject=true;settleUntil=performance.now()+3500;host.dataset.flow='moving';wake();
  }
  host.addEventListener('pointerdown',event=>{
    if(event.pointerType==='touch'&&event.isPrimary!==false)touch={id:event.pointerId,x:event.clientX,y:event.clientY,moved:false,axis:null};
  },{passive:true});
  host.addEventListener('pointermove',event=>{
    if(event.isPrimary===false)return;
    if(event.pointerType==='touch'){
      if(touch?.id!==event.pointerId)return;
      const x=Math.abs(event.clientX-touch.x),y=Math.abs(event.clientY-touch.y);
      if(Math.hypot(x,y)>8)touch.moved=true;
      if(!touch.axis){
        if(x>=8&&x>=y*1.15)touch.axis='horizontal';
        else if(y>8&&y>x)touch.axis='vertical';
      }
      if(touch.axis!=='horizontal')return;
    }
    stroke(event.clientX,event.clientY);
  },{passive:true});
  host.addEventListener('pointerup',event=>{if(touch?.id!==event.pointerId)return;if(!touch.moved)stroke(event.clientX,event.clientY,true);touch=null;},{passive:true});
  host.addEventListener('pointercancel',event=>{if(event.isPrimary===false||(touch&&event.pointerId!==touch.id))return;touch=null;inside=false;inject=false;});
  host.addEventListener('pointerleave',event=>{if(event.isPrimary===false)return;inside=false;bounds=null;host.dataset.flow='settling';});
  host.append(renderer.domElement);host.dataset.flowReady='loading';resize();
}
