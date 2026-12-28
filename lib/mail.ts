// Sends mail through an ordinary mailbox. Set SMTP_HOST, SMTP_PORT, SMTP_USER and SMTP_PASS on the server.
import nodemailer from 'nodemailer';
import { typeLabel, type RegistrationInput } from '@/lib/businesses';

const sendTo = 'hello@tumakuru360.in';

export async function emailRegistration(r: RegistrationInput) {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) throw new Error('Email is not set up: SMTP_HOST, SMTP_USER or SMTP_PASS is missing');

  const port = Number(SMTP_PORT || 587);
  const transport = nodemailer.createTransport({
    host: SMTP_HOST,
    port,
    secure: port === 465,
    requireTLS: port !== 465, // never send the password over an open connection
    auth: { user: SMTP_USER, pass: SMTP_PASS },
    connectionTimeout: 8000,
    greetingTimeout: 8000,
    socketTimeout: 10000,
  });
  await transport.sendMail({
    from: { name: 'Bhargav Engineering website', address: SMTP_USER },
    to: sendTo,
    ...(r.email && { replyTo: { name: r.ownerName, address: r.email } }),
    subject: `New Tumakuru360 request: ${r.businessName}`,
    text: [
      `Business: ${r.businessName}`,
      `Type: ${typeLabel(r)}`,
      `Name: ${r.ownerName}`,
      `Phone: ${r.phone}`,
      `WhatsApp: https://wa.me/${r.phone.slice(1)}`,
      `Email: ${r.email || 'not given'}`,
      '',
      r.about ? `About the business:\n${r.about}` : 'They left "About the business" empty.',
      '',
      r.email ? 'Reply to this email to answer them.' : 'They gave no email, so call or WhatsApp them. A reply to this email will not reach them.',
    ].join('\n'),
  });
}
