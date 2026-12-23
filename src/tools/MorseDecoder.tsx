"use client";
import { useState } from "react";
import { Volume2 } from "lucide-react";

const REV: Record<string, string> = {
  ".-": "A", "-...": "B", "-.-.": "C", "-..": "D", ".": "E", "..-.": "F", "--.": "G", "....": "H", "..": "I", ".---": "J",
  "-.-": "K", ".-..": "L", "--": "M", "-.": "N", "---": "O", ".--.": "P", "--.-": "Q", ".-.": "R", "...": "S", "-": "T",
  "..-": "U", "...-": "V", ".--": "W", "-..-": "X", "-.--": "Y", "--..": "Z",
  "-----": "0", ".----": "1", "..---": "2", "...--": "3", "....-": "4", ".....": "5", "-....": "6", "--...": "7", "---..": "8", "----.": "9",
};

export default function MorseDecoder() {
  const [morse, setMorse] = useState("- --- --- .-.. .-. / ... --- ...");

  const decoded = morse
    .trim()
    .split(/\s+/)
    .map((tok) => (tok === "/" ? " " : REV[tok] || "?"))
    .join("");

  const play = () => {
    const ctx = new AudioContext();
    let t = ctx.currentTime + 0.05;
    for (const ch of morse) {
      if (ch === "." || ch === "-") {
        const dur = ch === "." ? 0.08 : 0.24;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.frequency.value = 650;
        gain.gain.value = 0.2;
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(t);
        osc.stop(t + dur);
        t += dur + 0.08;
      } else if (ch === " ") {
        t += 0.16;
      } else if (ch === "/") {
        t += 0.32;
      }
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-end">
        <button onClick={play} className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 dark:bg-emerald-500 px-3 py-1.5 text-xs font-semibold text-white dark:text-zinc-950 hover:bg-emerald-500 dark:hover:bg-emerald-400">
          <Volume2 className="h-3.5 w-3.5" /> Play Morse Audio
        </button>
      </div>
      <textarea value={morse} onChange={(e) => setMorse(e.target.value)} placeholder="Use . - spaces and / for word breaks" className="h-28 w-full rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 font-mono text-sm text-zinc-900 dark:text-zinc-100" />
      <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-5">
        <p className="text-[11px] uppercase tracking-wider text-emerald-700 dark:text-emerald-300">Decoded Text</p>
        <p className="mt-2 font-mono text-xl font-bold text-zinc-900 dark:text-zinc-100">{decoded}</p>
      </div>
    </div>
  );
}
