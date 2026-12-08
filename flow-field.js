// RG stores velocity in viewport heights/second; BA stores persistent and recent ink.
export const flowConfig={maxVelocity:4,velocityDecay:2.3,weightDecay:3.4,recentDecay:11,confinement:6.5,advection:.85,curlAdvection:.7,pressureIterations:16,settle:.0003};

const gradients=[[1,0],[-1,0],[0,1],[0,-1],[.70710678,.70710678],[-.70710678,.70710678],[.70710678,-.70710678],[-.70710678,-.70710678]];
function noiseCurl(x,y,seed){
 const ix=Math.floor(x),iy=Math.floor(y),fx=x-ix,fy=y-iy;
 const direction=(x,y)=>{let h=Math.imul(x,374761393)^Math.imul(y,668265263)^seed;h=Math.imul(h^(h>>>13),1274126177);return gradients[(h^(h>>>16))&7];};
 const a=direction(ix,iy),b=direction(ix+1,iy),c=direction(ix,iy+1),d=direction(ix+1,iy+1);
 const u=fx*fx*fx*(fx*(fx*6-15)+10),v=fy*fy*fy*(fy*(fy*6-15)+10);
 const du=30*fx*fx*(fx-1)*(fx-1),dv=30*fy*fy*(fy-1)*(fy-1);
 const va=a[0]*fx+a[1]*fy,vb=b[0]*(fx-1)+b[1]*fy,vc=c[0]*fx+c[1]*(fy-1),vd=d[0]*(fx-1)+d[1]*(fy-1);
 const low=va+(vb-va)*u,high=vc+(vd-vc)*u;
 const lowX=a[0]+(b[0]-a[0])*u+(vb-va)*du,highX=c[0]+(d[0]-c[0])*u+(vd-vc)*du;
 const derivativeX=lowX+(highX-lowX)*v;
 const lowY=a[1]+(b[1]-a[1])*u,highY=c[1]+(d[1]-c[1])*u;
 const derivativeY=lowY+(highY-lowY)*v+(high-low)*dv;
 return [derivativeY,-derivativeX];
}

