import Image from "next/image";
import Link from "next/link";
import * as motion from "framer-motion/client";

import {
  ArrowDown,
  ArrowUpRight,
  Users,
  Globe2,
  PanelsTopLeft,
  MessagesSquare,
} from "lucide-react";

import * as ui from "@/components/styles";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { Cta } from "@/components/cta";
import { metadata as makeMetadata } from "@/lib/seo";

// =====================================================
// SEO METADATA
// =====================================================

export const metadata = makeMetadata(
  "International exhibitions",
  "Find international exhibition opportunities aligned with your industry, market and business goals.",
  "/exhibitions",
);

// =====================================================
// EVENT FIT CONTENT
// =====================================================

const checks = [
  {
    icon: Users,
    title: "Audience fit",
    text: "Does the event bring together the buyers, distributors, specifiers or partners relevant to the objective?",
  },
  {
    icon: Globe2,
    title: "Market fit",
    text: "Is the geography commercially relevant, accessible and compatible with the offer?",
  },
  {
    icon: PanelsTopLeft,
    title: "Participation fit",
    text: "Can the team, stand, samples, demonstrations and budget support a credible presence?",
  },
  {
    icon: MessagesSquare,
    title: "Follow-up fit",
    text: "Is there ownership and capacity to progress conversations after the event?",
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

const columns =
  "grid items-center gap-8 md:grid-cols-2 lg:gap-14";

const enquiry =
  "/enquiry?interest=exhibition&source=exhibitions";

// =====================================================
// ANIMATION FUNCTION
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
// MAIN EXHIBITIONS PAGE
// =====================================================

export default function Exhibitions() {
  return (
    <div className="overflow-clip motion-reduce:[&_*]:transform-none! motion-reduce:[&_*]:opacity-100! motion-reduce:[&_path]:[stroke-dasharray:none]!">
      {/* ================= HERO SECTION ================= */}

      <section className="border-b border-line bg-cream pt-7 pb-12">
        <div className={ui.shell}>
          {/* BREADCRUMBS */}

          <Breadcrumbs
            items={[
              {
                name: "Home",
                path: "/",
              },
              {
                name: "Exhibitions",
                path: "/exhibitions",
              },
            ]}
          />

          {/* HERO GRID */}

          <div className={`${columns} mt-7`}>
            {/* HERO LEFT CONTENT */}

            <div>
              <motion.p
                {...reveal()}
                className={ui.eyebrow}
              >
                International exhibitions
              </motion.p>

              <motion.h1 {...reveal(0.08)}>
                Find the right room for your next{" "}

                <span className="text-[#b84c0b]">
                  business conversation.
                </span>
              </motion.h1>

              <motion.div {...reveal(0.16)}>
                <p className={ui.lede}>
                  We help businesses identify relevant trade
                  exhibitions and turn a promising opportunity
                  into a focused participation plan.
                </p>

                {/* HERO BUTTONS */}

                <div className="mt-6 flex flex-wrap items-center gap-5">
                  <Link
                    className={`${ui.btn} ${ui.btnPrimary}`}
                    href={enquiry}
                  >
                    Discuss an exhibition

                    <ArrowUpRight size={17} />
                  </Link>

                  <Link
                    href="#event-fit"
                    className={ui.linkArrow}
                  >
                    Check event fit

                    <ArrowDown size={16} />
                  </Link>
                </div>
              </motion.div>
            </div>

            {/* ================= HERO IMAGE ================= */}

            <motion.div
              {...reveal(0.1, 28)}
              className="group relative isolate"
            >
              {/* ORANGE BACKGROUND ACCENT */}

              <div
                aria-hidden="true"
                className="absolute -right-2 -bottom-2 -z-10 h-2/3 w-2/3 rounded-2xl bg-brand"
              />

              {/* RESPONSIVE IMAGE CONTAINER */}

              <div className="relative aspect-[3/2] overflow-hidden rounded-2xl bg-navy phone:aspect-video">
                <Image
                  src="/images/real/home-hero.webp"
                  alt="Business visitors and exhibitors at an international trade exhibition"
                  fill
                  priority
                  sizes="(max-width: 767px) 100vw, (max-width: 1208px) 50vw, 552px"
                  className="object-cover object-center motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-105"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ================= CHOOSE WITH PURPOSE ================= */}

      <section className={`${section} ${columns}`}>
        {/* LEFT CONTENT */}

        <motion.div {...reveal(0, -22)}>
          <p className={ui.eyebrow}>
            Choose with purpose
          </p>

          <h2>
            The best-known show is not always the best-fit show.
          </h2>

          <p className={ui.lede}>
            Event selection starts with the buyer, market and
            commercial conversation you want to create.
          </p>

          <p className="mb-0 text-muted">
            Accord Expo helps compare audience, geography,
            timing, total participation needs and the operational
            work required to arrive prepared.
          </p>
        </motion.div>

        {/* ================= ANIMATED FLOOR PLAN SVG ================= */}

        <motion.div
          {...reveal(0.06, 22)}
          className="rounded-2xl border border-line bg-mist p-5"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 440 190"
            fill="none"
            className="mx-auto w-full max-w-[440px]"
          >
            {/* EXHIBITION HALL STRUCTURE */}

            <g
              stroke="#99adbe"
              strokeWidth="1.5"
            >
              {/* OUTER FLOOR BOUNDARY */}

              <path d="M12 132V12H428V178H12V160" />

              {/* EXHIBITION STANDS */}

              {[28, 118, 208, 298].map((x) => (
                <g key={x}>
                  {/* TOP ROW STANDS */}

                  <rect
                    x={x}
                    y="28"
                    width="66"
                    height="36"
                    rx="4"
                    fill="white"
                  />

                  {/* BOTTOM ROW STANDS */}

                  <rect
                    x={x}
                    y="94"
                    width="66"
                    height="26"
                    rx="4"
                    fill="#dce6ef"
                  />
                </g>
              ))}

              {/* EXHIBITION AREA */}

              <rect
                x="210"
                y="138"
                width="198"
                height="24"
                rx="4"
                fill="#153d68"
              />
            </g>

            {/* HIGHLIGHTED EXHIBITION BOOTH */}

            <rect
              x="298"
              y="28"
              width="66"
              height="36"
              rx="4"
              fill="#f47b20"
            />

            {/* ANIMATED NAVIGATION ROUTE */}

            <motion.path
              d="M12 146H142Q196 146 196 102V91Q196 79 208 79H319Q331 79 331 67V46"
              stroke="#b84c0b"
              strokeWidth="3.5"
              strokeLinecap="round"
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

            {/* ENTRANCE POINT */}

            <circle
              cx="12"
              cy="146"
              r="6"
              fill="#0b1d36"
            />

            {/* ANIMATED LOCATION PIN */}

            <motion.g {...reveal(0.9)}>
              <path
                d="M331 46C326 40 316 31 316 21a15 15 0 1 1 30 0C346 31 336 40 331 46Z"
                fill="#0b1d36"
              />

              <circle
                cx="331"
                cy="21"
                r="5"
                fill="white"
              />
            </motion.g>
          </svg>
        </motion.div>
      </section>

      {/* ================= EVENT FIT SECTION ================= */}

      <section
        id="event-fit"
        className={`${ui.darkSection} scroll-mt-20`}
      >
        <div className={`${section} relative`}>
          {/* SECTION HEADING */}

          <motion.div {...reveal()}>
            <p className={ui.eyebrow}>
              The event-fit test
            </p>

            <h2>
              Four questions that sharpen the decision.
            </h2>
          </motion.div>

          {/* ANIMATED EVENT FIT CARDS */}

          <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {checks.map(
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

      {/* ================= EXHIBITION SEARCH ================= */}

      <section className={`${section} ${columns}`}>
        {/* LEFT CONTENT */}

        <motion.div {...reveal(0, -22)}>
          <p className={ui.eyebrow}>
            Exhibition search
          </p>

          <h2>
            Tell us the sector and market you want to explore.
          </h2>
        </motion.div>

        {/* RIGHT CONTENT */}

        <motion.div {...reveal(0.08, 22)}>
          <p className={ui.lede}>
            Share your product, preferred geography, timing
            and target audience. We&apos;ll help frame the
            search and the next participation steps.
          </p>

          {/* ENQUIRY BUTTON */}

          <Link
            className={`${ui.btn} ${ui.btnDark} mt-2`}
            href={enquiry}
          >
            Discuss an exhibition

            <ArrowUpRight size={17} />
          </Link>
        </motion.div>
      </section>

      {/* ================= CALL TO ACTION ================= */}

      <Cta
        title="Ready to explore the right exhibition?"
      />
    </div>
  );
}