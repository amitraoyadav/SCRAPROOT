import { BusinessConfig, buildWhatsAppLink } from './businessConfig';

export const VERIFIED_WHATSAPP_NUMBER = '918506925495';
export const VERIFIED_PHONE_DISPLAY = '+91 85069 25495';
export const VERIFIED_PHONE_DIAL = '+918506925495';

const LAST_SUBMIT_TS_KEY = 'scrap_root_sheets_last_submit_ts_v1';
const SUBMITTED_KEYS_STORAGE = 'scrap_root_sheets_idempotency_v1';
const LAST_REVIEW_TS_KEY = 'scrap_root_review_last_submit_ts_v1';
const RATE_LIMIT_COOLDOWN_MS = 20_000; // 20 seconds between distinct submissions
const DUPLICATE_WINDOW_MS = 15 * 60 * 1000; // 15 minutes duplicate-submission window
const REQUEST_TIMEOUT_MS = 12_000;

export interface ScrapRootEnquiryInput {
  customerName: string;
  mobileNumber: string;
  vehicleType: 'Scooty / Scooter' | 'Bike / Motorcycle';
  manufacturer?: string;
  model: string;
  variant?: string;
  manufacturingYear?: string;
  vehicleCondition?: string;
  rcAvailability?: string;
  locationCity: string;
  sourceForm: 'CompactEstimateCard' | 'SmartEnquiryWizard' | 'RedesignBookingPanel';
  contactConsent: boolean;
  honeypotValue?: string;
  isRetry?: boolean;
  existingEnquiryId?: string;
}

export interface NormalizedEnquiryPayload {
  recordType: 'ENQUIRY';
  enquiryId: string;
  idempotencyKey: string;
  timestamp: string;
  customerName: string;
  mobileNumber: string;
  vehicleType: 'Scooty / Scooter' | 'Bike / Motorcycle';
  manufacturer: string;
  model: string;
  variant: string;
  manufacturingYear: string;
  vehicleCondition: string;
  rcAvailability: string;
  locationCity: string;
  sourcePage: string;
  sourceForm: string;
  referrer: string;
  utmSource: string;
  utmMedium: string;
  utmCampaign: string;
  contactConsent: true;
  consentTimestamp: string;
}

export type EnquirySaveStatus = 'saved' | 'not_configured' | 'failed';

export interface EnquirySubmissionResult {
  status: EnquirySaveStatus;
  enquiryId: string;
  payload: NormalizedEnquiryPayload;
  whatsappUrl: string;
  whatsappMessage: string;
  duplicateDetected?: boolean;
  errorMessage?: string;
}

export interface ValidationResult {
  valid: boolean;
  error?: string;
  cleanMobile: string;
}

export interface CustomerReviewFeedbackInput {
  customerName: string;
  vehicleModel: string;
  locality: string;
  feedback: string;
  publishPermission: boolean;
  honeypotValue?: string;
}

export interface CustomerReviewSubmissionResult {
  status: EnquirySaveStatus;
  reviewId: string;
  errorMessage?: string;
}

function getEnvString(key: string): string {
  try {
    const envObj =
      typeof import.meta !== 'undefined' && (import.meta as unknown as { env?: Record<string, string> }).env
        ? (import.meta as unknown as { env: Record<string, string> }).env
        : {};
    const val = envObj[key];
    return typeof val === 'string' ? val.trim() : '';
  } catch {
    return '';
  }
}

/**
 * Resolves the Google Apps Script Web App URL safely from BusinessConfig or Vite build env.
 * Only accepts valid https:// URLs and never embeds secrets or API tokens in frontend code.
 */
export function resolveGoogleSheetsEndpoint(config?: BusinessConfig): string {
  const candidates = [
    config?.leadEndpointUrl?.trim() || '',
    getEnvString('VITE_GOOGLE_SHEETS_WEBHOOK_URL'),
    getEnvString('VITE_LEAD_ENDPOINT_URL'),
  ];

  for (const url of candidates) {
    if (!url) continue;
    try {
      const parsed = new URL(url);
      if (parsed.protocol === 'https:') {
        return parsed.toString();
      }
    } catch {
      // Ignore malformed URLs
    }
  }
  return '';
}

