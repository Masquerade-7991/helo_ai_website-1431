import { useRef } from "react";
import { useReveal } from "../hooks/use-reveal";
import { Nav } from "../components/site/nav";
import { Hero } from "../components/site/hero";
import { TrustMarquee } from "../components/site/marquee";
import { Channels } from "../components/site/channels";
import { Products } from "../components/site/products";
import { Industries } from "../components/site/industries";
import { Stats } from "../components/site/stats";
import { Testimonials } from "../components/site/testimonials";
import { Spotlight } from "../components/site/spotlight";
import { CtaFooter } from "../components/site/cta-footer";

function Index() {
  const root = useRef<HTMLDivElement>(null);
  useReveal(root);

  return (
    <div ref={root} className="min-h-screen bg-[var(--bone)]">
      <Nav />
      <main>
        <Hero />
        <TrustMarquee />
        <Channels />
        <Products />
        <Industries />
        <Stats />
        <Testimonials />
        <Spotlight />
        <CtaFooter />
      </main>
    </div>
  );
}

export default Index;
