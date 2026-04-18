import { useState } from "react";
import { StartScreen } from "./pages/StartScreen";
import { BuildScreen } from "./pages/BuildScreen";
import { FinalScreen } from "./pages/FinalScreen";
import { CakeDesign, GeneratedCake } from "./types/cake";
import { generateCake } from "./lib/cakeGenerator";

type Screen = "start" | "build" | "final";

const INITIAL_DESIGN: CakeDesign = {
  flavor: null,
  filling: null,
  frosting: null,
  decorations: [],
  color: null,
};

function App() {
  const [screen, setScreen] = useState<Screen>("start");
  const [design, setDesign] = useState<CakeDesign>(INITIAL_DESIGN);
  const [generatedCake, setGeneratedCake] = useState<GeneratedCake | null>(null);

  const handleStart = () => {
    setScreen("build");
  };

  const handleFinish = () => {
    const cake = generateCake(design);
    setGeneratedCake(cake);
    setScreen("final");
  };

  const handleRestart = () => {
    setDesign(INITIAL_DESIGN);
    setGeneratedCake(null);
    setScreen("start");
  };

  return (
    <div className="min-h-screen">
      {screen === "start" && (
        <StartScreen onStart={handleStart} />
      )}

      {screen === "build" && (
        <BuildScreen
          design={design}
          onDesignChange={setDesign}
          onFinish={handleFinish}
        />
      )}

      {screen === "final" && generatedCake && (
        <FinalScreen
          cake={generatedCake}
          onRestart={handleRestart}
        />
      )}
    </div>
  );
}

export default App;
