import { spawnSync } from "node:child_process";
import { cp, mkdtemp, realpath, rm, symlink } from "node:fs/promises";
import os from "node:os";
import path from "node:path";

// The declaration bundler treats TypeScript below any node_modules ancestor as external.
// Git dependency preparation can live inside pnpm's own node_modules store in CI.
const source = await realpath(process.cwd());
function build(cwd) {
  const result = spawnSync("pnpm", ["run", "build"], {
    cwd, stdio: "inherit", shell: process.platform === "win32",
    env: { ...process.env, pnpm_config_verify_deps_before_run: "false" },
  });
  if (result.error) throw result.error;
  if (result.status !== 0) throw new Error("SDK preparation build failed");
}
if (!source.split(path.sep).includes("node_modules")) {
  build(source);
} else {
  // pnpm can also redirect TMPDIR below its node_modules store.
  const temporaryRoot = os.tmpdir().split(path.sep).includes("node_modules") ? os.homedir() : os.tmpdir();
  const workspace = await mkdtemp(path.join(temporaryRoot, ".medrunner-sdk-build-"));
  try {
    for (const name of ["src", "openapi", "scripts", "package.json", "tsconfig.json", "tsup.config.ts", "pnpm-workspace.yaml"])
      await cp(path.join(source, name), path.join(workspace, name), { recursive: true });
    await symlink(path.join(source, "node_modules"), path.join(workspace, "node_modules"), process.platform === "win32" ? "junction" : "dir");
    build(workspace);
    await cp(path.join(workspace, "dist"), path.join(source, "dist"), { recursive: true });
  } finally {
    await rm(workspace, { recursive: true, force: true });
  }
}
