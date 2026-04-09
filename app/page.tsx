import HeroSection from "./components/HeroSection";
import WhatIsMPS from "./components/WhatIsMPS";
import HierarchySection from "./components/HierarchySection";
import QuestionsSection from "./components/QuestionsSection";
import KeyFactorsSection from "./components/KeyFactorsSection";
import SimulatorSection from "./components/SimulatorSection";
import PracticeSection from "./components/PracticeSection";
import ConclusionSection from "./components/ConclusionSection";

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <HeroSection />
      <WhatIsMPS />
      <HierarchySection />
      <QuestionsSection />
      <KeyFactorsSection />
      <SimulatorSection />
      <PracticeSection />
      <ConclusionSection />

      <footer className="bg-slate-900 text-slate-400 py-8 text-center border-t border-slate-800">
        <p>© {new Date().getFullYear()} Demo Universitaria - Plan Maestro de Producción</p>
      </footer>
    </main>
  );
}
