import { useEffect, useState } from "react";
import { CakeVisual } from "../components/CakeVisual";
import { Confetti } from "../components/Confetti";
import { GeneratedCake, formatPrice, saveCakeToStorage } from "../lib/cakeGenerator";
import {
  FLAVOR_OPTIONS, FILLING_OPTIONS, FROSTING_OPTIONS,
  COLOR_OPTIONS,
} from "../types/cake";

interface FinalScreenProps {
  cake: GeneratedCake;
  onRestart: () => void;
}

export function FinalScreen({ cake, onRestart }: FinalScreenProps) {
  const [showConfetti, setShowConfetti] = useState(false);
  const [saved, setSaved] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setTimeout(() => {
      setShowConfetti(true);
      setVisible(true);
    }, 100);
  }, []);

  const handleSave = () => {
    saveCakeToStorage(cake);
    setSaved(true);
    setShowConfetti(true);
  };

  const getFlavorLabel = () =>
    FLAVOR_OPTIONS.find((f) => f.value === cake.design.flavor)?.label ?? "";

  const getFillingLabel = () =>
    FILLING_OPTIONS.find((f) => f.value === cake.design.filling)?.label ?? "";

  const getFrostingLabel = () =>
    FROSTING_OPTIONS.find((f) => f.value === cake.design.frosting)?.label ?? "";

  const getColorLabel = () =>
    COLOR_OPTIONS.find((c) => c.value === cake.design.color)?.label ?? "";

  const decorationEmojis = cake.design.decorations.map((d) => {
    const map: Record<string, string> = {
      sprinkles: "🎊",
      hearts: "💕",
      flowers: "🌸",
      candles: "🕯️",
    };
    return map[d];
  });

  return (
    <div className="min-h-screen flex flex-col px-4 py-6">
      <Confetti active={showConfetti} />

      <div className="max-w-md mx-auto w-full space-y-5">
        <div className={`text-center transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <div className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-pink-400 via-purple-400 to-rose-400">
            ¡Tu pastel está listo!
          </div>
          <div className="text-2xl mt-1">🎉✨🎂✨🎉</div>
        </div>

        <div
          className={`
            bg-white/80 backdrop-blur-sm rounded-3xl p-5 shadow-xl shadow-pink-100
            border-2 border-pink-200 flex flex-col items-center gap-3
            transition-all duration-700 delay-200 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}
          `}
        >
          <CakeVisual design={cake.design} animated size="lg" />

          <div className="text-center space-y-1 w-full">
            <h2 className="text-xl font-black text-pink-500 leading-tight">{cake.name}</h2>
            <p className="text-sm text-pink-400 font-medium italic leading-snug">{cake.description}</p>
          </div>

          <div className="w-full bg-gradient-to-r from-pink-50 to-purple-50 rounded-2xl p-3 border border-pink-100">
            <div className="grid grid-cols-2 gap-1.5 text-xs">
              <div className="flex items-center gap-1.5">
                <span>🎂</span>
                <span className="text-pink-600 font-semibold">Sabor:</span>
                <span className="text-pink-400">{getFlavorLabel()}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span>🍯</span>
                <span className="text-pink-600 font-semibold">Relleno:</span>
                <span className="text-pink-400">{getFillingLabel()}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span>🌸</span>
                <span className="text-pink-600 font-semibold">Cobertura:</span>
                <span className="text-pink-400">{getFrostingLabel()}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span>🎨</span>
                <span className="text-pink-600 font-semibold">Color:</span>
                <span className="text-pink-400">{getColorLabel()}</span>
              </div>
            </div>
            {decorationEmojis.length > 0 && (
              <div className="flex items-center gap-1.5 mt-1.5 pt-1.5 border-t border-pink-100">
                <span className="text-pink-600 font-semibold text-xs">Decos:</span>
                <span className="text-base">{decorationEmojis.join(" ")}</span>
              </div>
            )}
          </div>

          <div className="w-full bg-gradient-to-r from-pink-400 to-rose-400 rounded-2xl p-3 text-center shadow-md shadow-pink-200">
            <p className="text-white/80 text-xs font-semibold">Precio estimado</p>
            <p className="text-white text-2xl font-black">{formatPrice(cake.price)}</p>
            <p className="text-white/70 text-xs">COP ✨</p>
          </div>
        </div>

        <div
          className={`
            flex flex-col gap-3 transition-all duration-700 delay-400
            ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}
          `}
        >
          <button
            onClick={handleSave}
            disabled={saved}
            className={`
              kawaii-btn w-full py-3.5 px-6 font-black text-base rounded-2xl shadow-md
              border-b-4 active:border-b-0
              ${saved
                ? "bg-green-100 text-green-600 border-green-200 cursor-default"
                : "bg-gradient-to-r from-purple-400 to-pink-400 text-white shadow-purple-200 border-purple-500"
              }
            `}
          >
            {saved ? "¡Guardado! ✅" : "Guardar mi pastel 💕"}
          </button>

          <button
            onClick={onRestart}
            className="kawaii-btn w-full py-3.5 px-6 bg-white border-2 border-pink-300 text-pink-500 font-black text-base rounded-2xl hover:bg-pink-50"
          >
            Crear otro pastel 🔄
          </button>
        </div>
      </div>
    </div>
  );
}
