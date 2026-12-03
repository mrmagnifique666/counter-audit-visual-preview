/**
 * COUNTER AUDIT — intake wizard (vanilla ES modules).
 *
 * No framework, no analytics, no third-party scripts. Everything the browser
 * needs is in assets/js/{i18n,qualify,validate}.js, which are the SAME modules
 * the test suite exercises. The server re-validates and re-scores; the client
 * preview is for the user's benefit only.
 */

import { t, dict, LOCALES, DEFAULT_LOCALE, otherLocale } from './i18n.js';
import { scoreIntake } from './qualify.js';
import { STEPS, validateStep, validatePayload, MIN_FORM_MS } from './validate.js';
import { validatePrivacyPayload } from './privacy.js';

const CONFIG = Object.assign({ apiEndpoint: 'api/intake.php', privacyEndpoint: 'api/privacy.php', demoMode: false, offlineDemo: false }, window.COUNTER_AUDIT_CONFIG || {});
const STORAGE_KEY = 'counter_audit_intake_v1';
let privacyStartedAt = Date.now();

/* ------------------------------------------------------------------ state */

let answers = {};
let amountDraft = '';
let honeypot = '';
let stepIndex = 0;
let startedAt = Date.now();
let completed = false;
let hasRenderedStep = false;
let locale = (() => {
  try {
    const saved = localStorage.getItem('counter_audit_locale');
    if (LOCALES.includes(saved)) return saved;
  } catch (_) { /* storage may be blocked */ }
  return DEFAULT_LOCALE;
})();

/* --------------------------------------------------- field render config */

const STEP_FIELDS = {
  agency: [{ name: 'agency', type: 'radio', group: 'agency' }],
  notice: [
    { name: 'notice_type', type: 'radio', group: 'notice_type' },
    { name: 'amount_basis', type: 'radio', group: 'amount_basis' },
  ],
  amount: [{ name: 'amount_bracket', type: 'currency' }],
  enforcement: [{ name: 'enforcement', type: 'checkbox', group: 'enforcement' }],
  deadline: [{ name: 'deadline', type: 'radio', group: 'deadline' }],
  court: [{ name: 'court_filed', type: 'radio', group: 'court_filed' }],
  records: [{ name: 'records_available', type: 'radio', group: 'records_available' }],
  entity: [{ name: 'entity_type', type: 'radio', group: 'entity_type' }],
  channel: [{ name: 'contact_channel', type: 'radio', group: 'contact_channel' }],
  contact: [
    { name: 'contact_name', type: 'text' },
    { name: 'contact_email', type: 'email' },
    { name: 'contact_phone', type: 'tel' },
    { name: 'message', type: 'textarea' },
    { name: 'consent', type: 'consent' },
  ],
};

const el = (sel, root = document) => root.querySelector(sel);
const els = (sel, root = document) => Array.from(root.querySelectorAll(sel));
const tr = (key, vars) => t(locale, key, vars);

function amountToBracket(value) {
  if (String(value).trim() === '') return '';
  const amount = Number(value);
  if (!Number.isFinite(amount) || amount < 0) return '';
  if (amount < 25000) return 'lt25k';
  if (amount < 50000) return '25to49';
  if (amount < 100000) return '50to99';
  if (amount < 250000) return '100to249';
  return '250plus';
}

/** Resolve a raw (possibly nested) dictionary node, for option groups. */
function node(key) {
  const walk = (obj) => key.split('.').reduce((acc, part) => (acc && typeof acc === 'object' ? acc[part] : undefined), obj);
  return walk(dict[locale]) || walk(dict[DEFAULT_LOCALE]) || {};
}

