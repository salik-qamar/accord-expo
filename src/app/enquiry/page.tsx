import { Suspense } from "react";
import Link from "next/link";
import * as motion from "framer-motion/client";

import {
  ArrowUpRight,
  Check,
  ShieldCheck,
} from "lucide-react";

import * as ui from "@/components/styles";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { EnquiryForm } from "@/components/enquiry-form";
import { metadata as makeMetadata } from "@/lib/seo";

export const metadata = makeMetadata(
  "Start an enquiry",
  "Tell Accord Expo about your exhibition, market or trade-promotion requirement.",
  "/enquiry",
);

// ================= ANIMATION SETTINGS =================

const ease = [0.22, 1, 0.36, 1] as const;

const tips = [
  "Your industry and what you offer",
  "The market or buyers you want to reach",
  "An event or timeframe, if you have one",
  "The support you need from Accord Expo",
];

function reveal(delay = 0) {
  return {
    initial: false as const,
    whileInView: {
      opacity: [0.5, 1],
      y: [16, 0],
    },
    viewport: {
      once: true,
      amount: 0.08,
    },
    transition: {
      duration: 0.6,
      delay,
      ease,
    },
  };
}

export default function Enquiry() {
  return (
    <div
      className="
        bg-cream
        motion-reduce:[&_*]:transform-none!
        motion-reduce:[&_*]:opacity-100!
      "
    >
      <div className={`${ui.shell} pt-7 pb-16`}>
        {/* ================= BREADCRUMBS ================= */}

        <Breadcrumbs
          items={[
            { name: "Home", path: "/" },
            { name: "Enquiry", path: "/enquiry" },
          ]}
        />

        {/* ================= MAIN LAYOUT ================= */}

        <div
          className="
            grid items-start gap-8
            lg:grid-cols-[2fr_3fr]
            xl:gap-14
          "
        >
          {/* ================= HERO CONTENT ================= */}

          <header className="min-w-0">
            <motion.p
              {...reveal()}
              className={ui.eyebrow}
            >
              Start an enquiry
            </motion.p>

            <motion.h1
              {...reveal(0.06)}
              className="
                text-[clamp(34px,3.6vw,52px)]
                leading-[1.07]
              "
            >
              Where do you want to take{" "}
              <span className="text-[#b84c0b]">
                your business?
              </span>
            </motion.h1>

            <motion.p
              {...reveal(0.12)}
              className={ui.lede}
            >
              Tell us what you want to achieve. Our New Delhi
              team will review your plans and suggest a
              practical next step.
            </motion.p>
          </header>

          {/* ================= ENQUIRY FORM ================= */}

          <motion.section
            {...reveal(0.08)}
            aria-labelledby="form-heading"
            className="
              min-w-0 rounded-2xl
              border border-line
              bg-white p-5
              shadow-card
              sm:p-8
              lg:col-start-2
              lg:row-span-2
              lg:row-start-1
              [&_form_a]:underline
              [&_textarea]:resize-y
            "
          >
            {/* Form Header */}

            <div className="mb-6 border-b border-line pb-4">
              <h2
                id="form-heading"
                className="mb-1 text-2xl"
              >
                Your enquiry
              </h2>

              <p className="m-0 text-sm text-muted">
                Fields marked * are required.
              </p>
            </div>

            {/* Form With Animated Loading Skeleton */}

            <Suspense
              fallback={
                <div
                  role="status"
                  className="
                    min-h-80
                    motion-safe:animate-pulse
                  "
                >
                  <p>Loading enquiry form…</p>

                  <div
                    className="mt-5 grid grid-cols-2 gap-4"
                    aria-hidden="true"
                  >
                    {tips.map((tip) => (
                      <div
                        key={tip}
                        className="
                          h-12 rounded-lg bg-mist
                        "
                      />
                    ))}
                  </div>
                </div>
              }
            >
              <EnquiryForm />
            </Suspense>
          </motion.section>

          {/* ================= INFORMATION CARD ================= */}

          <motion.aside
            {...reveal(0.1)}
            className="
              min-w-0
              lg:col-start-1
              lg:self-start
            "
          >
            <div
              className={`
                ${ui.darkSection}
                rounded-2xl p-6 sm:p-7
              `}
            >
              <div className="relative">
                {/* Information Heading */}

                <p className={ui.eyebrow}>
                  Useful context
                </p>

                <h2 className="text-2xl">
                  What to include in your message
                </h2>

                {/* Animated Checklist */}

                <ul
                  className="
                    mt-4 list-none
                    divide-y divide-white/15
                    p-0
                  "
                >
                  {tips.map((tip, index) => (
                    <motion.li
                      key={tip}
                      {...reveal(index * 0.08)}
                      className="
                        flex items-start gap-3
                        py-3 text-sm leading-6
                        text-slate-100
                      "
                    >
                      <Check
                        size={17}
                        className="
                          mt-1 shrink-0 text-brand
                        "
                        aria-hidden="true"
                      />

                      {tip}
                    </motion.li>
                  ))}
                </ul>

                {/* ================= ANIMATED SVG ================= */}

                <svg
                  viewBox="0 0 350 72"
                  fill="none"
                  aria-hidden="true"
                  className="mt-3 w-full max-w-sm"
                >
                  {/* Starting Point */}

                  <circle
                    cx="14"
                    cy="51"
                    r="11"
                    stroke="#ffad70"
                    opacity=".45"
                  />

                  <circle
                    cx="14"
                    cy="51"
                    r="4"
                    fill="#ffad70"
                  />

                  {/* Background Flight Path */}

                  <path
                    d="M25 51C86 51 93 1 145 28S233 86 302 24"
                    stroke="#91a8bf"
                    strokeDasharray="3 6"
                  />

                  {/* Animated Drawing Path */}

                  <motion.path
                    className="motion-reduce:hidden"
                    d="M25 51C86 51 93 1 145 28S233 86 302 24"
                    stroke="#ffad70"
                    strokeWidth="2"
                    strokeLinecap="round"
                    initial={false}
                    whileInView={{
                      pathLength: [0, 1],
                    }}
                    viewport={{
                      once: true,
                    }}
                    transition={{
                      duration: 1.6,
                      ease,
                    }}
                  />

                  {/* Paper Plane */}

                  <path
                    d="M298 15L343 4L322 45L316 25Z"
                    fill="#f47b20"
                  />

                  <path
                    d="M316 25L343 4L319 32L312 37Z"
                    fill="#ffcb9d"
                  />
                </svg>
              </div>
            </div>

            {/* ================= PRIVACY INFORMATION ================= */}

            <div
              className="
                mt-5 flex items-start
                gap-3 text-ocean
              "
            >
              <ShieldCheck
                size={21}
                className="shrink-0"
                aria-hidden="true"
              />

              <p className="text-sm leading-6">
                Please leave out passport details, payment
                information and sensitive documents.
              </p>
            </div>

            {/* ================= CONTACT LINK ================= */}

            <Link
              href="/contact"
              className={`${ui.linkArrow} mt-3 text-sm`}
            >
              Prefer to call or email?

              <ArrowUpRight
                size={16}
                aria-hidden="true"
              />
            </Link>
          </motion.aside>
        </div>
      </div>
    </div>
  );
}