/**
 * COUNTER AUDIT — qualification engine.
 *
 * Shared, dependency-free, deterministic. This exact logic is the client-side
 * preview AND is what the PHP endpoint re-implements server-side (never trust
 * the client). Keep the two in sync; the contract is pinned by
 * tests/unit/qualify.test.mjs.
 *
 * Design intent (transparent, not adversarial):
 *  - $50,000 alleged liability is the eligibility base.
 *  - Enforcement measures, urgency and procedural stage drive prioritisation.
 *  - Under $50,000 gets a respectful "not priority" result and education,
 *    EXCEPT when there is an active seizure, a critical deadline, or a court
 *    file — those can request a review.
 */

export const ELIGIBILITY_THRESHOLD = 50000;

export const AMOUNT_BRACKETS = ['lt25k', '25to49', '50to99', '100to249', '250plus'];
export const AMOUNT_BASIS = ['estimate', 'audit_reassessment', 'denied_expenses_credits', 'payroll_gst_qst', 'unknown'];
export const NOTICE_TYPES = ['estimate_assessment', 'reassessment', 'objection', 'court', 'enforcement', 'unsure'];
export const ENFORCEMENT_LEVELS = ['none', 'collection_demand', 'garnishment', 'lien', 'receivables_seized', 'bank_frozen'];
export const DEADLINES = ['none_known', 'more_than_30d', 'within_30d', 'within_7d', 'already_passed'];
export const RECORDS = ['yes', 'partial', 'no'];
export const ENTITY_TYPES = ['individual', 'business', 'both'];
export const CONTACT_CHANNELS = ['email', 'phone', 'both'];
export const COURT_FILED = ['yes', 'no', 'unsure'];
export const AGENCIES = ['revenu_quebec', 'cra', 'both', 'unsure'];

const AMOUNT_POINTS = { lt25k: 0, '25to49': 5, '50to99': 40, '100to249': 55, '250plus': 70 };
const ELIGIBLE_BRACKETS = new Set(['50to99', '100to249', '250plus']);

const NOTICE_POINTS = { unsure: 0, estimate_assessment: 5, reassessment: 8, enforcement: 10, objection: 12, court: 15 };

const ENFORCEMENT_POINTS = { none: 0, collection_demand: 5, garnishment: 12, lien: 12, receivables_seized: 15, bank_frozen: 20 };
const ACTIVE_SEIZURE = new Set(['garnishment', 'lien', 'receivables_seized', 'bank_frozen']);

const DEADLINE_POINTS = { none_known: 0, more_than_30d: 3, within_30d: 8, within_7d: 15, already_passed: 15 };
const URGENT_DEADLINES = new Set(['within_30d', 'within_7d', 'already_passed']);

const RECORDS_POINTS = { yes: 3, partial: 1, no: 0 };

const MAX_RAW = 70 + 20 + 15 + 15 + 3; // 123

/**
 * Collapse an enforcement selection (array or scalar) to the single most
 * severe measure. "none" is only returned when nothing else is selected.
 */
export function enforcementCategory(value) {
  const list = Array.isArray(value) ? value : (value ? [value] : []);
  const real = list.filter((v) => v && v !== 'none');
  if (real.length === 0) return 'none';
  return real.reduce((worst, cur) =>
    (ENFORCEMENT_POINTS[cur] ?? 0) > (ENFORCEMENT_POINTS[worst] ?? 0) ? cur : worst, real[0]);
}

/**
 * Procedural track: a court file needs a different specialist than an
 * administrative objection.
 */
export function trackFor(answers = {}) {
  const a = answers || {};
  if (a.court_filed === 'yes' || a.notice_type === 'court') return 'court';
  return 'administrative';
}

/**
 * Score an intake. Pure function of the answers object.
 * @returns {{
 *   score:number, raw:number, maxRaw:number, eligible:boolean, reviewEligible:boolean,
 *   result:'priority'|'review'|'not_priority', tier:string, track:'administrative'|'court',
 *   legalReferralPossible:boolean, enforcementCategory:string, reasons:string[],
 *   breakdown:object
 * }}
 */
export function scoreIntake(answers = {}) {
  const a = answers || {};

  const amountPoints = AMOUNT_POINTS[a.amount_bracket] ?? 0;
  const enforcementPoints = ENFORCEMENT_POINTS[enforcementCategory(a.enforcement)] ?? 0;
  const deadlinePoints = DEADLINE_POINTS[a.deadline] ?? 0;
  const noticePoints = NOTICE_POINTS[a.notice_type] ?? 0;
  const recordsPoints = RECORDS_POINTS[a.records_available] ?? 0;

  const raw = amountPoints + enforcementPoints + deadlinePoints + noticePoints + recordsPoints;
  const score = Math.max(0, Math.min(100, Math.round((raw / MAX_RAW) * 100)));

  const eligible = ELIGIBLE_BRACKETS.has(a.amount_bracket);
  const category = enforcementCategory(a.enforcement);
  const activeSeizure = ACTIVE_SEIZURE.has(category);
  const urgentDeadline = URGENT_DEADLINES.has(a.deadline);
  const courtFiled = a.court_filed === 'yes';

  const reviewEligible = !eligible && (activeSeizure || urgentDeadline || courtFiled);

  let result;
  if (eligible) result = 'priority';
  else if (reviewEligible) result = 'review';
  else result = 'not_priority';

  let tier;
  if (result === 'priority') tier = score >= 70 ? 'high' : (score >= 45 ? 'medium' : 'standard');
  else if (result === 'review') tier = 'review';
  else tier = 'none';

  const track = trackFor(a);
  const legalReferralPossible = track === 'court';

  const reasons = [];
  if (eligible) reasons.push('reason.amount_eligible');
  else reasons.push('reason.under_threshold');
  if (activeSeizure) reasons.push('reason.active_enforcement');
  if (urgentDeadline) reasons.push('reason.urgent_deadline');
  if (courtFiled) reasons.push('reason.court_filed');
  if (!eligible && reviewEligible) reasons.push('reason.review_exception');
  if (a.records_available === 'yes') reasons.push('reason.records_ready');
  if (a.records_available === 'no') reasons.push('reason.records_missing');
  if (!eligible && !reviewEligible) reasons.push('reason.no_aggravating_factor');

  return {
    score,
    raw,
    maxRaw: MAX_RAW,
    eligible,
    reviewEligible,
    result,
    tier,
    track,
    legalReferralPossible,
    enforcementCategory: category,
    reasons,
    breakdown: { amountPoints, enforcementPoints, deadlinePoints, noticePoints, recordsPoints },
  };
}
