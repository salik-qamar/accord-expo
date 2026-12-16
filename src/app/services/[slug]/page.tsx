import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import * as motion from "framer-motion/client";

import {
  ArrowDown,
  ArrowUpRight,
  Check,
  CircleCheck,
  Compass,
  Layers,
  Flag,
  Users,
} from "lucide-react";

import * as ui from "@/components/styles";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { Cta } from "@/components/cta";
import { FaqList } from "@/components/faq-list";
import { JsonLd } from "@/components/json-ld";
import { services, getService } from "@/content/services";
import { metadata as makeMetadata } from "@/lib/seo";
import { siteUrl } from "@/lib/env";

// =====================================================
// PAGE TYPES
// =====================================================

type Props = {
  params: Promise<{
    slug: string;
  }>;
};

// =====================================================
// STATIC PAGE GENERATION
// =====================================================

export function generateStaticParams() {
  return services.map(({ slug }) => ({
    slug,
  }));
}

// =====================================================
// DYNAMIC SEO METADATA
// =====================================================

export async function generateMetadata({
  params,
}: Props) {
  const service = getService(
    (await params).slug
  );

  if (!service) {
    notFound();
  }

  return makeMetadata(
    service.title,
    service.summary,
    `/services/${service.slug}`
  );
}

// =====================================================
// FRAMER MOTION SETTINGS
// =====================================================

const ease = [0.22, 1, 0.36, 1] as const;

const view = {
  once: true,
  amount: 0.12,
};

// =====================================================
// TAILWIND STYLING
// =====================================================

const section =
  `${ui.shell} py-[clamp(36px,5vw,64px)]`;

const columns =
  "grid gap-8 md:grid-cols-2 lg:gap-14";

const icons = [
  Compass,
  Layers,
  Flag,
];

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
      duration: 0.65,
      delay,
      ease,
    },
  };
}

// =====================================================
// SERVICE DETAIL PAGE
// =====================================================

