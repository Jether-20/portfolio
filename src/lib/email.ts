/**
 * Contact-form notification email: HTML + plain-text versions.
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
  card: "#1B1E23", // --bg-elevated: card background
  border: "#2A2D33", // --border
  text: "#F4F5F7", // --text: primary text
  muted: "#8B93A1", // --text-muted: labels, footer
  accent: "#E5484D", // --accent: bars, button
  accentText: "#FF6B6F", // --accent-hover: red text on dark (better contrast)
};

const fontSans =
  "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif";
const fontMono = "'SFMono-Regular', Consolas, 'Liberation Mono', Menlo, monospace";

export type ContactEmailInput = {
  name: string;
  email: string;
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

function formatManilaTime(date: Date): string {
  const formatted = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Manila",
    dateStyle: "long",
    timeStyle: "short",
  }).format(date);
  return `${formatted} (PHT)`;
}

export function contactEmailSubject(name: string): string {
  return `New message from ${singleLine(name)} — Portfolio`;
}

export function contactEmailText({ name, email, message, sentAt, siteHost }: ContactEmailInput): string {
  return [
    "NEW MESSAGE",
    `From ${singleLine(name)}`,
    "",
    `Name:  ${singleLine(name)}`,
    `Email: ${email}`,
    `Sent:  ${formatManilaTime(sentAt)}`,
    "",
    "Message:",
    message,
    "",
    `Reply directly to this email to answer ${singleLine(name)}.`,
    "",
    "—",
    `Sent from ${siteHost}`,
  ].join("\n");
}

export function contactEmailHtml({ name, email, message, sentAt, siteHost }: ContactEmailInput): string {
  const safeName = escapeHtml(singleLine(name));
  const safeEmail = escapeHtml(email);
  const safeMessage = escapeHtml(message).replace(/\r?\n/g, "<br>");
  const safeSent = escapeHtml(formatManilaTime(sentAt));
  const safeHost = escapeHtml(siteHost);
  const replyHref = escapeHtml(
    `mailto:${email}?subject=${encodeURIComponent(`Re: your message on my portfolio`)}`,
  );
  // Short preview line shown next to the subject in most inboxes.
  const preview = escapeHtml(singleLine(message).slice(0, 120));

  const row = (label: string, value: string) => `
              <tr>
                <td width="72" valign="top" style="padding:6px 0;font-family:${fontMono};font-size:12px;line-height:20px;letter-spacing:1px;text-transform:uppercase;color:${colors.muted};">${label}</td>
                <td valign="top" style="padding:6px 0;font-family:${fontSans};font-size:15px;line-height:20px;color:${colors.text};">${value}</td>
              </tr>`;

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
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:${colors.bg};">
    <tr>
      <td align="center" style="padding:40px 16px;">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:560px;background-color:${colors.card};border:1px solid ${colors.border};border-radius:8px;overflow:hidden;">
          <tr>
            <td height="4" style="height:4px;line-height:4px;font-size:0;background-color:${colors.accent};">&nbsp;</td>
          </tr>
          <tr>
            <td style="padding:32px 32px 8px;">
              <p style="margin:0;font-family:${fontMono};font-size:12px;line-height:16px;letter-spacing:2px;text-transform:uppercase;color:${colors.accentText};">New message</p>
              <h1 style="margin:12px 0 0;font-family:${fontSans};font-size:24px;line-height:32px;font-weight:700;color:${colors.text};">From ${safeName}</h1>
            </td>
          </tr>
          <tr>
            <td style="padding:16px 32px 0;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border-top:1px solid ${colors.border};border-bottom:1px solid ${colors.border};">
                <tr><td colspan="2" height="10" style="height:10px;font-size:0;line-height:0;">&nbsp;</td></tr>${row("Name", safeName)}${row(
                  "Email",
                  `<a href="mailto:${safeEmail}" style="color:${colors.text};text-decoration:underline;">${safeEmail}</a>`,
                )}${row("Sent", safeSent)}
                <tr><td colspan="2" height="10" style="height:10px;font-size:0;line-height:0;">&nbsp;</td></tr>
              </table>
            </td>
          </tr>
          <tr>
            <td style="padding:24px 32px 0;">
              <p style="margin:0 0 10px;font-family:${fontMono};font-size:12px;line-height:16px;letter-spacing:1px;text-transform:uppercase;color:${colors.muted};">Message</p>
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                <tr>
                  <td style="border-left:3px solid ${colors.accent};padding:4px 0 4px 16px;font-family:${fontSans};font-size:15px;line-height:24px;color:${colors.text};word-break:break-word;">${safeMessage}</td>
                </tr>
              </table>
            </td>
          </tr>
          <tr>
            <td style="padding:32px 32px 36px;">
              <table role="presentation" cellpadding="0" cellspacing="0" border="0">
                <tr>
                  <td style="background-color:${colors.accent};border-radius:2px;">
                    <a href="${replyHref}" style="display:inline-block;padding:14px 28px;font-family:${fontSans};font-size:15px;line-height:20px;font-weight:700;color:${colors.bg};text-decoration:none;">Reply to ${safeName}</a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
        </table>
        <p style="margin:20px 0 0;font-family:${fontSans};font-size:12px;line-height:18px;color:${colors.muted};">Sent from ${safeHost}</p>
      </td>
    </tr>
  </table>
</body>
</html>`;
}