function safeText(value) {
  return String(value == null ? '' : value).replace(/[&<>"']/g, (c) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  }[c]));
}

/* -------------------------------------------------------------- i18n DOM */

function applyI18n() {
  document.documentElement.lang = locale;
  document.title = tr('meta.title');
  const desc = el('meta[name="description"]');
  if (desc) desc.setAttribute('content', tr('meta.description'));

  els('[data-i18n]').forEach((node) => {
    const key = node.getAttribute('data-i18n');
    let vars;
    const rawVars = node.getAttribute('data-i18n-vars');
    if (rawVars) { try { vars = JSON.parse(rawVars); } catch (_) { vars = undefined; } }
    node.textContent = tr(key, vars);
  });
  els('[data-i18n-attr]').forEach((node) => {
    for (const pair of node.getAttribute('data-i18n-attr').split(',')) {
      const [attr, key] = pair.split(':').map((s) => s.trim());
      if (attr && key) node.setAttribute(attr, tr(key));
    }
  });
}

function setLocale(next) {
  if (!LOCALES.includes(next)) return;
  locale = next;
  try { localStorage.setItem('counter_audit_locale', next); } catch (_) { /* ignore */ }
  applyI18n();
  renderStep();               // field labels are locale-dependent
  if (completed) renderResult(lastResult);
  const langBtn = el('#lang-toggle');
  if (langBtn) langBtn.setAttribute('aria-label', tr('nav.lang'));
}

/* ------------------------------------------------------------ persistence */

function save() {
  if (CONFIG.offlineDemo) return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ answers, stepIndex, startedAt }));
  } catch (_) { /* storage may be blocked; the wizard still works */ }
}

function load() {
  if (CONFIG.offlineDemo) return null;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const data = JSON.parse(raw);
    if (!data || typeof data !== 'object') return null;
    return data;
  } catch (_) { return null; }
}

function clearSave() {
  try { localStorage.removeItem(STORAGE_KEY); } catch (_) { /* ignore */ }
}

/* -------------------------------------------------------------- rendering */

function updateProgress() {
  const total = STEPS.length;
  const current = Math.min(stepIndex + 1, total);
  const label = el('#progress-label');
  if (label) {
    label.textContent = tr('wizard.progress', { current, total });
    label.setAttribute('data-i18n-vars', JSON.stringify({ current, total }));
  }
  const track = el('#progress-track');
  if (track) { track.setAttribute('aria-valuenow', String(current)); track.setAttribute('aria-valuemax', String(total)); }
  const bar = el('#progress-bar');
  if (bar) bar.style.width = `${Math.round((current / total) * 100)}%`;
}

function errorNode(name, messageKey) {
  const id = `err-${name}`;
  return `<p class="error-msg" id="${id}" role="alert">${safeText(tr(messageKey))}</p>`;
}

