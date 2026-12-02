/** Build on Windows: Next's native dependency trace belongs to the target OS. */
import { spawnSync } from "node:child_process";
import { rmSync } from "node:fs";
if (process.platform !== "win32" || process.arch !== "x64") {
  throw new Error("Gere o instalador em Windows x64. As dependências nativas não podem ser empacotadas a partir de outro sistema.");
}
const npmCli = process.env.npm_execpath;
if (!npmCli) throw new Error("Execute com npm run desktop:dist:win");
function run(args, env = {}) {
  const result = spawnSync(process.execPath, args, { stdio: "inherit", env: { ...process.env, NEXT_TELEMETRY_DISABLED: "1", ...env } });
  if (result.error) throw result.error;
  if (result.status !== 0) process.exit(result.status ?? 1);
}
rmSync("dist", { recursive: true, force: true });
rmSync(".next/standalone", { recursive: true, force: true });
run([npmCli, "run", "build"]);
run(["scripts/smoke-provider-runtime.mjs"]);
run(["scripts/build-server.mjs"]);
run(["scripts/smoke-server.mjs", "--electron"]);
run(["node_modules/electron-builder/cli.js", "--win", "--x64", "--publish", "never"], { CSC_IDENTITY_AUTO_DISCOVERY: "false" });
console.log("Instalador em português gerado na pasta dist.");
