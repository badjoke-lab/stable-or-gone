export const evidenceSourceGroupsD = [
  ['sog_src_euri_product_batch_j', ['sog_src_euri_reserves_batch_j', 'sog_src_euri_redemption_batch_j'], 'https://www.eurite.com/'],
  ['sog_src_gusd_gemini_official', ['sog_src_gusd_gemini_launch_event'], 'https://www.gemini.com/dollar'],
  ['sog_src_usdg_global_dollar_page', ['sog_src_usdg_network_terms'], 'https://www.globaldollar.com/'],
  ['sog_src_pyusd_paypal_official', ['sog_src_pyusd_paypal_page', 'sog_src_pyusd_paypal_launch_event', 'sog_src_pyusd_solana_event'], 'https://www.paypal.com/us/digital-wallet/manage-money/crypto/pyusd'],
  ['sog_src_usdq_launch_batch_f', ['sog_src_eurq_issuance_start_2024'], 'https://www.quantoz.com/blog/quantoz-payments-issues-euro-and-us-dollar-stablecoins'],
  ['sog_src_usdq_transparency_batch_f', ['sog_src_quantoz_transparency_pr467'], 'https://www.quantoz.com/transparency'],
  ['sog_src_eurq_product_batch_j', ['sog_src_eurq_reserves_batch_j', 'sog_src_eurq_redemption_batch_j'], 'https://www.quantoz.com/products/eurq-usdq'],
  ['sog_src_ust_sec_2023_32', ['sog_src_ust_sec_event'], 'https://www.sec.gov/newsroom/press-releases/2023-32'],
  ['sog_src_eurcv_product_batch_j', ['sog_src_eurcv_reserves_batch_j', 'sog_src_eurcv_redemption_batch_j'], 'https://www.sgforge.com/product/coinvertible/'],
  ['sog_src_usdm_rebrand_batch_e', ['sog_src_eurm_rebrand_batch_t'], 'https://www.mento.org/blog/a-new-chapter-in-multichain-fx-the-evolution-of-mento-stablecoins'],
  ['sog_src_paxos_stablecoin_terms_pr355', ['sog_src_usdg_paxos_stablecoin_terms_pr364'], 'https://www.paxos.com/terms-and-conditions/stablecoin-terms-conditions'],
  // One Reuters report and one Associated Press report each support both the
  // USDT and the USDC Binance security-freeze events of 2026-10-29. The rows
  // were recorded per asset on 2026-10-30 without identity groups, so each
  // article counted as two public source identities. Same exact URL, title,
  // publisher, publication and access dates, reliability, and claim scopes;
  // only the asset, organization, event, and the asset named in the note
  // differ, which is the case the 2026-06-27 deduplication audit resolves as
  // one public source identity with the union of relations.
  ['sog_src_binance_usdt_reuters_20261030', ['sog_src_binance_usdc_reuters_20261030'], 'https://www.reuters.com/legal/transactional/tether-circle-freeze-238-billion-after-binance-reports-security-incident-2026-10-29/'],
  ['sog_src_binance_usdt_ap_20261030', ['sog_src_binance_usdc_ap_20261030'], 'https://apnews.com/article/39cda8ceb8095e036334a18549d3d20d']
];
