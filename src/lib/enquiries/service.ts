import "server-only";
import { createHash, createHmac } from "node:crypto";
import type { Db } from "mongodb";
import { MongoServerError } from "mongodb";
import nodemailer from "nodemailer";
import type { EnquiryInput } from "@/lib/validation/enquiry";

export type EnquiryResult = { status: "created" | "duplicate"; reference: string; notification: "sent" | "skipped" | "failed" };

function hashIp(ip: string) { return createHmac("sha256", process.env.ENQUIRY_HASH_SECRET || "development-only").update(ip).digest("hex"); }

export async function enforceRateLimit(db: Db, ip: string, now = new Date()) {
  const key = hashIp(ip);
  const windowStart = new Date(now.getTime() - 60 * 60 * 1000);
  const count = await db.collection("rate_limits").countDocuments({ key, createdAt: { $gte: windowStart } });
  if (count >= 5) throw new Error("RATE_LIMITED");
  await db.collection("rate_limits").insertOne({ key, createdAt: now, expiresAt: new Date(now.getTime() + 2 * 60 * 60 * 1000) });
}

async function notify(input: EnquiryInput, reference: string): Promise<EnquiryResult["notification"]> {
  const { SMTP_HOST, SMTP_PORT, SMTP_SECURE, SMTP_USER, SMTP_PASS, SMTP_FROM, ENQUIRY_NOTIFY_TO } = process.env;
  if (!SMTP_HOST || !SMTP_FROM || !ENQUIRY_NOTIFY_TO || !SMTP_USER || !SMTP_PASS) return "skipped";
  try {
    const transport = nodemailer.createTransport({ host: SMTP_HOST, port: Number(SMTP_PORT || 587), secure: SMTP_SECURE === "true", auth: { user: SMTP_USER, pass: SMTP_PASS.replace(/\s/g, "") }, connectionTimeout: 8000, greetingTimeout: 8000, socketTimeout: 12000, requireTLS: SMTP_SECURE !== "true" });
    await transport.sendMail({ from: SMTP_FROM, to: ENQUIRY_NOTIFY_TO, replyTo: input.email, subject: `Accord Expo enquiry ${reference}`, text: [`Reference: ${reference}`,`Name: ${input.name}`,`Company: ${input.company}`,`Email: ${input.email}`,`Phone: ${input.phone || "Not supplied"}`,`Country: ${input.country}`,`Interest: ${input.interest}`,"",input.message].join("\n") });
    return "sent";
  } catch { return "failed"; }
}

export async function processEnquiry(db: Db, input: EnquiryInput, options: { ip: string; idempotencyKey: string; now?: Date; notifier?: typeof notify }): Promise<EnquiryResult> {
  const now = options.now || new Date();
  await enforceRateLimit(db, options.ip, now);
  const idempotencyKey = createHash("sha256").update(options.idempotencyKey).digest("hex");
  const reference = `AX-${now.toISOString().slice(0, 10).replaceAll("-", "")}-${idempotencyKey.slice(0, 6).toUpperCase()}`;
  const document = { ...input, email: input.email.toLowerCase(), idempotencyKey, reference, consentVersion: "2026-12", createdAt: now, notificationStatus: "pending" };
  try { await db.collection("enquiries").insertOne(document); }
  catch (error) {
    if (error instanceof MongoServerError && error.code === 11000) { const existing = await db.collection("enquiries").findOne({ idempotencyKey }); return { status: "duplicate", reference: existing?.reference || reference, notification: "skipped" }; }
    throw error;
  }
  const notification = await (options.notifier || notify)(input, reference);
  await db.collection("enquiries").updateOne({ idempotencyKey }, { $set: { notificationStatus: notification, notificationUpdatedAt: new Date() } }).catch(() => undefined);
  return { status: "created", reference, notification };
}
