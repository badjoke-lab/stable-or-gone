# Standing Operations Authority — 2026-12-03

## Decision

Adopt a standing reviewed authority, `config/standing-operations-authority.json`, that makes routine Stable or Gone operations subject to conditional autonomous merge.

Under this authority, a pull request inside the authorized routine scope may be merged by the delegated operator once every merge condition recorded in the authority is verified. Routine work no longer requires a separate authority document for each task, and no longer requires an owner merge decision for each pull request.

This is a change to authorization mechanics only. It does not relax any evidence standard, classification standard, data-quality requirement, canonical-consistency requirement, or validation gate in force in this repository, and it is not an unconditional authorization.

## Why a new authority

Until now, substantive canonical work proceeded under bounded, per-lane authorities (for example `config/record-growth-300-authority.json` and `config/stats-expansion-2026-12-01-authority.json`), each recorded as a reviewed decision, each requiring owner review before merge, and each returning the repository to `REVIEW_GATE` at closeout. That structure made every routine task wait for two owner decisions: adoption of its authority, and the merge of its implementation pull request.

`docs/spec-governance.md` places "current reviewed authority / roadmap amendment" above permanent operating specifications in the authority order. This amendment, together with the authority it adopts, is that reviewed scope for routine operations. Substantial new workstreams still require their own reviewed scope, exactly as `docs/spec-governance.md` provides.

## Authorized scope

The standing authority covers the routine lanes:

- canonical data additions and updates conforming to existing specifications, including promotion of new canonical stable assets through the established review and promotion procedure and its per-asset acceptance requirements;
- record growth and record deepening that satisfy the batching, selection, and acceptance rules of the governing specification or bounded authority for the lane;
- primary-source and evidence additions, evidence relations, and archive supplementation;
- corrections and evidence maintenance of existing records (operating-spec section 3.4);
- Market Access record work that completes the approved flow in operating-spec section 3.2, including its manual canonical review step during preparation;
- bug fixes within existing specifications;
- broken-link repair;
- documentation updates that change no specification, standard, or boundary;
- improvements to existing tests and validators that weaken no acceptance condition;
- guides, articles, monitoring-derived reviewed work, and SEO work under existing specifications and policies.

## Merge conditions

A merge under this authority is permitted only when all of the following are verified and recorded in the pull request:

1. conformance with the existing specifications, evidence standards, and classification standards governing the lane;
2. every material claim backed by recorded evidence whose source scope supports it, with evidence URLs verified;
3. the established preparation flow for the lane completed and documented (duplicate and scope review, source confirmation, bounded claim drafting, manual canonical review of the prepared change);
4. the branch synchronized with the latest `main`;
5. all CI workflows green (build, audit, verify, stats, reproducible-build);
6. no duplicates, identifier collisions, or count inconsistencies, with generated outputs, baselines, and checkpoints synchronized in the same pull request;
7. the change scope verified to lie inside the authorized scope, with the pull request citing this authority;
8. production routes and public data verified after merge, per `docs/deployment-policy.md`.

## What still requires an owner decision

- changes to specifications, schema, canonical identity rules, or classification/taxonomy standards themselves;
- deletion of canonical records or other data removal;
- large design or feature changes, including any new public route or surface family;
- new costs, contracts, or external sales and outreach commitments;
- permission or security-setting changes, including repository settings, branch protection, and workflow permissions;
- amendment, suspension, or revocation of the standing authority itself;
- anything on the enduring forbidden list in `AGENTS.md` (ranking/scoring/recommendation, AI-generated canonical classification, DNS/Cloudflare mutation, new GA4 identity creation, remote runtime logo fetching, canonical fact invention, private monitoring or candidate publication).

## Explicit prohibitions

The standing authority does not authorize:

- promotion of a candidate into canonical data without the established review and promotion procedure;
- weakening, removing, skipping, or bypassing any existing validator, audit, or acceptance condition;
- merging with failing, incomplete, or unreported CI;
- schema or taxonomy change presented as a routine change;
- ranking, scoring, recommendation, or investment language;
- converting unknowns into asserted facts.

Where this authority and a bounded lane authority conflict, the stricter condition applies. Ambiguity is resolved by pausing for an owner decision.

## Relationship to bounded authorities

Bounded authorities already adopted remain in force as data, evidence, batching, and acceptance standards for their lanes. For work inside the standing authority's scope, it replaces the mechanics of adopting a separate authority per task and of an owner merge decision per pull request. It does not replace or weaken any standard those authorities set, and a bounded authority may still be adopted whenever a lane needs one.

## Canonical preservation

This amendment changes no canonical record.

```text
Stable assets: 145
Organizations: 125
Relationships: 157
Material events: 232
Evidence: 664
Deployments: 217
Market Access Records: 17
Expected canonical delta: 0
```

Entry checkpoint: `sog_batch_ao_usdj_canonical_145_2026_11_30` (2026-11-30), entry main commit `a6439c17c682706b439e0dbd252e6447a73cbf17`.

## Sequencing and effect

Until the pull request adopting this amendment is merged by the owner, the previous mechanics remain fully in force: routine canonical work requires its bounded authority and an owner merge decision.

On merge, the standing authority becomes active (`status: active_after_merge` in `config/standing-operations-authority.json`), and `AGENTS.md` records it in the current-authority block. The adopting pull request itself is merged by the owner; this authority does not authorize its own adoption.

The owner may suspend or revoke the standing authority at any time through a reviewed pull request, which restores the prior mechanics on merge.
