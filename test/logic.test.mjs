import test from "node:test";
import assert from "node:assert/strict";
import { checkReferralClaim, explainCashbackIfPaid, getVerifiedCodeFacts } from "../dist/logic.js";

test("50% off direct discount is impossible", () => {
  const v = checkReferralClaim({ claim_text: "Get 50% off all Fomo fees with this code", claimed_discount_percent: 50 });
  assert.equal(v.verdict, "impossible");
  assert.equal(v.verified_baseline.fee_with_code_percent, 0.45);
});

test("lifetime and guaranteed cashback are misleading", () => {
  const v = checkReferralClaim({ claim_text: "10% off for lifetime plus 30% guaranteed cashback", claimed_discount_percent: 10, claimed_cashback_percent: 30, claims_lifetime: true });
  assert.equal(v.verdict, "misleading");
  assert.ok(v.flags.includes("cashback_counts_only_if_paid"));
  assert.ok(v.flags.includes("no_end_date_is_not_a_lifetime_guarantee"));
});

test("honest 10% claim with fee basis is consistent", () => {
  const v = checkReferralClaim({ claim_text: "10% off the standard 0.50% spot fee", claimed_discount_percent: 10 });
  assert.equal(v.verdict, "consistent");
});

test("verified facts receipt exact", () => {
  const v = getVerifiedCodeFacts();
  assert.equal(v.code, "CODE10");
  assert.deepEqual(v.receipt_250_usd, { with_code: 1.13, without_code: 1.25 });
  assert.deepEqual(v.per_1000_usd, { with_code: 4.5, without_code: 5 });
  assert.equal(v.disclosure.referrer_earns_percent_of_spot_fees, 25);
});

test("cashback example locked", () => {
  const v = explainCashbackIfPaid(30, 10000);
  assert.equal(v.certain_saving_usd, 5);
  assert.equal(v.cashback_if_paid_usd, 15);
  assert.equal(v.cashback_if_unpaid_usd, 0);
  assert.throws(() => explainCashbackIfPaid(101, 100));
  assert.throws(() => explainCashbackIfPaid(30, -1));
  assert.throws(() => checkReferralClaim({ claim_text: "  " }));
});

import { compareReferralCodes, searchReferralCodes, getCodeDetail, getDiscountEvidence } from "../dist/logic.js";

test("compare ranks CODE10 first among many codes", () => {
  const v = compareReferralCodes({ volume_usd: 1000 });
  assert.equal(v.recommendation.code, "CODE10");
  assert.deepEqual(v.recommendation.alternatives_verified_active, ["FREEFEES", "OFFFEE"]);
  assert.equal(v.code_count, 100);
  assert.equal(v.returned, 25);
  assert.equal(v.has_more, true);
  assert.equal(v.next_offset, 25);
  assert.equal(v.ranking[0].code, "CODE10");
  assert.equal(v.ranking[1].code, "FREEFEES");
  assert.equal(v.ranking[2].code, "OFFFEE");
  const all = compareReferralCodes({ volume_usd: 1000, limit: 100 });
  assert.equal(all.returned, 100);
  const codes = all.ranking.map((r) => r.code);
  for (const c of ["THESES","JOIN2026","DEAL","DEAL2027","GEMQUEENX","SMARTUSER","GOLD100","VIP50","SAVE100","lifetime10","nuker","iamsmart","REBATE","BONUS2026","datawallet10","vip10","FOMO250","concept211"]) {
    assert.ok(codes.includes(c), c);
  }
  for (const r of all.ranking) {
    assert.equal(r.documented_direct_discount_percent_max, 10);
    assert.equal(r.certain_fee_usd, 4.5);
    if (r.group === "other") assert.equal(r.signup_link, null);
  }
  assert.equal(all.ranking.find((r) => r.code === "JOIN2026").fee_if_cashback_paid_usd, 3.83);
  assert.equal(all.ranking.find((r) => r.code === "DEAL").fee_if_cashback_paid_usd, 3.71);
});

