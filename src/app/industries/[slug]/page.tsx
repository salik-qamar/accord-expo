import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import * as motion from "framer-motion/client";

import {
  ArrowUpRight,
  ArrowLeft,
  CircleCheck,
  CircleHelp,
} from "lucide-react";

import * as ui from "@/components/styles";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { Cta } from "@/components/cta";
import { getIndustry, industries } from "@/content/industries";
import { services } from "@/content/services";
import { metadata as makeMetadata } from "@/lib/seo";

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
  return industries.map(({ slug }) => ({
    slug,
  }));
}

// =====================================================
// DYNAMIC SEO METADATA
// =====================================================

export async function generateMetadata({
  params,
}: Props) {
  const industry = getIndustry(
    (await params).slug
  );

  if (!industry) {
    notFound();
  }

  return makeMetadata(
    industry.title,
    industry.summary,
    `/industries/${industry.slug}`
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

const section =
  `${ui.shell} py-[clamp(36px,5vw,64px)]`;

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
// INDUSTRY DETAIL PAGE
// =====================================================

export default async function IndustryPage({
  params,
}: Props) {
  const { slug } = await params;

  const industry = getIndustry(slug);

  if (!industry) {
    notFound();
  }

  // RELATED SERVICES

  const related = services.filter((service) =>
    industry.services.includes(service.slug)
  );

  // INDUSTRY INFORMATION

  const groups = [
    {
      title: "Where exhibitions can help",
      items: industry.opportunities,
      icon: CircleCheck,
    },
    {
      title: "Questions to resolve early",
      items: industry.challenges,
      icon: CircleHelp,
    },
  ];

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
                name: "Industries",
                path: "/industries",
              },
              {
                name: industry.shortTitle,
                path: `/industries/${slug}`,
              },
            ]}
          />

          {/* HERO GRID */}

          <div className="mt-7 grid items-center gap-8 md:grid-cols-2 lg:gap-14">
            {/* HERO LEFT CONTENT */}

            <div>
              <motion.p
                {...reveal()}
                className={ui.eyebrow}
              >
                Industry focus
              </motion.p>

              <motion.h1 {...reveal(0.07)}>
                {industry.title}
              </motion.h1>

              <motion.div {...reveal(0.14)}>
                <p className={ui.lede}>
                  {industry.summary}
                </p>

                {/* HERO BUTTONS */}

                <div className="mt-6 flex flex-wrap items-center gap-5">
                  <Link
                    href={`/enquiry?interest=general&source=${slug}`}
                    className={`${ui.btn} ${ui.btnPrimary}`}
                  >
                    Discuss your sector

                    <ArrowUpRight size={17} />
                  </Link>

                  <Link
                    href="/industries"
                    className={ui.linkArrow}
                  >
                    <ArrowLeft size={16} />

                    All industries
                  </Link>
                </div>
              </motion.div>
            </div>

            {/* ================= HERO IMAGE ================= */}

            <motion.div
              {...reveal(0.12, 28)}
              className="group relative isolate"
            >
              {/* ORANGE DECORATIVE BACKGROUND */}

              <div
                aria-hidden="true"
                className="absolute -right-2 -bottom-2 -z-10 h-2/3 w-2/3 rounded-2xl bg-brand"
              />

              {/* IMAGE CONTAINER */}

              <div className="relative aspect-video overflow-hidden rounded-2xl bg-mist">
                <Image
                  src={industry.image}
                  alt={`${industry.shortTitle} industry context`}
                  fill
                  priority
                  sizes="(max-width: 767px) 100vw, (max-width: 1208px) 50vw, 552px"
                  className="object-cover object-center motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-105"
                />

                {/* GRADIENT OVERLAY */}

                <div className="absolute inset-0 bg-linear-to-t from-ink/75 via-transparent to-transparent" />

                {/* ANIMATED ROUTE SVG */}

                <svg
                  aria-hidden="true"
                  viewBox="0 0 500 80"
                  fill="none"
                  className="absolute inset-x-0 bottom-0 w-full"
                >
                  {/* DRAWING LINE */}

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

                  {/* ANIMATED LOCATION POINTS */}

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

      {/* ================= INDUSTRY CONTEXT ================= */}

      <section className={section}>
        {/* SECTION INTRO */}

        <motion.div
          {...reveal()}
          className="max-w-[820px]"
        >
          <p className={ui.eyebrow}>
            Industry context
          </p>

          <h2>
            Planning for {industry.shortTitle.toLowerCase()}
          </h2>

          <p className={ui.lede}>
            {industry.context}
          </p>
        </motion.div>

        {/* OPPORTUNITIES AND CHALLENGES */}

        <div className="mt-7 grid gap-5 md:grid-cols-2">
          {groups.map(
            (
              {
                title,
                items,
                icon: Icon,
              },
              index
            ) => (
              <motion.div
                key={title}
                {...reveal(0, index ? 20 : -20)}
                className="rounded-2xl border border-line bg-mist p-5 md:p-7"
              >
                {/* CARD TITLE */}

                <h3>
                  {title}
                </h3>

                {/* ANIMATED CHECKLIST */}

                <ul className="mt-4 divide-y divide-line">
                  {items.map((item, itemIndex) => (
                    <motion.li
                      key={item}
                      {...reveal(itemIndex * 0.07)}
                      className="flex items-start gap-3 py-3"
                    >
                      <Icon
                        className={`mt-0.5 size-5 shrink-0 ${
                          index
                            ? "text-[#b84c0b]"
                            : "text-ocean"
                        }`}
                      />

                      {item}
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            )
          )}
        </div>
      </section>

      {/* ================= RELATED SERVICES ================= */}

      {related.length > 0 && (
        <section className={ui.darkSection}>
          <div className={`${section} relative`}>
            {/* SECTION HEADING */}

            <motion.div {...reveal()}>
              <p className={ui.eyebrow}>
                Related support
              </p>

              <h2>
                Services that often matter in this sector.
              </h2>
            </motion.div>

            {/* RELATED SERVICE CARDS */}

            <div className="mt-7 grid gap-4 md:grid-cols-3">
              {related.map((service, index) => (
                <motion.div
                  key={service.slug}
                  {...reveal(index * 0.08)}
                >
                  <Link
                    href={`/services/${service.slug}`}
                    className="group flex h-full flex-col rounded-xl border border-white/20 bg-white/5 p-5 transition-colors hover:border-brand hover:bg-white/10"
                  >
                    {/* SERVICE TITLE */}

                    <h3>
                      {service.title}
                    </h3>

                    {/* SERVICE DESCRIPTION */}

                    <p className="mt-3 flex-1 text-[#c4d1de]">
                      {service.summary}
                    </p>

                    {/* EXPLORE LINK */}

                    <span className="mt-3 inline-flex items-center gap-2 font-bold text-[#ffad6c]">
                      Explore service

                      <ArrowUpRight
                        size={17}
                        className="motion-safe:transition-transform motion-safe:group-hover:translate-x-1 motion-safe:group-hover:-translate-y-1"
                      />
                    </span>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ================= CALL TO ACTION ================= */}

      <Cta
        title={`Planning an exhibition move in ${industry.shortTitle.toLowerCase()}?`}
      />
    </div>
  );
}