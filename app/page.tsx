export const metadata = { alternates: { canonical: "/" } };
import Nav from "@/components/Nav";
import SmoothScroll from "@/components/SmoothScroll";
import FounderExperience from "@/components/FounderExperience";
import Hero from "@/components/Hero";
import Thesis from "@/components/Thesis";
import Strips from "@/components/Strips";
import BottleScenes from "@/components/BottleScenes";
import ServiceDetails from "@/components/ServiceDetails";
import Process from "@/components/Work";
import Manifesto from "@/components/Manifesto";
import About from "@/components/About";
import FAQ from "@/components/FAQ";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import { cityModelsInlineScript } from "@/lib/cityModels";

export default function Home() {
  return (
    <main>
      {/* The hero city's models start downloading with the page, not after the 3D code loads.
          The browser passes those bytes to the model cache (lib/cityModels). */}
      <script dangerouslySetInnerHTML={{ __html: cityModelsInlineScript }} />
      {/* Set before first paint: the flag defers background bottle warmup (Hero clears the flag once the city has risen),
          and `js` lets the bottle scenes pin; without it they stay stacked, readable panels. */}
      <script
        dangerouslySetInnerHTML={{
          __html:
            "document.documentElement.dataset.cityLoading='';document.documentElement.classList.add('js');",
        }}
      />
      <SmoothScroll />
      <Nav />
      <Hero />
      <FounderExperience />
      <Thesis />
      <Strips />
      <BottleScenes />
      <ServiceDetails />
      <Process />
      <Manifesto />
      <About />
      <FAQ />
      <Contact />
      <Footer />
    </main>
  );
}