function renderStep() {
  const host = el('#wizard-step');
  if (!host) return;
  const step = STEPS[stepIndex];
  const defs = STEP_FIELDS[step.id] || [];
  const parts = [];

  parts.push('<fieldset class="step-field" id="step-fieldset">');
  parts.push(`<legend id="step-legend" tabindex="-1">${safeText(tr(`wizard.steps.${step.id}.title`))}</legend>`);
  parts.push(`<p class="field-help">${safeText(tr(`wizard.steps.${step.id}.help`))}</p>`);

  for (const def of defs) {
    if (def.type === 'currency') {
      parts.push('<div class="field amount-entry">');
      parts.push(`<label for="${def.name}">${safeText(tr('wizard.fields.amount.label'))}</label>`);
      parts.push('<div class="amount-field"><span class="currency-prefix" aria-hidden="true">$</span>' +
        `<input type="number" id="${def.name}" name="${def.name}" min="0" step="1" inputmode="decimal" placeholder="${safeText(tr('wizard.fields.amount.placeholder'))}" value="${safeText(amountDraft)}" aria-describedby="amount-hint err-${def.name}"></div>`);
      parts.push(`<p class="amount-hint" id="amount-hint">${safeText(tr('wizard.amount_hint'))}</p>`);
      parts.push(errorNode(def.name, 'errors.required'));
      parts.push('</div>');
    } else if (def.type === 'radio' || def.type === 'checkbox') {
      const options = Object.entries(node(`wizard.options.${def.group}`));
      parts.push('<div class="options two-col">');
      for (const [value, label] of options) {
        const id = `${def.name}-${value}`;
        const name = def.name;
        const type = def.type;
        const checked = type === 'checkbox'
          ? (Array.isArray(answers[name]) && answers[name].includes(value) ? ' checked' : '')
          : (answers[name] === value ? ' checked' : '');
        parts.push(
          `<label class="option" for="${id}">` +
          `<input type="${type}" id="${id}" name="${name}" value="${safeText(value)}"${checked}>` +
          `<span>${safeText(label)}</span></label>`,
        );
      }
      parts.push('</div>');
      parts.push(errorNode(def.name, 'errors.required'));
    } else if (def.type === 'consent') {
      const checked = answers.consent === true ? ' checked' : '';
      parts.push('<div class="field">');
      parts.push('<label class="consent" for="consent">' +
        `<input type="checkbox" id="consent" name="consent"${checked}>` +
        `<span>${safeText(tr('wizard.fields.consent.label'))}</span></label>`);
      parts.push(errorNode('consent', 'errors.consent'));
      parts.push('</div>');
    } else {
      const labelKey = `wizard.fields.${def.name}.label`;
      const phKey = `wizard.fields.${def.name}.placeholder`;
      const value = answers[def.name] || '';
      const required = def.name === 'contact_name' ? ` <span class="req">(${safeText(tr('wizard.required'))})</span>` : '';
      parts.push('<div class="field">');
      parts.push(`<label for="${def.name}">${safeText(tr(labelKey))}${required}</label>`);
      if (def.type === 'textarea') {
        parts.push(`<textarea id="${def.name}" name="${def.name}" placeholder="${safeText(tr(phKey))}" rows="4">${safeText(value)}</textarea>`);
      } else {
        parts.push(`<input type="${def.type}" id="${def.name}" name="${def.name}" value="${safeText(value)}" placeholder="${safeText(tr(phKey))}" autocomplete="${def.name === 'contact_email' ? 'email' : (def.name === 'contact_phone' ? 'tel' : 'name')}">`);
      }
      parts.push(errorNode(def.name, 'errors.required'));
      parts.push('</div>');
    }
  }

  if (step.id === 'contact') {
    parts.push(`<p class="saved-note">${safeText(tr('wizard.contact_note'))}</p>`);
  }
  parts.push('</fieldset>');

  host.innerHTML = parts.join('');

  // Buttons reflect the position in the flow.
  const next = el('#wizard-next');
  const back = el('#wizard-back');
  const isLast = stepIndex === STEPS.length - 1;
  if (next) { next.textContent = isLast ? tr('wizard.submit') : tr('wizard.next'); next.disabled = false; }
  if (back) back.disabled = stepIndex === 0;
  updateProgress();
  wireStepInputs();
  clearErrorSummary();

  // Move keyboard focus to the step heading, but NOT on the very first render:
  // stealing focus (and scroll) on page load would skip the hero and hurt
  // conversion. Focus is kept for every subsequent step change.
  const legend = el('#step-legend');
  if (legend && hasRenderedStep) legend.focus({ preventScroll: false });
  hasRenderedStep = true;
}

function wireStepInputs() {
  const host = el('#wizard-step');
  els('input, textarea', host).forEach((input) => {
    const handler = () => {
      const name = input.name;
      if (input.type === 'checkbox') {
        if (name === 'enforcement') {
          const list = Array.isArray(answers.enforcement) ? answers.enforcement.slice() : [];
          if (input.value === 'none') {
            answers.enforcement = input.checked ? ['none'] : [];
          } else if (input.checked) {
            if (!list.includes(input.value)) list.push(input.value);
            answers.enforcement = list.filter((v) => v !== 'none');
          } else {
            answers.enforcement = list.filter((v) => v !== input.value);
          }
          // re-sync the 'none' box when another measure is chosen
          const noneBox = el('#enforcement-none', host);
          if (noneBox) noneBox.checked = answers.enforcement.includes('none');
          els('input[name="enforcement"]', host).forEach((box) => {
            if (box.value !== 'none') box.checked = answers.enforcement.includes(box.value);
          });
        } else {
          answers[name] = input.checked;
        }
      } else if (input.type === 'radio') {
        answers[name] = input.value;
      } else if (name === 'amount_bracket') {
        amountDraft = input.value;
        answers.amount_bracket = amountToBracket(amountDraft);
      } else {
        answers[name] = input.value;
      }
      save();
      revalidateField(name);
    };
    input.addEventListener('change', handler);
    input.addEventListener('input', handler);
  });
}

