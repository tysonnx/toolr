"use client";
import { useMemo, useRef, useState } from "react";
import { Download } from "lucide-react";

const CODE39: Record<string, string> = {
  "0": "nnnwwnwnn", "1": "wnnwnnnnw", "2": "nnwwnnnnw", "3": "wnwwnnnnn", "4": "nnnwwnnnw",
  "5": "wnnwwnnnn", "6": "nnwwwnnnn", "7": "nnnwnnwnw", "8": "wnnwnnwnn", "9": "nnwwnnwnn",
  A: "wnnnnwnnw", B: "nnwnnwnnw", C: "wnwnnwnnn", D: "nnnnwwnnw", E: "wnnnwwnnn", F: "nnwnwwnnn",
  G: "nnnnnwwnw", H: "wnnnnwwnn", I: "nnwnnwwnn", J: "nnnnwwwnn", K: "wnnnnnnww", L: "nnwnnnnww",
  M: "wnwnnnnwn", N: "nnnnwnnww", O: "wnnnwnnwn", P: "nnwnwnnwn", Q: "nnnnnnwww", R: "wnnnnnwwn",
  S: "nnwnnnwwn", T: "nnnnwnwwn", U: "wwnnnnnnw", V: "nwwnnnnnw", W: "wwwnnnnnn", X: "nwnnwnnnw",
  Y: "wwnnwnnnn", Z: "nwwnwnnnn", "-": "nwnnnnwnw", ".": "wwnnnnwnn", " ": "nwwnnnwnn", "*": "nwnnwnwnn",
};

export default function BarcodeGenerator() {
  const [value, setValue] = useState("TOOLR-2026");
  const svgRef = useRef<SVGSVGElement>(null);

  const { bars, totalWidth } = useMemo(() => {
    const clean = `*${value.toUpperCase().replace(/[^0-9A-Z\-. ]/g, "")}*`;
    const list: { x: number; w: number }[] = [];
    let x = 16;
    for (const ch of clean) {
      const pattern = CODE39[ch];
      if (!pattern) continue;
      for (let i = 0; i < pattern.length; i++) {
        const w = pattern[i] === "w" ? 6 : 2;
        if (i % 2 === 0) list.push({ x, w });
        x += w;
      }
      x += 3;
    }
    return { bars: list, totalWidth: x + 16 };
  }, [value]);

  const downloadSvg = () => {
    if (!svgRef.current) return;
    const xml = new XMLSerializer().serializeToString(svgRef.current);
    const blob = new Blob([xml], { type: "image/svg+xml" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `barcode-${value || "code"}.svg`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-3">
        <input value={value} onChange={(e) => setValue(e.target.value)} placeholder="A-Z, 0-9, -, ., space" className="flex-1 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-4 py-2 font-mono text-sm text-zinc-900 dark:text-zinc-100" />
        <button onClick={downloadSvg} className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 dark:bg-emerald-500 px-4 py-2 text-xs font-semibold text-white dark:text-zinc-950 hover:bg-emerald-500 dark:hover:bg-emerald-400">
          <Download className="h-3.5 w-3.5" /> Download SVG
        </button>
      </div>
      <div className="flex justify-center overflow-x-auto rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white p-8">
        <svg ref={svgRef} xmlns="http://www.w3.org/2000/svg" width={totalWidth} height={116} viewBox={`0 0 ${totalWidth} 116`}>
          <rect width={totalWidth} height={116} fill="#ffffff" />
          {bars.map((b, i) => (
            <rect key={i} x={b.x} y={12} width={b.w} height={76} fill="#09090b" />
          ))}
          <text x={totalWidth / 2} y={108} textAnchor="middle" fontFamily="monospace" fontSize="14" fill="#09090b">
            {value.toUpperCase()}
          </text>
        </svg>
      </div>
    </div>
  );
}
