import * as THREE from './assets/three.module.min.js';
import {createScreenWater} from './screen-water.js?v=20261028-meniscus';
import {createSculptureBody} from './sculpture-body.js?v=20261026-clear';
import {chooseFrameStride,createFrameCadence} from './ribbon-input.js?v=20261026-clear';
import {createPageBackdrop} from './page-backdrop.js?v=20261027-ready';
import {GLTFLoader} from './assets/GLTFLoader.js';

/**
 * Build one continuous twisted surface from a parametric centerline.
 * The loop follows the same idea as a DirectX/HLSL vertex shader: each
 * vertex is evaluated from (u, v), then the section is rotated around the
 * centerline to create the sculpture's single twist.
 */
export function makeRibbonGeometry(segments = 256, sides = 28) {
  const curve = new THREE.Curve();
  curve.getPoint = (u, target = new THREE.Vector3()) => {
    const t = u * Math.PI * 2;
    const x = 1.30 * Math.cos(t) + .20 * Math.cos(2 * t + .28);
    const y = .98 * Math.sin(t);
    const z = .46 * Math.sin(2 * t);
    return target.set(x, y, z);
  };
  const frames = curve.computeFrenetFrames(segments, true), positions = [], uvs = [], indices = [];
  const n = new THREE.Vector3(), b = new THREE.Vector3(), p = new THREE.Vector3();
  for (let i = 0; i <= segments; i++) {
    const u = i / segments, t = u * Math.PI * 2;
    curve.getPointAt(u, p);
    const twist = .72 * t + .12 * Math.sin(2 * t);
    n.copy(frames.normals[i]).multiplyScalar(Math.cos(twist)).addScaledVector(frames.binormals[i], Math.sin(twist));
    b.copy(frames.binormals[i]).multiplyScalar(Math.cos(twist)).addScaledVector(frames.normals[i], -Math.sin(twist));
    const width = .30 + .025 * Math.cos(t), depth = .14 + .012 * Math.sin(2 * t);
    for (let j = 0; j <= sides; j++) {
      const v = j / sides, phi = v * Math.PI * 2;
      if (i === segments) positions.push(positions[j * 3], positions[j * 3 + 1], positions[j * 3 + 2]);
      else positions.push(p.x + n.x * width * Math.cos(phi) + b.x * depth * Math.sin(phi),
        p.y + n.y * width * Math.cos(phi) + b.y * depth * Math.sin(phi),
        p.z + n.z * width * Math.cos(phi) + b.z * depth * Math.sin(phi));
      uvs.push(u, v);
      if (i < segments && j < sides) {
        const a = i * (sides + 1) + j, c = a + sides + 1;
        indices.push(a, a + 1, c, c, a + 1, c + 1);
      }
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2)); geometry.setIndex(indices); geometry.computeVertexNormals();
  const normals = geometry.attributes.normal;
  const average = (a, c) => {
    n.fromBufferAttribute(normals, a).add(b.fromBufferAttribute(normals, c)).normalize();
    normals.setXYZ(a, n.x, n.y, n.z); normals.setXYZ(c, n.x, n.y, n.z);
  };
  for (let i = 0; i <= segments; i++) average(i * (sides + 1), i * (sides + 1) + sides);
  for (let j = 0; j <= sides; j++) average(j, segments * (sides + 1) + j);
  geometry.computeBoundingSphere(); return geometry;
}

/**
 * A single triangular twist band inspired by the reference sculpture.
 * The centerline is sampled like a DirectX vertex shader and the strip is
 * given a narrow rounded edge so the top and underside read as one object.
 */
