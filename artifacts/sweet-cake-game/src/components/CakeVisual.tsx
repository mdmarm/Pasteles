import { CakeDesign, COLOR_OPTIONS, FROSTING_OPTIONS, FILLING_OPTIONS, FLAVOR_OPTIONS } from "../types/cake";

interface CakeVisualProps {
  design: CakeDesign;
  animated?: boolean;
  size?: "sm" | "md" | "lg";
}

const COLOR_MAP: Record<string, string> = {
  blushPink: "#FFB6C1",
  lavender: "#E6D5F5",
  peach: "#FFCBA4",
  mintCream: "#C8F5E8",
  lilac: "#D5B8F5",
};

const FROSTING_COLOR_MAP: Record<string, string> = {
  pinkCream: "#FFB6C1",
  chocolate: "#5C3317",
  glaze: "#F0E6FF",
};

const FROSTING_TEXT_MAP: Record<string, string> = {
  pinkCream: "#ff85a1",
  chocolate: "#3C1F0A",
  glaze: "#c4a8e0",
};

const FLAVOR_COLOR_MAP: Record<string, { base: string; accent: string }> = {
  chocolate: { base: "#7B3F00", accent: "#5C2E00" },
  vanilla: { base: "#F5DEB3", accent: "#E8C87A" },
  strawberry: { base: "#FF9EB5", accent: "#FF6B8A" },
  redvelvet: { base: "#8B0000", accent: "#6B0000" },
};

const FILLING_COLOR_MAP: Record<string, string> = {
  arequipe: "#D2691E",
  strawberry: "#FF6B8A",
  chocolate: "#4B2504",
  cream: "#FFF0D0",
};

