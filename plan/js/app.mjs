// DOM wiring for the landing page: form steps, consent, tracking, lead submit and WhatsApp redirect.
import { CONFIG } from './config.mjs';
import {
  generateLeadId, loadAttribution, validateStep, validateAll, buildLeadPayload, buildWhatsAppText, buildWhatsAppUrl,
  upcomingMonths, userDataFor, audienceFrom, clarityTags, setPhoneLibrary, phonePreview, countryFromLocale, FALLBACK_COUNTRIES,
} from './lead.mjs';

const CONSENT_KEY = 'tks_consent';

function safeStorage(kind) {
  try { return window[kind]; } catch { return null; }
}

function track(name, params = {}) {
  try { if (typeof window.gtag === 'function') window.gtag('event', name, params); } catch { /* tracking must never break the page */ }
  try { if (typeof window.clarity === 'function') window.clarity('event', name); } catch { /* same */ }
}

function loadGtag() {
  const tagId = CONFIG.ga4Id || CONFIG.adsId;
  if (!tagId) return;
  const s = document.createElement('script');
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${tagId}`;
  document.head.appendChild(s);
  window.gtag('js', new Date());
  if (CONFIG.ga4Id) window.gtag('config', CONFIG.ga4Id);
  if (CONFIG.adsId) window.gtag('config', CONFIG.adsId, { allow_enhanced_conversions: true });
}

function loadClarity(tags) {
  if (!CONFIG.clarityId) return;
  /* Microsoft Clarity loader; runs cookieless until consent is granted (project setting). */
  window.clarity = window.clarity || function clarity(...args) { (window.clarity.q = window.clarity.q || []).push(args); };
  const s = document.createElement('script');
  s.async = true;
  s.src = `https://www.clarity.ms/tag/${CONFIG.clarityId}`;
  document.head.appendChild(s);
  for (const [key, value] of Object.entries(tags)) window.clarity('set', key, value);
}

function setupConsent() {
  const banner = document.getElementById('consent-banner');
  const local = safeStorage('localStorage');
  let saved = null;
  try { saved = local && local.getItem(CONSENT_KEY); } catch { saved = null; }
  const apply = (choice) => {
    const v = choice === 'accept' ? 'granted' : 'denied';
    try {
      window.gtag('consent', 'update', {
        ad_storage: v, ad_user_data: v, ad_personalization: v, analytics_storage: v,
      });
      if (choice === 'accept' && typeof window.clarity === 'function') window.clarity('consent');
    } catch { /* ignore */ }
  };
  if (saved) { apply(saved); return; }
  banner.hidden = false;
  banner.addEventListener('click', (e) => {
    const choice = e.target.closest('[data-consent]')?.dataset.consent;
    if (!choice) return;
    apply(choice);
    try { local && local.setItem(CONSENT_KEY, choice); } catch { /* ignore */ }
    banner.hidden = true;
  });
}

function readForm(form) {
  const fd = new FormData(form);
  return {
    month: fd.get('month') || '',
    duration: fd.get('duration') || '',
    people: fd.get('people') || '',
    interests: fd.getAll('interests'),
    name: fd.get('name') || '',
    countryCode: fd.get('countryCode') || '',
    phone: fd.get('phone') || '',
    channel: fd.get('channel') || 'whatsapp',
    email: fd.get('email') || '',
  };
}

function showErrors(form, errors) {
  form.querySelectorAll('[aria-invalid]').forEach((el) => el.removeAttribute('aria-invalid'));
  const fields = Object.keys(errors);
  for (const name of fields) {
    const el = form.querySelector(`[name="${name}"]`);
    // Radio groups: mark the whole group so every option shows the error.
    (el?.type === 'radio' ? el.closest('.options') : el)?.setAttribute('aria-invalid', 'true');
  }
  document.getElementById('form-error').textContent = fields.map((f) => errors[f]).join(' ');
  if (fields.length) form.querySelector(`[name="${fields[0]}"]`)?.focus();
}

function sendLead(payload) {
  if (!CONFIG.leadEndpoint) return;
  try {
    const body = new Blob([JSON.stringify(payload)], { type: 'text/plain;charset=UTF-8' });
    const queued = navigator.sendBeacon && navigator.sendBeacon(CONFIG.leadEndpoint, body);
    if (!queued) fetch(CONFIG.leadEndpoint, { method: 'POST', body, mode: 'no-cors', keepalive: true }).catch(() => {});
  } catch { /* the WhatsApp message still carries the lead */ }
}

