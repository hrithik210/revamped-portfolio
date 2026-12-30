const xMin = 0.25;
const xMax = 4;
const yMax = 4.5;
const left = 38;
const right = 420;
const top = 18;
const bottom = 216;
const loveColor = "#2dd4bf";
const wealthColor = "#fbbf24";
const totalColor = "#f8fafc";

const x = (m: number) => left + ((m - xMin) / (xMax - xMin)) * (right - left);
const y = (value: number) => bottom - (value / yMax) * (bottom - top);

function curve(f: (m: number) => number) {
  return Array.from({ length: 151 }, (_, i) => {
    const m = xMin + ((xMax - xMin) * i) / 150;
    return `${i === 0 ? "M" : "L"}${x(m).toFixed(2)} ${y(f(m)).toFixed(2)}`;
  }).join(" ");
}

function Axes({ label }: { label: string }) {
  return (
    <g fontSize="13" fill="#a1a1aa">
      {[0, 1, 2, 3, 4].map((v) => (
        <g key={v}>
          <line x1={left} x2={right} y1={y(v)} y2={y(v)} stroke="#ffffff" strokeOpacity={v === 0 ? 0.35 : 0.09} />
          <text x={left - 8} y={y(v) + 4} textAnchor="end">{v}</text>
        </g>
      ))}
      {[0.5, 1, 2, 3, 4].map((v) => (
        <g key={v}>
          <line x1={x(v)} x2={x(v)} y1={top} y2={bottom} stroke="#ffffff" strokeOpacity={0.07} />
          <text x={x(v)} y={bottom + 18} textAnchor="middle">{v}</text>
        </g>
      ))}
      <line x1={left} x2={left} y1={top} y2={bottom} stroke="#ffffff" strokeOpacity={0.35} />
      <text x={left + 3} y={13} fontSize="13">{label}</text>
      <text x={right} y={252} textAnchor="end" fontSize="13">Wealth (M)</text>
    </g>
  );
}

export function LoveGraph() {
  return (
    <figure className="rounded-lg border border-border bg-card px-3 py-4 sm:px-5">
      <div className="mb-2 flex flex-wrap items-baseline justify-between gap-2">
        <span className="text-sm font-medium text-foreground">Love vs. wealth</span>
        <span className="font-mono text-xs text-muted-foreground">L = 1/M</span>
      </div>
      <svg viewBox="0 0 440 260" className="h-auto w-full" role="img" aria-labelledby="love-title love-desc">
        <title id="love-title">Inverse relationship between wealth and love</title>
        <desc id="love-desc">An illustrative inverse curve with k equal to one. Love is one at wealth one and one half at wealth two.</desc>
        <Axes label="Love (L)" />
        <path d={curve((m) => 1 / m)} fill="none" stroke={loveColor} strokeWidth="2.6" strokeLinecap="round" />
        {[1, 2].map((m) => <circle key={m} cx={x(m)} cy={y(1 / m)} r="3.6" fill={loveColor} />)}
        <g fill={loveColor} fontSize="12">
          <text x={x(1) + 8} y={y(1) - 10}>1</text>
          <text x={x(2) + 8} y={y(0.5) - 10}>0.5</text>
        </g>
      </svg>
      <figcaption className="mt-1 text-xs leading-5 text-muted-foreground">
        Illustrative values, k = 1. Doubling wealth from 1 to 2 halves modeled love.
      </figcaption>
    </figure>
  );
}

export function AttentionGraph() {
  return (
    <figure className="rounded-lg border border-border bg-card px-3 py-4 sm:px-5">
      <div className="mb-2 flex flex-wrap items-baseline justify-between gap-2">
        <span className="text-sm font-medium text-foreground">The economics of attention</span>
        <span className="font-mono text-xs text-muted-foreground">A = 1/M + M</span>
      </div>
      <svg viewBox="0 0 440 260" className="h-auto w-full" role="img" aria-labelledby="attention-title attention-desc">
        <title id="attention-title">Total attention and its two modeled components</title>
        <desc id="attention-desc">With k and beta equal to one, the genuine affection component decreases as wealth grows, the wealth-induced component rises linearly, and total attention is U-shaped.</desc>
        <Axes label="Attention (A)" />
        <path d={curve((m) => 1 / m)} fill="none" stroke={loveColor} strokeWidth="2" strokeDasharray="5 4" />
        <path d={curve((m) => m)} fill="none" stroke={wealthColor} strokeWidth="2" strokeDasharray="5 4" />
        <path d={curve((m) => 1 / m + m)} fill="none" stroke={totalColor} strokeWidth="2.6" strokeLinecap="round" />
      </svg>
      <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs">
        <span style={{ color: loveColor }}>— Genuine love</span>
        <span style={{ color: wealthColor }}>— Wealth-induced attention</span>
        <span style={{ color: totalColor }}>— Total attention</span>
      </div>
      <figcaption className="mt-2 text-xs leading-5 text-muted-foreground">
        Illustrative model with k = β = 1. No real-world data.
      </figcaption>
    </figure>
  );
}
