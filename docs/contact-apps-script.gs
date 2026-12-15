/**
 * Contact form backend (Google Apps Script).
 *
 * Setup:
 * 1. Create a Google Sheet. Add headers in row 1: Timestamp | Name | Email | Favorite color | Message
 * 2. Extensions > Apps Script. Paste this file.
 * 3. Deploy > New deployment > type "Web app". Execute as: Me. Who has access: Anyone.
 *    The access value must be "Anyone", not "Anyone with a Google account" or "Only myself".
 * 4. Authorize when prompted, copy the Web app URL ending in "/exec" (not "/dev").
 * 5. Set CONTACT_WEBHOOK_URL to that URL in .env.local and in Vercel project env vars.
 * After editing this script, use Deploy > Manage deployments > edit > New version.
 *
 * Prize claims use the same payload. The selected sticker is written to
 * "Favorite color" and the sticker plus mailing address are written to
 * "Message", so no Apps Script redeploy is needed for the prize flow.
 */
function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    sheet.appendRow([new Date(), data.name, data.email, data.favoriteColor, data.message]);

    MailApp.sendEmail({
      to: Session.getEffectiveUser().getEmail(),
      replyTo: data.email,
      subject: 'Turf Surf contact: ' + data.name,
      body:
        'Name: ' + data.name + '\n' +
        'Email: ' + data.email + '\n' +
        'Favorite color: ' + (data.favoriteColor || '-') + '\n\n' +
        data.message,
    });

    return ContentService.createTextOutput(JSON.stringify({ ok: true }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ ok: false, error: String(err) }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