export function isGoogleSheetsConfigured(config?: BusinessConfig): boolean {
  return Boolean(resolveGoogleSheetsEndpoint(config));
}

export function normalizeIndianMobile(raw: string): string {
  const digits = raw.replace(/[^\d]/g, '');
  if (digits.length === 12 && digits.startsWith('91')) {
    return digits.slice(2);
  }
  if (digits.length === 11 && digits.startsWith('0')) {
    return digits.slice(1);
  }
  return digits.slice(0, 10);
}

export function generateEnquiryId(prefix: 'SR' | 'SRV' = 'SR'): string {
  const now = new Date();
  const yy = String(now.getFullYear()).slice(-2);
  const mm = String(now.getMonth() + 1).padStart(2, '0');
  const dd = String(now.getDate()).padStart(2, '0');
  const randomPart = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `${prefix}-${yy}${mm}${dd}-${randomPart}`;
}

function computeSimpleHash(input: string): string {
  let hash = 5381;
  for (let i = 0; i < input.length; i += 1) {
    hash = (hash * 33) ^ input.charCodeAt(i);
  }
  return (hash >>> 0).toString(36);
}

function createIdempotencyKey(
  cleanMobile: string,
  vehicleSummary: string,
  locationCity: string,
  vehicleType: string
): string {
  const bucket = Math.floor(Date.now() / DUPLICATE_WINDOW_MS);
  const signature = `${cleanMobile}|${vehicleType.toLowerCase()}|${vehicleSummary
    .trim()
    .toLowerCase()}|${locationCity.trim().toLowerCase()}|${bucket}`;
  return `sr_${computeSimpleHash(signature)}`;
}

function getRecordedIdempotencyKeys(): Record<string, number> {
  if (typeof window === 'undefined') return {};
  try {
    const raw = sessionStorage.getItem(SUBMITTED_KEYS_STORAGE);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as Record<string, number>;
    const now = Date.now();
    const fresh: Record<string, number> = {};
    for (const [key, ts] of Object.entries(parsed)) {
      if (typeof ts === 'number' && now - ts < DUPLICATE_WINDOW_MS) {
        fresh[key] = ts;
      }
    }
    return fresh;
  } catch {
    return {};
  }
}

function markIdempotencyKeySubmitted(key: string): void {
  if (typeof window === 'undefined') return;
  try {
    const existing = getRecordedIdempotencyKeys();
    existing[key] = Date.now();
    sessionStorage.setItem(SUBMITTED_KEYS_STORAGE, JSON.stringify(existing));
  } catch {
    // ignore storage errors
  }
}

function checkRateLimitCooldown(storageKey: string): string | null {
  if (typeof window === 'undefined') return null;
  try {
    const lastTs = Number(sessionStorage.getItem(storageKey) || '0');
    if (lastTs > 0 && Date.now() - lastTs < RATE_LIMIT_COOLDOWN_MS) {
      const waitSec = Math.ceil((RATE_LIMIT_COOLDOWN_MS - (Date.now() - lastTs)) / 1000);
      return `Please wait ${waitSec} seconds before sending another request.`;
    }
  } catch {
    // ignore
  }
  return null;
}

function recordSubmitTimestamp(storageKey: string): void {
  if (typeof window === 'undefined') return;
  try {
    sessionStorage.setItem(storageKey, String(Date.now()));
  } catch {
    // ignore
  }
}

function readUtmParams(): { utmSource: string; utmMedium: string; utmCampaign: string } {
  if (typeof window === 'undefined') {
    return { utmSource: '', utmMedium: '', utmCampaign: '' };
  }
  try {
    const params = new URLSearchParams(window.location.search);
    return {
      utmSource: params.get('utm_source')?.trim().slice(0, 80) || '',
      utmMedium: params.get('utm_medium')?.trim().slice(0, 80) || '',
      utmCampaign: params.get('utm_campaign')?.trim().slice(0, 80) || '',
    };
  } catch {
    return { utmSource: '', utmMedium: '', utmCampaign: '' };
  }
}

