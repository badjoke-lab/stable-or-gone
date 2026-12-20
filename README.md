# Stable or Gone

Stable or Gone (SOG) is a public historical registry for stablecoins and closely related stable-value assets. It records identity, issuers and organizations, backing and stabilization models, redemption, legal and regulatory context, deployments, launches, incidents, migrations, wind-downs, failures, evidence, access conditions, and unresolved questions.

Public site: https://www.stableorgone.com/

SOG is not a live price dashboard, trading terminal, safety ranking, market-cap ranking, yield leaderboard, or source of investment advice.

## Explore the registry

- [Stablecoins](https://www.stableorgone.com/stablecoins/) — every canonical stable asset, with its lifecycle status, backing model, and evidence
- [Issuers and organizations](https://www.stableorgone.com/issuers/)
- [Events](https://www.stableorgone.com/events/) — launches, depegs, wind-downs, failures, and regulatory actions
- [Stats](https://www.stableorgone.com/stats/) — what the registry looks like now, with the recorded scope stated for every figure
- [Compare](https://www.stableorgone.com/compare/) — stable assets side by side on recorded canonical dimensions
- [Access & Regulation Explorer](https://www.stableorgone.com/access-regulation/)
- [Guides](https://www.stableorgone.com/guides/) — stablecoin regulation and access, country by country
- [Methodology](https://www.stableorgone.com/methodology/) — inclusion rules, evidence standards, and known limits
- [Public data](https://www.stableorgone.com/data/manifest.json) — machine-readable projections of the reviewed canonical data; [stats JSON](https://www.stableorgone.com/data/stats.json) carries the current counts

## Crypto Registry Network

Stable or Gone is one of the Crypto Registry Network (CRN) registries, which record the documented history of crypto services with sourced evidence and no rankings.

- [Wallet Lifecycle Registry](https://wlr.badjoke-lab.com/) — wallet makers and products, lifecycle, incidents, and support status
- [Historical Exchange Index](https://hei.badjoke-lab.com/) — exchanges, launches, restrictions, and closures
- [Bridge Incident Registry](https://bir.badjoke-lab.com/) — bridge incidents, recovery, and compensation
- [Crypto Yield Archive](https://cya.badjoke-lab.com/) — yield platforms, product terms, wind-downs, and repayment outcomes
- [Crypto Card Lifecycle Registry](https://cclr.badjoke-lab.com/) — crypto payment card programs and their lifecycle events

New records and notable updates are posted on Bluesky: [@cryptoregnet.bsky.social](https://bsky.app/profile/cryptoregnet.bsky.social).

## Current registry

Counts at the current reviewed canonical checkpoint, `sog_batch_ap_deusd_canonical_146_2026_12_04` (recorded 2026-12-04, PR #699, in `docs/migration/current-canonical-checkpoint.json`), recounted from the canonical data groups on `main` when this section was last updated (2026-12-21). The live figures are always in [stats JSON](https://www.stableorgone.com/data/stats.json); this block is a dated snapshot, not a perpetually current claim.

```text
Canonical stable assets: 146
Organizations: 126
Relationships: 158
Events: 239
Evidence: 678
Evidence Relations: 678
Deployments: 218
Market Access Records: 17
Reserve Reports: 131
Known Unknowns: 386
```

## Historical checkpoint (119 assets, preserved as recorded)

The block below is the earlier reviewed checkpoint that this README previously presented as current. It is kept verbatim as history: historical checkpoints and statistics history are immutable in this repository, and the artifacts that record them are not rewritten when the registry grows. It does not describe the registry today.

```text
Canonical stable assets: 119
Organizations: 109
Relationships: 131
Events: 194
Evidence: 585
Evidence Relations: 585
Deployments: 186
Market Access Records: 12
Archive recorded: 463
Archive not recorded: 122
Detail routes: 422
Metadata-checked detail routes: 422
```

Production/canonical checkpoint semantics:

```text
review authority entry commit: c9588b092277bd14d87ce9209ba087e4752b3346
current production commit: dynamic; verify via deploy-production workflow and Issue #479
last canonical-changing implementation commit: 77e80dd3e2a62fea53ea0eabe91ef78a2d8ab1da
canonical hash: sha256:f386c1043ca5e83cafbd88e99746d0609aab0154ed48de1970677758a66ed5fa
canonical file count: 466
official origin: https://www.stableorgone.com
legacy-host 301: complete and strict-gated
```

A fixed work-item commit is an immutable entry checkpoint, not a perpetually current production claim. Current `main` and production equality is verified dynamically by `.github/workflows/deploy-production.yml`, the domain-migration gate, provenance/output-parity checks, relevant production visual review, and Issue #479.

## Current operations

Routine operations run under the standing operations authority adopted on 2026-12-03 in PR #698: `config/standing-operations-authority.json` (`sog_standing_operations_authority_2026_12_03`). It allows conditional autonomous merge for work inside its authorized scope — canonical data additions that follow the established review procedure, evidence and archive supplementation, corrections, bug fixes, broken-link repair, documentation that does not change a specification or boundary, validator improvements that weaken nothing, and guides and SEO work under existing policies — once every recorded merge condition is verified. Specifications, schema, identity and classification standards, data deletion, large design or feature changes, new costs or contracts, and permission or security changes still need an owner decision.

The authority changes authorization mechanics only. Evidence, classification, data-quality, canonical-consistency, and validation standards are unchanged, bounded lane authorities still set the standards for their lanes, and where conditions conflict the stricter one applies. `AGENTS.md` is the mandatory entry point and carries the current authority summary.

Before that, the registry moved one bounded workstream at a time. The last such state this README recorded was PR #523 to #536 (JPYSC Market Access implementation, its closeout, and a Market Access expansion review that closed as no-go), with the implementation authority resting at REVIEW GATE and Evidence Archive Payload Verification Batch 2 as the active review-only lane. Those records remain in the repository as history; the sections below that describe them are labelled accordingly, and they no longer gate routine work.

## Current public surfaces

```text
Registry records
Stats
Compare
Compare presets
Access & Regulation Explorer
Change Timeline
Update Feed
Maintenance Log
Guides
machine-readable projections and manifest discovery
```

The 2026 regulation guide cluster is published and the shared Guide/readability remediation is complete. Guide content is maintenance-only unless a material regulatory change, correction/source update, or justified search/content gap requires new work.

## Official domain and legacy migration

The canonical public origin is:

```text
https://www.stableorgone.com
```

It governs canonical links, hreflang, OGP, JSON-LD, sitemap URLs, robots, machine-readable outputs, production verification, and deployment reporting.

The legacy host `sog.badjoke-lab.com` receives an exact path- and query-preserving HTTP 301 through `public/_worker.js` in Cloudflare Pages Advanced Mode. PR #530 made the migration contract strict in production and scheduled audits.

## Repository authority

Read the merged current versions in this order before non-trivial work:

```text
AGENTS.md
config/standing-operations-authority.json
docs/spec-governance.md
docs/roadmap.md
docs/deployment-policy.md
docs/post-351-data-growth-operating-spec.md
docs/stats-spec.md
the bounded authority and specification that govern the lane being worked on
current named source reviews, baselines, queues, audits, and validators
```

Merged repository authority outranks chat memory, handoff prose, issue discussion, stale branch state, generated reports, and unmerged drafts. Historical PR-specific checkpoint artifacts remain historical evidence.

## Evidence Archive Payload Verification Batch 2 boundary (historical)

This was the active review lane at the 119-asset checkpoint, and its counts belong to that checkpoint. It is preserved as the record of that lane; archive supplementation now runs under the standing operations authority, with this lane's evidence standards still in force where they apply.

```text
archive recorded: 463
archive not recorded: 122
candidate target count: 10
Batch 1 reviewed identities excluded: 10
selection semantics: Queue v7 deterministic non-ranking order
manual archived payload review required: yes
canonical archive additions authorized by this review: 0
```

Redirect-only results, CDX metadata alone, replacement targets, or payloads whose claim scope cannot be independently verified are insufficient. `reviewed_no_safe_change` is a valid outcome. Automatic archive promotion is prohibited.

## Completed JPYSC Market Access work (historical)

PR #523's bounded transition is complete and production-verified:

```text
Evidence: 584 -> 585
Evidence Relations: 584 -> 585
Market Access Records: 8 -> 12
Archive recorded: 462 -> 463
Detail routes: 422 -> 422
```

The JPYSC records remain provider-scoped to SBI VC Trade / VCTRADE in Japan and are not generalized into country-wide availability or future transfer capability.

## Completed Market Access expansion review (historical)

```text
RLUSD × SBI VC Trade / BITPOINT — no-go
USDC × SBI VC Trade / BITPOINT — no-go
JPYSC × SBI VC Trade / BITPOINT — no-go
promotable pairs: 0
promotable Market Access Records: 0
```

Market Access expansion may be reopened only on material new source evidence, such as an FSA provider/handled-instrument register change, a published stablecoin intermediary relationship, BITPOINT-specific function-level evidence, or a material BITPOINT/VCTRADE integration change.

## Core data rules

- Reviewed canonical data only is published as registry truth.
- Unknown values remain explicit until reviewed evidence supports replacement.
- Monitoring, candidate, discovery, editorial-research, and private material is not canonical data.
- Stable assets, organizations, events, evidence, deployments, legal profiles, reserve components, income profiles, known unknowns, and Market Access Records remain distinct record families.
- Rebrands, aliases, wrapped representations, migrations, and deployments do not become separate canonical assets without scope and lineage review.
- Automatic candidate promotion is prohibited.
- Missing product-list entries are not canonical unavailability evidence.
- Guide/editorial context is not automatically canonical asset-level availability, approval, legality, or safety evidence.

## Development and deployment

```bash
npm ci --no-audit --no-fund
npm run validate:active-workstream
npm run validate:data
npm run check
npm run build
```

Normal merged changes publish automatically from `main` through `.github/workflows/deploy-production.yml`. Material UI work additionally requires desktop/mobile artifact capture and direct inspection under the active specification. A repository merge is not itself proof of production parity.

## Public machine-readable layer

```text
/version.json
/data/manifest.json
/llms.txt
/ai.txt
/data/stats.json
/data/stats-history.json
/data/comparison.json
/data/access-regulation-index.json
/data/change-timeline.json
/data/update-feed.json
/data/maintenance-log.json
```

The public safety boundary remains:

```text
canonical_only = true
includes_unreviewed_candidates = false
includes_internal_monitoring = false
includes_private_notes = false
```

## Corrections

Use GitHub Issues for public, source-backed corrections that can be discussed openly. Do not submit private personal information, unsupported allegations, investment recommendations, or candidate material as canonical facts.
