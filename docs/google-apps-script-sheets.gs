/**
 * ============================================================================
 * SCRAP ROOT — GOOGLE SHEETS ENQUIRY & FEEDBACK RECEIVER (Google Apps Script)
 * Website: https://scraproot.com/
 * Business: SCRAP ROOT | +91 85069 25495 | E-114, Mayapuri, New Delhi
 * ============================================================================
 *
 * OWNER SETUP INSTRUCTIONS (5 Minutes, Zero Database / Zero Monthly Cost):
 * 1. Open Google Sheets (https://sheets.google.com) and create a new spreadsheet
 *    named "SCRAP ROOT Website Enquiries".
 * 2. Go to Extensions -> Apps Script.
 * 3. Delete any default code in Code.gs and paste this entire script.
 * 4. Click Save (Ctrl+S).
 * 5. Click Deploy -> New deployment -> Select type: Web app.
 *    - Description: SCRAP ROOT Production Enquiry Receiver v1
 *    - Execute as: Me (your Google account)
 *    - Who has access: Anyone
 * 6. Click Deploy, authorize access to your spreadsheet, and copy the Web App URL
 *    (it ends with /exec).
 * 7. Set VITE_GOOGLE_SHEETS_WEBHOOK_URL="https://script.google.com/macros/s/.../exec"
 *    in your build .env file (or paste it in Owner Configuration), rebuild dist/,
 *    and upload to Hostinger.
 *
 * SECURITY NOTES:
 * - No credentials or secrets are ever placed in frontend code.
 * - Uses Content-Type: text/plain;charset=utf-8 from the browser to avoid CORS
 *   OPTIONS preflight blocks on script.google.com.
 * - Prevents spreadsheet formula injection (=, +, -, @) and duplicate retries via
 *   idempotencyKey.
 */

var ENQUIRIES_SHEET_NAME = 'Enquiries';
var REVIEWS_SHEET_NAME = 'CustomerReviews';

var ENQUIRY_HEADERS = [
  'Timestamp (IST)',
  'Timestamp (ISO)',
  'Enquiry ID',
  'Customer Name',
  'Mobile Number',
  'Vehicle Type',
  'Manufacturer',
  'Model',
  'Variant',
  'Manufacturing Year',
  'Condition',
  'RC Availability',
  'Location / Area',
  'Source Page',
  'Source Form',
  'Contact Consent',
  'Consent Timestamp',
  'UTM Source',
  'UTM Medium',
  'UTM Campaign',
  'Referrer',
  'Idempotency Key',
  'Follow-Up Status'
];

var REVIEW_HEADERS = [
  'Timestamp (IST)',
  'Timestamp (ISO)',
  'Review ID',
  'Customer Name',
  'Vehicle Model',
  'Locality',
  'Feedback',
  'Publish Permission',
  'Moderation Status',
  'Source Page',
  'Idempotency Key'
];

function doGet() {
  return jsonResponse({
    ok: true,
    service: 'SCRAP ROOT Google Sheets Receiver',
    status: 'ready'
  });
}

function doPost(e) {
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000);
  } catch (lockErr) {
    return jsonResponse({ ok: false, error: 'Server busy. Please retry.' });
  }

  try {
    if (!e || !e.postData || !e.postData.contents) {
      return jsonResponse({ ok: false, error: 'Empty request payload.' });
    }

    var payload = JSON.parse(e.postData.contents);
    var ss = SpreadsheetApp.getActiveSpreadsheet();

    if (payload.recordType === 'CUSTOMER_REVIEW') {
      return handleCustomerReview(ss, payload);
    }
    return handleEnquiry(ss, payload);
  } catch (err) {
    return jsonResponse({
      ok: false,
      error: 'Invalid payload or spreadsheet error: ' + String(err)
    });
  } finally {
    lock.releaseLock();
  }
}

