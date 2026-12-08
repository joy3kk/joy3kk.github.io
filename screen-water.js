import * as THREE from './assets/three.module.min.js';

const vertex='varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}';
const fragment=/* glsl */`
uniform sampler2D uPrevious,uLow;
uniform vec2 uTexel,uBlur;
uniform vec4 uPath[32],uBrush[32];
uniform float uStep,uAspect,uZero;
uniform int uCount,uMode;
varying vec2 vUv;
vec4 decode(vec4 p){p.xy=(p.xy-uZero)*2.;return p;}
vec4 encode(vec4 p){p.xy=p.xy*.5+uZero;return p;}
vec2 gradient(vec2 p){
  float angle=fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453)*6.2831853;
  return vec2(cos(angle),sin(angle));
}
vec3 noiseDerivative(vec2 p){
  vec2 i=floor(p),f=fract(p),u=f*f*f*(f*(f*6.-15.)+10.),du=30.*f*f*(f-1.)*(f-1.);
  vec2 a=gradient(i),b=gradient(i+vec2(1.,0.)),c=gradient(i+vec2(0.,1.)),d=gradient(i+1.);
  vec4 v=vec4(dot(a,f),dot(b,f-vec2(1.,0.)),dot(c,f-vec2(0.,1.)),dot(d,f-1.));
  float k=v.x-v.y-v.z+v.w;
  vec2 derivative=mix(mix(a,b,u.x),mix(c,d,u.x),u.y)+du*(vec2(v.y-v.x,v.z-v.x)+u.yx*k);
  return vec3(mix(mix(v.x,v.y,u.x),mix(v.z,v.w,u.x),u.y),derivative);
}
void main(){
  if(uMode==1){
    gl_FragColor=texture2D(uPrevious,vUv)*.375
      +(texture2D(uPrevious,vUv-uBlur)+texture2D(uPrevious,vUv+uBlur))*.25
      +(texture2D(uPrevious,vUv-uBlur*2.)+texture2D(uPrevious,vUv+uBlur*2.))*.0625;
    return;
  }
  vec4 p;
  if(uMode==0){
    vec4 low=decode(texture2D(uLow,vUv));
    vec2 domain=gl_FragCoord.xy*.032;
    vec3 first=noiseDerivative(domain*(1.-low.xy*.5));
    vec2 folded=domain*(2.-low.xy*.5*(.5+first.x)+first.yz*.1);
    vec2 curl=noiseDerivative(folded).yz;
    vec2 backward=(-low.xy*9.+curl*(low.z+low.w)*2.2)*uTexel*uStep;
    p=decode(texture2D(uPrevious,vUv+backward));
    p.xy*=pow(.975,uStep);
    p.zw=max(vec2(0.),p.zw-max(vec2(.003922)*uStep,p.zw*(1.-pow(vec2(.95,.8),vec2(uStep)))));
  }else p=decode(texture2D(uPrevious,vUv));
  vec2 point=vec2(vUv.x*uAspect,vUv.y);
  for(int i=0;i<32;i++){
    if(i>=uCount)break;
    vec2 a=uPath[i].xy,b=uPath[i].zw,d=b-a;
    float radius=uBrush[i].z,steps=clamp(ceil(length(d)/radius*5.),1.,32.),f=0.;
    for(int j=0;j<32;j++){
      if(float(j)>=steps)break;
      vec2 offset=(point-a-d*(float(j)+.5)/steps)/radius;
      float r2=dot(offset,offset);
      if(r2<5.76)f+=exp(-2.*r2)/steps;
    }
    p.xy+=uBrush[i].xy*f;
    p.zw+=vec2(uBrush[i].w*f);
  }
  p.xy=clamp(p.xy,vec2(-.98),vec2(.98));p.zw=clamp(p.zw,0.,1.);
  gl_FragColor=encode(p);
}`;