function revalidateField(name) {
  const err = el(`#err-${name}`);
  if (!err) return;
  const errKey = validationErrorFor(name);
  err.classList.toggle('show', Boolean(errKey));
  if (errKey) err.textContent = tr(errKey);
  const field = err.previousElementSibling ? err.parentElement : null;
  if (field) field.classList.toggle('has-error', Boolean(errKey));
  const input = el(`[name="${name}"]`, el('#wizard-step'));
  if (input) input.setAttribute('aria-invalid', errKey ? 'true' : 'false');
}

function validationErrorFor(name) {
  const step = STEPS[stepIndex];
  if (!step) return null;
  const result = validateStep(step.id, answers);
  return result.errors[name] || null;
}

function showErrorSummary() {
  const node = el('#error-summary');
  if (!node) return;
  node.textContent = tr('errors.summary');
  node.classList.add('show');
}

function clearErrorSummary() {
  const node = el('#error-summary');
  if (node) node.classList.remove('show');
}

/* --------------------------------------------------------------- navigation */

function goTo(index) {
  stepIndex = Math.max(0, Math.min(index, STEPS.length - 1));
  save();
  renderStep();
  const wizard = el('#wizard-root');
  if (wizard) wizard.setAttribute('data-step', STEPS[stepIndex].id);
}

function next() {
  const step = STEPS[stepIndex];
  const result = validateStep(step.id, answers);
  if (!result.ok) {
    for (const [name, key] of Object.entries(result.errors)) {
      const err = el(`#err-${name}`);
      if (err) { err.textContent = tr(key); err.classList.add('show'); }
    }
    showErrorSummary();
    const firstBad = Object.keys(result.errors)[0];
    const input = el(`[name="${firstBad}"]`, el('#wizard-step'));
    if (input) input.focus();
    return;
  }
  if (stepIndex < STEPS.length - 1) goTo(stepIndex + 1);
  else submit();
}

/* ---------------------------------------------------------------- submission */

const API_TIMEOUT_MS = 12000;

async function postJSON(url, payload) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), API_TIMEOUT_MS);
  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });
    const text = await res.text();
    let data;
    try { data = JSON.parse(text); } catch (_) { data = { ok: false, error: 'errors.generic' }; }
    return { status: res.status, data };
  } finally {
    clearTimeout(timer);
  }
}

let lastResult = null;
const makeDemoReference = (prefix) => `${prefix}-DEMO-${Math.random().toString(16).slice(2, 8).toUpperCase()}`;

async function submit() {
  const payload = Object.assign({}, answers, {
    website: honeypot,
    form_elapsed_ms: Date.now() - startedAt,
    locale,
  });

  const check = validatePayload(payload);

  // Anti-bot signals (honeypot, minimum form time) must not block a respectful
  // local result — they only gate an actual outbound submission.
  const contentErrors = Object.assign({}, check.errors);
  delete contentErrors.website;
  delete contentErrors.form_elapsed_ms;

  const badFields = Object.keys(contentErrors);
  if (badFields.length > 0) {
    // Move the user to the earliest step that has a problem.
    for (const field of badFields) {
      const err = el(`#err-${field}`);
      if (err) { err.textContent = tr(contentErrors[field]); err.classList.add('show'); }
    }
    const firstStep = STEPS.findIndex((s) => s.fields.some((f) => badFields.includes(f)));
    if (firstStep >= 0 && firstStep !== stepIndex) goTo(firstStep);
    showErrorSummary();
    const first = el(`[name="${badFields[0]}"]`, el('#wizard-step'));
    if (first) first.focus();
    return;
  }

  const preview = scoreIntake(answers);

  // Under-threshold with no aggravating factor: respectful result, no data sent.
  if (preview.result === 'not_priority') {
    completed = true;
    clearSave();
    renderResult({ ok: true, local: true, result: 'not_priority', score: preview.score, track: preview.track, reasons: preview.reasons, reference: null });
    return;
  }

  // From here the answers are actually leaving the browser: enforce anti-bot.
  if (!check.ok) {
    const key = check.errors.website ? 'errors.honeypot' : 'errors.too_fast';
    const summary = el('#error-summary');
    if (summary) { summary.textContent = tr(key); summary.classList.add('show'); }
    return;
  }

  const nextBtn = el('#wizard-next');
  if (nextBtn) { nextBtn.disabled = true; nextBtn.textContent = tr('wizard.progress', { current: STEPS.length, total: STEPS.length }); }

  try {
    const data = CONFIG.offlineDemo
      ? { ok: true, demo: true, stored: false, reference: makeDemoReference('CA'), result: preview.result, score: preview.score, tier: preview.tier, track: preview.track, reasons: preview.reasons }
      : (await postJSON(CONFIG.apiEndpoint, payload)).data;
    if (data && data.ok) {
      completed = true;
      clearSave();
      renderResult(Object.assign({ local: false }, data));
    } else {
      const key = (data && data.error) || 'errors.generic';
      if (nextBtn) { nextBtn.disabled = false; }
      renderStep();
      const summary = el('#error-summary');
      if (summary) { summary.textContent = tr(key); summary.classList.add('show'); }
    }
  } catch (_) {
    if (nextBtn) { nextBtn.disabled = false; }
    renderStep();
    const summary = el('#error-summary');
    if (summary) { summary.textContent = tr('errors.network'); summary.classList.add('show'); }
  }
}

