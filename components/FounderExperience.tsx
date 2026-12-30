"use client";

import { useState } from "react";
import Image from "next/image";

const brands = [
  ["porsche.webp", "Porsche"],
  ["hm.svg", "H&M"],
  ["hotstar.svg", "Disney+ Hotstar"],
  ["prime.svg", "Prime Video"],
  ["decor.svg", "D’Decor"],
  ["johnsons.svg", "Johnson’s Baby"],
  ["abbott.svg", "Abbott"],
  ["jio.svg", "Jio"],
  ["bajaj.svg", "Bajaj Finserv"],
  ["nmacc.svg", "Nita Mukesh Ambani Cultural Centre"],
  ["yes.svg", "YES Bank"],
  ["rupay.svg", "RuPay"],
  ["shott.webp", "SHOTT"],

  ["allianz.svg", "Bajaj Allianz"],
  ["lak.png", "Lakmé"],
  ["asian.png", "Asian Paints"],
  ["sc.png", "ShareChat"],
  ["mo.png", "Moj"],
];


export default function FounderExperience() {
  const [paused, setPaused] = useState(false);
  return (
    <section className="brand-ribbon" id="founder-brands" aria-labelledby="brand-caption">
      <h2 id="brand-caption">Our talent has worked with:</h2>
      <div className="brand-window">
        <div className="brand-track" style={{ animationPlayState: paused ? "paused" : "running" }}>
          {[0, 1].map((copy) => (
            <ul key={copy} aria-hidden={copy === 1}>
              {brands.map(([file, brand]) => (
                <li key={file}>
                  <Image src={`/experience/${file}`} width={144} height={54}
                    alt={copy ? "" : brand}
                    loading="eager" fetchPriority="low" unoptimized />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
      <p className="brand-credit">These credits reflect our founder’s work on agency teams before ELXR.</p>
      <button type="button" aria-label={paused ? "Play logos" : "Pause logos"}
        onClick={() => setPaused(!paused)}>
        <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
          <path d={paused ? "M4 2v12l10-6Z" : "M3 2h3v12H3zM10 2h3v12h-3z"} />
        </svg>
      </button>
    </section>
  );
}
