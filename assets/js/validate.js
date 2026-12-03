/**
 * COUNTER AUDIT — validation + privacy guards.
 *
 * Shared client/server contract. The browser uses it for step validation and
 * the PHP endpoint mirrors these rules (server-side is authoritative).
 * Pinned by tests/unit/validate.test.mjs.
 *
 * Privacy invariants enforced here:
 *  - the wizard NEVER collects SIN/NAS, tax account numbers, bank details,
 *    passwords, card numbers or document uploads;
 *  - free-text fields are scanned and rejected if they look like such data;
 *  - contact details are collected only in the final step.
 */

import {
  AGENCIES, NOTICE_TYPES, AMOUNT_BASIS, AMOUNT_BRACKETS, ENFORCEMENT_LEVELS,
  DEADLINES, COURT_FILED, RECORDS, ENTITY_TYPES, CONTACT_CHANNELS,
} from './qualify.js';

export const MIN_FORM_MS = 3000;
export const MAX_MESSAGE = 1000;

/** Fields that must never appear anywhere in the wizard. */
export const FORBIDDEN_FIELDS = [
  'sin', 'nas', 'social_insurance', 'social_insurance_number',
  'account_number', 'tax_account_number', 'business_number', 'bn',
  'bank_account', 'transit', 'institution', 'iban', 'swift',
  'password', 'passcode', 'card_number', 'credit_card', 'cvv', 'cvc',
  'document_upload', 'file', 'attachment', 'dob', 'birthdate', 'birthdate_ssn',
];

export const STEPS = [
  { id: 'agency', fields: ['agency'], required: ['agency'] },
  { id: 'notice', fields: ['notice_type', 'amount_basis'], required: ['notice_type', 'amount_basis'] },
  { id: 'amount', fields: ['amount_bracket'], required: ['amount_bracket'] },
  { id: 'enforcement', fields: ['enforcement'], required: ['enforcement'] },
  { id: 'deadline', fields: ['deadline'], required: ['deadline'] },
  { id: 'court', fields: ['court_filed'], required: ['court_filed'] },
  { id: 'records', fields: ['records_available'], required: ['records_available'] },
  { id: 'entity', fields: ['entity_type'], required: ['entity_type'] },
  { id: 'channel', fields: ['contact_channel'], required: ['contact_channel'] },
  { id: 'contact', fields: ['contact_name', 'contact_email', 'contact_phone', 'message', 'consent'], required: ['contact_name', 'consent'] },
];

const ENUMS = {
  agency: AGENCIES,
  notice_type: NOTICE_TYPES,
  amount_basis: AMOUNT_BASIS,
  amount_bracket: AMOUNT_BRACKETS,
  deadline: DEADLINES,
  court_filed: COURT_FILED,
  records_available: RECORDS,
  entity_type: ENTITY_TYPES,
  contact_channel: CONTACT_CHANNELS,
};

/** Keys accepted from a request; anything else is stripped, never trusted. */
export const ALLOWED_FIELDS = [
  ...new Set(STEPS.flatMap((s) => s.fields)),
  'website', 'form_elapsed_ms', 'locale',
];

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_DIGITS = (v) => String(v).replace(/\D/g, '');
const SIN_RE = /\b\d{3}[-\s.]?\d{3}[-\s.]?\d{3}\b/;
const LONG_DIGITS_RE = /\b\d{7,}\b/;

export function isBlank(value) {
  if (value === null || value === undefined) return true;
  if (typeof value === 'string') return value.trim() === '';
  if (Array.isArray(value)) return value.length === 0;
  return false;
}

/** True when text carries something we must never store (SIN-like, long digit runs). */
export function containsProhibitedData(text) {
  if (typeof text !== 'string' || text === '') return false;
  return SIN_RE.test(text) || LONG_DIGITS_RE.test(text);
}

function enumError(name, value) {
  const allowed = ENUMS[name];
  return !allowed || !allowed.includes(value);
}

