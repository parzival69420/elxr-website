import { stops } from "@/lib/work";

// Positive Z is distance down the avenue. All architecture shares one vertex
// buffer. Signs and artwork use the same perspective projection as their roofs.
type View={active:number;hot:number;pause:boolean};
type Point=[number,number,number];
const horizon=.22;
const height=36;

function build(aspect:number){
  let seed=261113;
  const random=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
  const data:number[]=[];
  let id=-1;
  function quad(a:Point,b:Point,c:Point,d:Point,kind:number,style:number){
    for(const p of [a,b,c,a,c,d])data.push(...p,kind,style,id);
  }
  function box(x:number,top:number,z:number,w:number,depth:number,bottom:number,style:number,mode=0){
    const l=x-w*.5,r=x+w*.5,f=z-depth*.5,k=z+depth*.5;
    quad([l,bottom,f],[r,bottom,f],[r,top,f],[l,top,f],mode,style);
    const m=x>0?l:r;
    quad([m,bottom,f],[m,bottom,k],[m,top,k],[m,top,f],mode||1,style);
    if(top<height)quad([l,top,f],[r,top,f],[r,top,k],[l,top,k],mode||2,style);
  }
  // Avenue lanes, illuminated traffic and cross streets.
  quad([-220,0,10],[220,0,10],[220,0,420],[-220,0,420],5,0);
  const street=Math.min(1,aspect*.83);
  const width=Math.min(1.15,aspect*.84);
  for(let row=0;row<21;row++){
    const z=30+row*13;
    for(const sign of [-1,1]){
      for(let j=0;j<Math.min(28,Math.ceil(aspect*z/18)+2);j++){
        const w=(5+random()*4.7)*width;
        const x=sign*(4.5*street+(j+.5)*10.5*width);
        const q=z+random()*2;
        const fraction=Math.abs(x)/(aspect*q);
        if(fraction>.68)break;
        const h=(4+random()**1.7*27)*(j===0?.66:1);
        const top=z>101?Math.min(36+z*.052,h+(random()**3)*23):Math.min(h,(fraction<.12?12:30));
        const style=1+Math.floor(40*random());
        box(x,top,q,w,9,0,style);
        box(x,top+.32,q,w*1.02,9.15,top,style,6);
        if(random()<.55){
          const cap=top+random()*3+.5;
          box(x,cap,q,w*.68,6,top,style);
          if(random()<.35){
            box(x,cap+2.9,q,.09,.09,cap,8,6);
            box(x,cap+3.12,q,.2,.2,cap+2.9,1,4);
          }
        }
      }
    }
  }
  // Art deco setbacks and illuminated spires frame the horizon.
  function spire(x:number,z:number,sky:number){
    const center=x*aspect*z,top=height+(horizon-sky)*z;
    const w=Math.min(.046*aspect*z,12);
    let y=top-20;
    box(center,y,z,w,w,0,7);
    for(let i=0;i<4;i++){
      const s=w*(.85-i*.16),next=y+3.1;
      box(center,next,z,s,s,y,7);
      box(center,next+.28,z,s*1.03,s*1.03,next,2,4);
      y=next+.28;
    }
    for(const sign of [-1,1]){
      box(center+sign*w*.39,top-20,z-w*.51,.16,.16,15,2,4);
      box(center+sign*w*.31,top-20,z-w*.51,.095,.12,22,2,4);
    }
    box(center,top-3,z,w*.11,w*.11,y,2,4);
    box(center,top,z,.14,.14,top-3,3,4);
    box(center,top+.25,z,.36,.36,top,1,4);
  }
  spire(-.35,124,.085);spire(.379,117,.094);
  spire(.049,125,.088);spire(-.079,154,.132);
  const narrow=aspect<=.88;
  const roofs=stops.map((s,i)=>{
    id=i;
    const row=Math.floor(i/2);
    const side=i%2?1:-1;
    const z=[72,46,29][row];
    const sx=(narrow?[.254,.337,.259]:[.195,.388,.255])[row]*side;
    const sy=(narrow?[.251,.50,.747]:[.283,.517,.746])[row];
    const x=sx*aspect*z,y=height-(sy-horizon)*z;
    const w=z*Math.min(narrow?.228*aspect:.122*aspect,.227);
    const d=Math.min(w*1.15,z*.22);
    // The sign is mounted on the front parapet. Leave windows below it.
    box(x,y,z+d/2,w,d,0,11+i*7);
    box(x,y+.015*z,z+d/2,w*1.035,d+.02,y-.066*z,0,6);
    box(x,y+.016*z,z+d/2,w*1.045,d+.04,y+.013*z,1,3);
    box(x,y-.067*z,z+d/2,w*1.04,d+.05,y-.069*z,.62,3);
    for(const side of [-1,1]){
      box(x+side*w*.469,y-.068*z,z,w*.014,.032,0,.47,3);
      box(x+side*w*.43,y-.068*z,z,w*.01,.04,0,.23,3);
    }
    return {x,y,z,w};
  });
  return {roofs,vertices:new Float32Array(data)};
}

