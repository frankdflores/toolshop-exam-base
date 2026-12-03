// PostToolUse hook (migrated from Kiro .kiro/hooks/docs-sync-on-push.json, adapted to the Toolshop exam).
// After a `git push` run via Bash/PowerShell, warns if SUBMISSION.md / evidence look stale for the branch.
const { execSync } = require('child_process');

let input;
try { input = JSON.parse(require('fs').readFileSync(0, 'utf8')); } catch { process.exit(0); }
const cmd = (input.tool_input && input.tool_input.command) || '';
if (!/\bgit\s+push\b/.test(cmd)) process.exit(0);

const cwd = input.cwd || process.cwd();
const git = (args) => execSync('git ' + args, { cwd, stdio: ['ignore', 'pipe', 'ignore'] }).toString();

// Files changed on this branch compared with main (fallback: last commit).
let changed = [];
for (const range of ['origin/main...HEAD', 'main...HEAD', 'HEAD~1 HEAD']) {
  try { changed = git('diff --name-only ' + range).split('\n').map(s => s.trim()).filter(Boolean); break; } catch {}
}
if (!changed.length) process.exit(0);

const warnings = [];
const specChanged = changed.some(f => /^tests\/(cart|checkout)\/.*\.spec\.ts$/.test(f));
if (specChanged && !changed.includes('SUBMISSION.md')) {
  warnings.push('- tests/cart or tests/checkout changed but SUBMISSION.md was not updated on this branch');
}
if (specChanged && !changed.includes('evidence/report.png')) {
  warnings.push('- evidence/report.png (HTML report screenshot) not committed yet');
}
if (changed.includes('tests/legacy/initial-script.spec.ts')) {
  warnings.push('- tests/legacy/initial-script.spec.ts was modified — the exam forbids this');
}

if (warnings.length) {
  const text = 'Submission may be out of sync after this push:\n' + warnings.join('\n') +
    '\n\nRun "update docs" via automation-architect (Mode 5) to sync SUBMISSION.md.';
  console.log(JSON.stringify({
    systemMessage: text,
    hookSpecificOutput: { hookEventName: 'PostToolUse', additionalContext: text },
  }));
}
process.exit(0);
