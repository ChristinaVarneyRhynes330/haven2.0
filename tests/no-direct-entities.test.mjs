import test from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { join, relative, sep } from "node:path";
import { fileURLToPath, URL } from "node:url";

const root = fileURLToPath(new URL("../src/", import.meta.url));
function walk(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const p = join(dir, entry.name);
    return entry.isDirectory() ? walk(p) : /\.(js|jsx)$/.test(entry.name) ? [p] : [];
  });
}
test("no direct browser SDK entity calls outside explicit provider and legacy purge", () => {
  const violations = [];
  for (const file of walk(root)) {
    const path = relative(root, file).split(sep).join("/");
    const lines = readFileSync(file, "utf8").split("\n");
    for (const [i, line] of lines.entries()) {
      if (!/\bbase44\.entities\b/.test(line)) continue;
      if (path === "services/entity-service.js" && line.trim() === "export const entityService = createEntityService(base44.entities);") continue;
      if (path === "routes/_authed/settings.jsx" && line.trim() === "await base44.entities[name].deleteMany({});") continue;
      violations.push(path + ":" + (i + 1));
    }
  }
  assert.deepEqual(violations, []);
});
