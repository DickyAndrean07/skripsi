---
name: data-analysis
description: "Analyze supplied observations (olah data kuesioner, hitung kesesuaian pakar, korelasi Spearman, rekap laga) with reproducible calculations. For planning a test without data use methodology-eval."
---

# Analyze observed or explicitly synthetic data

Read [scope](../../../00-konteks/batasan.md), [methodology](../../../00-konteks/metodologi.md) and [research safeguards](../../research.md). Work locally with authorized data. Never upload records, infer missing measurements or overwrite raw inputs.

1. Establish the unit, source, column meanings, denominator, roles and period. Document duplicates, missing values, eligibility, impossible values and exclusions. Distinguish anonymous identifiers from names. If a format cannot be read, request a de-identified export and report the limitation.
2. For surveys, separate athletes and officials. Show counts and denominators per question. Flag multiple-response questions and recruitment bias. For Elo, use only eligible final results in chronological order by arm and category. Never use future outcomes for pre-match forecasts.
3. For expert comparisons, align one reference judgment and model result per pair per expert. Compare categories on a common predefined scale. Use meaningful ordered scores for rank association. Document cutoffs before computing categories. Report ties, missing pairs, repeated athletes, rater overlap and uncertainty.
4. For paired scores, use the optional [Node.js helper](scripts/paired.cjs) per expert. Run from project root with node .agents/skills/data-analysis/scripts/paired.cjs <local-json-path>. Input is an array of at least two objects with unique string id, finite numeric model and expert, and optional string modelLabel and expertLabel on every row or none. Larger scores must mean the same direction. Example row: {"id":"p1","model":72.5,"expert":4,"modelLabel":"B","expertLabel":"B"}. Never infer thresholds from test outcomes.
5. Report in Indonesian the data status, retained sample, transformations, formula, result and limitations. Keep association separate from agreement. Only save explicitly requested anonymized summaries under 07-pengujian/.

## Interpret paired results

- `exactAgreement` compares labels after trimming outer whitespace. Matching is case-sensitive. A null result means labels were absent.
- `caseOnlyDifferences` counts mismatches such as “Layak” versus “layak” that become equal after lowercasing. Report these separately. Check the codebook before recoding a working copy and document any transformation. Preserve raw data.
- `tiedRows` counts observations sharing a score in each series. A pair and a triple contribute five rows in two groups. A null Spearman value means at least one series has constant ranks.

The output restrictions above govern the formal deliverable. Apply [session rules](../../session.md) separately for automatic progress notes.

## Verification

- Recompute one example independently and reconcile counts with raw and excluded rows.
- Use average ranks for ties. Report undefined correlation for constant ranks. Do not invent p-values or claim independence.
- Label simulated data and keep identifiers out of reports.

[Sources and notices](../../THIRD-PARTY-NOTICES.md)
