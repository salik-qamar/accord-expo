"use client";
import * as ui from "@/components/styles";

import { useRef, useState } from "react";
import { useSearchParams } from "next/navigation";

const control =
  "w-full border border-[#aebac5] rounded-[7px] bg-white text-ink py-[9px] px-[11px] text-[16px] [&:not(textarea)]:min-h-[42px]";
type State = {
  kind: "idle" | "sending" | "success" | "error";
  message?: string;
  reference?: string;
  issues?: Record<string, string>;
};
const interests = [
  { value: "general", label: "General enquiry" },
  { value: "exhibition", label: "Exhibition participation" },
  { value: "service", label: "Service support" },
  { value: "organiser", label: "Organiser partnership" },
  { value: "trade-promotion", label: "Trade promotion" },
];

export function EnquiryForm() {
  const search = useSearchParams();
  const defaultInterest = interests.some(
    (x) => x.value === search.get("interest"),
  )
    ? search.get("interest")!
    : "general";
  const source = search.get("source") || "enquiry-page";
  const [state, setState] = useState<State>({ kind: "idle" });
  const key = useRef<string | null>(null);
  const fallback = process.env.NEXT_PUBLIC_CONTACT_EMAIL || "";
  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (state.kind === "sending") return;
    setState({ kind: "sending" });
    key.current ||= crypto.randomUUID();
    const form = new FormData(event.currentTarget);
    const payload = {
      name: form.get("name"),
      company: form.get("company"),
      email: form.get("email"),
      phone: form.get("phone"),
      country: form.get("country"),
      interest: form.get("interest"),
      message: form.get("message"),
      privacyAccepted: form.get("privacyAccepted") === "on",
      website: form.get("website"),
      source: `${source}`.slice(0, 180),
    };
    try {
      const response = await fetch("/api/enquiries", {
        method: "POST",
        headers: {
          "content-type": "application/json",
          "idempotency-key": key.current,
        },
        body: JSON.stringify(payload),
      });
      const data = await response.json();
      if (!response.ok) {
        const issues: Record<string, string> = {};
        for (const issue of data.issues || [])
          issues[issue.field] = issue.message;
        if (response.status === 400) key.current = null;
        setState({ kind: "error", message: data.message, issues });
        return;
      }
      setState({
        kind: "success",
        message: data.message,
        reference: data.reference,
      });
      (event.target as HTMLFormElement).reset();
    } catch {
      setState({
        kind: "error",
        message:
          "The secure enquiry service could not be reached. Please try again later.",
      });
    }
  }
  if (state.kind === "success")
    return (
      <div className={ui.formStatus} role="status">
        <h3>Enquiry received</h3>
        <p>{state.message}</p>
        <p>
          <strong>Reference: {state.reference}</strong>
        </p>
        <p>
          Keep this reference for your records. Our team can use this reference
          to locate your enquiry.
        </p>
      </div>
    );
  return (
    <form onSubmit={submit}>
      <div className="grid grid-cols-[1fr_1fr] phone:grid-cols-1 gap-y-4 gap-x-[1.3rem]">
        <div className={ui.field}>
          <label htmlFor="name">Name *</label>
          <input
            className={control}
            id="name"
            name="name"
            autoComplete="name"
            maxLength={100}
            required
            aria-invalid={!!state.issues?.name}
          />
          {state.issues?.name && (
            <span className="text-[#9f1c12] text-[.78rem]">
              {state.issues.name}
            </span>
          )}
        </div>
        <div className={ui.field}>
          <label htmlFor="company">Company *</label>
          <input
            className={control}
            id="company"
            name="company"
            autoComplete="organization"
            maxLength={140}
            required
            aria-invalid={!!state.issues?.company}
          />
          {state.issues?.company && (
            <span className="text-[#9f1c12] text-[.78rem]">
              {state.issues.company}
            </span>
          )}
        </div>
        <div className={ui.field}>
          <label htmlFor="email">Business email *</label>
          <input
            className={control}
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            maxLength={254}
            required
            aria-invalid={!!state.issues?.email}
          />
          {state.issues?.email && (
            <span className="text-[#9f1c12] text-[.78rem]">
              {state.issues.email}
            </span>
          )}
        </div>
        <div className={ui.field}>
          <label htmlFor="phone">Phone</label>
          <input
            className={control}
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            maxLength={30}
            aria-invalid={!!state.issues?.phone}
          />
          {state.issues?.phone && (
            <span className="text-[#9f1c12] text-[.78rem]">
              {state.issues.phone}
            </span>
          )}
        </div>
        <div className={ui.field}>
          <label htmlFor="country">Country *</label>
          <input
            className={control}
            id="country"
            name="country"
            autoComplete="country-name"
            maxLength={80}
            required
            aria-invalid={!!state.issues?.country}
          />
          {state.issues?.country && (
            <span className="text-[#9f1c12] text-[.78rem]">
              {state.issues.country}
            </span>
          )}
        </div>
        <div className={ui.field}>
          <label htmlFor="interest">I am interested in *</label>
          <select
            className={control}
            id="interest"
            name="interest"
            defaultValue={defaultInterest}
          >
            {interests.map((x) => (
              <option key={x.value} value={x.value}>
                {x.label}
              </option>
            ))}
          </select>
        </div>
        <div className={`${ui.field} col-span-full phone:col-auto`}>
          <label htmlFor="message">What are you planning? *</label>
          <textarea
            className={`${control} min-h-[100px] resize-y`}
            id="message"
            name="message"
            minLength={20}
            maxLength={3000}
            required
            aria-invalid={!!state.issues?.message}
            placeholder="Share the market, industry, event (if known), timing and support you need."
          />
          {state.issues?.message && (
            <span className="text-[#9f1c12] text-[.78rem]">
              {state.issues.message}
            </span>
          )}
        </div>
        <div className="absolute -left-[9999px]" aria-hidden="true">
          <label htmlFor="website">Website</label>
          <input id="website" name="website" tabIndex={-1} autoComplete="off" />
        </div>
        <div className={`${ui.field} col-span-full phone:col-auto`}>
          <label className="grid grid-cols-[20px_1fr] gap-[.7rem] items-start [&_input]:size-[18px] [&_input]:mt-[.2rem]">
            <input type="checkbox" name="privacyAccepted" required />
            <span>
              I have read the{" "}
              <a href="/privacy-policy" target="_blank">
                privacy policy
              </a>{" "}
              and consent to Accord Expo using this information to respond to my
              enquiry. *
            </span>
          </label>
          {state.issues?.privacyAccepted && (
            <span className="text-[#9f1c12] text-[.78rem]">
              {state.issues.privacyAccepted}
            </span>
          )}
        </div>
        {state.kind === "error" && (
          <div
            className={`${ui.field} col-span-full phone:col-auto error-status p-4 border-l-[3px] border-[#b42318] bg-[#fff2f0]`}
            role="alert"
          >
            <strong>We could not submit the enquiry.</strong>
            <span>{state.message}</span>
            {fallback && (
              <span>
                You can also email <a href={`mailto:${fallback}`}>{fallback}</a>
                .
              </span>
            )}
          </div>
        )}
        <div className={`${ui.field} col-span-full phone:col-auto`}>
          <button
            className={`${ui.btn} ${ui.btnPrimary}`}
            type="submit"
            disabled={state.kind === "sending"}
          >
            {state.kind === "sending" ? "Sending securely…" : "Send enquiry"}
          </button>
        </div>
      </div>
    </form>
  );
}
