import { execSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const worktreeDir = '.gh-pages-tmp';
const distDir = 'dist';

const run = (cmd) => execSync(cmd, { stdio: 'inherit' });

fs.rmSync(worktreeDir, { recursive: true, force: true });
run('git worktree prune');

let hasRemoteBranch = true;
try {
  execSync('git ls-remote --exit-code --heads origin gh-pages', { stdio: 'ignore' });
} catch {
  hasRemoteBranch = false;
}

if (hasRemoteBranch) {
  run(`git worktree add -B gh-pages ${worktreeDir} origin/gh-pages`);
} else {
  run(`git worktree add --orphan -b gh-pages ${worktreeDir}`);
}

try {
  for (const entry of fs.readdirSync(worktreeDir)) {
    if (entry === '.git') continue;
    fs.rmSync(path.join(worktreeDir, entry), { recursive: true, force: true });
  }
  fs.cpSync(distDir, worktreeDir, { recursive: true });

  run(`git -C ${worktreeDir} add -A`);
  try {
    run(`git -C ${worktreeDir} commit -m "Deploy"`);
    run(`git -C ${worktreeDir} push -u origin gh-pages --force`);
  } catch {
    console.log('Keine Änderungen zum Deployen.');
  }
} finally {
  run(`git worktree remove --force ${worktreeDir}`);
}