export function validateEnquiryInput(input: ScrapRootEnquiryInput): ValidationResult {
  const cleanMobile = normalizeIndianMobile(input.mobileNumber);

  if (input.honeypotValue && input.honeypotValue.trim().length > 0) {
    return {
      valid: false,
      error: 'Automated submission detected. Please clear hidden fields and try again.',
      cleanMobile,
    };
  }

  const name = input.customerName.trim();
  if (name.length < 2 || name.length > 100) {
    return {
      valid: false,
      error: 'Please enter your Name (at least 2 characters).',
      cleanMobile,
    };
  }

  if (!/^[6-9]\d{9}$/.test(cleanMobile)) {
    return {
      valid: false,
      error: 'Please enter a valid 10-digit Indian mobile number starting with 6, 7, 8, or 9.',
      cleanMobile,
    };
  }

  const area = input.locationCity.trim();
  if (area.length < 2 || area.length > 120) {
    return {
      valid: false,
      error: 'Please enter or select your Area / City in Delhi NCR.',
      cleanMobile,
    };
  }

  const vehicleModel = input.model.trim();
  if (vehicleModel.length < 2 || vehicleModel.length > 150) {
    return {
      valid: false,
      error: 'Please enter your Vehicle Model & Year (e.g. Honda Activa 2012, Hero Splendor 2011).',
      cleanMobile,
    };
  }

  if (!input.contactConsent) {
    return {
      valid: false,
      error: 'Please confirm permission for SCRAP ROOT to contact you regarding this pickup enquiry.',
      cleanMobile,
    };
  }

  if (!input.isRetry) {
    const cooldownError = checkRateLimitCooldown(LAST_SUBMIT_TS_KEY);
    if (cooldownError) {
      return {
        valid: false,
        error: cooldownError,
        cleanMobile,
      };
    }

    const idempKey = createIdempotencyKey(cleanMobile, vehicleModel, area, input.vehicleType);
    const recorded = getRecordedIdempotencyKeys();
    if (recorded[idempKey]) {
      return {
        valid: false,
        error:
          'We already received this exact enquiry recently. Please use the WhatsApp button below or call +91 85069 25495 for immediate assistance.',
        cleanMobile,
      };
    }
  }

  return { valid: true, cleanMobile };
}

export function buildEnquiryWhatsAppMessage(payload: NormalizedEnquiryPayload): string {
  const vehicleTitle = [
    payload.manufacturer &&
    payload.manufacturer !== 'Not specified' &&
    !payload.model.toLowerCase().includes(payload.manufacturer.toLowerCase())
      ? payload.manufacturer
      : '',
    payload.model,
    payload.variant,
  ]
    .filter(Boolean)
    .join(' ')
    .trim();

  const lines: string[] = [
    'Hello SCRAP ROOT,',
    '',
    'I would like a two-wheeler scrap valuation and free doorstep pickup:',
    '',
    `• Enquiry ID: ${payload.enquiryId}`,
    `• Vehicle Type: ${payload.vehicleType}`,
    `• Vehicle Model: ${vehicleTitle || payload.model}`,
  ];

  if (payload.manufacturingYear && payload.manufacturingYear !== 'Not specified') {
    lines.push(`• Year: ${payload.manufacturingYear}`);
  }
  if (payload.vehicleCondition && payload.vehicleCondition !== 'Not specified') {
    lines.push(`• Condition: ${payload.vehicleCondition}`);
  }
  if (payload.rcAvailability && payload.rcAvailability !== 'Not specified') {
    lines.push(`• RC Status: ${payload.rcAvailability}`);
  }

  lines.push(`• Area / City: ${payload.locationCity}`);
  lines.push(`• Name: ${payload.customerName}`);
  lines.push(`• Mobile: +91 ${payload.mobileNumber}`);
  lines.push('');
  lines.push('Please share the scrap valuation and confirm free doorstep pickup availability.');

  return lines.join('\n');
}