// Feedback paint stays on the GPU. The blurred carrier transports the sharp
// field, so a turning stroke can fold into itself without a rigid surface mesh.
export function createScreenWater(renderer){
  const half=renderer.extensions.has('EXT_color_buffer_float'),zero=half ? .5 : 128/255;
  const options={type:half?THREE.HalfFloatType:THREE.UnsignedByteType,depthBuffer:false,stencilBuffer:false};
  let current=new THREE.WebGLRenderTarget(1,1,options),next=current.clone();
  const lowA=current.clone(),lowB=current.clone(),paths=Array.from({length:32},()=>new THREE.Vector4()),brushes=paths.map(()=>new THREE.Vector4());
  const uniforms={uPrevious:{value:null},uLow:{value:lowB.texture},uTexel:{value:new THREE.Vector2(1,1)},uBlur:{value:new THREE.Vector2()},uPath:{value:paths},uBrush:{value:brushes},uStep:{value:1},uAspect:{value:1},uZero:{value:zero},uCount:{value:0},uMode:{value:0}};
  const scene=new THREE.Scene(),camera=new THREE.OrthographicCamera(-1,1,1,-1,0,1);
  scene.add(new THREE.Mesh(new THREE.PlaneGeometry(2,2),new THREE.ShaderMaterial({vertexShader:vertex,fragmentShader:fragment,uniforms,depthTest:false,depthWrite:false})));
  const queue=new Float64Array(256*8),state={active:false,maxSpeed:0,maxWeight:0};
  let width=1,height=1,aspect=1,pixels=720,used=0,head=0,connected=false,px=0,py=0,pt=-Infinity,lastInput=-Infinity;
  const savedColor=new THREE.Color();
  function preserve(action){
    const target=renderer.getRenderTarget(),alpha=renderer.getClearAlpha();renderer.getClearColor(savedColor);
    const viewport=renderer.getViewport(new THREE.Vector4()),scissor=renderer.getScissorTest();
    renderer.setScissorTest(false);action();renderer.setRenderTarget(target);renderer.setClearColor(savedColor,alpha);renderer.setViewport(viewport);renderer.setScissorTest(scissor);
  }
  function pass(from,to,mode){uniforms.uPrevious.value=from.texture;uniforms.uMode.value=mode;renderer.setRenderTarget(to);renderer.setViewport(0,0,to.width/renderer.getPixelRatio(),to.height/renderer.getPixelRatio());renderer.render(scene,camera);}
  function reset(){
    used=head=0;connected=false;pt=lastInput=-Infinity;state.active=false;state.maxSpeed=state.maxWeight=0;
    preserve(()=>{renderer.setClearColor(new THREE.Color(zero,zero,0),0);for(const target of [current,next,lowA,lowB]){renderer.setRenderTarget(target);renderer.clear();}});
  }
  function resize(w,h,a,viewportHeight){
    width=Math.max(4,Math.min(512,Math.round(w)||128));height=Math.max(4,Math.min(256,Math.round(h)||72));
    aspect=Number.isFinite(a)&&a>0?Math.max(.1,Math.min(8,a)):width/height;pixels=Number.isFinite(viewportHeight)?Math.max(100,Math.min(4000,viewportHeight)):720;
    current.setSize(width,height);next.setSize(width,height);lowA.setSize(Math.ceil(width/2),Math.ceil(height/2));lowB.setSize(lowA.width,lowA.height);
    uniforms.uTexel.value.set(1/width,1/height);uniforms.uAspect.value=aspect;reset();
  }
  function sample(x,y,time,maxRadius=60){
    if(!Number.isFinite(x)||!Number.isFinite(y)||!Number.isFinite(time)||time<pt)return;
    x=Math.max(-.3,Math.min(aspect+.3,x));y=Math.max(-.3,Math.min(1.3,y));
    if(connected&&time-pt<=.25&&Math.hypot(x-px,y-py)>1e-7){
      // A bounded queue preserves coalesced hardware packets; 32 paths share each GPU pass.
      if(used===256){head=(head+1)%256;used--;}
      const i=((head+used)%256)*8;queue.set([px,py,x,y,Math.max(.001,time-pt),time,maxRadius,0],i);used++;lastInput=time;
    }
    px=x;py=y;pt=time;connected=true;
  }
  function advance(dt,time){
    if(!used&&!state.active)return state;
    const age=time-lastInput;
    if(age>2.8){reset();return state;}
    uniforms.uStep.value=Math.max(.06,Math.min(3,dt*60));
    preserve(()=>{
      uniforms.uCount.value=0;uniforms.uLow.value=current.texture;uniforms.uBlur.value.set(6/width,0);pass(current,lowA,1);
      uniforms.uLow.value=lowA.texture;uniforms.uBlur.value.set(0,6/height);pass(lowA,lowB,1);
      uniforms.uLow.value=lowB.texture;
      let first=true;
      do{
        let count=0;
        while(used&&count<32){
          const i=head*8,lag=Math.max(0,time-queue[i+5]);head=(head+1)%256;used--;
          if(lag>=.5)continue;
          const dx=queue[i+2]-queue[i],dy=queue[i+3]-queue[i+1],length=Math.hypot(dx,dy),duration=queue[i+4];
          const radius=Math.max(3/height,Math.min(queue[i+6],length/duration*pixels/60*.6)/pixels);
          const fade=Math.exp(-1.52*lag),ink=length/radius*1.8*Math.exp(-3.08*lag);
          paths[count].set(queue[i],queue[i+1],queue[i+2],queue[i+3]);brushes[count++].set(dx*height*.048*fade,dy*height*.048*fade,radius,ink);
        }
        uniforms.uCount.value=count;pass(current,next,first?0:2);[current,next]=[next,current];first=false;
      }while(used);
    });
    // Activity diagnostics are an input envelope; field values remain on the GPU.
    state.active=true;state.maxSpeed=Math.exp(-1.52*Math.max(0,age));state.maxWeight=Math.max(0,Math.exp(-3.08*Math.max(0,age))-.003922*Math.max(0,age)*60);
    return state;
  }
  return {get texture(){return current.texture;},get width(){return width;},get height(){return height;},zero,encoded:true,sample,advance,resize,reset,leave(){connected=false;}};
}
