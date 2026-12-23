"use client";
import { useMemo, useState } from "react";
import { Check, Copy } from "lucide-react";

export default function DockerRunToCompose() {
  const [cmd, setCmd] = useState("docker run -d --name web -p 8080:80 -e NODE_ENV=production -v ./data:/app/data nginx:alpine");
  const [copied, setCopied] = useState(false);

  const yaml = useMemo(() => {
    const tokens = cmd.trim().split(/\s+/);
    const nameIdx = tokens.indexOf("--name");
    const service = nameIdx >= 0 && tokens[nameIdx + 1] ? tokens[nameIdx + 1] : "app";
    const ports: string[] = [];
    const envs: string[] = [];
    const vols: string[] = [];
    for (let i = 0; i < tokens.length; i++) {
      if ((tokens[i] === "-p" || tokens[i] === "--publish") && tokens[i + 1]) ports.push(tokens[++i]);
      else if ((tokens[i] === "-e" || tokens[i] === "--env") && tokens[i + 1]) envs.push(tokens[++i]);
      else if ((tokens[i] === "-v" || tokens[i] === "--volume") && tokens[i + 1]) vols.push(tokens[++i]);
    }
    const image = tokens[tokens.length - 1] || "alpine";
    const lines = [
      "services:",
      `  ${service}:`,
      `    image: ${image}`,
      ...(ports.length ? ["    ports:", ...ports.map((p) => `      - "${p}"`)] : []),
      ...(envs.length ? ["    environment:", ...envs.map((e) => `      - ${e}`)] : []),
      ...(vols.length ? ["    volumes:", ...vols.map((v) => `      - ${v}`)] : []),
      "    restart: unless-stopped",
    ];
    return lines.join("\n");
  }, [cmd]);

  const copy = async () => {
    await navigator.clipboard.writeText(yaml);
    setCopied(true);
    setTimeout(() => setCopied(false), 1200);
  };

  return (
    <div className="space-y-4">
      <textarea value={cmd} onChange={(e) => setCmd(e.target.value)} spellCheck={false} className="h-24 w-full rounded-xl border border-zinc-200 bg-white p-4 font-mono text-xs dark:border-zinc-800 dark:bg-zinc-950" />
      <div className="flex justify-end"><button onClick={copy} className="inline-flex items-center gap-1.5 rounded-lg bg-zinc-900 px-3 py-1.5 text-xs font-medium text-white dark:bg-zinc-100 dark:text-zinc-950">{copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />} Copy YAML</button></div>
      <pre className="rounded-xl border border-zinc-200 bg-zinc-50 p-4 font-mono text-xs dark:border-zinc-800 dark:bg-zinc-900/50">{yaml}</pre>
    </div>
  );
}
