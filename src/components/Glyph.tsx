import { useEffect, useRef, useState } from "react";

// Три зоны Glyph у Nothing Phone (3a): 20 + 11 + 5 сегментов
const ZONES = [
  { id: "A", count: 20, from: 188, to: 262, tone: 523 },
  { id: "B", count: 11, from: 304, to: 368, tone: 659 },
  { id: "C", count: 5, from: 108, to: 142, tone: 784 },
];

const CX = 150;
const CY = 168;
const R = 108;

function arc(a1: number, a2: number) {
  const p = (a: number) => {
    const r = (a * Math.PI) / 180;
    return `${CX + R * Math.cos(r)} ${CY + R * Math.sin(r)}`;
  };
  return `M ${p(a1)} A ${R} ${R} 0 0 1 ${p(a2)}`;
}

const TOTAL = ZONES.reduce((s, z) => s + z.count, 0);

export default function Glyph({ pulse }: { pulse: number }) {
  const [lit, setLit] = useState<Set<string>>(new Set());
  const timers = useRef<number[]>([]);
  const audio = useRef<AudioContext | null>(null);

  const stop = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
  };
  const later = (fn: () => void, ms: number) => timers.current.push(window.setTimeout(fn, ms));

  const sweep = (zoneIds: string[], step = 28) => {
    stop();
    setLit(new Set());
    const keys = ZONES.filter((z) => zoneIds.includes(z.id)).flatMap((z) =>
      Array.from({ length: z.count }, (_, i) => `${z.id}${i}`),
    );
    keys.forEach((_, i) => later(() => setLit(new Set(keys.slice(0, i + 1))), i * step));
    later(() => setLit(new Set()), keys.length * step + 450);
  };

  const beep = (freq: number) => {
    audio.current ??= new AudioContext();
    const ctx = audio.current;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "square";
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(0.04, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.18);
    osc.connect(gain).connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.2);
  };

  useEffect(() => {
    sweep(["A", "B", "C"]);
    return stop;
  }, [pulse]);

  useEffect(() => () => void audio.current?.close(), []);

  return (
    <div className="flex flex-col items-center gap-5">
      <svg viewBox="0 0 300 500" className="w-full max-w-[300px]" role="img" aria-label="Nothing Phone 3a с подсветкой Glyph">
        <defs>
          <linearGradient id="fade" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0.75" stopColor="white" />
            <stop offset="1" stopColor="white" stopOpacity="0" />
          </linearGradient>
          <mask id="m">
            <rect width="300" height="500" fill="url(#fade)" />
          </mask>
        </defs>
        <g mask="url(#m)" fill="none" stroke="currentColor">
          <rect x="6" y="6" width="288" height="600" rx="48" strokeWidth="2" opacity=".5" />
          <rect x="14" y="14" width="272" height="584" rx="41" opacity=".18" />
          <path d="M14 300 H92 L118 326 V500 M286 345 H205 L180 370 V500" opacity=".22" />
          <circle cx="58" cy="345" r="16" opacity=".25" />
          <circle cx="240" cy="310" r="5" opacity=".4" />
          <rect x="82" y="138" width="136" height="60" rx="30" opacity=".7" />
          {[112, 150, 188].map((x) => (
            <g key={x}>
              <circle cx={x} cy={CY} r="17" opacity=".8" />
              <circle cx={x} cy={CY} r="8" fill="currentColor" opacity=".35" />
            </g>
          ))}
          <circle cx="150" cy="430" r="22" opacity=".3" />
        </g>
        <circle cx="228" cy="232" r="4" className="blink" fill="var(--red)" />
        {ZONES.map((z) => {
          const step = (z.to - z.from) / z.count;
          return (
            <g key={z.id} className="cursor-pointer" onClick={() => (beep(z.tone), sweep([z.id], 20))}>
              <path d={arc(z.from, z.to)} stroke="transparent" strokeWidth="30" fill="none" />
              {Array.from({ length: z.count }, (_, i) => {
                const on = lit.has(`${z.id}${i}`);
                return (
                  <path
                    key={i}
                    d={arc(z.from + i * step, z.from + (i + 0.82) * step)}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="9"
                    opacity={on ? 1 : 0.16}
                    style={{ filter: on ? "drop-shadow(0 0 6px currentColor)" : "none", transition: "opacity .15s" }}
                  />
                );
              })}
            </g>
          );
        })}
      </svg>
      <div className="flex flex-wrap justify-center gap-2">
        {ZONES.map((z) => (
          <button key={z.id} className="pill" onClick={() => (beep(z.tone), sweep([z.id], 20))}>
            {z.id}
          </button>
        ))}
        <button className="pill pill-red" onClick={() => (beep(1046), sweep(["A", "B", "C"]))}>
          ▶ all {TOTAL}
        </button>
      </div>
    </div>
  );
}
