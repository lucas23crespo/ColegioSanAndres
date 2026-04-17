import Header from "@/components/Header";
import Preloader from "@/components/Preloader";
import HorizontalScroll from "@/components/HorizontalScroll";
import HeroPanel from "@/components/HeroPanel";
import WeValuePanel from "@/components/WeValuePanel";
import CredibilityPanel from "@/components/CredibilityPanel";
import EditorialPanel from "@/components/EditorialPanel";
import ThreePillarsPanel from "@/components/ThreePillarsPanel";
import DivisionsPanel from "@/components/DivisionsPanel";
import AdmissionsPanel from "@/components/AdmissionsPanel";

export default function Home() {
  return (
    <main className="bg-white">
      <Preloader />
      <Header />
      <HorizontalScroll>
        <HeroPanel />
        <WeValuePanel />
        <CredibilityPanel />
        <EditorialPanel />
        <ThreePillarsPanel />
        <DivisionsPanel />
        <AdmissionsPanel />
      </HorizontalScroll>
    </main>
  );
}
