import assert from "node:assert/strict";
import { test } from "node:test";
import { down, plan, problems } from "./check.mjs";

const NOW = 1_800_000_000;
const site = { name: "Keepup", url: "https://keepup.example" };
const server = { name: "Server", url: "https://server.example/status.json", fresh: true };
const answer = (status, body = {}) => async () => ({ ok: status < 400, status, json: async () => body });
const refused = async () => {
  throw new Error("connect ECONNREFUSED");
};
const env = (fetch, waits = []) => ({ fetch, now: () => NOW, sleep: async (ms) => waits.push(ms) });

const why = async (target, fetch) => (await problems(target, env(fetch))).map((found) => `${found.name} ${found.why}`);
const status = (apps, age = 60) => answer(200, { checkedAt: NOW - age, apps });
const app = (id, up) => ({ id, up });

test("a site that answers is fine", async () => {
  assert.deepEqual(await why(site, answer(200)), []);
});

test("an error status and no answer are both problems", async () => {
  assert.deepEqual(await why(site, answer(503)), ["Keepup answered 503"]);
  assert.deepEqual(await why(site, refused), ["Keepup did not answer"]);
});

test("the server page must still be updating", async () => {
  assert.deepEqual(await why(server, status([app("taskify", true)])), []);
  assert.deepEqual(await why(server, status([], 3600)), ["Server stopped updating 60 minutes ago"]);
  assert.deepEqual(await why(server, answer(200, {})), ["Server sent an unreadable status"]);
});

test("an app the server reports as stopped is named", async () => {
  const fetch = status([app("keepup", false), app("taskify", true), app("maville", false)]);
  assert.deepEqual(await why(server, fetch), ["keepup app is stopped on the server", "maville app is stopped on the server"]);
});

test("one failed request is not an outage", async () => {
  let calls = 0;
  const once = async () => (calls++ === 0 ? refused() : answer(200)());
  const waits = [];
  assert.deepEqual(await down([site], env(once, waits)), []);
  assert.deepEqual(waits, [5 * 60 * 1000]);
});

test("still failing after the wait is an outage, and a healthy run never waits", async () => {
  assert.deepEqual(await down([site], env(refused)), [{ name: "Keepup", url: site.url, why: "did not answer" }]);
  const waits = [];
  await down([site], env(answer(200), waits));
  assert.deepEqual(waits, []);
});

test("only what failed both times is reported", async () => {
  let calls = 0;
  const moving = () => status(calls++ === 0 ? [app("keepup", false)] : [app("taskify", false)])();
  assert.deepEqual(await down([server], env(moving)), []);
});

const broken = [{ ...site, why: "did not answer" }];

test("an outage opens one issue and says nothing more while it lasts", () => {
  const opened = plan(null, broken);
  assert.equal(opened.action, "open");
  assert.equal(opened.title, "Down: Keepup");
  assert.match(opened.body, /Keepup did not answer: https:\/\/keepup\.example/);
  assert.equal(plan({ number: 1, title: "Down: Keepup" }, broken), null);
});

test("another app going down updates the issue", () => {
  const both = [...broken, { ...server, why: "answered 502" }];
  const changed = plan({ number: 1, title: "Down: Keepup" }, both);
  assert.equal(changed.action, "update");
  assert.equal(changed.title, "Down: Keepup, Server");
});

test("recovery closes the issue, and nothing happens when all was well", () => {
  assert.equal(plan({ number: 1, title: "Down: Keepup" }, []).action, "close");
  assert.equal(plan(null, []), null);
});
