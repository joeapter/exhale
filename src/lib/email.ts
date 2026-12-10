import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST ?? "smtp.migadu.com",
  port: Number(process.env.SMTP_PORT ?? 465),
  secure: true,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

const FROM = `EXHALE <${process.env.SMTP_USER ?? "booking@exhale.co.il"}>`;
const ADMIN = process.env.EMAIL_TO ?? "booking@exhale.co.il";

function formatPaymentAmount(amount: number, currency: string) {
  return new Intl.NumberFormat(currency === "ILS" ? "he-IL" : "en-US", {
    style: "currency",
    currency,
    minimumFractionDigits: currency === "ILS" ? 0 : 2,
    maximumFractionDigits: currency === "ILS" ? 0 : 2,
  }).format(amount / 100);
}

export async function sendPaymentConfirmation(data: {
  firstName: string;
  email: string;
  retreatTitle: string;
  packageName?: string | null;
  confirmationRef?: string | null;
  chargedAmount: number;
  chargedCurrency: string;
  ilsCredit: number;
  balanceIls: number;
}) {
  await transporter.sendMail({
    from: FROM,
    to: data.email,
    subject: `Payment received — ${data.retreatTitle}`,
    html: `
      <div style="font-family: Georgia, serif; max-width: 560px; margin: 0 auto; color: #3D2E22;">
        <p style="font-size: 1.5rem; font-weight: 300;">${data.firstName},</p>
        <p style="line-height: 1.8;">We received your payment of <strong>${formatPaymentAmount(data.chargedAmount, data.chargedCurrency)}</strong> for ${data.retreatTitle}.</p>
        <p style="line-height: 1.8;">
          <strong>Package:</strong> ${data.packageName ?? "Retreat reservation"}<br>
          <strong>ILS credit:</strong> ${formatPaymentAmount(data.ilsCredit, "ILS")}<br>
          <strong>Reference:</strong> ${data.confirmationRef ?? "—"}<br>
          <strong>Remaining balance:</strong> ${formatPaymentAmount(data.balanceIls, "ILS")}
        </p>
        ${data.balanceIls > 0 ? '<p style="line-height: 1.8;">Your remaining balance is due at the end of the retreat.</p>' : '<p style="line-height: 1.8;">Your reservation is paid in full.</p>'}
        <p style="line-height: 1.8;">— The EXHALE Team</p>
      </div>
    `,
  });
}

export async function sendPaymentNotification(data: {
  name: string;
  retreatTitle: string;
  chargedAmount: number;
  chargedCurrency: string;
  ilsCredit: number;
  balanceIls: number;
  registrationId: string;
}) {
  await transporter.sendMail({
    from: FROM,
    to: ADMIN,
    subject: `Payment received: ${data.name} — ${data.retreatTitle}`,
    html: `
      <div style="font-family: monospace; max-width: 560px; margin: 0 auto; color: #3D2E22;">
        <h2 style="font-family: Georgia, serif; font-weight: 300;">Payment received</h2>
        <p>${data.name} paid <strong>${formatPaymentAmount(data.chargedAmount, data.chargedCurrency)}</strong>.</p>
        <p>ILS credit: ${formatPaymentAmount(data.ilsCredit, "ILS")}<br>Remaining balance: ${formatPaymentAmount(data.balanceIls, "ILS")}</p>
        <p><a href="${process.env.NEXT_PUBLIC_URL ?? "https://www.exhale.co.il"}/admin/registrations/${data.registrationId}">Open registration</a></p>
      </div>
    `,
  });
}

// ── Registration: confirmation to guest ───────────────────────────────────────
export async function sendRegistrationConfirmation(data: {
  firstName: string;
  lastName: string;
  email: string;
  packageName: string;
  paymentType: string;
  amountDue: number;
  confirmationRef: string;
}) {
  const amount = new Intl.NumberFormat("he-IL", {
    style: "currency",
    currency: "ILS",
    minimumFractionDigits: 0,
  }).format(data.amountDue / 100);

  await transporter.sendMail({
    from: FROM,
    to: data.email,
    subject: `Your place is reserved — EXHALE`,
    html: `
      <div style="font-family: Georgia, serif; max-width: 560px; margin: 0 auto; color: #3D2E22;">
        <p style="font-size: 1.5rem; font-weight: 300; margin-bottom: 1.5rem;">
          ${data.firstName},
        </p>
        <p style="line-height: 1.8; margin-bottom: 1rem;">
          Your place at <strong>EXHALE</strong> is reserved.
        </p>
        <p style="line-height: 1.8; margin-bottom: 1rem;">
          <strong>Package:</strong> ${data.packageName}<br>
          <strong>Payment:</strong> ${data.paymentType === "DEPOSIT" ? "Deposit" : "Full payment"} — ${amount}<br>
          <strong>Reference:</strong> ${data.confirmationRef}
        </p>
        <p style="line-height: 1.8; margin-bottom: 1rem;">
          We'll be in touch shortly with arrival details, a packing list, and everything you need to know.
        </p>
        <p style="line-height: 1.8; margin-bottom: 2rem;">
          If you have any questions in the meantime, reply to this email or reach us at booking@exhale.co.il.
        </p>
        <p style="line-height: 1.8; color: #7A6A5A; font-style: italic;">
          We can't wait to welcome you to the forest.
        </p>
        <p style="line-height: 1.8;">— The EXHALE Team</p>
        <hr style="border: none; border-top: 1px solid #E4D8C9; margin: 2rem 0;">
        <p style="font-size: 0.75rem; color: #9B8F84;">
          EXHALE · exhale.co.il · booking@exhale.co.il
        </p>
      </div>
    `,
  });
}

