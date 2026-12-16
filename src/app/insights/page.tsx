import Image from "next/image";
import Link from "next/link";
import * as motion from "framer-motion/client";

import {
  ArrowUpRight,
  Clock3,
} from "lucide-react";

import * as ui from "@/components/styles";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { Cta } from "@/components/cta";
import { insights } from "@/content/insights";
import { metadata as makeMetadata } from "@/lib/seo";

export const metadata = makeMetadata(
  "Exhibition insights",
  "Practical guides to choosing international trade fairs, planning booths and preparing participation.",
  "/insights",
);

// ================= ARTICLE IMAGES =================

const covers: Record<string, string> = {
  "choosing-an-international-trade-fair": "home-hero",

  "exhibition-booth-planning-checklist": "booth-design",

  "international-exhibition-participation-process":
    "market-strategy",
};

// ================= ANIMATION SETTINGS =================

const ease = [0.22, 1, 0.36, 1] as const;

function reveal(delay = 0) {
  return {
    initial: false as const,

    whileInView: {
      opacity: [0.5, 1],
      y: [20, 0],
    },

    viewport: {
      once: true,
      amount: 0.1,
    },

    transition: {
      duration: 0.65,
      delay,
      ease,
    },
  };
}

export default function Insights() {
  return (
    <div
      className="
        motion-reduce:[&_*]:transform-none!
        motion-reduce:[&_*]:opacity-100!
      "
    >
      {/* ================= HERO SECTION ================= */}

      <section className={ui.pageHero}>
        <div className={ui.shell}>
          {/* Breadcrumbs */}

          <Breadcrumbs
            items={[
              {
                name: "Home",
                path: "/",
              },
              {
                name: "Insights",
                path: "/insights",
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
                Practical guides
              </motion.p>

              <motion.h1 {...reveal(0.07)}>
                Plan your next show{" "}
                <span className="text-[#b84c0b]">
                  with confidence.
                </span>
              </motion.h1>

              <motion.p
                {...reveal(0.14)}
                className={ui.lede}
              >
                Compare trade fairs, plan your booth and see
                what happens after you enquire.
              </motion.p>
            </div>

            {/* ================= ANIMATED BOOK SVG ================= */}

            <svg
              viewBox="0 0 320 200"
              aria-hidden="true"
              className="
                mx-auto w-48
                md:w-full md:max-w-xs
              "
            >
              {/* Background Circle */}

              <circle
                cx="160"
                cy="100"
                r="95"
                fill="#e6edf3"
              />

              {/* Animated Book */}

              <motion.g {...reveal(0.12)}>
                {/* Book Cover */}

                <path
                  fill="#102944"
                  d="
                    M26 47
                    Q93 30 160 58
                    Q227 30 294 47
                    V175
                    Q225 158 160 187
                    Q95 158 26 175Z
                  "
                />

                {/* Book Pages */}

                <path
                  fill="white"
                  d="
                    M40 29
                    Q98 16 160 45
                    Q222 16 280 29
                    V157
                    Q219 145 160 173
                    Q101 145 40 157Z
                  "
                />

                {/* Orange Bookmark */}

                <path
                  fill="#f47b20"
                  d="
                    M225 24
                    H252
                    V81
                    L239 70
                    L225 81Z
                  "
                />

                {/* Book Center Line */}

                <path
                  stroke="#cedae5"
                  strokeWidth="3"
                  d="M160 45V173"
                />

                {/* Animated Writing Effect */}

                <motion.path
                  d="
                    M63 57
                    Q98 55 135 69

                    M63 81
                    Q98 79 135 93

                    M63 105
                    Q98 103 121 113

                    M185 100
                    Q218 87 257 89

                    M185 124
                    Q218 111 247 113
                  "
                  fill="none"
                  stroke="#24517a"
                  strokeWidth="6"
                  strokeLinecap="round"
                  initial={false}
                  whileInView={{
                    pathLength: [0, 1],
                  }}
                  viewport={{
                    once: true,
                  }}
                  transition={{
                    duration: 1.4,
                    delay: 0.3,
                    ease,
                  }}
                  className="
                    motion-reduce:[stroke-dasharray:none]!
                  "
                />
              </motion.g>
            </svg>
          </div>
        </div>
      </section>

      {/* ================= INSIGHTS GRID ================= */}

      <section
        aria-label="Exhibition guides"
        className={`
          ${ui.shell}
          grid gap-6
          pt-12 pb-5
          md:grid-cols-2
          lg:grid-cols-3
        `}
      >
        {insights.map((guide, index) => (
          <motion.article
            key={guide.slug}
            {...reveal((index % 3) * 0.09)}
          >
            <Link
              href={`/insights/${guide.slug}`}
              className="
                group flex h-full flex-col
                overflow-hidden rounded-2xl
                border border-line
                bg-white
                transition-shadow
                hover:shadow-card
                focus-visible:outline-2
                focus-visible:outline-ocean
              "
            >
              {/* ================= ARTICLE IMAGE ================= */}

              <div
                className="
                  relative aspect-video
                  overflow-hidden bg-mist
                "
              >
                <Image
                  src={`/images/real/${
                    covers[guide.slug] ?? "home-hero"
                  }.webp`}
                  alt=""
                  fill
                  sizes="
                    (max-width: 767px) 100vw,
                    (max-width: 1023px) 50vw,
                    380px
                  "
                  className="
                    object-cover
                    motion-safe:transition-transform
                    motion-safe:duration-700
                    motion-safe:group-hover:scale-105
                  "
                />
              </div>

              {/* ================= ARTICLE CONTENT ================= */}

              <div
                className="
                  flex flex-1 flex-col
                  p-6
                "
              >
                {/* Reading Time */}

                <span
                  className="
                    mb-3 flex items-center
                    gap-2 text-xs
                    font-bold text-ocean
                  "
                >
                  <Clock3
                    size={15}
                    aria-hidden="true"
                  />

                  {guide.readTime}
                </span>

                {/* Article Title */}

                <h2
                  className="
                    text-xl leading-snug
                  "
                >
                  {guide.title}
                </h2>

                {/* Article Description */}

                <p
                  className="
                    text-sm leading-6
                    text-muted
                  "
                >
                  {guide.description}
                </p>

                {/* Read Guide Button */}

                <span
                  className="
                    mt-auto flex items-center
                    justify-between
                    border-t border-line
                    pt-4 text-sm
                    font-bold text-ocean
                  "
                >
                  Read guide

                  <ArrowUpRight
                    size={19}
                    aria-hidden="true"
                    className="
                      text-brand
                      motion-safe:transition-transform
                      motion-safe:group-hover:translate-x-1
                    "
                  />
                </span>
              </div>
            </Link>
          </motion.article>
        ))}
      </section>

      {/* ================= FINAL CTA ================= */}

      <Cta title="Which exhibition are you considering?" />
    </div>
  );
}