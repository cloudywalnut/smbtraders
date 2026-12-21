import { Divisions } from "@/components/home/divisions";
import { Hero } from "@/components/home/hero";
import { JournalTeaser } from "@/components/home/journal-teaser";
import { Process } from "@/components/home/process";
import { Trust } from "@/components/home/trust";
import { WhyTeaser } from "@/components/home/why-teaser";
import { CtaBand } from "@/components/sections/cta-band";
import { Marquee } from "@/components/ui/marquee";

const topSellers = ["MS pipe", "Gate valves", "Flanges", "GI sheet", "Enamel paint", "Armoured cable", "Electrodes", "PPE", "Anchor bolts", "SS fittings"];

export default function HomePage() {
  return (
    <>
      <Hero />
      <Marquee items={topSellers} className="border-y border-ink bg-smb py-5 text-white" />
      <Divisions />
      <WhyTeaser />
      <Process />
      <Trust />
      <JournalTeaser />
      <CtaBand />
    </>
  );
}
