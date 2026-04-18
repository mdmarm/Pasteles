import { useState } from "react";
import { CakeVisual } from "../components/CakeVisual";
import { OptionCard } from "../components/OptionCard";
import { StepProgress } from "../components/StepProgress";
import {
  CakeDesign,
  Flavor, Filling, Frosting, Decoration, CakeColor,
  FLAVOR_OPTIONS, FILLING_OPTIONS, FROSTING_OPTIONS,
  DECORATION_OPTIONS, COLOR_OPTIONS, STEPS,
} from "../types/cake";

interface BuildScreenProps {
  design: CakeDesign;
  onDesignChange: (design: CakeDesign) => void;
  onFinish: () => void;
}

export function BuildScreen({ design, onDesignChange, onFinish }: BuildScreenProps) {
  const [currentStep, setCurrentStep] = useState(0);

  const completedSteps = new Set<number>();
  if (design.flavor) completedSteps.add(0);
  if (design.filling) completedSteps.add(1);
  if (design.frosting) completedSteps.add(2);
  if (design.decorations.length > 0) completedSteps.add(3);
  if (design.color) completedSteps.add(4);

  const canFinish = design.flavor && design.filling && design.frosting && design.color;

  const handleNext = () => {
    if (currentStep < STEPS.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const currentStepKey = STEPS[currentStep].key;

  const isStepComplete = () => {
    switch (currentStepKey) {
      case "flavor": return !!design.flavor;
      case "filling": return !!design.filling;
      case "frosting": return !!design.frosting;
      case "decorations": return design.decorations.length > 0;
      case "color": return !!design.color;
      default: return false;
    }
  };

  function renderOptions() {
    switch (currentStepKey) {
      case "flavor":
        return (
          <div className="grid grid-cols-2 gap-2.5">
            {FLAVOR_OPTIONS.map((opt) => (
              <OptionCard
                key={opt.value}
                label={opt.label}
                emoji={opt.emoji}
                color={opt.color}
                selected={design.flavor === opt.value}
                onClick={() => onDesignChange({ ...design, flavor: opt.value as Flavor })}
              />
            ))}
          </div>
        );

      case "filling":
        return (
          <div className="grid grid-cols-2 gap-2.5">
            {FILLING_OPTIONS.map((opt) => (
              <OptionCard
                key={opt.value}
                label={opt.label}
                emoji={opt.emoji}
                color={opt.color}
                selected={design.filling === opt.value}
                onClick={() => onDesignChange({ ...design, filling: opt.value as Filling })}
              />
            ))}
          </div>
        );

      case "frosting":
        return (
          <div className="grid grid-cols-3 gap-2.5">
            {FROSTING_OPTIONS.map((opt) => (
              <OptionCard
                key={opt.value}
                label={opt.label}
                emoji={opt.emoji}
                color={opt.color}
                selected={design.frosting === opt.value}
                onClick={() => onDesignChange({ ...design, frosting: opt.value as Frosting })}
              />
            ))}
          </div>
        );

      case "decorations":
        return (
          <div className="space-y-2">
            <p className="text-xs text-pink-400 text-center font-semibold">Puedes elegir varias 💕</p>
            <div className="grid grid-cols-2 gap-2.5">
              {DECORATION_OPTIONS.map((opt) => {
                const isSelected = design.decorations.includes(opt.value);
                return (
                  <OptionCard
                    key={opt.value}
                    label={opt.label}
                    emoji={opt.emoji}
                    selected={isSelected}
                    multi
                    onClick={() => {
                      const newDecorations = isSelected
                        ? design.decorations.filter((d) => d !== opt.value)
                        : [...design.decorations, opt.value as Decoration];
                      onDesignChange({ ...design, decorations: newDecorations });
                    }}
                  />
                );
              })}
            </div>
          </div>
        );

      case "color":
        return (
          <div className="grid grid-cols-3 gap-2.5">
            {COLOR_OPTIONS.map((opt) => (
              <OptionCard
                key={opt.value}
                label={opt.label}
                emoji="🎨"
                color={opt.hex}
                selected={design.color === opt.value}
                onClick={() => onDesignChange({ ...design, color: opt.value as CakeColor })}
              />
            ))}
          </div>
        );

      default:
        return null;
    }
  }

  const stepInfo = STEPS[currentStep];

  return (
    <div className="min-h-screen flex flex-col">
      <div className="sticky top-0 z-10 bg-white/80 backdrop-blur-sm border-b border-pink-100 px-4 py-3 shadow-sm">
        <div className="max-w-xl mx-auto">
          <div className="flex items-center justify-between mb-2">
            <h1 className="text-lg font-black text-pink-500">🎂 Sweet Cake Game</h1>
            <span className="text-xs text-pink-300 font-semibold">
              {currentStep + 1}/{STEPS.length}
            </span>
          </div>
          <StepProgress currentStep={currentStep} completedSteps={completedSteps} />
        </div>
      </div>

      <div className="flex-1 max-w-xl mx-auto w-full px-4 py-4 flex flex-col gap-4">
        <div className="bg-white/70 backdrop-blur-sm rounded-3xl p-4 shadow-sm border border-pink-100 flex flex-col items-center">
          <div className="text-center mb-2">
            <h2 className="text-lg font-black text-pink-500">
              {stepInfo.emoji} {stepInfo.label === "decorations" ? "Decoraciones" : stepInfo.label}
            </h2>
            <p className="text-xs text-pink-300">Tu pastel en tiempo real ✨</p>
          </div>
          <CakeVisual design={design} animated size="md" />
        </div>

        <div className="bg-white/70 backdrop-blur-sm rounded-3xl p-4 shadow-sm border border-pink-100">
          <h3 className="text-base font-black text-pink-500 mb-3 flex items-center gap-2">
            <span>{stepInfo.emoji}</span>
            Elige el {currentStepKey === "flavor" ? "sabor" :
              currentStepKey === "filling" ? "relleno" :
              currentStepKey === "frosting" ? "cobertura" :
              currentStepKey === "decorations" ? "decoraciones" : "color"}
          </h3>
          {renderOptions()}
        </div>

        <div className="flex gap-3 pb-6">
          <button
            onClick={handleBack}
            disabled={currentStep === 0}
            className="kawaii-btn flex-1 py-3 px-4 bg-white border-2 border-pink-200 text-pink-400 font-bold rounded-2xl disabled:opacity-40 disabled:cursor-not-allowed"
          >
            ← Atrás
          </button>

          {currentStep < STEPS.length - 1 ? (
            <button
              onClick={handleNext}
              disabled={currentStepKey !== "decorations" && !isStepComplete()}
              className="kawaii-btn flex-[2] py-3 px-4 bg-gradient-to-r from-pink-400 to-rose-400 text-white font-black rounded-2xl shadow-md shadow-pink-200 border-b-4 border-pink-500 disabled:opacity-40 disabled:cursor-not-allowed active:border-b-0"
            >
              Siguiente →
            </button>
          ) : (
            <button
              onClick={onFinish}
              disabled={!canFinish}
              className="kawaii-btn flex-[2] py-3 px-4 bg-gradient-to-r from-purple-400 to-pink-400 text-white font-black rounded-2xl shadow-md shadow-purple-200 border-b-4 border-purple-500 disabled:opacity-40 disabled:cursor-not-allowed active:border-b-0"
            >
              ¡Listo! 🎉
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
