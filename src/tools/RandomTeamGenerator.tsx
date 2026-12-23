"use client";
import { useState } from "react";

export default function RandomTeamGenerator() {
  const [namesRaw, setNamesRaw] = useState("Alex\nSam\nMaya\nJordan\nCasey\nTaylor\nRiley\nMorgan");
  const [teamCount, setTeamCount] = useState(2);
  const [teams, setTeams] = useState<string[][]>([]);

  const generate = () => {
    const list = namesRaw.split("\n").map((s) => s.trim()).filter(Boolean);
    for (let i = list.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [list[i], list[j]] = [list[j], list[i]];
    }
    const buckets: string[][] = Array.from({ length: teamCount }, () => []);
    list.forEach((name, idx) => buckets[idx % teamCount].push(name));
    setTeams(buckets);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-end gap-3">
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Number of Teams<input type="number" min={2} max={12} value={teamCount} onChange={(e) => setTeamCount(Math.max(2, Number(e.target.value)))} className="block w-28 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs text-zinc-900 dark:text-zinc-100" /></label>
        <button onClick={generate} className="rounded-lg bg-emerald-600 dark:bg-emerald-500 px-5 py-2 text-xs font-semibold text-white dark:text-zinc-950 hover:bg-emerald-500 dark:hover:bg-emerald-400">Shuffle into Teams</button>
      </div>
      <textarea value={namesRaw} onChange={(e) => setNamesRaw(e.target.value)} className="h-36 w-full rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 text-sm text-zinc-900 dark:text-zinc-100" />
      {teams.length > 0 && (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {teams.map((members, i) => (
            <div key={i} className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-4">
              <p className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">Team {i + 1} ({members.length})</p>
              <ul className="mt-2 space-y-1 text-xs text-zinc-800 dark:text-zinc-200">
                {members.map((m, j) => <li key={j}>• {m}</li>)}
              </ul>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
