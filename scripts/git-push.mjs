#!/usr/bin/env node
/**
 * Stage all, commit with message, push to origin.
 * Usage: pnpm push "✨ feat: add product page"
 */
import { execSync } from 'child_process';

const msg = process.argv[2] || 'chore: update';
execSync('git add .', { stdio: 'inherit' });
try {
  execSync(['git', 'commit', '-m', msg], { stdio: 'inherit' });
} catch {
  // nothing to commit, continue to push
}
execSync('git push', { stdio: 'inherit' });
