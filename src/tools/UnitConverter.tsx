"use client";
import { useState } from "react";

const FACTORS: Record<string, Record<string, number>> = {
  Length: { m: 1, km: 1000, cm: 0.01, mm: 0.001, mi: 1609.344, yd: 0.9144, ft: 0.3048, in: 0.0254 },
  Weight: { kg: 1, g: 0.001, mg: 1e-6, lb: 0.453592, oz: 0.0283495, ton: 1000 },
  Speed: { "m/s": 1, "km/h": 1 / 3.6, mph: 0.44704, knot: 0.514444 },
  Area: { "m²": 1, "km²": 1e6, "ft²": 0.092903, acre: 4046.856, hectare: 10000 },
  Volume: { L: 1, mL: 0.001, gal: 3.78541, cup: 0.236588, "m³": 1000 },
};

export default function UnitConverter() {
  const [cat, setCat] = useState("Length");
  const [value, setValue] = useState(1);
  const [from, setFrom] = useState("km");
  const [to, setTo] = useState("mi");

  const cats = [...Object.keys(FACTORS), "Temperature"];

  const switchCat = (next: string) => {
    setCat(next);
    if (next === "Temperature") {
      setFrom("C");
      setTo("F");
    } else {
      const keys = Object.keys(FACTORS[next]);
      setFrom(keys[0]);
      setTo(keys[1] || keys[0]);
    }
  };

  let out = 0;
  if (cat === "Temperature") {
    let c = value;
    if (from === "F") c = (value - 32) * (5 / 9);
    else if (from === "K") c = value - 273.15;
    out = to === "C" ? c : to === "F" ? c * (9 / 5) + 32 : c + 273.15;
  } else {
    const map = FACTORS[cat];
    const base = value * (map[from] || 1);
    out = base / (map[to] || 1);
  }

  const units = cat === "Temperature" ? ["C", "F", "K"] : Object.keys(FACTORS[cat]);

  return (
    <div className="space-y-4 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-6">
      <div className="flex flex-wrap gap-2">
        {cats.map((c) => (
          <button key={c} onClick={() => switchCat(c)} className={`rounded-lg px-3 py-1.5 text-xs ${cat === c ? "bg-emerald-600 dark:bg-emerald-500 font-semibold text-white dark:text-zinc-950" : "border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 text-zinc-700 dark:text-zinc-300"}`}>
            {c}
          </button>
        ))}
      </div>
      <div className="grid gap-3 sm:grid-cols-3">
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Value<input type="number" value={value} onChange={(e) => setValue(Number(e.target.value))} className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-sm text-zinc-900 dark:text-zinc-100" /></label>
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">From<select value={from} onChange={(e) => setFrom(e.target.value)} className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-sm text-zinc-900 dark:text-zinc-100">{units.map((u) => <option key={u} value={u}>{u}</option>)}</select></label>
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">To<select value={to} onChange={(e) => setTo(e.target.value)} className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-sm text-zinc-900 dark:text-zinc-100">{units.map((u) => <option key={u} value={u}>{u}</option>)}</select></label>
      </div>
      <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-5 text-center">
        <p className="font-mono text-3xl font-bold text-emerald-600 dark:text-emerald-400">
          {Number(out.toPrecision(8)).toLocaleString()} <span className="text-base text-zinc-700 dark:text-zinc-300">{to}</span>
        </p>
      </div>
    </div>
  );
}
