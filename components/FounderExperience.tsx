import Image from "next/image";

const campaigns = [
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
];

const pitches = [
  ["allianz.svg", "Bajaj Allianz"],
  ["lak.png", "Lakmé"],
  ["asian.png", "Asian Paints"],
  ["sc.png", "ShareChat"],
  ["mo.png", "Moj"],
];

function Marks({ items, label }: { items: string[][]; label: string }) {
  return (
    <ul className="founder-marks" aria-label={label}>
      {items.map(([file, brand]) => (
        <li key={file} className={file === "lak.png" ? "on-dark" : undefined}>
          <Image src={`/experience/${file}`} alt={brand} width={144} height={54}
            loading="lazy" unoptimized />
          {(file === "sc.png" || file === "mo.png") && <span aria-hidden="true">{brand}</span>}
        </li>
      ))}
    </ul>
  );
}

export default function FounderExperience() {
  return (
    <section className="founder-experience" aria-labelledby="agency-history">
      <h3 id="agency-history">Pranav’s agency experience</h3>
      <p className="cyber-body">
        Before founding ELXR, I worked alongside creative teams at Schbang and Dentsu Creative.
        These credits reflect my contributions to shared agency work. These brands were not ELXR clients.
      </p>
      <h4>Campaigns and creative work</h4>
      <Marks items={campaigns} label="Pranav’s agency team credits" />
      <h4>New business at Schbang</h4>
      <p className="cyber-body">I also contributed to the agency’s efforts to win these accounts.</p>
      <Marks items={pitches} label="Pranav’s agency new business credits" />
    </section>
  );
}