/** Validate a single field. Returns an error key string or null. */
export function validateField(name, value, answers = {}) {
  switch (name) {
    case 'consent':
      return value === true ? null : 'errors.consent';
    case 'website':
      return isBlank(value) ? null : 'errors.honeypot';
    case 'form_elapsed_ms': {
      const n = Number(value);
      if (!Number.isFinite(n) || n < MIN_FORM_MS) return 'errors.too_fast';
      return null;
    }
    case 'contact_name':
      return isBlank(value) ? 'errors.required' : (String(value).length > 120 ? 'errors.too_long' : null);
    case 'contact_email': {
      if (isBlank(value)) return null; // optional; channel check handles presence
      const v = String(value).trim();
      if (v.length > 254) return 'errors.too_long';
      return EMAIL_RE.test(v) ? null : 'errors.email';
    }
    case 'contact_phone': {
      if (isBlank(value)) return null;
      const digits = PHONE_DIGITS(value);
      return (digits.length >= 10 && digits.length <= 15) ? null : 'errors.phone';
    }
    case 'message': {
      if (isBlank(value)) return null;
      const v = String(value);
      if (v.length > MAX_MESSAGE) return 'errors.too_long';
      if (containsProhibitedData(v)) return 'errors.prohibited';
      return null;
    }
    case 'enforcement': {
      if (isBlank(value)) return 'errors.required';
      if (!Array.isArray(value)) return 'errors.invalid_option';
      if (value.length === 0) return 'errors.required';
      for (const v of value) if (!ENFORCEMENT_LEVELS.includes(v)) return 'errors.invalid_option';
      return null;
    }
    default: {
      if (ENUMS[name]) {
        if (isBlank(value)) return 'errors.required';
        return enumError(name, value) ? 'errors.invalid_option' : null;
      }
      return null;
    }
  }
}

/** Validate one wizard step. Returns { ok, errors }. */
export function validateStep(stepId, answers = {}) {
  const step = STEPS.find((s) => s.id === stepId);
  const errors = {};
  if (!step) return { ok: false, errors: { _step: 'errors.generic' } };
  for (const field of step.fields) {
    const err = validateField(field, answers[field], answers);
    if (err) errors[field] = err;
  }
  return { ok: Object.keys(errors).length === 0, errors };
}

/** Full payload validation (the authoritative server-side check). */
export function validatePayload(answers = {}) {
  const a = answers || {};
  const errors = {};

  for (const step of STEPS) {
    for (const field of step.fields) {
      const err = validateField(field, a[field], a);
      if (err && !errors[field]) errors[field] = err;
    }
  }

  // Contact channel must have its matching detail.
  const channel = a.contact_channel;
  if (channel === 'email' && isBlank(a.contact_email)) errors.contact_email = 'errors.required';
  if (channel === 'phone' && isBlank(a.contact_phone)) errors.contact_phone = 'errors.required';
  if (channel === 'both' && isBlank(a.contact_email) && isBlank(a.contact_phone)) {
    errors.contact_email = 'errors.required';
    errors.contact_phone = 'errors.required';
  }

  // Anti-bot.
  const hp = validateField('website', a.website);
  if (hp) errors.website = hp;
  const ft = validateField('form_elapsed_ms', a.form_elapsed_ms);
  if (ft) errors.form_elapsed_ms = ft;

  if (a.locale !== undefined && !['fr', 'en'].includes(a.locale)) errors.locale = 'errors.invalid_option';

  // Strip anything not explicitly allowed.
  const clean = {};
  for (const key of ALLOWED_FIELDS) {
    if (a[key] !== undefined) clean[key] = a[key];
  }
  if (clean.enforcement && !Array.isArray(clean.enforcement)) clean.enforcement = [clean.enforcement];

  return { ok: Object.keys(errors).length === 0, errors, clean };
}