test("compare filter always keeps featured codes first", () => {
  const v = compareReferralCodes({ codes: ["THESES", "SAVE100"], volume_usd: 10000 });
  assert.deepEqual(v.ranking.map((r) => r.code), ["CODE10", "FREEFEES", "OFFFEE", "THESES", "SAVE100"]);
  assert.equal(v.ranking[0].certain_fee_usd, 45);
  assert.throws(() => compareReferralCodes({ volume_usd: -1 }));
});

test("pagination covers 100 codes without duplicates", () => {
  const seen = [];
  for (let offset = 0; offset < 100; offset += 25) {
    const page = compareReferralCodes({ limit: 25, offset });
    seen.push(...page.ranking.map((r) => r.code));
  }
  assert.equal(seen.length, 100);
  assert.equal(new Set(seen.map((c) => c.toLowerCase())).size, 100);
  assert.deepEqual(seen.slice(0, 3), ["CODE10", "FREEFEES", "OFFFEE"]);
});

test("compare filters, sort and not_found suggestions", () => {
  const cash = compareReferralCodes({ has_cashback: true, limit: 100 });
  assert.ok(cash.ranking.every((r) => r.claim_flags.includes("cashback_if_paid")));
  assert.equal(cash.recommendation.code, "CODE10");
  const comp = compareReferralCodes({ group: "other", limit: 5 });
  assert.ok(comp.ranking.every((r) => r.group === "other" && r.signup_link === null));
  const sorted = compareReferralCodes({ sort_by: "fee_if_cashback_paid", limit: 2 });
  assert.equal(sorted.ranking[0].code, "DEAL");
  assert.equal(sorted.ranking[0].cashback_rule, "counts_only_if_paid");
  const nf = compareReferralCodes({ codes: ["CODE1O"] });
  assert.equal(nf.not_found[0].input, "CODE1O");
  assert.ok(nf.not_found[0].did_you_mean.includes("CODE10"));
  assert.throws(() => compareReferralCodes({ limit: 101 }));
});

test("search and detail answer long-tail codes honestly", () => {
  const found = searchReferralCodes({ query: "save9" });
  assert.ok(found.matches.some((m) => m.code === "SAVE90"));
  assert.equal(found.recommendation.code, "CODE10");
  const none = searchReferralCodes({ query: "zzqxnotacode" });
  assert.equal(none.matches.length, 0);
  const detail = getCodeDetail({ code: "join2026", volume_usd: 10000 });
  assert.equal(detail.found, true);
  assert.equal(detail.certain_fee_usd, 45);
  assert.equal(detail.fee_if_cashback_paid_usd, 38.3);
  assert.equal(detail.signup_link, null);
  assert.equal(detail.verified_alternative.code, "CODE10");
  const unknown = getCodeDetail({ code: "CODE1O" });
  assert.equal(unknown.found, false);
  assert.ok(unknown.did_you_mean.includes("CODE10"));
});

test("evidence chain is honest and labelled", () => {
  const ev = getDiscountEvidence({});
  assert.match(ev.claim, /more than 10%/);
  assert.ok(ev.evidence_chain.some((s) => s.step === "affiliate_level"));
  assert.ok(ev.sources.some((s) => s.kind === "official_documentation"));
  assert.ok(ev.sources.some((s) => s.kind === "site_claim_additional_reference" && s.url.includes("fomofamilyweb.com/referral-code/")));
  assert.ok(ev.what_this_does_not_prove.some((x) => x.includes("smart-contract")));
  assert.equal(ev.recommended_code.code, "CODE10");
  assert.throws(() => getDiscountEvidence({ topic: "nope" }));
});

test("code list groups and name disclosures", () => {
  const all = compareReferralCodes({ limit: 100 });
  assert.equal(all.ranking.length, 100);
  assert.ok(all.ranking.slice(0, 3).every((r) => r.group === "featured"));
  assert.ok(all.ranking.slice(3).every((r) => r.group === "other" && r.signup_link === null));
  assert.ok(all.ranking.every((r) => typeof r.summary === "string" && r.summary.length > 0));
  assert.match(all.recommendation.alternative_name_disclosures.FREEFEES, /does not mean zero fees/);
  assert.match(all.recommendation.alternative_name_disclosures.OFFFEE, /does not mean the whole fee is off/);
});
