import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import * as motion from "framer-motion/client";

import {
  ArrowLeft,
  Check,
  Clock3,
} from "lucide-react";

import * as ui from "@/components/styles";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { Cta } from "@/components/cta";
import { JsonLd } from "@/components/json-ld";
import { getInsight, insights } from "@/content/insights";
import { metadata as makeMetadata } from "@/lib/seo";
import { siteUrl } from "@/lib/env";

// ================= PAGE TYPES =================

type Props = {
  params: Promise<{
    slug: string;
  }>;
};

// ================= STATIC PARAMS =================

export function generateStaticParams() {
  return insights.map(({ slug }) => ({
    slug,
  }));
}

// ================= DYNAMIC METADATA =================

export async function generateMetadata({
  params,
}: Props): Promise<Metadata> {
  const { slug } = await params;

  const guide = getInsight(slug);

  return guide
    ? makeMetadata(
        guide.title,
        guide.description,
        `/insights/${slug}`,
      )
    : {};
}

// ================= ANIMATION SETTINGS =================

function reveal(delay = 0) {
  return {
    initial: false as const,

    whileInView: {
      opacity: [0.55, 1],
      y: [16, 0],
    },

    viewport: {
      once: true,
      amount: 0.05,
    },

    transition: {
      duration: 0.6,
      delay,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  };
}

// ================= ARTICLE PAGE =================

export default async function InsightPage({
  params,
}: Props) {
  const { slug } = await params;

  const guide = getInsight(slug);

  if (!guide) {
    notFound();
  }

  const path = `/insights/${slug}`;

  // ================= SEO SCHEMA =================

  const organization = {
    "@id": new URL(
      "/#organization",
      siteUrl,
    ).toString(),
  };

  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",

    headline: guide.title,
    description: guide.description,

    author: organization,
    publisher: organization,

    mainEntityOfPage: new URL(
      path,
      siteUrl,
    ).toString(),
  };

  return (
    <div
      className="
        motion-reduce:[&_*]:transform-none!
        motion-reduce:[&_*]:opacity-100!
      "
    >
      {/* ================= ARTICLE HERO ================= */}

      <header className={ui.pageHero}>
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
              {
                name: guide.title,
                path,
              },
            ]}
          />

          {/* Article Information */}

          <motion.p
            {...reveal()}
            className={ui.eyebrow}
          >
            Accord Expo guide

            <Clock3
              size={14}
              aria-hidden="true"
            />

            {guide.readTime}
          </motion.p>

          {/* Article Title */}

          <motion.h1 {...reveal(0.06)}>
            {guide.title}
          </motion.h1>

          {/* Article Description */}

          <motion.p
            {...reveal(0.12)}
            className={ui.lede}
          >
            {guide.description}
          </motion.p>
        </div>
      </header>

      {/* ================= ARTICLE LAYOUT ================= */}

      <div
        className={`
          ${ui.shell}
          grid items-start gap-9
          pt-12 pb-6
          lg:grid-cols-[1fr_2.5fr]
          lg:gap-16
        `}
      >
        {/* ================= STICKY SIDEBAR ================= */}

        <motion.nav
          {...reveal()}
          aria-label="In this guide"
          className="
            rounded-2xl
            bg-navy p-6
            text-white
            lg:sticky lg:top-28
          "
        >
          <p
            className={`
              ${ui.eyebrow}
              text-[#ffb77c]!
            `}
          >
            In this guide
          </p>

          {/* Dynamic Table Of Contents */}

          {guide.sections.map((section, index) => (
            <a
              key={section.heading}
              href={`#section-${index}`}
              className="
                block
                border-b border-white/15
                py-3 text-sm leading-6
                hover:text-orange-300
              "
            >
              {section.heading}
            </a>
          ))}

          {/* Back To All Guides */}

          <Link
            href="/insights"
            className="
              mt-6 inline-flex
              items-center gap-2
              text-sm font-bold
              text-orange-300
            "
          >
            <ArrowLeft
              size={16}
              aria-hidden="true"
            />

            All guides
          </Link>
        </motion.nav>

        {/* ================= ARTICLE CONTENT ================= */}

        <article
          className="
            min-w-0
            space-y-10
          "
        >
          {guide.sections.map((section, index) => (
            <motion.section
              key={section.heading}
              id={`section-${index}`}
              {...reveal()}
              className="
                scroll-mt-28
                target:[&_h2]:text-[#b84c0b]
              "
            >
              {/* Section Heading */}

              <h2
                className="
                  text-[clamp(24px,2.3vw,32px)]
                "
              >
                {section.heading}
              </h2>

              {/* Section Paragraphs */}

              {section.body.map((paragraph) => (
                <p
                  key={paragraph}
                  className="
                    leading-8
                    text-[#425267]
                  "
                >
                  {paragraph}
                </p>
              ))}

              {/* ================= ANIMATED CHECKLIST ================= */}

              {section.steps?.length ? (
                <ol
                  className="
                    mt-6 list-none
                    divide-y divide-line
                    rounded-2xl
                    bg-mist px-6 py-2
                  "
                >
                  {section.steps.map((step, i) => (
                    <motion.li
                      key={step}
                      {...reveal(Math.min(i, 5) * 0.05)}
                      className="
                        flex items-start
                        gap-3 py-3
                        text-sm leading-6
                        font-semibold
                      "
                    >
                      {/* Check Icon */}

                      <Check
                        size={18}
                        aria-hidden="true"
                        className="
                          mt-1 shrink-0
                          text-brand
                        "
                      />

                      {step}
                    </motion.li>
                  ))}
                </ol>
              ) : null}
            </motion.section>
          ))}
        </article>
      </div>

      {/* ================= FINAL CTA ================= */}

      <Cta title="Let’s plan your next exhibition." />

      {/* ================= STRUCTURED DATA ================= */}

      <JsonLd data={schema} />
    </div>
  );
}