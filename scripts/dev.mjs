import { spawn } from "node:child_process";

// Accept the preview daemon's host/port options and the equivalent Next.js options.
const input = process.argv.slice(2);
const args = [];
for (let i = 0; i < input.length; i++) {
  const arg = input[i];
  if (arg === "--strictPort") continue; // Next.js respects an explicitly selected port.
  args.push(arg === "--host" ? "--hostname" : arg);
}
const child = spawn(process.execPath, ["node_modules/next/dist/bin/next", "dev", "--webpack", ...args], { stdio: "inherit" });
child.on("error", (error) => { console.error(error.message); process.exitCode = 1; });
child.on("exit", (code) => { process.exitCode = code ?? 1; });
for (const signal of ["SIGINT", "SIGTERM"]) process.on(signal, () => child.kill(signal));
