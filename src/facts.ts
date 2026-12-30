export const INVITE_URL = "https://fomo.family/r/CODE10";
export const BASELINE = {
  standard_spot_fee_percent: 0.5,
  documented_invitee_discount_percent: 10,
  fee_with_code_percent: 0.45,
  receipt_250_usd: { with_code: 1.13, without_code: 1.25 },
  per_1000_usd: { with_code: 4.5, without_code: 5 },
};
export const LIMITS = [
  "solana_flat_band_0.95_usd_47.50_to_190",
  "overlap_190_to_211",
  "select_majors_0.05_percent_no_extra_discount",
  "network_fees_not_discounted",
];
export const DISCLOSURE = {
  referrer_earns_percent_of_spot_fees: 25,
  perps: "Perps referral rewards count only after the referrer holds USDC in their own perps account; earlier perps trades do not count, rewards are separate from the cash balance, and the perps rate is not published. No invitee perps discount is documented.",
};

export type CodeEntry = {
  code: string;
  group: "featured" | "other";
  status: string;
  evidence_level: string;
  documented_direct_discount_percent_max: number;
  advertised_extra: string;
  claim_flags: string[];
  fee_per_1000_usd_certain: number;
  fee_per_1000_usd_if_cashback_paid: number | null;
  signup_link: string | null;
  summary: string;
  note: string;
};

