import { SITE_URL } from '../../src/constants/contact.js';
import { OCCASION_DETAILS } from '../../src/constants/occasions.js';
import { formatLongDate } from '../../src/design-system/primitives/date-field/calendar-dates.js';
import type { BookingValues } from '../../src/modules/booking/schema/booking-schema.js';

import { EMAIL_COLOURS } from './email-colours.js';
import { escapeHtml } from './escape-html.js';
import { readReach } from './reach.js';

const FONT = "Archivo, 'Helvetica Neue', Helvetica, Arial, sans-serif";
const PAPER = '#ffffff';
const NIGHT = '#08070a';
const PHONE_STYLES = `
  @media (max-width: 480px) {
    .shell { padding: 0 !important; }
    .side { padding-left: 22px !important; padding-right: 22px !important; }
    .title { font-size: 40px !important; }
    .label, .value { display: block !important; width: 100% !important; }
    .label { padding: 14px 0 0 !important; }
    .value { padding: 2px 0 14px !important; border-top: 0 !important; }
    .button { display: block !important; text-align: center !important; }
  }`;

export interface BookingEmail {
  subject: string;
  html: string;
  text: string;
}

const detailRow = (label: string, value: string, index: number) => {
  const line = index > 0 ? 'border-top:1px solid #d9d6dc;' : '';
  return `
              <tr>
                <td class="label" width="150" valign="top" style="padding:16px 12px 16px 0;${line}font:600 15px/1.5 ${FONT};color:#5d5762;">${label}</td>
                <td class="value" valign="top" style="padding:16px 0;${line}font:600 18px/1.4 ${FONT};color:${NIGHT};word-break:break-word;">${value}</td>
              </tr>`;
};

const noteBlock = (note: string) =>
  note &&
  `
          <tr>
            <td class="side" style="padding:0 40px 32px;">
              <p style="margin:0 0 6px;font:600 15px/1.5 ${FONT};color:#5d5762;">Anything Bob should know</p>
              <p style="margin:0;font:400 18px/1.5 ${FONT};color:${NIGHT};word-break:break-word;">${escapeHtml(note).replace(/\r?\n/g, '<br>')}</p>
            </td>
          </tr>`;

/** Tables and inline styles, because that is what every email app, Outlook included, can lay out. */
export const createBookingEmail = (request: BookingValues): BookingEmail => {
  const { occasion, date, place, name, reach, note } = request;
  const { ground, ink, accent } = EMAIL_COLOURS[occasion];
  const occasionName = OCCASION_DETAILS[occasion].name;
  const day = formatLongDate(date);
  const subject = `${occasionName}, ${day}: ${name}`.replace(/\s+/g, ' ');
  const contact = readReach(reach, `Your ${occasionName.toLowerCase()} booking with Bob Shotit`);

  const details: [string, string][] = [
    ['Date', day],
    ['Place', place],
    ['Name', name],
    ['Phone or email', reach],
  ];

  const html = `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="color-scheme" content="light">
    <meta name="supported-color-schemes" content="light">
    <title>${escapeHtml(subject)}</title>
    <style>${PHONE_STYLES}
    </style>
  </head>
  <body style="margin:0;padding:0;background:#efecf1;">
    <div style="display:none;max-height:0;overflow:hidden;">${escapeHtml(`${name} wants to book ${day} in ${place}.`)}</div>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#efecf1;">
      <tr>
        <td class="shell" align="center" style="padding:32px 16px;">
          <table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:600px;background:${PAPER};">
          <tr>
            <td class="side" bgcolor="${ground}" style="padding:36px 40px 40px;background:${ground};">
              <img src="${SITE_URL}/email/logo-${occasion}.png" width="128" height="74" alt="Bob Shotit" style="display:block;border:0;width:128px;height:74px;font:700 24px/1.2 ${FONT};color:${ink};">
              <p style="margin:44px 0 6px;font:400 18px/1.4 ${FONT};color:${ink};">New booking request</p>
              <h1 class="title" style="margin:0;font:800 56px/1 ${FONT};letter-spacing:-1.5px;color:${ink};">${occasionName}</h1>
            </td>
          </tr>
          <tr>
            <td height="8" bgcolor="${accent}" style="height:8px;font-size:0;line-height:0;background:${accent};">&nbsp;</td>
          </tr>
          <tr>
            <td class="side" style="padding:24px 40px 16px;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">${details
                .map(([label, value], index) => detailRow(label, escapeHtml(value), index))
                .join('')}
              </table>
            </td>
          </tr>${noteBlock(note)}
          <tr>
            <td class="side" style="padding:8px 40px 44px;">
              <a class="button" href="${escapeHtml(contact.href)}" style="display:inline-block;padding:18px 28px;background:${NIGHT};color:${PAPER};font:650 17px/1 ${FONT};text-decoration:none;">${contact.action}</a>
            </td>
          </tr>
          <tr>
            <td class="side" bgcolor="${NIGHT}" style="padding:24px 40px;background:${NIGHT};font:400 15px/1.5 ${FONT};color:#f5f2f7;">
              Sent from the booking form at <a href="${SITE_URL}/book" style="color:#f5f2f7;">${new URL(SITE_URL).host}</a>
            </td>
          </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;

  const text = [
    `New booking request: ${occasionName}`,
    '',
    ...details.map(([label, value]) => `${label}: ${value}`),
    ...(note ? ['', `Anything Bob should know: ${note}`] : []),
  ].join('\n');

  return { subject, html, text };
};
