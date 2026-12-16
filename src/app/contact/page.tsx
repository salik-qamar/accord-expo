import Link from "next/link";
import * as motion from "framer-motion/client";
import {
  ArrowDown,
  ArrowUpRight,
  Mail,
  MapPin,
  Phone,
  Check,
} from "lucide-react";

import * as ui from "@/components/styles";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { metadata as makeMetadata } from "@/lib/seo";
import { absoluteContact } from "@/lib/utils";

export const metadata = makeMetadata(
  "Contact",
  "Contact Accord Expo in New Delhi for international exhibitions, trade promotion and participation support.",
  "/contact",
);

// Animation settings

const ease = [0.22, 1, 0.36, 1] as const;

const view = {
  once: true,
  amount: 0.15,
};

const section = `${ui.shell} py-[clamp(36px,5vw,64px)]`;

function reveal(delay = 0, x = 0) {
  return {
    initial: false as const,
    viewport: view,
    whileInView: {
      opacity: [0.35, 1],
      x: [x, 0],
      y: [x ? 0 : 20, 0],
    },
    transition: {
      duration: 0.65,
      delay,
      ease,
    },
  };
}

export default function Contact() {
  const contact = absoluteContact();

  const phoneHref = contact.phone.replace(/[^+\d]/g, "");

  const maps = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    contact.address,
  )}`;

  const channels = [
    {
      icon: Mail,
      label: "Email",
      value: contact.email,
      href: `mailto:${contact.email}`,
      action: "Send your brief",
    },
    {
      icon: Phone,
      label: "Call",
      value: contact.phone,
      href: `tel:${phoneHref}`,
      action: "Discuss your requirement",
    },
    {
      icon: MapPin,
      label: "Visit",
      value: contact.address,
      href: maps,
      action: "Open in Google Maps",
    },
  ];

  return (
    <div className="overflow-clip motion-reduce:[&_*]:transform-none! motion-reduce:[&_*]:opacity-100! motion-reduce:[&_path]:[stroke-dasharray:none]!">
      {/* ================= HERO SECTION ================= */}

      <section className="border-b border-line bg-cream pt-7 pb-10">
        <div className={ui.shell}>
          <Breadcrumbs
            items={[
              { name: "Home", path: "/" },
              { name: "Contact", path: "/contact" },
            ]}
          />

          <div className="grid items-center gap-6 md:grid-cols-[1.45fr_1fr]">
            {/* Hero Content */}

            <div>
              <motion.p
                {...reveal()}
                className={ui.eyebrow}
              >
                Contact Accord Expo
              </motion.p>

              <motion.h1 {...reveal(0.08)}>
                Let&apos;s plan your next{" "}
                <span className="text-[#b84c0b]">
                  international opportunity.
                </span>
              </motion.h1>

              <motion.div {...reveal(0.16)}>
                <p className={ui.lede}>
                  Tell us your industry, target market, exhibition
                  and timeline. Our New Delhi team will help shape
                  the next practical step.
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-5">
                  <Link
                    href="/enquiry"
                    className={`${ui.btn} ${ui.btnPrimary}`}
                  >
                    Start an enquiry
                    <ArrowUpRight size={17} />
                  </Link>

                  <a
                    href="#contact-options"
                    className={ui.linkArrow}
                  >
                    Contact details
                    <ArrowDown size={16} />
                  </a>
                </div>
              </motion.div>
            </div>

            {/* Animated Contact SVG */}

            <motion.div {...reveal(0.1, 22)}>
              <svg
                viewBox="0 0 420 275"
                fill="none"
                aria-hidden="true"
                className="mx-auto w-full max-w-[420px] phone:max-w-[260px]"
              >
                {/* Background Circle */}

                <circle
                  cx="194"
                  cy="141"
                  r="122"
                  fill="#edf1f4"
                />

                <circle
                  cx="194"
                  cy="141"
                  r="132"
                  stroke="#9aaec1"
                  strokeDasharray="2 6"
                />

                {/* Envelope Back */}

                <path
                  d="M76 128L184 47Q194 40 204 47L312 128V240H76Z"
                  fill="#071426"
                />

                {/* Animated Letter */}

                <motion.g
                  initial={false}
                  viewport={view}
                  whileInView={{
                    y: [40, 0],
                  }}
                  transition={{
                    duration: 0.9,
                    ease,
                    delay: 0.15,
                  }}
                >
                  <rect
                    x="105"
                    y="63"
                    width="178"
                    height="151"
                    rx="9"
                    fill="white"
                    stroke="#ced8e1"
                  />

                  <path
                    d="M126 88H165"
                    stroke="#f47b20"
                    strokeWidth="6"
                    strokeLinecap="round"
                  />

                  <path
                    d="M126 108H253M126 124H240M126 140H202"
                    stroke="#a9bbc9"
                    strokeWidth="5"
                    strokeLinecap="round"
                  />
                </motion.g>

                {/* Envelope Front */}

                <path
                  d="M76 127L194 192L312 127V231Q312 240 303 240H85Q76 240 76 231Z"
                  fill="#153d68"
                />

                <path
                  d="M76 233L186 169Q194 164 202 169L312 233Q311 242 302 242H86Q77 242 76 233Z"
                  fill="#0b1d36"
                />

                {/* Envelope Seal */}

                <circle
                  cx="194"
                  cy="191"
                  r="17"
                  fill="#f47b20"
                />

                <path
                  d="M187 191L192 196L201 186"
                  stroke="#071426"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                {/* Animated Flight Path */}

                <motion.path
                  d="M267 98C364 155 383 65 342 77C312 86 347 122 382 40"
                  stroke="#b84c0b"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  initial={false}
                  viewport={view}
                  whileInView={{
                    pathLength: [0, 1],
                  }}
                  transition={{
                    duration: 1.5,
                    delay: 0.4,
                    ease,
                  }}
                />

                {/* Paper Plane */}

                <motion.g {...reveal(0.85, -14)}>
                  <path
                    d="M353 29L399 12L383 57L374 37Z"
                    fill="#f47b20"
                  />

                  <path
                    d="M374 37L399 12L378 44L374 49Z"
                    fill="#a3440a"
                  />
                </motion.g>
              </svg>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ================= CONTACT CARDS ================= */}

      <section
        id="contact-options"
        aria-label="Contact details"
        className={`${section} scroll-mt-20`}
      >
        <div className="grid gap-4 md:grid-cols-3">
          {channels.map(
            ({ icon: Icon, label, value, href, action }, i) => (
              <motion.div
                key={label}
                {...reveal(i * 0.09)}
              >
                <a
                  href={href}
                  target={href === maps ? "_blank" : undefined}
                  rel={
                    href === maps
                      ? "noopener noreferrer"
                      : undefined
                  }
                  className="
                    group flex h-full flex-col items-start
                    rounded-2xl border border-line
                    bg-white p-6
                    transition-all duration-300
                    hover:border-brand
                    hover:shadow-card
                    motion-safe:hover:-translate-y-1
                  "
                >
                  {/* Card Icon */}

                  <div className="mb-5 flex w-full items-center justify-between">
                    <span
                      className="
                        grid size-12 place-items-center
                        rounded-xl bg-mist text-ocean
                        transition-colors
                        group-hover:bg-brand
                        group-hover:text-ink
                      "
                    >
                      <Icon
                        size={23}
                        aria-hidden="true"
                      />
                    </span>

                    <ArrowUpRight
                      size={20}
                      className="
                        text-muted
                        group-hover:text-ink
                        motion-safe:transition-transform
                        motion-safe:group-hover:translate-x-1
                        motion-safe:group-hover:-translate-y-1
                      "
                    />
                  </div>

                  {/* Card Label */}

                  <h2
                    className="
                      mb-2 text-[11px]
                      tracking-[.14em]
                      text-ocean uppercase
                    "
                  >
                    {label}
                  </h2>

                  {/* Contact Information */}

                  <strong
                    className="
                      mb-6 w-full
                      text-[16px]
                      leading-relaxed
                      wrap-anywhere
                    "
                  >
                    {value}
                  </strong>

                  {/* Card Action */}

                  <span
                    className="
                      mt-auto text-[13px]
                      font-bold text-[#b84c0b]
                      group-hover:underline
                    "
                  >
                    {action}
                  </span>
                </a>
              </motion.div>
            ),
          )}
        </div>
      </section>

      {/* ================= ENQUIRY SECTION ================= */}

      <section className={ui.darkSection}>
        <div
          className={`
            ${section}
            relative grid items-center
            gap-8 md:grid-cols-2 lg:gap-14
          `}
        >
          {/* Left Content */}

          <motion.div {...reveal(0, -22)}>
            <p className={ui.eyebrow}>
              Start with context
            </p>

            <h2>
              A clear brief makes the first conversation
              more useful.
            </h2>

            <Link
              href="/enquiry"
              className={`${ui.btn} ${ui.btnPrimary} mt-3`}
            >
              Start an enquiry
              <ArrowUpRight size={17} />
            </Link>
          </motion.div>

          {/* Animated Checklist */}

          <div>
            <h3>What to include in your enquiry</h3>

            <ul className="mt-4 divide-y divide-white/15">
              {[
                "Your product or service",
                "The country or market you want to reach",
                "The exhibition and dates, if known",
                "The support you need",
              ].map((item, i) => (
                <motion.li
                  key={item}
                  {...reveal(i * 0.07, 16)}
                  className="
                    flex items-start gap-3
                    py-3 text-[#dce4ec]
                  "
                >
                  <Check
                    className="mt-1 size-4 shrink-0 text-brand"
                  />

                  {item}
                </motion.li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}