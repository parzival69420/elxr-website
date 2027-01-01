"use client";

import { useEffect, useRef, useState } from "react";

const vertex = `
attribute vec2 pos;
varying vec2 uv;
void main(){
  gl_Position=vec4(pos,0.,1.);
  uv=pos*vec2(.5,-.5)+.5;
}`;

// Keep the outer bevel still. Two moving wave fronts and a local pressure wave
// bend the light inside the glass, using the original artwork as a color field.
const fragment = `
precision highp float;
varying vec2 uv;
uniform sampler2D art;
uniform float time, aspect;
uniform vec3 hand;
void main(){
  vec4 base=texture2D(art,uv);
  if(base.a<.004){gl_FragColor=vec4(0.);return;}
  vec2 p=uv*vec2(aspect,1.);
  vec2 d=p-hand.xy*vec2(aspect,1.);
  float r=length(d);
  float pressure=hand.z*exp(-r*r*4.);
  float a=sin(p.x*5.4+p.y*3.6-time*1.28);
  float b=cos(p.y*8.-p.x*2.1+time*1.16+a*1.45);
  float wave=sin(23.*r-5.*time);
  vec2 bend=vec2(.014*a,.049*b)+pressure*wave*d*vec2(.06,.29);
  vec4 light=texture2D(art,uv+bend);
  vec3 color=mix(base.rgb,light.rgb,light.a*(.46+.28*pressure));
  float arc=pow(max(0.,cos(5.*p.x+2.*p.y+.85*b-time*1.5)),14.);
  color+=vec3(.58,.85,1.)*(arc*.24+pressure*(.24+.16*wave));
  color+=vec3(.12,.055,.01)*max(0.,b);
  gl_FragColor=vec4(color,base.a);
}`;

function lightGlass(canvas: HTMLCanvasElement, image: HTMLImageElement) {
  const gl=canvas.getContext("webgl",{alpha:true,premultipliedAlpha:false,antialias:false,depth:false});
  if (!gl) return;
  const program=gl.createProgram();
  if (!program) return;
  for (const [type, source] of [[gl.VERTEX_SHADER,vertex],[gl.FRAGMENT_SHADER,fragment]] as const) {
    const shader=gl.createShader(type);
    if (!shader) return;
    gl.shaderSource(shader,source);
    gl.compileShader(shader);
    gl.attachShader(program,shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program,gl.LINK_STATUS)) {gl.deleteProgram(program); return;}
  gl.useProgram(program);
  const aspect=image.naturalWidth/image.naturalHeight;
  gl.uniform1f(gl.getUniformLocation(program,"aspect"),aspect);
  const buffer=gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER,buffer);
  gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
  const pos=gl.getAttribLocation(program,"pos");
  gl.enableVertexAttribArray(pos);
  gl.vertexAttribPointer(pos,2,gl.FLOAT,false,0,0);
  const texture=gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D,texture);
  for(const axis of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])
    gl.texParameteri(gl.TEXTURE_2D,axis,gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
  gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,image);
  const hand=gl.getUniformLocation(program,"hand"), time=gl.getUniformLocation(program,"time");
  let x=.5,y=.5,strength=0,target=0,last=0,frame=0;
  const move=(e:PointerEvent)=>{
    const rect=canvas.getBoundingClientRect();
    x=(e.clientX-rect.left)/rect.width;
    y=(e.clientY-rect.top)/rect.height;
    target=1;
    if (e.type==="pointerdown") strength=1.4;
  };
  const leave=()=>{target=0;};
  const resize=()=>{
    canvas.width=Math.min(1536,Math.round(canvas.clientWidth*Math.min(devicePixelRatio,2)));
    canvas.height=Math.round(canvas.width/aspect);
    gl.viewport(0,0,canvas.width,canvas.height);
  };
  const observer=new ResizeObserver(resize);
  observer.observe(canvas);
  resize();
  const tick=(now:number)=>{
    if (gl.isContextLost()) {canvas.removeAttribute("data-lit");return;}
    frame=requestAnimationFrame(tick);
    if(now-last<32)return;
    last=now;
    strength+=(target-strength)*.14;
    gl.uniform1f(time,now*.001);
    gl.uniform3f(hand,x,y,strength);
    gl.drawArrays(gl.TRIANGLES,0,3);
    if(!canvas.dataset.lit)canvas.dataset.lit="yes";
  };
  tick(performance.now());
  canvas.addEventListener("pointermove",move);
  canvas.addEventListener("pointerdown",move);
  canvas.addEventListener("pointerleave",leave);
  canvas.addEventListener("pointerup",leave);
  canvas.addEventListener("pointercancel",leave);
  return ()=>{
    observer.disconnect();
    cancelAnimationFrame(frame);
    canvas.removeAttribute("data-lit");
    canvas.removeEventListener("pointermove",move);
    canvas.removeEventListener("pointerdown",move);
    canvas.removeEventListener("pointerleave",leave);
    canvas.removeEventListener("pointerup",leave);
    canvas.removeEventListener("pointercancel",leave);
    gl.deleteTexture(texture); gl.deleteBuffer(buffer); gl.deleteProgram(program);
  };
}

export default function GlassWordmark({active,stacked=false}:{active:boolean;stacked?:boolean}) {
  const canvas=useRef<HTMLCanvasElement>(null);
  const image=useRef<HTMLImageElement>(null);
  const [finish,setFinish]=useState<number>();
  const [loaded,setLoaded]=useState(false);
  useEffect(()=>{
    if(stacked){
      // A cached server-rendered logo can finish before React attaches onLoad.
      if(image.current?.complete && image.current.naturalWidth>0)setLoaded(true);
      return;
    }
    let choice=Math.floor(Math.random()*5);
    try {
      const last=sessionStorage.getItem("elxr-finish");
      if(last===String(choice))choice=(choice+1+Math.floor(Math.random()*4))%5;
      sessionStorage.setItem("elxr-finish",String(choice));
    } catch {}
    setFinish(choice);
  },[stacked]);
  useEffect(()=>{
    if(!active||!loaded||!canvas.current||!image.current)return;
    try { return lightGlass(canvas.current,image.current); } catch { canvas.current.removeAttribute("data-lit"); }
  },[active,loaded]);
  return <div className="glass-mark" aria-hidden="true">
    <canvas ref={canvas}/>
    {(stacked || finish!==undefined) && <img ref={image} src={stacked?"/work/stack.webp":`/glass/Wordmark${finish}.webp`} alt="" onLoad={()=>setLoaded(true)} />}
    {!stacked && !loaded && <img alt="" src="/elxr.svg"/>}
  </div>;
}
