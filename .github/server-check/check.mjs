// Checks Rayyan's server and websites from outside, and keeps one GitHub issue open while
// something is down. GitHub emails the owner when the issue opens, changes and closes.
import { execFileSync } from "node:child_process";
import { pathToFileURL } from "node:url";

const site = (name, url) => ({ name, url });

// Public addresses only. The server page says whether the machine is alive and which of its apps run.
export const TARGETS = [
  { ...site("Server", "https://vps-e2816526.vps.ovh.ca/status.json"), fresh: true },
  site("Portfolio", "https://rayyanoumlil.com"),
  site("BuyBuddy", "https://buybuddy.rayyanoumlil.com"),
  site("CustoFlow", "https://custoflow.rayyanoumlil.com"),
  site("Emotion", "https://emotion.rayyanoumlil.com"),
  site("Finance Hub", "https://finance.rayyanoumlil.com"),
  site("Keepup", "https://keepup.rayyanoumlil.com"),
  site("Ma Ville", "https://maville.rayyanoumlil.com"),
  site("OpenProxyAI", "https://openproxyai.com"),
  site("Quintette", "https://quintette.rayyanoumlil.com"),
  site("Quintette team", "https://quintette-team.rayyanoumlil.com"),
  site("Risk Engine", "https://risk.rayyanoumlil.com"),
  site("Taskify", "https://taskify.rayyanoumlil.com"),
];

const STALE_AFTER = 10 * 60; // the server writes its status every few seconds
const CONFIRM_AFTER = 5 * 60 * 1000; // longer than a redeploy
const LABEL = "server-check";

/** What is wrong with one address now, as a list: the server page can name several apps. */
export async function problems(target, { fetch, now }) {
  const { name, url } = target;
  const wrong = (why, who = name) => ({ name: who, url, why });
  try {
    const response = await fetch(url, { signal: AbortSignal.timeout(20_000), cache: "no-store" });
    if (!response.ok) return [wrong(`answered ${response.status}`)];
    if (!target.fresh) return [];
    const { checkedAt, apps } = await response.json();
    if (typeof checkedAt !== "number" || !Array.isArray(apps)) return [wrong("sent an unreadable status")];
    const age = now() - checkedAt;
    if (age > STALE_AFTER) return [wrong(`stopped updating ${Math.round(age / 60)} minutes ago`)];
    return apps.filter((app) => !app.up).map((app) => wrong("app is stopped on the server", app.id));
  } catch {
    return [wrong("did not answer")];
  }
}

/** What fails twice, five minutes apart. */
export async function down(targets, env) {
  const failing = async (list) => (await Promise.all(list.map((target) => problems(target, env)))).flat();
  const first = await failing(targets);
  if (!first.length) return [];
  await env.sleep(CONFIRM_AFTER);
  const names = new Set(first.map(({ name }) => name));
  const urls = new Set(first.map(({ url }) => url));
  return (await failing(targets.filter(({ url }) => urls.has(url)))).filter(({ name }) => names.has(name));
}

export function plan(issue, broken) {
  if (!broken.length) return issue ? { action: "close", comment: "Everything answers again." } : null;
  const title = `Down: ${broken.map(({ name }) => name).join(", ")}`;
  if (issue?.title === title) return null;
  const body = broken.map(({ name, url, why }) => `- ${name} ${why}: ${url}`).join("\n");
  return issue ? { action: "update", title, body, comment: `Now down:\n\n${body}` } : { action: "open", title, body };
}

const gh = (...args) => execFileSync("gh", args, { encoding: "utf8" });

function apply(issue, change, owner) {
  if (change.action === "open") {
    gh("label", "create", LABEL, "--force", "--description", "Opened by the outside server check");
    gh("issue", "create", "--title", change.title, "--body", change.body, "--label", LABEL, "--assignee", owner);
    return;
  }
  const number = String(issue.number);
  if (change.action === "close") {
    gh("issue", "close", number, "--comment", change.comment);
    return;
  }
  gh("issue", "edit", number, "--title", change.title, "--body", change.body);
  gh("issue", "comment", number, "--body", change.comment);
}

async function main() {
  const extra = process.env.EXTRA_URL?.trim();
  const targets = extra ? [...TARGETS, site("Test address", extra)] : TARGETS;
  const broken = await down(targets, {
    fetch,
    now: () => Date.now() / 1000,
    sleep: (ms) => new Promise((resolve) => setTimeout(resolve, ms)),
  });
  console.log(`checked ${targets.length} addresses, ${broken.length} problems`);
  for (const { name, why } of broken) console.log("DOWN", name, why);
  const [issue] = JSON.parse(gh("issue", "list", "--label", LABEL, "--state", "open", "--json", "number,title"));
  const change = plan(issue ?? null, broken);
  if (change) apply(issue, change, process.env.GITHUB_REPOSITORY_OWNER);
  console.log(change ? `issue: ${change.action}` : "issue: nothing to change");
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) await main();