/* -------------------------------------------------------------------- result */

function renderResult(data) {
  lastResult = data;
  const host = el('#wizard-result');
  const wizard = el('#wizard-root');
  if (!host) return;
  if (wizard) wizard.hidden = true;
  host.hidden = false;

  const result = data.result || 'not_priority';
  const track = data.track === 'court' ? 'court' : 'administrative';
  const reasons = Array.isArray(data.reasons) ? data.reasons : [];
  const parts = [];

  parts.push(`<span class="result-badge ${safeText(result)}">${safeText(tr(`result.${result}.title`))}</span>`);
  parts.push(`<h2>${safeText(tr(`result.${result}.title`))}</h2>`);
  parts.push(`<p>${safeText(tr(`result.${result}.lead`))}</p>`);
  parts.push(`<p>${safeText(tr(`result.${result}.next`))}</p>`);

  if (data.reference) {
    parts.push('<div class="ref-box">' +
      `<span>${safeText(tr('result.reference'))}</span>` +
      `<strong id="case-reference">${safeText(String(data.reference).replace(/[^A-Za-z0-9-]/g, ''))}</strong>` +
      '</div>');
  }

  parts.push(`<p><span class="track-chip">${safeText(tr(`result.track.${track}`))}</span></p>`);

  if (typeof data.score === 'number') {
    parts.push(`<p class="saved-note">${safeText(tr('result.score'))}: <strong>${data.score}</strong>/100</p>`);
  }
  if (reasons.length) {
    parts.push(`<h3>${safeText(tr('result.why'))}</h3><ul class="reason-list">`);
    for (const reason of reasons) {
      parts.push(`<li>${safeText(tr(reason))}</li>`);
    }
    parts.push('</ul>');
  }

  // Educational resources whenever we are not actively routing the file.
  if (result !== 'priority') {
    parts.push(`<h3>${safeText(tr('resources.title'))}</h3>`);
    parts.push(`<p>${safeText(tr('resources.lead'))}</p>`);
    parts.push('<ul class="reason-list">');
    for (const key of ['rq', 'cra', 'ombudsman', 'relief']) {
      parts.push(`<li><strong>${safeText(tr(`resources.items.${key}.title`))}</strong> — ${safeText(tr(`resources.items.${key}.desc`))}</li>`);
    }
    parts.push('</ul>');
  }

  parts.push(`<p class="saved-note">${safeText(tr('result.contact_note'))}</p>`);
  if (data.demo) parts.push(`<p class="demo-note">${safeText(tr('result.demo_note'))}</p>`);
  parts.push(`<button type="button" class="btn btn-ghost" id="result-restart">${safeText(tr('result.restart'))}</button>`);

  host.innerHTML = parts.join('');
  const restart = el('#result-restart');
  if (restart) restart.addEventListener('click', resetAll);
  host.focus({ preventScroll: false });
  host.scrollIntoView({ block: 'start' });
}