export function CakeVisual({ design, animated = true, size = "md" }: CakeVisualProps) {
  const baseColor = design.color ? COLOR_MAP[design.color] : "#FFE4E8";
  const frostingColor = design.frosting ? FROSTING_COLOR_MAP[design.frosting] : "#FFB6C1";
  const frostingTextColor = design.frosting ? FROSTING_TEXT_MAP[design.frosting] : "#ff85a1";
  const flavorColors = design.flavor ? FLAVOR_COLOR_MAP[design.flavor] : { base: "#F5DEB3", accent: "#E8C87A" };
  const fillingColor = design.filling ? FILLING_COLOR_MAP[design.filling] : "#D2691E";

  const sizeMap = {
    sm: { width: 120, height: 140 },
    md: { width: 200, height: 230 },
    lg: { width: 260, height: 300 },
  };

  const { width, height } = sizeMap[size];
  const scale = width / 200;

  const hasDecorations = design.decorations.length > 0;
  const hasCandles = design.decorations.includes("candles");
  const hasHearts = design.decorations.includes("hearts");
  const hasFlowers = design.decorations.includes("flowers");
  const hasSprinkles = design.decorations.includes("sprinkles");

  return (
    <div
      className={`relative inline-flex items-end justify-center ${animated ? "float-animation" : ""}`}
      style={{ width, height }}
    >
      <svg
        viewBox="0 0 200 230"
        width={width}
        height={height}
        style={{ filter: "drop-shadow(0 10px 20px rgba(255,105,135,0.25))" }}
      >
        {hasCandles && (
          <g>
            {[55, 85, 115, 145].map((x, i) => (
              <g key={i} className={animated ? "bounce-in" : ""}>
                <rect x={x - 3} y={15} width={6} height={20} rx={2} fill={i % 2 === 0 ? "#FFD0E0" : "#D0E8FF"} />
                <ellipse cx={x} cy={14} rx={4} ry={6} fill="#FFD700" opacity={0.9} />
                <ellipse cx={x} cy={11} rx={2} ry={3} fill="#FF6B35" opacity={0.8} />
              </g>
            ))}
          </g>
        )}

        {hasFlowers && (
          <g>
            {[50, 100, 150].map((x, i) => (
              <g key={i} transform={`translate(${x}, ${hasCandles ? 42 : 32})`}>
                {[0, 60, 120, 180, 240, 300].map((angle, j) => (
                  <ellipse
                    key={j}
                    cx={Math.cos((angle * Math.PI) / 180) * 6}
                    cy={Math.sin((angle * Math.PI) / 180) * 6}
                    rx={4}
                    ry={3}
                    fill={j % 2 === 0 ? "#FFB6C1" : "#FFC0D0"}
                    transform={`rotate(${angle})`}
                  />
                ))}
                <circle cx={0} cy={0} r={4} fill="#FFE066" />
              </g>
            ))}
          </g>
        )}

        {hasHearts && (
          <g>
            {[45, 80, 115, 155].map((x, i) => (
              <g key={i} transform={`translate(${x}, ${hasCandles ? 48 : hasFlowers ? 55 : 38})`} className={animated ? "sparkle-animation" : ""} style={{ animationDelay: `${i * 0.3}s` }}>
                <text fontSize={14} textAnchor="middle" dominantBaseline="middle" fill={i % 2 === 0 ? "#FF4D8A" : "#FF79A8"}>
                  ♥
                </text>
              </g>
            ))}
          </g>
        )}

        <ellipse cx={100} cy={65} rx={75} ry={15} fill={frostingColor} opacity={0.4} />

        <g>
          <ellipse cx={100} cy={65} rx={72} ry={14} fill={frostingColor} />
          <rect x={28} y={65} width={144} height={40} fill={frostingColor} />
          <ellipse cx={100} cy={105} rx={72} ry={14} fill={frostingColor} opacity={0.9} />

          {[30, 55, 80, 105, 130, 155].map((x, i) => (
            <path
              key={i}
              d={`M${x} 65 Q${x + 10} 80 ${x + 20} 65`}
              fill={frostingTextColor}
              stroke="none"
              opacity={0.5}
            />
          ))}

          {hasSprinkles && design.frosting && (
            <g>
              {Array.from({ length: 20 }, (_, i) => {
                const sx = 35 + (i * 7) % 130;
                const sy = 68 + (i * 5) % 30;
                const colors = ["#FF4D8A", "#FF8C00", "#6B5BA0", "#00B4D8", "#FF6B6B"];
                return (
                  <rect
                    key={i}
                    x={sx}
                    y={sy}
                    width={8}
                    height={3}
                    rx={1.5}
                    fill={colors[i % colors.length]}
                    transform={`rotate(${(i * 47) % 180} ${sx + 4} ${sy + 1.5})`}
                  />
                );
              })}
            </g>
          )}
        </g>

        <g className={animated && design.filling ? "drip-effect" : ""}>
          <rect x={30} y={105} width={140} height={35} fill={flavorColors.base} />
          <rect x={30} y={118} width={140} height={8} fill={fillingColor} opacity={0.85} />
          {[42, 65, 88, 112, 135, 158].map((x, i) => (
            <ellipse key={i} cx={x} cy={118} rx={6} ry={4} fill={fillingColor} opacity={0.7} />
          ))}
          <rect x={30} y={126} width={140} height={10} fill={flavorColors.accent} opacity={0.3} />
        </g>

        <g>
          <rect x={28} y={140} width={144} height={45} fill={baseColor} rx={2} />
          <rect x={28} y={140} width={144} height={12} fill={flavorColors.base} opacity={0.7} />
          <rect x={28} y={165} width={144} height={8} fill={flavorColors.accent} opacity={0.4} />
        </g>

        <ellipse cx={100} cy={185} rx={80} ry={18} fill={baseColor} />
        <ellipse cx={100} cy={181} rx={80} ry={18} fill="#D4606A" opacity={0.15} />
        <ellipse cx={100} cy={181} rx={80} ry={18} fill={baseColor} />
        <ellipse cx={100} cy={179} rx={80} ry={18} fill={flavorColors.base} opacity={0.3} />
        <ellipse cx={100} cy={179} rx={80} ry={18} fill={baseColor} opacity={0.7} />

        {[40, 65, 90, 115, 140, 165].map((x, i) => (
          <line key={i} x1={x} y1={168} x2={x} y2={195} stroke={flavorColors.accent} strokeWidth={1.5} opacity={0.4} />
        ))}

        <ellipse cx={100} cy={185} rx={72} ry={10} fill={baseColor} opacity={0.3} />

        {hasSprinkles && (
          <g>
            {Array.from({ length: 15 }, (_, i) => {
              const sx = 38 + (i * 9) % 124;
              const sy = 147 + (i * 7) % 38;
              const colors = ["#FF4D8A", "#FFD700", "#6B5BA0", "#00B4D8", "#FF6B6B", "#40E0D0"];
              return (
                <rect
                  key={i}
                  x={sx}
                  y={sy}
                  width={8}
                  height={3}
                  rx={1.5}
                  fill={colors[i % colors.length]}
                  transform={`rotate(${(i * 53) % 180} ${sx + 4} ${sy + 1.5})`}
                />
              );
            })}
          </g>
        )}
      </svg>
    </div>
  );
}