// Safari doesn't focus radios/checkboxes/buttons on tap, so "focusin" alone misses the first interaction.
function onFirstInteraction(el, fn, events = ['pointerdown', 'focusin', 'change', 'keydown']) {
  const handler = () => {
    events.forEach((type) => el.removeEventListener(type, handler, true));
    fn();
  };
  events.forEach((type) => el.addEventListener(type, handler, true));
}

// The form sits in the hero, so on phones a finger often lands on it just to scroll: pointerdown would count that as
// a form start. A tap that picks an option fires click (no click when the touch scrolls), which still covers Safari.
const INTENT_EVENTS = ['click', 'focusin', 'change', 'keydown'];

const PHONE_HELP = "We'll only use it to send your quote.";
let phoneLibRequested = false;

// libphonenumber-js (~43 KB gzipped) loads only once the visitor starts the form; until then the fallback rules apply.
function loadPhoneLibrary(onReady) {
  if (phoneLibRequested) return;
  phoneLibRequested = true;
  const s = document.createElement('script');
  s.src = 'js/vendor/libphonenumber-min.js';
  s.async = true;
  s.onload = () => {
    if (!window.libphonenumber) return;
    setPhoneLibrary(window.libphonenumber);
    onReady(window.libphonenumber);
  };
  document.head.appendChild(s);
}

function upgradeCountrySelect(select, lib) {
  let names;
  try { names = new Intl.DisplayNames(['en'], { type: 'region' }); } catch { return; }
  const current = select.value;
  const countries = lib.getCountries()
    .map((iso) => ({ iso, name: names.of(iso) || iso, code: lib.getCountryCallingCode(iso) }))
    .sort((a, b) => a.name.localeCompare(b.name));
  const other = select.querySelector('option[value="other"]');
  select.replaceChildren(...countries.map((c) => new Option(`${c.name} +${c.code}`, c.iso)), other);
  const fromLocale = countryFromLocale(navigator.language, countries.map((c) => c.iso));
  // Respect a manual choice; otherwise use the browser's country (now that every country is available).
  select.value = select.dataset.touched || !fromLocale ? current : fromLocale;
}

function setupPhone(form) {
  const select = form.querySelector('[name="countryCode"]');
  const phone = form.querySelector('[name="phone"]');
  const help = form.querySelector('#phone-help');
  const fromLocale = countryFromLocale(navigator.language, FALLBACK_COUNTRIES.map(([iso]) => iso));
  if (fromLocale) select.value = fromLocale;
  const preview = () => {
    const shown = phone.value.trim() ? phonePreview(select.value, phone.value) : null;
    help.textContent = shown ? `We'll message you at ${shown}` : PHONE_HELP;
    help.classList.toggle('ok', Boolean(shown));
  };
  phone.addEventListener('input', preview);
  select.addEventListener('change', () => { select.dataset.touched = '1'; preview(); });
  onFirstInteraction(form, () => loadPhoneLibrary((lib) => { upgradeCountrySelect(select, lib); preview(); }));
}

