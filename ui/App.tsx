import { useState } from "react";
import Header from "./components/Header";
import GeneratorPanel from "./components/GeneratorPanel";
import DiagnosticPanel from "./components/DiagnosticPanel";
import MemoryPanel from "./components/MemoryPanel";
import Footer from "./components/Footer";
import { defaultOptions, type GenerationOptions } from "./types";

type Tab = "generator" | "diagnostic" | "memory";

export default function App() {
  const [tab, setTab] = useState<Tab>("generator");
  const [options, setOptions] = useState<GenerationOptions>(defaultOptions);

  const tabs: { id: Tab; label: string; icon: string }[] = [
    { id: "generator", label: "Génération", icon: "hammer" },
    { id: "diagnostic", label: "Diagnostic", icon: "stethoscope" },
    { id: "memory", label: "Mémoire", icon: "book" },
  ];

  return (
    <>
      <Header />
      <nav className="tab-bar">
        <div className="tab-bar-inner">
          {tabs.map((t) => (
            <button
              key={t.id}
              className={`tab ${tab === t.id ? "tab-active" : ""}`}
              onClick={() => setTab(t.id)}
            >
              {t.label}
            </button>
          ))}
        </div>
      </nav>
      <main className="content">
        {tab === "generator" && (
          <GeneratorPanel options={options} setOptions={setOptions} />
        )}
        {tab === "diagnostic" && <DiagnosticPanel />}
        {tab === "memory" && <MemoryPanel />}
      </main>
      <Footer />
    </>
  );
}
