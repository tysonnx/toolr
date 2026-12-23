"use client";
import { useState } from "react";
import { Check, Copy, RefreshCw } from "lucide-react";

const WORDLIST = [
  "anchor", "atlas", "badge", "basin", "beacon", "birch", "blade", "boulder", "breeze", "bridge",
  "canyon", "cedar", "cipher", "cliff", "cloud", "cobalt", "comet", "compass", "copper", "coral",
  "crater", "crest", "cypress", "delta", "drift", "ember", "falcon", "ferry", "field", "fjord",
  "flint", "forest", "forge", "frost", "garden", "glacier", "granite", "grove", "harbor", "haven",
  "horizon", "island", "ivory", "jasper", "kernel", "lagoon", "lantern", "larch", "laurel", "ledger",
  "meadow", "mesa", "mineral", "mirror", "moss", "nebula", "nickel", "north", "oak", "obsidian",
  "ocean", "olive", "onyx", "orbit", "orchid", "otter", "pebble", "pine", "planet", "plaza",
  "prism", "quartz", "radar", "rapids", "raven", "reef", "ridge", "river", "robin", "saddle",
  "saffron", "sage", "salmon", "satin", "scarlet", "shadow", "shell", "signal", "silver", "slate",
  "spruce", "summit", "sunset", "swift", "temple", "timber", "topaz", "trail", "valley", "vector",
];

function makePhrase(count: number, sep: string) {
  const rand = new Uint32Array(count);
  crypto.getRandomValues(rand);
  return Array.from(rand, (n) => WORDLIST[n % WORDLIST.length]).join(sep);
}

export default function PassphraseGenerator() {
  const [words, setWords] = useState(5);
  const [sep, setSep] = useState("-");
  const [phrase, setPhrase] = useState(() => (typeof window === "undefined" ? "" : makePhrase(5, "-")));
  const [copied, setCopied] = useState(false);

  const regen = (c = words, s = sep) => setPhrase(makePhrase(c, s));
  const copy = async () => {
    await navigator.clipboard.writeText(phrase);
    setCopied(true);
    setTimeout(() => setCopied(false), 1200);
  };

  return (
    <div className="space-y-4 rounded-xl border border-zinc-200 bg-zinc-50 p-6 dark:border-zinc-800 dark:bg-zinc-900/50">
      <div className="flex flex-wrap items-center gap-3 text-xs text-zinc-600 dark:text-zinc-400">
        <label className="flex items-center gap-2">Words ({words})<input type="range" min={3} max={10} value={words} onChange={(e) => { const n = Number(e.target.value); setWords(n); regen(n, sep); }} /></label>
        <select value={sep} onChange={(e) => { setSep(e.target.value); regen(words, e.target.value); }} className="rounded-lg border border-zinc-200 bg-white px-2.5 py-1.5 dark:border-zinc-800 dark:bg-zinc-950">
          <option value="-">Hyphen (-)</option>
          <option value=" ">Space</option>
          <option value=".">Dot (.)</option>
          <option value="_">Underscore (_)</option>
        </select>
        <button onClick={() => regen()} className="inline-flex items-center gap-1 rounded-lg border border-zinc-200 bg-white px-3 py-1.5 dark:border-zinc-800 dark:bg-zinc-950"><RefreshCw className="h-3.5 w-3.5" /> Regenerate</button>
      </div>
      <div className="flex items-center justify-between gap-3 rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-950">
        <code className="break-all font-mono text-base font-medium text-zinc-900 dark:text-zinc-100">{phrase}</code>
        <button onClick={copy} className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-zinc-900 px-3 py-1.5 text-xs font-medium text-white dark:bg-zinc-100 dark:text-zinc-950">{copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />} Copy</button>
      </div>
      <p className="text-[11px] text-zinc-500">Uses crypto.getRandomValues locally (~{(words * Math.log2(WORDLIST.length)).toFixed(0)} bits entropy across 100-word set).</p>
    </div>
  );
}