function setupForm(attribution) {
  const form = document.getElementById('lead-form');
  const step1 = form.querySelector('fieldset[data-step="1"]');
  const step2 = form.querySelector('fieldset[data-step="2"]');
  const submit = form.querySelector('button[type="submit"]');
  let started = false;
  let submitted = false;
  let whatsappUrl = '';

  onFirstInteraction(form, () => {
    if (!started) { started = true; track('form_start'); }
  }, INTENT_EVENTS);
  setupPhone(form);

  const months = form.querySelector('#month-options');
  for (const m of upcomingMonths(new Date())) {
    const label = document.createElement('label');
    label.innerHTML = '<input type="radio" name="month"><span></span>';
    label.querySelector('input').value = m.value;
    label.querySelector('span').textContent = m.label;
    months.appendChild(label);
  }

  // WhatsApp or email (EXP-002): show only the fields, host line and button text for the chosen channel.
  const showChannel = () => {
    const channel = readForm(form).channel;
    form.querySelectorAll('[data-channel-show]').forEach((el) => { el.hidden = el.dataset.channelShow !== channel; });
    showErrors(form, {});
  };
  form.querySelectorAll('[name="channel"]').forEach((r) => r.addEventListener('change', showChannel));

  const people = form.querySelector('[name="people"]');
  form.querySelectorAll('[data-step-people]').forEach((btn) => btn.addEventListener('click', () => {
    const next = Math.min(99, Math.max(0, (Number(people.value) || 0) + Number(btn.dataset.stepPeople)));
    people.value = String(next);
  }));

  const goToStep2 = () => {
    const data = readForm(form);
    const { valid, errors } = validateStep(1, data);
    showErrors(form, errors);
    if (!valid) return;
    step1.hidden = true;
    step2.hidden = false;
    step2.querySelector('input, select')?.focus();
    track('form_step_2', { people: Number(data.people) });
    try { if (typeof window.clarity === 'function') window.clarity('set', 'people', String(data.people)); } catch { /* ignore */ }
  };
  form.querySelector('[data-next]').addEventListener('click', goToStep2);

  form.querySelector('[data-back]').addEventListener('click', () => {
    step2.hidden = true;
    step1.hidden = false;
    showErrors(form, {});
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    // Enter pressed while step 1 is showing: behave like "Continue".
    if (!step1.hidden) { goToStep2(); return; }
    // Already sent (e.g. came back from the wa.me page): reopen WhatsApp, never a second lead.
    if (submitted) { if (whatsappUrl) window.location.href = whatsappUrl; return; }
    const data = readForm(form);
    const { valid, errors } = validateAll(data);
    if (errors.people || errors.month || errors.duration) { step2.hidden = true; step1.hidden = false; }
    showErrors(form, errors);
    if (!valid) return;
    submitted = true;
    submit.disabled = true;

    const leadId = generateLeadId();
    const payload = buildLeadPayload(data, attribution, leadId, new Date(), location.href);
    if (payload.channel === 'email') {
      // No redirect: the team emails the quote. The sheet notifies them (Code.gs).
      form.hidden = true;
      form.closest('.card').querySelector(':scope > h2').hidden = true;
      form.closest('.card').querySelector('.card-sub')?.setAttribute('hidden', '');
      const done = document.getElementById('form-done-email');
      done.querySelector('#done-email-name').textContent = payload.name;
      done.querySelector('#done-email-to').textContent = payload.email;
      done.querySelector('#done-email-ref').textContent = leadId;
      done.hidden = false;
      done.scrollIntoView({ block: 'nearest' });
      sendLead(payload);
      const emailUserData = userDataFor(payload);
      try { if (emailUserData && typeof window.gtag === 'function') window.gtag('set', 'user_data', emailUserData); } catch { /* ignore */ }
      track('generate_lead', { lead_id: leadId, channel: 'email' });
      if (CONFIG.adsConversion) track('conversion', { send_to: CONFIG.adsConversion, transaction_id: leadId });
      return;
    }
    const url = buildWhatsAppUrl(CONFIG.whatsappNumber, buildWhatsAppText(payload));
    whatsappUrl = url;
    form.hidden = true;
    form.closest('.card').querySelector(':scope > h2').hidden = true;
    form.closest('.card').querySelector('.card-sub')?.setAttribute('hidden', '');
    const done = document.getElementById('form-done');
    done.querySelector('#done-ref').textContent = leadId;
    done.querySelector('#open-whatsapp').href = url;
    done.hidden = false;
    let navigated = false;
    const go = () => { if (!navigated) { navigated = true; window.location.href = url; } };

    sendLead(payload);
    const userData = userDataFor(payload);
    try { if (userData && typeof window.gtag === 'function') window.gtag('set', 'user_data', userData); } catch { /* never block the redirect */ }
    track('generate_lead', { lead_id: leadId, channel: 'whatsapp' });
    track('whatsapp_click', { lead_id: leadId });
    if (CONFIG.adsConversion) {
      track('conversion', { send_to: CONFIG.adsConversion, transaction_id: leadId, event_callback: go });
    }
    setTimeout(go, 800);
  });

  // Restored from the back/forward cache after the redirect: let the visitor reopen WhatsApp.
  window.addEventListener('pageshow', (e) => {
    if (e.persisted && submitted) submit.disabled = false;
  });
}

function setupStickyCta() {
  const cta = document.querySelector('.sticky-cta');
  const hero = document.getElementById('hero');
  const form = document.getElementById('lead-form');
  if (!cta || !hero || !('IntersectionObserver' in window)) return;
  let heroVisible = true;
  let formVisible = false;
  const update = () => { cta.hidden = heroVisible || formVisible; };
  new IntersectionObserver(([e]) => { heroVisible = e.isIntersecting; update(); }).observe(hero);
  new IntersectionObserver(([e]) => { formVisible = e.isIntersecting; update(); }).observe(form);
}

const attribution = loadAttribution(safeStorage('sessionStorage'), location.search);
const audience = audienceFrom(location.search);
if (audience) document.querySelector(`[data-audience="${audience}"]`)?.removeAttribute('hidden');
setupConsent();
loadGtag();
loadClarity(clarityTags(attribution, audience));
setupForm(attribution);
setupStickyCta();