export function createFlowField(width=128,height=72,aspect=width/height,viewportHeight=710){
 const capacity=256,stride=8,queue=new Float64Array(capacity*stride),result={active:false,maxSpeed:0,maxWeight:0};
 const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
 let data,scratch,vorticity,carrier,pressure,divergence,falloffX,falloffY,w,h,ratio,pixels,head=0,used=0,connected=false,live=false,px=0,py=0,pt=-Infinity,lastDx=0,lastDy=0;
 function resize(width,height,aspect,viewportHeight=710){
  w=clamp(Math.round(width)||128,4,256);h=clamp(Math.round(height)||72,4,256);
  ratio=clamp(Number.isFinite(aspect)&&aspect>0?aspect:w/h,.1,8);
  pixels=clamp(Number.isFinite(viewportHeight)?viewportHeight:710,100,4000);
  data=new Float32Array(w*h*4);scratch=new Float32Array(data.length);vorticity=new Float32Array(w*h);carrier=new Float32Array(w*h*2);falloffX=new Float32Array(w);falloffY=new Float32Array(h);
  pressure=new Float32Array(w*h);divergence=new Float32Array(w*h);
  // Perpendicular gradient noise supplies smooth, nonperiodic circulation.
  // Frequencies are normalized so each octave retains a bounded flow speed.
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){
   const px=(x+.5)/w*ratio,py=(y+.5)/h,o=(y*w+x)*2;
   for(const [frequency,gain,seed] of [[3.8,.65,17],[8.3,.32,83],[16.7,.14,193]]){
    const [vx,vy]=noiseCurl(px*frequency,py*frequency,seed);
    carrier[o]+=vx*gain;carrier[o+1]+=vy*gain;
   }
  }
  reset();
 }
 function reset(){data.fill(0);scratch.fill(0);vorticity.fill(0);queue.fill(0);head=used=0;connected=live=false;pt=-Infinity;lastDx=lastDy=0;result.active=false;result.maxSpeed=result.maxWeight=0;}
 function sample(x,y,time){
  if(!Number.isFinite(x)||!Number.isFinite(y)||!Number.isFinite(time)||time<pt)return;
  x=clamp(x,-.3,ratio+.3);y=clamp(y,-.3,1.3);
  if(connected&&time-pt<=.25){
   const dx=x-px,dy=y-py,length=Math.hypot(dx,dy),previousLength=Math.hypot(lastDx,lastDy);
   if(length>1e-7){
    // ponytail: 256 segments hold a .25-second packet from a 1 kHz mouse;
    // exceptional larger bursts drop the oldest segment to bound work.
    if(used===capacity){head=(head+1)%capacity;used--;}
    const o=((head+used)%capacity)*stride;
    queue[o]=px;queue[o+1]=py;queue[o+2]=x;queue[o+3]=y;
    queue[o+4]=Math.min(25,length/Math.max(time-pt,1/1000));queue[o+5]=time;
    queue[o+6]=previousLength>1e-7?Math.atan2(lastDx*dy-lastDy*dx,lastDx*dx+lastDy*dy):0;
    queue[o+7]=length;used++;live=true;lastDx=dx;lastDy=dy;
   }
  }else lastDx=lastDy=0;
  px=x;py=y;pt=time;connected=true;
 }
 function splat(ax,ay,bx,by,speed,turn,length,age){
  const fast=Math.min(1,speed*pixels/6000),radiusMax=Math.max(40/pixels,ratio/20);
  // Resolve every brush with several field samples, including slow turns.
  const bend=Math.sin(turn*.5),radius=Math.max(1.6*Math.max(ratio/w,1/h),radiusMax*fast)*(1+.22*Math.abs(bend)),r2=radius*radius;
  const dx=bx-ax,dy=by-ay,steps=Math.max(1,Math.ceil(length/Math.max(.004,radius*.25)));
  const force=Math.exp(-flowConfig.velocityDecay*age),fade=Math.exp(-flowConfig.weightDecay*age);
  const ix=dx/steps*25*force,iy=dy/steps*25*force,ink=length/steps/radius*.55*fast*fade;
  for(let s=0;s<steps;s++){
   const x=ax+dx*(s+.5)/steps,y=ay+dy*(s+.5)/steps;
   const x0=clamp(Math.floor((x-radius*2.4)/ratio*w),0,w-1),x1=clamp(Math.ceil((x+radius*2.4)/ratio*w),0,w-1);
   const y0=clamp(Math.floor((y-radius*2.4)*h),0,h-1),y1=clamp(Math.ceil((y+radius*2.4)*h),0,h-1);
   for(let col=x0;col<=x1;col++){const ox=(col+.5)/w*ratio-x;falloffX[col]=Math.exp(-2*ox*ox/r2);}
   for(let row=y0;row<=y1;row++){const oy=(row+.5)/h-y;falloffY[row]=Math.exp(-2*oy*oy/r2);}
   for(let row=y0;row<=y1;row++)for(let col=x0;col<=x1;col++){
    const ox=(col+.5)/w*ratio-x,oy=(row+.5)/h-y,g=falloffX[col]*falloffY[row],o=(row*w+col)*4;
    // A local forward impulse lets pressure and existing circulation form the wake.
    data[o]+=ix*g;data[o+1]+=iy*g;
    // Half-angle saturation softens sharp reversals without delaying input.
    const curl=2*bend/steps*fast*3*force;
    data[o]+=-oy/radius*curl*g;data[o+1]+=ox/radius*curl*g;
    data[o+2]=1-(1-data[o+2])*Math.exp(-ink*g);
    data[o+3]=1-(1-data[o+3])*Math.exp(-ink*g*1.6);
   }
  }
 }
 function step(dt){
  const velocityDecay=Math.exp(-flowConfig.velocityDecay*dt),weightDecay=Math.exp(-flowConfig.weightDecay*dt),recentDecay=Math.exp(-flowConfig.recentDecay*dt);
  const diffusion=Math.min(.24,dt*9.5),sx=w/ratio,sy=h;
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){
   const o=(y*w+x)*4,wet=1-Math.exp(-data[o+2]*6);
   const drift=flowConfig.curlAdvection*wet;
   // The carried velocity bends the curl domain, so a reversal keeps folding
   // the existing wake instead of sliding it along a fixed background current.
   let curlX=0,curlY=0;
   if(drift>1e-6){
    const nx=clamp(x+data[o]*sx*.06,0,w-1),ny=clamp(y+data[o+1]*sy*.06,0,h-1),cx=Math.floor(nx),cy=Math.floor(ny),fx=nx-cx,fy=ny-cy;
    const ca=(cy*w+cx)*2,cb=(cy*w+Math.min(cx+1,w-1))*2,cc=(Math.min(cy+1,h-1)*w+cx)*2,cd=(Math.min(cy+1,h-1)*w+Math.min(cx+1,w-1))*2;
    curlX=(carrier[ca]*(1-fx)+carrier[cb]*fx)*(1-fy)+(carrier[cc]*(1-fx)+carrier[cd]*fx)*fy;
    curlY=(carrier[ca+1]*(1-fx)+carrier[cb+1]*fx)*(1-fy)+(carrier[cc+1]*(1-fx)+carrier[cd+1]*fx)*fy;
   }
   const bx=clamp(x-(data[o]*flowConfig.advection+curlX*drift)*dt*sx,0,w-1),by=clamp(y-(data[o+1]*flowConfig.advection+curlY*drift)*dt*sy,0,h-1);
   const x0=Math.floor(bx),y0=Math.floor(by),x1=Math.min(x0+1,w-1),y1=Math.min(y0+1,h-1),tx=bx-x0,ty=by-y0;
   const a=(y0*w+x0)*4,b=(y0*w+x1)*4,c0=(y1*w+x0)*4,d=(y1*w+x1)*4;
   const left=(y*w+Math.max(x-1,0))*4,right=(y*w+Math.min(x+1,w-1))*4,down=(Math.max(y-1,0)*w+x)*4,up=(Math.min(y+1,h-1)*w+x)*4;
   const edge=Math.min(1,(x+.5)/sx/.025,(w-x-.5)/sx/.025,(y+.5)/sy/.025,(h-y-.5)/sy/.025);
   for(let k=0;k<4;k++){
    const value=(data[a+k]*(1-tx)+data[b+k]*tx)*(1-ty)+(data[c0+k]*(1-tx)+data[d+k]*tx)*ty;
    const average=(data[left+k]+data[right+k]+data[down+k]+data[up+k])*.25;
    scratch[o+k]=(value+(average-value)*diffusion)*(k<2?velocityDecay:k===2?weightDecay:recentDecay)*edge;
   }
  }
  data.set(scratch);
  if(flowConfig.confinement>0){
   for(let y=1;y<h-1;y++)for(let x=1;x<w-1;x++){
    const i=y*w+x,o=i*4;
    vorticity[i]=(data[o+5]-data[o-3])*sx*.5-(data[o+w*4]-data[o-w*4])*sy*.5;
   }
   // Replenish resolved turning circulation without adding noise or new ink.
   const strength=flowConfig.confinement/Math.max(sx,sy);
   for(let y=1;y<h-1;y++)for(let x=1;x<w-1;x++){
    const i=y*w+x,o=i*4,omega=vorticity[i];
    if(Math.abs(omega)<1e-6||data[o+2]<1e-6)continue;
    const nx=(Math.abs(vorticity[i+1])-Math.abs(vorticity[i-1]))*sx*.5,ny=(Math.abs(vorticity[i+w])-Math.abs(vorticity[i-w]))*sy*.5;
    // A smooth force cap and relative gradient floor keep broad vortices soft.
    const normal=Math.sqrt(nx*nx+ny*ny+omega*omega*sx*sy*.0025)+1e-6;
    const gain=dt*2*Math.tanh(strength*omega*.5)*Math.min(1,data[o+2]*8)/normal;
    data[o]+=ny*gain;data[o+1]-=nx*gain;
   }
  }
 }
 function advance(dt,time){
  if(!live&&!used)return result;
  dt=Number.isFinite(dt)?clamp(dt,1/1000,.05):1/60;time=Number.isFinite(time)?time:pt;
  step(dt);
  while(used){const o=head*stride,age=Math.max(0,time-queue[o+5]);if(age<.5)splat(queue[o],queue[o+1],queue[o+2],queue[o+3],queue[o+4],queue[o+6],queue[o+7],age);head=(head+1)%capacity;used--;}
  // Project the local velocity before rendering: a quick reversal displaces
  // surrounding water instead of compressing the wake into a persistent strip.
  if(flowConfig.pressureIterations){
   const sx=w/ratio,sy=h,xx=sx*sx,yy=sy*sy,inverseDenominator=1/(2*(xx+yy));pressure.fill(0);
   for(let y=1;y<h-1;y++)for(let x=1;x<w-1;x++){
    const i=y*w+x,o=i*4;divergence[i]=((data[o+4]-data[o-4])*sx+(data[o+w*4+1]-data[o-w*4+1])*sy)*.5;
   }
   for(let n=0;n<flowConfig.pressureIterations;n++)for(let color=0;color<2;color++)for(let y=1;y<h-1;y++)for(let x=1+((y+color)&1);x<w-1;x+=2){
    const i=y*w+x;pressure[i]=((pressure[i-1]+pressure[i+1])*xx+(pressure[i-w]+pressure[i+w])*yy-divergence[i])*inverseDenominator;
   }
   for(let y=1;y<h-1;y++)for(let x=1;x<w-1;x++){
    const i=y*w+x,o=i*4;data[o]-=(pressure[i+1]-pressure[i-1])*sx*.5;data[o+1]-=(pressure[i+w]-pressure[i-w])*sy*.5;
   }
  }
  let maxSpeedSquared=0,maxWeight=0;const limitSquared=flowConfig.maxVelocity*flowConfig.maxVelocity;
  for(let o=0;o<data.length;o+=4){
   const speedSquared=data[o]*data[o]+data[o+1]*data[o+1];
   if(speedSquared>limitSquared){const scale=flowConfig.maxVelocity/Math.sqrt(speedSquared);data[o]*=scale;data[o+1]*=scale;}
   maxSpeedSquared=Math.max(maxSpeedSquared,Math.min(speedSquared,limitSquared));maxWeight=Math.max(maxWeight,data[o+2],data[o+3]);
  }
  let maxSpeed=Math.sqrt(maxSpeedSquared);
  if(Math.max(maxSpeed*.1,maxWeight)<flowConfig.settle){data.fill(0);live=false;maxSpeed=maxWeight=0;}
  result.active=live;result.maxSpeed=maxSpeed;result.maxWeight=maxWeight;return result;
 }
 resize(width,height,aspect,viewportHeight);
 return {get data(){return data;},get width(){return w;},get height(){return h;},get aspect(){return ratio;},sample,advance,resize,reset,leave(){connected=false;lastDx=lastDy=0;}};
}