export default async function ServicePage({
  params,
}: Props) {
  const { slug } = await params;

  const service = getService(slug);

  if (!service) {
    notFound();
  }

  const path =
    `/services/${service.slug}`;

  const enquiry =
    `/enquiry?interest=service&source=${service.slug}`;

  return (
    <div
      key={slug}
      className="overflow-clip motion-reduce:[&_*]:transform-none! motion-reduce:[&_*]:opacity-100! motion-reduce:[&_path]:[stroke-dasharray:none]!"
    >
      {/* ================= HERO SECTION ================= */}

      <section className="border-b border-line bg-cream pt-7 pb-11">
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
              {
                name: service.shortTitle,
                path,
              },
            ]}
          />

          {/* HERO GRID */}

          <div className={`${columns} mt-7 items-center`}>
            {/* LEFT CONTENT */}

            <div>
              <motion.p
                {...reveal()}
                className={ui.eyebrow}
              >
                {service.eyebrow}
              </motion.p>

              <motion.h1 {...reveal(0.07)}>
                {service.title}
              </motion.h1>

              <motion.div {...reveal(0.14)}>
                <p className={ui.lede}>
                  {service.summary}
                </p>

                {/* HERO BUTTONS */}

                <div className="mt-6 flex flex-wrap items-center gap-5">
                  <Link
                    href={enquiry}
                    className={`${ui.btn} ${ui.btnPrimary}`}
                  >
                    Enquire about this service

                    <ArrowUpRight size={17} />
                  </Link>

                  <Link
                    href="#scope"
                    className={ui.linkArrow}
                  >
                    View scope

                    <ArrowDown size={16} />
                  </Link>
                </div>
              </motion.div>
            </div>

            {/* ================= HERO IMAGE ================= */}

            <motion.div
              {...reveal(0.12, 28)}
              className="group relative isolate"
            >
              {/* ORANGE BACKGROUND ACCENT */}

              <div
                aria-hidden="true"
                className="absolute -right-2 -bottom-2 -z-10 h-2/3 w-2/3 rounded-2xl bg-brand"
              />

              {/* IMAGE CONTAINER */}

              <div className="relative aspect-video overflow-hidden rounded-2xl bg-navy">
                <Image
                  src={service.image}
                  alt={`${service.title} in an exhibition context`}
                  fill
                  priority
                  sizes="(max-width: 767px) 100vw, (max-width: 1208px) 50vw, 552px"
                  className="object-cover object-center motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-105"
                />

                {/* GRADIENT OVERLAY */}

                <div className="absolute inset-0 bg-linear-to-t from-ink/80 via-transparent to-transparent" />

                {/* ANIMATED INTERNATIONAL ROUTE SVG */}

                <svg
                  aria-hidden="true"
                  viewBox="0 0 500 80"
                  fill="none"
                  className="absolute inset-x-0 bottom-0 w-full"
                >
                  {/* ANIMATED CURVED LINE */}

                  <motion.path
                    d="M28 55 Q120 4 245 44 T472 20"
                    stroke="white"
                    strokeWidth="1.8"
                    initial={false}
                    viewport={view}
                    whileInView={{
                      pathLength: [0, 1],
                    }}
                    transition={{
                      duration: 1.5,
                      delay: 0.3,
                      ease,
                    }}
                  />

                  {/* LOCATION POINTS */}

                  {[
                    [28, 55],
                    [245, 44],
                    [472, 20],
                  ].map(([cx, cy], index) => (
                    <motion.circle
                      key={cx}
                      cx={cx}
                      cy={cy}
                      r="5"
                      fill="#f47b20"
                      stroke="white"
                      strokeWidth="2"
                      initial={false}
                      viewport={view}
                      whileInView={{
                        opacity: [0, 1],
                      }}
                      transition={{
                        delay: 0.3 + index * 0.4,
                        duration: 0.35,
                      }}
                    />
                  ))}
                </svg>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ================= SERVICE OVERVIEW ================= */}

      <section
        id="scope"
        className={`${section} scroll-mt-20`}
      >
        <div className={columns}>
          {/* LEFT CONTENT */}

          <motion.div {...reveal(0, -24)}>
            <p className={ui.eyebrow}>
              Service overview
            </p>

            <h2>
              How we can help
            </h2>

            <p className={ui.lede}>
              {service.intro}
            </p>
          </motion.div>

          {/* RIGHT SCOPE CHECKLIST */}

          <div>
            <h3>
              What the scope may include
            </h3>

            <ul className="mt-3 divide-y divide-line border-y border-line">
              {service.scope.map((item, index) => (
                <motion.li
                  key={item}
                  {...reveal(index * 0.06, 16)}
                  className="flex items-start gap-3 py-3"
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

        {/* ================= AUDIENCE SECTION ================= */}

        <h3 className="mt-9 mb-4">
          Who this is for
        </h3>

        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {service.audience.map((item, index) => (
            <motion.li
              key={item}
              {...reveal(index * 0.07)}
              className="flex items-center gap-3 rounded-xl border border-line bg-mist p-4 font-semibold transition-colors hover:border-brand"
            >
              <Users
                className="size-5 shrink-0 text-ocean"
              />

              {item}
            </motion.li>
          ))}
        </ul>
      </section>

      {/* ================= PROCESS SECTION ================= */}

      <section className={ui.darkSection}>
        <div className={`${section} relative`}>
          {/* PROCESS HEADING */}

          <motion.div {...reveal()}>
            <p className={ui.eyebrow}>
              How the work moves
            </p>

            <h2>
              A clear sequence, adapted to the engagement.
            </h2>
          </motion.div>

          {/* ANIMATED PROCESS CARDS */}

          <ol className="mt-8 grid gap-6 md:grid-cols-3">
            {service.process.map((step, index) => {
              const Icon =
                icons[index % icons.length];

              return (
                <motion.li
                  key={step.title}
                  {...reveal(index * 0.1)}
                  className="group"
                >
                  {/* ICON AND CONNECTING LINE */}

                  <div className="mb-4 flex items-center gap-4">
                    {/* SVG ICON */}

                    <span className="grid size-12 shrink-0 place-items-center rounded-full border border-orange-300/35 bg-white/5 text-brand transition-colors group-hover:bg-brand group-hover:text-ink">
                      <Icon size={22} />
                    </span>

                    {/* ANIMATED CONNECTING LINE */}

                    <motion.span
                      initial={false}
                      viewport={view}
                      whileInView={{
                        scaleX: [0, 1],
                      }}
                      transition={{
                        duration: 0.9,
                        delay: index * 0.1,
                        ease,
                      }}
                      className="h-px flex-1 origin-left bg-linear-to-r from-brand to-white/15"
                    />
                  </div>

                  {/* PROCESS TITLE */}

                  <h3>
                    {step.title}
                  </h3>

                  {/* PROCESS DESCRIPTION */}

                  <p className="mt-2 text-[#c4d1de]">
                    {step.text}
                  </p>
                </motion.li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* ================= OUTCOMES AND FAQ ================= */}

      <section
        className={`${section} ${columns} items-start`}
      >
        {/* PRACTICAL OUTCOMES */}

        <motion.div
          {...reveal(0, -20)}
          className="rounded-2xl bg-mist p-6 md:p-8"
        >
          <p className={ui.eyebrow}>
            Practical outcomes
          </p>

          <h2>
            What you can expect
          </h2>

          {/* OUTCOMES LIST */}

          <ul className="divide-y divide-line">
            {service.outcomes.map((item) => (
              <li
                key={item}
                className="flex gap-3 py-3"
              >
                <CircleCheck
                  className="mt-0.5 size-5 shrink-0 text-ocean"
                />

                {item}
              </li>
            ))}
          </ul>
        </motion.div>

        {/* ================= FAQ SECTION ================= */}

        <div>
          <motion.div {...reveal(0.05, 20)}>
            <p className={ui.eyebrow}>
              Service questions
            </p>

            <h2>
              What to know before you enquire.
            </h2>
          </motion.div>

          <FaqList items={service.faq} />

          {/* ENQUIRY BUTTON */}

          <Link
            href={enquiry}
            className={`${ui.btn} ${ui.btnDark} mt-6`}
          >
            Enquire about this service

            <ArrowUpRight size={17} />
          </Link>
        </div>
      </section>

      {/* ================= CALL TO ACTION ================= */}

      <Cta
        title={`Discuss ${service.shortTitle.toLowerCase()} with Accord Expo.`}
      />

      {/* ================= SEO STRUCTURED DATA ================= */}

      <JsonLd
        data={{
          "@context": "https://schema.org",

          "@type": "Service",

          name: service.title,

          description: service.summary,

          provider: {
            "@id": new URL(
              "/#organization",
              siteUrl
            ).toString(),
          },

          areaServed: "International",

          url: new URL(
            path,
            siteUrl
          ).toString(),
        }}
      />
    </div>
  );
}