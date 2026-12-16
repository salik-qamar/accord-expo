import Image from "next/image";
import Link from "next/link";
import * as motion from "framer-motion/client";

import {
  ArrowDown,
  ArrowUpRight,
  MapPin,
  MapPinCheck,
  ClipboardCheck,
  Network as NetworkIcon,
  SlidersHorizontal,
} from "lucide-react";

import * as ui from "@/components/styles";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { Cta } from "@/components/cta";
import { site } from "@/content/site";
import { metadata as makeMetadata } from "@/lib/seo";

// =====================================================
// SEO METADATA
// =====================================================

export const metadata = makeMetadata(
  "Global network",
  "How Accord Expo supports international exhibition participation across major global market regions.",
  "/global-network",
);

// =====================================================
// OPERATING PRINCIPLES
// =====================================================

const principles = [
  {
    icon: MapPinCheck,
    title: "Verify locally",
    text: "Confirm the event, venue rules, timelines and working relationships for the actual destination.",
  },
  {
    icon: ClipboardCheck,
    title: "Scope clearly",
    text: "Document what Accord Expo, the organiser, exhibitor and specialist suppliers each own.",
  },
  {
    icon: NetworkIcon,
    title: "Coordinate centrally",
    text: "Keep decisions, approvals and dependencies connected through one working plan.",
  },
  {
    icon: SlidersHorizontal,
    title: "Adapt intelligently",
    text: "Shape communication, samples, meetings and operations for the market—not from a generic template.",
  },
];

// =====================================================
// DECORATIVE SVG GLOBE CONNECTIONS
// =====================================================

const routes = [
  {
    x: 130,
    y: 128,
    d: "M284 154 Q196 30 130 128",
  },
  {
    x: 181,
    y: 231,
    d: "M284 154 Q198 114 181 231",
  },
  {
    x: 239,
    y: 76,
    d: "M284 154 Q312 92 239 76",
  },
  {
    x: 347,
    y: 190,
    d: "M284 154 Q343 122 347 190",
  },
  {
    x: 264,
    y: 250,
    d: "M284 154 Q325 225 264 250",
  },
];

// =====================================================
// FRAMER MOTION SETTINGS
// =====================================================

const ease = [0.22, 1, 0.36, 1] as const;

const view = {
  once: true,
  amount: 0.15,
};

// =====================================================
// TAILWIND STYLING
// =====================================================

const section =
  `${ui.shell} py-[clamp(36px,5vw,64px)]`;

const enquiry =
  "/enquiry?interest=trade-promotion&source=global-network";

// =====================================================
// REUSABLE ANIMATION SETTINGS
// =====================================================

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
      duration: 0.7,
      delay,
      ease,
    },
  };
}

// =====================================================
// MAIN GLOBAL NETWORK PAGE
// =====================================================

