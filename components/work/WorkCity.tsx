"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import GlassWordmark from "../GlassWordmark";
import { contact } from "@/lib/content";
import { stops } from "@/lib/work";
import { mountCity } from "./skyline";

const mail = (category?:string) => {
  const topic=category || "your work";
  return "mailto:"+contact.email+"?subject="+encodeURIComponent("ELXR | "+(category || "Work samples"))+
    "&body="+encodeURIComponent("Hi ELXR,\n\nCould you share examples of "+topic+" that might fit my brand?\n\nA little about us:\n");
};

export default function WorkCity(){
  const root=useRef<HTMLElement>(null);
  const modal=useRef<HTMLDialogElement>(null);
  const [chosen,setChosen]=useState<number|null>(null);
  const [paused,setPaused]=useState(false);
  const [reduced,setReduced]=useState(false);
  const [hot,setHot]=useState(-1);
  const view=useRef({active:-1,hot:-1,pause:false});
  useEffect(()=>{
    const pref=matchMedia("(prefers-reduced-motion: reduce)");
    const sync=()=>setReduced(pref.matches);
    sync();pref.addEventListener("change",sync);
    view.current.pause=pref.matches;
    const dispose=mountCity(root.current!,view.current);
    return ()=>{pref.removeEventListener("change",sync);dispose();};
  },[]);
  const still=paused||reduced;
  useEffect(()=>{
    Object.assign(view.current,{active:chosen??-1,hot,pause:still});
    const dialog=modal.current!;
    if(chosen!==null&&!dialog.open)dialog.showModal();
    if(chosen===null&&dialog.open)dialog.close();
  },[chosen,hot,still]);
  function visit(index:number){
    const to=stops[index].projectUrl;
    if(to){window.location.assign(to);return;}
    setChosen(index);
  }
  function step(direction:number){
    if(chosen!==null)visit((chosen+direction+stops.length)%stops.length);
  }
  const spot=stops[chosen??0];
  return <main ref={root} className="work-city" data-still={still} data-zoom={chosen!==null} aria-labelledby="city-heading">
    <h1 id="city-heading" className="sr-only">Explore ELXR’s work</h1>
    <div className="work-panorama" aria-hidden="true">
      <canvas className="work-architecture"/>
    </div>
    <div className="work-shade" aria-hidden="true"/>
    <header className="work-navigation">
      <a href="/" className="work-back"><span aria-hidden="true">←</span> Back to studio</a>
      <div className="work-status"><i/> Portfolio in alpha</div>
      {!reduced && <button type="button" className="work-pause"
        aria-label={paused?"Resume motion":"Pause motion"} title={paused?"Resume motion":"Pause motion"}
        onClick={()=>setPaused(!paused)}>
        <svg width="16" height="16" fill="currentColor" viewBox="0 0 16 16" aria-hidden="true">
          <path d={paused?"M4 2L14 8L4 14Z":"M3 2h3v12H3zM10 2h3v12h-3z"}/>
        </svg>
      </button>}
    </header>
    <div className="work-core">
      <GlassWordmark active={!still&&chosen===null} stacked/>
    </div>
    <div className="work-stops" role="group" aria-label="Choose a rooftop">
      {stops.map((s,i)=><button type="button" key={s.item} data-roof={i}
        aria-label={s.item+" · "+s.name} aria-haspopup={s.projectUrl?undefined:"dialog"}
        className="work-stop" style={{"--light":s.color,"--delay":(-i*.83)+"s"} as CSSProperties}
        onFocus={()=>setHot(i)} onBlur={()=>setHot(-1)}
        onPointerEnter={()=>setHot(i)} onPointerLeave={()=>setHot(-1)} onClick={()=>visit(i)}>
          <span className="work-object"><img src={"/work/thing"+s.art+".webp"} draggable="false" alt=""/></span>
          <span className="work-sign">{s.name}<span aria-hidden="true">↗</span></span>
      </button>)}
    </div>
    <footer className="work-invite">
      <p>Pick a rooftop to explore.</p>
      <a href={mail()}>Email us to see what we can do for your brand <span aria-hidden="true">↗</span></a>
    </footer>
    <dialog ref={modal} className="work-visit" aria-labelledby="visit-heading"
      onCancel={e=>{e.preventDefault();setChosen(null)}}
      onClick={e=>{if(e.target===modal.current)setChosen(null)}}
      onKeyDown={e=>{if(e.key==="ArrowLeft")step(-1);if(e.key==="ArrowRight")step(1)}}
      style={{"--light":spot.color} as CSSProperties}>
      <article>
        <button type="button" aria-label="Back to rooftops" className="work-dismiss" onClick={()=>setChosen(null)}>×</button>
        <div key={spot.item} className="visit-detail" aria-live="polite">
          <img src={"/work/thing"+spot.art+".webp"} alt=""/>
          <p className="visit-eyebrow">{spot.name}</p>
          <h2 id="visit-heading">{spot.idea}</h2>
          <p className="visit-note">Our portfolio is in alpha. Email us to see what we can do for your brand.</p>
          <a className="visit-email" href={mail(spot.subject)}>{contact.email} ↗</a>
        </div>
        <div className="visit-step">
          <button type="button" aria-label="Previous rooftop" onClick={()=>step(-1)}>←</button>
          <span>0{(chosen??0)+1} / 06</span>
          <button type="button" aria-label="Next rooftop" onClick={()=>step(1)}>→</button>
        </div>
      </article>
    </dialog>
  </main>
}