export function openWhatsAppUrl(whatsappUrl: string): void {
  if (typeof document === 'undefined') return;
  const link = document.createElement('a');
  link.href = whatsappUrl;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

/**
 * Posts JSON payload to Google Apps Script Web App using `text/plain;charset=utf-8`.
 * Google Apps Script web apps do not respond to CORS OPTIONS preflights for `application/json`,
 * whereas `text/plain` is a CORS-safelisted simple request that `e.postData.contents` parses cleanly.
 */
async function postToGoogleAppsScript(
  endpointUrl: string,
  bodyObject: Record<string, unknown>
): Promise<{ ok: boolean; duplicate?: boolean; errorMessage?: string }> {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  try {
    const response = await fetch(endpointUrl, {
      method: 'POST',
      mode: 'cors',
      credentials: 'omit',
      headers: {
        'Content-Type': 'text/plain;charset=utf-8',
      },
      body: JSON.stringify(bodyObject),
      signal: controller.signal,
    });

    clearTimeout(timeoutId);

    if (!response.ok) {
      return {
        ok: false,
        errorMessage: `Google Sheets endpoint returned HTTP ${response.status}.`,
      };
    }

    const rawText = await response.text();
    if (!rawText.trim()) {
      return { ok: true };
    }

    try {
      const parsed = JSON.parse(rawText) as {
        ok?: boolean;
        success?: boolean;
        status?: string;
        duplicate?: boolean;
        error?: string;
      };
      if (parsed.ok === false || parsed.success === false || parsed.status === 'error') {
        return {
          ok: false,
          errorMessage: parsed.error || 'Google Sheets rejected the submission.',
        };
      }
      return {
        ok: true,
        duplicate: Boolean(parsed.duplicate),
      };
    } catch {
      // Non-JSON 200 response (for example, an HTML Google login screen if Web App access isn't set to Anyone)
      if (rawText.includes('accounts.google.com') || rawText.includes('<!DOCTYPE html>')) {
        return {
          ok: false,
          errorMessage:
            'Google Apps Script endpoint returned an HTML page instead of JSON. Please verify Web App access is set to "Anyone".',
        };
      }
      return { ok: true };
    }
  } catch (err) {
    clearTimeout(timeoutId);
    const isTimeout = err instanceof Error && err.name === 'AbortError';
    return {
      ok: false,
      errorMessage: isTimeout
        ? 'Request timed out while saving to Google Sheets.'
        : 'Could not reach the Google Sheets endpoint (network or CORS error).',
    };
  }
}

export async function submitEnquiryToGoogleSheets(
  input: ScrapRootEnquiryInput,
  config: BusinessConfig
): Promise<EnquirySubmissionResult> {
  const cleanMobile = normalizeIndianMobile(input.mobileNumber);
  const nowIso = new Date().toISOString();
  const enquiryId = input.existingEnquiryId || generateEnquiryId('SR');
  const sourcePage =
    typeof window !== 'undefined' ? window.location.pathname || '/' : '/';
  const referrer =
    typeof document !== 'undefined' ? document.referrer?.slice(0, 200) || '' : '';
  const utm = readUtmParams();

  const idempotencyKey = createIdempotencyKey(
    cleanMobile,
    input.model,
    input.locationCity,
    input.vehicleType
  );

  const payload: NormalizedEnquiryPayload = {
    recordType: 'ENQUIRY',
    enquiryId,
    idempotencyKey,
    timestamp: nowIso,
    customerName: input.customerName.trim().slice(0, 100),
    mobileNumber: cleanMobile,
    vehicleType: input.vehicleType,
    manufacturer: (input.manufacturer || 'Not specified').trim().slice(0, 80),
    model: input.model.trim().slice(0, 150),
    variant: (input.variant || '').trim().slice(0, 80),
    manufacturingYear: (input.manufacturingYear || 'Not specified').trim().slice(0, 30),
    vehicleCondition: (input.vehicleCondition || 'Not specified').trim().slice(0, 60),
    rcAvailability: (input.rcAvailability || 'Not specified').trim().slice(0, 60),
    locationCity: input.locationCity.trim().slice(0, 120),
    sourcePage,
    sourceForm: input.sourceForm,
    referrer,
    utmSource: utm.utmSource,
    utmMedium: utm.utmMedium,
    utmCampaign: utm.utmCampaign,
    contactConsent: true,
    consentTimestamp: nowIso,
  };

  const whatsappMessage = buildEnquiryWhatsAppMessage(payload);
  const whatsappUrl = buildWhatsAppLink(
    config.whatsappNumber || VERIFIED_WHATSAPP_NUMBER,
    whatsappMessage
  );

  const endpointUrl = resolveGoogleSheetsEndpoint(config);

  if (!endpointUrl) {
    return {
      status: 'not_configured',
      enquiryId,
      payload,
      whatsappUrl,
      whatsappMessage,
      errorMessage:
        'Google Sheets logging is not connected yet. Please tap "Send on WhatsApp" below or call +91 85069 25495 so our team receives your enquiry immediately.',
    };
  }

  const remote = await postToGoogleAppsScript(
    endpointUrl,
    payload as unknown as Record<string, unknown>
  );

  if (!remote.ok) {
    return {
      status: 'failed',
      enquiryId,
      payload,
      whatsappUrl,
      whatsappMessage,
      errorMessage:
        remote.errorMessage ||
        'We could not confirm saving your enquiry to Google Sheets right now. Please retry or send directly on WhatsApp.',
    };
  }

  markIdempotencyKeySubmitted(idempotencyKey);
  recordSubmitTimestamp(LAST_SUBMIT_TS_KEY);

  return {
    status: 'saved',
    enquiryId,
    payload,
    whatsappUrl,
    whatsappMessage,
    duplicateDetected: remote.duplicate,
  };
}

export async function submitCustomerReviewToGoogleSheets(
  input: CustomerReviewFeedbackInput,
  config: BusinessConfig
): Promise<CustomerReviewSubmissionResult> {
  const reviewId = generateEnquiryId('SRV');

  if (input.honeypotValue && input.honeypotValue.trim().length > 0) {
    return {
      status: 'failed',
      reviewId,
      errorMessage: 'Automated submission detected.',
    };
  }

  const cooldownError = checkRateLimitCooldown(LAST_REVIEW_TS_KEY);
  if (cooldownError) {
    return {
      status: 'failed',
      reviewId,
      errorMessage: cooldownError,
    };
  }

  const name = input.customerName.trim();
  const vehicleModel = input.vehicleModel.trim();
  const locality = input.locality.trim();
  const feedback = input.feedback.trim();

  if (name.length < 2 || name.length > 80) {
    return { status: 'failed', reviewId, errorMessage: 'Please enter your name or initials.' };
  }
  if (vehicleModel.length < 2 || vehicleModel.length > 100) {
    return {
      status: 'failed',
      reviewId,
      errorMessage: 'Please enter the bike or scooty model you scrapped.',
    };
  }
  if (locality.length < 2 || locality.length > 100) {
    return {
      status: 'failed',
      reviewId,
      errorMessage: 'Please enter your Delhi NCR locality (e.g. Dwarka, Noida, Rohini).',
    };
  }
  if (feedback.length < 15 || feedback.length > 800) {
    return {
      status: 'failed',
      reviewId,
      errorMessage: 'Please write genuine feedback (between 15 and 800 characters).',
    };
  }
  if (!input.publishPermission) {
    return {
      status: 'failed',
      reviewId,
      errorMessage:
        'Please tick the consent box confirming your feedback is genuine and may be reviewed for publication.',
    };
  }

  const endpointUrl = resolveGoogleSheetsEndpoint(config);
  if (!endpointUrl) {
    return {
      status: 'not_configured',
      reviewId,
      errorMessage:
        'Online review storage (Google Sheets) is not connected yet. You can share your feedback directly via WhatsApp or Google Reviews.',
    };
  }

  const nowIso = new Date().toISOString();
  const idempotencyKey = `srv_${computeSimpleHash(
    `${name.toLowerCase()}|${vehicleModel.toLowerCase()}|${feedback.slice(0, 60).toLowerCase()}`
  )}`;

  const remote = await postToGoogleAppsScript(endpointUrl, {
    recordType: 'CUSTOMER_REVIEW',
    reviewId,
    idempotencyKey,
    timestamp: nowIso,
    customerName: name,
    vehicleModel,
    locality,
    feedback,
    publishPermission: true,
    moderationStatus: 'Pending Owner Verification',
    sourcePage: typeof window !== 'undefined' ? window.location.pathname || '/customer-reviews' : '/customer-reviews',
  });

  if (!remote.ok) {
    return {
      status: 'failed',
      reviewId,
      errorMessage:
        remote.errorMessage ||
        'Could not save your feedback to Google Sheets right now. Please try again or share via WhatsApp.',
    };
  }

  recordSubmitTimestamp(LAST_REVIEW_TS_KEY);
  return {
    status: 'saved',
    reviewId,
  };
}
