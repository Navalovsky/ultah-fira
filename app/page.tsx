import Hero from "@/components/Hero";
import Reasons from "@/components/Reasons";
import Gallery from "@/components/Gallery";
import Timeline from "@/components/Timeline";
import LoveLetter from "@/components/LoveLetter";
import FloatingPetals from "@/components/FloatingPetals";
import SiteGate from "@/components/SiteGate";
import config from "@/lib/config";

export default function Home() {
  return (
    <SiteGate>
      <main className="grain relative min-h-screen bg-dusk-900">
        {/* ambient background wash */}
        <div
          aria-hidden
          className="pointer-events-none fixed inset-0 z-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_0%,rgba(233,195,122,0.12),transparent),radial-gradient(ellipse_50%_40%_at_80%_100%,rgba(201,123,139,0.15),transparent)]"
        />
        <FloatingPetals />

        <Hero />
        <Reasons />
        <Gallery />
        <Timeline />
        <LoveLetter />

        <footer className="relative z-10 py-12 text-center font-body text-xs text-cream/30">
          Dibuat dengan ♡ untuk {config.partnerName}
        </footer>
      </main>
    </SiteGate>
  );
}
