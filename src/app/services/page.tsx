import * as ui from "@/components/styles";
import Image from "next/image";
import Link from "next/link";
import * as motion from "framer-motion/client";

import {
  ArrowUpRight,
  ArrowDown,
  Check,
  Compass,
  Layers,
  Truck,
  Handshake,
} from "lucide-react";

import { Breadcrumbs } from "@/components/breadcrumbs";
import { Cta } from "@/components/cta";
import { services } from "@/content/services";
import { metadata as makeMetadata } from "@/lib/seo";

export const metadata = makeMetadata(
  "Exhibition and trade-promotion services",
  "Explore Accord Expo services for exhibition participation, trade promotion, research, booths, travel, logistics and on-site support.",
  "/services",
);

// =====================================================
// ANIMATION SETTINGS
// =====================================================

const ease = [0.22, 1, 0.36, 1] as const;

const view = {
  once: true,
  amount: 0.12,
};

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
      ease,
      delay,
    },
  };
}

// =====================================================
// PROCESS CONTENT
// =====================================================

const pathway = [
  {
    title: "Discover",
    text: "Define the market, audience, business objective and evidence needed to make a sound event decision.",
  },
  {
    title: "Design",
    text: "Translate the objective into a participation brief covering space, story, meetings, materials and responsibilities.",
  },
  {
    title: "Deliver",
    text: "Coordinate the approved suppliers, travel, logistics, production and show-site work against one timeline.",
  },
  {
    title: "Develop",
    text: "Organise conversations, ownership and follow-up so the value of participation continues after the show.",
  },
];

const icons = [
  Compass,
  Layers,
  Truck,
  Handshake,
];

// =====================================================
// SERVICE BENEFITS
// =====================================================

const benefits = [
  "Clear ownership",
  "Event-specific scope",
  "Practical timelines",
  "Clear expectations",
];

// =====================================================
// TAILWIND STYLING
// =====================================================

const columns =
  "grid gap-8 md:grid-cols-2";

const section =
  `${ui.shell} py-[clamp(36px,5vw,64px)]`;

const photo =
  "object-cover object-center motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-105";

// =====================================================
// MAIN SERVICES PAGE
// =====================================================

