import { Resend } from "resend";

let _resend: Resend | null = null;
function resend(): Resend {
  if (!_resend) _resend = new Resend(process.env.RESEND_API_KEY ?? "");
  return _resend;
}

const FROM_EMAIL =
  process.env.RESEND_FROM_EMAIL ?? "hello@example.com";
const REPLY_TO =
  process.env.RESEND_REPLY_TO ?? "hello@example.com";
const SITE_NAME = process.env.NEXT_PUBLIC_SITE_NAME ?? "My Site";

// ============================================================
// Inquiry Email
// ============================================================
interface SendInquiryEmailParams {
  name: string;
  email: string;
  phone?: string;
  message: string;
  propertySlug?: string;
  propertyName?: string;
  checkIn?: string;
  checkOut?: string;
  guests?: number;
}

export async function sendInquiryEmail(params: SendInquiryEmailParams) {
  const {
    name,
    email,
    phone,
    message,
    propertySlug,
    propertyName,
    checkIn,
    checkOut,
    guests,
  } = params;

  const subject = propertyName
    ? `New inquiry: ${propertyName}`
    : `New inquiry from ${name}`;

  const propertyLine = propertyName
    ? `<p><strong>Subject:</strong> ${propertyName} (${propertySlug})</p>`
    : "";
  const datesLine =
    checkIn && checkOut
      ? `<p><strong>Dates:</strong> ${checkIn} → ${checkOut}</p>`
      : "";
  const guestsLine = guests
    ? `<p><strong>Guests:</strong> ${guests}</p>`
    : "";
  const phoneLine = phone ? `<p><strong>Phone:</strong> ${phone}</p>` : "";

  // Send internal notification
  await resend().emails.send({
    from: FROM_EMAIL,
    to: REPLY_TO,
    replyTo: email,
    subject,
    html: `
      <h2>${subject}</h2>
      <p><strong>Name:</strong> ${name}</p>
      <p><strong>Email:</strong> ${email}</p>
      ${phoneLine}
      ${propertyLine}
      ${datesLine}
      ${guestsLine}
      <hr />
      <h3>Message:</h3>
      <p>${message.replace(/\n/g, "<br>")}</p>
    `,
  });

  // Send confirmation to sender
  await resend().emails.send({
    from: FROM_EMAIL,
    to: email,
    replyTo: REPLY_TO,
    subject: `We received your message — ${SITE_NAME}`,
    html: `
      <h2>Thanks for reaching out, ${name}!</h2>
      <p>We've received your message and will get back to you within 24 hours.</p>
      ${propertyName ? `<p>You enquired about: <strong>${propertyName}</strong></p>` : ""}
      ${checkIn && checkOut ? `<p>Dates: ${checkIn} → ${checkOut}</p>` : ""}
      <br>
      <p>Warm regards,<br>The ${SITE_NAME} Team</p>
    `,
  });
}

// ============================================================
// Purchase Confirmation Email
// ============================================================
interface SendPurchaseConfirmationEmailParams {
  to: string;
  name: string;
  productName: string;
  sessionId: string;
  total: number;
}

export async function sendPurchaseConfirmationEmail(
  params: SendPurchaseConfirmationEmailParams
) {
  const { to, name, productName, sessionId, total } = params;

  await resend().emails.send({
    from: FROM_EMAIL,
    to,
    replyTo: REPLY_TO,
    subject: `Purchase Confirmed — ${productName}`,
    html: `
      <h2>Your purchase is confirmed!</h2>
      <p>Dear ${name},</p>
      <p>Thank you for your purchase from ${SITE_NAME}.</p>
      <hr />
      <h3>Order Details</h3>
      <p><strong>Product:</strong> ${productName}</p>
      <p><strong>Total paid:</strong> $${total.toFixed(2)} USD</p>
      <p><strong>Reference:</strong> ${sessionId.slice(0, 20)}...</p>
      <hr />
      <p>If you have any questions, reply to this email.</p>
      <br>
      <p>Warm regards,<br>The ${SITE_NAME} Team</p>
    `,
  });

  await resend().emails.send({
    from: FROM_EMAIL,
    to: REPLY_TO,
    subject: `New purchase: ${productName}`,
    html: `
      <h2>New Purchase</h2>
      <p><strong>Customer:</strong> ${name} (${to})</p>
      <p><strong>Product:</strong> ${productName}</p>
      <p><strong>Total:</strong> $${total.toFixed(2)} USD</p>
      <p><strong>Session:</strong> ${sessionId}</p>
    `,
  });
}
