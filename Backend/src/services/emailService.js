import nodemailer from 'nodemailer';

const escapeHtml = (value = '') =>
  String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

const createTransporter = () => {
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  if (!user || !pass) {
    return null;
  }

  const host = process.env.SMTP_HOST || 'smtp.gmail.com';
  const port = Number(process.env.SMTP_PORT || 587);

  return nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: { user, pass },
  });
};

export const sendContactEmail = async ({ name, email, subject, message }) => {
  const transporter = createTransporter();
  const recipient = process.env.CONTACT_RECEIVER_EMAIL || 'sriharidev07@gmail.com';

  if (!transporter) {
    console.warn('[emailService] SMTP_USER / SMTP_PASS not set; skipping email notification.');
    return { sent: false, skipped: true };
  }

  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeSubject = escapeHtml(subject || 'Portfolio enquiry');
  const safeMessage = escapeHtml(message).replace(/\n/g, '<br/>');

  await transporter.sendMail({
    from: `"${name} via Portfolio" <${process.env.SMTP_FROM || process.env.SMTP_USER}>`,
    to: recipient,
    replyTo: email,
    subject: `[Portfolio Contact] ${subject || 'New Enquiry'} — ${name}`,
    text: `New message from ${name} (${email})\n\nSubject: ${subject || 'Portfolio enquiry'}\n\n${message}`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; color: #1C1917;">
        <h2 style="margin-bottom: 8px;">New Portfolio Connect Message</h2>
        <p style="margin: 4px 0;"><strong>From:</strong> ${safeName} (${safeEmail})</p>
        <p style="margin: 4px 0;"><strong>Subject:</strong> ${safeSubject}</p>
        <hr style="border: none; border-top: 1px solid #E7E0D6; margin: 16px 0;" />
        <p style="line-height: 1.6;">${safeMessage}</p>
      </div>
    `,
  });

  return { sent: true, skipped: false };
};
