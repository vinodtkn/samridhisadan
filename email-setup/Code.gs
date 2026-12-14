/**
 * Samridhi Sadan - enquiry mailer (Google Apps Script web app)
 * Receives the website form and emails it to the owner from the owner's own Gmail.
 */
const TO_EMAIL = 'samridhisadanstays@gmail.com';

function doPost(e) {
  try {
    const p = (e && e.parameter) || {};

    // Honeypot: real visitors never fill this hidden field, bots usually do.
    if (p.website) return reply_({ ok: true });

    const name = clean_(p.name) || 'Website visitor';
    const contact = clean_(p.contact);
    // Ignore blank or bot requests: a real enquiry always has an email or a phone number.
    const hasEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact);
    const hasPhone = (clean_(p.phone || contact).replace(/\D/g, '').length >= 8);
    if (!hasEmail && !hasPhone) return reply_({ ok: false, error: 'missing contact' });

    const subject = '[Samridhi Sadan] ' + (clean_(p.subject) || 'New enquiry');

    const rows = [
      ['Name', name],
      ['Company / space', clean_(p.company)],
      ['Phone or email', contact],
      ['Interested in', clean_(p.interest)],
      ['Notes', clean_(p.notes)],
      ['Full message', clean_(p.message)]
    ].filter(function (r) { return r[1]; });

    const html =
      '<h3>New enquiry from the Samridhi Sadan website</h3><table cellpadding="6">' +
      rows.map(function (r) {
        return '<tr><td><b>' + r[0] + '</b></td><td>' + esc_(r[1]) + '</td></tr>';
      }).join('') + '</table>';

    const options = { to: TO_EMAIL, subject: subject, htmlBody: html, name: 'Samridhi Sadan website' };
    if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact)) options.replyTo = contact; // reply goes to the guest

    MailApp.sendEmail(options);
    return reply_({ ok: true });
  } catch (err) {
    return reply_({ ok: false, error: String(err) });
  }
}

// Visiting the web app URL in a browser shows this, so you can check it is live.
function doGet() {
  return reply_({ ok: true, service: 'Samridhi Sadan enquiries' });
}

function clean_(v) { return String(v || '').replace(/\s+/g, ' ').trim().slice(0, 2000); }
function esc_(s) { return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
function reply_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
