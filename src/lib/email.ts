/**
 * Contact-form notification email: HTML + plain-text versions, in a
 * minimalist "letter" layout (no card, no field labels).
 *
 * Email clients (Gmail especially) strip <style> tags and ignore most modern
 * CSS, so the layout is table-based with inline styles only. Colors are the
 * portfolio's own tokens from src/app/globals.css.
 *
 * Every piece of visitor input goes through escapeHtml() before it reaches the
 * HTML, so a name or message containing markup is shown as text, never run.
 *
 * Plain module with no imports, so it stays server-only through actions.ts.
 */

const colors = {
  bg: "#14161A", // --bg: page background
  border: "#2A2D33", // --border: footer rule
  text: "#F4F5F7", // --text: sender name
  muted: "#8B93A1", // --text-muted: meta row, email, footer
  body: "#C4C9D1", // light gray the site uses for experience bullets: message
  accent: "#E5484D", // --accent: short accent line
  accentText: "#FF6B6F", // --accent-hover: red text on dark (reply link)
};

const fontSans = "Inter, -apple-system, 'Segoe UI', Roboto, Arial, sans-serif";
const fontMono = "'JetBrains Mono', Consolas, Menlo, monospace";

export type ContactEmailInput = {
  name: string;
  email: string;
  /** Optional; the row is left out when empty. */
  company?: string;
  message: string;
  /** When the message was received. */
  sentAt: Date;
  /** Bare host shown in the footer, e.g. "jetherbagor-portfolio.vercel.app". */
  siteHost: string;
};

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/** Removes line breaks so visitor input can't add lines to an email header. */
function singleLine(value: string): string {
  return value.replace(/[\r\n]+/g, " ").trim();
}

function firstName(name: string): string {
  return singleLine(name).split(/\s+/)[0] || singleLine(name);
}

/** "DEC 5, 2026 · 1:32 AM" in Asia/Manila time. */
function formatManilaStamp(date: Date): string {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat("en-US", {
      timeZone: "Asia/Manila",
      month: "short",
      day: "numeric",
      year: "numeric",
      hour: "numeric",
      minute: "2-digit",
    })
      .formatToParts(date)
      .map((p) => [p.type, p.value]),
  );
  return `${parts.month} ${parts.day}, ${parts.year} · ${parts.hour}:${parts.minute} ${parts.dayPeriod}`.toUpperCase();
}

export function contactEmailSubject(name: string): string {
  return `New message from ${singleLine(name)} — Portfolio`;
}

export function contactEmailText({ name, email, company, message, sentAt, siteHost }: ContactEmailInput): string {
  const lines = [
    `JB / CONTACT · ${formatManilaStamp(sentAt)} (PHT)`,
    "",
    "New message from",
    singleLine(name),
    email,
  ];
  if (company?.trim()) lines.push(singleLine(company));
  lines.push(
    "",
    message,
    "",
    `Reply to ${firstName(name)}: reply to this email or write to ${email}`,
    "",
    "—",
    `Sent via ${siteHost}`,
  );
  return lines.join("\n");
}

export function contactEmailHtml({ name, email, company, message, sentAt, siteHost }: ContactEmailInput): string {
  const safeName = escapeHtml(singleLine(name));
  const safeFirst = escapeHtml(firstName(name));
  const safeEmail = escapeHtml(email);
  const safeCompany = company?.trim() ? escapeHtml(singleLine(company)) : "";
  const safeMessage = escapeHtml(message).replace(/\r?\n/g, "<br>");
  const safeStamp = escapeHtml(formatManilaStamp(sentAt));
  const safeHost = escapeHtml(siteHost.toUpperCase());
  const replyHref = escapeHtml(
    `mailto:${email}?subject=${encodeURIComponent("Re: your message on my portfolio")}`,
  );
  // Short preview line shown next to the subject in most inboxes.
  const preview = escapeHtml(singleLine(message).slice(0, 120));

  const spacer = (px: number) =>
    `<tr><td height="${px}" style="height:${px}px;font-size:0;line-height:0;">&nbsp;</td></tr>`;

  const companyRow = safeCompany
    ? `<tr><td style="padding-top:2px;font-family:${fontSans};font-size:15px;line-height:22px;color:${colors.muted};">${safeCompany}</td></tr>`
    : "";

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="dark">
<meta name="supported-color-schemes" content="dark">
<title>New message from ${safeName}</title>
</head>
<body style="margin:0;padding:0;background-color:${colors.bg};">
  <div style="display:none;max-height:0;overflow:hidden;opacity:0;color:${colors.bg};">${preview}</div>
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="${colors.bg}" style="background-color:${colors.bg};">
    <tr>
      <td align="center" bgcolor="${colors.bg}" style="padding:56px 24px 40px;background-color:${colors.bg};">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:560px;">
          <tr>
            <td>
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                <tr>
                  <td align="left" style="font-family:${fontMono};font-size:12px;line-height:18px;letter-spacing:0.08em;color:${colors.muted};">JB / CONTACT</td>
                  <td align="right" style="font-family:${fontMono};font-size:12px;line-height:18px;letter-spacing:0.08em;color:${colors.muted};white-space:nowrap;">${safeStamp}</td>
                </tr>
              </table>
            </td>
          </tr>
          ${spacer(48)}
          <tr>
            <td>
              <table role="presentation" cellpadding="0" cellspacing="0" border="0">
                <tr><td width="32" height="2" bgcolor="${colors.accent}" style="width:32px;height:2px;font-size:0;line-height:0;background-color:${colors.accent};">&nbsp;</td></tr>
              </table>
            </td>
          </tr>
          ${spacer(20)}
          <tr><td style="font-family:${fontSans};font-size:14px;line-height:20px;color:${colors.muted};">New message from</td></tr>
          <tr><td style="padding-top:6px;font-family:${fontSans};font-size:36px;line-height:42px;font-weight:600;letter-spacing:-0.02em;color:${colors.text};">${safeName}</td></tr>
          <tr><td style="padding-top:6px;font-family:${fontSans};font-size:15px;line-height:22px;color:${colors.muted};"><a href="mailto:${safeEmail}" style="color:${colors.muted};text-decoration:none;">${safeEmail}</a></td></tr>
          ${companyRow}
          ${spacer(44)}
          <tr><td style="font-family:${fontSans};font-size:18px;line-height:1.65;color:${colors.body};word-break:break-word;">${safeMessage}</td></tr>
          ${spacer(40)}
          <tr>
            <td style="font-family:${fontSans};font-size:15px;line-height:22px;">
              <a href="${replyHref}" style="display:inline-block;padding-bottom:2px;border-bottom:1px solid ${colors.accentText};color:${colors.accentText};font-weight:500;text-decoration:none;">Reply to ${safeFirst} &rarr;</a>
            </td>
          </tr>
          ${spacer(56)}
          <tr>
            <td style="border-top:1px solid ${colors.border};padding-top:20px;font-family:${fontMono};font-size:11px;line-height:16px;letter-spacing:0.08em;text-transform:uppercase;color:${colors.muted};">Sent via ${safeHost}</td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}
