interface OptionCardProps {
  label: string;
  emoji: string;
  selected: boolean;
  onClick: () => void;
  color?: string;
  multi?: boolean;
}

export function OptionCard({ label, emoji, selected, onClick, color, multi }: OptionCardProps) {
  return (
    <button
      onClick={onClick}
      className={`
        option-card relative flex flex-col items-center gap-1.5 p-3 rounded-2xl border-2 w-full
        ${selected
          ? "selected border-pink-400 bg-pink-50 shadow-lg shadow-pink-200"
          : "border-pink-200 bg-white hover:border-pink-300 hover:bg-pink-50"
        }
        focus:outline-none focus:ring-2 focus:ring-pink-400 focus:ring-offset-2
      `}
      aria-pressed={selected}
      aria-label={`${label} ${selected ? "(seleccionado)" : ""}`}
    >
      {selected && (
        <div className="absolute -top-2 -right-2 w-5 h-5 bg-pink-400 rounded-full flex items-center justify-center shadow-md">
          <span className="text-white text-xs font-bold">{multi ? "✓" : "✓"}</span>
        </div>
      )}

      {color && (
        <div
          className="w-8 h-8 rounded-full shadow-inner border border-white"
          style={{ backgroundColor: color }}
        />
      )}

      <span className="text-2xl leading-none" role="img" aria-hidden>
        {emoji}
      </span>

      <span className={`text-xs font-bold text-center leading-tight ${selected ? "text-pink-600" : "text-pink-400"}`}>
        {label}
      </span>
    </button>
  );
}