export function makeTwistedSculptureGeometry(segments = 96, sides = 48) {
  const positions = [], uvs = [], indices = [];
  const rows = segments + 1, columns = sides + 1;
  const point = (u, v) => {
    const span = Math.pow(Math.max(0, 1 - Math.abs(u)), .62);
    const curvedV = Math.sign(v) * Math.pow(Math.abs(v), .82);
    const centerX = -.22 * Math.max(u, 0) + .10 * Math.max(-u, 0);
    const bias = .18 * span * (.55 + .45 * curvedV);
    const sideCurve = .30 * span * (1 - u * u);
    const rightArc = .38 * span * Math.max(u, 0) * (1 - u) * Math.max(curvedV, 0);
    const x = centerX + 1.58 * span * curvedV + bias + sideCurve * (curvedV >= 0 ? .18 : -.32) + rightArc;
    const y = 1.58 * u + .13 * span * (1 - curvedV * curvedV) - .08 * span * curvedV * u + .18 * sideCurve * curvedV * (u > 0 ? -.8 : .2) - .22 * rightArc;
    const fold = .78 * u * span * (.76 * curvedV + .24 * (1 - curvedV * curvedV));
    const roll = .22 * span * curvedV * (1 - .35 * u);
    const dome = .32 * span * (1 - curvedV * curvedV) * Math.abs(u);
    const z = fold + roll + dome + .15 * rightArc + .045 * Math.exp(-(u * u) / .025) * (1 - .18 * curvedV * curvedV);
    return new THREE.Vector3(x, y, z);
  };
  for (let i = 0; i < rows; i++) {
    const u = -1 + 2 * i / segments;
    for (let j = 0; j < columns; j++) {
      const v = -1 + 2 * j / sides, p = point(u, v);
      positions.push(p.x, p.y, p.z); uvs.push((v + 1) * .5, (u + 1) * .5);
    }
  }
  for (let i = 0; i < segments; i++) for (let j = 0; j < sides; j++) {
    const a = i * columns + j, b = a + 1, c = a + columns, d = c + 1;
    indices.push(a, c, b, b, c, d);
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geometry.setIndex(indices); geometry.computeVertexNormals(); geometry.computeBoundingSphere();
  const colors = new Float32Array(positions.length);
  const setSurfacePalette = (topHex, bottomHex) => {
    const top = new THREE.Color(topHex), bottom = new THREE.Color(bottomHex), color = new THREE.Color();
    const normal = geometry.attributes.normal;
    for (let i = 0; i < geometry.attributes.position.count; i++) {
      const u = geometry.attributes.uv.getY(i), mix = Math.pow(1 - u, .78);
      color.copy(top).lerp(bottom, mix);
      const lift = .88 + .12 * Math.max(0, normal.getZ(i));
      colors[i * 3] = color.r * lift; colors[i * 3 + 1] = color.g * lift; colors[i * 3 + 2] = color.b * lift;
    }
    geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
    geometry.attributes.color.needsUpdate = true;
  };
  geometry.userData.setSurfacePalette = setSurfacePalette;
  setSurfacePalette(0x8f9bca, 0xeab19d);
  return geometry;
}

export const ribbonMotion = {breath:.018, drag:.07, push:.1, falloff:1.25, maxForce:1.5};

export function panelViewport(rect,width,height){
  return [rect.left/width,1-rect.bottom/height,rect.width/width,rect.height/height];
}
export function scrollCanvasCoversPanel(rect,delta,height){
  return rect.bottom<=0||rect.top>=height||(delta<=Math.max(0,rect.top)+.5&&delta+height>=Math.min(height,rect.bottom)-.5);
}

const flowFragment = /* glsl */`
uniform sampler2D uScene,uFlow,uPage;
uniform vec2 uCrop,uFlowTexel,uViewport;
uniform vec4 uPanel,uPageRect;
uniform float uPageReady,uAspect,uActive,uFlowEncoded,uFlowZero;
varying vec2 vUv;
float panelDistance(vec2 p){
  vec2 q=abs((p-uPanel.xy-uPanel.zw*.5)*uViewport)-uPanel.zw*uViewport*.5+6.;
  return length(max(q,0.))+min(max(q.x,q.y),0.)-6.;
}
vec4 flowAt(vec2 uv){
  vec2 p=uv/uFlowTexel-.5,f=fract(p),f2=f*f,f3=f2*f;
  vec2 w0=(1.-3.*f+3.*f2-f3)/6.,w1=(4.-6.*f2+3.*f3)/6.;
  vec2 w3=f3/6.,w2=1.-w0-w1-w3,g0=w0+w1,g1=w2+w3;
  vec2 a=(floor(p)-.5+w1/g0)*uFlowTexel,b=(floor(p)+1.5+w3/g1)*uFlowTexel;
  vec4 data=(texture2D(uFlow,a)*g0.x+texture2D(uFlow,vec2(b.x,a.y))*g1.x)*g0.y
           +(texture2D(uFlow,vec2(a.x,b.y))*g0.x+texture2D(uFlow,b)*g1.x)*g1.y;
  if(uFlowEncoded>.5)data.xy=(data.xy-uFlowZero)*2.;
  return data;
}
// All imagery uses one refractive coordinate system. Typography is native above it.
vec4 backgroundAt(vec2 p,float aa){
  vec2 uv=(p-uPanel.xy)/uPanel.zw;uv.x=(uv.x-uCrop.x)/uCrop.y;
  float sceneCoverage=step(0.,uv.x)*step(uv.x,1.)*step(0.,uv.y)*step(uv.y,1.);
  vec4 sampleColor=textureLod(uScene,clamp(uv,.0001,.9999),0.)*sceneCoverage;
  vec3 color=sampleColor.rgb/max(sampleColor.a,.0001);
  #ifdef TONE_MAPPING
    color=toneMapping(color);
  #endif
  color=linearToOutputTexel(vec4(color,1.)).rgb;
  color=mix(vec3(.9098039,.9058824,.9411765),color,sampleColor.a);
  float d=panelDistance(p);
  float panel=1.-smoothstep(-aa,aa,d);
  vec2 pageUv=(p-uPageRect.xy)/uPageRect.zw;
  float covered=step(0.,pageUv.x)*step(pageUv.x,1.)*step(0.,pageUv.y)*step(pageUv.y,1.)*uPageReady;
  vec3 page=textureLod(uPage,clamp(pageUv,0.,1.),0.).rgb;
  return vec4(mix(page,color,panel),mix(covered,1.,panel));
}
void main(){
  vec4 flow=flowAt(vUv)*uActive;
  float water=(flow.z+flow.w)*.5;
  vec2 velocity=flow.xy*water;
  float distance=panelDistance(vUv),momentum=length(velocity);
  // The moving source image supplies the water's interior. The optical contour
  // belongs to the local velocity field, never to a shaded height-map sheet.
  vec2 travel=-velocity*uFlowTexel*9.;
  travel*=mix(1.,min(1.,24./max(length(travel*uViewport),.0001)),smoothstep(0.,12.,distance));
  // Derivatives require every lane of the fragment quad, including dry pixels.
  // Compute them before any varying branch; conditional source reads use LOD 0.
  float aa=max(.5,fwidth(distance)*.6);
  float sourceAA=max(.5,fwidth(panelDistance(vUv+travel))*.6);
  float nearAA=max(.5,fwidth(panelDistance(vUv+travel*.88))*.6);
  float farAA=max(.5,fwidth(panelDistance(vUv+travel*1.12))*.6);
  float focusing=clamp((dFdx(travel.x)*uViewport.x+dFdy(travel.y)*uViewport.y)*.4,-.14,.08);
  float phase=-dot(velocity,vec2(1.))*40.;
  float filtered=exp(-.18*pow(fwidth(phase),2.));
  if(distance>1.&&momentum<1e-6){gl_FragColor=vec4(0.);return;}
  vec4 source=backgroundAt(vUv+travel,sourceAA);
  if(momentum>1e-6){
    source=source*.7+(backgroundAt(vUv+travel*.88,nearAA)+backgroundAt(vUv+travel*1.12,farAA))*.15;
    float thin=1.-smoothstep(.02,.62,water);
    float light=min(.10,max(abs(velocity.x),abs(velocity.y))*thin*2.);
    source.rgb+=sin(phase+vec3(0.,1.,2.))*light*filtered;
    source.rgb+=vec3(focusing*(1.-smoothstep(.22,.65,water)));
    if(distance>0.){
      // Pale page backgrounds need transmissive light, with ample highlight headroom.
      vec3 lighting=sin(phase+vec3(0.,1.,2.))*light*filtered+vec3(focusing*(1.-smoothstep(.22,.65,water)));
      float caustic=.1*focusing/(.035+abs(focusing))*(1.-.5*water);
      vec3 exteriorLight=vec3(min(caustic,0.)*.9+max(caustic,0.)*.35)
                        +sin(phase+vec3(0.,1.,2.))*light*filtered*.1;
      exteriorLight*=1.-exp(-momentum*20.);
      source.rgb+=(exteriorLight-lighting)*smoothstep(0.,12.,distance);
    }
  }
  float nativePanel=1.-smoothstep(-aa,aa,distance);
  float activity=1.-exp(-momentum*90.);
  float alpha=max(nativePanel,activity)*source.a;
  vec3 premultiplied=clamp(source.rgb,0.,1.)*alpha;
  if(distance>=12.){
    // Composite the optical change, so a cached flat background never becomes
    // an opaque painted shape. A zero change leaves the live page untouched.
    vec4 original=backgroundAt(vUv,aa);
    vec3 base=clamp(original.rgb,0.,1.),change=clamp(source.rgb,0.,1.)-base;
    vec3 coverage=max(change,vec3(0.))/max(vec3(1.)-base,vec3(.0001))
                 +max(-change,vec3(0.))/max(base,vec3(.0001));
    float opticalAlpha=clamp(max(coverage.r,max(coverage.g,coverage.b)),0.,1.);
    // Keep the optical difference premultiplied through the browser compositor.
    // Reconstructing straight RGB at tiny coverage amplifies channel quantization.
    float transmission=alpha*original.a;
    // Align coverage with the 8-bit drawing buffer before encoding its color.
    alpha=ceil(opticalAlpha*transmission*255.)/255.;
    premultiplied=clamp(base*alpha+change*transmission,0.,alpha);
  }
  gl_FragColor=alpha>1e-6?vec4(premultiplied,alpha):vec4(0.);
}
`;

export function createSculpture(host, reduced) {
  host.dataset.flowSolver='GPU feedback advection';
  let renderer;
  try { renderer = new THREE.WebGLRenderer({antialias:false, alpha:true, premultipliedAlpha:true, preserveDrawingBuffer:true, powerPreference:matchMedia('(pointer:fine)').matches?'high-performance':'low-power'}); }
  catch { return; }
  const coarse = matchMedia('(pointer:coarse)');
  renderer.outputColorSpace = THREE.SRGBColorSpace; renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.12;
  renderer.domElement.className='sculpture-canvas';renderer.domElement.setAttribute('aria-hidden','true');
  document.body.append(renderer.domElement);document.body.classList.add('home-flow-ready');
  const scene = new THREE.Scene(); renderer.setClearColor(0x000000, 0);
  const camera = new THREE.PerspectiveCamera(35, 1, .1, 100); camera.position.set(0, .1, 9.7);
  const room = new THREE.Scene(); room.background = new THREE.Color('#a29baa');
  function panel(color, intensity, x, y, z, sx, sy, sz) {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(sx, sy, sz), new THREE.MeshBasicMaterial({color:new THREE.Color(color).multiplyScalar(intensity)}));
    mesh.position.set(x, y, z); room.add(mesh);
  }
  panel('#fff9f5', 5, -3, 4, 3, 4, 4, .1); panel('#faf7ff', 3, 4, 1, 0, .1, 5, 4);
  panel('#302b36', .3, 0, 0, -5, 10, 10, .1); panel('#a8b9df', 2.5, -4, 0, -1, .1, 5, 6);
  panel('#f0b696', 1.2, 0, -3, 1, 6, .1, 4); panel('#ffffff', 3, 0, 5, 0, 8, .1, 8);
  const pmrem = new THREE.PMREMGenerator(renderer), env = pmrem.fromScene(room, .035);
  scene.environment = env.texture; pmrem.dispose(); room.traverse(object => { object.geometry?.dispose(); object.material?.dispose(); });
  const group = new THREE.Group(); scene.add(group);
  const geometry=makeTwistedSculptureGeometry();
  const pearl=new THREE.MeshPhysicalMaterial({color:0xffffff,vertexColors:true,metalness:.62,roughness:.23,clearcoat:.44,clearcoatRoughness:.17,envMapIntensity:1.12,side:THREE.DoubleSide});
  // Keep the procedural surface as a fallback while the downloaded Sketchfab mesh loads.
  const ribbon = new THREE.Mesh(geometry, pearl); ribbon.rotation.set(.08, -.34, -.03); group.add(ribbon);
  let importedMaterials=[];
  const loader=new GLTFLoader();
  loader.load(new URL('./assets/abstract-sculptural-form.glb',import.meta.url).href, gltf=>{
    const root=gltf.scene;
    const materials=[];
    root.traverse(part=>{
      if(!part.isMesh)return;
      part.castShadow=false;part.receiveShadow=false;
      const list=Array.isArray(part.material)?part.material:[part.material];
      list.forEach(material=>{
        if(!material)return;
        material.side=THREE.DoubleSide;
        material.envMapIntensity=1.15;
        material.color.set(0xffffff);
        material.vertexColors=true;
        material.metalness=.60;
        material.roughness=.24;
        materials.push(material);
      });
      const position=part.geometry.getAttribute('position');
      if(position){
        const colors=new Float32Array(position.count*3);
        const top=new THREE.Color(0x929dca),middle=new THREE.Color(0xe1deea),bottom=new THREE.Color(0xe9b09d),color=new THREE.Color();
        for(let i=0;i<position.count;i++){
          const y=THREE.MathUtils.clamp((position.getY(i)+1)*.5,0,1);
          if(y<.5)color.copy(bottom).lerp(middle,y*2);
          else color.copy(middle).lerp(top,(y-.5)*2);
          colors[i*3]=color.r;colors[i*3+1]=color.g;colors[i*3+2]=color.b;
        }
        part.geometry.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));
      }
    });
    root.rotation.set(.15,-.30,.02);
    root.scale.setScalar(1.72);
    importedRoot=root;
    ribbon.visible=false;
    group.add(root);
    importedMaterials=materials;
    host.dataset.shape='Sketchfab Abstract Sculptural Form';
    host.dataset.implementation='downloaded editable GLB mesh';
    host.setAttribute('aria-label','Interactive Sketchfab Abstract Sculptural Form. Move to stir; click or press Space to change material.');
    dirty=sceneDirty=true;wake();
  },undefined,error=>console.warn('Sketchfab GLB fallback',error));
  host.dataset.shape='Sketchfab Abstract Sculptural Form loading';
  host.dataset.implementation='downloaded editable GLB mesh with procedural fallback';
  const shadowCanvas = document.createElement('canvas'); shadowCanvas.width = shadowCanvas.height = 128;
  const context = shadowCanvas.getContext('2d'), gradient = context.createRadialGradient(64, 64, 0, 64, 64, 64);
  gradient.addColorStop(0, 'rgba(65,47,82,.18)'); gradient.addColorStop(1, 'rgba(65,47,82,0)'); context.fillStyle = gradient; context.fillRect(0, 0, 128, 128);
  const shadow = new THREE.Mesh(new THREE.PlaneGeometry(4.8, 1), new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(shadowCanvas), transparent:true, depthWrite:false}));
  shadow.position.set(1.68, -2, -1); scene.add(shadow);
  scene.add(new THREE.HemisphereLight(0xffffff, 0xa7a0b1, 1.55));
  const key = new THREE.DirectionalLight(0xfff7ed, 3); key.position.set(-3, 5, 5); scene.add(key);
  const fill = new THREE.DirectionalLight(0xb8c2ff, 1.55); fill.position.set(3, -1, 3); scene.add(fill);
  const target = new THREE.WebGLRenderTarget(1, 1, {type:renderer.extensions.has('EXT_color_buffer_float') ? THREE.HalfFloatType : THREE.UnsignedByteType, depthBuffer:true});
  target.samples=Math.min(coarse.matches?2:4,renderer.capabilities.maxSamples);
  const liquid=createScreenWater(renderer),body=createSculptureBody(),crop=new THREE.Vector2(0,1);
  const raycaster=new THREE.Raycaster(),pointerNdc=new THREE.Vector2(),hitPoint=new THREE.Vector3();
  const interactionPlane=new THREE.Plane(new THREE.Vector3(0,0,1),0);
  let pageTexture=new THREE.CanvasTexture(document.createElement('canvas'));
  pageTexture.minFilter=pageTexture.magFilter=THREE.LinearFilter;pageTexture.generateMipmaps=false;
  let pageCapture=null;
  const flowUniforms={uScene:{value:target.texture},uFlow:{value:liquid.texture},uFlowEncoded:{value:1},uFlowZero:{value:liquid.zero},uPage:{value:pageTexture},uPageRect:{value:new THREE.Vector4(0,0,1,1)},uPageReady:{value:0},uCrop:{value:crop},uFlowTexel:{value:new THREE.Vector2(1/128,1/72)},uViewport:{value:new THREE.Vector2(1,1)},uPanel:{value:new THREE.Vector4(0,0,1,1)},uAspect:{value:1},uActive:{value:0}};
  let canvasWidth=1,canvasHeight=1,sceneDraws=0,paintedTop=0,panelDirty=true;
  renderer.autoClear=false;
  const postScene = new THREE.Scene(), postCamera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const postMaterial = new THREE.ShaderMaterial({uniforms:flowUniforms, depthTest:false, depthWrite:false, vertexShader:'varying vec2 vUv; void main(){vUv=uv; gl_Position=vec4(position.xy,0.,1.);}', fragmentShader:flowFragment});
  postScene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), postMaterial));
  let qualityMode = document.documentElement.dataset.performanceMode || 'auto';
  let paused = reduced.matches || document.documentElement.dataset.motionMode === 'reduced', visible = true, inView = true, dirty = true, sceneDirty=true, animating = false, previous = 0;
  const anchor=new THREE.Vector3();
  let inside=false,color=0;
  let importedRoot=null,dragging=false,moved=false,startX=0,startY=0,dragLastX=0,dragLastY=0,touchAxis='pending';
  let dragTargetX=.15,dragTargetY=-.30,dragVelocityX=0,dragVelocityY=0;
  let raf=0,scrollRaf=0,reportFrames=0,lastDraw=0,scrolling=false,pointerEvent=null,pointerBounds=null,frameIndex=0,frameStride=1,lastCallback=0;
  const callbackTimes=[],cadence=createFrameCadence();let refreshMs=1000/60;
  const frameTimes=[];let renderCount=0,cpuTime=0,inputTime=0,inputCount=0;
  const gl=renderer.getContext(),gpuTimer=gl.getExtension('EXT_disjoint_timer_query_webgl2');let gpuQuery=null,gpuSamples=0,lastGpuSample=-Infinity,lastGpuRead=-Infinity;
  const started = performance.now(); let reportStart = started;
  function wake() { if (!raf && visible && !scrolling && !document.hidden) raf = requestAnimationFrame(frame); }
  function clearMotion(){liquid.reset();body.reset();inside=false;touchAxis='pending';}
  renderer.domElement.addEventListener('webglcontextrestored',()=>{sceneDirty=dirty=true;clearMotion();gpuQuery=null;gpuSamples=0;lastGpuSample=lastGpuRead=-Infinity;delete host.dataset.gpuMs;wake();});
  function updatePanel(){
    pointerBounds=host.getBoundingClientRect();
    flowUniforms.uPanel.value.set(...panelViewport(pointerBounds,canvasWidth,canvasHeight));
    host.dataset.panelRect=[pointerBounds.left,pointerBounds.top,pointerBounds.width,pointerBounds.height].map(x=>x.toFixed(1)).join(',');
    panelDirty=false;
  }
  function resize() {
    pageCapture=null;flowUniforms.uPageReady.value=0;
    const w = host.clientWidth, h = host.clientHeight, mobile = w < 650;
    const vw=document.documentElement.clientWidth,vh=innerHeight;
    const fieldHeight=Math.min(coarse.matches?112:192,Math.round(vh/(coarse.matches?6:4))),fieldWidth=Math.max(24,Math.round(fieldHeight*vw/vh));
    liquid.resize(fieldWidth,fieldHeight,vw/vh,vh);body.reset();
    host.dataset.flowGrid=`${liquid.width}x${liquid.height}`;
    flowUniforms.uFlowTexel.value.set(1/liquid.width,1/liquid.height);
    flowUniforms.uFlow.value=liquid.texture;
    pointerBounds = null;
    const ratio = qualityMode === 'low'
      ? (coarse.matches ? Math.min(devicePixelRatio, 1) : 1.25)
      : qualityMode === 'high'
        ? (coarse.matches ? Math.min(devicePixelRatio, 1.5) : 2)
        : (coarse.matches ? Math.min(devicePixelRatio, 1.5) : Math.min(Math.max(devicePixelRatio, 1.5), 2));
    const offset=Math.floor(w*(mobile?0:.32));
    renderer.setPixelRatio(ratio);renderer.setSize(vw,vh,false);
    canvasWidth=renderer.domElement.width/ratio;canvasHeight=renderer.domElement.height/ratio;
    const sceneWidth=Math.round(w*ratio),pixelOffset=Math.round(offset*ratio),pixelWidth=sceneWidth-pixelOffset;
    crop.set(pixelOffset/sceneWidth,pixelWidth/sceneWidth);
    renderer.domElement.style.width=`${vw}px`;renderer.domElement.style.height=`${vh}px`;
    camera.setViewOffset(w,h,w*crop.x,0,w*crop.y,h);
    host.dataset.renderSize = `${renderer.domElement.width}x${renderer.domElement.height}`;
    target.setSize(pixelWidth,Math.round(h*ratio));flowUniforms.uAspect.value=vw/vh;flowUniforms.uViewport.value.set(vw,vh);
    updatePanel();host.dataset.flowScope='viewport';host.dataset.sceneSize=`${target.width}x${target.height}`;
    host.dataset.pixelRatio=String(ratio);host.dataset.antialias=`MSAA ${target.samples}x + edge filter`;
    anchor.set(mobile ? .12 : 1.55, mobile ? (w < 380 ? -1.22 : -1.10) : .12, 0);group.position.copy(anchor);
    group.scale.setScalar(mobile ? (w < 380 ? .52 : .58) : .92);
    shadow.position.set(mobile ? .12 : 1.68, mobile ? -2.65 : -2, -1); dirty = sceneDirty = true; wake();
  }
  new ResizeObserver(resize).observe(host);addEventListener('resize',resize); resize();
  // Warm the solver before the first visible stroke, then present a zero field.
  const warmTime=performance.now()/1000;
  for(let i=0;i<6;i++){liquid.sample(.25+i*.008,.5,warmTime+i/60);liquid.advance(1/60,warmTime+i/60);}
  liquid.reset();host.dataset.flow = 'resting'; host.dataset.color = 'Blue ember';
  document.addEventListener('portfolio-gesture',event=>{touchAxis=event.detail;});
  document.addEventListener('pointermove', event => {
    if (event.isPrimary === false || paused || scrolling) return;
    if (dragging && Math.hypot(event.clientX-startX,event.clientY-startY)>8) moved=true;
    if(dragging&&importedRoot&&(event.pointerType!=='touch'||touchAxis==='horizontal')){
      const dx=event.clientX-dragLastX,dy=event.clientY-dragLastY;
      if(Math.abs(dx)+Math.abs(dy)>0){
        const gain=event.pointerType==='touch'?.004:.0045;
        dragTargetY=THREE.MathUtils.clamp(dragTargetY+dx*gain,-1.2,1.2);
        dragTargetX=THREE.MathUtils.clamp(dragTargetX+dy*gain,-.65,.65);
        dragVelocityY=dragVelocityY*.65+dx*gain*.35;
        dragVelocityX=dragVelocityX*.65+dy*gain*.35;
        moved=true;dirty=sceneDirty=true;wake();
      }
      dragLastX=event.clientX;dragLastY=event.clientY;
    }
    if (event.pointerType==='touch'&&(!dragging||touchAxis!=='horizontal'))return;
    const rect=pointerBounds??=host.getBoundingClientRect(),received=performance.now(),now=received/1000;
    const samples=event.getCoalescedEvents?.(),packet=samples?.length?samples:[event];
    const overHost=event.clientX>=rect.left&&event.clientX<=rect.right&&event.clientY>=rect.top&&event.clientY<=rect.bottom; if(overHost){if(!inside){liquid.leave();body.leave();}inside=true;}else{if(inside){liquid.leave();body.leave();}inside=false;}
    // Preserve the hardware path before the rendered frame coalesces cursor input.
    for(const sample of packet){
      const x=sample.clientX/canvasHeight,y=1-sample.clientY/canvasHeight;
      const localX=(sample.clientX-rect.left)/rect.height,localY=1-(sample.clientY-rect.top)/rect.height;
      const timestamp=sample.timeStamp/1000;
      // Coalesced samples keep their order even after a delayed browser packet.
      const time=Number.isFinite(timestamp)&&timestamp>=0&&timestamp<=now+.002?Math.min(timestamp,now):now;
      const inPanel=sample.clientX>=rect.left&&sample.clientX<=rect.right&&sample.clientY>=rect.top&&sample.clientY<=rect.bottom;
      liquid.sample(x,y,time,inPanel?60:30);
      pointerNdc.set(((localX/(rect.width/rect.height)-crop.x)/crop.y)*2-1,localY*2-1);
      raycaster.setFromCamera(pointerNdc,camera);
      let hx=0,hy=0,hitWeight=0;
      if(sample.clientX>=rect.left&&sample.clientX<=rect.right&&sample.clientY>=rect.top&&sample.clientY<=rect.bottom&&raycaster.ray.intersectPlane(interactionPlane,hitPoint)){
        hx=(hitPoint.x-anchor.x)/(group.scale.x*1.8);hy=(hitPoint.y-anchor.y)/(group.scale.y*2.1);
        hitWeight=1-THREE.MathUtils.smoothstep(hx*hx+hy*hy,.25,1.3);
      }
      body.sample(localX,localY,time,hx,hy,hitWeight);
    }
    pointerEvent={received};host.dataset.flow='flowing';dirty=true;wake();
  }, {passive:true});
  document.documentElement.addEventListener('pointerleave', () => { inside=false;liquid.leave();body.leave();dragging=false;pointerBounds=null;pointerEvent=null;host.dataset.flow='settling';dirty=true;wake(); });
  document.addEventListener('pointerdown', event => { if(event.isPrimary===false)return;const rect=host.getBoundingClientRect();if(event.clientX<rect.left||event.clientX>rect.right||event.clientY<rect.top||event.clientY>rect.bottom)return;dragging = true; moved = false; dragVelocityX=0; dragVelocityY=0; startX = event.clientX; startY = event.clientY; dragLastX=event.clientX; dragLastY=event.clientY;pointerBounds=null;if(event.pointerType==='touch'){touchAxis='pending';inside=false;liquid.leave();body.leave();} },{passive:true});
  document.addEventListener('pointerup', event => {if(event.isPrimary===false)return;dragging=false;if(event.pointerType==='touch'){touchAxis='pending';inside=false;liquid.leave();body.leave();}},{passive:true});
  document.addEventListener('pointercancel', event => {if(event.isPrimary===false)return;dragging=false;touchAxis='pending';moved=true;inside=false;liquid.leave();body.leave();pointerEvent=null;},{passive:true});
  addEventListener('scroll',()=>{
    pointerBounds=null;panelDirty=dirty=true;
    const rect=host.getBoundingClientRect(),delta=rect.top-paintedTop;
    renderer.domElement.style.transform=`translate3d(0,${delta}px,0)`;
    // A short viewport can reveal artwork absent from the translated cache.
    if(scrolling&&!scrollRaf&&!scrollCanvasCoversPanel(rect,delta,canvasHeight))scrollRaf=requestAnimationFrame(time=>{
      scrollRaf=0;
      if(scrolling&&visible&&!document.hidden){draw(1/60,time/1000);host.dataset.renderState='scrolling';}
    });
    wake();
  },{passive:true});
  document.addEventListener('portfolio-scroll',event=>{
    scrolling=event.detail;pointerEvent=null;clearMotion();
    if(scrolling){cancelAnimationFrame(raf);raf=0;draw(1/60,performance.now()/1000);host.dataset.renderState='scrolling';}
    else{previous=performance.now()/1000;dirty=true;wake();}
  });
  const palettes = [
    {name:'Blue ember', top:0x8f9bca, bottom:0xeab19d},
    {name:'Celadon', top:0x8eb5a9, bottom:0xd9b47d},
    {name:'Rose metal', top:0x9a7190, bottom:0xe29a88}
  ];
  function swapColor() { color = (color + 1) % palettes.length; const p = palettes[color]; if(importedMaterials.length) importedMaterials.forEach(material=>material.color?.setHex(p.top)); else geometry.userData.setSurfacePalette(p.top,p.bottom); host.dataset.color = p.name; host.setAttribute('aria-label', `Interactive Sketchfab Abstract Sculptural Form, ${p.name}. Move to stir; click or press Space to change material.`); dirty = sceneDirty = true; wake(); }
  host.addEventListener('click', () => { if (!moved) swapColor(); });
  host.addEventListener('keydown', event => { if (event.code === 'Space' || event.key === ' ' || event.key === 'Enter') { event.preventDefault(); swapColor(); } });
  const toggle = document.querySelector('.motion-toggle');
  function updateToggle() {if(toggle){toggle.textContent=paused?'▶ Resume motion':'Ⅱ Pause motion';toggle.setAttribute('aria-pressed',String(paused));}document.body.classList.toggle('motion-paused',paused);clearMotion();pointerEvent=null;dirty=true;wake();}
  if(toggle) toggle.addEventListener('click', () => { paused = !paused; updateToggle(); }); updateToggle();
  reduced.addEventListener('change', () => { paused = reduced.matches; updateToggle(); });
  document.addEventListener('portfolio-quality-setting', event => {
    const detail = event.detail || {};
    qualityMode = detail.mobile ? 'low' : detail.quality || 'auto';
    if (typeof detail.motion === 'boolean') paused = reduced.matches || detail.motion;
    resize();
    updateToggle();
  });
  document.addEventListener('visibilitychange', () => { visible = !document.hidden; clearMotion(); dirty = true; if (visible) wake(); else { cancelAnimationFrame(raf); raf = 0; host.dataset.renderState = 'hidden'; } });
  new IntersectionObserver(entries => { inView = entries[0].isIntersecting; dirty = true;body.leave();wake(); }).observe(host);
  function draw(dt, now) {
    if(panelDirty||!pointerBounds)updatePanel();renderer.domElement.style.transform='';paintedTop=pointerBounds.top;
    if(pageCapture)flowUniforms.uPageRect.value.set(0,1-(pageCapture.top-scrollY+pageCapture.height)/canvasHeight,pageCapture.width/canvasWidth,pageCapture.height/canvasHeight);
    if(gpuQuery&&gl.getQueryParameter(gpuQuery,gl.QUERY_RESULT_AVAILABLE)){
      if(!gl.getParameter(gpuTimer.GPU_DISJOINT_EXT)&&++gpuSamples>1){host.dataset.gpuMs=(gl.getQueryParameter(gpuQuery,gl.QUERY_RESULT)/1e6).toFixed(2);lastGpuRead=now;}
      gl.deleteQuery(gpuQuery);gpuQuery=null;
    }
    // Sample by elapsed time so a slow frame never leaves stale GPU feedback.
    const measureGpu=gpuTimer&&!gpuQuery&&now-lastGpuSample>=.45;
    if(measureGpu){lastGpuSample=now;gpuQuery=gl.createQuery();gl.beginQuery(gpuTimer.TIME_ELAPSED_EXT,gpuQuery);}
    const field=liquid.advance(dt,now),pose=body.advance(dt,now);animating=!paused&&(field.active||pose.active);
    if(importedRoot){
      if(!dragging&&!inside&&!paused&&!reduced.matches){
        dragTargetY+=dt*.12;
        if(dragTargetY>Math.PI)dragTargetY-=Math.PI*2;
        dirty=sceneDirty=true;wake();
      }
      const moving=Math.abs(dragVelocityX)+Math.abs(dragVelocityY)>.00001;
      if(!dragging&&moving){
        dragTargetX=THREE.MathUtils.clamp(dragTargetX+dragVelocityX,-.65,.65);
        dragTargetY=THREE.MathUtils.clamp(dragTargetY+dragVelocityY,-1.2,1.2);
        const damping=Math.exp(-dt*7);
        dragVelocityX*=damping;dragVelocityY*=damping;
        dirty=sceneDirty=true;wake();
      }
      const ease=1-Math.exp(-dt*18);
      importedRoot.rotation.x=THREE.MathUtils.lerp(importedRoot.rotation.x,dragTargetX,ease);
      importedRoot.rotation.y=THREE.MathUtils.lerp(importedRoot.rotation.y,dragTargetY,ease);
      importedRoot.rotation.z=.02;
    }
    flowUniforms.uActive.value=!paused&&field.active?1:0;
    if(group.position.x!==anchor.x+pose.x||group.position.y!==anchor.y+pose.y||group.rotation.x!==pose.rx||group.rotation.y!==pose.ry){
      group.position.set(anchor.x+pose.x,anchor.y+pose.y,anchor.z);group.rotation.set(pose.rx,pose.ry,0);sceneDirty=true;
    }
    flowUniforms.uFlow.value=liquid.texture;
    host.dataset.flowSpeed=field.maxSpeed.toFixed(3);host.dataset.flowWeight=field.maxWeight.toFixed(3);host.dataset.deformation='feedback refraction and body force';host.dataset.flowStats='activity envelope';
    host.dataset.bodyPose=[pose.x,pose.y,pose.rx,pose.ry].map(x=>x.toFixed(4)).join(',');
    renderer.setScissorTest(false);
    if(sceneDirty&&inView){
      renderer.setRenderTarget(target);renderer.setViewport(0,0,target.width/renderer.getPixelRatio(),target.height/renderer.getPixelRatio());
      renderer.setClearColor(0x000000,0);renderer.clear();renderer.render(scene,camera);sceneDirty=false;host.dataset.sceneDraws=String(++sceneDraws);
    }
    renderer.setRenderTarget(null);renderer.setViewport(0,0,canvasWidth,canvasHeight);
    renderer.setClearColor(0x000000,0);renderer.clear();
    renderer.render(postScene,postCamera);
    if(measureGpu)gl.endQuery(gpuTimer.TIME_ELAPSED_EXT);
    if(!animating)host.dataset.flow='resting';dirty=false;
  }
  function frame(time) {
    raf = 0;
    if(scrolling||document.hidden)return;
    if(lastCallback&&time-lastCallback>3&&time-lastCallback<40){callbackTimes.push(time-lastCallback);if(callbackTimes.length>90)callbackTimes.shift();}
    lastCallback=time;frameIndex++;
    if(callbackTimes.length>=16&&frameIndex%30===0){const times=callbackTimes.slice().sort((a,b)=>a-b);refreshMs=times[Math.floor(times.length*.2)];frameStride=chooseFrameStride(refreshMs,coarse.matches)+cadence.extraStride;}
    if(!paused&&frameIndex%frameStride!==0){wake();return;}
    const now = time / 1000, dt = Math.min(Math.max(now - previous, 1 / 1000), .05); previous = now;
    if(pointerEvent){inputTime+=performance.now()-pointerEvent.received;inputCount++;pointerEvent=null;}
    if (visible && (!paused || dirty)) {
      const drawStart=performance.now();draw(dt,now);cpuTime+=performance.now()-drawStart;
      host.dataset.renderState = paused ? 'paused' : animating ? 'active' : 'idle';
      if (time - lastDraw > 200) { reportStart=time;reportFrames=0;cpuTime=0;inputTime=0;inputCount=0;frameTimes.length=0; }
      if(lastDraw&&time-lastDraw<100){frameTimes.push(time-lastDraw);if(frameTimes.length>120)frameTimes.shift();}
      lastDraw=time;reportFrames++;renderCount++;
      if (!paused && time - reportStart >= 1200) {
        const frameMs = (time - reportStart) / reportFrames;
        host.dataset.frameMs = frameMs.toFixed(1);
        host.dataset.cpuMs=(cpuTime/reportFrames).toFixed(2);
        host.dataset.cadence=`1/${frameStride} display frames`;
        if(inputCount)host.dataset.inputMs=(inputTime/inputCount).toFixed(2);
        const sorted=frameTimes.slice().sort((a,b)=>a-b);host.dataset.frameP95=(sorted[Math.floor(sorted.length*.95)]||frameMs).toFixed(1);host.dataset.frames=String(renderCount);
        const p95=sorted[Math.floor(sorted.length*.95)]||frameMs;
        frameStride=cadence.report({time,started,refreshMs,coarse:coarse.matches,frameMs,p95,cpuMs:cpuTime/reportFrames,gpuMs:now-lastGpuRead<1?Number(host.dataset.gpuMs):undefined});
        reportStart=time;reportFrames=0;cpuTime=0;inputTime=0;inputCount=0;
      }
    }
    if (!paused && animating) wake();
  }
  draw(1 / 60, performance.now() / 1000);host.querySelector('.sculpture-fallback')?.remove();host.dataset.ready = 'true';
  createPageBackdrop(host,(canvas,capture)=>{
    pageTexture.dispose();pageTexture=new THREE.CanvasTexture(canvas);
    pageTexture.minFilter=pageTexture.magFilter=THREE.LinearFilter;pageTexture.generateMipmaps=false;
    flowUniforms.uPage.value=pageTexture;pageCapture=capture;flowUniforms.uPageReady.value=1;dirty=true;wake();
  });
}
