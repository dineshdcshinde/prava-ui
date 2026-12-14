// Publishes the next beta: checks, version bump, npm publish, git push.
// Run with `npm run release:beta`. It stops before anything permanent and asks first.
import { execSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { createInterface } from "node:readline/promises";
import assert from "node:assert/strict";

const pkg = JSON.parse(readFileSync("package.json", "utf8"));

const nextBeta = (version) => {
  const match = /^(\d+\.\d+\.\d+)-beta\.(\d+)$/.exec(version);
  if (!match)
    throw new Error(`${version} is not a beta (x.y.z-beta.N).`);
  return `${match[1]}-beta.${Number(match[2]) + 1}`;
};
assert.equal(nextBeta("2.0.0-beta.0"), "2.0.0-beta.1");
assert.equal(nextBeta("2.0.0-beta.9"), "2.0.0-beta.10");

const out = (cmd) => execSync(cmd, { encoding: "utf8" }).trim();
const stop = (message) => {
  console.error(`\n✖ ${message}`);
  process.exit(1);
};
const step = (title, cmd, retry = cmd) => {
  console.log(`\n▶ ${title}\n  $ ${cmd}`);
  try {
    execSync(cmd, { stdio: "inherit" });
  } catch {
    stop(`"${title}" failed. Fix it, then run: ${retry}`);
  }
};

const version = nextBeta(pkg.version);
const tag = `v${version}`;

// 1. Preflight: nothing here changes anything.
console.log(`Releasing ${pkg.name} ${pkg.version} → ${version}`);
if (out("git branch --show-current") !== "main")
  stop("Switch to the main branch first.");
if (out("git status --porcelain"))
  stop("Commit or stash your changes first (git status).");
out("git fetch origin main");
if (out("git rev-list --count HEAD..origin/main") !== "0")
  stop("Run git pull first.");
try {
  console.log(`npm user: ${out("npm whoami")}`);
} catch {
  stop("You're not logged in to npm. Run: npm login");
}
const changelog = readFileSync("CHANGELOG.md", "utf8").replace(/\r\n/g, "\n");
const notes = changelog.split(`## ${version}\n`)[1]?.split(/\n## /)[0].trim();
if (!notes)
  stop(
    `Add a "## ${version}" section to CHANGELOG.md, commit it, and run again.`,
  );

// 2. Checks.
for (const script of [
  "typecheck",
  "lint",
  "test",
  "build",
  "test:package",
  "test:e2e",
]) {
  step(`Check: ${script}`, `npm run ${script}`, "npm run release:beta");
}

// 3. Bump the version: commits package.json and creates the git tag, both still local.
step("Bump version", "npm version prerelease --preid beta");
step("Rehearse the publish", "npm publish --dry-run --tag beta");

// 4. The permanent part: ask first, and undo the local bump on "no".
const rl = createInterface({ input: process.stdin, output: process.stdout });
const answer = await rl.question(
  `\nPublish ${pkg.name}@${version} to npm and GitHub? (y/N) `,
);
rl.close();
if (answer.trim().toLowerCase() !== "y") {
  execSync(`git tag -d ${tag}`);
  execSync("git reset --hard HEAD~1");
  stop(
    `Cancelled. The local ${tag} commit and tag were removed; nothing was published.`,
  );
}

step("Push to GitHub", "git push --follow-tags origin main");
step("Publish to npm (asks for your 2FA)", "npm publish --tag beta");

const repo = pkg.repository.url.replace(/^git\+/, "").replace(/\.git$/, "");
const query = new URLSearchParams({
  tag,
  title: tag,
  prerelease: "1",
  body: notes,
});
console.log(`\n✔ Published ${pkg.name}@${version} (beta).`);
console.log(
  `\nLast step: open this link and click "Publish release":\n${repo}/releases/new?${query}`,
);
