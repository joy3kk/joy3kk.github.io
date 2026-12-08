// Screen-space coordinates use viewport height as their common unit.
export const stretchConfig={count:33,radius:.17,maxStep:.032,lifetime:.18,duration:.24,rate:120};
export function createLocalStretch(){
 const {count,maxStep,lifetime,duration,rate}=stretchConfig,history=[],values=new Float32Array(count*4);
 let previous=null,anchor=null,next=0,live=null;
 function finish(){if(live){history.push(live);if(history.length>=count)history.shift();}live=null;}
 function stroke(a,b,time){
  const dx=b.x-a.x,dy=b.y-a.y,length=Math.hypot(dx,dy);
  const gain=length?maxStep*(1-Math.exp(-length/maxStep))/length:0;
  return {x:(a.x+b.x)/2,y:(a.y+b.y)/2,dx:dx*gain,dy:dy*gain,time};
 }
 return {values,
  sample(x,y,time){
   const point={x,y,time};
   if(!previous||time-previous.time>.12){finish();previous=anchor=point;next=time+1/rate;return;}
   if(time<previous.time)return;
   while(next<=time){
    const t=(next-previous.time)/Math.max(time-previous.time,1e-6);
    const at={x:previous.x+(x-previous.x)*t,y:previous.y+(y-previous.y)*t};
    history.push(stroke(anchor,at,next));if(history.length>=count)history.shift();
    anchor=at;next+=1/rate;
   }
   live=stroke(anchor,point,time);previous=point;
  },
  advance(time){
   values.fill(0);let index=0;
   // Inverse maps compose from the newest pull to the oldest pull.
   for(const s of [live,...history.slice().reverse()]){
    if(!s)continue;const age=Math.max(0,time-s.time);if(age>=duration)continue;
    const tail=Math.min(1,(duration-age)/.08),fade=tail*tail*(3-2*tail);
    const decay=Math.exp(-age/lifetime)*fade,offset=index++*4;
    values.set([s.x,s.y,s.dx*decay,s.dy*decay],offset);
   }
   return values;
  },
  leave(){finish();previous=null;},
  reset(){previous=null;anchor=null;live=null;history.length=0;values.fill(0);}
 };
}
export function sampleStretch(x,y,values){
 const radius2=stretchConfig.radius**2;
 for(let i=0;i<values.length;i+=4){
  const weight=Math.exp(-((x-values[i])**2+(y-values[i+1])**2)/radius2);
  x-=values[i+2]*weight;y-=values[i+3]*weight;
 }
 return [x,y];
}
