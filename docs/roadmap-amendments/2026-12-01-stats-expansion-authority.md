# Stats Expansion Authority — 2026-12-01

## Decision

Open one bounded implementation lane that extends the existing public `/stats/` route with three new analytical views:

1. discontinuation by year, from canonical `discontinued_date` values;
2. regulatory-event aggregation, using the regulatory category of the canonical event taxonomy;
3. multi-asset issuer status, grouping canonical assets by their recorded issuer link with lifecycle breakdowns.

The owner approved this work as an extension of the existing `/stats/` route. It is not a new public route and it does not reopen the completed Stats / Registry Health release (`ui/stats-registry-health-20260910`, PR #653); the Stats / Registry Health distinction in `docs/stats-spec.md` remains in force.

## Why a new authority

`docs/spec-governance.md` states that any next substantial workstream requires its own reviewed scope, and the current review authority (Evidence Archive Payload Verification Batch 2) prohibits `public_route_change` and `material_ui_change`. This amendment is that reviewed scope for the stats expansion. It does not relax or bypass any existing gate: canonical work remains unauthorized, and the implementation PR still requires owner review before merge.

## Authorized implementation

A single implementation PR may change only:

```text
src/pages/stats/index.astro
scripts/stats/build-stats-model.mjs
docs/stats-spec.md
config/stats-expansion-2026-12-01-authority.json
docs/quality/stats-expansion-2026-12-01-spec.md
docs/roadmap-amendments/2026-12-01-stats-expansion-authority.md
```

Calculation rules and public wording requirements are defined in `docs/quality/stats-expansion-2026-12-01-spec.md` and summarized in `docs/stats-spec.md`.

## Explicit prohibitions

The implementation must not:

- change any canonical record, schema, or taxonomy;
- add a new public route;
- present registry counts as whole-market totals;
- assign discontinuation years or regulatory classifications that canonical data does not record;
- introduce ranking, scoring, recommendation, or forecast framing;
- move Registry Health content into Stats, or Stats content into Registry Health;
- merge itself — merge remains the owner's decision under `REVIEW_GATE`.

## Canonical preservation

```text
Stable assets: 144
Organizations: 124
Relationships: 156
Material events: 229
Evidence: 658
Deployments: 216
Market Access Records: 17
Expected canonical delta: 0
```

Entry checkpoint: `sog_binance_issuer_freezes_2026_10_30` (2026-10-30), entry main commit `f058a6aba23d8b1b1aaf99690f5d8172b1351538`.

## Sequencing

After the implementation PR is created and its CI is verified, the lane returns to `REVIEW_GATE`. Merge, production deployment, and production verification are owner-side steps that follow from the owner's review decision.
