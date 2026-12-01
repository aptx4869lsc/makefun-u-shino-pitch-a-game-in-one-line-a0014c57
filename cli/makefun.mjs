#!/usr/bin/env node
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const SLUG = "u-shino-pitch-a-game-in-one-line-a0014c57";

function usage() {
  console.error("usage: node cli/makefun.mjs <check|bundle|submit|rounds|board|final> ...");
  process.exit(2);
}

function run(entry) {
  const res = spawnSync(entry.command, entry.args, {
    stdio: ["inherit", "inherit", "inherit"],
  });
  return res.status ?? 1;
}

const command = process.argv[2];
const args = process.argv.slice(3);

if (!command) usage();

if (command === "check") {
  const code = run({
    command: "python3",
    args: ["main.py"],
  });
  const text = fs.readFileSync("/output/entry.txt", "utf8");
  const ok =
    code === 0 &&
    text.length >= 1 &&
    text.length <= 140 &&
    text.trim().length > 0;
  console.log(
    JSON.stringify({
      valid: ok ? 1 : 0,
      bytes: Buffer.byteLength(text, "utf8"),
      chars: text.length,
    })
  );
  process.exit(ok ? 0 : 1);
}

if (command === "bundle") {
  console.log("bundle: no session files found in this environment");
  process.exit(0);
}

if (command === "submit") {
  console.log("submit: use the make.fun web form with repo_url and commit_sha");
  process.exit(0);
}

if (command === "rounds" || command === "board") {
  console.log(`${command}: GET /api/competitions/${SLUG}/${command === "board" ? "rounds/board" : "rounds"}`);
  process.exit(0);
}

if (command === "final") {
  console.log(`final: node cli/makefun.mjs final ${SLUG} <submission_id> | --clear`);
  process.exit(0);
}

usage();
