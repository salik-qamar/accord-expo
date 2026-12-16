import * as motion from "framer-motion/client";

import {
  Eye,
  Target,
  Check,
} from "lucide-react";

import * as ui from "@/components/styles";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { Cta } from "@/components/cta";
import { metadata as makeMetadata } from "@/lib/seo";

export const metadata = makeMetadata(
  "Vision and mission",
  "Accord Expo's direction for responsible international trade-promotion and exhibition support.",
  "/about/vision-mission",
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

// MISSION CONTENT

const points = [
  "Understand the business objective before recommending activity.",
  "Match exhibitions with the right market and audience.",
  "Coordinate services with clear responsibilities and timelines.",
  "Help participants prepare for valuable conversations and follow-up.",
  "Build dependable working relationships across markets.",
];

export default function Vision() {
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
              {
                name: "Vision & mission",
                path: "/about/vision-mission",
              },
            ]}
          />

          <div className="grid items-center gap-6 md:grid-cols-[1.8fr_1fr]">
            {/* HERO CONTENT */}

            <div>
              <motion.div {...reveal()}>
                <p className={ui.eyebrow}>
                  Vision & mission
                </p>
              </motion.div>

              <motion.div {...reveal(0, 0.1)}>
                <h1>
                  Make international opportunity easier to understand

                  <span className="text-[#b84c0b]">
                    —and act on.
                  </span>
                </h1>
              </motion.div>
            </div>

            {/* CUSTOM ANIMATED COMPASS SVG */}

            <svg
              aria-hidden="true"
              viewBox="0 0 360 260"
              fill="none"
              className="mx-auto w-full max-w-[360px] text-ocean phone:max-w-[210px]"
            >
              {/* COMPASS OUTER STRUCTURE */}

              <g
                stroke="currentColor"
                strokeOpacity=".25"
              >
                {/* DOTTED OUTER RING */}

                <circle
                  cx="180"
                  cy="130"
                  r="116"
                  strokeDasharray="2 6"
                />

                {/* MAIN COMPASS RING */}

                <circle
                  cx="180"
                  cy="130"
                  r="99"
                />

                {/* COMPASS AXIS */}

                <path d="M58 130H302 M180 8V252" />

                {/* COMPASS MARKINGS */}

                {Array.from(
                  { length: 36 },
                  (_, index) => (
                    <path
                      key={index}
                      d="M180 32v9"
                      transform={`rotate(${index * 10} 180 130)`}
                    />
                  )
                )}
              </g>

              {/* ANIMATED COMPASS NEEDLE */}

              <motion.g
                initial={false}
                viewport={view}
                whileInView={{
                  rotate: [-35, 50, 38],
                }}
                transition={{
                  duration: 1.6,
                  ease,
                }}
                style={{
                  transformOrigin: "180px 130px",
                }}
              >
                {/* ORANGE NEEDLE */}

                <path
                  d="M180 42L199 130H161Z"
                  fill="var(--color-brand)"
                />

                {/* NAVY NEEDLE */}

                <path
                  d="M180 218L199 130H161Z"
                  fill="currentColor"
                />

                {/* CENTER POINT */}

                <circle
                  cx="180"
                  cy="130"
                  r="8"
                  fill="white"
                />
              </motion.g>
            </svg>
          </div>
        </div>
      </section>

      {/* ================= OUR VISION ================= */}

      <section
        className={`${ui.shell} grid items-center gap-6 py-12 md:grid-cols-2`}
      >
        {/* LEFT SECTION */}

        <motion.div {...reveal(-24)}>
          <Eye
            className="mb-4 size-9 text-ocean"
            aria-hidden="true"
          />

          <p className={ui.eyebrow}>
            Our vision
          </p>

          <h2>
            Better-connected businesses, better-prepared for global
            conversations.
          </h2>
        </motion.div>

        {/* RIGHT SECTION */}

        <motion.div
          {...reveal(24)}
          className="border-l-2 border-brand pl-6"
        >
          <p className={ui.lede}>
            To help companies and organisers meet across borders through
            relevant exhibitions, clear information and disciplined
            preparation.
          </p>
        </motion.div>
      </section>

      {/* ================= OUR MISSION ================= */}

      <section className={`${ui.darkSection} py-12`}>
        <div
          className={`${ui.shell} relative grid items-center gap-8 md:grid-cols-2`}
        >
          {/* MISSION CONTENT */}

          <motion.div {...reveal()}>
            <Target
              className="mb-4 size-9 text-brand"
              aria-hidden="true"
            />

            <p className={ui.eyebrow}>
              Our mission
            </p>

            <h2>
              Bring practical structure to the participation journey.
            </h2>

            <p className={ui.lede}>
              Accord Expo connects the right opportunity with the work
              required to approach it well.
            </p>
          </motion.div>

          {/* ANIMATED MISSION CHECKLIST */}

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