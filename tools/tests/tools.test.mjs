import test from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, writeFileSync, chmodSync, readFileSync, cpSync, mkdirSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { spawnSync } from "node:child_process";
import { scanText, isEnvFile } from "../scan-secrets.mjs";
import { judge } from "../audit-gate.mjs";
import { checkSite } from "../check-sites.mjs";

test("secret scanner catches real shapes and ignores examples", () => {
  const fake = "gh" + "p_" + "a".repeat(36);
  assert.equal(scanText(`x\ntoken=${fake}`)[0].line, 2);
  assert.equal(scanText("postgres" + "ql://admin:S3cretValue@db.example.com/x").length, 1);
  assert.equal(scanText('DATABASE_URL="postgresql://user:password@host/db"').length, 0);
  assert.ok(isEnvFile("server/.env") && isEnvFile(".env.local") && !isEnvFile("bizos/.env.example"));
});

test("audit gate blocks new and expired criticals only", () => {
  const v = { next: { name: "next", severity: "critical" }, zod: { name: "zod", severity: "high" } };
  assert.deepEqual(judge("a", v, {}, "2026-12-24").blocked, ["next"]);
  assert.deepEqual(judge("a", v, { a: [{ name: "next", until: "2027-01-31" }] }, "2026-12-24").blocked, []);
  assert.deepEqual(judge("a", v, { a: [{ name: "next", until: "2026-12-01" }] }, "2026-12-24").blocked, ["next"]);
});

test("site check retries, then reports the reason", async () => {
  let n = 0;
  const flaky = async () => (++n < 2 ? new Response("", { status: 500 }) : new Response("שלום"));
  assert.equal((await checkSite({ name: "a", url: "u", contains: "שלום" }, { wait: 0, get: flaky })).ok, true);
  const wrong = await checkSite({ name: "a", url: "u", contains: "x" }, { wait: 0, get: async () => new Response("y") });
  assert.deepEqual([wrong.ok, wrong.reason], [false, "expected text is missing"]);
});

for (const [env, touchesDb] of [["preview", false], ["production", true], ["", false]])
  test(`BizOS ${env || "unknown"} build ${touchesDb ? "syncs" : "never touches"} the database`, () => {
    const dir = mkdtempSync(join(tmpdir(), "bz-"));
    mkdirSync(join(dir, "scripts"));
    mkdirSync(join(dir, "bin"));
    cpSync(new URL("../../bizos/scripts/vercel-build.mjs", import.meta.url), join(dir, "scripts/vercel-build.mjs"));
    const log = join(dir, "log");
    writeFileSync(log, "");
    for (const c of ["npm", "npx", "node"]) {
      writeFileSync(join(dir, "bin", c), `#!/bin/sh\necho "${c} $*" >> "${log}"\n`);
      chmodSync(join(dir, "bin", c), 0o755);
    }
    const run = spawnSync(process.execPath, ["scripts/vercel-build.mjs"], { cwd: dir, env: { PATH: `${join(dir, "bin")}:/usr/bin:/bin`, VERCEL_ENV: env } });
    assert.equal(run.status, 0, String(run.stderr));
    assert.equal(/deploy:build|db push/.test(readFileSync(log, "utf8")), touchesDb);
  });

test("BizOS never accepts data loss when it deploys", () => {
  const { scripts } = JSON.parse(readFileSync(new URL("../../bizos/package.json", import.meta.url), "utf8"));
  for (const k of ["build", "deploy:build", "vercel-build"]) assert.ok(!scripts[k].includes("accept-data-loss"), k);
});