export default function Network() {
  return (
    <div className="overflow-clip motion-reduce:[&_*]:transform-none! motion-reduce:[&_*]:opacity-100! motion-reduce:[&_path]:[stroke-dasharray:none]!">
      {/* ================= HERO SECTION ================= */}

      <section className="border-b border-line bg-cream pt-7 pb-10">
        <div className={ui.shell}>
          {/* BREADCRUMBS */}

          <Breadcrumbs
            items={[
              {
                name: "Home",
                path: "/",
              },
              {
                name: "Global network",
                path: "/global-network",
              },
            ]}
          />

          {/* HERO GRID */}

          <div className="grid items-center gap-6 md:grid-cols-[1.2fr_1fr]">
            {/* HERO LEFT CONTENT */}

            <div>
              <motion.p
                {...reveal()}
                className={ui.eyebrow}
              >
                International outlook
              </motion.p>

              <motion.h1 {...reveal(0.08)}>
                A network built around{" "}

                <span className="text-[#b84c0b]">
                  working relationships.
                </span>
              </motion.h1>

              <motion.div {...reveal(0.16)}>
                <p className={ui.lede}>
                  Accord Expo approaches global reach event by
                  event, combining strong information, defined
                  responsibilities and local delivery capability.
                </p>

                {/* HERO BUTTONS */}

                <div className="mt-6 flex flex-wrap items-center gap-5">
                  <Link
                    href="#markets"
                    className={`${ui.btn} ${ui.btnPrimary}`}
                  >
                    Explore markets

                    <ArrowDown size={17} />
                  </Link>

                  <Link
                    href={enquiry}
                    className={ui.linkArrow}
                  >
                    Discuss a market

                    <ArrowUpRight size={17} />
                  </Link>
                </div>
              </motion.div>
            </div>

            {/* ================= ANIMATED SVG GLOBE ================= */}

            <motion.div {...reveal(0.08, 22)}>
              <svg
                viewBox="0 0 480 320"
                fill="none"
                aria-hidden="true"
                className="mx-auto w-full max-w-[480px] phone:max-w-[320px]"
              >
                {/* GLOBE GRADIENT */}

                <defs>
                  <radialGradient
                    id="network-glow"
                    cx="32%"
                    cy="23%"
                    r="78%"
                  >
                    <stop stopColor="#285e8f" />

                    <stop
                      offset="1"
                      stopColor="#071426"
                    />
                  </radialGradient>
                </defs>

                {/* OUTER DOTTED CIRCLE */}

                <circle
                  cx="240"
                  cy="160"
                  r="151"
                  stroke="#9baebf"
                  strokeDasharray="2 6"
                />

                {/* MAIN GLOBE BACKGROUND */}

                <circle
                  cx="240"
                  cy="160"
                  r="135"
                  fill="url(#network-glow)"
                />

                {/* GLOBE LATITUDE AND LONGITUDE */}

                <g
                  stroke="#c3dcf6"
                  strokeOpacity=".26"
                >
                  {[45, 92, 122].map((radius) => (
                    <g key={radius}>
                      {/* VERTICAL LINES */}

                      <ellipse
                        cx="240"
                        cy="160"
                        rx={radius}
                        ry="135"
                      />

                      {/* HORIZONTAL LINES */}

                      <ellipse
                        cx="240"
                        cy="160"
                        rx="135"
                        ry={radius}
                      />
                    </g>
                  ))}

                  {/* CENTER AXIS */}

                  <path d="M105 160H375M240 25V295" />
                </g>

                {/* ORANGE ORBIT RING */}

                <ellipse
                  cx="240"
                  cy="160"
                  rx="222"
                  ry="54"
                  transform="rotate(-19 240 160)"
                  stroke="#f47b20"
                  strokeWidth="1.6"
                />

                {/* ANIMATED INTERNATIONAL CONNECTIONS */}

                {routes.map(({ x, y, d }, index) => (
                  <g key={x}>
                    {/* ANIMATED ROUTE DRAWING */}

                    <motion.path
                      d={d}
                      stroke="white"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      initial={false}
                      viewport={view}
                      whileInView={{
                        pathLength: [0, 1],
                      }}
                      transition={{
                        duration: 1.2,
                        delay: 0.2 + index * 0.12,
                        ease,
                      }}
                    />

                    {/* LOCATION POINT */}

                    <motion.circle
                      cx={x}
                      cy={y}
                      r="5"
                      fill="#ff9143"
                      stroke="white"
                      strokeWidth="2"
                      initial={false}
                      viewport={view}
                      whileInView={{
                        opacity: [0, 1],
                      }}
                      transition={{
                        duration: 0.35,
                        delay: 0.8 + index * 0.12,
                      }}
                    />
                  </g>
                ))}

                {/* CENTRAL NETWORK POINT */}

                <circle
                  cx="284"
                  cy="154"
                  r="15"
                  stroke="#ffad6c"
                />

                <circle
                  cx="284"
                  cy="154"
                  r="8"
                  fill="#f47b20"
                  stroke="white"
                  strokeWidth="2"
                />
              </svg>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ================= GLOBAL MARKETS SECTION ================= */}

      <section
        id="markets"
        className={`${section} scroll-mt-20 grid items-center gap-9 md:grid-cols-2 lg:gap-14`}
      >
        {/* LEFT CONTENT */}

        <motion.div {...reveal(0, -22)}>
          <p className={ui.eyebrow}>
            How we work across borders
          </p>

          <h2>
            Market by market. Event by event.
          </h2>

          <p className={ui.lede}>
            Every destination has its own organiser, venue,
            supplier, deadline and sector requirements. We
            assemble the right support around the country
            and project in view.
          </p>

          {/* RESPONSIVE EXHIBITION IMAGE */}

          <div className="group relative mt-6 aspect-[2/1] overflow-hidden rounded-2xl bg-mist">
            <Image
              src="/images/real/market-strategy.webp"
              alt="Exhibition stands and visitors on a trade show floor"
              fill
              sizes="(max-width: 767px) 100vw, (max-width: 1208px) 50vw, 552px"
              className="object-cover object-center motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-105"
            />
          </div>
        </motion.div>

        {/* ================= REGION LIST ================= */}

        <div>
          <motion.div {...reveal(0.06, 18)}>
            <h3>
              Which region are you considering?
            </h3>

            <p className="mt-2 text-muted">
              Select a region to discuss market research,
              representation or exhibition support for
              your project.
            </p>
          </motion.div>

          {/* DYNAMIC REGION CARDS */}

          <ul className="mt-5 space-y-2">
            {site.regions.map((region, index) => (
              <motion.li
                key={region}
                {...reveal(index * 0.07, 18)}
              >
                <Link
                  href={`${enquiry}-${region
                    .toLowerCase()
                    .replaceAll(" ", "-")}`}
                  aria-label={`Enquire about trade promotion in ${region}`}
                  className="group flex items-center gap-3 rounded-xl border border-line bg-white px-4 py-3 font-bold transition-colors hover:border-brand hover:bg-cream"
                >
                  {/* LOCATION ICON */}

                  <MapPin
                    size={19}
                    className="text-[#b84c0b]"
                  />

                  {/* REGION NAME */}

                  {region}

                  {/* ANIMATED ARROW */}

                  <ArrowUpRight
                    size={18}
                    className="ml-auto text-ocean motion-safe:transition-transform motion-safe:group-hover:translate-x-1 motion-safe:group-hover:-translate-y-1"
                  />
                </Link>
              </motion.li>
            ))}
          </ul>
        </div>
      </section>

      {/* ================= OPERATING PRINCIPLES ================= */}

      <section className={ui.darkSection}>
        <div className={`${section} relative`}>
          {/* SECTION HEADING */}

          <motion.div {...reveal()}>
            <p className={ui.eyebrow}>
              Our operating principles
            </p>

            <h2>
              Global perspective, practical delivery.
            </h2>
          </motion.div>

          {/* ANIMATED PRINCIPLE CARDS */}

          <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {principles.map(
              (
                {
                  icon: Icon,
                  title,
                  text,
                },
                index
              ) => (
                <motion.article
                  key={title}
                  {...reveal(index * 0.08)}
                  className="group rounded-xl border border-white/15 bg-white/5 p-5 transition-colors hover:border-brand hover:bg-white/10"
                >
                  {/* SVG ICON */}

                  <span className="mb-5 grid size-11 place-items-center rounded-full bg-brand/10 text-brand transition-colors group-hover:bg-brand group-hover:text-ink">
                    <Icon
                      size={22}
                      aria-hidden="true"
                    />
                  </span>

                  {/* CARD TITLE */}

                  <h3>
                    {title}
                  </h3>

                  {/* CARD DESCRIPTION */}

                  <p className="mt-2 mb-0 text-[#c4d1de]">
                    {text}
                  </p>
                </motion.article>
              )
            )}
          </div>
        </div>
      </section>

      {/* ================= CALL TO ACTION ================= */}

      <Cta title="Which market are you exploring?" />
    </div>
  );
}