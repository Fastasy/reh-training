/**
 * Outbound email for quote/booking leads — via Migadu SMTP.
 *
 * The form submits to /api/quote, the lead is stored in Vercel Blob, and the office
 * is emailed directly from the server so nothing depends on the visitor having an
 * email client configured on their device.
 *
 * The send runs inside Next.js after() so the visitor never waits on it.
 *
 * TRANSPORT: Migadu SMTP (nodemailer), configured via env vars.
 * DEFAULT RECIPIENT: info@rstlcentre.co.za
 */

import nodemailer from "nodemailer";
import { SITE } from "./site";
import type { LeadEmailResult, LeadRecord } from "./leads";

const DEFAULT_FROM = "RSTL Centre <info@rstlcentre.co.za>";
const MIGADU_HOST = "smtp.migadu.com";
const MIGADU_PORT = 587;

export function isEmailConfigured(): boolean {
  return Boolean(process.env.MIGADU_SMTP_USERNAME && process.env.MIGADU_SMTP_PASSWORD);
}

function toAddresses(): string[] {
  const raw = process.env.LEAD_EMAIL_TO || SITE.email;
  return raw.split(",").map((s) => s.trim()).filter(Boolean);
}

function buildText(lead: LeadRecord): string {
  const lines = [
    "New quote request from the website.",
    "",
    `Name: ${lead.contact_name}`,
    lead.phone ? `Phone: ${lead.phone}` : "",
    lead.email ? `Email: ${lead.email}` : "",
    lead.company ? `Company: ${lead.company}` : "",
    lead.company_location ? `Location: ${lead.company_location}` : "",
    lead.courses.length ? `Courses: ${lead.courses.map((c) => `${c.course}${c.count ? ` - ${c.count}` : ""}`).join(", ")}` : "",
    lead.message ? `Message: ${lead.message}` : "",
    "",
    `Received: ${new Date(lead.created_at).toLocaleString("en-ZA", { timeZone: "Africa/Johannesburg" })} SAST`,
  ].filter(Boolean).join("\n");
  return lines;
}

export async function sendLeadEmail(lead: LeadRecord): Promise<LeadEmailResult> {
  const username = process.env.MIGADU_SMTP_USERNAME;
  const password = process.env.MIGADU_SMTP_PASSWORD;
  if (!username || !password) {
    return { status: "skipped_not_configured" };
  }

  const to = toAddresses();
  const text = buildText(lead);

  try {
    const transporter = nodemailer.createTransport({
      host: process.env.MIGADU_SMTP_HOST || MIGADU_HOST,
      port: Number(process.env.MIGADU_SMTP_PORT) || MIGADU_PORT,
      auth: { user: username, pass: password },
    });

    await transporter.sendMail({
      from: process.env.LEAD_EMAIL_FROM || DEFAULT_FROM,
      to,
      subject: `[Quote request] ${lead.company || lead.contact_name || "New lead"}`,
      text,
    });

    console.log(`lead ${lead.id}: sent to ${to.join(", ")}`);
    return { status: "sent" };
  } catch (e) {
    console.error(`lead ${lead.id}: send failed`, e);
    return { status: "failed", error: "smtp" };
  }
}