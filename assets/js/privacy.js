/**
 * COUNTER AUDIT — privacy request validation + guards.
 *
 * A dedicated, minimal channel for data-protection requests (access, correction,
 * deletion, question). It is deliberately SEPARATE from the qualification intake:
 * it collects only a name, a reply email and/or phone, and the request text.
 *
 * Shared client/server contract. `api/privacy.php` mirrors these rules and is
 * authoritative. Pinned by tests/unit/privacy.test.mjs.
 *
 * Privacy invariants enforced here:
 *  - no SIN/NAS, tax account number, bank detail, password or document;
 *  - free text is scanned and rejected if it looks like such data;
 *  - at least one reply channel (email or phone) is required;
 *  - consent is explicit.
 */

import { MIN_FORM_MS, containsProhibitedData, isBlank } from './validate.js';

export { MIN_FORM_MS };

export const PRIVACY_MAX_REQUEST = 2000;
export const PRIVACY_MAX_NAME = 120;

/** Fields accepted from a privacy request; everything else is stripped. */
export const PRIVACY_ALLOWED_FIELDS = [
  'privacy_name',
  'privacy_email',
  'privacy_phone',
  'privacy_request',
  'consent',
  'website',
  'form_elapsed_ms',
  'locale',
];

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_DIGITS = (v) => String(v).replace(/\D/g, '');

/** Validate one field. Returns an error key string or null. */
export function validatePrivacyField(name, value) {
  switch (name) {
    case 'privacy_name': {
      if (isBlank(value)) return 'errors.required';
      return String(value).length > PRIVACY_MAX_NAME ? 'errors.too_long' : null;
    }
    case 'privacy_email': {
      if (isBlank(value)) return null;
      const v = String(value).trim();
      if (v.length > 254) return 'errors.too_long';
      return EMAIL_RE.test(v) ? null : 'errors.email';
    }
    case 'privacy_phone': {
      if (isBlank(value)) return null;
      const digits = PHONE_DIGITS(value);
      return (digits.length >= 10 && digits.length <= 15) ? null : 'errors.phone';
    }
    case 'privacy_request': {
      if (isBlank(value)) return 'errors.required';
      const v = String(value);
      if (v.length > PRIVACY_MAX_REQUEST) return 'errors.too_long';
      if (containsProhibitedData(v)) return 'errors.prohibited';
      return null;
    }
    case 'consent':
      return value === true ? null : 'errors.consent';
    case 'website':
      return isBlank(value) ? null : 'errors.honeypot';
    case 'form_elapsed_ms': {
      const n = Number(value);
      if (!Number.isFinite(n) || n < MIN_FORM_MS) return 'errors.too_fast';
      return null;
    }
    default:
      return null;
  }
}

/**
 * Full privacy payload validation (authoritative server-side check).
 * @returns {{ ok:boolean, errors:object, clean:object }}
 */
export function validatePrivacyPayload(answers = {}) {
  const a = answers || {};
  const errors = {};

  for (const field of ['privacy_name', 'privacy_email', 'privacy_phone', 'privacy_request', 'consent']) {
    const err = validatePrivacyField(field, a[field]);
    if (err) errors[field] = err;
  }

  // A reply channel is mandatory.
  if (isBlank(a.privacy_email) && isBlank(a.privacy_phone)) {
    errors.privacy_email = 'errors.no_contact';
    errors.privacy_phone = 'errors.no_contact';
  }

  const hp = validatePrivacyField('website', a.website);
  if (hp) errors.website = hp;
  const ft = validatePrivacyField('form_elapsed_ms', a.form_elapsed_ms);
  if (ft) errors.form_elapsed_ms = ft;

  if (a.locale !== undefined && !['fr', 'en'].includes(a.locale)) errors.locale = 'errors.invalid_option';

  const clean = {};
  for (const key of PRIVACY_ALLOWED_FIELDS) {
    if (a[key] !== undefined) clean[key] = a[key];
  }

  return { ok: Object.keys(errors).length === 0, errors, clean };
}