export default function Services() {
  return (
    <div className="overflow-clip motion-reduce:[&_*]:opacity-100! motion-reduce:[&_*]:transform-none! motion-reduce:[&_path]:[stroke-dasharray:none]!">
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
                name: "Services",
                path: "/services",
              },
            ]}
          />

          {/* HERO GRID */}

          <div className="grid items-center gap-8 md:grid-cols-[1.3fr_1fr]">
            {/* HERO LEFT CONTENT */}

            <div>
              <motion.div {...reveal()}>
                <p className={ui.eyebrow}>
                  Connected exhibition services
                </p>

                <h1>
                  One plan for everything{" "}

                  <span className="text-[#b84c0b]">
                    around the show.
                  </span>
                </h1>
              </motion.div>

              <motion.div {...reveal(0.1)}>
                <p className={ui.lede}>
                  From the first market question to the last follow-up
                  action, Accord Expo helps connect the commercial,
                  creative and operational work of international
                  exhibition participation.
                </p>

                <Link
                  href="#services"
                  className={`${ui.btn} ${ui.btnPrimary} mt-2`}
                >
                  Explore services

                  <ArrowDown size={17} />
                </Link>
              </motion.div>
            </div>

            {/* ================= ANIMATED HERO SVG ================= */}

            <svg
              viewBox="0 0 400 280"
              aria-hidden="true"
              className="mx-auto w-full max-w-[420px] phone:max-w-[280px]"
            >
              {/* BACKGROUND GRID LINES */}

              <g
                stroke="#153d68"
                strokeOpacity=".18"
                strokeDasharray="4 5"
              >
                <path d="M15 156L229 263M171 263L385 156M200 8V270M39 68L361 229M361 68L39 229" />
              </g>

              {/* EXHIBITION FLOOR */}

              <motion.g {...reveal()}>
                <path
                  d="M42 174L200 95L358 174L200 253Z"
                  fill="#dce5ed"
                />

                <path
                  d="M42 174V183L200 262L358 183V174L200 253Z"
                  fill="#153d68"
                />
              </motion.g>

              {/* EXHIBITION BOOTH WALLS */}

              <motion.g {...reveal(0.12)}>
                {/* LEFT WALL */}

                <path
                  d="M74 174V76L200 13V111Z"
                  fill="#153d68"
                />

                {/* RIGHT WALL */}

                <path
                  d="M200 13L326 76V174L200 111Z"
                  fill="#0b1d36"
                />

                {/* WHITE DISPLAY SCREEN */}

                <path
                  d="M88 143V88L182 41V96Z"
                  fill="#ffffff"
                />

                {/* CHART BARS */}

                <path
                  d="M100 123V105M120 113V85M140 103V90M160 93V65"
                  stroke="#f47b20"
                  strokeWidth="9"
                />

                {/* BRAND DISPLAY LINES */}

                <path
                  d="M220 56L302 97M220 71L281 101"
                  stroke="white"
                  strokeWidth="5"
                />

                {/* ORANGE TOP BORDER */}

                <path
                  d="M74 76L200 13L326 76"
                  stroke="#f47b20"
                  strokeWidth="7"
                  fill="none"
                />
              </motion.g>

              {/* RECEPTION COUNTER */}

              <motion.g {...reveal(0.25)}>
                {/* COUNTER TOP */}

                <path
                  d="M146 161L187 140L254 173L213 194Z"
                  fill="white"
                />

                {/* COUNTER FRONT */}

                <path
                  d="M146 161V193L213 226V194Z"
                  fill="#f47b20"
                />

                {/* COUNTER SIDE */}

                <path
                  d="M213 194V226L254 205V173Z"
                  fill="#b84c0b"
                />
              </motion.g>

              {/* ANIMATED SVG DRAWING LINE */}

              <motion.path
                d="M25 117L25 174L200 262L375 174V117"
                fill="none"
                stroke="#f47b20"
                strokeWidth="2"
                initial={false}
                viewport={view}
                whileInView={{
                  pathLength: [0, 1],
                }}
                transition={{
                  duration: 1.6,
                  ease,
                  delay: 0.2,
                }}
              />
            </svg>
          </div>
        </div>
      </section>

      {/* ================= SERVICES INTRO ================= */}

      <section
        id="services"
        className={`${section} scroll-mt-20`}
      >
        <div className={columns}>
          {/* LEFT SIDE HEADING */}

          <motion.div {...reveal(0, -24)}>
            <p className={ui.eyebrow}>
              What we coordinate
            </p>

            <h2>
              Build the right scope—not a bundle of disconnected tasks.
            </h2>
          </motion.div>

          {/* RIGHT SIDE CONTENT */}

          <motion.div {...reveal(0.05, 24)}>
            <p className={ui.lede}>
              Some businesses need research and event selection.
              Others arrive with a confirmed show and need a stand,
              freight, travel or on-site coordination. We start
              with the gap, then define only the support that
              belongs in the engagement.
            </p>

            {/* BENEFITS CHECKLIST */}

            <ul className="mt-4 grid gap-3 text-ocean sm:grid-cols-2">
              {benefits.map((item) => (
                <li
                  key={item}
                  className="flex gap-2 font-semibold"
                >
                  <Check
                    className="mt-1 size-4 shrink-0 text-brand"
                  />

                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* ================= SERVICE CARDS ================= */}

        <div className={`${ui.cardGrid} mt-8`}>
          {services.map((service, index) => (
            <motion.div
              key={service.slug}
              {...reveal((index % 3) * 0.08)}
            >
              <Link
                href={`/services/${service.slug}`}
                className={`service-card ${ui.card}`}
              >
                {/* SERVICE IMAGE */}

                <div className="relative aspect-video shrink-0 overflow-hidden bg-mist">
                  <Image
                    src={service.image}
                    alt=""
                    fill
                    className={photo}
                    sizes="(max-width: 720px) 100vw, (max-width: 1160px) 50vw, 378px"
                  />
                </div>

                {/* SERVICE CONTENT */}

                <div className={ui.cardCopy}>
                  <h3>
                    {service.title}
                  </h3>

                  <p>
                    {service.summary}
                  </p>

                  {/* ANIMATED EXPLORE LINK */}

                  <span className={ui.linkArrow}>
                    Explore service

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

      {/* ================= PROCESS SECTION ================= */}

      <section className={ui.darkSection}>
        <div className={`${section} relative`}>
          {/* PROCESS HEADING */}

          <motion.div
            {...reveal()}
            className="max-w-[720px]"
          >
            <p className={ui.eyebrow}>
              A connected pathway
            </p>

            <h2>
              Move from possibility to a show-ready operation.
            </h2>

            <p className={ui.lede}>
              The sequence protects the business objective from
              getting lost inside production tasks.
            </p>
          </motion.div>

          {/* PROCESS GRID */}

          <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {pathway.map((step, index) => {
              const Icon = icons[index];

              return (
                <motion.div
                  key={step.title}
                  {...reveal(index * 0.09)}
                  className="group border-t border-white/25 pt-5 transition-colors hover:border-brand"
                >
                  {/* ANIMATED SVG ICON */}

                  <Icon
                    size={26}
                    className="mb-4 text-brand motion-safe:transition-transform motion-safe:group-hover:-translate-y-1"
                  />

                  <h3>
                    {step.title}
                  </h3>

                  <p className="mt-2 text-[#c4d1de]">
                    {step.text}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= WHERE TO BEGIN ================= */}

      <section className={`${section} ${columns}`}>
        {/* LEFT HEADING */}

        <motion.div {...reveal(0, -20)}>
          <p className={ui.eyebrow}>
            Where to begin
          </p>

          <h2>
            You do not need a finished brief.
          </h2>
        </motion.div>

        {/* RIGHT CONTENT */}

        <motion.div
          {...reveal(0.05, 20)}
          className={ui.prose}
        >
          <p className={ui.lede}>
            A useful first conversation can start with a target
            country, a product category, a confirmed event—or
            simply a question about whether exhibitions are
            the right route.
          </p>

          <p>
            Share what is already known, what decision is still open
            and what timing matters. Accord Expo can then identify
            the next sensible step, the information required and
            the services that may belong in scope.
          </p>

          <Link
            href="/enquiry?interest=service&source=services-overview"
            className={`${ui.btn} ${ui.btnDark}`}
          >
            Describe your requirement

            <ArrowUpRight size={17} />
          </Link>
        </motion.div>
      </section>

      {/* ================= CALL TO ACTION ================= */}

      <Cta
        title="Which part of the exhibition journey needs structure?"
      />
    </div>
  );
}