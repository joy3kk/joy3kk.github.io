// Motion is measured per second so a stroke feels the same at any refresh rate.
export function createRibbonResponse(maxForce=1.5){
 const response={x:0,y:0,forceX:0,forceY:0,strength:0,inside:false,time:-Infinity};
 let sampled=false;
 response.sample=(x,y,time)=>{
  const gap=time-response.time,dt=Math.max(1/240,gap);
  const vx=response.inside&&gap<.12?(x-response.x)/dt:0;
  const vy=response.inside&&gap<.12?(y-response.y)/dt:0;
  const magnitude=Math.hypot(vx,vy),scale=Math.min(.38,maxForce/Math.max(magnitude,.00001));
  response.forceX=vx*scale;response.forceY=vy*scale;
  response.strength=Math.max(response.strength,.2+Math.min(.7,magnitude*.16));
  response.x=x;response.y=y;response.time=time;response.inside=true;sampled=true;
 };
 response.advance=(dt,time)=>{
  if(!sampled){const decay=Math.exp(-dt*16);response.forceX*=decay;response.forceY*=decay;}
  if(!response.inside||time-response.time>.035)response.strength*=Math.exp(-dt*9);
  sampled=false;
 };
 response.leave=()=>{response.inside=false;};
 response.reset=()=>{response.inside=false;response.strength=0;response.forceX=0;response.forceY=0;sampled=false;response.time=-Infinity;};
 return response;
}

export function chooseFrameStride(refreshMs,coarse=false){return Math.max(1,Math.ceil(1000/(coarse?60:90)/refreshMs-.05));}

export function createFrameCadence(){
 let stable=0,lastChange=0;
 const cadence={extraStride:0,report({time,started,refreshMs,coarse=false,frameMs,p95,cpuMs,gpuMs}){
  const base=chooseFrameStride(refreshMs,coarse),limit=Math.max(base,Math.floor(34/refreshMs));
  cadence.extraStride=Math.min(cadence.extraStride,limit-base);
  const stride=base+cadence.extraStride,expected=refreshMs*stride;
  if(time-started>3000&&frameMs>expected*1.35&&p95>expected*1.7&&stride<limit){
   cadence.extraStride++;stable=0;lastChange=time;
  }else{
   const budget=refreshMs*(stride-1)*.7;
   const work=Math.max(0,...[cpuMs,gpuMs].filter(Number.isFinite));
   stable=cadence.extraStride&&frameMs<=expected*1.1&&p95<=expected*1.35&&work<budget?stable+1:0;
   if(stable>=4&&time-Math.max(started,lastChange)>=8000){cadence.extraStride--;stable=0;lastChange=time;}
  }
  return base+cadence.extraStride;
 }};
 return cadence;
}

// A bounded, damped body reacts to force rather than tracking cursor position.
export function createSculptureBody(){
 const body={x:0,y:0,rx:0,ry:0,vx:0,vy:0,vrx:0,vry:0};
 const axes=[['x','vx',18,.32,false],['y','vy',18,.24,true],['rx','vrx',-7,.19,true],['ry','vry',7,.24,false]];
 body.advance=(dt,fx,fy)=>{
  const steps=Math.max(1,Math.ceil(dt*120)),h=Math.min(dt,.05)/steps;
  for(let i=0;i<steps;i++){
   for(const [p,v,factor,limit,vertical] of axes){
    body[v]+=((vertical?fy:fx)*factor-body[p]*58-body[v]*10)*h;
    body[p]+=body[v]*h;
    if(Math.abs(body[p])>limit){body[p]=Math.sign(body[p])*limit;body[v]*=-.15;}
   }
  }
 };
 return body;
}
