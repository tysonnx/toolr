"use client";
import { useState } from "react";
import { Check } from "lucide-react";

const RECIPES = [
  ["Undo last commit (keep changes)", "git reset --soft HEAD~1"],
  ["Amend last commit message", 'git commit --amend -m "New message"'],
  ["Create & switch to new branch", "git switch -c feat/my-feature"],
  ["Stash with message", 'git stash push -u -m "wip"'],
  ["Clean untracked files preview", "git clean -fdn"],
  ["Interactive rebase last 3 commits", "git rebase -i HEAD~3"],
  ["Force push safely", "git push --force-with-lease"],
  ["Delete local & remote branch", "git branch -d old-branch && git push origin --delete old-branch"],
  ["Compact graph log", "git log --oneline --graph --decorate -n 15"],
  ["Discard uncommitted file edits", "git restore path/to/file"],
];

export default function GitCommandBuilder() {
  const [copied, setCopied] = useState<string | null>(null);
  const copy = async (cmd: string) => {
    await navigator.clipboard.writeText(cmd);
    setCopied(cmd);
    setTimeout(() => setCopied(null), 1200);
  };

  return (
    <div className="space-y-2">
      {RECIPES.map(([label, cmd]) => (
        <button key={cmd} onClick={() => copy(cmd)} className="flex w-full flex-col gap-1 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-4 text-left hover:border-emerald-500/50">
          <div className="flex items-center justify-between text-xs text-zinc-700 dark:text-zinc-300">
            <span className="font-medium">{label}</span>
            {copied === cmd && <span className="inline-flex items-center gap-1 text-[11px] text-emerald-600 dark:text-emerald-400"><Check className="h-3 w-3" /> Copied</span>}
          </div>
          <code className="font-mono text-xs text-emerald-700 dark:text-emerald-300">{cmd}</code>
        </button>
      ))}
    </div>
  );
}
