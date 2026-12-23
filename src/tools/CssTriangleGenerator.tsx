"use client";
import { useState } from "react";
import { Check, Copy } from "lucide-react";

export default function CssTriangleGenerator() {
  const [dir, setDir] = useState<"up" | "down" | "left" | "right">("up");
  const [size, setSize] = useState(28);
  const [color, setColor] = useState("#10b981");
  const [copied, setCopied] = useState(false);

  const borderStyle =
    dir === "up"
      ? `border-width: 0 ${size}px ${size}px ${size}px; border-color: transparent transparent ${color} transparent;`
      : dir === "down"
      ? `border-width: ${size}px ${size}px 0 ${size}px; border-color: ${color} transparent transparent transparent;`
      : dir === "left"
      ? `border-width: ${size}px ${size}px ${size}px 0; border-color: transparent ${color} transparent transparent;`
      : `border-width: ${size}px 0 ${size}px ${size}px; border-color: transparent transparent transparent ${color};`;
  const css = `width: 0; height: 0; border-style: solid; ${borderStyle}`;

  const previewStyle: React.CSSProperties = {
    width: 0,
    height: 0,
    borderStyle: "solid",
    borderWidth:
      dir === "up" ? `0 ${size}px ${size}px ${size}px`
      : dir === "down" ? `${size}px ${size}px 0 ${size}px`
      : dir === "left" ? `${size}px ${size}px ${size}px 0`
      : `${size}px 0 ${size}px ${size}px`,
    borderColor:
      dir === "up" ? `transparent transparent ${color} transparent`
      : dir === "down" ? `${color} transparent transparent transparent`
      : dir === "left" ? `transparent ${color} transparent transparent`
      : `transparent transparent transparent ${color}`,
  };

  const copy = async () => {
    await navigator.clipboard.writeText(css);
    setCopied(true);
    setTimeout(() => setCopied(false), 1200);
  };

  return (
    <div className="space-y-4">
      <div className="flex h-40 items-center justify-center rounded-xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950">
        <div style={previewStyle} />
      </div>
      <div className="flex flex-wrap items-center gap-3 rounded-xl border border-zinc-200 bg-zinc-50 p-4 text-xs dark:border-zinc-800 dark:bg-zinc-900/50">
        {(["up", "down", "left", "right"] as const).map((d) => (
          <button key={d} onClick={() => setDir(d)} className={`rounded-lg px-3 py-1.5 capitalize ${dir === d ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-950" : "border border-zinc-200 bg-white text-zinc-600 dark:border-zinc-800 dark:bg-zinc-950"}`}>{d}</button>
        ))}
        <label className="flex items-center gap-2 text-zinc-500">Size ({size}px)<input type="range" min={8} max={64} value={size} onChange={(e) => setSize(Number(e.target.value))} /></label>
        <input type="color" value={color} onChange={(e) => setColor(e.target.value)} className="h-8 w-10 rounded border border-zinc-200 dark:border-zinc-800" />
        <button onClick={copy} className="ml-auto inline-flex items-center gap-1 rounded-lg bg-zinc-900 px-3 py-1.5 font-medium text-white dark:bg-zinc-100 dark:text-zinc-950">{copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />} Copy CSS</button>
      </div>
      <pre className="rounded-xl border border-zinc-200 bg-white p-4 font-mono text-xs break-all dark:border-zinc-800 dark:bg-zinc-950">{css}</pre>
    </div>
  );
}
