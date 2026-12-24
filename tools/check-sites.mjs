// Smoke test for live sites: HTTP status, expected text and response time.
import { readFileSync, appendFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

export async function checkSite(site, { tries = 3, wait = 5000, get = fetch } = {}) {
  let reason = "";
  for (let i = 1; i <= tries; i++) {
    const start = Date.now();
    try {
      const res = await get(site.url, { redirect: "follow", signal: AbortSignal.timeout(20_000) });
      const body = await res.text();
      const ms = Date.now() - start;
      if (!res.ok) reason = `HTTP ${res.status}`;
      else if (site.contains && !body.includes(site.contains)) reason = "expected text is missing";
      else return { name: site.name, url: site.url, ok: true, status: res.status, ms };
    } catch (e) {
      reason = e.name === "TimeoutError" ? "no answer within 20 seconds" : "connection failed";
    }
    if (i < tries) await new Promise((r) => setTimeout(r, wait));
  }
  return { name: site.name, url: site.url, ok: false, reason };
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) {
  const sites = JSON.parse(readFileSync(new URL("./sites.json", import.meta.url), "utf8"));
  const results = await Promise.all(sites.map((s) => checkSite(s)));
  const text = results.map((r) => `- ${r.ok ? "OK" : "DOWN"} ${r.name} (${r.url}): ${r.ok ? `${r.status}, ${r.ms} ms` : r.reason}`).join("\n");
  console.log(text);
  writeFileSync("site-report.md", text + "\n");
  if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, `## Live sites\n\n${text}\n`);
  process.exit(results.every((r) => r.ok) ? 0 : 1);
}
