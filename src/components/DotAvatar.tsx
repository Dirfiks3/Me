import { useEffect, useRef, useState } from "react";
import avatar from "../assets/avatar.jpg";

export default function DotAvatar({ dark }: { dark: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const [original, setOriginal] = useState(false);

  useEffect(() => {
    const img = new Image();
    img.onload = () => {
      const canvas = ref.current;
      const ctx = canvas?.getContext("2d");
      if (!canvas || !ctx) return;
      const N = 56;
      const S = 10;
      const small = document.createElement("canvas");
      small.width = small.height = N;
      const sctx = small.getContext("2d")!;
      sctx.drawImage(img, 0, 0, N, N);
      const px = sctx.getImageData(0, 0, N, N).data;
      canvas.width = canvas.height = N * S;
      ctx.fillStyle = dark ? "#f2f2f2" : "#0a0a0a";
      for (let y = 0; y < N; y++)
        for (let x = 0; x < N; x++) {
          const i = (y * N + x) * 4;
          const [r, g, b] = [px[i], px[i + 1], px[i + 2]];
          const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
          const v = dark ? lum : 1 - lum;
          const red = r > 120 && g < 70 && b < 80;
          ctx.fillStyle = red ? "#d71921" : dark ? "#f2f2f2" : "#0a0a0a";
          ctx.beginPath();
          ctx.arc(x * S + S / 2, y * S + S / 2, Math.max(0.6, (red ? 0.8 : Math.pow(v, 1.3)) * S * 0.56), 0, Math.PI * 2);
          ctx.fill();
        }
    };
    img.src = avatar;
  }, [dark]);

  return (
    <button
      className="relative block aspect-square w-full overflow-hidden rounded-full border border-line"
      onClick={() => setOriginal((v) => !v)}
      aria-label="Переключить аватар: точки / оригинал"
      aria-pressed={original}
    >
      <canvas ref={ref} className="h-full w-full" />
      <img
        src={avatar}
        alt="Аватар Slasher"
        className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${original ? "opacity-100" : "opacity-0"}`}
      />
    </button>
  );
}
