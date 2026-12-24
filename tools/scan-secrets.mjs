// Fails when a tracked file looks like it holds a real credential.
// Prints file, line and rule only, never the value.
import { execFileSync } from "node:child_process";
import { readFileSync, statSync } from "node:fs";
import { pathToFileURL } from "node:url";

const RULES = {
  "OpenAI or Anthropic key": /\bsk-(?:ant-|proj-)?[A-Za-z0-9_-]{24,}/,
  "GitHub token": /\b(?:gh[pousr]_[A-Za-z0-9]{36,}|github_pat_[A-Za-z0-9_]{40,})/,
  "AWS access key": /\bAKIA[0-9A-Z]{16}\b/,
  "Google API key": /\bAIza[0-9A-Za-z_-]{35}\b/,
  "Stripe live key": /\b[sr]k_live_[0-9A-Za-z]{20,}/,
  "Slack token": /\bxox[baprs]-[0-9A-Za-z-]{20,}/,
  "Private key": /-----BEGIN (?:[A-Z]+ )?PRIVATE KEY-----/,
  "Database URL with password": /\b(?:postgres(?:ql)?|mysql|mongodb(?:\+srv)?):\/\/[^\s:@/"']+:(?!password@|pass@|x@|\$|<)[^\s@/"']{4,}@(?!localhost|127\.0\.0\.1)/i,
};

export function scanText(text) {
  const hits = [];
  text.split("\n").forEach((line, i) => {
    for (const [rule, re] of Object.entries(RULES)) if (re.test(line)) hits.push({ line: i + 1, rule });
  });
  return hits;
}
export const isEnvFile = (f) => /(^|\/)\.env(\.|$)/.test(f) && !/\.(example|sample|template)$/.test(f);

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) {
  const files = execFileSync("git", ["ls-files", "-z"], { encoding: "utf8" }).split("\0").filter(Boolean);
  const problems = files.filter(isEnvFile).map((f) => `${f}: environment file is tracked`);
  for (const f of files) {
    if (statSync(f).size > 1_000_000) continue;
    const buf = readFileSync(f);
    if (buf.includes(0)) continue;
    for (const h of scanText(buf.toString("utf8"))) problems.push(`${f}:${h.line}: ${h.rule}`);
  }
  if (problems.length) {
    console.error(problems.join("\n"));
    process.exit(1);
  }
  console.log(`No secrets found in ${files.length} tracked files.`);
}