function resetAll() {
  answers = {};
  amountDraft = '';
  honeypot = '';
  stepIndex = 0;
  startedAt = Date.now();
  completed = false;
  lastResult = null;
  clearSave();
  const result = el('#wizard-result');
  const wizard = el('#wizard-root');
  if (result) { result.hidden = true; result.innerHTML = ''; }
  if (wizard) wizard.hidden = false;
  const hp = el('#website');
  if (hp) hp.value = '';
  renderStep();
}

/* ------------------------------------------------------ privacy request form */

function clearPrivacyErrors() {
  els('#privacy-form .error-msg').forEach((n) => { n.classList.remove('show'); n.textContent = ''; });
  els('#privacy-form .field').forEach((n) => n.classList.remove('has-error'));
  const summary = el('#privacy-error-summary');
  if (summary) { summary.classList.remove('show'); summary.textContent = ''; }
}

function showPrivacyErrors(errors) {
  const summary = el('#privacy-error-summary');
  let summaryKey = null;
  for (const [field, key] of Object.entries(errors || {})) {
    if (field === '_form') { summaryKey = key; continue; }
    const node = el(`#privacy-error-${field}`);
    if (node) { node.textContent = tr(key); node.classList.add('show'); }
    const input = el(`[name="${field}"]`, el('#privacy-form'));
    if (input) {
      input.setAttribute('aria-invalid', 'true');
      const wrap = input.closest('.field');
      if (wrap) wrap.classList.add('has-error');
    }
  }
  if (summary) { summary.textContent = tr(summaryKey || 'errors.summary'); summary.classList.add('show'); }
}

async function submitPrivacy() {
  const payload = {
    privacy_name: (el('#privacy_name')?.value || '').trim(),
    privacy_email: (el('#privacy_email')?.value || '').trim(),
    privacy_phone: (el('#privacy_phone')?.value || '').trim(),
    privacy_request: el('#privacy_request')?.value || '',
    consent: el('#privacy_consent')?.checked === true,
    website: el('#privacy_website')?.value || '',
    form_elapsed_ms: Date.now() - privacyStartedAt,
    locale,
  };
  const check = validatePrivacyPayload(payload);
  clearPrivacyErrors();
  if (!check.ok) { showPrivacyErrors(check.errors); return; }

  const btn = el('#privacy-submit');
  if (btn) btn.disabled = true;
  try {
    const data = CONFIG.offlineDemo
      ? { ok: true, demo: true, stored: false, reference: makeDemoReference('PV') }
      : (await postJSON(CONFIG.privacyEndpoint, payload)).data;
    if (data && data.ok) {
      renderPrivacyResult(data);
    } else {
      if (btn) btn.disabled = false;
      showPrivacyErrors({ _form: (data && data.error) || 'errors.generic' });
    }
  } catch (_) {
    if (btn) btn.disabled = false;
    showPrivacyErrors({ _form: 'errors.network' });
  }
}

function renderPrivacyResult(data) {
  const form = el('#privacy-form');
  const host = el('#privacy-result');
  if (!host) return;
  if (form) form.hidden = true;
  host.hidden = false;
  const parts = [];
  parts.push(`<span class="result-badge review">${safeText(tr('privacyform.success_title'))}</span>`);
  parts.push(`<h2>${safeText(tr('privacyform.success_title'))}</h2>`);
  if (data.reference) {
    parts.push('<div class="ref-box">' +
      `<span>${safeText(tr('privacyform.success_ref'))}</span>` +
      `<strong id="privacy-reference">${safeText(String(data.reference).replace(/[^A-Za-z0-9-]/g, ''))}</strong>` +
      '</div>');
  }
  if (data.demo) parts.push(`<p class="demo-note">${safeText(tr('demo.form_note'))}</p>`);
  parts.push(`<p class="saved-note">${safeText(tr('privacyform.success_note'))}</p>`);
  parts.push(`<button type="button" class="btn btn-ghost" id="privacy-restart">${safeText(tr('privacyform.restart'))}</button>`);
  host.innerHTML = parts.join('');
  const restart = el('#privacy-restart');
  if (restart) restart.addEventListener('click', () => {
    if (form) { form.hidden = false; form.reset(); }
    clearPrivacyErrors();
    const btn = el('#privacy-submit');
    if (btn) btn.disabled = false;
    host.hidden = true;
    host.innerHTML = '';
  });
  host.focus({ preventScroll: false });
  host.scrollIntoView({ block: 'start' });
}

