# JUST / USDJ bounded record-growth authority — 2026-12-01

Status: adopted by the repository owner on 2026-12-01
Implementation PR: #694 (batch ao)

Adoption record: the repository owner approved adoption of this USDJ-bounded individual authority on 2026-12-01. This status update was applied to the PR #694 branch on the owner's instruction; the document was originally included in PR #694 as *proposed — pending the repository owner's reviewed adoption* (commit `77046454`). Adoption settles the governing authority for this one lane only and does not merge PR #694, which remains subject to the owner's separate merge decision under the review gate.

## Purpose

Authorize one bounded canonical record-growth lane for JUST's USDJ stable asset, covering its complete wind-down: the Sunset Plan announced on 2025-05-16, the permanent decommissioning of the CDP system on 2025-09-30, and the shutdown of the USDJ system with transition to a fixed exchange ratio (1 USDJ = 1.5532 TRX) on 2025-11-17.

This individual authority was proposed because the governing basis for a single terminated-asset registration in the current stage (`POST_CUTOVER_STATS_HEALTH_COMPLETE`) is not unambiguously established by the merged documents alone:

- `config/record-growth-300-authority.json` (status `active_after_merge`) authorizes reviewed canonical growth from 119 to exactly 300 stable assets, and the post-351 growth specification groups growth candidates to include failed, discontinued, migrated, or rebranded assets. At 144 canonical assets, a 145th asset is numerically inside that target.
- However, no merged document confirms that the record-growth-300 framework remains the governing authority for a single-asset terminated registration after the later stage transitions, and it prohibits automatic candidate promotion (`automatic_candidate_promotion_authorized: false`).
- The closest single-asset precedent, `docs/roadmap-amendments/2026-08-30-neutrl-nusd-record-growth-authority.md`, was adopted as an individual authority even though the record-growth-300 authority had already merged, stating that a fresh reviewed authority is required before substantive canonical work from the review gate.

Adoption of this document by the repository owner — whether by merging it ahead of the implementation, or by accepting PR #694 with this document included — settles the governing authority for this one lane. Nothing in this document promotes or merges anything by itself.

## Scope

The implementation PR may add only the records needed to represent:

- JUST (organization / issuer identity `sog_issuer_just`) where the existing SOG model requires it. The legal issuer entity and jurisdiction behind the JUST operator names are not established in the reviewed primary sources and must remain explicit unknowns.
- USDJ (`sog_st_usdj`) as a discontinued stable asset.
- The three reviewed lifecycle events: the 2025-05-16 Sunset Plan announcement, the 2025-09-30 permanent CDP decommissioning, and the 2025-11-17 system shutdown and fixed-rate transition.
- Primary evidence necessary to support those bounded claims (five official JUST Support announcements and the TRONSCAN token identity record for contract `TMwFHYXLJaRUPeW6421aqXL4ZEzPRFGkGT`).
- The minimum complete legal, income, reserve-component, reserve/redemption, deployment, and known-unknown layers required by the current SOG validators, plus the deterministic v3, parity, release-integrity, checkpoint, and Candidate Master updates those layers require.
- Explicit known-unknowns for the exact launch date, the legal issuer entity and jurisdiction, final redeemed and remaining unclaimed balances, and whether the post-shutdown exchange channels remain available.
- A neutral monogram fallback logo disposition for slug `usdj`, recorded in the implementation PR. No reviewed token-specific local mark exists in this intake, and no substitute brand artwork may be generated.

## Classification boundary

USDJ is to be represented as `discontinued`, with lifecycle and issuance classifications `terminated`. It must not be classified as `failed`, `bankrupt`, `insolvent`, `scam`, `rug`, or hacked; the wind-down was an operator-announced, phased sunset completed on schedule.

The post-shutdown fixed exchange ratio (1 USDJ = 1.5532 TRX) and the operator-run exchange channels are wind-down arrangements. They must not be represented as a continuing U.S. dollar peg or a continuing protocol redemption right. The operator announcement's USD 300 million peak market-cap figure must remain attributed as an operator claim, not a verified fact.

USDJ must remain distinguished from USDD and from the unrelated StraitsX XUSD.

## Canonical and public boundary

Authorized:

- One USDJ stable-asset dossier and the minimum complete supporting layers listed under Scope.
- Public rendering that follows existing SOG dossier, event, evidence, search, compare and machine-readable projection contracts without introducing a new route family or schema.

Not authorized:

- Schema or taxonomy (enum) expansion. The legal `holder_claim_type` and the deployment `status` must use existing vocabulary values; the choice among existing values is a review decision recorded in PR #694, not a taxonomy change.
- Any unrelated stable-asset additions or edits, including batch an (StandX DUSD, PR #689) and the wARS / wCOP lane (PR #682).
- Expansion of the logo decision ledger (`config/stablecoin-logo-decisions-additions.json`) or the logo display policy. The logo coverage audit's decision ledger is bound to its fixed 120-record discovery set; adding USDJ to that ledger is a separate logo-maintenance decision for the owner and is not part of this lane.
- Ranking, scoring or recommendation.
- DNS, Cloudflare, GA4, deployment-account or other infrastructure mutation.
- Automated inference of launch date, legal issuer, final balances, or channel availability.

## Evidence requirements

At minimum, the implementation must preserve source separation between:

1. The operator's Sunset Plan and Market Wind-Down Plan announcements.
2. The extension notice and the Sunset & Transition announcement.
3. The post-shutdown unclaimed-funds / exchange-channel update.
4. The TRONSCAN token record, used only for token identity and contract address.

Every material claim must be linked to a source whose claim scope supports it. Values the primary sources cannot pin down must remain recorded known-unknowns rather than being filled by inference.

## Acceptance

The implementation PR is acceptable only if:

- all five existing CI workflows pass on the PR head (build, audit, verify, stats, reproducible-build);
- the per-asset acceptance requirements of the record-growth-300 authority are satisfied (unique identity and slug with duplicate and lineage review, issuer identified or explicit unknown, evidence-supported lifecycle state, at least one Evidence identity and Evidence Relation, material lifecycle events recorded, logo disposition present, native dossier and Series envelope valid);
- canonical identity and relationship uniqueness checks pass;
- the post-promotion canonical counts are exactly: stable assets 145, organizations 125, relationships 157, events 232, evidence 664, deployments 217, legal profiles 145, reserve components 182, income profiles 145;
- the implementation PR documents exact files and canonical-count deltas, the logo disposition, and the still-open review decisions (legal holder claim type, deployment status wording, and batch ordering relative to batch an).

## Closeout

After the bounded USDJ implementation is accepted and merged, this authority is exhausted. Further JUST / USDJ updates may be added only through the repository's then-current operating authority / maintenance process; this document does not authorize unrelated record growth, and it does not authorize automatic continuation of any other candidate batch.