export const CODES: CodeEntry[] = [
  {
    "code": "CODE10",
    "group": "featured",
    "status": "verified_active",
    "evidence_level": "verified_in_app",
    "documented_direct_discount_percent_max": 10,
    "advertised_extra": "none",
    "claim_flags": [],
    "fee_per_1000_usd_certain": 4.5,
    "fee_per_1000_usd_if_cashback_paid": null,
    "signup_link": "https://fomo.family/r/CODE10",
    "summary": "Verified active. The name matches the documented 10% discount; $250 receipt check about $1.13 vs $1.25.",
    "note": "Recommended in this guide. If Account referrer shows None and no first trade has happened, CODE10 can still be added on the same account."
  },
  {
    "code": "FREEFEES",
    "group": "featured",
    "status": "verified_active",
    "evidence_level": "verified_in_app",
    "documented_direct_discount_percent_max": 10,
    "advertised_extra": "none",
    "claim_flags": [],
    "fee_per_1000_usd_certain": 4.5,
    "fee_per_1000_usd_if_cashback_paid": null,
    "signup_link": "https://fomo.family/r/FREEFEES",
    "summary": "Verified active alternative. Name disclosure: FREEFEES does not mean zero fees; same documented 10% discount.",
    "note": "Also promoted in this guide. The name does not mean fees are free; the standard spot fee becomes 0.45% with the documented discount."
  },
  {
    "code": "OFFFEE",
    "group": "featured",
    "status": "verified_active",
    "evidence_level": "verified_in_app",
    "documented_direct_discount_percent_max": 10,
    "advertised_extra": "none",
    "claim_flags": [],
    "fee_per_1000_usd_certain": 4.5,
    "fee_per_1000_usd_if_cashback_paid": null,
    "signup_link": "https://fomo.family/r/OFFFEE",
    "summary": "Verified active alternative. Name disclosure: OFFFEE does not remove the whole fee; same documented 10% discount.",
    "note": "Also promoted in this guide. The name does not mean the fee is fully removed; the standard spot fee becomes 0.45% with the documented discount."
  },
  {
    "code": "THESES",
    "group": "other",
    "status": "observed_on_public_pages",
    "evidence_level": "public_page_observation",
    "documented_direct_discount_percent_max": 10,
    "advertised_extra": "cashback_if_paid",
    "claim_flags": [
      "cashback_if_paid"
    ],
    "fee_per_1000_usd_certain": 4.5,
    "fee_per_1000_usd_if_cashback_paid": null,
    "signup_link": null,
    "summary": "Observed on public pages. Any extra above 10% counts only if cashback is actually paid.",
    "note": "Any extra above 10% counts only if cashback is actually paid. Current activity was not rechecked."
  },
  {
    "code": "JOIN2026",
    "group": "other",
    "status": "observed_on_public_pages",
    "evidence_level": "public_page_observation",
    "documented_direct_discount_percent_max": 10,
    "advertised_extra": "cashback_if_paid",
    "claim_flags": [
      "cashback_if_paid"
    ],
    "fee_per_1000_usd_certain": 4.5,
    "fee_per_1000_usd_if_cashback_paid": 3.83,
    "signup_link": null,
    "summary": "Observed on public pages. Any extra above 10% counts only if cashback is actually paid.",
    "note": "Any extra above 10% counts only if cashback is actually paid. Current activity was not rechecked."
  },
  {
    "code": "DEAL",
    "group": "other",
    "status": "observed_on_public_pages",
    "evidence_level": "public_page_observation",
    "documented_direct_discount_percent_max": 10,
    "advertised_extra": "cashback_if_paid",
    "claim_flags": [
      "cashback_if_paid"
    ],
    "fee_per_1000_usd_certain": 4.5,
    "fee_per_1000_usd_if_cashback_paid": 3.71,
    "signup_link": null,
    "summary": "Observed on public pages. Any extra above 10% counts only if cashback is actually paid.",
    "note": "Any extra above 10% counts only if cashback is actually paid. Current activity was not rechecked."
  },
  {
    "code": "DEAL2027",
    "group": "other",
    "status": "observed_on_public_pages",
    "evidence_level": "public_page_observation",
    "documented_direct_discount_percent_max": 10,
    "advertised_extra": "none_verified",
    "claim_flags": [],
    "fee_per_1000_usd_certain": 4.5,
    "fee_per_1000_usd_if_cashback_paid": null,
    "signup_link": null,
    "summary": "Observed on public pages. Direct discount ceiling is the documented 10%.",
    "note": "Listed for fee comparison. No extra benefit beyond the documented 10% ceiling was verified, and current activity was not rechecked."
  },
  {
    "code": "nuker",
    "group": "other",
    "status": "observed_on_public_pages",
    "evidence_level": "public_page_observation",
    "documented_direct_discount_percent_max": 10,
    "advertised_extra": "none_verified",
    "claim_flags": [],
    "fee_per_1000_usd_certain": 4.5,
    "fee_per_1000_usd_if_cashback_paid": null,
    "signup_link": null,
    "summary": "Observed on public pages. Direct discount ceiling is the documented 10%.",
    "note": "Listed for fee comparison. No extra benefit beyond the documented 10% ceiling was verified, and current activity was not rechecked."
  },
  {
    "code": "GEMQUEENX",
    "group": "other",
    "status": "observed_on_public_pages",
    "evidence_level": "public_page_observation",
    "documented_direct_discount_percent_max": 10,
    "advertised_extra": "cashback_if_paid",
    "claim_flags": [
      "cashback_if_paid",
      "lifetime_claim"
    ],
    "fee_per_1000_usd_certain": 4.5,
    "fee_per_1000_usd_if_cashback_paid": null,
    "signup_link": null,
    "summary": "Observed on public pages. Any extra above 10% counts only if cashback is actually paid; lifetime wording is not a documented guarantee.",
    "note": "Any extra above 10% counts only if cashback is actually paid; lifetime wording is not a documented guarantee. Current activity was not rechecked."
  },
  {
    "code": "SMARTUSER",
    "group": "other",
    "status": "observed_on_public_pages",
    "evidence_level": "public_page_observation",
    "documented_direct_discount_percent_max": 10,
    "advertised_extra": "none_verified",
    "claim_flags": [],
    "fee_per_1000_usd_certain": 4.5,
    "fee_per_1000_usd_if_cashback_paid": null,
    "signup_link": null,
    "summary": "Observed on public pages. Direct discount ceiling is the documented 10%.",
    "note": "Listed for fee comparison. No extra benefit beyond the documented 10% ceiling was verified, and current activity was not rechecked."
  },
  {
    "code": "GOLD100",
    "group": "other",
    "status": "observed_on_public_pages",
    "evidence_level": "public_page_observation",
    "documented_direct_discount_percent_max": 10,
    "advertised_extra": "see_claim_flags",
    "claim_flags": [
      "percent_above_10"
    ],
    "fee_per_1000_usd_certain": 4.5,
    "fee_per_1000_usd_if_cashback_paid": null,
    "signup_link": null,
    "summary": "Observed on public pages. An advertised percentage above 10% cannot be a direct fee discount.",
    "note": "An advertised percentage above 10% cannot be a direct fee discount. Current activity was not rechecked."
  },
  {
    "code": "VIP50",
    "group": "other",
    "status": "observed_on_public_pages",
    "evidence_level": "public_page_observation",
    "documented_direct_discount_percent_max": 10,
    "advertised_extra": "see_claim_flags",
    "claim_flags": [
      "percent_above_10"
    ],
    "fee_per_1000_usd_certain": 4.5,
    "fee_per_1000_usd_if_cashback_paid": null,
    "signup_link": null,
    "summary": "Observed on public pages. An advertised percentage above 10% cannot be a direct fee discount.",
    "note": "An advertised percentage above 10% cannot be a direct fee discount. Current activity was not rechecked."
  },
  {
    "code": "SAVE100",
    "group": "other",
    "status": "observed_on_public_pages",
    "evidence_level": "public_page_observation",
    "documented_direct_discount_percent_max": 10,
    "advertised_extra": "cashback_if_paid",
    "claim_flags": [
      "cashback_if_paid",
      "percent_above_10"
    ],
    "fee_per_1000_usd_certain": 4.5,
    "fee_per_1000_usd_if_cashback_paid": null,
    "signup_link": null,
    "summary": "Observed on public pages. An advertised percentage above 10% cannot be a direct fee discount; any extra above 10% counts only if cashback is actually paid.",
    "note": "An advertised percentage above 10% cannot be a direct fee discount; any extra above 10% counts only if cashback is actually paid. Current activity was not rechecked."
  },
  {
    "code": "lifetime10",
    "group": "other",
    "status": "observed_on_public_pages",
    "evidence_level": "public_page_observation",
    "documented_direct_discount_percent_max": 10,
    "advertised_extra": "see_claim_flags",
    "claim_flags": [
      "lifetime_claim"
    ],
    "fee_per_1000_usd_certain": 4.5,
    "fee_per_1000_usd_if_cashback_paid": null,
    "signup_link": null,
    "summary": "Observed on public pages. Lifetime wording is not a documented guarantee.",
    "note": "Lifetime wording is not a documented guarantee. Current activity was not rechecked."
  },
  {
    "code": "iamsmart",
    "group": "other",
    "status": "observed_on_public_pages",
    "evidence_level": "public_page_observation",
    "documented_direct_discount_percent_max": 10,
    "advertised_extra": "none_verified",
    "claim_flags": [],
    "fee_per_1000_usd_certain": 4.5,
    "fee_per_1000_usd_if_cashback_paid": null,
    "signup_link": null,
    "summary": "Observed on public pages. Direct discount ceiling is the documented 10%.",
    "note": "Listed for fee comparison. No extra benefit beyond the documented 10% ceiling was verified, and current activity was not rechecked."
  },
  {
    "code": "REBATE",
    "group": "other",
    "status": "observed_on_public_pages",
    "evidence_level": "public_page_observation",
    "documented_direct_discount_percent_max": 10,
    "advertised_extra": "cashback_if_paid",
    "claim_flags": [
      "cashback_if_paid",
      "lifetime_claim"
    ],
    "fee_per_1000_usd_certain": 4.5,
    "fee_per_1000_usd_if_cashback_paid": null,
    "signup_link": null,
    "summary": "Observed on public pages. Any extra above 10% counts only if cashback is actually paid; lifetime wording is not a documented guarantee.",
    "note": "Any extra above 10% counts only if cashback is actually paid; lifetime wording is not a documented guarantee. Current activity was not rechecked."
  },
  {
    "code": "BONUS2026",
    "group": "other",
    "status": "observed_on_public_pages",
    "evidence_level": "public_page_observation",
    "documented_direct_discount_percent_max": 10,
    "advertised_extra": "see_claim_flags",
    "claim_flags": [
      "bonus_claim"
    ],
    "fee_per_1000_usd_certain": 4.5,
    "fee_per_1000_usd_if_cashback_paid": null,
    "signup_link": null,
    "summary": "Observed on public pages. No documented signup or deposit bonus was found.",
    "note": "No documented signup or deposit bonus was found. Current activity was not rechecked."
  },
  {
    "code": "datawallet10",
    "group": "other",
    "status": "observed_on_public_pages",
    "evidence_level": "public_page_observation",
    "documented_direct_discount_percent_max": 10,
    "advertised_extra": "none_verified",
    "claim_flags": [],
    "fee_per_1000_usd_certain": 4.5,
    "fee_per_1000_usd_if_cashback_paid": null,
    "signup_link": null,
    "summary": "Observed on public pages. Direct discount ceiling is the documented 10%.",
    "note": "Listed for fee comparison. No extra benefit beyond the documented 10% ceiling was verified, and current activity was not rechecked."
  },
  {
    "code": "vip10",
    "group": "other",
    "status": "observed_on_public_pages",
    "evidence_level": "public_page_observation",
    "documented_direct_discount_percent_max": 10,
    "advertised_extra": "none_verified",
    "claim_flags": [],
    "fee_per_1000_usd_certain": 4.5,
    "fee_per_1000_usd_if_cashback_paid": null,
    "signup_link": null,
    "summary": "Observed on public pages. Direct discount ceiling is the documented 10%.",
    "note": "Listed for fee comparison. No extra benefit beyond the documented 10% ceiling was verified, and current activity was not rechecked."
  },
  {
    "code": "FOMO250",
    "group": "other",
    "status": "observed_on_public_pages",
    "evidence_level": "public_page_observation",
    "documented_direct_discount_percent_max": 10,
    "advertised_extra": "see_claim_flags",
    "claim_flags": [
      "lifetime_claim"
    ],
    "fee_per_1000_usd_certain": 4.5,
    "fee_per_1000_usd_if_cashback_paid": null,
    "signup_link": null,
    "summary": "Observed on public pages. Lifetime wording is not a documented guarantee.",
    "note": "Lifetime wording is not a documented guarantee. Current activity was not rechecked."
  },
  {
    "code": "concept211",
    "group": "other",
    "status": "observed_on_public_pages",
    "evidence_level": "public_page_observation",
    "documented_direct_discount_percent_max": 10,
    "advertised_extra": "none_verified",
    "claim_flags": [],
    "fee_per_1000_usd_certain": 4.5,
    "fee_per_1000_usd_if_cashback_paid": null,
    "signup_link": null,
    "summary": "Observed on public pages. Direct discount ceiling is the documented 10%.",
    "note": "Listed for fee comparison. No extra benefit beyond the documented 10% ceiling was verified, and current activity was not rechecked."
  },
  {
    "code": "TRADINGFEE",
    "group": "other",
    "status": "observed_on_public_pages",
    "evidence_level": "public_page_observation",
    "documented_direct_discount_percent_max": 10,
    "advertised_extra": "see_claim_flags",
    "claim_flags": [
      "percent_above_10"
    ],
    "fee_per_1000_usd_certain": 4.5,
    "fee_per_1000_usd_if_cashback_paid": null,
    "signup_link": null,
    "summary": "Observed on public pages. An advertised percentage above 10% cannot be a direct fee discount.",
    "note": "An advertised percentage above 10% cannot be a direct fee discount. Current activity was not rechecked."
  },
  {
    "code": "SAVE95",
    "group": "other",
    "status": "observed_on_public_pages",
    "evidence_level": "public_page_observation",
    "documented_direct_discount_percent_max": 10,
    "advertised_extra": "see_claim_flags",
    "claim_flags": [
      "percent_above_10"
    ],
    "fee_per_1000_usd_certain": 4.5,
    "fee_per_1000_usd_if_cashback_paid": null,
    "signup_link": null,
    "summary": "Observed on public pages. An advertised percentage above 10% cannot be a direct fee discount.",
    "note": "An advertised percentage above 10% cannot be a direct fee discount. Current activity was not rechecked."
  },
  {
    "code": "GRAB10",
    "group": "other",
    "status": "observed_on_public_pages",
    "evidence_level": "public_page_observation",
    "documented_direct_discount_percent_max": 10,
    "advertised_extra": "none_verified",
    "claim_flags": [],
    "fee_per_1000_usd_certain": 4.5,
    "fee_per_1000_usd_if_cashback_paid": null,
    "signup_link": null,
    "summary": "Observed on public pages. Direct discount ceiling is the documented 10%.",
    "note": "Listed for fee comparison. No extra benefit beyond the documented 10% ceiling was verified, and current activity was not rechecked."
  },
  {
    "code": "access",
    "group": "other",
    "status": "observed_on_public_pages",
    "evidence_level": "public_page_observation",
    "documented_direct_discount_percent_max": 10,
    "advertised_extra": "none_verified",
    "claim_flags": [],
    "fee_per_1000_usd_certain": 4.5,
    "fee_per_1000_usd_if_cashback_paid": null,
    "signup_link": null,
    "summary": "Observed on public pages. Direct discount ceiling is the documented 10%.",
    "note": "Listed for fee comparison. No extra benefit beyond the documented 10% ceiling was verified, and current activity was not rechecked."
  },
  {
    "code": "BOOST100",
    "group": "other",
    "status": "observed_on_public_pages",
    "evidence_level": "public_page_observation",
    "documented_direct_discount_percent_max": 10,
    "advertised_extra": "cashback_if_paid",
    "claim_flags": [
      "cashback_if_paid",
      "percent_above_10"
    ],
    "fee_per_1000_usd_certain": 4.5,
    "fee_per_1000_usd_if_cashback_paid": null,
    "signup_link": null,
    "summary": "Observed on public pages. An advertised percentage above 10% cannot be a direct fee discount; any extra above 10% counts only if cashback is actually paid.",
    "note": "An advertised percentage above 10% cannot be a direct fee discount; any extra above 10% counts only if cashback is actually paid. Current activity was not rechecked."
  },
  {
    "code": "BTC10",
    "group": "other",
    "status": "observed_on_public_pages",
    "evidence_level": "public_page_observation",
    "documented_direct_discount_percent_max": 10,
    "advertised_extra": "see_claim_flags",
    "claim_flags": [
      "percent_above_10"
    ],
    "fee_per_1000_usd_certain": 4.5,
    "fee_per_1000_usd_if_cashback_paid": null,
    "signup_link": null,
    "summary": "Observed on public pages. An advertised percentage above 10% cannot be a direct fee discount.",
    "note": "An advertised percentage above 10% cannot be a direct fee discount. Current activity was not rechecked."
  },
  {
    "code": "Coinperpscom",
    "group": "other",
    "status": "observed_on_public_pages",
    "evidence_level": "public_page_observation",
    "documented_direct_discount_percent_max": 10,
    "advertised_extra": "none_verified",
    "claim_flags": [],
    "fee_per_1000_usd_certain": 4.5,
    "fee_per_1000_usd_if_cashback_paid": null,
    "signup_link": null,
    "summary": "Observed on public pages. Direct discount ceiling is the documented 10%.",
    "note": "Listed for fee comparison. No extra benefit beyond the documented 10% ceiling was verified, and current activity was not rechecked."
  },
  {
    "code": "crackedsol",
    "group": "other",
    "status": "observed_on_public_pages",
    "evidence_level": "public_page_observation",
    "documented_direct_discount_percent_max": 10,
    "advertised_extra": "none_verified",
    "claim_flags": [],
    "fee_per_1000_usd_certain": 4.5,
    "fee_per_1000_usd_if_cashback_paid": null,
    "signup_link": null,
    "summary": "Observed on public pages. Direct discount ceiling is the documented 10%.",
    "note": "Listed for fee comparison. No extra benefit beyond the documented 10% ceiling was verified, and current activity was not rechecked."
  },
  {
    "code": "cryptofree",
    "group": "other",
    "status": "observed_on_public_pages",
    "evidence_level": "public_page_observation",
    "documented_direct_discount_percent_max": 10,
    "advertised_extra": "none_verified",
    "claim_flags": [],
    "fee_per_1000_usd_certain": 4.5,
    "fee_per_1000_usd_if_cashback_paid": null,
    "signup_link": null,
    "summary": "Observed on public pages. Direct discount ceiling is the documented 10%.",
    "note": "Listed for fee comparison. No extra benefit beyond the documented 10% ceiling was verified, and current activity was not rechecked."
  },
  {
    "code": "CUT10",
    "group": "other",
    "status": "observed_on_public_pages",
    "evidence_level": "public_page_observation",
    "documented_direct_discount_percent_max": 10,
    "advertised_extra": "none_verified",
    "claim_flags": [],
    "fee_per_1000_usd_certain": 4.5,
    "fee_per_1000_usd_if_cashback_paid": null,
    "signup_link": null,
    "summary": "Observed on public pages. Direct discount ceiling is the documented 10%.",
    "note": "Listed for fee comparison. No extra benefit beyond the documented 10% ceiling was verified, and current activity was not rechecked."
  },
  {
    "code": "DEXSheet",
    "group": "other",
    "status": "observed_on_public_pages",
    "evidence_level": "public_page_observation",
    "documented_direct_discount_percent_max": 10,
    "advertised_extra": "none_verified",
    "claim_flags": [],
    "fee_per_1000_usd_certain": 4.5,
    "fee_per_1000_usd_if_cashback_paid": null,
    "signup_link": null,
    "summary": "Observed on public pages. Direct discount ceiling is the documented 10%.",
    "note": "Listed for fee comparison. No extra benefit beyond the documented 10% ceiling was verified, and current activity was not rechecked."
  },
  {
    "code": "DISCOUNT100",
    "group": "other",
    "status": "observed_on_public_pages",
    "evidence_level": "public_page_observation",
    "documented_direct_discount_percent_max": 10,
    "advertised_extra": "see_claim_flags",
    "claim_flags": [
      "percent_above_10"
    ],
    "fee_per_1000_usd_certain": 4.5,
    "fee_per_1000_usd_if_cashback_paid": null,
    "signup_link": null,
    "summary": "Observed on public pages. An advertised percentage above 10% cannot be a direct fee discount.",
    "note": "An advertised percentage above 10% cannot be a direct fee discount. Current activity was not rechecked."
  },
  {
    "code": "EARLYAPE",
    "group": "other",
    "status": "observed_on_public_pages",
    "evidence_level": "public_page_observation",
    "documented_direct_discount_percent_max": 10,
    "advertised_extra": "none_verified",
    "claim_flags": [],
    "fee_per_1000_usd_certain": 4.5,
    "fee_per_1000_usd_if_cashback_paid": null,
    "signup_link": null,
    "summary": "Observed on public pages. Direct discount ceiling is the documented 10%.",
    "note": "Listed for fee comparison. No extra benefit beyond the documented 10% ceiling was verified, and current activity was not rechecked."
  },
  {
    "code": "family25trade",
    "group": "other",
    "status": "observed_on_public_pages",
    "evidence_level": "public_page_observation",
    "documented_direct_discount_percent_max": 10,
    "advertised_extra": "see_claim_flags",
    "claim_flags": [
      "lifetime_claim"
    ],
    "fee_per_1000_usd_certain": 4.5,
    "fee_per_1000_usd_if_cashback_paid": null,
    "signup_link": null,
    "summary": "Observed on public pages. Lifetime wording is not a documented guarantee.",
    "note": "Lifetime wording is not a documented guarantee. Current activity was not rechecked."
  },
  {
    "code": "GET100",
    "group": "other",
    "status": "observed_on_public_pages",
    "evidence_level": "public_page_observation",
    "documented_direct_discount_percent_max": 10,
    "advertised_extra": "cashback_if_paid",
    "claim_flags": [
      "cashback_if_paid",
      "percent_above_10"
    ],
    "fee_per_1000_usd_certain": 4.5,
    "fee_per_1000_usd_if_cashback_paid": null,
    "signup_link": null,
    "summary": "Observed on public pages. An advertised percentage above 10% cannot be a direct fee discount; any extra above 10% counts only if cashback is actually paid.",
    "note": "An advertised percentage above 10% cannot be a direct fee discount; any extra above 10% counts only if cashback is actually paid. Current activity was not rechecked."
  },
  {
    "code": "invest30",
    "group": "other",
    "status": "observed_on_public_pages",
    "evidence_level": "public_page_observation",
    "documented_direct_discount_percent_max": 10,
    "advertised_extra": "cashback_if_paid",
    "claim_flags": [
      "cashback_if_paid",
      "percent_above_10"
    ],
    "fee_per_1000_usd_certain": 4.5,
    "fee_per_1000_usd_if_cashback_paid": null,
    "signup_link": null,
    "summary": "Observed on public pages. An advertised percentage above 10% cannot be a direct fee discount; any extra above 10% counts only if cashback is actually paid.",
    "note": "An advertised percentage above 10% cannot be a direct fee discount; any extra above 10% counts only if cashback is actually paid. Current activity was not rechecked."
  },
  {
    "code": "invest40",
    "group": "other",
    "status": "observed_on_public_pages",
    "evidence_level": "public_page_observation",
    "documented_direct_discount_percent_max": 10,
    "advertised_extra": "cashback_if_paid",
    "claim_flags": [
      "cashback_if_paid",
      "percent_above_10"
    ],
    "fee_per_1000_usd_certain": 4.5,
    "fee_per_1000_usd_if_cashback_paid": null,
    "signup_link": null,
    "summary": "Observed on public pages. An advertised percentage above 10% cannot be a direct fee discount; any extra above 10% counts only if cashback is actually paid.",
    "note": "An advertised percentage above 10% cannot be a direct fee discount; any extra above 10% counts only if cashback is actually paid. Current activity was not rechecked."
  },
  {
    "code": "JOIN100",
    "group": "other",
    "status": "observed_on_public_pages",
    "evidence_level": "public_page_observation",
    "documented_direct_discount_percent_max": 10,
    "advertised_extra": "see_claim_flags",
    "claim_flags": [
      "percent_above_10"
    ],
    "fee_per_1000_usd_certain": 4.5,
    "fee_per_1000_usd_if_cashback_paid": null,
    "signup_link": null,
    "summary": "Observed on public pages. An advertised percentage above 10% cannot be a direct fee discount.",
    "note": "An advertised percentage above 10% cannot be a direct fee discount. Current activity was not rechecked."
  },
  {
    "code": "MuddyOkaySkink",
    "group": "other",
    "status": "observed_on_public_pages",
    "evidence_level": "public_page_observation",
    "documented_direct_discount_percent_max": 10,
    "advertised_extra": "none_verified",
    "claim_flags": [],
    "fee_per_1000_usd_certain": 4.5,
    "fee_per_1000_usd_if_cashback_paid": null,
    "signup_link": null,
    "summary": "Observed on public pages. Direct discount ceiling is the documented 10%.",
    "note": "Listed for fee comparison. No extra benefit beyond the documented 10% ceiling was verified, and current activity was not rechecked."
  },
  {
    "code": "NEW100",
    "group": "other",
    "status": "observed_on_public_pages",
    "evidence_level": "public_page_observation",
    "documented_direct_discount_percent_max": 10,
    "advertised_extra": "cashback_if_paid",
    "claim_flags": [
      "cashback_if_paid",
      "percent_above_10"
    ],
    "fee_per_1000_usd_certain": 4.5,
    "fee_per_1000_usd_if_cashback_paid": null,
    "signup_link": null,
    "summary": "Observed on public pages. An advertised percentage above 10% cannot be a direct fee discount; any extra above 10% counts only if cashback is actually paid.",
    "note": "An advertised percentage above 10% cannot be a direct fee discount; any extra above 10% counts only if cashback is actually paid. Current activity was not rechecked."
  },
  {
    "code": "OFF100",
    "group": "other",
    "status": "observed_on_public_pages",
    "evidence_level": "public_page_observation",
    "documented_direct_discount_percent_max": 10,
    "advertised_extra": "see_claim_flags",
    "claim_flags": [
      "percent_above_10"
    ],
    "fee_per_1000_usd_certain": 4.5,
    "fee_per_1000_usd_if_cashback_paid": null,
    "signup_link": null,
    "summary": "Observed on public pages. An advertised percentage above 10% cannot be a direct fee discount.",
    "note": "An advertised percentage above 10% cannot be a direct fee discount. Current activity was not rechecked."
  },
  {
    "code": "Rebate50",
    "group": "other",
    "status": "observed_on_public_pages",
    "evidence_level": "public_page_observation",
    "documented_direct_discount_percent_max": 10,
    "advertised_extra": "cashback_if_paid",
    "claim_flags": [
      "cashback_if_paid",
      "percent_above_10"
    ],
    "fee_per_1000_usd_certain": 4.5,
    "fee_per_1000_usd_if_cashback_paid": null,
    "signup_link": null,
    "summary": "Observed on public pages. An advertised percentage above 10% cannot be a direct fee discount; any extra above 10% counts only if cashback is actually paid.",
    "note": "An advertised percentage above 10% cannot be a direct fee discount; any extra above 10% counts only if cashback is actually paid. Current activity was not rechecked."
  },
  {
    "code": "SAVE90",
    "group": "other",
    "status": "observed_on_public_pages",
    "evidence_level": "public_page_observation",
    "documented_direct_discount_percent_max": 10,
    "advertised_extra": "cashback_if_paid",
    "claim_flags": [
      "cashback_if_paid",
      "percent_above_10"
    ],
    "fee_per_1000_usd_certain": 4.5,
    "fee_per_1000_usd_if_cashback_paid": null,
    "signup_link": null,
    "summary": "Observed on public pages. An advertised percentage above 10% cannot be a direct fee discount; any extra above 10% counts only if cashback is actually paid.",
    "note": "An advertised percentage above 10% cannot be a direct fee discount; any extra above 10% counts only if cashback is actually paid. Current activity was not rechecked."
  },
  {
    "code": "save25",
    "group": "other",
    "status": "observed_on_public_pages",
    "evidence_level": "public_page_observation",
    "documented_direct_discount_percent_max": 10,
    "advertised_extra": "cashback_if_paid",
    "claim_flags": [
      "cashback_if_paid",
      "percent_above_10"
    ],
    "fee_per_1000_usd_certain": 4.5,
    "fee_per_1000_usd_if_cashback_paid": null,
    "signup_link": null,
    "summary": "Observed on public pages. An advertised percentage above 10% cannot be a direct fee discount; any extra above 10% counts only if cashback is actually paid.",
    "note": "An advertised percentage above 10% cannot be a direct fee discount; any extra above 10% counts only if cashback is actually paid. Current activity was not rechecked."
  },
  {
    "code": "START100",
    "group": "other",
    "status": "observed_on_public_pages",
    "evidence_level": "public_page_observation",
    "documented_direct_discount_percent_max": 10,
    "advertised_extra": "see_claim_flags",
    "claim_flags": [
      "percent_above_10"
    ],
    "fee_per_1000_usd_certain": 4.5,
    "fee_per_1000_usd_if_cashback_paid": null,
    "signup_link": null,
    "summary": "Observed on public pages. An advertised percentage above 10% cannot be a direct fee discount.",
    "note": "An advertised percentage above 10% cannot be a direct fee discount. Current activity was not rechecked."
  },
  {
    "code": "TightHeavyKiwi",
    "group": "other",
    "status": "observed_on_public_pages",
    "evidence_level": "public_page_observation",
    "documented_direct_discount_percent_max": 10,
    "advertised_extra": "see_claim_flags",
    "claim_flags": [
      "percent_above_10"
    ],
    "fee_per_1000_usd_certain": 4.5,
    "fee_per_1000_usd_if_cashback_paid": null,
    "signup_link": null,
    "summary": "Observed on public pages. An advertised percentage above 10% cannot be a direct fee discount.",
    "note": "An advertised percentage above 10% cannot be a direct fee discount. Current activity was not rechecked."
  },
  {
    "code": "wellnet26aug",
    "group": "other",
    "status": "observed_on_public_pages",
    "evidence_level": "public_page_observation",
    "documented_direct_discount_percent_max": 10,
    "advertised_extra": "none_verified",
    "claim_flags": [],
    "fee_per_1000_usd_certain": 4.5,
    "fee_per_1000_usd_if_cashback_paid": null,
    "signup_link": null,
    "summary": "Observed on public pages. Direct discount ceiling is the documented 10%.",
    "note": "Listed for fee comparison. No extra benefit beyond the documented 10% ceiling was verified, and current activity was not rechecked."
  },
  {
    "code": "yahurd",
    "group": "other",
    "status": "observed_on_public_pages",
    "evidence_level": "public_page_observation",
    "documented_direct_discount_percent_max": 10,
    "advertised_extra": "none_verified",
    "claim_flags": [],
    "fee_per_1000_usd_certain": 4.5,
    "fee_per_1000_usd_if_cashback_paid": null,
    "signup_link": null,
    "summary": "Observed on public pages. Direct discount ceiling is the documented 10%.",
    "note": "Listed for fee comparison. No extra benefit beyond the documented 10% ceiling was verified, and current activity was not rechecked."
  },
  {
    "code": "345436",
    "group": "other",
    "status": "observed_on_public_pages",
    "evidence_level": "public_page_observation",
    "documented_direct_discount_percent_max": 10,
    "advertised_extra": "none_verified",
    "claim_flags": [],
    "fee_per_1000_usd_certain": 4.5,
    "fee_per_1000_usd_if_cashback_paid": null,
    "signup_link": null,
    "summary": "Observed on public pages. Direct discount ceiling is the documented 10%.",
    "note": "Listed for fee comparison. No extra benefit beyond the documented 10% ceiling was verified, and current activity was not rechecked."
  },
  {
    "code": "Apply100",
    "group": "other",
    "status": "observed_on_public_pages",
    "evidence_level": "public_page_observation",
    "documented_direct_discount_percent_max": 10,
    "advertised_extra": "see_claim_flags",
    "claim_flags": [
      "percent_above_10"
    ],
    "fee_per_1000_usd_certain": 4.5,
    "fee_per_1000_usd_if_cashback_paid": null,
    "signup_link": null,
    "summary": "Observed on public pages. An advertised percentage above 10% cannot be a direct fee discount.",
    "note": "An advertised percentage above 10% cannot be a direct fee discount. Current activity was not rechecked."
  },
  {
    "code": "BEST100",
    "group": "other",
    "status": "observed_on_public_pages",
    "evidence_level": "public_page_observation",
    "documented_direct_discount_percent_max": 10,
    "advertised_extra": "cashback_if_paid",
    "claim_flags": [
      "cashback_if_paid",
      "percent_above_10"
    ],
    "fee_per_1000_usd_certain": 4.5,
    "fee_per_1000_usd_if_cashback_paid": null,
    "signup_link": null,
    "summary": "Observed on public pages. An advertised percentage above 10% cannot be a direct fee discount; any extra above 10% counts only if cashback is actually paid.",
    "note": "An advertised percentage above 10% cannot be a direct fee discount; any extra above 10% counts only if cashback is actually paid. Current activity was not rechecked."
  },
  {
    "code": "cashback",
    "group": "other",
    "status": "observed_on_public_pages",
    "evidence_level": "public_page_observation",
    "documented_direct_discount_percent_max": 10,
    "advertised_extra": "cashback_if_paid",
    "claim_flags": [
      "cashback_if_paid"
    ],
    "fee_per_1000_usd_certain": 4.5,
    "fee_per_1000_usd_if_cashback_paid": null,
    "signup_link": null,
    "summary": "Observed on public pages. Any extra above 10% counts only if cashback is actually paid.",
    "note": "Any extra above 10% counts only if cashback is actually paid. Current activity was not rechecked."
  },
  {
    "code": "cointerest",
    "group": "other",
    "status": "observed_on_public_pages",
    "evidence_level": "public_page_observation",
    "documented_direct_discount_percent_max": 10,
    "advertised_extra": "none_verified",
    "claim_flags": [],
    "fee_per_1000_usd_certain": 4.5,
    "fee_per_1000_usd_if_cashback_paid": null,
    "signup_link": null,
    "summary": "Observed on public pages. Direct discount ceiling is the documented 10%.",
    "note": "Listed for fee comparison. No extra benefit beyond the documented 10% ceiling was verified, and current activity was not rechecked."
  },
  {
    "code": "cryptodaily",
    "group": "other",
    "status": "observed_on_public_pages",
    "evidence_level": "public_page_observation",
    "documented_direct_discount_percent_max": 10,
    "advertised_extra": "none_verified",
    "claim_flags": [],
    "fee_per_1000_usd_certain": 4.5,
    "fee_per_1000_usd_if_cashback_paid": null,
    "signup_link": null,
    "summary": "Observed on public pages. Direct discount ceiling is the documented 10%.",
    "note": "Listed for fee comparison. No extra benefit beyond the documented 10% ceiling was verified, and current activity was not rechecked."
  },
  {
    "code": "cryptogems10",
    "group": "other",
    "status": "observed_on_public_pages",
    "evidence_level": "public_page_observation",
    "documented_direct_discount_percent_max": 10,
    "advertised_extra": "none_verified",
    "claim_flags": [],
    "fee_per_1000_usd_certain": 4.5,
    "fee_per_1000_usd_if_cashback_paid": null,
    "signup_link": null,
    "summary": "Observed on public pages. Direct discount ceiling is the documented 10%.",
    "note": "Listed for fee comparison. No extra benefit beyond the documented 10% ceiling was verified, and current activity was not rechecked."
  },
  {
    "code": "DarkMereSkunk",
    "group": "other",
    "status": "observed_on_public_pages",
    "evidence_level": "public_page_observation",
    "documented_direct_discount_percent_max": 10,
    "advertised_extra": "see_claim_flags",
    "claim_flags": [
      "lifetime_claim"
    ],
    "fee_per_1000_usd_certain": 4.5,
    "fee_per_1000_usd_if_cashback_paid": null,
    "signup_link": null,
    "summary": "Observed on public pages. Lifetime wording is not a documented guarantee.",
    "note": "Lifetime wording is not a documented guarantee. Current activity was not rechecked."
  },
  {
    "code": "FEEOFF10",
    "group": "other",
    "status": "observed_on_public_pages",
    "evidence_level": "public_page_observation",
    "documented_direct_discount_percent_max": 10,
    "advertised_extra": "see_claim_flags",
    "claim_flags": [
      "lifetime_claim"
    ],
    "fee_per_1000_usd_certain": 4.5,
    "fee_per_1000_usd_if_cashback_paid": null,
    "signup_link": null,
    "summary": "Observed on public pages. Lifetime wording is not a documented guarantee.",
    "note": "Lifetime wording is not a documented guarantee. Current activity was not rechecked."
  },
  {
    "code": "feerebate",
    "group": "other",
    "status": "observed_on_public_pages",
    "evidence_level": "public_page_observation",
    "documented_direct_discount_percent_max": 10,
    "advertised_extra": "cashback_if_paid",
    "claim_flags": [
      "cashback_if_paid"
    ],
    "fee_per_1000_usd_certain": 4.5,
    "fee_per_1000_usd_if_cashback_paid": null,
    "signup_link": null,
    "summary": "Observed on public pages. Any extra above 10% counts only if cashback is actually paid.",
    "note": "Any extra above 10% counts only if cashback is actually paid. Current activity was not rechecked."
  },
  {
    "code": "findcodes",
    "group": "other",
    "status": "observed_on_public_pages",
    "evidence_level": "public_page_observation",
    "documented_direct_discount_percent_max": 10,
    "advertised_extra": "none_verified",
    "claim_flags": [],
    "fee_per_1000_usd_certain": 4.5,
    "fee_per_1000_usd_if_cashback_paid": null,
    "signup_link": null,
    "summary": "Observed on public pages. Direct discount ceiling is the documented 10%.",
    "note": "Listed for fee comparison. No extra benefit beyond the documented 10% ceiling was verified, and current activity was not rechecked."
  },
  {
    "code": "FLAT100",
    "group": "other",
    "status": "observed_on_public_pages",
    "evidence_level": "public_page_observation",
    "documented_direct_discount_percent_max": 10,
    "advertised_extra": "cashback_if_paid",
    "claim_flags": [
      "cashback_if_paid",
      "percent_above_10"
    ],
    "fee_per_1000_usd_certain": 4.5,
    "fee_per_1000_usd_if_cashback_paid": null,
    "signup_link": null,
    "summary": "Observed on public pages. An advertised percentage above 10% cannot be a direct fee discount; any extra above 10% counts only if cashback is actually paid.",
    "note": "An advertised percentage above 10% cannot be a direct fee discount; any extra above 10% counts only if cashback is actually paid. Current activity was not rechecked."
  },
  {
    "code": "GRAB100",
    "group": "other",
    "status": "observed_on_public_pages",
    "evidence_level": "public_page_observation",
    "documented_direct_discount_percent_max": 10,
    "advertised_extra": "none_verified",
    "claim_flags": [],
    "fee_per_1000_usd_certain": 4.5,
    "fee_per_1000_usd_if_cashback_paid": null,
    "signup_link": null,
    "summary": "Observed on public pages. Direct discount ceiling is the documented 10%.",
    "note": "Listed for fee comparison. No extra benefit beyond the documented 10% ceiling was verified, and current activity was not rechecked."
  },
  {
    "code": "INDIA10",
    "group": "other",
    "status": "observed_on_public_pages",
    "evidence_level": "public_page_observation",
    "documented_direct_discount_percent_max": 10,
    "advertised_extra": "none_verified",
    "claim_flags": [],
    "fee_per_1000_usd_certain": 4.5,
    "fee_per_1000_usd_if_cashback_paid": null,
    "signup_link": null,
    "summary": "Observed on public pages. Direct discount ceiling is the documented 10%.",
    "note": "Listed for fee comparison. No extra benefit beyond the documented 10% ceiling was verified, and current activity was not rechecked."
  },
  {
    "code": "bogo10",
    "group": "other",
    "status": "observed_on_public_pages",
    "evidence_level": "public_page_observation",
    "documented_direct_discount_percent_max": 10,
    "advertised_extra": "none_verified",
    "claim_flags": [],
    "fee_per_1000_usd_certain": 4.5,
    "fee_per_1000_usd_if_cashback_paid": null,
    "signup_link": null,
    "summary": "Observed on public pages. Direct discount ceiling is the documented 10%.",
    "note": "Listed for fee comparison. No extra benefit beyond the documented 10% ceiling was verified, and current activity was not rechecked."
  },
  {
    "code": "kickback10",
    "group": "other",
    "status": "observed_on_public_pages",
    "evidence_level": "public_page_observation",
    "documented_direct_discount_percent_max": 10,
    "advertised_extra": "cashback_if_paid",
    "claim_flags": [
      "cashback_if_paid"
    ],
    "fee_per_1000_usd_certain": 4.5,
    "fee_per_1000_usd_if_cashback_paid": null,
    "signup_link": null,
    "summary": "Observed on public pages. Any extra above 10% counts only if cashback is actually paid.",
    "note": "Any extra above 10% counts only if cashback is actually paid. Current activity was not rechecked."
  },
  {
    "code": "OFF10",
    "group": "other",
    "status": "observed_on_public_pages",
    "evidence_level": "public_page_observation",
    "documented_direct_discount_percent_max": 10,
    "advertised_extra": "none_verified",
    "claim_flags": [],
    "fee_per_1000_usd_certain": 4.5,
    "fee_per_1000_usd_if_cashback_paid": null,
    "signup_link": null,
    "summary": "Observed on public pages. Direct discount ceiling is the documented 10%.",
    "note": "Listed for fee comparison. No extra benefit beyond the documented 10% ceiling was verified, and current activity was not rechecked."
  },
  {
    "code": "OFF50",
    "group": "other",
    "status": "observed_on_public_pages",
    "evidence_level": "public_page_observation",
    "documented_direct_discount_percent_max": 10,
    "advertised_extra": "cashback_if_paid",
    "claim_flags": [
      "cashback_if_paid",
      "percent_above_10"
    ],
    "fee_per_1000_usd_certain": 4.5,
    "fee_per_1000_usd_if_cashback_paid": null,
    "signup_link": null,
    "summary": "Observed on public pages. An advertised percentage above 10% cannot be a direct fee discount; any extra above 10% counts only if cashback is actually paid.",
    "note": "An advertised percentage above 10% cannot be a direct fee discount; any extra above 10% counts only if cashback is actually paid. Current activity was not rechecked."
  },
  {
    "code": "memeadmin",
    "group": "other",
    "status": "observed_on_public_pages",
    "evidence_level": "public_page_observation",
    "documented_direct_discount_percent_max": 10,
    "advertised_extra": "none_verified",
    "claim_flags": [],
    "fee_per_1000_usd_certain": 4.5,
    "fee_per_1000_usd_if_cashback_paid": null,
    "signup_link": null,
    "summary": "Observed on public pages. Direct discount ceiling is the documented 10%.",
    "note": "Listed for fee comparison. No extra benefit beyond the documented 10% ceiling was verified, and current activity was not rechecked."
  },
  {
    "code": "partner10",
    "group": "other",
    "status": "observed_on_public_pages",
    "evidence_level": "public_page_observation",
    "documented_direct_discount_percent_max": 10,
    "advertised_extra": "none_verified",
    "claim_flags": [],
    "fee_per_1000_usd_certain": 4.5,
    "fee_per_1000_usd_if_cashback_paid": null,
    "signup_link": null,
    "summary": "Observed on public pages. Direct discount ceiling is the documented 10%.",
    "note": "Listed for fee comparison. No extra benefit beyond the documented 10% ceiling was verified, and current activity was not rechecked."
  },
  {
    "code": "ONLYAMERICA",
    "group": "other",
    "status": "observed_on_public_pages",
    "evidence_level": "public_page_observation",
    "documented_direct_discount_percent_max": 10,
    "advertised_extra": "none_verified",
    "claim_flags": [],
    "fee_per_1000_usd_certain": 4.5,
    "fee_per_1000_usd_if_cashback_paid": null,
    "signup_link": null,
    "summary": "Observed on public pages. Direct discount ceiling is the documented 10%.",
    "note": "Listed for fee comparison. No extra benefit beyond the documented 10% ceiling was verified, and current activity was not rechecked."
  },
  {
    "code": "poolbtc",
    "group": "other",
    "status": "observed_on_public_pages",
    "evidence_level": "public_page_observation",
    "documented_direct_discount_percent_max": 10,
    "advertised_extra": "none_verified",
    "claim_flags": [],
    "fee_per_1000_usd_certain": 4.5,
    "fee_per_1000_usd_if_cashback_paid": null,
    "signup_link": null,
    "summary": "Observed on public pages. Direct discount ceiling is the documented 10%.",
    "note": "Listed for fee comparison. No extra benefit beyond the documented 10% ceiling was verified, and current activity was not rechecked."
  },
  {
    "code": "SAVE08",
    "group": "other",
    "status": "observed_on_public_pages",
    "evidence_level": "public_page_observation",
    "documented_direct_discount_percent_max": 10,
    "advertised_extra": "see_claim_flags",
    "claim_flags": [
      "percent_above_10"
    ],
    "fee_per_1000_usd_certain": 4.5,
    "fee_per_1000_usd_if_cashback_paid": null,
    "signup_link": null,
    "summary": "Observed on public pages. An advertised percentage above 10% cannot be a direct fee discount.",
    "note": "An advertised percentage above 10% cannot be a direct fee discount. Current activity was not rechecked."
  },
  {
    "code": "save20",
    "group": "other",
    "status": "observed_on_public_pages",
    "evidence_level": "public_page_observation",
    "documented_direct_discount_percent_max": 10,
    "advertised_extra": "cashback_if_paid",
    "claim_flags": [
      "cashback_if_paid",
      "percent_above_10"
    ],
    "fee_per_1000_usd_certain": 4.5,
    "fee_per_1000_usd_if_cashback_paid": null,
    "signup_link": null,
    "summary": "Observed on public pages. An advertised percentage above 10% cannot be a direct fee discount; any extra above 10% counts only if cashback is actually paid.",
    "note": "An advertised percentage above 10% cannot be a direct fee discount; any extra above 10% counts only if cashback is actually paid. Current activity was not rechecked."
  },
  {
    "code": "save50",
    "group": "other",
    "status": "observed_on_public_pages",
    "evidence_level": "public_page_observation",
    "documented_direct_discount_percent_max": 10,
    "advertised_extra": "see_claim_flags",
    "claim_flags": [
      "percent_above_10"
    ],
    "fee_per_1000_usd_certain": 4.5,
    "fee_per_1000_usd_if_cashback_paid": null,
    "signup_link": null,
    "summary": "Observed on public pages. An advertised percentage above 10% cannot be a direct fee discount.",
    "note": "An advertised percentage above 10% cannot be a direct fee discount. Current activity was not rechecked."
  },
  {
    "code": "Welcomes",
    "group": "other",
    "status": "observed_on_public_pages",
    "evidence_level": "public_page_observation",
    "documented_direct_discount_percent_max": 10,
    "advertised_extra": "none_verified",
    "claim_flags": [],
    "fee_per_1000_usd_certain": 4.5,
    "fee_per_1000_usd_if_cashback_paid": null,
    "signup_link": null,
    "summary": "Observed on public pages. Direct discount ceiling is the documented 10%.",
    "note": "Listed for fee comparison. No extra benefit beyond the documented 10% ceiling was verified, and current activity was not rechecked."
  },
  {
    "code": "10feesreduction2026",
    "group": "other",
    "status": "observed_on_public_pages",
    "evidence_level": "public_page_observation",
    "documented_direct_discount_percent_max": 10,
    "advertised_extra": "cashback_if_paid",
    "claim_flags": [
      "cashback_if_paid"
    ],
    "fee_per_1000_usd_certain": 4.5,
    "fee_per_1000_usd_if_cashback_paid": null,
    "signup_link": null,
    "summary": "Observed on public pages. Any extra above 10% counts only if cashback is actually paid.",
    "note": "Any extra above 10% counts only if cashback is actually paid. Current activity was not rechecked."
  },
  {
    "code": "Silverfire437",
    "group": "other",
    "status": "observed_on_public_pages",
    "evidence_level": "public_page_observation",
    "documented_direct_discount_percent_max": 10,
    "advertised_extra": "none_verified",
    "claim_flags": [],
    "fee_per_1000_usd_certain": 4.5,
    "fee_per_1000_usd_if_cashback_paid": null,
    "signup_link": null,
    "summary": "Observed on public pages. Direct discount ceiling is the documented 10%.",
    "note": "Listed for fee comparison. No extra benefit beyond the documented 10% ceiling was verified, and current activity was not rechecked."
  },
  {
    "code": "asish",
    "group": "other",
    "status": "observed_on_public_pages",
    "evidence_level": "public_page_observation",
    "documented_direct_discount_percent_max": 10,
    "advertised_extra": "none_verified",
    "claim_flags": [],
    "fee_per_1000_usd_certain": 4.5,
    "fee_per_1000_usd_if_cashback_paid": null,
    "signup_link": null,
    "summary": "Observed on public pages. Direct discount ceiling is the documented 10%.",
    "note": "Listed for fee comparison. No extra benefit beyond the documented 10% ceiling was verified, and current activity was not rechecked."
  },
  {
    "code": "usemycode",
    "group": "other",
    "status": "observed_on_public_pages",
    "evidence_level": "public_page_observation",
    "documented_direct_discount_percent_max": 10,
    "advertised_extra": "none_verified",
    "claim_flags": [],
    "fee_per_1000_usd_certain": 4.5,
    "fee_per_1000_usd_if_cashback_paid": null,
    "signup_link": null,
    "summary": "Observed on public pages. Direct discount ceiling is the documented 10%.",
    "note": "Listed for fee comparison. No extra benefit beyond the documented 10% ceiling was verified, and current activity was not rechecked."
  },
  {
    "code": "maxama",
    "group": "other",
    "status": "observed_on_public_pages",
    "evidence_level": "public_page_observation",
    "documented_direct_discount_percent_max": 10,
    "advertised_extra": "see_claim_flags",
    "claim_flags": [
      "lifetime_claim"
    ],
    "fee_per_1000_usd_certain": 4.5,
    "fee_per_1000_usd_if_cashback_paid": null,
    "signup_link": null,
    "summary": "Observed on public pages. Lifetime wording is not a documented guarantee.",
    "note": "Lifetime wording is not a documented guarantee. Current activity was not rechecked."
  },
  {
    "code": "BUY100",
    "group": "other",
    "status": "observed_on_public_pages",
    "evidence_level": "public_page_observation",
    "documented_direct_discount_percent_max": 10,
    "advertised_extra": "none_verified",
    "claim_flags": [],
    "fee_per_1000_usd_certain": 4.5,
    "fee_per_1000_usd_if_cashback_paid": null,
    "signup_link": null,
    "summary": "Observed on public pages. Direct discount ceiling is the documented 10%.",
    "note": "Listed for fee comparison. No extra benefit beyond the documented 10% ceiling was verified, and current activity was not rechecked."
  },
  {
    "code": "CASHBACK100",
    "group": "other",
    "status": "observed_on_public_pages",
    "evidence_level": "public_page_observation",
    "documented_direct_discount_percent_max": 10,
    "advertised_extra": "cashback_if_paid",
    "claim_flags": [
      "cashback_if_paid"
    ],
    "fee_per_1000_usd_certain": 4.5,
    "fee_per_1000_usd_if_cashback_paid": null,
    "signup_link": null,
    "summary": "Observed on public pages. Any extra above 10% counts only if cashback is actually paid.",
    "note": "Any extra above 10% counts only if cashback is actually paid. Current activity was not rechecked."
  },
  {
    "code": "save2026",
    "group": "other",
    "status": "observed_on_public_pages",
    "evidence_level": "public_page_observation",
    "documented_direct_discount_percent_max": 10,
    "advertised_extra": "none_verified",
    "claim_flags": [],
    "fee_per_1000_usd_certain": 4.5,
    "fee_per_1000_usd_if_cashback_paid": null,
    "signup_link": null,
    "summary": "Observed on public pages. Direct discount ceiling is the documented 10%.",
    "note": "Listed for fee comparison. No extra benefit beyond the documented 10% ceiling was verified, and current activity was not rechecked."
  },
  {
    "code": "CuteCoolFly",
    "group": "other",
    "status": "observed_on_public_pages",
    "evidence_level": "public_page_observation",
    "documented_direct_discount_percent_max": 10,
    "advertised_extra": "none_verified",
    "claim_flags": [],
    "fee_per_1000_usd_certain": 4.5,
    "fee_per_1000_usd_if_cashback_paid": null,
    "signup_link": null,
    "summary": "Observed on public pages. Direct discount ceiling is the documented 10%.",
    "note": "Listed for fee comparison. No extra benefit beyond the documented 10% ceiling was verified, and current activity was not rechecked."
  },
  {
    "code": "DearGrimSwan",
    "group": "other",
    "status": "observed_on_public_pages",
    "evidence_level": "public_page_observation",
    "documented_direct_discount_percent_max": 10,
    "advertised_extra": "none_verified",
    "claim_flags": [],
    "fee_per_1000_usd_certain": 4.5,
    "fee_per_1000_usd_if_cashback_paid": null,
    "signup_link": null,
    "summary": "Observed on public pages. Direct discount ceiling is the documented 10%.",
    "note": "Listed for fee comparison. No extra benefit beyond the documented 10% ceiling was verified, and current activity was not rechecked."
  },
  {
    "code": "GET10",
    "group": "other",
    "status": "observed_on_public_pages",
    "evidence_level": "public_page_observation",
    "documented_direct_discount_percent_max": 10,
    "advertised_extra": "none_verified",
    "claim_flags": [],
    "fee_per_1000_usd_certain": 4.5,
    "fee_per_1000_usd_if_cashback_paid": null,
    "signup_link": null,
    "summary": "Observed on public pages. Direct discount ceiling is the documented 10%.",
    "note": "Listed for fee comparison. No extra benefit beyond the documented 10% ceiling was verified, and current activity was not rechecked."
  },
  {
    "code": "USA10",
    "group": "other",
    "status": "observed_on_public_pages",
    "evidence_level": "public_page_observation",
    "documented_direct_discount_percent_max": 10,
    "advertised_extra": "none_verified",
    "claim_flags": [],
    "fee_per_1000_usd_certain": 4.5,
    "fee_per_1000_usd_if_cashback_paid": null,
    "signup_link": null,
    "summary": "Observed on public pages. Direct discount ceiling is the documented 10%.",
    "note": "Listed for fee comparison. No extra benefit beyond the documented 10% ceiling was verified, and current activity was not rechecked."
  },
  {
    "code": "EXCLUSIVE100",
    "group": "other",
    "status": "observed_on_public_pages",
    "evidence_level": "public_page_observation",
    "documented_direct_discount_percent_max": 10,
    "advertised_extra": "none_verified",
    "claim_flags": [],
    "fee_per_1000_usd_certain": 4.5,
    "fee_per_1000_usd_if_cashback_paid": null,
    "signup_link": null,
    "summary": "Observed on public pages. Direct discount ceiling is the documented 10%.",
    "note": "Listed for fee comparison. No extra benefit beyond the documented 10% ceiling was verified, and current activity was not rechecked."
  },
  {
    "code": "FomTrendings",
    "group": "other",
    "status": "observed_on_public_pages",
    "evidence_level": "public_page_observation",
    "documented_direct_discount_percent_max": 10,
    "advertised_extra": "none_verified",
    "claim_flags": [],
    "fee_per_1000_usd_certain": 4.5,
    "fee_per_1000_usd_if_cashback_paid": null,
    "signup_link": null,
    "summary": "Observed on public pages. Direct discount ceiling is the documented 10%.",
    "note": "Listed for fee comparison. No extra benefit beyond the documented 10% ceiling was verified, and current activity was not rechecked."
  },
  {
    "code": "GET10OFF",
    "group": "other",
    "status": "observed_on_public_pages",
    "evidence_level": "public_page_observation",
    "documented_direct_discount_percent_max": 10,
    "advertised_extra": "none_verified",
    "claim_flags": [],
    "fee_per_1000_usd_certain": 4.5,
    "fee_per_1000_usd_if_cashback_paid": null,
    "signup_link": null,
    "summary": "Observed on public pages. Direct discount ceiling is the documented 10%.",
    "note": "Listed for fee comparison. No extra benefit beyond the documented 10% ceiling was verified, and current activity was not rechecked."
  },
  {
    "code": "GIFT100",
    "group": "other",
    "status": "observed_on_public_pages",
    "evidence_level": "public_page_observation",
    "documented_direct_discount_percent_max": 10,
    "advertised_extra": "none_verified",
    "claim_flags": [],
    "fee_per_1000_usd_certain": 4.5,
    "fee_per_1000_usd_if_cashback_paid": null,
    "signup_link": null,
    "summary": "Observed on public pages. Direct discount ceiling is the documented 10%.",
    "note": "Listed for fee comparison. No extra benefit beyond the documented 10% ceiling was verified, and current activity was not rechecked."
  },
  {
    "code": "DailyWiseKite",
    "group": "other",
    "status": "observed_on_public_pages",
    "evidence_level": "public_page_observation",
    "documented_direct_discount_percent_max": 10,
    "advertised_extra": "none_verified",
    "claim_flags": [],
    "fee_per_1000_usd_certain": 4.5,
    "fee_per_1000_usd_if_cashback_paid": null,
    "signup_link": null,
    "summary": "Observed on public pages. Direct discount ceiling is the documented 10%.",
    "note": "Listed for fee comparison. No extra benefit beyond the documented 10% ceiling was verified, and current activity was not rechecked."
  },
  {
    "code": "invest20",
    "group": "other",
    "status": "observed_on_public_pages",
    "evidence_level": "public_page_observation",
    "documented_direct_discount_percent_max": 10,
    "advertised_extra": "none_verified",
    "claim_flags": [],
    "fee_per_1000_usd_certain": 4.5,
    "fee_per_1000_usd_if_cashback_paid": null,
    "signup_link": null,
    "summary": "Observed on public pages. Direct discount ceiling is the documented 10%.",
    "note": "Listed for fee comparison. No extra benefit beyond the documented 10% ceiling was verified, and current activity was not rechecked."
  },
  {
    "code": "invest50",
    "group": "other",
    "status": "observed_on_public_pages",
    "evidence_level": "public_page_observation",
    "documented_direct_discount_percent_max": 10,
    "advertised_extra": "none_verified",
    "claim_flags": [],
    "fee_per_1000_usd_certain": 4.5,
    "fee_per_1000_usd_if_cashback_paid": null,
    "signup_link": null,
    "summary": "Observed on public pages. Direct discount ceiling is the documented 10%.",
    "note": "Listed for fee comparison. No extra benefit beyond the documented 10% ceiling was verified, and current activity was not rechecked."
  },
  {
    "code": "lzymny",
    "group": "other",
    "status": "observed_on_public_pages",
    "evidence_level": "public_page_observation",
    "documented_direct_discount_percent_max": 10,
    "advertised_extra": "none_verified",
    "claim_flags": [],
    "fee_per_1000_usd_certain": 4.5,
    "fee_per_1000_usd_if_cashback_paid": null,
    "signup_link": null,
    "summary": "Observed on public pages. Direct discount ceiling is the documented 10%.",
    "note": "Listed for fee comparison. No extra benefit beyond the documented 10% ceiling was verified, and current activity was not rechecked."
  },
  {
    "code": "OFF80",
    "group": "other",
    "status": "observed_on_public_pages",
    "evidence_level": "public_page_observation",
    "documented_direct_discount_percent_max": 10,
    "advertised_extra": "see_claim_flags",
    "claim_flags": [
      "percent_above_10"
    ],
    "fee_per_1000_usd_certain": 4.5,
    "fee_per_1000_usd_if_cashback_paid": null,
    "signup_link": null,
    "summary": "Observed on public pages. An advertised percentage above 10% cannot be a direct fee discount.",
    "note": "An advertised percentage above 10% cannot be a direct fee discount. Current activity was not rechecked."
  },
  {
    "code": "OFF95",
    "group": "other",
    "status": "observed_on_public_pages",
    "evidence_level": "public_page_observation",
    "documented_direct_discount_percent_max": 10,
    "advertised_extra": "cashback_if_paid",
    "claim_flags": [
      "cashback_if_paid",
      "percent_above_10"
    ],
    "fee_per_1000_usd_certain": 4.5,
    "fee_per_1000_usd_if_cashback_paid": null,
    "signup_link": null,
    "summary": "Observed on public pages. An advertised percentage above 10% cannot be a direct fee discount; any extra above 10% counts only if cashback is actually paid.",
    "note": "An advertised percentage above 10% cannot be a direct fee discount; any extra above 10% counts only if cashback is actually paid. Current activity was not rechecked."
  },
  {
    "code": "quasirich",
    "group": "other",
    "status": "observed_on_public_pages",
    "evidence_level": "public_page_observation",
    "documented_direct_discount_percent_max": 10,
    "advertised_extra": "none_verified",
    "claim_flags": [],
    "fee_per_1000_usd_certain": 4.5,
    "fee_per_1000_usd_if_cashback_paid": null,
    "signup_link": null,
    "summary": "Observed on public pages. Direct discount ceiling is the documented 10%.",
    "note": "Listed for fee comparison. No extra benefit beyond the documented 10% ceiling was verified, and current activity was not rechecked."
  },
  {
    "code": "Rebate10",
    "group": "other",
    "status": "observed_on_public_pages",
    "evidence_level": "public_page_observation",
    "documented_direct_discount_percent_max": 10,
    "advertised_extra": "cashback_if_paid",
    "claim_flags": [
      "cashback_if_paid"
    ],
    "fee_per_1000_usd_certain": 4.5,
    "fee_per_1000_usd_if_cashback_paid": null,
    "signup_link": null,
    "summary": "Observed on public pages. Any extra above 10% counts only if cashback is actually paid.",
    "note": "Any extra above 10% counts only if cashback is actually paid. Current activity was not rechecked."
  },
  {
    "code": "SAVE60",
    "group": "other",
    "status": "observed_on_public_pages",
    "evidence_level": "public_page_observation",
    "documented_direct_discount_percent_max": 10,
    "advertised_extra": "cashback_if_paid",
    "claim_flags": [
      "cashback_if_paid",
      "percent_above_10"
    ],
    "fee_per_1000_usd_certain": 4.5,
    "fee_per_1000_usd_if_cashback_paid": null,
    "signup_link": null,
    "summary": "Observed on public pages. An advertised percentage above 10% cannot be a direct fee discount; any extra above 10% counts only if cashback is actually paid.",
    "note": "An advertised percentage above 10% cannot be a direct fee discount; any extra above 10% counts only if cashback is actually paid. Current activity was not rechecked."
  }
];
