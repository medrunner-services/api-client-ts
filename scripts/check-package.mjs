import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

for (const name of ["dist/index.d.ts", "dist/index.d.mts"]) {
  const declarations = await readFile(name, "utf8");
  assert.ok(!/^(?:import|export).*from\s+["']\./m.test(declarations),
    `${name} references source files outside the published declaration bundle`);
}
console.log("Verified self-contained SDK declaration bundles.");