function handleEnquiry(ss, payload) {
  var name = cleanText(payload.customerName, 100);
  var mobile = String(payload.mobileNumber || '').replace(/[^\d]/g, '').slice(-10);
  var model = cleanText(payload.model, 150);
  var location = cleanText(payload.locationCity, 120);

  if (name.length < 2 || !/^[6-9]\d{9}$/.test(mobile) || model.length < 2 || location.length < 2) {
    return jsonResponse({ ok: false, error: 'Missing or invalid required enquiry fields.' });
  }
  if (payload.contactConsent !== true) {
    return jsonResponse({ ok: false, error: 'Contact consent is required.' });
  }

  var sheet = getOrCreateSheet(ss, ENQUIRIES_SHEET_NAME, ENQUIRY_HEADERS);
  var idempotencyKey = cleanText(payload.idempotencyKey, 64);

  // Deduplicate accidental double submissions using the Idempotency Key column (col 22)
  if (idempotencyKey && isDuplicateKey(sheet, 22, idempotencyKey)) {
    return jsonResponse({
      ok: true,
      duplicate: true,
      enquiryId: cleanText(payload.enquiryId, 40)
    });
  }

  var now = new Date();
  var istTime = Utilities.formatDate(now, 'Asia/Kolkata', 'yyyy-MM-dd HH:mm:ss');

  sheet.appendRow([
    istTime,
    cleanText(payload.timestamp || now.toISOString(), 40),
    safeCell(cleanText(payload.enquiryId, 40)),
    safeCell(name),
    safeCell('+91 ' + mobile),
    safeCell(cleanText(payload.vehicleType, 40)),
    safeCell(cleanText(payload.manufacturer, 80)),
    safeCell(model),
    safeCell(cleanText(payload.variant, 80)),
    safeCell(cleanText(payload.manufacturingYear, 30)),
    safeCell(cleanText(payload.vehicleCondition, 60)),
    safeCell(cleanText(payload.rcAvailability, 60)),
    safeCell(location),
    safeCell(cleanText(payload.sourcePage, 160)),
    safeCell(cleanText(payload.sourceForm, 60)),
    'YES',
    safeCell(cleanText(payload.consentTimestamp || now.toISOString(), 40)),
    safeCell(cleanText(payload.utmSource, 80)),
    safeCell(cleanText(payload.utmMedium, 80)),
    safeCell(cleanText(payload.utmCampaign, 80)),
    safeCell(cleanText(payload.referrer, 200)),
    safeCell(idempotencyKey),
    'New'
  ]);

  return jsonResponse({
    ok: true,
    duplicate: false,
    enquiryId: cleanText(payload.enquiryId, 40)
  });
}

function handleCustomerReview(ss, payload) {
  var name = cleanText(payload.customerName, 80);
  var vehicleModel = cleanText(payload.vehicleModel, 100);
  var locality = cleanText(payload.locality, 100);
  var feedback = cleanText(payload.feedback, 800);

  if (name.length < 2 || vehicleModel.length < 2 || locality.length < 2 || feedback.length < 15) {
    return jsonResponse({ ok: false, error: 'Missing or invalid feedback fields.' });
  }
  if (payload.publishPermission !== true) {
    return jsonResponse({ ok: false, error: 'Publish permission is required.' });
  }

  var sheet = getOrCreateSheet(ss, REVIEWS_SHEET_NAME, REVIEW_HEADERS);
  var idempotencyKey = cleanText(payload.idempotencyKey, 64);
  if (idempotencyKey && isDuplicateKey(sheet, 11, idempotencyKey)) {
    return jsonResponse({
      ok: true,
      duplicate: true,
      reviewId: cleanText(payload.reviewId, 40)
    });
  }

  var now = new Date();
  var istTime = Utilities.formatDate(now, 'Asia/Kolkata', 'yyyy-MM-dd HH:mm:ss');

  sheet.appendRow([
    istTime,
    cleanText(payload.timestamp || now.toISOString(), 40),
    safeCell(cleanText(payload.reviewId, 40)),
    safeCell(name),
    safeCell(vehicleModel),
    safeCell(locality),
    safeCell(feedback),
    'YES',
    'Pending Owner Verification',
    safeCell(cleanText(payload.sourcePage, 160)),
    safeCell(idempotencyKey)
  ]);

  return jsonResponse({
    ok: true,
    duplicate: false,
    reviewId: cleanText(payload.reviewId, 40)
  });
}

function getOrCreateSheet(ss, name, headers) {
  var sheet = ss.getSheetByName(name);
  if (!sheet) {
    sheet = ss.insertSheet(name);
    sheet.appendRow(headers);
    sheet.setFrozenRows(1);
    sheet.getRange(1, 1, 1, headers.length).setFontWeight('bold');
  } else if (sheet.getLastRow() === 0) {
    sheet.appendRow(headers);
    sheet.setFrozenRows(1);
    sheet.getRange(1, 1, 1, headers.length).setFontWeight('bold');
  }
  return sheet;
}

function isDuplicateKey(sheet, colIndex, key) {
  var lastRow = sheet.getLastRow();
  if (lastRow <= 1) return false;
  // Check the most recent 200 rows for fast O(1)-ish deduplication
  var startRow = Math.max(2, lastRow - 200);
  var numRows = lastRow - startRow + 1;
  var values = sheet.getRange(startRow, colIndex, numRows, 1).getValues();
  for (var i = 0; i < values.length; i++) {
    if (String(values[i][0]).trim() === key) {
      return true;
    }
  }
  return false;
}

function cleanText(value, maxLen) {
  if (value === null || value === undefined) return '';
  return String(value).replace(/\r\n/g, '\n').trim().slice(0, maxLen);
}

/**
 * Neutralizes spreadsheet formula injection (=, +, -, @) while keeping phone numbers readable.
 */
function safeCell(text) {
  if (!text) return '';
  var str = String(text);
  if (/^[=+\-@\t\r]/.test(str)) {
    return "'" + str;
  }
  return str;
}

function jsonResponse(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(
    ContentService.MimeType.JSON
  );
}
