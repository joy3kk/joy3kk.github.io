// Coordinates share the hero height as their unit, including the horizontal axis.
export const liquidConfig={count:36,duration:.55,rate:60,minRadius:.026,maxRadius:.05,minPressure:.48,maxSpeed:4,minDistance:1e-7};

export function createLiquidTrail(){
 const c=liquidConfig,capacity=c.count-1,stride=9;
 const history=new Float64Array(capacity*stride),live=new Float64Array(stride);
 const segments=new Float32Array(c.count*4),profiles=new Float32Array(c.count*4);
 const bounds=[0,0,0,0],result={count:0,bounds};
 let head=0,used=0,hasLive=false,connected=false,lastSample=-Infinity,lastAdvance=0;
 let px=0,py=0,pt=0,ax=0,ay=0,at=0,next=0;

 function make(x,y,time,target,offset){
  const dx=x-ax,dy=y-ay,length=Math.hypot(dx,dy);
  if(length<c.minDistance||!Number.isFinite(length))return false;
  const speed=Math.min(c.maxSpeed,length/Math.max(time-at,1e-6));
  target[offset]=ax;target[offset+1]=ay;target[offset+2]=x;target[offset+3]=y;
  target[offset+4]=Math.min(c.maxRadius,c.minRadius+speed*.006);
  target[offset+5]=Math.min(1,c.minPressure+speed*.18);
  target[offset+6]=dx/length*speed;target[offset+7]=dy/length*speed;target[offset+8]=time;
  return true;
 }
 function finish(){
  if(!hasLive)return;
  // ponytail: this ring covers a full 60 Hz lifetime; extreme re-entry/turn bursts
  // retire the oldest segment. Increase capacity if that case becomes visible.
  if(used===capacity){head=(head+1)%capacity;used--;}
  const offset=((head+used)%capacity)*stride;
  for(let i=0;i<stride;i++)history[offset+i]=live[i];
  used++;hasLive=false;
 }
 function output(source,offset,time,index){
  const age=Math.max(0,time-source[offset+8]);
  if(age>=c.duration)return index;
  const t=age/c.duration,fade=(1-t)*(1-t)*(1+2*t),o=index*4;
  const radius=source[offset+4];
  for(let i=0;i<4;i++)segments[o+i]=source[offset+i];
  profiles[o]=radius;profiles[o+1]=source[offset+5]*fade;
  profiles[o+2]=source[offset+6];profiles[o+3]=source[offset+7];
  bounds[0]=Math.min(bounds[0],source[offset]-radius*3,source[offset+2]-radius*3);
  bounds[1]=Math.min(bounds[1],source[offset+1]-radius*3,source[offset+3]-radius*3);
  bounds[2]=Math.max(bounds[2],source[offset]+radius*3,source[offset+2]+radius*3);
  bounds[3]=Math.max(bounds[3],source[offset+1]+radius*3,source[offset+3]+radius*3);
  return index+1;
 }
 return {segments,profiles,
  sample(x,y,time){
   if(!Number.isFinite(Math.fround(x))||!Number.isFinite(Math.fround(y))||!Number.isFinite(time)||time<lastSample)return;
   lastSample=time;
   if(!connected||time-pt>.12){
    finish();px=ax=x;py=ay=y;pt=at=time;next=time+1/c.rate;connected=true;return;
   }
   const hx=px-ax,hy=py-ay,dx=x-px,dy=y-py;
   const incoming=Math.hypot(dx,dy),pending=Math.hypot(hx,hy);
   if(hasLive&&incoming>=c.minDistance&&pending>=c.minDistance&&hx*dx+hy*dy<pending*incoming*.5){
    // Preserve a sharp corner before the next fixed-time sample closes its bin.
    finish();ax=px;ay=py;at=pt;
   }
   while(next<=time){
    const t=(next-pt)/Math.max(time-pt,1e-6),xAt=px+(x-px)*t,yAt=py+(y-py)*t;
    hasLive=make(xAt,yAt,next,live,0);finish();
    ax=xAt;ay=yAt;at=next;next+=1/c.rate;
   }
   hasLive=make(x,y,time,live,0);px=x;py=y;pt=time;
  },
  advance(time){
   time=Number.isFinite(time)?Math.max(time,lastAdvance):lastAdvance;lastAdvance=time;
   segments.fill(0);profiles.fill(0);
   while(used&&time-history[head*stride+8]>=c.duration){head=(head+1)%capacity;used--;}
   bounds[0]=bounds[1]=Infinity;bounds[2]=bounds[3]=-Infinity;
   let count=0;
   for(let i=0;i<used;i++)count=output(history,((head+i)%capacity)*stride,time,count);
   if(hasLive)count=output(live,0,time,count);
   result.count=count;if(!count)bounds.fill(0);
   return result;
  },
  leave(){finish();connected=false;},
  reset(){
   head=used=0;hasLive=connected=false;lastSample=-Infinity;lastAdvance=0;
   history.fill(0);live.fill(0);segments.fill(0);profiles.fill(0);bounds.fill(0);result.count=0;
  }
 };
}
