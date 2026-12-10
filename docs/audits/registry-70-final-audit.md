# SOG Current Registry Audit

- Audited at: 2026-10-30
- Baseline: `sog_registry_v2_reserve_source_context_2026_06_25_batch_ao_batch_ap_batch_o_batch_p_batch_q_batch_r_batch_s_batch_t_batch_u_batch_v_batch_w_batch_x_batch_y_batch_z_batch_za_batch_zb_batch_zc_batch_zd_batch_ze_batch_zf_batch_zg_batch_zh_batch_zi_batch_zj_batch_zk_batch_zl_batch_zm_batch_zn_batch_zz_batch_zzz_batch_zzzz_batch_zzzza_batch_zzzzb_batch_zzzzc_batch_zzzzd_batch_zzzze`
- Canonical stable assets: **146**
- Promoted candidates: **146 / 148**
- Critical findings: **0**
- Warnings: **7**

## Scope

- Canonical identity uniqueness and candidate-to-record mapping
- Legacy status and Registry v2 lifecycle compatibility
- Organization, event, evidence, deployment, and Registry v3 references
- Full-record coverage across required Registry v2/v3 layers
- Required, optional-review, and informational coverage visibility
- Generated registry statistics consistency
- Date freshness and explicit known-unknown inventory

## Registry Counts

| Layer | Count |
|---|---:|
| stablecoins | 146 |
| organizations | 126 |
| relationships | 158 |
| classifications | 146 |
| profiles | 146 |
| events | 237 |
| event_details | 237 |
| evidence | 674 |
| reserve_reports | 131 |
| known_unknowns | 386 |
| regulatory_notes | 10 |
| deployments | 218 |
| legal_profiles | 146 |
| stable_asset_relationships | 5 |
| reserve_components | 183 |
| income_profiles | 146 |

## Coverage

| Layer | Covered | Expectation |
|---|---:|---|
| classifications | 146 / 146 | required |
| profiles | 146 / 146 | required |
| relationships | 146 / 146 | required |
| evidence | 146 / 146 | required |
| reserve_reports | 111 / 146 | informational |
| known_unknowns | 146 / 146 | required |
| deployments | 140 / 146 | optional_review |
| events | 143 / 146 | optional_review |
| legal_profiles | 146 / 146 | required |
| reserve_components | 146 / 146 | required |
| income_profiles | 146 / 146 | required |

## Critical Findings

- None.

## Warnings

- sog_ev_busd_2023_02_wind_down source_count=4, linked evidence=5
- sog_ev_usdj_shutdown_fixed_rate_transition_20251117 source_count=3, linked evidence=2
- sog_ev_jpyr_ethereum_documented_20260517 source_count=2, linked evidence=3
- sog_ev_jpyr_access_route_deterioration_20260825 source_count=2, linked evidence=3
- sog_ev_usdpt_launch_20260504 source_count=2, linked evidence=1
- deployments coverage 140/146; missing sog_st_hkdap, sog_st_fidd, sog_st_mainusd, sog_st_falcon_fusd, sog_st_frnt, sog_st_usdu
- events coverage 143/146; missing sog_st_audd, sog_st_nzds, sog_st_frnt

## Quality Observations

- reserve_reports context coverage is 111/146; this publication-specific layer is informational and is not expected for every asset. Missing: sog_st_mim, sog_st_usdn, sog_st_rai, sog_st_spot, sog_st_gho, sog_st_bold, sog_st_sai, sog_st_husd, sog_st_iron, sog_st_musd, sog_st_eurt, sog_st_alusd, sog_st_usdj, sog_st_deusd, sog_st_jpyr, sog_st_mgusd, sog_st_fidd, sog_st_mainusd, sog_st_falcon_fusd, sog_st_usdsui, sog_st_sbc, sog_st_usdcx, sog_st_usdu, sog_st_litusd, sog_st_metamask_musd, sog_st_usdcx_cardano, sog_st_usdcx_canton, sog_st_usdcx_stacks, sog_st_usdcx_aleo, sog_st_revolut_eurr, sog_st_usdkg, sog_st_usdcbl, sog_st_cngn_wrappedcbdc, sog_st_dlusd, sog_st_usdb_bridge.
- 0 records have missing or older-than-one-year last_verified_at values: none.
- 35 records have no launch_date: sog_st_1gbp, sog_st_aecoin, sog_st_agoraausd, sog_st_audd, sog_st_brz, sog_st_cadc, sog_st_deusd, sog_st_dsd, sog_st_esd, sog_st_eure, sog_st_eurr, sog_st_eurt, sog_st_frnt, sog_st_honey, sog_st_husd, sog_st_jpyr, sog_st_litusd, sog_st_mim, sog_st_msusd, sog_st_musd, sog_st_nzds, sog_st_phpc, sog_st_sbc, sog_st_stablesusdx, sog_st_stablrusdr, sog_st_susde, sog_st_tryb, sog_st_usd1, sog_st_usdh, sog_st_usdj, sog_st_usdm, sog_st_usdz, sog_st_usyc, sog_st_xusd, sog_st_zarp.
- 4 historical-side records have no discontinued_date: sog_st_bac, sog_st_dsd, sog_st_esd, sog_st_nearusn.
- 3 income profiles remain entirely unknown: sog_st_1gbp, sog_st_audd, sog_st_nzds.

## Result

The current canonical registry passes the cross-layer integrity audit. Warnings remain non-blocking review queues and do not represent broken references or duplicate canonical identities.
