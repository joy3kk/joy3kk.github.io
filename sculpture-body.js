// A small critically damped body receives pointer impulses near the sculpture.
export function createSculptureBody() {
 const state={x:0,y:0,rx:0,ry:0,active:false};
 const names=['x','y','rx','ry'],limits=[.14,.10,.12,.12],frequencies=[11,11,9,9];
 const velocity=new Float64Array(4),impulse=new Float64Array(4);
 let connected=false,px=0,py=0,pt=-Infinity;
 const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
 function sample(x,y,time,hitX=0,hitY=0,hitWeight=0) {
  if(!Number.isFinite(x)||!Number.isFinite(y)||!Number.isFinite(time)||time<pt)return;
  const elapsed=time-pt,dx=x-px,dy=y-py,length=Math.hypot(dx,dy);
  const weight=Number.isFinite(hitWeight)?clamp(hitWeight,0,1):0;
  if(connected&&elapsed>0&&elapsed<=.12&&length>1e-8&&weight){
   const scale=weight*Math.min(1,8*elapsed/length),fx=dx*scale,fy=dy*scale;
   const hx=Number.isFinite(hitX)?clamp(hitX,-1,1):0,hy=Number.isFinite(hitY)?clamp(hitY,-1,1):0;
   impulse[0]+=fx*10;impulse[1]+=fy*8;
   impulse[2]+=-fy*4.4+fx*hy*.4;impulse[3]+=fx*4.4-fy*hx*.4;
   for(let i=0;i<4;i++)impulse[i]=clamp(impulse[i],-12,12);
  }
  px=x;py=y;pt=time;connected=true;
 }
 function advance(dt,time=pt) {
  dt=Number.isFinite(dt)?clamp(dt,0,.05):1/60;
  let activity=0;
  for(let i=0;i<4;i++){
   const key=names[i],omega=frequencies[i],q=state[key];
   const v=velocity[i]+(time-pt<=.2?impulse[i]:0),b=v+omega*q,e=Math.exp(-omega*dt);
   state[key]=(q+b*dt)*e;velocity[i]=(v-omega*b*dt)*e;impulse[i]=0;
   if(Math.abs(state[key])>limits[i]){
    state[key]=Math.sign(state[key])*limits[i];
    if(state[key]*velocity[i]>0)velocity[i]=0;
   }
   activity=Math.max(activity,Math.abs(state[key]),Math.abs(velocity[i])*.03);
  }
  state.active=activity>1e-5;
  if(!state.active){for(const key of names)state[key]=0;velocity.fill(0);}
  return state;
 }
 function reset(){for(const key of names)state[key]=0;state.active=false;velocity.fill(0);impulse.fill(0);connected=false;pt=-Infinity;}
 return {sample,advance,leave(){connected=false;},reset};
}
