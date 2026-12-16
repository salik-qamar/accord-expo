import { NextRequest, NextResponse } from "next/server";
import { ZodError } from "zod";
import { getDb } from "@/lib/db/mongodb";
import { processEnquiry } from "@/lib/enquiries/service";
import { enquirySchema } from "@/lib/validation/enquiry";

export const runtime = "nodejs";

function sameOrigin(request: NextRequest) {
  const origin = request.headers.get("origin");
  if (!origin) return true;
  const host = request.headers.get("host");
  try { return Boolean(host) && new URL(origin).host === host; }
  catch { return false; }
}

export async function POST(request: NextRequest) {
  if (!sameOrigin(request)) return NextResponse.json({ message: "Request origin is not allowed." }, { status: 403 });
  try {
    const body = enquirySchema.parse(await request.json());
    if (body.website) return NextResponse.json({ message: "Thank you." });
    const idempotencyKey = request.headers.get("idempotency-key");
    if (!idempotencyKey || idempotencyKey.length < 12 || idempotencyKey.length > 100) return NextResponse.json({ message: "Please refresh and try again." }, { status: 400 });
    const forwarded = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
    const ip = forwarded || request.headers.get("x-real-ip") || "unknown";
    const result = await processEnquiry(await getDb(), body, { ip, idempotencyKey });
    return NextResponse.json({ message: result.status === "duplicate" ? "This enquiry was already received." : "Your enquiry has been received.", reference: result.reference, duplicate: result.status === "duplicate", notification: result.notification }, { status: result.status === "duplicate" ? 200 : 201 });
  } catch (error) {
    if (error instanceof ZodError) return NextResponse.json({ message: "Please review the highlighted information.", issues: error.issues.map((issue) => ({ field: issue.path.join("."), message: issue.message })) }, { status: 400 });
    if (error instanceof Error && error.message === "RATE_LIMITED") return NextResponse.json({ message: "Too many enquiries were sent from this connection. Please try again in an hour." }, { status: 429 });
    return NextResponse.json({ message: "We could not securely save your enquiry. Please try again later or use the verified contact details shown on this site." }, { status: 503 });
  }
}
