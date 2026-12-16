import Image from "next/image";
import Link from "next/link";
import * as motion from "framer-motion/client";

import {
  ArrowUpRight,
  Check,
} from "lucide-react";

import * as ui from "@/components/styles";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { Cta } from "@/components/cta";
import { metadata as makeMetadata } from "@/lib/seo";

export const metadata = makeMetadata(
  "About Accord Expo",
  "Learn how Accord Expo connects businesses, organisers and international exhibition opportunities.",
  "/about",
);

// ANIMATION SETTINGS

const ease = [0.22, 1, 0.36, 1] as const;

const view = {
  once: true,
  amount: 0.12,
};

function reveal(x = 0, delay = 0) {
  return {
    initial: false as const,

    viewport: view,

    whileInView: {
      opacity: [0.25, 1],
      x: [x, 0],
      y: [x ? 0 : 22, 0],
    },

    transition: {
      duration: 0.7,
      delay,
      ease,
    },
  };
}

// BELIEFS CONTENT

const points = [
  "The right opportunity begins with the right audience.",
  "Every service needs clear ownership and timing.",
  "Good exhibition design serves a business conversation.",
  "International work succeeds through reliable local coordination.",
  "Follow-up is part of participation—not an afterthought.",
];

export default function About() {
  return (
    <div className="overflow-clip motion-reduce:[&_div]:transform-none! motion-reduce:[&_li]:transform-none! motion-reduce:[&_g]:transform-none! motion-reduce:[&_div]:opacity-100! motion-reduce:[&_li]:opacity-100!">
      {/* ================= HERO SECTION ================= */}

      <section className="relative overflow-hidden border-b border-line bg-cream py-8">
        <div className={ui.shell}>
          {/* BREADCRUMBS */}

          <Breadcrumbs
            items={[
              {
                name: "Home",
                path: "/",
              },
              {
                name: "About",
                path: "/about",
              },
            ]}
          />

          <div className="grid items-center gap-6 md:grid-cols-[1.8fr_1fr]">
            {/* HERO CONTENT */}

            <div>
              <motion.div {...reveal()}>
                <p className={ui.eyebrow}>
                  About Accord Expo
                </p>
              </motion.div>

              <motion.div {...reveal(0, 0.08)}>
                <h1>
                  A bridge between business ambition and the{" "}

                  <span className="text-[#b84c0b]">
                    exhibition floor.
                  </span>
                </h1>
              </motion.div>

              <motion.div {...reveal(0, 0.16)}>
                <p className={ui.lede}>
                  Accord Expo is a New Delhi-based trade-promotion and
                  exhibition support organisation connecting companies,
                  exhibitors and organisers with international market
                  opportunities.
                </p>
              </motion.div>
            </div>

            {/* CUSTOM ANIMATED GLOBAL SVG */}

            <svg
              aria-hidden="true"
              viewBox="0 0 360 260"
              fill="none"
              className="mx-auto w-full max-w-[360px] text-ocean phone:max-w-[210px]"
            >
              {/* GLOBE STRUCTURE */}

              <g
                stroke="currentColor"
                strokeOpacity=".25"
              >
                {/* OUTER DOTTED CIRCLE */}

                <circle
                  cx="180"
                  cy="130"
                  r="116"
                  strokeDasharray="2 6"
                />

                {/* MAIN GLOBE */}

                <circle
                  cx="180"
                  cy="130"
                  r="99"
                />

                {/* AXIS */}

                <path d="M58 130H302 M180 8V252" />

                {/* LONGITUDE */}

                <ellipse
                  cx="180"
                  cy="130"
                  rx="54"
                  ry="99"
                />

                {/* LATITUDE */}

                <ellipse
                  cx="180"
                  cy="130"
                  rx="99"
                  ry="42"
                />

                {/* CURVED GRID */}

                <path d="M94 81Q180 40 266 81 M94 179Q180 220 266 179" />
              </g>

              {/* ANIMATED INTERNATIONAL ROUTE */}

              <motion.path
                d="M28 185Q94 41 180 130T332 75"
                stroke="var(--color-brand)"
                strokeWidth="3"
                strokeLinecap="round"
                className="motion-reduce:[stroke-dasharray:none]!"
                initial={false}
                viewport={view}
                whileInView={{
                  pathLength: [0, 1],
                }}
                transition={{
                  duration: 1.6,
                  ease,
                }}
              />

              {/* ANIMATED LOCATION DOTS */}

              {[
                [28, 185],
                [180, 130],
                [332, 75],
              ].map(([cx, cy], index) => (
                <motion.circle
                  key={cx}
                  cx={cx}
                  cy={cy}
                  r="6"
                  fill="currentColor"
                  className="motion-reduce:[r:6px]!"
                  initial={false}
                  viewport={view}
                  whileInView={{
                    r: [2, 9, 6],
                  }}
                  transition={{
                    delay: index * 0.38,
                    duration: 0.55,
                  }}
                />
              ))}
            </svg>
          </div>
        </div>
      </section>

      {/* ================= OUR ROLE SECTION ================= */}

      <section
        className={`${ui.shell} grid items-center gap-8 py-12 md:grid-cols-2`}
      >
        {/* LEFT CONTENT */}

        <motion.div {...reveal(-24)}>
          <p className={ui.eyebrow}>
            Our role
          </p>

          <h2>
            Connect. Prepare. Coordinate.
          </h2>

          <p className={ui.lede}>
            We turn an international ambition into a clear, practical
            participation plan.
          </p>

          <p>
            That can begin with understanding a target market and choosing
            a relevant event. It may continue through participation planning,
            promotion, booth coordination, travel, logistics and on-site
            support—shaped around the needs of each engagement.
          </p>

          <p>
            Our approach connects strategy with delivery. Clear
            responsibilities, informed decisions and timely coordination
            help exhibitors arrive ready for meaningful conversations
            and purposeful follow-up.
          </p>
        </motion.div>

        {/* RIGHT IMAGE */}

        <motion.div
          {...reveal(24)}
          className="group relative aspect-video overflow-hidden rounded-2xl"
        >
          <Image
            src="/images/real/market-strategy.webp"
            alt="International trade exhibition viewed from above"
            fill
            sizes="(max-width: 767px) 100vw, (max-width: 1208px) 50vw, 564px"
            className="object-cover object-center motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-105"
          />
        </motion.div>
      </section>

      {/* ================= WHAT WE BELIEVE ================= */}

      <section className="bg-mist py-10">
        <div
          className={`${ui.shell} grid items-start gap-6 md:grid-cols-2`}
        >
          {/* LEFT TITLE */}

          <motion.div {...reveal()}>
            <h2>
              What we believe
            </h2>

            <Link
              href="/about/vision-mission"
              className={`${ui.btn} ${ui.btnDark}`}
            >
              Read our vision and mission

              <ArrowUpRight
                size={18}
                aria-hidden="true"
              />
            </Link>
          </motion.div>

          {/* ANIMATED CHECKLIST */}

          <ul className="divide-y divide-current/15">
            {points.map((item, index) => (
              <motion.li
                key={item}
                {...reveal(-14, index * 0.055)}
                className="flex items-start gap-3 py-3"
              >
                <Check
                  aria-hidden="true"
                  className="mt-0.5 size-5 shrink-0 text-brand"
                />

                {item}
              </motion.li>
            ))}
          </ul>
        </div>
      </section>

      {/* ================= CALL TO ACTION ================= */}

      <Cta />
    </div>
  );
}