import Image from "next/image";
import Link from "next/link";
import * as motion from "framer-motion/client";

import {
  ArrowUpRight,
  Check,
  Crosshair,
  PanelsTopLeft,
  Truck,
  MessagesSquare,
} from "lucide-react";

import * as ui from "@/components/styles";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { Cta } from "@/components/cta";
import { metadata as makeMetadata } from "@/lib/seo";

export const metadata = makeMetadata(
  "For exhibitors",
  "A practical path for exporters and manufacturers preparing for international exhibition participation.",
  "/exhibitors",
);

// ================= EXHIBITOR STAGES =================

const stages = [
  {
    icon: Crosshair,
    title: "Choose the show",
    text: "Compare visitor profiles, location and dates against the buyers you want to meet.",
  },
  {
    icon: PanelsTopLeft,
    title: "Design the stand",
    text: "Plan where visitors can see a demonstration, compare samples and sit down for a meeting.",
  },
  {
    icon: Truck,
    title: "Coordinate delivery",
    text: "Bring freight, travel, production and venue approvals together on one timeline.",
  },
  {
    icon: MessagesSquare,
    title: "Follow up",
    text: "Record what each buyer asked for, who will respond and when they will get back in touch.",
  },
];

// ================= PREPARATION CHECKLIST =================

const brief = [
  "Your product and what sets it apart",
  "The market or buyer you want to reach",
  "An exhibition you’re considering, if any",
  "Your timeline, budget and support needs",
  "Who will attend and follow up with buyers",
  "Samples, machinery or special handling needs",
];

// ================= ANIMATION SETTINGS =================

const ease = [0.22, 1, 0.36, 1] as const;

const spacing = "py-[clamp(40px,5vw,72px)]";

const enquiry = "/enquiry?interest=exhibition&source=exhibitors";

function reveal(delay = 0, x = 0) {
  return {
    initial: false as const,

    whileInView: {
      opacity: [0.45, 1],
      x: [x, 0],
      y: [x ? 0 : 18, 0],
    },

    viewport: {
      once: true,
      amount: 0.12,
    },

    transition: {
      duration: 0.65,
      delay,
      ease,
    },
  };
}

