import Link from "next/link";
import * as motion from "framer-motion/client";

import {
  ArrowUpRight,
  Plus,
} from "lucide-react";

import * as ui from "@/components/styles";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { Cta } from "@/components/cta";
import { faqs } from "@/content/site";
import { metadata as makeMetadata } from "@/lib/seo";

export const metadata = makeMetadata(
  "Frequently asked questions",
  "Answers about Accord Expo, international exhibitions, organiser partnerships and participation support.",
  "/faq",
);

// ================= ANIMATION SETTINGS =================

const ease = [0.22, 1, 0.36, 1] as const;

function reveal(delay = 0) {
  return {
    initial: false as const,

    whileInView: {
      opacity: [0.5, 1],
      y: [16, 0],
    },

    viewport: {
      once: true,
      amount: 0.1,
    },

    transition: {
      duration: 0.6,
      delay,
      ease,
    },
  };
}

export default function Faq() {
  return (
    <div
      className="
        motion-reduce:[&_*]:transform-none!
        motion-reduce:[&_*]:opacity-100!
      "
    >
      {/* ================= HERO SECTION ================= */}

      <section
        className="
          border-b border-line
          bg-cream pt-7 pb-10
        "
      >
        <div className={ui.shell}>
          {/* Breadcrumbs */}

          <Breadcrumbs
            items={[
              {
                name: "Home",
                path: "/",
              },
              {
                name: "FAQ",
                path: "/faq",
              },
            ]}
          />

          <div
            className="
              grid items-center gap-6
              md:grid-cols-[2fr_1fr]
            "
          >
            {/* ================= HERO CONTENT ================= */}

            <div>
              <motion.p
                {...reveal()}
                className={ui.eyebrow}
              >
                Frequently asked questions
              </motion.p>

              <motion.h1 {...reveal(0.07)}>
                Clear answers before the{" "}
                <span className="text-[#b84c0b]">
                  first conversation.
                </span>
              </motion.h1>

              <motion.p
                {...reveal(0.14)}
                className={ui.lede}
              >
                Learn how we help you choose a trade fair,
                prepare for travel or work with us as an
                exhibition organiser.
              </motion.p>
            </div>

            {/* ================= ANIMATED FAQ SVG ================= */}

            <svg
              viewBox="0 0 340 218"
              fill="none"
              aria-hidden="true"
              className="
                mx-auto w-48
                md:w-full md:max-w-[340px]
              "
            >
              {/* Background Circle */}

              <circle
                cx="168"
                cy="108"
                r="98"
                fill="#e8eef3"
              />

              {/* Decorative Dotted Circle */}

              <circle
                cx="168"
                cy="108"
                r="106"
                stroke="#9baebf"
                strokeDasharray="2 6"
              />

              {/* Navy Chat Bubble */}

              <motion.g {...reveal(0.08)}>
                <path
                  fill="#0b1d36"
                  d="
                    M54 24
                    H190
                    Q216 24 216 50
                    V119
                    Q216 145 190 145
                    H99
                    L56 175
                    V145
                    H54
                    Q28 145 28 119
                    V50
                    Q28 24 54 24Z
                  "
                />

                {/* Animated Question Mark */}

                <motion.path
                  d="
                    M99 70
                    C99 39 149 39 149 68
                    C149 87 124 84 124 102
                  "
                  stroke="white"
                  strokeWidth="10"
                  strokeLinecap="round"
                  initial={false}
                  whileInView={{
                    pathLength: [0, 1],
                  }}
                  viewport={{
                    once: true,
                  }}
                  transition={{
                    duration: 0.85,
                    delay: 0.18,
                    ease,
                  }}
                  className="
                    motion-reduce:[stroke-dasharray:none]!
                  "
                />

                {/* Question Mark Dot */}

                <circle
                  cx="124"
                  cy="122"
                  r="6"
                  fill="#ff8836"
                />
              </motion.g>

              {/* Orange Chat Bubble */}

              <motion.g {...reveal(0.25)}>
                <path
                  fill="#f47b20"
                  d="
                    M194 98
                    H288
                    Q310 98 310 120
                    V155
                    Q310 177 288 177
                    V201
                    L253 177
                    H194
                    Q172 177 172 155
                    V120
                    Q172 98 194 98Z
                  "
                />

                {/* Animated Typing Dots */}

                {[214, 241, 268].map((cx, index) => (
                  <motion.circle
                    key={cx}
                    cx={cx}
                    cy="138"
                    r="7"
                    fill="#0b1d36"
                    initial={false}
                    whileInView={{
                      y: [0, -9, 0],
                    }}
                    viewport={{
                      once: true,
                    }}
                    transition={{
                      duration: 0.5,
                      delay: 0.6 + index * 0.12,
                    }}
                  />
                ))}
              </motion.g>
            </svg>
          </div>
        </div>
      </section>

      {/* ================= FAQ SECTION ================= */}

      <section
        className={`
          ${ui.shell}
          grid items-start gap-8
          pt-12 pb-6
          lg:grid-cols-[1fr_2fr]
          lg:gap-14
        `}
      >
        {/* ================= LEFT CONTENT ================= */}

        <motion.div {...reveal()}>
          <p className={ui.eyebrow}>
            Exhibition support
          </p>

          <h2>
            What would you like to know?
          </h2>

          <Link
            href="/contact"
            className={`
              ${ui.linkArrow}
              mt-3 text-sm
            `}
          >
            Contact our team

            <ArrowUpRight
              size={17}
              aria-hidden="true"
            />
          </Link>
        </motion.div>

        {/* ================= FAQ ACCORDION ================= */}

        <div className="grid min-w-0 gap-3">
          {faqs.map(({ q, a }, index) => (
            <motion.div
              key={q}
              {...reveal(Math.min(index, 4) * 0.06)}
            >
              <details
                className="
                  group
                  rounded-2xl
                  border border-line
                  bg-white
                  transition-colors
                  open:border-brand
                  open:bg-cream
                  hover:border-brand
                "
              >
                {/* Question */}

                <summary
                  className="
                    flex cursor-pointer
                    list-none items-center
                    justify-between gap-4
                    rounded-2xl p-5
                    text-[15px] leading-6
                    font-bold
                    focus-visible:outline-2
                    focus-visible:outline-ocean
                    [&::-webkit-details-marker]:hidden
                  "
                >
                  {q}

                  {/* Animated Plus Icon */}

                  <span
                    className="
                      grid size-8 shrink-0
                      place-items-center
                      rounded-full
                      bg-mist text-navy
                      transition-colors
                      group-open:bg-brand
                    "
                  >
                    <Plus
                      size={18}
                      aria-hidden="true"
                      className="
                        group-open:rotate-45
                        motion-safe:transition-transform
                        motion-safe:duration-300
                      "
                    />
                  </span>
                </summary>

                {/* Answer */}

                <p
                  className="
                    m-0 px-5 pb-5
                    text-sm leading-7
                    text-[#425267]
                    sm:pr-16
                  "
                >
                  {a}
                </p>
              </details>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ================= FINAL CTA ================= */}

      <Cta
        title="Still have a question?"
        text="Tell us about your market, event or plans for exhibiting."
      />
    </div>
  );
}