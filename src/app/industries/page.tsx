import Image from "next/image";
import Link from "next/link";
import * as motion from "framer-motion/client";

import {
  ArrowDown,
  ArrowUpRight,
  Users,
  FileCheck,
  PanelsTopLeft,
  Settings,
  Shirt,
  Wheat,
  HeartPulse,
  Car,
  Stethoscope,
  ScrollText,
  Building2,
  Package,
  Sparkles,
} from "lucide-react";

import * as ui from "@/components/styles";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { Cta } from "@/components/cta";
import { industries } from "@/content/industries";
import { metadata as makeMetadata } from "@/lib/seo";

export const metadata = makeMetadata(
  "Industries",
  "Industry-focused exhibition and trade-promotion support across textiles, food, healthcare, automotive, construction and more.",
  "/industries",
);

// =====================================================
// ANIMATION SETTINGS
// =====================================================

const ease = [0.22, 1, 0.36, 1] as const;

const view = {
  once: true,
  amount: 0.12,
};

const section =
  `${ui.shell} py-[clamp(36px,5vw,64px)]`;

const columns =
  "grid gap-6 md:grid-cols-2 lg:gap-12";

function reveal(delay = 0, x = 0) {
  return {
    initial: false as const,

    viewport: view,

    whileInView: {
      opacity: [0.3, 1],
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

// =====================================================
// INDUSTRY SVG ICONS
// =====================================================

const symbols = [
  Shirt,
  Wheat,
  HeartPulse,
  Car,
  Stethoscope,
  ScrollText,
  Building2,
  Package,
  Sparkles,
];

// =====================================================
// PLANNING CONTENT
// =====================================================

const lenses = [
  {
    icon: Users,
    title: "Audience",
    text: "Who makes, influences or approves a commercial decision in this sector?",
  },
  {
    icon: FileCheck,
    title: "Evidence",
    text: "What specifications, samples, certifications or demonstrations make the offer credible?",
  },
  {
    icon: PanelsTopLeft,
    title: "Experience",
    text: "How should the stand help a visitor understand, compare and discuss the product?",
  },
  {
    icon: Settings,
    title: "Operations",
    text: "What handling, utilities, compliance, travel and logistics need early decisions?",
  },
];

// =====================================================
// MAIN INDUSTRIES PAGE
// =====================================================

export default function Industries() {
  return (
    <div className="overflow-clip motion-reduce:[&_*]:transform-none! motion-reduce:[&_*]:opacity-100! motion-reduce:[&_path]:[stroke-dasharray:none]!">
      {/* ================= HERO SECTION ================= */}

      <section className="border-b border-line bg-cream py-8">
        <div className={ui.shell}>
          {/* BREADCRUMBS */}

          <Breadcrumbs
            items={[
              {
                name: "Home",
                path: "/",
              },
              {
                name: "Industries",
                path: "/industries",
              },
            ]}
          />

          {/* HERO GRID */}

          <div className="grid items-center gap-7 md:grid-cols-[1.5fr_1fr]">
            {/* LEFT CONTENT */}

            <div>
              <motion.p
                {...reveal()}
                className={ui.eyebrow}
              >
                Sector-led exhibition planning
              </motion.p>

              <motion.h1 {...reveal(0.07)}>
                Different industries need{" "}

                <span className="text-[#b84c0b]">
                  different conversations.
                </span>
              </motion.h1>

              <motion.div {...reveal(0.14)}>
                <p className={ui.lede}>
                  A successful exhibition presence reflects how
                  a sector buys, evaluates, specifies and builds
                  trust—not just how a stand looks.
                </p>

                <Link
                  href="#industry-grid"
                  className={`${ui.btn} ${ui.btnPrimary} mt-3`}
                >
                  Explore industries

                  <ArrowDown size={17} />
                </Link>
              </motion.div>
            </div>

            {/* ================= ANIMATED SVG HERO ================= */}

            <div
              aria-hidden="true"
              className="relative mx-auto grid aspect-[4/3] w-full max-w-[360px] grid-cols-3 place-items-center phone:max-w-[230px]"
            >
              {/* SVG CONNECTING LINES */}

              <svg
                viewBox="0 0 360 270"
                className="absolute inset-0 w-full"
                fill="none"
              >
                {/* BACKGROUND DOTTED GRID */}

                <path
                  d="M60 45H300M60 135H300M60 225H300M60 45V225M180 45V225M300 45V225"
                  stroke="#153d68"
                  strokeOpacity=".35"
                  strokeDasharray="3 5"
                />

                {/* ANIMATED ORANGE LINE */}

                <motion.path
                  d="M60 45H300V135H60V225H300"
                  stroke="#f47b20"
                  strokeWidth="2"
                  initial={false}
                  viewport={view}
                  whileInView={{
                    pathLength: [0, 1],
                  }}
                  transition={{
                    duration: 1.8,
                    ease,
                  }}
                />
              </svg>

              {/* ANIMATED INDUSTRY ICONS */}

              {symbols.map((Icon, index) => (
                <motion.div
                  key={index}
                  {...reveal(index * 0.055)}
                  className={`relative grid size-16 place-items-center rounded-2xl shadow-card phone:size-11 phone:rounded-xl ${
                    index === 4
                      ? "bg-brand text-ink"
                      : index % 2
                        ? "bg-white text-ocean"
                        : "bg-navy text-white"
                  }`}
                >
                  <Icon
                    className="size-7 phone:size-5"
                    strokeWidth={1.6}
                  />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ================= INDUSTRY FOCUS ================= */}

      <section
        id="industry-grid"
        className={`${section} scroll-mt-20`}
      >
        {/* INDUSTRY INTRO */}

        <div className={columns}>
          <motion.div {...reveal(0, -24)}>
            <p className={ui.eyebrow}>
              Industry focus
            </p>

            <h2>
              Start with the context behind the product.
            </h2>
          </motion.div>

          <motion.p
            {...reveal(0.05, 24)}
            className={ui.lede}
          >
            Machinery needs technical access and freight planning.
            Food needs sample handling and market-specific information.
            Fashion depends on collection logic, tactile presentation
            and seasonal timing. We shape the participation brief
            around those differences.
          </motion.p>
        </div>

        {/* ================= INDUSTRY CARDS ================= */}

        <div className={`${ui.cardGrid} mt-6`}>
          {industries.map((industry, index) => (
            <motion.div
              key={industry.slug}
              {...reveal((index % 3) * 0.08)}
            >
              <Link
                href={`/industries/${industry.slug}`}
                className={ui.card}
              >
                {/* INDUSTRY IMAGE */}

                <div className="relative aspect-video shrink-0 overflow-hidden bg-mist">
                  <Image
                    src={industry.image}
                    alt=""
                    fill
                    sizes="(max-width: 720px) 100vw, (max-width: 1160px) 50vw, 378px"
                    className="object-cover object-center motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-105"
                  />
                </div>

                {/* INDUSTRY CONTENT */}

                <div className={ui.cardCopy}>
                  <h3>
                    {industry.title}
                  </h3>

                  <p>
                    {industry.summary}
                  </p>

                  {/* ANIMATED ARROW */}

                  <span className={ui.linkArrow}>
                    View industry approach

                    <ArrowUpRight
                      size={17}
                      className="motion-safe:transition-transform motion-safe:group-hover:translate-x-1 motion-safe:group-hover:-translate-y-1"
                    />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ================= PLANNING SECTION ================= */}

      <section className={ui.darkSection}>
        <div className={`${section} relative`}>
          {/* SECTION HEADING */}

          <motion.div {...reveal()}>
            <p className={ui.eyebrow}>
              Planning priorities
            </p>

            <h2>
              What changes from one sector to the next.
            </h2>

            <p className={ui.lede}>
              These questions keep the exhibition plan grounded
              in a real buying environment.
            </p>
          </motion.div>

          {/* ANIMATED PLANNING CARDS */}

          <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {lenses.map(
              ({ icon: Icon, title, text }, index) => (
                <motion.div
                  key={title}
                  {...reveal(index * 0.08)}
                  className="group border-t border-white/25 pt-5 transition-colors hover:border-brand"
                >
                  {/* SVG ICON */}

                  <Icon
                    className="mb-4 size-7 text-brand motion-safe:transition-transform motion-safe:group-hover:-translate-y-1"
                  />

                  <h3>
                    {title}
                  </h3>

                  <p className="mt-2 text-[#c4d1de]">
                    {text}
                  </p>
                </motion.div>
              )
            )}
          </div>
        </div>
      </section>

      {/* ================= BUSINESS CASE SECTION ================= */}

      <section className={`${section} ${columns}`}>
        {/* LEFT CONTENT */}

        <motion.div {...reveal(0, -20)}>
          <p className={ui.eyebrow}>
            A sector not listed?
          </p>

          <h2>
            Start with the business case.
          </h2>
        </motion.div>

        {/* RIGHT CONTENT */}

        <motion.div
          {...reveal(0.06, 20)}
          className={ui.prose}
        >
          <p className={ui.lede}>
            Our sector experience spans product-led, technology-led
            and professional exhibition environments, and we welcome
            enquiries beyond the categories shown here.
          </p>

          <p>
            Tell us the product, intended market, buyer profile and
            event if known. We can shape the right research,
            participation and delivery approach.
          </p>

          <Link
            className={`${ui.btn} ${ui.btnDark}`}
            href="/enquiry?interest=general&source=industries-overview"
          >
            Discuss your sector

            <ArrowUpRight size={17} />
          </Link>
        </motion.div>
      </section>

      {/* ================= CALL TO ACTION ================= */}

      <Cta
        title="Which market conversation are you preparing for?"
      />
    </div>
  );
}