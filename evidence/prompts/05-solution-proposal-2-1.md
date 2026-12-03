# Prompt 05 — Solution proposal (Exercise 2.1)

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| AI tool | Claude Code (VS Code extension), model Claude Opus 5.5 |
| Exam exercise | Exercise 2.1 — Solution proposal |

## Prompt (verbatim)

> In Exercise 2 of SUBMISSION.md in 2.1 solution proposal update the table and Design decisions if you have question please ask before

Follow-up prompt (after interrupting the AI):

> In Exercise 2 of SUBMISSION.md in 2.1 solution proposal update the table and Design decisions if you have question please ask before do not implement changes in the code only update SUBMISSION.md file

## What the AI did

1. Read `SUBMISSION.md`, `EXAM.md`, the TC01/TC02 skeleton specs, `playwright.config.ts` and
   `.claude/rules/basepage-contract.md`.
2. Asked 3 questions. The student chose:
   - cover **all P01–P12** (the template only had P01–P08 rows),
   - "implement now, real lines" for the file:line column,
   - **POM + fixtures** architecture.
3. Started implementing (added `testIdAttribute` to `playwright.config.ts` and began writing Page
   Objects). The student **stopped it**: no code changes yet, only `SUBMISSION.md`.
4. Reverted the `playwright.config.ts` edit. No Page Object, data or fixture files were created.
5. Filled the §2.1 table (P01–P12: solution · Playwright API · planned file → member) and the
   **Design decisions** (folder structure, Page Objects, fixtures, locators, synchronization, test
   data, credentials, independence). Because the code does not exist yet, the last column names
   the planned file and method, and a note says line numbers come after §2.2.

## Files created / changed

```
SUBMISSION.md                                   (§2.1 table + design decisions)
evidence/prompts/05-solution-proposal-2-1.md    (new)
evidence/README.md                              (index row added)
```

## Manual review / adjustments by the student

- Interrupted the AI when it started writing code. The scope of this prompt was only the proposal in
  `SUBMISSION.md`.
- Pending: add real line numbers to the §2.1 table and `testIdAttribute: 'data-test'` to
  `playwright.config.ts` once §2.2 is implemented.
