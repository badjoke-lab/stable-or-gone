# SOG Stats Expansion — Quality Specification

Status: reviewed authority specification for one bounded implementation PR
Date: 2026-12-01
Authority: `config/stats-expansion-2026-12-01-authority.json`
Roadmap amendment: `docs/roadmap-amendments/2026-12-01-stats-expansion-authority.md`

## Purpose

Extend the existing public `/stats/` page with three deterministic analytical views derived only from reviewed canonical data, without changing canonical records, schema, taxonomy, or the Stats / Registry Health split:

1. discontinuation by year;
2. regulatory-event aggregation;
3. multi-asset issuer status.

## Calculation rules

### Discontinuation by year

- Source field: canonical stablecoin `discontinued_date`.
- Count only assets whose `discontinued_date` starts with a four-digit year; group by that year.
- Report `recorded` as a coverage object against the full asset denominator, plus `not_recorded_count`.
- The year distribution denominator is the recorded count only, and the page must say so.
- Never infer a discontinuation year from lifecycle status, launch date, or event dates.

### Regulatory events

- Source: canonical material events.
- Included event types are exactly the regulatory category of `config/event-taxonomy.mjs`: `regulatory`, `regulatory_action`, `regulatory_settlement`.
- Aggregate by event type and by `event_date` year using the same year bucketing as the existing event statistics; undated events stay in an explicit `unknown` year bucket and are also reported as `undated_count`.
- Report the share of all recorded events and the distinct-asset count.
- Regulatory notes (`regulatory_notes`) are a separate layer and are not events.

### Multi-asset issuers

- Group canonical stablecoins by their `issuer_id` field; an organization is multi-asset when it is linked to at least two recorded assets.
- Organization names come from canonical organization records; an unmatched id remains `Unknown`.
- Lifecycle breakdowns come from canonical classifications (`lifecycle_status`), with `unknown` preserved.
- Report single-asset issuer count, issuer-linked organization count, and assets without a recorded issuer, so the issuer view cannot be mistaken for the total organization count (organizations also appear in non-issuer roles).

## Public wording requirements

- Every view states its population (the reviewed registry), coverage scope, and missing values.
- Registry counts must never be described as whole-market totals.
- No ranking, score, recommendation, forecast, or future-risk framing.
- The existing distinction stands: corpus growth, review freshness, and operational integrity remain Registry Health (`/maintenance/`) content, not Stats content.
- Exact counts accompany every graphic, and each view remains one analytical block per row at narrow widths, consistent with `docs/stats-spec.md`.

## Canonical boundary

Canonical delta must be zero: no canonical data, schema, taxonomy, evidence, deployment, or market-access changes. Entry checkpoint (2026-10-30): assets 144 / organizations 124 / relationships 156 / events 229 / evidence 658 / deployments 216 / market access records 17.

## Verification

- The statistics model remains deterministic (same input produces byte-equivalent output).
- Existing statistics validation passes with the new sections present.
- Full CI (build, audits, public consistency, reproducible build) passes on the implementation PR.
- The implementation PR is not merged by the implementing agent; merge is the owner's review decision.

## Exit

After implementation and CI verification, the lane returns to `REVIEW_GATE`. This authority does not authorize merge, production deployment, or any continuation lane.