const vertex=`
attribute vec3 pos;
attribute vec3 info;
uniform vec4 eye;
uniform float ratio;
varying vec3 loc;
varying vec3 param;
void main(){
  float d=pos.z-eye.z;
  gl_Position=vec4(2.*(pos.x-eye.x)/ratio, 2.*(pos.y-36.-eye.y)+.56*d, d*.999-2.,d);
  loc=pos;
  param=info;
}`;
const fragment=`
precision highp float;
varying vec3 loc;
varying vec3 param;
uniform vec4 eye;
uniform float selected;
uniform float street;
uniform vec3 lights[6];
float hash(vec2 a){vec3 p=fract(vec3(a.xyx)*vec3(.1031,.1030,.0973));p+=dot(p,p.yzx+33.33);return fract((p.x+p.y)*p.z);}
void main(){
  float type=param.x;
  float style=param.y;
  float id=param.z;
  float time=eye.w;
  float lift=1.-step(.25,abs(id-selected));
  vec3 light=lights[0]; for (int i=1;i<6;i++) if (abs(float(i)-id)<.25) light=lights[i];
  vec3 col;
  float x=loc.x, y=loc.y, z=loc.z;
  float side=step(.5,type);
  float plane=mix(x,z,side);
  if(type<1.5){
    vec2 uv=vec2(plane*(1.15+.1*mod(style,6.)),y*(.83+.05*mod(style,7.)));
    vec2 cell=floor(uv);
    vec2 f=fract(uv);
    float lit=hash(cell+style*5.);
    float room=hash(floor(cell*vec2(.24,1.))+style);
    float frame=step(.17,f.x)*step(.13,f.y)*step(f.y,.70);
    float rib=step(.95,f.x);
    if(mod(style,3.)<.5){frame*=step(.24,f.x);rib=step(.86,f.x);}
    if(mod(style,5.)<.5)frame*=step(.09,fract(uv.x*.125));
    vec3 warm=vec3(1.,.58,.28);
    vec3 cool=vec3(.42,.64,1.);
    vec3 hue=mix(warm,cool,step(.5,fract(style*.21)+room*.27));
    col=mix(vec3(.034,.035,.088),vec3(.073,.072,.17),side);
    col+=.065*vec3(.55,.57,1.)*rib;
    col+=vec3(.08,.026,.052)*smoothstep(14.,35.,y);
    if (id<-.5 && mod(style,7.)<.5) col+=vec3(.19,.121,.046)*step(.94,f.y)*step(.82,fract(uv.y/8.));
    col+=frame*(hue*(.035+lit*.10)+hue*(.25+lit*.55)*step(1.04,lit*.64+room*.83));
    if(id>-.5){col=col*.55+light*(.025+lift*.155+.025*cos(y*.53-time*1.6));}
  } else if(type<2.5){
    col=vec3(.115,.113,.225)+.018*hash(floor(loc.xz*10.));
  } else if(type<3.5){
    col=light*style*(1.+lift*.69);
    if (abs(style-1.)<.01 && id>-.5) {
      float rings=length(vec2(fract(1.2*x),fract(1.2*z))-.5);
      col*=.66+.18*step(.12,rings)+.16*sin(x*.5+z*.2+time);
    }
  } else if(type<4.5){
    col=style<1.5?vec3(1.,.24,.22)*(.8+.4*sin(time*2.+z)):vec3(1.,.75,.51);
  } else if(type<5.5){
    float road=x/street;
    float lane=abs(road);
    float lines=fract(lane*1.04);
    float speed=sign(road)*(5.+mod(floor(lane),3.));
    float d=z+time*speed+floor(lane)*15.7;
    float car=exp(-pow(abs(lines-.5)*6.,2.))*pow(max(0.,cos(d*.75)),7.);
    vec3 hue=road>0.?vec3(1.,.26,.09):vec3(1.,.85,.52);
    col=vec3(.06,.044,.125);
    if (lane<3.45) col+=hue*.055*pow(max(0.,cos(d*.75)),2.);
    col+=vec3(.26,.10,.035)*exp(-abs(lane-3.4)*1.5);
    if(lane<3.45) col+=hue*(car*1.3+.078*step(.95,lines));
    if(lane<.06||abs(lane-3.55)<.085)col=vec3(.92,.54,.24);
    if(abs(fract((z-24.)/13.)-.5)>.467)col+=vec3(.34,.12,.1);
  } else {
    col=vec3(.04,.03,.09);
    if(id>-.5)col+=light*(.08+.16*lift);
  }
  float fog=smoothstep(48.,260.,z);
  vec3 haze=mix(vec3(.25,.14,.46),vec3(.8,.29,.44),smoothstep(0.,1.,fog));
  col=mix(col,haze,fog*.86);
  gl_FragColor=vec4(col,1.);
}`;

