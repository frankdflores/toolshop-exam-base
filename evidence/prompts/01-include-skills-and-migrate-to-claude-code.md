# Prompt 01 — Include AI Automation SDLC skills and migrate to Claude Code format

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| AI tool | Claude Code (VS Code extension), model Claude Opus 5.5 |
| Exam exercise | Tooling setup (before Exercise 1) — no exam deliverable produced |

## Prompt (verbatim)

> please include the skills located in this folder /home/danny/Documents/web-automation/docs/skills to this project, also migrate to claude code format

## What the AI did

1. Read the 12 meta-prompts in `web-automation/docs/skills/`. Most are agent-agnostic (Kiro-targeted)
   instructions for *generating* skills, not skills themselves.
2. Found that the source repo already had the generated skills in Claude Code format
   (`web-automation/.claude/skills/*/SKILL.md`) and used those as the base. The prompts
   `readme-update`, `living-docs` and `hub-context-update` are patches already folded into
   `automation-architect` (Mode 5, Project Context) and `git-workflow-docs-standard` (C4).
3. Copied 11 skills into `.claude/skills/` and removed Kiro residue (`.kiro/skills`, `#framework-*`
   steering references, "Kiro AI Skills").
4. Added a **Toolshop exam project overrides** block at the top of 10 skills, because the original
   conventions (multi-site `sites/{site}` layers, `tests/ui/{suite}/…` paths, path aliases,
   `(test|fix)/` branches) conflict with the exam rules and some auto-fixes would have moved the
   required spec files.
5. Rewrote `.claude/rules/` (path-aliases, playwright-config, tech-stack, basepage-contract) to
   match this repo's real config. Dropped `pptx-workflow` (not relevant).
6. Adapted the PostToolUse hook `.claude/hooks/docs-sync-on-push.cjs` to warn after `git push` when
   specs changed without `SUBMISSION.md` / `evidence/report.png`, or if the legacy script was modified.
   Registered it in `.claude/settings.json`.
7. Created `CLAUDE.md` with the skill table and a **Project overrides** section that takes precedence
   over the skills.

## Files created

```
CLAUDE.md
.claude/settings.json
.claude/hooks/docs-sync-on-push.cjs
.claude/rules/{basepage-contract,path-aliases,playwright-config,tech-stack}.md
.claude/skills/{automation-architect,framework-reference,ui-pom-standard,ui-locator-wait-standard,
               spec-code-standard,spec-organisation-standard,spec-quality-lifecycle-standard,
               spec-requirements-standard,spec-data-standard,api-setup-teardown-standard,
               git-workflow-docs-standard}/SKILL.md
```

No test, config, or `SUBMISSION.md` file was changed.

## Verification

- All 11 `SKILL.md` files have valid frontmatter (`name` matches the folder name).
- No `kiro` / `steering` references remain in the migrated skills.
- The hook script runs and exits 0 for both a `git push` command and an unrelated command.
  Its warning output was not exercised because the branch had no changes to compare yet.

## Manual review / adjustments by the student

<!-- Fill in: what you checked or changed after the AI output, or "None". -->
