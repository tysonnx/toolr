"use client";
import { useState } from "react";
import { Plus, Trash2 } from "lucide-react";

interface Room {
  id: number;
  name: string;
  sqft: number;
}

export default function RentSplitter() {
  const [rent, setRent] = useState(2400);
  const [rooms, setRooms] = useState<Room[]>([
    { id: 1, name: "Alex (Master)", sqft: 220 },
    { id: 2, name: "Sam (Bedroom 2)", sqft: 150 },
    { id: 3, name: "Riley (Bedroom 3)", sqft: 130 },
  ]);

  const totalSqft = rooms.reduce((s, r) => s + Math.max(0, r.sqft), 0);

  return (
    <div className="space-y-4 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">
          Total Monthly Rent
          <input type="number" min={0} value={rent} onChange={(e) => setRent(Number(e.target.value))} className="block w-48 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-sm text-zinc-900 dark:text-zinc-100" />
        </label>
        <button
          onClick={() => setRooms((prev) => [...prev, { id: Date.now(), name: `Room ${prev.length + 1}`, sqft: 120 }])}
          className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 dark:bg-emerald-500 px-3 py-2 text-xs font-semibold text-white dark:text-zinc-950 hover:bg-emerald-500 dark:hover:bg-emerald-400"
        >
          <Plus className="h-3.5 w-3.5" /> Add Roommate
        </button>
      </div>

      <div className="space-y-2">
        {rooms.map((room) => {
          const share = totalSqft > 0 ? (room.sqft / totalSqft) * rent : 0;
          const pct = totalSqft > 0 ? (room.sqft / totalSqft) * 100 : 0;
          return (
            <div key={room.id} className="grid items-center gap-3 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-3 sm:grid-cols-[1fr_110px_140px_36px]">
              <input value={room.name} onChange={(e) => setRooms((rs) => rs.map((r) => (r.id === room.id ? { ...r, name: e.target.value } : r)))} className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900 px-2.5 py-1.5 text-xs text-zinc-900 dark:text-zinc-100" />
              <input type="number" min={1} value={room.sqft} onChange={(e) => setRooms((rs) => rs.map((r) => (r.id === room.id ? { ...r, sqft: Number(e.target.value) } : r)))} className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900 px-2.5 py-1.5 text-xs text-zinc-900 dark:text-zinc-100" placeholder="sq ft" />
              <div className="text-right">
                <p className="font-mono text-sm font-bold text-emerald-600 dark:text-emerald-400">${share.toFixed(2)}</p>
                <p className="text-[10px] text-zinc-500">{pct.toFixed(1)}% of space</p>
              </div>
              <button onClick={() => setRooms((rs) => rs.filter((r) => r.id !== room.id))} className="rounded p-1.5 text-zinc-500 hover:bg-red-500/20 hover:text-red-700 dark:hover:text-red-300">
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