export default function Exhibitors() {
  return (
    <div
      className="
        overflow-clip
        motion-reduce:[&_*]:transform-none!
        motion-reduce:[&_*]:opacity-100!
      "
    >
      {/* ================= HERO SECTION ================= */}

      <section
        className="
          border-b border-line
          bg-cream pt-7 pb-12
        "
      >
        <div className={ui.shell}>
          <Breadcrumbs
            items={[
              {
                name: "Home",
                path: "/",
              },
              {
                name: "For exhibitors",
                path: "/exhibitors",
              },
            ]}
          />

          <div
            className="
              grid items-center gap-9
              lg:grid-cols-[.95fr_1.05fr]
            "
          >
            {/* Hero Content */}

            <div>
              <motion.p
                {...reveal()}
                className={ui.eyebrow}
              >
                For exhibitors
              </motion.p>

              <motion.h1 {...reveal(0.06)}>
                Make every{" "}
                <span className="text-[#b84c0b]">
                  square metre
                </span>{" "}
                count.
              </motion.h1>

              <motion.div {...reveal(0.13)}>
                <p className={ui.lede}>
                  Accord Expo helps exporters and manufacturers
                  choose a show, prepare their stand and meet
                  the buyers they want to reach.
                </p>

                {/* Hero Buttons */}

                <div
                  className="
                    mt-6 flex flex-wrap
                    items-center gap-5
                  "
                >
                  <Link
                    href={enquiry}
                    className={`${ui.btn} ${ui.btnPrimary}`}
                  >
                    Discuss your participation

                    <ArrowUpRight size={17} />
                  </Link>

                  <a
                    href="#brief"
                    className={ui.linkArrow}
                  >
                    What to bring
                  </a>
                </div>
              </motion.div>
            </div>

            {/* Hero Exhibition Image */}

            <motion.div
              {...reveal(0.1, 24)}
              className="
                relative aspect-video
                overflow-hidden rounded-2xl
                shadow-card
              "
            >
              <Image
                src="/images/real/home-hero.png"
                alt="Exhibitors holding business conversations at an international trade show"
                fill  
                priority
                sizes="
                  (max-width: 1023px) 100vw,
                  (max-width: 1208px) 51vw,
                  590px
                "
                className="
                  object-cover object-center
                  motion-safe:transition-transform
                  motion-safe:duration-700
                  motion-safe:hover:scale-[1.035]
                "
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* ================= EXHIBITOR STRATEGY ================= */}

      <section className={spacing}>
        <div className={`${ui.shell} ${ui.split}`}>
          {/* Left Heading */}

          <motion.div {...reveal(0, -18)}>
            <p className={ui.eyebrow}>
              Exhibitor strategy
            </p>

            <h2>
              What should a buyer remember after leaving
              your stand?
            </h2>
          </motion.div>

          {/* Right Content */}

          <motion.div
            {...reveal(0.08)}
            className={ui.prose}
          >
            <p className={ui.lede}>
              Start with the decision you want a visitor to
              make. A distributor may want to compare the range.
              An engineer may need to see a machine run with a
              specific material.
            </p>

            <p>
              We help you decide which samples to ship, how
              to use the space, who should lead each meeting
              and what to send afterwards.
            </p>

            <Link
              href="/exhibitions"
              className={ui.linkArrow}
            >
              Explore exhibitions

              <ArrowUpRight size={17} />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ================= EXHIBITOR PATHWAY ================= */}

      <section className={`${ui.darkSection} ${spacing}`}>
        <div className={`${ui.shell} relative`}>
          <p className={ui.eyebrow}>
            The exhibitor pathway
          </p>

          <motion.h2 {...reveal()}>
            From choosing a show to following up.
          </motion.h2>

          <div
            className="
              relative mt-9 grid gap-7
              sm:grid-cols-2
              lg:grid-cols-4
              lg:gap-0
            "
          >
            {/* Animated SVG Connecting Line */}

            <svg
              aria-hidden="true"
              viewBox="0 0 300 20"
              preserveAspectRatio="none"
              className="
                absolute top-3 left-6
                hidden h-6 w-3/4
                lg:block
              "
            >
              <motion.path
                d="M0 10 Q50 1 100 10 Q150 19 200 10 Q250 1 300 10"
                stroke="#f47b20"
                fill="none"
                strokeWidth="1.5"
                initial={false}
                whileInView={{
                  pathLength: [0, 1],
                }}
                viewport={{
                  once: true,
                }}
                transition={{
                  duration: 1.25,
                  ease,
                }}
                className="
                  motion-reduce:[stroke-dasharray:none]!
                "
              />
            </svg>

            {/* Animated Process Cards */}

            {stages.map(
              ({ icon: Icon, title, text }, index) => (
                <motion.div
                  key={title}
                  {...reveal(index * 0.09)}
                  className="
                    group relative
                    lg:pr-6
                  "
                >
                  {/* Process Icon */}

                  <span
                    className="
                      mb-5 grid size-12
                      place-items-center
                      rounded-xl
                      bg-brand text-navy
                      motion-safe:transition-transform
                      motion-safe:group-hover:-translate-y-1
                    "
                  >
                    <Icon
                      size={23}
                      aria-hidden="true"
                    />
                  </span>

                  {/* Process Content */}

                  <h3>{title}</h3>

                  <p
                    className="
                      mb-0 text-sm
                      leading-6 text-slate-300
                    "
                  >
                    {text}
                  </p>
                </motion.div>
              ),
            )}
          </div>
        </div>
      </section>

      {/* ================= PREPARATION CHECKLIST ================= */}

      <section
        id="brief"
        className="
          scroll-mt-20
          pt-12 pb-4
        "
      >
        <div
          className={`
            ${ui.shell}
            grid gap-8
            lg:grid-cols-[2fr_3fr]
          `}
        >
          {/* Checklist Heading */}

          <motion.div {...reveal()}>
            <p className={ui.eyebrow}>
              Your first conversation
            </p>

            <h2>What to bring.</h2>

            <p className={ui.lede}>
              Share what you already know. We can work
              through the open questions together.
            </p>
          </motion.div>

          {/* Animated Checklist Items */}

          <ul
            className="
              grid list-none
              gap-x-6 p-0
              sm:grid-cols-2
            "
          >
            {brief.map((item, index) => (
              <motion.li
                key={item}
                {...reveal((index % 2) * 0.08)}
                className="
                  flex items-start gap-3
                  border-b border-line
                  py-4 text-sm
                  leading-6 font-semibold
                "
              >
                <Check
                  size={18}
                  className="
                    mt-1 shrink-0
                    text-brand
                  "
                  aria-hidden="true"
                />

                {item}
              </motion.li>
            ))}
          </ul>
        </div>
      </section>

      {/* ================= FINAL CTA ================= */}

      <Cta title="Prepare for your next exhibition." />
    </div>
  );
}