import { spawnSync } from "child_process";
import path from "path";
import { fileURLToPath } from "url";

const dir = path.dirname(fileURLToPath(import.meta.url));

function run(script, args) {
  const result = spawnSync(process.execPath, [path.join(dir, script), ...args], {
    stdio: "inherit",
    cwd: path.join(dir, "..", ".."),
  });
  if (result.status !== 0) process.exit(result.status ?? 1);
}

run("capture.mjs", ["--out=actual-after.png"]);
run("page-compare.mjs", ["--actual=actual-after.png"]);
run("page-audit.mjs", []);
