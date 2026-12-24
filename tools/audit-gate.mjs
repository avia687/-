// Dependency gate: blocks any critical vulnerability that is not listed in
// tools/audit-baseline.json. Baseline entries expire, so they cannot be forgotten.
import { spawnSync } from "node:child_process";
import { readFileSync, appendFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

export function judge(project, vulnerabilities, baseline, today) {
  const critical = Object.values(vulnerabilities).filter((v) => v.severity === "critical").map((v) => v.name);
  const known = new Map((baseline[project] ?? []).map((b) => [b.name, b.until]));
  return {
    blocked: critical.filter((n) => !known.has(n) || known.get(n) < today),
    accepted: critical.filter((n) => known.has(n) && known.get(n) >= today),
  };
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) {
  const baseline = JSON.parse(readFileSync(new URL("./audit-baseline.json", import.meta.url), "utf8"));
  const today = new Date().toISOString().slice(0, 10);
  let failed = false;
  const rows = ["| Project | Critical | High | Moderate | Blocked |", "|---|---|---|---|---|"];
  for (const project of process.argv.slice(2)) {
    const run = spawnSync("npm", ["audit", "--package-lock-only", "--json"], { cwd: project, encoding: "utf8", maxBuffer: 1 << 26 });
    let report;
    try { report = JSON.parse(run.stdout); } catch { report = {}; }
    if (!report.vulnerabilities) {
      console.error(`${project}: npm audit gave no result, so the gate cannot pass`);
      failed = true;
      continue;
    }
    const { blocked, accepted } = judge(project, report.vulnerabilities, baseline, today);
    const c = report.metadata.vulnerabilities;
    rows.push(`| ${project} | ${c.critical} | ${c.high} | ${c.moderate} | ${blocked.join(", ") || "none"} |`);
    if (accepted.length) console.log(`${project}: known critical, accepted until the baseline date: ${accepted.join(", ")}`);
    if (blocked.length) { console.error(`${project}: critical vulnerability in ${blocked.join(", ")}`); failed = true; }
  }
  console.log(rows.join("\n"));
  if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, `## Dependencies\n\n${rows.join("\n")}\n`);
  process.exit(failed ? 1 : 0);
}
