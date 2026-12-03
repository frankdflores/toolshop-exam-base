# Prompt 04 — Initial script audit (Exercise 1.2)

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| AI tool | Claude Code (VS Code extension), model Claude Opus 5.5 |
| Exam exercise | Exercise 1.2 — Initial script audit |

## Prompt (verbatim)

> Resolve SUBMISSION.md 1.2 Initial script audit that is failing running this command npm run test:legacy and paste the output summary

## What the AI did

1. Ran `npm run test:legacy`. Result: 1 failed, a strict mode violation on `button.btn-secondary`
   (line 10), which matches the "Filters" and "Search" buttons.
2. The run stops at line 10, so the AI checked the remaining selectors with read-only Playwright probes
   against the live site:
   - `input.form-control` = 1 match on the home page (unique only by chance).
   - `.card` = 9 on the home page before the search and 4 after it. The first card is "Combination Pliers", which
     is **out of stock** (`add-to-cart` is disabled), so line 18 would time out next.
   - `#btn-add-to-cart` and `#lblCartCount` exist (the AI's first assumption that they did not
     was corrected by the probe).
3. Filled the §1.2 table (P01–P12) and pasted the run output summary into `SUBMISSION.md`.
4. Did **not** modify `tests/legacy/initial-script.spec.ts` (audit input, per the exam rules).

## Files created / changed

```
SUBMISSION.md                                      (§1.2 table + run output)
evidence/prompts/04-initial-script-audit-1-2.md    (new)
evidence/README.md                                 (index row added)
```

## Manual review / adjustments by the student

<!-- Fill in: what you checked or changed after the AI output, or "None". -->