function initPrivacyForm() {
  const form = el('#privacy-form');
  if (!form) return;
  privacyStartedAt = Date.now();
  form.addEventListener('submit', (e) => { e.preventDefault(); submitPrivacy(); });
  els('input, textarea', form).forEach((input) => {
    input.addEventListener('input', () => {
      const wrap = input.closest('.field');
      if (wrap) wrap.classList.remove('has-error');
      const node = el(`#privacy-error-${input.name}`);
      if (node) { node.classList.remove('show'); node.textContent = ''; }
    });
  });
}

/* ------------------------------------------------------- sticky mobile CTA */

function initMobileCta() {
  const cta = el('#mobile-cta');
  if (!cta || typeof window.matchMedia !== 'function') return;

  const mq = window.matchMedia('(max-width: 899px)');
  const targets = [el('#wizard'), el('#wizard-result')].filter(Boolean);
  let suppressed = false;

  const apply = () => {
    const show = mq.matches && !suppressed;
    cta.hidden = !show;
    document.body.classList.toggle('mobile-cta-active', show);
  };

  if ('IntersectionObserver' in window && targets.length) {
    const io = new IntersectionObserver((entries) => {
      suppressed = entries.some((entry) => entry.isIntersecting);
      apply();
    }, { rootMargin: '0px 0px -35% 0px', threshold: 0.01 });
    for (const target of targets) io.observe(target);
  }

  if (typeof mq.addEventListener === 'function') mq.addEventListener('change', apply);
  apply();
}

/* ---------------------------------------------------------------- bootstrap */

function init() {
  applyI18n();
  const langBtn = el('#lang-toggle');
  if (langBtn) {
    langBtn.addEventListener('click', () => setLocale(otherLocale(locale)));
    langBtn.setAttribute('aria-label', tr('nav.lang'));
  }

  const hp = el('#website');
  if (hp) hp.addEventListener('input', () => { honeypot = hp.value; });

  const saved = load();
  if (saved && saved.answers && Object.keys(saved.answers).length > 0) {
    answers = saved.answers;
    startedAt = saved.startedAt || Date.now();
    stepIndex = Math.min(Number(saved.stepIndex) || 0, STEPS.length - 1);
    const banner = el('#resume-banner');
    if (banner) banner.classList.add('show');
    const resume = el('#resume-btn');
    if (resume) resume.addEventListener('click', () => { banner.classList.remove('show'); renderStep(); });
    const restartTop = el('#restart-top');
    if (restartTop) restartTop.addEventListener('click', () => { banner.classList.remove('show'); resetAll(); });
  }

  const form = el('#wizard-form');
  if (form) form.addEventListener('submit', (e) => { e.preventDefault(); next(); });
  const back = el('#wizard-back');
  if (back) back.addEventListener('click', () => goTo(stepIndex - 1));

  const openBtn = el('#privacy-open');
  const modal = el('#privacy-modal');
  if (openBtn && modal && typeof modal.showModal === 'function') {
    openBtn.addEventListener('click', () => modal.showModal());
  }
  const closeBtn = el('#privacy-close');
  if (closeBtn && modal) closeBtn.addEventListener('click', () => modal.close());

  const formLink = el('#privacy-form-link');
  if (formLink && modal) formLink.addEventListener('click', () => { if (modal.open) modal.close(); });

  if (CONFIG.demoMode) {
    const banner = el('#demo-banner');
    if (banner) banner.hidden = false;
  }

  initPrivacyForm();
  initMobileCta();

  goTo(stepIndex);
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}

// Exposed for the browser smoke test.
window.__CA__ = { getAnswers: () => answers, getStep: () => stepIndex, getLocale: () => locale, getDemo: () => CONFIG.demoMode, scoreIntake, STEPS };
