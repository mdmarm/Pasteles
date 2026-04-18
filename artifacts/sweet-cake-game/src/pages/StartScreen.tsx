import { CakeVisual } from "../components/CakeVisual";

interface StartScreenProps {
  onStart: () => void;
}

const demoDesign = {
  flavor: "strawberry" as const,
  filling: "cream" as const,
  frosting: "pinkCream" as const,
  decorations: ["hearts", "flowers", "sprinkles"] as const,
  color: "blushPink" as const,
};

export function StartScreen({ onStart }: StartScreenProps) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-8 text-center">
      <div className="max-w-md w-full mx-auto space-y-6">
        <div className="space-y-2 slide-up">
          <div className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-pink-400 via-rose-400 to-pink-500 leading-tight">
            Sweet Cake
          </div>
          <div className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-rose-400 leading-tight">
            Game
          </div>
          <div className="flex justify-center gap-2 text-3xl" style={{ animationDelay: "0.2s" }}>
            <span className="sparkle-animation" style={{ animationDelay: "0s" }}>🎂</span>
            <span className="sparkle-animation" style={{ animationDelay: "0.3s" }}>💖</span>
            <span className="sparkle-animation" style={{ animationDelay: "0.6s" }}>✨</span>
          </div>
        </div>

        <div className="flex justify-center" style={{ animation: "slide-up 0.5s ease-out 0.2s both" }}>
          <CakeVisual design={demoDesign} animated size="lg" />
        </div>

        <div className="bg-white/80 backdrop-blur-sm rounded-3xl px-6 py-4 shadow-lg shadow-pink-100 border border-pink-100 slide-up">
          <p className="text-pink-600 font-bold text-lg leading-snug">
            ¡Diseña el pastel de tus sueños!
          </p>
          <p className="text-pink-400 text-sm mt-1">
            Elige sabor, relleno, cobertura y decoraciones ✨
          </p>
        </div>

        <button
          onClick={onStart}
          className="kawaii-btn w-full py-4 px-8 bg-gradient-to-r from-pink-400 to-rose-400 text-white font-black text-xl rounded-2xl shadow-lg shadow-pink-200 border-b-4 border-pink-500 active:border-b-0 active:mt-1"
        >
          Start 💖
        </button>

        <div className="flex justify-center gap-4 text-xs text-pink-300 font-semibold">
          <span>🍓 Elige ingredientes</span>
          <span>•</span>
          <span>🎨 Personaliza</span>
          <span>•</span>
          <span>💕 ¡Guarda!</span>
        </div>
      </div>

      <div className="fixed top-10 left-10 text-4xl opacity-30 float-animation" style={{ animationDelay: "0.5s" }}>🌸</div>
      <div className="fixed top-20 right-10 text-3xl opacity-30 float-animation" style={{ animationDelay: "1s" }}>💕</div>
      <div className="fixed bottom-20 left-8 text-3xl opacity-30 float-animation" style={{ animationDelay: "1.5s" }}>⭐</div>
      <div className="fixed bottom-10 right-12 text-4xl opacity-30 float-animation" style={{ animationDelay: "0.8s" }}>🎀</div>
    </div>
  );
}