function renderer(canvas:HTMLCanvasElement){
  const gl=canvas.getContext("webgl",{antialias:true,alpha:true,depth:true,powerPreference:"low-power"});
  if(!gl)return;
  const program=gl.createProgram()!;
  for(const [kind,code] of [[gl.VERTEX_SHADER,vertex],[gl.FRAGMENT_SHADER,fragment]] as const){
    const shader=gl.createShader(kind)!;
    gl.shaderSource(shader,code);gl.compileShader(shader);
    if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(shader)||"Shader error");
    gl.attachShader(program,shader);gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program)||"Program error");
  gl.useProgram(program);
  gl.enable(gl.DEPTH_TEST);
  const buf=gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER,buf);
  ["pos","info"].forEach((key,i)=>{
    const loc=gl.getAttribLocation(program,key);
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc,3,gl.FLOAT,false,24,i*12);
  });
  const uniform=(name:string)=>gl.getUniformLocation(program,name);
  const eye=uniform("eye"),selected=uniform("selected");
  gl.uniform3fv(uniform("lights[0]"),stops.flatMap(s=>[1,3,5].map(k=>parseInt(s.color.slice(k,k+2),16)/255)));
  let count=0;
  return {
    load(data:Float32Array,ratio:number){
      gl.viewport(0,0,canvas.width,canvas.height);
      gl.uniform1f(uniform("ratio"),ratio);
      gl.uniform1f(uniform("street"),Math.min(1,ratio*.83));
      gl.bufferData(gl.ARRAY_BUFFER,data,gl.STATIC_DRAW);
      count=data.length/6;
    },
    draw(x:number,y:number,z:number,t:number,active:number){
      gl.uniform4f(eye,x,y,z,t);
      gl.uniform1f(selected,active);
      gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
      gl.drawArrays(gl.TRIANGLES,0,count);
    },
    dispose(){gl.deleteBuffer(buf);gl.deleteProgram(program)}
  };
}

export function mountCity(root:HTMLElement,state:View){
  const canvas=root.querySelector<HTMLCanvasElement>(".work-architecture")!;
  const signs=Array.from(root.querySelectorAll<HTMLElement>("[data-roof]"));
  let gl:ReturnType<typeof renderer>;
  try {gl=renderer(canvas)}catch(e){console.warn(e)}
  let roofs:ReturnType<typeof build>["roofs"]=[],ratio=1;
  let x=0,y=0,z=state.pause||!gl?0:-6,px=0,py=0,time=0,last=0,frame=0;
  let previous="",dirty=true;
  function resize(){
    const w=root.clientWidth,h=root.clientHeight;
    if(!w||!h)return;
    ratio=w/h;
    const scale=Math.min(devicePixelRatio,1.6,1900/w,1450/h);
    canvas.width=Math.round(w*scale);canvas.height=Math.round(h*scale);
    const layout=build(ratio);
    roofs=layout.roofs;
    gl?.load(layout.vertices,ratio);
    dirty=true;
  }
  function draw(now:number){
    frame=requestAnimationFrame(draw);
    const code=[state.pause,state.active,state.hot].join();
    if(!dirty && previous===code && (state.pause||(!gl)||now-last<32))return;
    const dt=Math.min(.075,(now-last)/1000);
    previous=code;last=now;dirty=false;
    if(!state.pause)time+=dt;
    const target=roofs[state.active];
    const ease=state.pause||!gl?1:1-Math.exp(-dt*4.4);
    const progress=state.pause||!gl?0:1;
    x+=((target?target.x*.84:px*ratio*.72+Math.sin(time*.28)*.17)*progress-x)*ease;
    y+=((target?target.y-height+.18*target.z:py*.52+Math.cos(time*.35)*.12)*progress-y)*ease;
    z+=((target?target.z*.48:Math.sin(time*.25)*.4)*progress-z)*ease;
    for(let i=0;i<roofs.length;i++){ const p=roofs[i];
      const d=Math.max(1,p.z-z);
      const left=.5+(p.x-x)/(ratio*d);
      const top=horizon+(height+y-p.y)/d;
      signs[i].style.left=(left*100)+"%";
      signs[i].style.top=(top*100)+"%";
      signs[i].style.setProperty("--tower", (p.w/(ratio*d)*100)+"vw");
      signs[i].style.setProperty("--base", Math.max(0,Math.min(1-top,p.y/d))*100+"dvh");
    }
    gl?.draw(x,y,z,time,state.active>=0?state.active:state.hot);
    if(gl&&!canvas.dataset.ready)canvas.dataset.ready="true";
  }
  function move(e:PointerEvent){
    px=e.clientX/root.clientWidth-.5;py=.5-e.clientY/root.clientHeight;
  }
  function reset(){px=py=0}
  function lost(){gl=undefined;delete canvas.dataset.ready;dirty=true}
  const watch=new ResizeObserver(resize);
  watch.observe(root);
  root.addEventListener("pointermove",move);
  root.addEventListener("pointerleave",reset);
  canvas.addEventListener("webglcontextlost",lost);
  resize();draw(performance.now());
  return ()=>{
    cancelAnimationFrame(frame);watch.disconnect();gl?.dispose();
    root.removeEventListener("pointermove",move);
    root.removeEventListener("pointerleave",reset);
    canvas.removeEventListener("webglcontextlost",lost);
  };
}