// ── Registration: notification to admin ───────────────────────────────────────
export async function sendRegistrationNotification(data: {
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  packageName: string;
  paymentType: string;
  amountDue: number;
  confirmationRef: string;
  roomingPref: string;
  dietaryNeeds?: string;
  healthNotes?: string;
  additionalNotes?: string;
  emergencyName: string;
  emergencyPhone: string;
  emergencyRel?: string;
}) {
  const amount = new Intl.NumberFormat("he-IL", {
    style: "currency",
    currency: "ILS",
    minimumFractionDigits: 0,
  }).format(data.amountDue / 100);

  await transporter.sendMail({
    from: FROM,
    to: ADMIN,
    subject: `New registration: ${data.firstName} ${data.lastName} — ${data.packageName}`,
    html: `
      <div style="font-family: monospace; max-width: 560px; margin: 0 auto; color: #3D2E22;">
        <h2 style="font-family: Georgia, serif; font-weight: 300;">New Registration</h2>
        <table style="width: 100%; border-collapse: collapse;">
          <tr><td style="padding: 4px 8px; color: #7A6A5A;">Ref</td><td style="padding: 4px 8px;">${data.confirmationRef}</td></tr>
          <tr><td style="padding: 4px 8px; color: #7A6A5A;">Name</td><td style="padding: 4px 8px;">${data.firstName} ${data.lastName}</td></tr>
          <tr><td style="padding: 4px 8px; color: #7A6A5A;">Email</td><td style="padding: 4px 8px;"><a href="mailto:${data.email}">${data.email}</a></td></tr>
          <tr><td style="padding: 4px 8px; color: #7A6A5A;">Phone</td><td style="padding: 4px 8px;">${data.phone ?? "—"}</td></tr>
          <tr><td style="padding: 4px 8px; color: #7A6A5A;">Package</td><td style="padding: 4px 8px;">${data.packageName}</td></tr>
          <tr><td style="padding: 4px 8px; color: #7A6A5A;">Payment</td><td style="padding: 4px 8px;">${data.paymentType === "DEPOSIT" ? "Deposit" : "Full"} — ${amount}</td></tr>
          <tr><td style="padding: 4px 8px; color: #7A6A5A;">Rooming</td><td style="padding: 4px 8px;">${data.roomingPref}</td></tr>
          <tr><td style="padding: 4px 8px; color: #7A6A5A;">Dietary</td><td style="padding: 4px 8px;">${data.dietaryNeeds || "—"}</td></tr>
          <tr><td style="padding: 4px 8px; color: #7A6A5A;">Health</td><td style="padding: 4px 8px;">${data.healthNotes || "—"}</td></tr>
          <tr><td style="padding: 4px 8px; color: #7A6A5A;">Notes</td><td style="padding: 4px 8px;">${data.additionalNotes || "—"}</td></tr>
          <tr><td style="padding: 4px 8px; color: #7A6A5A;">Emergency</td><td style="padding: 4px 8px;">${data.emergencyName} · ${data.emergencyPhone}${data.emergencyRel ? ` (${data.emergencyRel})` : ""}</td></tr>
        </table>
      </div>
    `,
  });
}

// ── Contact form: notification to admin ───────────────────────────────────────
export async function sendContactNotification(data: {
  name: string;
  email: string;
  subject?: string;
  message: string;
}) {
  await transporter.sendMail({
    from: FROM,
    to: ADMIN,
    replyTo: data.email,
    subject: `Contact: ${data.subject || "New message"} — ${data.name}`,
    html: `
      <div style="font-family: monospace; max-width: 560px; margin: 0 auto; color: #3D2E22;">
        <h2 style="font-family: Georgia, serif; font-weight: 300;">Contact Form</h2>
        <table style="width: 100%; border-collapse: collapse; margin-bottom: 1.5rem;">
          <tr><td style="padding: 4px 8px; color: #7A6A5A;">Name</td><td style="padding: 4px 8px;">${data.name}</td></tr>
          <tr><td style="padding: 4px 8px; color: #7A6A5A;">Email</td><td style="padding: 4px 8px;"><a href="mailto:${data.email}">${data.email}</a></td></tr>
          <tr><td style="padding: 4px 8px; color: #7A6A5A;">Subject</td><td style="padding: 4px 8px;">${data.subject || "—"}</td></tr>
        </table>
        <p style="white-space: pre-wrap; line-height: 1.8;">${data.message}</p>
      </div>
    `,
  });
}

// ── Morocco 2027: priority interest → admin ──────────────────────────────────
function esc(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export async function sendRetreatInterestNotification(tripName: string, data: {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  location?: string;
  travellers: number;
  room: string;
  message?: string;
}) {
  const name = `${data.firstName} ${data.lastName}`;
  const rows: [string, string][] = [
    ["Name", name],
    ["Email", data.email],
    ["Phone", data.phone],
    ["Location", data.location || "—"],
    ["Travellers", String(data.travellers)],
    ["Room", data.room],
  ];

  await transporter.sendMail({
    from: FROM,
    to: ADMIN,
    replyTo: data.email,
    subject: `${tripName} interest — ${name} (${data.travellers})`,
    html: `
      <div style="font-family: monospace; max-width: 560px; margin: 0 auto; color: #3D2E22;">
        <h2 style="font-family: Georgia, serif; font-weight: 300;">${esc(tripName)} — priority interest</h2>
        <table style="width: 100%; border-collapse: collapse; margin-bottom: 1.5rem;">
          ${rows
            .map(
              ([k, v]) =>
                `<tr><td style="padding: 4px 8px; color: #7A6A5A;">${k}</td><td style="padding: 4px 8px;">${esc(v)}</td></tr>`
            )
            .join("")}
        </table>
        ${data.message ? `<p style="white-space: pre-wrap; line-height: 1.8;">${esc(data.message)}</p>` : ""}
      </div>
    `,
  });
}
